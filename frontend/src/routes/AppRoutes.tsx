import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import DashboardLayout from '../layouts/DashboardLayout';
import DashboardPage from '../pages/DashboardPage';
import AgentsPage from '../pages/AgentsPage';
import BuildsPage from '../pages/BuildsPage';
import ContentPage from '../pages/ContentPage';
import CompliancePage from '../pages/CompliancePage';
import ApprovalsPage from '../pages/ApprovalsPage';
import AnalyticsPage from '../pages/AnalyticsPage';
import SettingsPage from '../pages/SettingsPage';
import NotFoundPage from '../pages/NotFoundPage';

/**
 * Top-level route table for the BuildPlay dashboard.
 *
 * Each section maps to one of the agents / domains defined in
 * `buildplay-workflow-spec.md`.
 */
const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<DashboardLayout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="agents" element={<AgentsPage />} />
        <Route path="builds" element={<BuildsPage />} />
        <Route path="content" element={<ContentPage />} />
        <Route path="compliance" element={<CompliancePage />} />
        <Route path="approvals" element={<ApprovalsPage />} />
        <Route path="analytics" element={<AnalyticsPage />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
