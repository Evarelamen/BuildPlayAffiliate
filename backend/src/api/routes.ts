import { Router, Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import type { AppServices } from '../bootstrap';
import { TriggerKind } from '../agents/types';

const triggerSchema = z.enum(['DAILY', 'WEEKLY', 'MONTHLY', 'MANUAL']);
const runFilterSchema = z.object({
  agent: z.string().optional(),
  trigger: triggerSchema.optional(),
  status: z
    .enum(['PENDING', 'RUNNING', 'SUCCESS', 'FAILED', 'BLOCKED', 'SKIPPED'])
    .optional(),
  limit: z.coerce.number().int().positive().max(500).optional(),
});

const approvalBodySchema = z.object({
  approver: z.string().min(1),
  decision: z.enum(['APPROVED', 'REJECTED', 'CHANGES_REQUESTED']),
  notes: z.string().optional(),
});

export function buildApiRouter(services: AppServices): Router {
  const router = Router();
  const { registry, orchestrator, store } = services;

  router.get('/health', (_req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  router.get('/ready', async (_req, res) => {
    // Without a DB wired in yet, readiness is equivalent to liveness.
    // When Prisma is connected, ping the DB here.
    res.json({ ready: true, time: new Date().toISOString() });
  });

  router.get('/agents', (_req, res) => {
    res.json({
      agents: registry.list().map((a) => ({
        name: a.name,
        description: a.description,
        trigger: a.trigger,
        additionalTriggers: a.additionalTriggers,
        dependsOn: a.dependsOn,
        schedule: a.schedule,
      })),
    });
  });

  router.get('/agents/:name', (req, res) => {
    const agent = registry.get(req.params.name);
    if (!agent) {
      res.status(404).json({ error: 'Agent not found' });
      return;
    }
    res.json({
      name: agent.name,
      description: agent.description,
      trigger: agent.trigger,
      additionalTriggers: agent.additionalTriggers,
      dependsOn: agent.dependsOn,
      schedule: agent.schedule,
    });
  });

  router.get('/runs', async (req, res, next) => {
    try {
      const parsed = runFilterSchema.parse(req.query);
      const runs = await store.list({
        agentName: parsed.agent,
        trigger: parsed.trigger,
        status: parsed.status,
        limit: parsed.limit ?? 100,
      });
      res.json({ runs });
    } catch (err) {
      next(err);
    }
  });

  router.get('/runs/:id', async (req, res, next) => {
    try {
      const run = await store.find(req.params.id);
      if (!run) {
        res.status(404).json({ error: 'Run not found' });
        return;
      }
      res.json({ run });
    } catch (err) {
      next(err);
    }
  });

  router.post('/triggers/:trigger/run', async (req, res, next) => {
    try {
      const trigger = triggerSchema.parse(req.params.trigger.toUpperCase()) as TriggerKind;
      const summary = await orchestrator.runTrigger(trigger);
      res.status(202).json(summary);
    } catch (err) {
      next(err);
    }
  });

  router.post('/approvals/:artifactId', (req, res, next) => {
    try {
      const body = approvalBodySchema.parse(req.body);
      // Persistence of approvals will be wired to Prisma in a follow-up.
      res.status(202).json({
        artifactId: req.params.artifactId,
        decision: body.decision,
        approver: body.approver,
        notes: body.notes ?? null,
        decidedAt: new Date().toISOString(),
        stored: false,
      });
    } catch (err) {
      next(err);
    }
  });

  return router;
}

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  if (err instanceof z.ZodError) {
    res.status(400).json({ error: 'ValidationError', issues: err.issues });
    return;
  }
  const message = err instanceof Error ? err.message : 'Unknown error';
  res.status(500).json({ error: 'InternalServerError', message });
}
