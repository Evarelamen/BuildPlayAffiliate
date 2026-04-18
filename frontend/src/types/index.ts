export type AgentTrigger = 'Daily' | 'Weekly' | 'Monthly';

export type AgentStatus =
  | 'idle'
  | 'running'
  | 'completed'
  | 'blocked'
  | 'failed';

export interface Agent {
  id: string;
  name: string;
  description: string;
  triggers: AgentTrigger[];
  dependsOn: string[];
  status: AgentStatus;
}

export type ComplianceStatus = 'pending' | 'approved' | 'rejected';

export interface ComplianceReview {
  id: string;
  contentType: 'tiktok_script' | 'landing_page' | 'email';
  status: ComplianceStatus;
  notes?: string;
  createdAt: string;
}

export interface ApprovalItem {
  id: string;
  title: string;
  agent: string;
  createdAt: string;
  status: 'awaiting_approval' | 'approved' | 'rejected';
}
