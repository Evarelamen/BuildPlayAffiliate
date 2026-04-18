import React from 'react';
import PageHeader from '../components/PageHeader';

const ContentPage: React.FC = () => {
  return (
    <section>
      <PageHeader
        title="Content"
        description="TikTok scripts, landing page drafts, and email sequences."
      />
      <p className="muted">Draft content from content agents will appear here for review.</p>
    </section>
  );
};

export default ContentPage;
