import { randomUUID } from 'node:crypto';
import type { Logger } from 'pino';
import { childLogger } from '../core/logger';
import { AgentRegistry } from './AgentRegistry';
import { RunRecord, RunStore, statusFromResult } from './RunStore';
import {
  AgentContext,
  AgentDefinition,
  AgentResult,
  TriggerKind,
} from './types';

export interface OrchestratorOptions {
  registry: AgentRegistry;
  store: RunStore;
  logger?: Logger;
}

export interface TriggerInvocationSummary {
  invocationId: string;
  trigger: TriggerKind;
  startedAt: Date;
  finishedAt: Date;
  plan: string[];
  results: AgentResult[];
  runs: RunRecord[];
  status: 'SUCCESS' | 'PARTIAL' | 'BLOCKED' | 'FAILED';
}

/**
 * Executes all agents scheduled for a trigger, respecting the dependency DAG
 * defined by each agent. If a dependency did not succeed, downstream agents
 * are marked SKIPPED (or BLOCKED if the dependency was specifically blocked,
 * e.g. compliance failure or missing human approval).
 */
export class Orchestrator {
  private readonly registry: AgentRegistry;
  private readonly store: RunStore;
  private readonly logger: Logger;

  constructor(opts: OrchestratorOptions) {
    this.registry = opts.registry;
    this.store = opts.store;
    this.logger = (opts.logger ?? childLogger({ component: 'orchestrator' }));
  }

  async runTrigger(trigger: TriggerKind): Promise<TriggerInvocationSummary> {
    const invocationId = randomUUID();
    const logger = this.logger.child({ invocationId, trigger });
    const plan = this.registry.planForTrigger(trigger);
    logger.info({ plan: plan.map((a) => a.name) }, 'orchestrator.plan');

    const startedAt = new Date();
    const resultsByAgent = new Map<string, AgentResult>();
    const runs: RunRecord[] = [];
    const rootRun = await this.store.start({
      agentName: `__trigger:${trigger}`,
      trigger,
      input: { plan: plan.map((a) => a.name) },
    });
    runs.push(rootRun);

    for (const agent of plan) {
      const { blocked, blockedBy } = this.evaluateDeps(agent, resultsByAgent);
      if (blocked) {
        const skippedResult: AgentResult = {
          agentName: agent.name,
          status: 'SKIPPED',
          reason: `Upstream not satisfied: ${blockedBy.join(', ')}`,
        };
        resultsByAgent.set(agent.name, skippedResult);
        const run = await this.store.start({
          agentName: agent.name,
          trigger,
          parentRunId: rootRun.id,
          input: { blockedBy },
        });
        const finished = await this.store.finish(run.id, 'SKIPPED', {
          output: { reason: skippedResult.reason },
        });
        runs.push(finished);
        continue;
      }

      const run = await this.store.start({
        agentName: agent.name,
        trigger,
        parentRunId: rootRun.id,
        input: { upstream: Object.keys(this.upstreamResults(agent, resultsByAgent)) },
      });

      const ctx: AgentContext = {
        trigger,
        invocationId,
        upstream: this.upstreamResults(agent, resultsByAgent),
        logger: logger.child({ agent: agent.name, runId: run.id }),
      };

      const result = await agent.run(ctx);
      resultsByAgent.set(agent.name, result);
      const finished = await this.store.finish(run.id, statusFromResult(result), {
        output: result.output as Record<string, unknown> | undefined,
        error: result.status === 'FAILED' ? result.reason ?? null : null,
      });
      runs.push(finished);
    }

    const finishedAt = new Date();
    const resultArr = plan.map((a) => resultsByAgent.get(a.name)).filter(
      (r): r is AgentResult => Boolean(r),
    );
    const triggerStatus = this.summarize(resultArr);
    await this.store.finish(rootRun.id, triggerStatus === 'FAILED' ? 'FAILED' : 'SUCCESS', {
      output: {
        status: triggerStatus,
        results: resultArr.map((r) => ({ agent: r.agentName, status: r.status })),
      },
    });

    logger.info(
      {
        status: triggerStatus,
        durationMs: finishedAt.getTime() - startedAt.getTime(),
        agentCount: resultArr.length,
      },
      'orchestrator.finish',
    );

    return {
      invocationId,
      trigger,
      startedAt,
      finishedAt,
      plan: plan.map((a) => a.name),
      results: resultArr,
      runs,
      status: triggerStatus,
    };
  }

  private upstreamResults(
    agent: AgentDefinition,
    resultsByAgent: Map<string, AgentResult>,
  ): Record<string, AgentResult> {
    const upstream: Record<string, AgentResult> = {};
    for (const dep of agent.dependsOn) {
      const r = resultsByAgent.get(dep);
      if (r) upstream[dep] = r;
    }
    return upstream;
  }

  private evaluateDeps(
    agent: AgentDefinition,
    resultsByAgent: Map<string, AgentResult>,
  ): { blocked: boolean; blockedBy: string[] } {
    const blockedBy: string[] = [];
    for (const dep of agent.dependsOn) {
      const r = resultsByAgent.get(dep);
      if (!r || r.status !== 'SUCCESS') blockedBy.push(dep);
    }
    return { blocked: blockedBy.length > 0, blockedBy };
  }

  private summarize(results: AgentResult[]): TriggerInvocationSummary['status'] {
    if (results.length === 0) return 'SUCCESS';
    if (results.some((r) => r.status === 'FAILED')) return 'FAILED';
    if (results.some((r) => r.status === 'BLOCKED')) return 'BLOCKED';
    if (results.some((r) => r.status === 'SKIPPED')) return 'PARTIAL';
    return 'SUCCESS';
  }
}
