import { AgentDefinition, TriggerKind, runsOnTrigger } from './types';

export class AgentRegistryError extends Error {}

/**
 * In-memory registry of agent definitions, plus dependency-graph helpers used
 * by the orchestrator and admin API.
 */
export class AgentRegistry {
  private readonly agents = new Map<string, AgentDefinition>();

  register(agent: AgentDefinition): void {
    if (this.agents.has(agent.name)) {
      throw new AgentRegistryError(`Agent already registered: ${agent.name}`);
    }
    this.agents.set(agent.name, agent);
  }

  registerAll(agents: Iterable<AgentDefinition>): void {
    for (const a of agents) this.register(a);
  }

  get(name: string): AgentDefinition | undefined {
    return this.agents.get(name);
  }

  require(name: string): AgentDefinition {
    const a = this.agents.get(name);
    if (!a) throw new AgentRegistryError(`Unknown agent: ${name}`);
    return a;
  }

  list(): AgentDefinition[] {
    return [...this.agents.values()];
  }

  /** Validate that every `dependsOn` entry references a registered agent. */
  validate(): void {
    for (const a of this.agents.values()) {
      for (const dep of a.dependsOn) {
        if (!this.agents.has(dep)) {
          throw new AgentRegistryError(
            `Agent "${a.name}" declares unknown dependency "${dep}"`,
          );
        }
      }
    }
    this.topologicalOrder();
  }

  /** Agents whose primary/additional trigger matches. */
  forTrigger(trigger: TriggerKind): AgentDefinition[] {
    return this.list().filter((a) => runsOnTrigger(a, trigger));
  }

  /**
   * Return all agents that should run for a given trigger, ordered so that
   * every agent appears after every one of its (trigger-relevant) dependencies.
   * Dependencies that are not themselves scheduled for the trigger are
   * preserved in the plan so the orchestrator can still propagate their
   * results (they'll be executed because downstream agents require them).
   */
  planForTrigger(trigger: TriggerKind): AgentDefinition[] {
    const needed = new Set<string>();
    const stack: string[] = this.forTrigger(trigger).map((a) => a.name);
    while (stack.length > 0) {
      const name = stack.pop() as string;
      if (needed.has(name)) continue;
      needed.add(name);
      const agent = this.require(name);
      for (const dep of agent.dependsOn) stack.push(dep);
    }
    return this.topologicalOrder().filter((a) => needed.has(a.name));
  }

  /** Kahn's algorithm; throws on cycles. */
  topologicalOrder(): AgentDefinition[] {
    const inDegree = new Map<string, number>();
    const outEdges = new Map<string, string[]>();
    for (const a of this.agents.values()) {
      inDegree.set(a.name, a.dependsOn.length);
      outEdges.set(a.name, []);
    }
    for (const a of this.agents.values()) {
      for (const dep of a.dependsOn) {
        const edges = outEdges.get(dep);
        if (edges) edges.push(a.name);
      }
    }

    const queue: string[] = [];
    for (const [name, deg] of inDegree) if (deg === 0) queue.push(name);
    queue.sort();

    const result: AgentDefinition[] = [];
    while (queue.length > 0) {
      const name = queue.shift() as string;
      result.push(this.require(name));
      const edges = outEdges.get(name) ?? [];
      const nextReady: string[] = [];
      for (const next of edges) {
        const deg = (inDegree.get(next) ?? 0) - 1;
        inDegree.set(next, deg);
        if (deg === 0) nextReady.push(next);
      }
      nextReady.sort();
      queue.push(...nextReady);
    }

    if (result.length !== this.agents.size) {
      throw new AgentRegistryError('Agent dependency graph contains a cycle');
    }
    return result;
  }
}

/** Default singleton registry used by the running server. Tests build their own. */
export const defaultRegistry = new AgentRegistry();
