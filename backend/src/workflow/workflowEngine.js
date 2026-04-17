import { WORKFLOW_AGENTS } from "./workflowConfig.js";

export function getAgentsByTrigger(trigger) {
  return Object.entries(WORKFLOW_AGENTS)
    .filter(([, config]) => config.triggers.includes(trigger))
    .map(([agentName]) => agentName);
}

function splitDependencies(triggeredAgents) {
  const triggerSet = new Set(triggeredAgents);
  const internalDependencyMap = new Map();
  const externalDependencies = {};

  for (const agent of triggeredAgents) {
    const dependencies = WORKFLOW_AGENTS[agent].dependsOn;
    const internalDependencies = dependencies.filter((dependency) => triggerSet.has(dependency));
    const external = dependencies.filter((dependency) => !triggerSet.has(dependency));

    internalDependencyMap.set(agent, internalDependencies);

    if (external.length > 0) {
      externalDependencies[agent] = external;
    }
  }

  return {
    internalDependencyMap,
    externalDependencies
  };
}

export function createTriggerExecutionPlan(trigger) {
  const triggeredAgents = getAgentsByTrigger(trigger);

  if (triggeredAgents.length === 0) {
    throw new Error(`Unsupported trigger: ${trigger}`);
  }

  const { internalDependencyMap, externalDependencies } = splitDependencies(triggeredAgents);
  const inDegrees = new Map(triggeredAgents.map((agent) => [agent, 0]));

  for (const [agent, dependencies] of internalDependencyMap.entries()) {
    inDegrees.set(agent, dependencies.length);
  }

  const queue = triggeredAgents.filter((agent) => inDegrees.get(agent) === 0);
  const orderedAgents = [];

  while (queue.length > 0) {
    const currentAgent = queue.shift();
    orderedAgents.push(currentAgent);

    for (const [agent, dependencies] of internalDependencyMap.entries()) {
      if (!dependencies.includes(currentAgent)) {
        continue;
      }

      const nextDegree = inDegrees.get(agent) - 1;
      inDegrees.set(agent, nextDegree);

      if (nextDegree === 0) {
        queue.push(agent);
      }
    }
  }

  if (orderedAgents.length !== triggeredAgents.length) {
    throw new Error(`Dependency cycle detected for trigger: ${trigger}`);
  }

  return {
    trigger,
    orderedAgents,
    externalDependencies
  };
}

export function getPublishingGateStatus({ compliancePassed, humanApproved }) {
  const blockers = [];

  if (!compliancePassed) {
    blockers.push("Compliance_and_Trust_Agent approval is required.");
  }

  if (!humanApproved) {
    blockers.push("Human_Approval is required before Publisher_Agent can run.");
  }

  return {
    canPublish: blockers.length === 0,
    blockers
  };
}
