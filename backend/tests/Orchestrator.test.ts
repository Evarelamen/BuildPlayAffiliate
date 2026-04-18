import { describe, expect, it } from 'vitest';
import { AgentRegistry } from '../src/agents/AgentRegistry';
import { Orchestrator } from '../src/agents/Orchestrator';
import { InMemoryRunStore } from '../src/agents/RunStore';
import { buildAllAgents } from '../src/agents/impl';
import pino from 'pino';

function silentLogger() {
  return pino({ level: 'silent' });
}

describe('Orchestrator', () => {
  it('runs DAILY trigger and blocks at Human_Approval by default', async () => {
    const registry = new AgentRegistry();
    registry.registerAll(buildAllAgents());
    const store = new InMemoryRunStore();
    const orchestrator = new Orchestrator({ registry, store, logger: silentLogger() });

    const summary = await orchestrator.runTrigger('DAILY');

    // Human_Approval returns BLOCKED -> downstream Publisher/Analytics should be SKIPPED.
    const statusByAgent = new Map(summary.results.map((r) => [r.agentName, r.status]));
    expect(statusByAgent.get('TikTok_Content_Agent')).toBe('SUCCESS');
    expect(statusByAgent.get('Compliance_and_Trust_Agent')).toBe('SUCCESS');
    expect(statusByAgent.get('Human_Approval')).toBe('BLOCKED');
    expect(statusByAgent.get('Publisher_Agent')).toBe('SKIPPED');
    expect(statusByAgent.get('Analytics_Agent')).toBe('SKIPPED');
    expect(summary.status).toBe('BLOCKED');
  });

  it('persists a run per agent in the store', async () => {
    const registry = new AgentRegistry();
    registry.registerAll(buildAllAgents());
    const store = new InMemoryRunStore();
    const orchestrator = new Orchestrator({ registry, store, logger: silentLogger() });

    const summary = await orchestrator.runTrigger('DAILY');
    const allRuns = await store.list({ limit: 500 });
    // One root run + one per agent in the plan.
    expect(allRuns.length).toBe(1 + summary.plan.length);
  });
});
