import PageHeader from '../components/PageHeader'

const agents = [
  { name: 'Build_Research_Agent', trigger: 'Monthly' },
  { name: 'TikTok_Content_Agent', trigger: 'Daily' },
  { name: 'Landing_Page_Agent', trigger: 'Weekly' },
  { name: 'Email_Funnel_Agent', trigger: 'Weekly' },
  { name: 'Compliance_and_Trust_Agent', trigger: 'Daily / Weekly / Monthly' },
  { name: 'Human_Approval', trigger: 'Daily / Weekly / Monthly' },
  { name: 'Publisher_Agent', trigger: 'Daily / Weekly' },
  { name: 'CRO_Optimization_Agent', trigger: 'Weekly' },
  { name: 'Analytics_Agent', trigger: 'Daily / Weekly / Monthly' },
]

export default function Agents() {
  return (
    <div>
      <PageHeader
        title="Agents"
        description="Specialized agents orchestrating research, content, compliance, and analytics."
      />
      <ul className="divide-y divide-slate-200 overflow-hidden rounded-lg border border-slate-200 bg-white">
        {agents.map((agent) => (
          <li
            key={agent.name}
            className="flex items-center justify-between px-4 py-3"
          >
            <span className="font-medium text-slate-900">{agent.name}</span>
            <span className="text-sm text-slate-500">{agent.trigger}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
