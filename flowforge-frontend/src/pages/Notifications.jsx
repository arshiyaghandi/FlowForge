import React from 'react';
import { Bell, Check, Trash2, GitPullRequest, Clock, XCircle, AlertCircle, Calendar, Box } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import './Notifications.css';

export default function NotificationsPage() {
  const { notifications, markNotificationRead, markAllNotificationsRead } = useAppStore();

  const getIcon = (type) => {
    switch (type) {
      case 'PR_REVIEW': return <GitPullRequest size={16} className="text-accent" />;
      case 'TASK_DUE': return <Clock size={16} className="text-warning" />;
      case 'BUILD_FAILED': return <XCircle size={16} className="text-danger" />;
      case 'ISSUE_ASSIGNED': return <AlertCircle size={16} className="text-info" />;
      case 'SPRINT_REMINDER': return <Calendar size={16} className="text-teal" />;
      default: return <Box size={16} className="text-secondary" />;
    }
  };

  return (
    <div className="notifications-page animate-fade-in flex flex-col gap-6">
      <div className="page-header flex justify-between items-center">
        <div>
          <h2 className="page-title flex items-center gap-2">
            <Bell size={20} className="text-accent" /> Notification Center
          </h2>
          <p className="page-subtitle">Real-time alerts for PR reviews, task deadlines, build statuses, and Docker events</p>
        </div>
        <button className="btn btn-outline btn-sm flex items-center gap-1" onClick={markAllNotificationsRead}>
          <Check size={14} /> Mark all read
        </button>
      </div>

      <div className="card p-0 overflow-hidden">
        <div className="notif-feed flex flex-col">
          {notifications.map((n) => (
            <div
              key={n.id}
              className={`notif-row p-4 border-b border-subtle flex items-center justify-between transition-colors ${!n.isRead ? 'bg-input' : ''}`}
            >
              <div className="flex items-center gap-4">
                <div className="notif-icon-box p-2 bg-secondary rounded-lg border border-subtle">
                  {getIcon(n.type)}
                </div>
                <div>
                  <div className="fw-600 text-sm text-primary flex items-center gap-2">
                    {n.title}
                    {!n.isRead && <span className="status-dot running" />}
                  </div>
                  <div className="text-xs text-secondary mt-0.5">{n.message}</div>
                  <div className="text-xxs text-tertiary mt-1">{n.createdAt}</div>
                </div>
              </div>

              {!n.isRead && (
                <button className="btn btn-ghost btn-sm text-xs text-accent" onClick={() => markNotificationRead(n.id)}>
                  Mark read
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
