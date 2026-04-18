import { loadConfig } from './config';
import { getLogger } from './core/logger';
import { createApp } from './api/server';
import { buildServices } from './bootstrap';

async function main(): Promise<void> {
  const config = loadConfig();
  const logger = getLogger();
  const services = buildServices();

  if (config.ORCHESTRATOR_SCHEDULE_ENABLED) {
    services.scheduler.start();
  } else {
    logger.warn('scheduler.disabled_by_config');
  }

  const app = createApp(services);
  const server = app.listen(config.PORT, () => {
    logger.info({ port: config.PORT, env: config.NODE_ENV }, 'http.listening');
  });

  const shutdown = (signal: string): void => {
    logger.info({ signal }, 'shutdown.begin');
    services.scheduler.stop();
    server.close(() => {
      logger.info('shutdown.complete');
      process.exit(0);
    });
  };

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
}

main().catch((err) => {
  // eslint-disable-next-line no-console
  console.error('Fatal bootstrap error:', err);
  process.exit(1);
});
