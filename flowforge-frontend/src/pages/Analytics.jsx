import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, PieChart, Pie, Cell } from 'recharts';
import { BarChart3, Clock, CheckCircle2, GitCommit, Zap, TrendingUp, Folder, AlertCircle } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import './Analytics.css';

const PRIORITY_COLORS = {
  HIGH: '#ef4444',
  MEDIUM: '#f59e0b',
  LOW: '#3b82f6',
};

const STATUS_COLORS = {
  TODO: '#6b7280',
  IN_PROGRESS: '#7c6aff',
  CODE_REVIEW: '#3b82f6',
  TESTING: '#ec4899',
  DONE: '#22c55e',
};

export default function Analytics() {
  const { tasks, projects, recentCommits, timerSessions } = useAppStore();

  // 1. KPI Calculations
  const completedTasks = tasks.filter(t => t.status === 'DONE');
  const tasksCompletedCount = completedTasks.length;
  
  // Total coding/focus hours based on actual Pomodoro timer sessions (25 mins per session)
  const focusHours = ((timerSessions * 25) / 60).toFixed(1);
  
  // Real commits loaded from local Git
  const commitsCount = recentCommits.length;
  
  // Real completed story points (sprint velocity)
  const completedStoryPoints = completedTasks.reduce((sum, t) => sum + (Number(t.storyPoints) || 0), 0);

  // 2. Project Progress Data for Chart
  const projectStats = projects.map(p => {
    const projTasks = tasks.filter(t => t.projectId === p.id);
    const completed = projTasks.filter(t => t.status === 'DONE').length;
    const pending = projTasks.length - completed;
    return {
      name: p.name,
      completed,
      pending,
    };
  });

  // 3. Task Status Distribution
  const statusStats = [
    { name: 'To Do', count: tasks.filter(t => t.status === 'TODO').length, fill: STATUS_COLORS.TODO },
    { name: 'In Progress', count: tasks.filter(t => t.status === 'IN_PROGRESS').length, fill: STATUS_COLORS.IN_PROGRESS },
    { name: 'Review', count: tasks.filter(t => t.status === 'CODE_REVIEW').length, fill: STATUS_COLORS.CODE_REVIEW },
    { name: 'Testing', count: tasks.filter(t => t.status === 'TESTING').length, fill: STATUS_COLORS.TESTING },
    { name: 'Done', count: tasksCompletedCount, fill: STATUS_COLORS.DONE },
  ].filter(s => s.count > 0);

  // 4. Task Priority Distribution
  const priorityStats = [
    { name: 'High', count: tasks.filter(t => t.priority === 'HIGH').length, fill: PRIORITY_COLORS.HIGH },
    { name: 'Medium', count: tasks.filter(t => t.priority === 'MEDIUM').length, fill: PRIORITY_COLORS.MEDIUM },
    { name: 'Low', count: tasks.filter(t => t.priority === 'LOW').length, fill: PRIORITY_COLORS.LOW },
  ].filter(p => p.count > 0);

  const hasData = tasks.length > 0 || projects.length > 0 || commitsCount > 0;

  return (
    <div className="analytics-page animate-fade-in flex flex-col gap-6">
      <div className="page-header">
        <div>
          <h2 className="page-title flex items-center gap-2">
            <BarChart3 size={22} className="text-accent" /> Productivity & Code Analytics
          </h2>
          <p className="page-subtitle">Real-time statistics regarding your local commits, focus timer history, and task velocities</p>
        </div>
      </div>

      {!hasData ? (
        <div className="card p-12 flex flex-col items-center justify-center text-center gap-4">
          <BarChart3 size={64} className="text-secondary" style={{ opacity: 0.2 }} />
          <div>
            <h3 className="text-md fw-600">No analytical data available yet</h3>
            <p className="text-sm text-secondary mt-1" style={{ maxWidth: 400 }}>
              Create projects, add and complete tasks, and load local Git repositories to view dynamic workspace metrics.
            </p>
          </div>
        </div>
      ) : (
        <>
          {/* KPI Cards */}
          <div className="analytics-kpi-grid grid grid-cols-4 gap-6">
            <div className="card p-4 flex items-center gap-4">
              <div className="kpi-icon-wrap bg-accent-primary-subtle text-accent p-3 rounded-lg">
                <Clock size={20} />
              </div>
              <div>
                <div className="text-secondary text-xs">Focus Sessions Duration</div>
                <div className="text-xl fw-700">{focusHours} hrs</div>
                <div className="text-secondary text-xxs">{timerSessions} sessions completed</div>
              </div>
            </div>

            <div className="card p-4 flex items-center gap-4">
              <div className="kpi-icon-wrap bg-accent-secondary-subtle text-teal p-3 rounded-lg">
                <CheckCircle2 size={20} />
              </div>
              <div>
                <div className="text-secondary text-xs">Tasks Completed</div>
                <div className="text-xl fw-700">{tasksCompletedCount} tasks</div>
                <div className="text-secondary text-xxs">{tasks.length - tasksCompletedCount} pending tasks</div>
              </div>
            </div>

            <div className="card p-4 flex items-center gap-4">
              <div className="kpi-icon-wrap bg-color-warning-subtle text-warning p-3 rounded-lg">
                <GitCommit size={20} />
              </div>
              <div>
                <div className="text-secondary text-xs">Git Log Commits</div>
                <div className="text-xl fw-700">{commitsCount} commits</div>
                <div className="text-secondary text-xxs">Loaded from local repository</div>
              </div>
            </div>

            <div className="card p-4 flex items-center gap-4">
              <div className="kpi-icon-wrap bg-color-info-subtle text-info p-3 rounded-lg">
                <Zap size={20} />
              </div>
              <div>
                <div className="text-secondary text-xs">Total Velocity</div>
                <div className="text-xl fw-700">{completedStoryPoints} SP</div>
                <div className="text-secondary text-xxs">Story points completed</div>
              </div>
            </div>
          </div>

          {/* Charts Grid */}
          <div className="analytics-charts-grid grid grid-cols-2 gap-6">
            
            {/* Project Workload Chart */}
            <div className="card p-4 col-span-2">
              <h3 className="section-title mb-4">Project Workload & Progress</h3>
              {projectStats.length === 0 ? (
                <div className="py-12 text-center text-secondary text-xs">No project stats available</div>
              ) : (
                <div className="chart-container" style={{ width: '100%', height: 280 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={projectStats} margin={{ top: 10, right: 10, left: -20, bottom: 5 }}>
                      <XAxis dataKey="name" stroke="#55556a" fontSize={11} />
                      <YAxis stroke="#55556a" fontSize={11} />
                      <Tooltip contentStyle={{ background: '#1c1c28', border: '1px solid var(--border-default)', borderRadius: 8 }} />
                      <Legend />
                      <Bar dataKey="completed" fill="#22c55e" name="Completed Tasks" stackId="a" radius={[0, 0, 0, 0]} />
                      <Bar dataKey="pending" fill="#7c6aff" name="Pending Tasks" stackId="a" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>

            {/* Task Status Distribution */}
            <div className="card p-4">
              <h3 className="section-title mb-4">Tasks by Status</h3>
              {statusStats.length === 0 ? (
                <div className="py-12 text-center text-secondary text-xs">No status statistics</div>
              ) : (
                <div className="chart-container" style={{ width: '100%', height: 240 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={statusStats} layout="vertical" margin={{ top: 10, right: 10, left: -10, bottom: 5 }}>
                      <XAxis type="number" stroke="#55556a" fontSize={11} />
                      <YAxis dataKey="name" type="category" stroke="#55556a" fontSize={11} />
                      <Tooltip contentStyle={{ background: '#1c1c28', border: '1px solid var(--border-default)', borderRadius: 8 }} />
                      <Bar dataKey="count" fill="#7c6aff" name="Task Count" radius={[0, 4, 4, 0]}>
                        {statusStats.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>

            {/* Task Priority Distribution */}
            <div className="card p-4 flex flex-col justify-between">
              <div>
                <h3 className="section-title mb-4">Tasks by Priority</h3>
                {priorityStats.length === 0 ? (
                  <div className="py-12 text-center text-secondary text-xs">No priority statistics</div>
                ) : (
                  <div className="flex items-center justify-around gap-4" style={{ height: 200 }}>
                    <div style={{ width: 160, height: 160 }}>
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={priorityStats}
                            cx="50%"
                            cy="50%"
                            innerRadius={45}
                            outerRadius={65}
                            paddingAngle={5}
                            dataKey="count"
                          >
                            {priorityStats.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.fill} />
                            ))}
                          </Pie>
                          <Tooltip contentStyle={{ background: '#1c1c28', border: '1px solid var(--border-default)', borderRadius: 8 }} />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="flex flex-col gap-2">
                      {priorityStats.map((item, index) => (
                        <div key={index} className="flex items-center gap-2 text-xs">
                          <div className="color-dot" style={{ background: item.fill, width: 10, height: 10, borderRadius: '50%' }} />
                          <span className="fw-500 text-primary">{item.name}:</span>
                          <span className="text-secondary">{item.count} tasks</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

          </div>
        </>
      )}
    </div>
  );
}
