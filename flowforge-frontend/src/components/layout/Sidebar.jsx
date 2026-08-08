import { NavLink, useLocation } from 'react-router-dom';
import NavItem from './NavItem';
import {
  LayoutDashboard, FolderKanban, CheckSquare, GitBranch,
  BookOpen, Calendar, BarChart3, Sparkles, StickyNote,
  Box, TerminalSquare, Bell, Settings, ChevronLeft,
  ChevronRight, Flame, User
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import './Sidebar.css';

const NAV = [
  { section: 'MAIN', items: [
    { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/projects', icon: FolderKanban, label: 'Projects' },
    { to: '/tasks', icon: CheckSquare, label: 'Tasks' },
  ]},
  { section: 'DEV TOOLS', items: [
    { to: '/git', icon: GitBranch, label: 'Git' },
    { to: '/docs', icon: BookOpen, label: 'Docs' },
    { to: '/calendar', icon: Calendar, label: 'Calendar' },
    { to: '/terminal', icon: TerminalSquare, label: 'Terminal' },
  ]},
  { section: 'PRODUCTIVITY', items: [
    { to: '/analytics', icon: BarChart3, label: 'Analytics' },
    { to: '/ai', icon: Sparkles, label: 'AI Assistant' },
    { to: '/notes', icon: StickyNote, label: 'Notes' },
  ]},
];

export default function Sidebar() {
  const { sidebarCollapsed, toggleSidebar, notifications, userProfile } = useAppStore();
  const unread = notifications.filter(n => !n.isRead).length;
  const location = useLocation();

  return (
    <>
      {/* Overlay for mobile when sidebar is open */}
      {!sidebarCollapsed && <div className="sidebar-overlay" onClick={toggleSidebar} aria-hidden="true"></div>}
      <aside role="navigation" aria-label="Main navigation" className={`sidebar ${sidebarCollapsed ? 'collapsed' : ''}`} >
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="logo-icon">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M12 2L2 7l10 5 10-5-10-5z" fill="#7c6aff" opacity="0.9"/>
            <path d="M2 17l10 5 10-5" stroke="#00d4aa" strokeWidth="2" strokeLinecap="round"/>
            <path d="M2 12l10 5 10-5" stroke="#7c6aff" strokeWidth="2" strokeLinecap="round" opacity="0.6"/>
          </svg>
        </div>
        {!sidebarCollapsed && (
          <div className="logo-text">
            <span className="logo-name">FlowForge</span>
            <span className="logo-tag">Developer OS</span>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="sidebar-nav">
        {NAV.map(({ section, items }) => (
          <div key={section} className="nav-section">
            {!sidebarCollapsed && <div className="nav-section-label">{section}</div>}
            {items.map(({ to, icon: Icon, label }) => {
              const isActive = to === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(to);
              return (
                <NavItem
                  key={to}
                  to={to}
                  Icon={Icon}
                  label={label}
                  isActive={isActive}
                  collapsed={sidebarCollapsed}
                />
              );
            })}
          </div>
        ))}
      </nav>

      {/* Bottom */}
      <div className="sidebar-bottom">
        <div className="divider" />

        {/* Notifications */}
        <div className="tooltip-wrap">
          <NavLink to="/notifications" className={`nav-item ${location.pathname === '/notifications' ? 'active' : ''}`}>
            <div className="nav-icon-wrap">
              <Bell size={17} />
              {unread > 0 && <span className="notif-badge">{unread}</span>}
            </div>
            {!sidebarCollapsed && <span>Notifications</span>}
          </NavLink>
          {sidebarCollapsed && <span className="tooltip">Notifications</span>}
        </div>

        {/* Settings */}
        <div className="tooltip-wrap">
          <NavLink to="/settings" className={`nav-item ${location.pathname === '/settings' ? 'active' : ''}`}>
            <Settings size={17} />
            {!sidebarCollapsed && <span>Settings</span>}
          </NavLink>
          {sidebarCollapsed && <span className="tooltip">Settings</span>}
        </div>

        {/* User */}
        <div className="sidebar-user">
          <div className="avatar avatar-sm" style={{ background: 'linear-gradient(135deg,#7c6aff,#00d4aa)', color: '#fff' }}>{userProfile?.initials || 'D'}</div>
          {!sidebarCollapsed && (
            <div className="user-info">
              <div className="user-name">{userProfile?.name || 'Developer'}</div>
              <div className="user-role flex items-center gap-1">
                <Flame size={10} style={{ color: '#f59e0b' }} />
                <span>{userProfile?.streak || 0} day streak</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Collapse toggle */}
      <button
        aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        className="sidebar-toggle"
        onClick={toggleSidebar}
        title={sidebarCollapsed ? 'Expand' : 'Collapse'}
      >
        {sidebarCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </button>
    </aside>
    </>
  );
}
