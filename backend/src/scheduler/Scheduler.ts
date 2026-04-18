import cron, { ScheduledTask } from 'node-cron';
import type { Logger } from 'pino';
import { childLogger } from '../core/logger';
import { Orchestrator } from '../agents/Orchestrator';
import { TriggerKind } from '../agents/types';

export interface ScheduleDefinition {
  trigger: TriggerKind;
  cronExpression: string;
}

export interface SchedulerOptions {
  orchestrator: Orchestrator;
  timezone?: string;
  logger?: Logger;
}

export const DEFAULT_TRIGGER_SCHEDULES: ScheduleDefinition[] = [
  { trigger: 'DAILY', cronExpression: '0 7 * * *' }, // 07:00 every day
  { trigger: 'WEEKLY', cronExpression: '0 7 * * MON' }, // 07:00 Mondays
  { trigger: 'MONTHLY', cronExpression: '0 7 1 * *' }, // 07:00 on the 1st
];

/**
 * Wraps node-cron and invokes `Orchestrator.runTrigger()` for each scheduled
 * trigger. Registration is idempotent; starting after an already-started
 * instance is a no-op.
 */
export class Scheduler {
  private readonly orchestrator: Orchestrator;
  private readonly timezone?: string;
  private readonly logger: Logger;
  private readonly tasks: ScheduledTask[] = [];
  private started = false;

  constructor(opts: SchedulerOptions) {
    this.orchestrator = opts.orchestrator;
    this.timezone = opts.timezone;
    this.logger = opts.logger ?? childLogger({ component: 'scheduler' });
  }

  start(schedules: ScheduleDefinition[] = DEFAULT_TRIGGER_SCHEDULES): void {
    if (this.started) {
      this.logger.warn('scheduler.start.already_running');
      return;
    }
    for (const { trigger, cronExpression } of schedules) {
      if (!cron.validate(cronExpression)) {
        throw new Error(
          `Invalid cron expression for trigger ${trigger}: "${cronExpression}"`,
        );
      }
      const task = cron.schedule(
        cronExpression,
        () => {
          this.orchestrator
            .runTrigger(trigger)
            .catch((err) =>
              this.logger.error({ err: String(err), trigger }, 'scheduler.run.error'),
            );
        },
        { timezone: this.timezone },
      );
      this.tasks.push(task);
      this.logger.info({ trigger, cronExpression, timezone: this.timezone }, 'scheduler.task.registered');
    }
    this.started = true;
  }

  stop(): void {
    for (const t of this.tasks) t.stop();
    this.tasks.length = 0;
    this.started = false;
  }
}
