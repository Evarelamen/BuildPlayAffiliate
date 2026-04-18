import React from 'react';

interface PageHeaderProps {
  title: string;
  description?: string;
}

const PageHeader: React.FC<PageHeaderProps> = ({ title, description }) => {
  return (
    <header className="page-header">
      <h2>{title}</h2>
      {description ? <p className="page-header__description">{description}</p> : null}
    </header>
  );
};

export default PageHeader;
