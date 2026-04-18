import React from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';

const NotFoundPage: React.FC = () => {
  return (
    <section>
      <PageHeader title="Page not found" description="That route doesn't exist yet." />
      <p>
        <Link to="/dashboard">Return to the dashboard</Link>
      </p>
    </section>
  );
};

export default NotFoundPage;
