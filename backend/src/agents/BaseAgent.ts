import {
  AgentContext,
  AgentDefinition,
  AgentResult,
  TriggerKind,
} from './types';

export interface BaseAgentOptions {
  name: string;
  description: string;
  trigger: TriggerKind;
  additionalTriggers?: ReadonlyArray<TriggerKind>;
  dependsOn?: ReadonlyArray<string>;
  schedule?: string | null;
}

/**
 * Convenience base class that implements the `AgentDefinition` contract so
 * concrete agents only need to override `execute()` (the body) while the
 * orchestrator handles run-record lifecycle and error capture.
 */
export abstract class BaseAgent implements AgentDefinition {
  public readonly name: string;
  public readonly description: string;
  public readonly trigger: TriggerKind;
  public readonly additionalTriggers: ReadonlyArray<TriggerKind>;
  public readonly dependsOn: ReadonlyArray<string>;
  public readonly schedule: string | null;

  constructor(opts: BaseAgentOptions) {
    this.name = opts.name;
    this.description = opts.description;
    this.trigger = opts.trigger;
    this.additionalTriggers = opts.additionalTriggers ?? [];
    this.dependsOn = opts.dependsOn ?? [];
    this.schedule = opts.schedule ?? null;
  }

  async run(ctx: AgentContext): Promise<AgentResult> {
    const start = Date.now();
    ctx.logger.info(
      { agent: this.name, trigger: ctx.trigger, deps: this.dependsOn },
      'agent.run.start',
    );
    try {
      const result = await this.execute(ctx);
      ctx.logger.info(
        {
          agent: this.name,
          status: result.status,
          durationMs: Date.now() - start,
          artifactIds: result.artifactIds?.length ?? 0,
        },
        'agent.run.end',
      );
      return { ...result, agentName: this.name };
    } catch (err) {
      const reason = err instanceof Error ? err.message : String(err);
      ctx.logger.error(
        { agent: this.name, err: reason, durationMs: Date.now() - start },
        'agent.run.error',
      );
      return {
        agentName: this.name,
        status: 'FAILED',
        reason,
      };
    }
  }

  protected abstract execute(ctx: AgentContext): Promise<AgentResult>;
}
