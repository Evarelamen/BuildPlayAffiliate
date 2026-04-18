import pino, { Logger } from 'pino';
import { loadConfig } from '../config';

let rootLogger: Logger | null = null;

export function getLogger(): Logger {
  if (rootLogger) return rootLogger;
  const config = loadConfig();
  rootLogger = pino({
    level: config.LOG_LEVEL,
    base: { app: 'buildplay-backend' },
    timestamp: pino.stdTimeFunctions.isoTime,
  });
  return rootLogger;
}

export function childLogger(bindings: Record<string, unknown>): Logger {
  return getLogger().child(bindings);
}
