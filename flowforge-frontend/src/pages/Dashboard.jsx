import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart, Bar, XAxis, YAxis, ResponsiveContainer,
  LineChart, Line, Tooltip, Legend
} from 'recharts';
import {
  Flame, GitBranch, Play, Pause,
  RotateCcw, RefreshCcw, Sparkles, Folder, CheckSquare, FileText,
  Clock, Plus, Calendar as CalendarIcon, CheckCircle, XCircle, Layers,
  GitCommit, AlertCircle, Inbox
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import './Dashboard.css';

// ── Empty-state placeholder component ──
function EmptyState({ icon: Icon, title, description }) {
  return (
    <div className="empty-state flex flex-col items-center justify-center gap-2 py-6 text-center">
      <div className="empty-state-icon" style={{ opacity: 0.3 }}>
        <Icon size={32} />
      </div>
      <div className="text-sm fw-500 text-secondary">{title}</div>
      {description && <div className="text-xs text-tertiary" style={{ maxWidth: 240 }}>{description}</div>}
    </div>
  );
}

// ── Generate empty heatmap data (365 days, all zeros) ──
const emptyHeatmapDays = Array.from({ length: 365 }, (_, i) => {
  const d = new Date();
  d.setDate(d.getDate() - (364 - i));
  return { date: d.toISOString().split('T')[0], count: 0 };
});

export default function Dashboard() {
  const {
    tasks,
    projects,
    userProfile,
    notifications,
    calendarEvents,
    scratchpad,
    setScratchpad,
    timerActive,
    timerSeconds,
    timerMode,
    timerSessions,
    startTimer,
    pauseTimer,
    resetTimer,
    tickTimer,
    updateTaskStatus,
    refreshGitData,
    recentCommits,
    githubContributions,
    githubTotalContributions,
    refreshGithubContributions,
    googleEvents,
    syncGoogleCalendarEvents,
  } = useAppStore();

  const googleAuthToken = useAppStore(state => state.googleAuthToken);

  // Tick timer
  useEffect(() => {
    let interval = null;
    if (timerActive) {
      interval = setInterval(() => tickTimer(), 1000);
    }
    return () => clearInterval(interval);
  }, [timerActive, tickTimer]);

  // Load recent Git commits & GitHub contributions on mount
  useEffect(() => {
    refreshGitData();
    refreshGithubContributions();
    if (googleAuthToken) {
      syncGoogleCalendarEvents();
    }
  }, [googleAuthToken]);

  const formatTime = (secs) => {
    const mins = Math.floor(secs / 60);
    const s = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;
  const tasksDone = tasks.filter(t => t.status === 'DONE').length;
  const tasksInProgress = tasks.filter(t => t.status === 'IN_PROGRESS').length;
  const activeTasks = tasks.filter(t => t.status === 'IN_PROGRESS' || t.status === 'TODO');
  const totalCommits = recentCommits.length;

  // Dynamic greeting
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  const today = new Date();
  const dateStr = today.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  // Sorted upcoming calendar events (local + Google events)
  const upcomingEvents = [...calendarEvents, ...googleEvents]
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 4);

  return (
    <div className="dashboard animate-fade-in">
      {/* ── HEADER ROW ── */}
      <div className="dashboard-header-row flex justify-between items-center">
        <div>
          <h2 className="text-2xl fw-700 dashboard-greeting">{greeting}, {userProfile.name.split(' ')[0]}! 👋</h2>
          <p className="text-secondary text-sm mt-1">{dateStr} • Welcome to FlowForge Developer OS.</p>
        </div>
        <div className="streak-badge flex items-center gap-2">
          <Flame size={18} className="text-warning" />
          <span className="fw-600 text-sm">{userProfile.streak || 0} DAY STREAK</span>
        </div>
      </div>

      {/* ── GRID LAYOUT ── */}
      <div className="dashboard-grid">

        {/* 1. Today's Plan & Tasks */}
        <div className="card widget col-span-2 row-span-2">
          <div className="widget-header">
            <h3 className="widget-title"><CheckSquare size={16} /> Today's Plan</h3>
            <span className="badge badge-purple">{tasksInProgress} In Progress</span>
          </div>
          <div className="task-list">
            {activeTasks.length === 0 ? (
              <EmptyState icon={CheckSquare} title="No tasks yet" description="Create tasks from the Kanban board to see them here." />
            ) : (
              activeTasks.slice(0, 5).map(task => (
                <div key={task.id} className="task-item flex items-center gap-3">
                  <input
                    type="checkbox"
                    className="task-checkbox"
                    checked={task.status === 'DONE'}
                    onChange={() => updateTaskStatus(task.id, task.status === 'DONE' ? 'IN_PROGRESS' : 'DONE')}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="task-title text-sm fw-500 truncate">{task.title}</div>
                    <div className="task-project text-xs text-secondary">{projects.find(p => p.id === task.projectId)?.name}</div>
                  </div>
                  <span className={`badge badge-${task.priority === 'HIGH' ? 'danger' : task.priority === 'MEDIUM' ? 'warning' : 'info'}`}>
                    {task.priority}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* 2. Focus Pomodoro Timer */}
        <div className="card widget">
          <div className="widget-header">
            <h3 className="widget-title"><Clock size={16} /> Focus Mode</h3>
            <span className="badge badge-teal">Session #{timerSessions + 1}</span>
          </div>
          <div className="focus-timer-body flex flex-col items-center justify-center gap-3">
            <div className={`timer-display mono ${timerActive ? 'animate-pulse-glow text-accent' : ''}`}>{formatTime(timerSeconds)}</div>
            <div className="timer-mode text-xs text-secondary fw-500">{timerMode} SESSION</div>
            <div className="timer-controls flex gap-2">
              {timerActive ? (
                <button className="btn btn-outline btn-sm btn-icon" onClick={pauseTimer}><Pause size={14} /></button>
              ) : (
                <button className="btn btn-primary btn-sm btn-icon" onClick={startTimer}><Play size={14} /></button>
              )}
              <button className="btn btn-outline btn-sm btn-icon" onClick={resetTimer}><RotateCcw size={14} /></button>
            </div>
          </div>
        </div>

        {/* 3. Productivity Score */}
        <div className="card widget">
          <div className="widget-header">
            <h3 className="widget-title">Productivity Score</h3>
          </div>
          <div className="radial-score-body flex items-center justify-between">
            <div className="score-chart-wrap flex items-center justify-center relative" style={{ width: 80, height: 80 }}>
              <svg width="80" height="80" viewBox="0 0 80 80">
                <circle cx="40" cy="40" r="32" stroke="rgba(255,255,255,0.06)" strokeWidth="8" fill="none" />
                <circle cx="40" cy="40" r="32" stroke="#7c6aff" strokeWidth="8" fill="none"
                        strokeDasharray="201" strokeDashoffset={201 - (201 * (tasksDone / Math.max(tasks.length, 1)))} strokeLinecap="round" transform="rotate(-90 40 40)" />
              </svg>
              <div className="score-overlay absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="score-num fw-700 text-base">{tasks.length > 0 ? Math.round(tasksDone / tasks.length * 100) : 0}%</span>
                <span className="score-lbl text-xxs text-tertiary">Done</span>
              </div>
            </div>
            <div className="score-stats flex-1 flex flex-col gap-1 pl-3">
              <div className="flex justify-between text-xs"><span className="text-secondary">Tasks Done:</span><span className="fw-600">{tasksDone}</span></div>
              <div className="flex justify-between text-xs"><span className="text-secondary">In Progress:</span><span className="fw-600">{tasksInProgress}</span></div>
              <div className="flex justify-between text-xs"><span className="text-secondary">Unread Alerts:</span><span className="fw-600">{unreadCount}</span></div>
            </div>
          </div>
        </div>

        {/* 4. Active Sprint */}
        <div className="card widget col-span-2">
          <div className="widget-header">
            <h3 className="widget-title"><Layers size={16} /> Active Sprint</h3>
          </div>
          {tasks.length === 0 ? (
            <EmptyState icon={Layers} title="No active sprint" description="Create tasks and assign them to a sprint to track progress here." />
          ) : (
            <div className="sprint-body flex flex-col gap-3">
              <div className="flex justify-between items-center">
                <div>
                  <div className="text-md fw-600">Current Sprint</div>
                  <div className="text-xs text-secondary italic mt-1">Track your sprint progress here</div>
                </div>
                <div className="text-right">
                  <span className="text-sm fw-600">{tasksDone}</span>
                  <span className="text-xs text-secondary"> / {tasks.length} tasks</span>
                </div>
              </div>
              <div className="progress-bar">
                <div className="progress-bar-fill" style={{ width: `${tasks.length > 0 ? Math.round(tasksDone / tasks.length * 100) : 0}%`, background: 'var(--accent-primary)' }}></div>
              </div>
            </div>
          )}
        </div>

        {/* 5. Projects Overview */}
        <div className="card widget col-span-2 row-span-2">
          <div className="widget-header">
            <h3 className="widget-title"><Folder size={16} /> Projects Overview</h3>
            <Link to="/projects" className="widget-action">View all</Link>
          </div>
          <div className="dashboard-project-list flex flex-col gap-4">
            {projects.length === 0 ? (
              <EmptyState icon={Folder} title="No projects yet" description="Go to Projects to create your first project." />
            ) : (
              projects.map(proj => (
                <div key={proj.id} className="dash-project-card flex flex-col gap-2">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <div className="proj-color-dot" style={{ background: proj.color }} />
                      <Link to={`/projects/${proj.id}`} className="fw-600 text-sm hover:underline">{proj.name}</Link>
                      {proj.key && <span className="badge badge-default text-xs">{proj.key}</span>}
                    </div>
                    <span className="text-xs fw-500">{proj.progress || 0}%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-bar-fill" style={{ width: `${proj.progress || 0}%`, background: proj.color }}></div>
                  </div>
                  <div className="flex justify-between items-center text-xs text-secondary">
                    <div className="flex gap-2">
                      {(proj.techStack || []).slice(0, 3).map(tech => (
                        <span key={tech} className="text-xs font-mono">{tech}</span>
                      ))}
                    </div>
                    {proj.memberCount && <span>{proj.memberCount} members</span>}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* 6. Git Activity */}
        <div className="card widget col-span-2">
          <div className="widget-header">
            <h3 className="widget-title"><GitBranch size={16} /> Recent Git Activity</h3>
            <button onClick={refreshGitData} className="btn btn-outline btn-sm btn-icon ml-2" title="Refresh Git Activity"><RefreshCcw size={14} /></button>
            <Link to="/git" className="widget-action">View all</Link>
          </div>
          <div className="commit-list flex flex-col gap-2">
            {(!recentCommits || recentCommits.length === 0) ? (
              <EmptyState icon={GitCommit} title="No recent commits" description="Open a Git repository to see your recent commit history here." />
            ) : (
              recentCommits.map((c, idx) => (
                <div key={c.sha || idx} className="commit-item flex justify-between items-center gap-4">
                  <div className="flex items-center gap-2 truncate">
                    <span className="commit-sha mono text-xs text-accent">{c.sha}</span>
                    <span className="commit-msg text-sm truncate">{c.message}</span>
                  </div>
                  <span className="text-xs text-secondary whitespace-nowrap">{c.date}</span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* 7. Upcoming Events */}
        <div className="card widget col-span-2">
          <div className="widget-header">
            <h3 className="widget-title"><CalendarIcon size={16} /> Upcoming</h3>
            <Link to="/calendar" className="widget-action">Calendar</Link>
          </div>
          <div className="deadlines-list flex flex-col gap-2">
            {upcomingEvents.length === 0 ? (
              <EmptyState icon={CalendarIcon} title="No upcoming events" description="Add events from the Calendar page." />
            ) : (
              upcomingEvents.map(ev => (
                <div key={ev.id} className="deadline-item flex justify-between items-center text-xs">
                  <div className="min-w-0">
                    <div className="fw-500 truncate">{ev.title}</div>
                    <div className="text-secondary text-xxs">{ev.date} • {ev.time || 'All day'}</div>
                  </div>
                  <span className="badge" style={{ background: `${ev.color}20`, color: ev.color }}>{ev.type}</span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* 8. Quick Scratchpad */}
        <div className="card widget col-span-2">
          <div className="widget-header">
            <h3 className="widget-title"><FileText size={16} /> Quick Scratchpad</h3>
          </div>
          <div className="quick-scratchpad flex flex-col gap-2">
            <textarea
              className="input scratchpad-textarea"
              placeholder="Paste logs, quick notes, or reminders..."
              rows={3}
              value={scratchpad}
              onChange={(e) => setScratchpad(e.target.value)}
            />
            <span className="text-xxs text-secondary">Auto-saves to localStorage</span>
          </div>
        </div>

        {/* 9. Contribution Heatmap */}
        <div className="card widget col-span-4">
          <div className="widget-header">
            <h3 className="widget-title">Contribution History (365 days)</h3>
            <span className="text-secondary text-xs">Total: {githubTotalContributions || 0} commits loaded</span>
          </div>
          <div className="heatmap-container overflow-auto">
            <div className="heatmap flex gap-0.5" style={{ width: 730, height: 100 }}>
              {Array.from({ length: 52 }).map((_, colIdx) => (
                <div key={colIdx} className="heatmap-column flex flex-col gap-0.5">
                  {Array.from({ length: 7 }).map((_, rowIdx) => {
                    const heatmapDaysToRender = githubContributions && githubContributions.length === 365
                      ? githubContributions
                      : emptyHeatmapDays;
                    const dayData = heatmapDaysToRender[colIdx * 7 + rowIdx] || { count: 0, date: '' };
                    let colorClass = 'lvl-0';
                    if (dayData.count >= 1 && dayData.count <= 2) colorClass = 'lvl-1';
                    else if (dayData.count >= 3 && dayData.count <= 5) colorClass = 'lvl-2';
                    else if (dayData.count >= 6 && dayData.count <= 8) colorClass = 'lvl-3';
                    else if (dayData.count > 8) colorClass = 'lvl-4';
                    return (
                      <div
                        key={rowIdx}
                        className={`heatmap-cell ${colorClass}`}
                        title={`${dayData.date}: ${dayData.count} commits`}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
