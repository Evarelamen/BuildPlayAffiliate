import { describe, expect, it } from 'vitest';
import { AgentRegistry, AgentRegistryError } from '../src/agents/AgentRegistry';
import { buildAllAgents } from '../src/agents/impl';

function makeRegistry(): AgentRegistry {
  const r = new AgentRegistry();
  r.registerAll(buildAllAgents());
  return r;
}

describe('AgentRegistry', () => {
  it('registers all 9 spec agents', () => {
    const r = makeRegistry();
    const names = r.list().map((a) => a.name).sort();
    expect(names).toEqual(
      [
        'Analytics_Agent',
        'Build_Research_Agent',
        'CRO_Optimization_Agent',
        'Compliance_and_Trust_Agent',
        'Email_Funnel_Agent',
        'Human_Approval',
        'Landing_Page_Agent',
        'Publisher_Agent',
        'TikTok_Content_Agent',
      ].sort(),
    );
  });

  it('validates dependency graph without cycles', () => {
    const r = makeRegistry();
    expect(() => r.validate()).not.toThrow();
  });

  it('topological order places deps before dependents', () => {
    const order = makeRegistry()
      .topologicalOrder()
      .map((a) => a.name);
    const posOf = (n: string) => order.indexOf(n);
    expect(posOf('Build_Research_Agent')).toBeLessThan(posOf('Landing_Page_Agent'));
    expect(posOf('Landing_Page_Agent')).toBeLessThan(posOf('Email_Funnel_Agent'));
    expect(posOf('Email_Funnel_Agent')).toBeLessThan(posOf('Compliance_and_Trust_Agent'));
    expect(posOf('TikTok_Content_Agent')).toBeLessThan(posOf('Compliance_and_Trust_Agent'));
    expect(posOf('Compliance_and_Trust_Agent')).toBeLessThan(posOf('Human_Approval'));
    expect(posOf('Human_Approval')).toBeLessThan(posOf('Publisher_Agent'));
    expect(posOf('Publisher_Agent')).toBeLessThan(posOf('Analytics_Agent'));
    expect(posOf('Publisher_Agent')).toBeLessThan(posOf('CRO_Optimization_Agent'));
  });

  it('planForTrigger(DAILY) includes daily agents + their transitive deps', () => {
    const names = makeRegistry()
      .planForTrigger('DAILY')
      .map((a) => a.name);
    expect(names).toContain('TikTok_Content_Agent');
    expect(names).toContain('Compliance_and_Trust_Agent');
    expect(names).toContain('Human_Approval');
    expect(names).toContain('Publisher_Agent');
    expect(names).toContain('Analytics_Agent');
    // Landing page is a weekly agent but is a dep of compliance, so should be included.
    expect(names).toContain('Landing_Page_Agent');
    expect(names).toContain('Email_Funnel_Agent');
    expect(names).toContain('Build_Research_Agent');
  });

  it('rejects duplicate registration', () => {
    const r = makeRegistry();
    const first = r.list()[0]!;
    expect(() => r.register(first)).toThrow(AgentRegistryError);
  });

  it('detects cycles', () => {
    const r = new AgentRegistry();
    // Craft two agents that depend on each other.
    const a = {
      name: 'A',
      description: '',
      trigger: 'DAILY' as const,
      dependsOn: ['B'] as const,
      schedule: null,
      additionalTriggers: [] as const,
      async run() {
        return { agentName: 'A', status: 'SUCCESS' as const };
      },
    };
    const b = {
      name: 'B',
      description: '',
      trigger: 'DAILY' as const,
      dependsOn: ['A'] as const,
      schedule: null,
      additionalTriggers: [] as const,
      async run() {
        return { agentName: 'B', status: 'SUCCESS' as const };
      },
    };
    r.register(a);
    r.register(b);
    expect(() => r.topologicalOrder()).toThrow(AgentRegistryError);
  });
});
