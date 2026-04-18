import React from 'react';
import PageHeader from '../components/PageHeader';

interface AgentRow {
  name: string;
  trigger: string;
  task: string;
}

const agents: AgentRow[] = [
  {
    name: 'Build_Research_Agent',
    trigger: 'Monthly',
    task: 'Update $600 build, validate compatibility, propose $800 tier',
  },
  {
    name: 'TikTok_Content_Agent',
    trigger: 'Daily',
    task: 'Generate 3 TikTok scripts with parent-friendly hooks',
  },
  {
    name: 'Landing_Page_Agent',
    trigger: 'Weekly',
    task: 'Update $600 build page and prebuilt comparison page',
  },
  {
    name: 'Email_Funnel_Agent',
    trigger: 'Weekly',
    task: 'Optimize ConvertKit email sequence for parents vs beginners',
  },
  {
    name: 'Compliance_and_Trust_Agent',
    trigger: 'Daily / Weekly / Monthly',
    task: 'Review all outputs for FTC disclosures and platform compliance',
  },
  {
    name: 'Human_Approval',
    trigger: 'Daily / Weekly / Monthly',
    task: 'Approve content for publishing and schedule TikToks',
  },
  {
    name: 'Publisher_Agent',
    trigger: 'Daily / Weekly',
    task: 'Publish landing page updates and schedule TikToks',
  },
  {
    name: 'CRO_Optimization_Agent',
    trigger: 'Weekly',
    task: 'Analyze last 7 days of analytics and recommend CRO improvements',
  },
  {
    name: 'Analytics_Agent',
    trigger: 'Daily / Weekly / Monthly',
    task: 'Compile performance report across watch time, CTR, conversions',
  },
];

const AgentsPage: React.FC = () => {
  return (
    <section>
      <PageHeader
        title="Agents"
        description="The 9 agents orchestrated by the BuildPlay workflow."
      />
      <ul className="agent-list">
        {agents.map((agent) => (
          <li key={agent.name} className="agent-list__item">
            <div className="agent-list__title">
              <strong>{agent.name}</strong>
              <span className="agent-list__trigger">{agent.trigger}</span>
            </div>
            <p className="agent-list__task">{agent.task}</p>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default AgentsPage;
