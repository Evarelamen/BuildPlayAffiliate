import { PublishingChecklist } from "./components/PublishingChecklist.jsx";

export default function App() {
  return (
    <main>
      <h1>BuildPlay Affiliate Workflow Console</h1>
      <PublishingChecklist complianceApproved={false} humanApproved={false} />
    </main>
  );
}
