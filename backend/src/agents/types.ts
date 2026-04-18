import type { Logger } from 'pino';

/**
 * Trigger kind mirrors Prisma's TriggerKind enum. Declared as a literal-string
 * union so the framework can be unit-tested without requiring the Prisma
 * client to be generated.
 */
export type TriggerKind = 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'MANUAL';

export type RunStatus =
  | 'PENDING'
  | 'RUNNING'
  | 'SUCCESS'
  | 'FAILED'
  | 'BLOCKED'
  | 'SKIPPED';

/** Inputs passed to an agent when orchestrator executes it. */
export interface AgentContext {
  /** Triggering cadence that caused this run. */
  trigger: TriggerKind;
  /** Results keyed by upstream agent name; empty for agents with no deps. */
  upstream: Record<string, AgentResult>;
  /** Scoped logger for the agent run. */
  logger: Logger;
  /** Stable identifier for this orchestrator invocation (one per trigger run). */
  invocationId: string;
}

/** Status signals returned by an agent's `run()` implementation. */
export type AgentExecutionStatus = 'SUCCESS' | 'BLOCKED' | 'SKIPPED' | 'FAILED';

export interface AgentResult<TOutput = unknown> {
  agentName: string;
  status: AgentExecutionStatus;
  output?: TOutput;
  /** Human-readable reason when status !== SUCCESS. */
  reason?: string;
  /** Artifact IDs produced during this run (for dependent agents / API). */
  artifactIds?: string[];
}

/** Metadata + behavior for a single agent. */
export interface AgentDefinition {
  readonly name: string;
  readonly description: string;
  /**
   * Primary trigger that schedules this agent. An agent may also run on other
   * triggers if listed in `additionalTriggers`.
   */
  readonly trigger: TriggerKind;
  readonly additionalTriggers?: ReadonlyArray<TriggerKind>;
  readonly dependsOn: ReadonlyArray<string>;
  /**
   * Cron expression used by the Scheduler. `null` means the agent is invoked
   * purely by dependency propagation (e.g. Human_Approval) and should not be
   * scheduled on its own.
   */
  readonly schedule: string | null;
  run(ctx: AgentContext): Promise<AgentResult>;
}

export function runsOnTrigger(agent: AgentDefinition, trigger: TriggerKind): boolean {
  if (agent.trigger === trigger) return true;
  return agent.additionalTriggers?.includes(trigger) ?? false;
}
