import React from 'react';
import PageHeader from '../components/PageHeader';

const SettingsPage: React.FC = () => {
  return (
    <section>
      <PageHeader
        title="Settings"
        description="Integrations (ConvertKit, Ahrefs, Hootsuite, GA) and workflow configuration."
      />
      <p className="muted">API keys and workflow toggles will live here.</p>
    </section>
  );
};

export default SettingsPage;
