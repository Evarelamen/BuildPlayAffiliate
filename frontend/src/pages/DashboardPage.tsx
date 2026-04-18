import React from 'react';
import PageHeader from '../components/PageHeader';

const cards = [
  { label: 'Agents online', value: '—' },
  { label: 'Pending approvals', value: '—' },
  { label: 'TikTok posts scheduled', value: '—' },
  { label: 'Revenue (MTD)', value: '—' },
];

const DashboardPage: React.FC = () => {
  return (
    <section>
      <PageHeader
        title="Dashboard"
        description="Overview of the BuildPlay affiliate workflow."
      />
      <div className="card-grid">
        {cards.map((card) => (
          <div key={card.label} className="card">
            <div className="card__label">{card.label}</div>
            <div className="card__value">{card.value}</div>
          </div>
        ))}
      </div>
      <p className="muted">
        Data hookups will be wired to the backend API once the agent endpoints are
        available.
      </p>
    </section>
  );
};

export default DashboardPage;
