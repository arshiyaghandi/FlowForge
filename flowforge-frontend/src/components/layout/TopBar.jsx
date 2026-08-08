import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Search, Bell, Clock, Sun, Moon } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import './TopBar.css';

export default function TopBar() {
  const location = useLocation();
  const { openCommandPalette, notifications, markAllNotificationsRead } = useAppStore();
  const [time, setTime] = useState(new Date());
  const [notifOpen, setNotifOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const unreadNotifs = notifications.filter((n) => !n.isRead);

  // Get Page Title
  const getPageTitle = () => {
    const path = location.pathname;
    if (path === '/') return 'Dashboard';
    if (path.startsWith('/projects/p')) {
      return 'Project Workspace';
    }
    if (path.startsWith('/projects')) return 'Projects';
    if (path.startsWith('/tasks')) return 'Global Tasks';
    if (path.startsWith('/git')) return 'Git Integration';
    if (path.startsWith('/docs')) return 'Documentation';
    if (path.startsWith('/calendar')) return 'Calendar';
    if (path.startsWith('/docker')) return 'Docker Container Hub';
    if (path.startsWith('/terminal')) return 'Integrated Terminal';
    if (path.startsWith('/analytics')) return 'Productivity Analytics';
    if (path.startsWith('/ai')) return 'FlowForge AI Assistant';
    if (path.startsWith('/notes')) return 'Knowledge Base Notes';
    if (path.startsWith('/notifications')) return 'Notification Center';
    if (path.startsWith('/settings')) return 'Settings';
    return 'FlowForge';
  };

  return (
    <header className="topbar">
      <div className="topbar-left">
        <h1 className="topbar-title">{getPageTitle()}</h1>
        <div className="topbar-breadcrumbs">
          <span className="breadcrumb-root">FlowForge</span>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-current">{getPageTitle()}</span>
        </div>
      </div>

      <div className="topbar-right">
        {/* Search Input trigger */}
        <div className="topbar-search-trigger" onClick={openCommandPalette}>
          <Search size={14} className="search-icon" />
          <span className="search-placeholder">Search workspace...</span>
          <kbd className="search-kbd">⌘K</kbd>
        </div>

        {/* Local Clock */}
        <div className="topbar-clock flex items-center gap-2 text-secondary text-sm">
          <Clock size={14} />
          <span className="mono">{time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
        </div>

        {/* Notifications Icon with Popup dropdown */}
        <div className="topbar-notif-wrap">
          <button className="topbar-btn relative" onClick={() => setNotifOpen(!notifOpen)}>
            <Bell size={16} />
            {unreadNotifs.length > 0 && <span className="topbar-notif-badge">{unreadNotifs.length}</span>}
          </button>

          {notifOpen && (
            <div className="topbar-notif-dropdown animate-scale-in">
              <div className="notif-dropdown-header flex justify-between items-center">
                <span className="fw-600">Notifications</span>
                {unreadNotifs.length > 0 && (
                  <button className="text-accent text-xs bg-none border-none cursor-pointer" onClick={markAllNotificationsRead}>
                    Clear all
                  </button>
                )}
              </div>
              <div className="notif-dropdown-list">
                {notifications.length === 0 ? (
                  <div className="notif-dropdown-empty text-secondary text-sm">No new notifications</div>
                ) : (
                  notifications.slice(0, 5).map((n) => (
                    <div key={n.id} className={`notif-dropdown-item ${!n.isRead ? 'unread' : ''}`}>
                      <div className="notif-item-title fw-500 text-xs">{n.title}</div>
                      <div className="notif-item-desc text-secondary text-xs">{n.message}</div>
                      <div className="notif-item-time text-tertiary text-xs">{n.createdAt}</div>
                    </div>
                  ))
                )}
              </div>
              <div className="notif-dropdown-footer">
                <Link to="/notifications" onClick={() => setNotifOpen(false)} className="view-all-link">
                  View all in notifications page
                </Link>
              </div>
            </div>
          )}
        </div>

        <div className="divider-v" />

        {/* User Info */}
        <div className="topbar-user-avatar">
          <div className="avatar avatar-md" style={{ background: 'linear-gradient(135deg,#7c6aff,#00d4aa)', color: '#fff' }}>AG</div>
        </div>
      </div>
    </header>
  );
}
