export type AgentTrigger = 'daily' | 'weekly' | 'monthly'

export type AgentStatus = 'idle' | 'running' | 'blocked' | 'failed' | 'completed'

export interface Agent {
  id: string
  name: string
  description: string
  triggers: AgentTrigger[]
  dependsOn?: string[]
  status: AgentStatus
  lastRunAt?: string
}

export interface ComplianceCheck {
  id: string
  agentId: string
  passed: boolean
  issues: string[]
  checkedAt: string
}

export interface ApprovalRequest {
  id: string
  resourceType: 'tiktok_script' | 'landing_page' | 'email'
  resourceId: string
  submittedAt: string
  approved?: boolean
  approvedBy?: string
}

export interface AnalyticsSnapshot {
  period: 'daily' | 'weekly' | 'monthly'
  tiktokWatchTimeSeconds?: number
  linkInBioCtr?: number
  affiliateClicks?: number
  affiliateConversions?: number
  revenueByTier?: Record<string, number>
}
