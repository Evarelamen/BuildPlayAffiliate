import React from 'react';
import PageHeader from '../components/PageHeader';

const CompliancePage: React.FC = () => {
  return (
    <section>
      <PageHeader
        title="Compliance"
        description="FTC disclosures, platform policy, and claim review status."
      />
      <p className="muted">
        Compliance_and_Trust_Agent reports will be listed here. Content flagged here blocks publishing.
      </p>
    </section>
  );
};

export default CompliancePage;
