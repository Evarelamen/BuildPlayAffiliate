import express, { Express } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import pinoHttp from 'pino-http';
import { getLogger } from '../core/logger';
import type { AppServices } from '../bootstrap';
import { buildApiRouter, errorHandler } from './routes';

export function createApp(services: AppServices): Express {
  const app = express();
  app.use(helmet());
  app.use(cors());
  app.use(express.json({ limit: '1mb' }));
  app.use(pinoHttp({ logger: getLogger() }));
  app.use(buildApiRouter(services));
  app.use(errorHandler);
  return app;
}
