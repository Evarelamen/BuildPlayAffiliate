import type { Agent } from '@/types'

const AGENTS: Agent[] = [
  {
    id: 'build-research',
    name: 'Build_Research_Agent',
    description: 'Updates $600 build and proposes $800 tier',
    triggers: ['monthly'],
    status: 'idle',
  },
  {
    id: 'tiktok-content',
    name: 'TikTok_Content_Agent',
    description: 'Generates 3 TikTok scripts for $600 build',
    triggers: ['daily'],
    status: 'idle',
  },
  {
    id: 'landing-page',
    name: 'Landing_Page_Agent',
    description: 'Updates $600 build and prebuilt comparison pages',
    triggers: ['weekly'],
    dependsOn: ['build-research'],
    status: 'idle',
  },
  {
    id: 'email-funnel',
    name: 'Email_Funnel_Agent',
    description: 'Optimizes ConvertKit sequences for parents vs beginners',
    triggers: ['weekly'],
    dependsOn: ['landing-page'],
    status: 'idle',
  },
  {
    id: 'compliance',
    name: 'Compliance_and_Trust_Agent',
    description: 'Reviews outputs for FTC disclosure and platform compliance',
    triggers: ['daily', 'weekly', 'monthly'],
    dependsOn: ['tiktok-content', 'landing-page', 'email-funnel'],
    status: 'idle',
  },
  {
    id: 'human-approval',
    name: 'Human_Approval',
    description: 'Approves content for publishing',
    triggers: ['daily', 'weekly', 'monthly'],
    dependsOn: ['compliance'],
    status: 'idle',
  },
  {
    id: 'publisher',
    name: 'Publisher_Agent',
    description: 'Publishes landing pages and schedules TikToks',
    triggers: ['daily', 'weekly'],
    dependsOn: ['human-approval'],
    status: 'idle',
  },
  {
    id: 'cro',
    name: 'CRO_Optimization_Agent',
    description: 'Recommends CRO improvements from last 7 days of analytics',
    triggers: ['weekly'],
    dependsOn: ['publisher'],
    status: 'idle',
  },
  {
    id: 'analytics',
    name: 'Analytics_Agent',
    description: 'Compiles performance reports across tiers',
    triggers: ['daily', 'weekly', 'monthly'],
    dependsOn: ['publisher'],
    status: 'idle',
  },
]

function Agents() {
  return (
    <section className="space-y-4">
      <header>
        <h2 className="text-2xl font-semibold text-slate-900">Agents</h2>
        <p className="mt-1 text-sm text-slate-600">
          The nine specialized agents defined in the BuildPlay workflow spec.
        </p>
      </header>
      <ul className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {AGENTS.map((agent) => (
          <li
            key={agent.id}
            className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-sm font-semibold text-slate-900">{agent.name}</h3>
                <p className="mt-1 text-sm text-slate-600">{agent.description}</p>
              </div>
              <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                {agent.status}
              </span>
            </div>
            <dl className="mt-4 grid grid-cols-2 gap-2 text-xs text-slate-500">
              <div>
                <dt className="font-medium text-slate-700">Triggers</dt>
                <dd className="mt-0.5 capitalize">{agent.triggers.join(', ')}</dd>
              </div>
              <div>
                <dt className="font-medium text-slate-700">Depends on</dt>
                <dd className="mt-0.5">{agent.dependsOn?.join(', ') ?? '—'}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Agents
