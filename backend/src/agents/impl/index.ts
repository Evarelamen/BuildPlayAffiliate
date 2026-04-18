import { BaseAgent } from '../BaseAgent';
import { AgentContext, AgentResult } from '../types';

/**
 * Placeholder agents. Each declares the trigger + dependsOn from
 * buildplay-workflow-spec.md and returns a structured no-op payload so the
 * orchestrator can exercise the full DAG end-to-end. Real integrations
 * (ChatGPT, Ahrefs, ConvertKit, Hootsuite, Pretty Links, GA) are follow-ups.
 */

export class BuildResearchAgent extends BaseAgent {
  constructor() {
    super({
      name: 'Build_Research_Agent',
      description: 'Update $600 build, validate compatibility, propose $800 tier.',
      trigger: 'MONTHLY',
      schedule: '0 6 1 * *', // 06:00 on the 1st of every month
    });
  }
  protected async execute(_ctx: AgentContext): Promise<AgentResult> {
    return {
      agentName: this.name,
      status: 'SUCCESS',
      output: {
        stub: true,
        updatedBuildIds: [],
        compatibilityReport: { issues: [] },
      },
    };
  }
}

export class TikTokContentAgent extends BaseAgent {
  constructor() {
    super({
      name: 'TikTok_Content_Agent',
      description: 'Generate 3 TikTok scripts daily with parent-friendly hooks.',
      trigger: 'DAILY',
      schedule: '0 8 * * *', // 08:00 daily
    });
  }
  protected async execute(_ctx: AgentContext): Promise<AgentResult> {
    return {
      agentName: this.name,
      status: 'SUCCESS',
      output: { stub: true, scripts: [] },
    };
  }
}

export class LandingPageAgent extends BaseAgent {
  constructor() {
    super({
      name: 'Landing_Page_Agent',
      description: 'Update $600 build page and prebuilt comparison page.',
      trigger: 'WEEKLY',
      dependsOn: ['Build_Research_Agent'],
      schedule: '0 9 * * MON',
    });
  }
  protected async execute(_ctx: AgentContext): Promise<AgentResult> {
    return {
      agentName: this.name,
      status: 'SUCCESS',
      output: { stub: true, pageDrafts: [] },
    };
  }
}

export class EmailFunnelAgent extends BaseAgent {
  constructor() {
    super({
      name: 'Email_Funnel_Agent',
      description: 'Optimize ConvertKit email sequence for parents vs beginners.',
      trigger: 'WEEKLY',
      dependsOn: ['Landing_Page_Agent'],
      schedule: '30 9 * * MON',
    });
  }
  protected async execute(_ctx: AgentContext): Promise<AgentResult> {
    return {
      agentName: this.name,
      status: 'SUCCESS',
      output: { stub: true, emailDrafts: [] },
    };
  }
}

export class ComplianceAndTrustAgent extends BaseAgent {
  constructor() {
    super({
      name: 'Compliance_and_Trust_Agent',
      description: 'Review outputs for FTC disclosures and platform compliance.',
      trigger: 'DAILY',
      additionalTriggers: ['WEEKLY', 'MONTHLY'],
      dependsOn: ['TikTok_Content_Agent', 'Landing_Page_Agent', 'Email_Funnel_Agent'],
      schedule: '0 10 * * *',
    });
  }
  protected async execute(ctx: AgentContext): Promise<AgentResult> {
    // Placeholder logic: automatically PASS if every upstream succeeded.
    // Real implementation will scan artifacts for disclosures and misleading claims.
    const allGood = Object.values(ctx.upstream).every((u) => u.status === 'SUCCESS');
    return {
      agentName: this.name,
      status: allGood ? 'SUCCESS' : 'BLOCKED',
      reason: allGood ? undefined : 'One or more upstream agents did not succeed',
      output: { stub: true, verdict: allGood ? 'PASS' : 'FAIL', findings: [] },
    };
  }
}

export class HumanApprovalAgent extends BaseAgent {
  constructor() {
    super({
      name: 'Human_Approval',
      description: 'Human approves content for publishing; blocks until decision recorded.',
      trigger: 'DAILY',
      additionalTriggers: ['WEEKLY', 'MONTHLY'],
      dependsOn: ['Compliance_and_Trust_Agent'],
      schedule: null, // not cron-scheduled; driven by dependency
    });
  }
  protected async execute(_ctx: AgentContext): Promise<AgentResult> {
    // Default safeguard: block until a human acts through the API.
    return {
      agentName: this.name,
      status: 'BLOCKED',
      reason: 'Awaiting human approval (POST /approvals/:artifactId)',
      output: { stub: true, awaitingApproval: true },
    };
  }
}

export class PublisherAgent extends BaseAgent {
  constructor() {
    super({
      name: 'Publisher_Agent',
      description: 'Publish landing-page updates and schedule TikToks.',
      trigger: 'DAILY',
      additionalTriggers: ['WEEKLY'],
      dependsOn: ['Human_Approval'],
      schedule: '0 11 * * *',
    });
  }
  protected async execute(_ctx: AgentContext): Promise<AgentResult> {
    return {
      agentName: this.name,
      status: 'SUCCESS',
      output: { stub: true, publishedUrls: [], scheduledPosts: [] },
    };
  }
}

export class CROOptimizationAgent extends BaseAgent {
  constructor() {
    super({
      name: 'CRO_Optimization_Agent',
      description: 'Analyze last 7 days of analytics and recommend CRO improvements.',
      trigger: 'WEEKLY',
      dependsOn: ['Publisher_Agent'],
      schedule: '0 12 * * FRI',
    });
  }
  protected async execute(_ctx: AgentContext): Promise<AgentResult> {
    return {
      agentName: this.name,
      status: 'SUCCESS',
      output: { stub: true, recommendations: [] },
    };
  }
}

export class AnalyticsAgent extends BaseAgent {
  constructor() {
    super({
      name: 'Analytics_Agent',
      description: 'Compile performance report across TikTok, landing pages, and email.',
      trigger: 'DAILY',
      additionalTriggers: ['WEEKLY', 'MONTHLY'],
      dependsOn: ['Publisher_Agent'],
      schedule: '0 23 * * *',
    });
  }
  protected async execute(_ctx: AgentContext): Promise<AgentResult> {
    return {
      agentName: this.name,
      status: 'SUCCESS',
      output: {
        stub: true,
        metrics: { watchTime: null, ctr: null, conversions: null, revenueByTier: {} },
      },
    };
  }
}

export function buildAllAgents(): BaseAgent[] {
  return [
    new BuildResearchAgent(),
    new TikTokContentAgent(),
    new LandingPageAgent(),
    new EmailFunnelAgent(),
    new ComplianceAndTrustAgent(),
    new HumanApprovalAgent(),
    new PublisherAgent(),
    new CROOptimizationAgent(),
    new AnalyticsAgent(),
  ];
}
