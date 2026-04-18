import { Route, Routes } from 'react-router-dom';

import { Layout } from './components/Layout';
import { Agents } from './pages/Agents';
import { Analytics } from './pages/Analytics';
import { Approvals } from './pages/Approvals';
import { Compliance } from './pages/Compliance';
import { Content } from './pages/Content';
import { Dashboard } from './pages/Dashboard';
import { NotFound } from './pages/NotFound';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="agents" element={<Agents />} />
        <Route path="content" element={<Content />} />
        <Route path="compliance" element={<Compliance />} />
        <Route path="approvals" element={<Approvals />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
