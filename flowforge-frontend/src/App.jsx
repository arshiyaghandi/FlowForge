import { Routes, Route, Navigate } from 'react-router-dom';
import AppShell from './components/layout/AppShell';
import Dashboard from './pages/Dashboard';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import Tasks from './pages/Tasks';
import Git from './pages/Git';
import Documentation from './pages/Documentation';
import Calendar from './pages/Calendar';
import Analytics from './pages/Analytics';
import AIAssistant from './pages/AIAssistant';
import Terminal from './pages/Terminal';
import Notes from './pages/Notes';
import NotificationsPage from './pages/Notifications';
import Settings from './pages/Settings';

export default function App() {
  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:id" element={<ProjectDetail />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/git" element={<Git />} />
        <Route path="/docs" element={<Documentation />} />
        <Route path="/calendar" element={<Calendar />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/ai" element={<AIAssistant />} />
        <Route path="/terminal" element={<Terminal />} />
        <Route path="/notes" element={<Notes />} />
        <Route path="/notifications" element={<NotificationsPage />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppShell>
  );
}
