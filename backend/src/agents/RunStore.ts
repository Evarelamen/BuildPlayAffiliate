import { randomUUID } from 'node:crypto';
import { AgentResult, RunStatus, TriggerKind } from './types';

export interface RunRecord {
  id: string;
  agentName: string;
  trigger: TriggerKind;
  status: RunStatus;
  parentRunId: string | null;
  input: Record<string, unknown> | null;
  output: Record<string, unknown> | null;
  error: string | null;
  startedAt: Date | null;
  finishedAt: Date | null;
  createdAt: Date;
}

export interface RunStartParams {
  agentName: string;
  trigger: TriggerKind;
  parentRunId?: string | null;
  input?: Record<string, unknown> | null;
}

/**
 * Storage abstraction so the orchestrator can be exercised in unit tests
 * without spinning up Postgres. The production implementation will be backed
 * by Prisma; an in-memory implementation is provided for tests and local
 * development without a database.
 */
export interface RunStore {
  start(params: RunStartParams): Promise<RunRecord>;
  finish(
    id: string,
    status: RunStatus,
    result: Partial<Pick<RunRecord, 'output' | 'error'>>,
  ): Promise<RunRecord>;
  list(filter?: {
    agentName?: string;
    trigger?: TriggerKind;
    status?: RunStatus;
    limit?: number;
  }): Promise<RunRecord[]>;
  find(id: string): Promise<RunRecord | null>;
}

export class InMemoryRunStore implements RunStore {
  private readonly runs = new Map<string, RunRecord>();

  async start(params: RunStartParams): Promise<RunRecord> {
    const now = new Date();
    const record: RunRecord = {
      id: randomUUID(),
      agentName: params.agentName,
      trigger: params.trigger,
      status: 'RUNNING',
      parentRunId: params.parentRunId ?? null,
      input: params.input ?? null,
      output: null,
      error: null,
      startedAt: now,
      finishedAt: null,
      createdAt: now,
    };
    this.runs.set(record.id, record);
    return record;
  }

  async finish(
    id: string,
    status: RunStatus,
    result: Partial<Pick<RunRecord, 'output' | 'error'>>,
  ): Promise<RunRecord> {
    const record = this.runs.get(id);
    if (!record) throw new Error(`Unknown run id: ${id}`);
    const updated: RunRecord = {
      ...record,
      status,
      output: result.output ?? record.output,
      error: result.error ?? record.error,
      finishedAt: new Date(),
    };
    this.runs.set(id, updated);
    return updated;
  }

  async list(filter: {
    agentName?: string;
    trigger?: TriggerKind;
    status?: RunStatus;
    limit?: number;
  } = {}): Promise<RunRecord[]> {
    let items = [...this.runs.values()].sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime(),
    );
    if (filter.agentName) items = items.filter((r) => r.agentName === filter.agentName);
    if (filter.trigger) items = items.filter((r) => r.trigger === filter.trigger);
    if (filter.status) items = items.filter((r) => r.status === filter.status);
    if (filter.limit) items = items.slice(0, filter.limit);
    return items;
  }

  async find(id: string): Promise<RunRecord | null> {
    return this.runs.get(id) ?? null;
  }
}

export function statusFromResult(result: AgentResult): RunStatus {
  switch (result.status) {
    case 'SUCCESS':
      return 'SUCCESS';
    case 'BLOCKED':
      return 'BLOCKED';
    case 'SKIPPED':
      return 'SKIPPED';
    case 'FAILED':
    default:
      return 'FAILED';
  }
}
