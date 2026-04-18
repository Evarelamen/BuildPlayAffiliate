import React from 'react';
import PageHeader from '../components/PageHeader';

const BuildsPage: React.FC = () => {
  return (
    <section>
      <PageHeader
        title="Builds"
        description="Manage the $600 build and the upcoming $800 tier."
      />
      <p className="muted">Build specs, compatibility reports, and price history will live here.</p>
    </section>
  );
};

export default BuildsPage;
