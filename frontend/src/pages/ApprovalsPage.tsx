import React from 'react';
import PageHeader from '../components/PageHeader';

const ApprovalsPage: React.FC = () => {
  return (
    <section>
      <PageHeader
        title="Approvals"
        description="Human-in-the-loop queue required before publishing."
      />
      <p className="muted">Pending approvals from Human_Approval gate will appear here.</p>
    </section>
  );
};

export default ApprovalsPage;
