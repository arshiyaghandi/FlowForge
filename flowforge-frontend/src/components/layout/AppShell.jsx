import { useEffect } from 'react';
import { useAppStore } from '../../store/useAppStore';
import Sidebar from './Sidebar';
import TopBar from './TopBar';
import CommandPalette from './CommandPalette';
import FloatingCopilot from './FloatingCopilot';
import './AppShell.css';

export default function AppShell({ children }) {
  const { sidebarCollapsed, commandPaletteOpen, openCommandPalette, closeCommandPalette, toggleCopilot, copilotOpen } = useAppStore();

  useEffect(() => {
    const handleKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        commandPaletteOpen ? closeCommandPalette() : openCommandPalette();
      }
      if ((e.ctrlKey || e.metaKey) && e.key === 'j') {
        e.preventDefault();
        toggleCopilot();
      }
      if (e.key === 'Escape') {
        if (commandPaletteOpen) closeCommandPalette();
        if (copilotOpen) toggleCopilot();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [commandPaletteOpen, openCommandPalette, closeCommandPalette, toggleCopilot, copilotOpen]);

  return (
    <div className="app-shell">
      <Sidebar />
      <div className={`app-main ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        <TopBar />
        <main className="app-content">{children}</main>
      </div>
      {commandPaletteOpen && <CommandPalette />}
      <FloatingCopilot />
    </div>
  );
}
