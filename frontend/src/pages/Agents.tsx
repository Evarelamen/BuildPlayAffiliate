import type { Agent } from '../types';

const AGENTS: Agent[] = [
  {
    id: 'build_research',
    name: 'Build Research Agent',
    description: 'Monthly $600 build refresh and $800 tier proposal.',
    triggers: ['Monthly'],
    dependsOn: [],
    status: 'idle',
  },
  {
    id: 'tiktok_content',
    name: 'TikTok Content Agent',
    description: 'Daily TikTok scripts with parent-friendly hooks.',
    triggers: ['Daily'],
    dependsOn: [],
    status: 'idle',
  },
  {
    id: 'landing_page',
    name: 'Landing Page Agent',
    description: 'Weekly landing page + prebuilt comparison refresh.',
    triggers: ['Weekly'],
    dependsOn: ['build_research'],
    status: 'idle',
  },
  {
    id: 'email_funnel',
    name: 'Email Funnel Agent',
    description: 'Weekly ConvertKit sequence optimization.',
    triggers: ['Weekly'],
    dependsOn: ['landing_page'],
    status: 'idle',
  },
  {
    id: 'compliance',
    name: 'Compliance & Trust Agent',
    description: 'FTC disclosures, platform compliance, misleading claims.',
    triggers: ['Daily', 'Weekly', 'Monthly'],
    dependsOn: ['tiktok_content', 'landing_page', 'email_funnel'],
    status: 'idle',
  },
  {
    id: 'human_approval',
    name: 'Human Approval',
    description: 'Final approval gate before publishing.',
    triggers: ['Daily', 'Weekly', 'Monthly'],
    dependsOn: ['compliance'],
    status: 'idle',
  },
  {
    id: 'publisher',
    name: 'Publisher Agent',
    description: 'Publishes landing pages and schedules TikToks.',
    triggers: ['Daily', 'Weekly'],
    dependsOn: ['human_approval'],
    status: 'idle',
  },
  {
    id: 'cro',
    name: 'CRO Optimization Agent',
    description: 'Weekly CRO recommendations from analytics.',
    triggers: ['Weekly'],
    dependsOn: ['publisher'],
    status: 'idle',
  },
  {
    id: 'analytics',
    name: 'Analytics Agent',
    description: 'Performance reports across daily / weekly / monthly.',
    triggers: ['Daily', 'Weekly', 'Monthly'],
    dependsOn: ['publisher'],
    status: 'idle',
  },
];

export function Agents() {
  return (
    <>
      <header className="page-header">
        <h1>Agents</h1>
        <p>Inventory of BuildPlay orchestration agents and their triggers.</p>
      </header>

      {AGENTS.map((agent) => (
        <section className="card" key={agent.id}>
          <h2>{agent.name}</h2>
          <p>{agent.description}</p>
          <p className="placeholder-note">
            Triggers: {agent.triggers.join(', ')}
            {agent.dependsOn.length > 0 && (
              <> &middot; Depends on: {agent.dependsOn.join(', ')}</>
            )}
          </p>
        </section>
      ))}
    </>
  );
}
