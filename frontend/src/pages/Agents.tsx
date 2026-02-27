import './Pages.css'

interface Agent {
  name: string
  trigger: string
  task: string
}

const agents: Agent[] = [
  { name: 'Build Research Agent', trigger: 'Monthly', task: 'Update $600 build, validate compatibility, propose $800 tier' },
  { name: 'TikTok Content Agent', trigger: 'Daily', task: 'Generate 3 TikTok scripts with parent-friendly hooks' },
  { name: 'Landing Page Agent', trigger: 'Weekly', task: 'Update build page and prebuilt comparison page' },
  { name: 'Email Funnel Agent', trigger: 'Weekly', task: 'Optimize ConvertKit sequences for parents vs beginners' },
  { name: 'Compliance & Trust Agent', trigger: 'Daily / Weekly / Monthly', task: 'Review FTC disclosures, claims, and platform compliance' },
  { name: 'Human Approval', trigger: 'Daily / Weekly / Monthly', task: 'Approve content for publishing' },
  { name: 'Publisher Agent', trigger: 'Daily / Weekly', task: 'Publish landing pages and schedule TikToks' },
  { name: 'CRO Optimization Agent', trigger: 'Weekly', task: 'Analyze analytics and recommend CRO improvements' },
  { name: 'Analytics Agent', trigger: 'Daily / Weekly / Monthly', task: 'Compile performance reports (watch time, CTR, conversions)' },
]

export default function Agents() {
  return (
    <div>
      <h1 className="page-title">Agents</h1>
      <p className="page-desc">All AI agents in the BuildPlay workflow.</p>

      <div className="table-wrapper">
        <table className="table">
          <thead>
            <tr>
              <th>Agent</th>
              <th>Trigger</th>
              <th>Task</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {agents.map((a) => (
              <tr key={a.name}>
                <td className="text-bold">{a.name}</td>
                <td><span className="badge">{a.trigger}</span></td>
                <td>{a.task}</td>
                <td><span className="badge badge--idle">Idle</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
