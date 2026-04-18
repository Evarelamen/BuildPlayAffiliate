import React from 'react';
import PageHeader from '../components/PageHeader';

const AnalyticsPage: React.FC = () => {
  return (
    <section>
      <PageHeader
        title="Analytics"
        description="Watch time, CTR, conversions, and revenue by build tier."
      />
      <p className="muted">Analytics_Agent reports and CRO recommendations will surface here.</p>
    </section>
  );
};

export default AnalyticsPage;
