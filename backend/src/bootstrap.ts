import { AgentRegistry } from './agents/AgentRegistry';
import { Orchestrator } from './agents/Orchestrator';
import { InMemoryRunStore, RunStore } from './agents/RunStore';
import { buildAllAgents } from './agents/impl';
import { Scheduler } from './scheduler/Scheduler';
import { childLogger } from './core/logger';
import { loadConfig } from './config';

export interface AppServices {
  registry: AgentRegistry;
  orchestrator: Orchestrator;
  scheduler: Scheduler;
  store: RunStore;
}

/**
 * Wire the default services used by the HTTP server.
 *
 * A custom `RunStore` can be passed in to swap the default in-memory store
 * for the Prisma-backed one once a database is available.
 */
export function buildServices(overrides: Partial<AppServices> = {}): AppServices {
  const config = loadConfig();
  const logger = childLogger({ component: 'bootstrap' });

  const registry = overrides.registry ?? new AgentRegistry();
  if (!overrides.registry) registry.registerAll(buildAllAgents());
  registry.validate();

  const store = overrides.store ?? new InMemoryRunStore();
  const orchestrator =
    overrides.orchestrator ??
    new Orchestrator({
      registry,
      store,
      logger: childLogger({ component: 'orchestrator' }),
    });
  const scheduler =
    overrides.scheduler ??
    new Scheduler({
      orchestrator,
      timezone: config.ORCHESTRATOR_TIMEZONE,
      logger: childLogger({ component: 'scheduler' }),
    });

  logger.info(
    {
      agents: registry.list().map((a) => a.name),
      scheduleEnabled: config.ORCHESTRATOR_SCHEDULE_ENABLED,
      timezone: config.ORCHESTRATOR_TIMEZONE,
    },
    'services.bootstrap.ready',
  );

  return { registry, orchestrator, scheduler, store };
}
