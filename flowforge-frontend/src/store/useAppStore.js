import { create } from 'zustand';
import { localGitService } from '../services/localGitService';
import { getStoredToken, setStoredToken, fetchGithubContributions, fetchGithubEventsAsContributions } from '../services/githubService';
import { googleCalendarService } from '../services/googleCalendarService';
import { persist } from 'zustand/middleware';

// ── All initial data is empty — users populate their own ──
const initialTasks = [];
const initialNotifications = [];
const initialNotes = [];
const initialCalendarEvents = [];
const initialProjects = [];

const initialAiMessages = [
  { id: 1, role: 'assistant', content: "👋 Hello! I'm **FlowForge AI**, your intelligent developer assistant.\n\nI can help you with:\n- 📝 Generate commit messages & PR descriptions\n- 🔍 Code review & architecture suggestions\n- 📚 Generate documentation\n- 🏃 Sprint planning & task breakdown\n- 🐛 Debug assistance\n\nWhat would you like to work on today?" },
];

export const useAppStore = create(
  persist(
    (set, get) => ({
      // ── User Profile ──
      userProfile: {
        name: 'Developer',
        username: 'dev',
        email: '',
        role: 'Developer',
        initials: 'D',
        streak: 0,
      },
      updateUserProfile: (data) => set(s => ({ userProfile: { ...s.userProfile, ...data } })),

      // ── Sidebar ──
      sidebarCollapsed: false,
      toggleSidebar: () => set(s => ({ sidebarCollapsed: !s.sidebarCollapsed })),

      // ── Command Palette ──
      commandPaletteOpen: false,
      openCommandPalette: () => set({ commandPaletteOpen: true }),
      closeCommandPalette: () => set({ commandPaletteOpen: false }),

      // ── Projects (locally persisted) ──
      projects: initialProjects,
      addProject: (project) => set(s => ({ projects: [...s.projects, { ...project, id: `p${Date.now()}` }] })),
      updateProject: (id, data) => set(s => ({ projects: s.projects.map(p => p.id === id ? { ...p, ...data } : p) })),
      deleteProject: (id) => set(s => ({ projects: s.projects.filter(p => p.id !== id) })),

      // ── Tasks (Kanban — locally persisted) ──
      tasks: initialTasks,
      updateTaskStatus: (taskId, newStatus) =>
        set(s => ({ tasks: s.tasks.map(t => t.id === taskId ? { ...t, status: newStatus } : t) })),
      addTask: (task) => set(s => ({ tasks: [...s.tasks, { ...task, id: `t${Date.now()}` }] })),
      updateTask: (id, data) => set(s => ({ tasks: s.tasks.map(t => t.id === id ? { ...t, ...data } : t) })),
      deleteTask: (id) => set(s => ({ tasks: s.tasks.filter(t => t.id !== id) })),

      // ── Notifications (locally persisted) ──
      notifications: initialNotifications,
      addNotification: (n) => set(s => ({ notifications: [{ ...n, id: `no${Date.now()}` }, ...s.notifications] })),
      markNotificationRead: (id) =>
        set(s => ({ notifications: s.notifications.map(n => n.id === id ? { ...n, isRead: true } : n) })),
      markAllNotificationsRead: () =>
        set(s => ({ notifications: s.notifications.map(n => ({ ...n, isRead: true })) })),
      clearNotifications: () => set({ notifications: [] }),

      // ── Notes (locally persisted) ──
      notes: initialNotes,
      addNote: (note) => set(s => ({ notes: [{ ...note, id: `n${Date.now()}`, updatedAt: 'Just now' }, ...s.notes] })),
      updateNote: (id, data) => set(s => ({ notes: s.notes.map(n => n.id === id ? { ...n, ...data, updatedAt: 'Just now' } : n) })),
      deleteNote: (id) => set(s => ({ notes: s.notes.filter(n => n.id !== id) })),
      toggleNotePin: (id) => set(s => ({ notes: s.notes.map(n => n.id === id ? { ...n, isPinned: !n.isPinned } : n) })),

      // ── Calendar Events (locally persisted) ──
      calendarEvents: initialCalendarEvents,
      addCalendarEvent: (ev) => set(s => ({ calendarEvents: [...s.calendarEvents, { ...ev, id: `ev${Date.now()}` }] })),
      deleteCalendarEvent: (id) => set(s => ({ calendarEvents: s.calendarEvents.filter(e => e.id !== id) })),

      // ── Focus Timer ──
      timerActive: false,
      timerSeconds: 25 * 60,
      timerMode: 'WORK',
      timerSessions: 0,
      startTimer: () => set({ timerActive: true }),
      pauseTimer: () => set({ timerActive: false }),
      resetTimer: () => set({ timerActive: false, timerSeconds: 25 * 60, timerMode: 'WORK' }),
      tickTimer: () => set(s => {
        if (!s.timerActive) return s;
        if (s.timerSeconds <= 1) {
          const nextMode = s.timerMode === 'WORK' ? 'BREAK' : 'WORK';
          return {
            timerActive: false,
            timerMode: nextMode,
            timerSeconds: nextMode === 'WORK' ? 25 * 60 : 5 * 60,
            timerSessions: s.timerMode === 'WORK' ? s.timerSessions + 1 : s.timerSessions,
          };
        }
        return { timerSeconds: s.timerSeconds - 1 };
      }),

      // ── AI Chat (locally persisted) ──
      copilotOpen: false,
      toggleCopilot: () => set(s => ({ copilotOpen: !s.copilotOpen })),
      openCopilot: () => set({ copilotOpen: true }),
      closeCopilot: () => set({ copilotOpen: false }),

      aiMessages: initialAiMessages,
      aiLoading: false,
      addAiMessage: (message) => set(s => ({ aiMessages: [...s.aiMessages, { ...message, id: Date.now() }] })),
      setAiLoading: (loading) => set({ aiLoading: loading }),
      clearAiChat: () => set({ aiMessages: initialAiMessages }),

      // ── Git Data (transient ── NOT persisted) ──
      recentCommits: [],
      refreshGitData: async () => {
        try {
          const log = await localGitService.getLog({ limit: 10 });
          const commits = (log && Array.isArray(log)) ? log.map(c => ({
            sha: c.sha ? c.sha.slice(0, 7) : '',
            message: c.message || c.msg || '',
            date: c.authorDate || c.date || ''
          })) : [];
          set({ recentCommits: commits });
        } catch (e) {
          console.warn('Git log fetch skipped:', e?.message || e);
          set({ recentCommits: [] });
        }
      },

      // ── GitHub Token ──
      githubToken: getStoredToken(),
      setGithubToken: (token) => {
        setStoredToken(token);
        set({ githubToken: token });
        get().refreshGithubContributions();
      },

      // ── GitHub Contributions (transient) ──
      githubContributions: [],
      githubTotalContributions: 0,
      refreshGithubContributions: async () => {
        const token = get().githubToken;
        if (!token) {
          set({ githubContributions: [], githubTotalContributions: 0 });
          return;
        }

        // Generate base empty 365 days
        const emptyDays = Array.from({ length: 365 }, (_, i) => {
          const d = new Date();
          d.setDate(d.getDate() - (364 - i));
          return { date: d.toISOString().split('T')[0], count: 0 };
        });

        // 1. Try GraphQL for exact contribution calendar
        const calendar = await fetchGithubContributions();
        if (calendar && calendar.weeks) {
          const daysMap = new Map();
          calendar.weeks.forEach(w => {
            if (w.contributionDays) {
              w.contributionDays.forEach(d => {
                daysMap.set(d.date, d.contributionCount);
              });
            }
          });
          const populatedDays = emptyDays.map(day => ({
            ...day,
            count: daysMap.get(day.date) || 0
          }));
          set({ githubContributions: populatedDays, githubTotalContributions: calendar.totalContributions });
          return;
        }

        // 2. Try Fallback (Events API)
        const fallbackDays = await fetchGithubEventsAsContributions();
        if (fallbackDays && fallbackDays.length > 0) {
          const contributionsMap = new Map(fallbackDays.map(c => [c.date, c.count]));
          const populatedDays = emptyDays.map(day => ({
            ...day,
            count: contributionsMap.get(day.date) || 0
          }));
          const total = fallbackDays.reduce((acc, curr) => acc + curr.count, 0);
          set({ githubContributions: populatedDays, githubTotalContributions: total });
        } else {
          set({ githubContributions: emptyDays, githubTotalContributions: 0 });
        }
      },

      // ── Google Calendar Token & Sync ──
      googleAuthToken: null,
      googleEvents: [],
      setGoogleAuthToken: (token) => {
        set({ googleAuthToken: token });
        get().syncGoogleCalendarEvents();
      },
      clearGoogleAuthToken: () => set({ googleAuthToken: null, googleEvents: [] }),
      syncGoogleCalendarEvents: async () => {
        const token = get().googleAuthToken;
        if (!token) return;
        try {
          const events = await googleCalendarService.getEvents(token);
          set({ googleEvents: events });
        } catch (err) {
          console.error('Failed to sync Google Calendar events in store:', err);
          if (err.message && err.message.includes('401')) {
            get().clearGoogleAuthToken();
          }
        }
      },

      // ── Selected Project ──
      selectedProjectId: null,
      setSelectedProject: (id) => set({ selectedProjectId: id }),

      // ── Active Task (detail panel) ──
      activeTaskId: null,
      setActiveTask: (id) => set({ activeTaskId: id }),
      closeTaskDetail: () => set({ activeTaskId: null }),

      // ── Quick Scratchpad (locally persisted) ──
      scratchpad: '',
      setScratchpad: (text) => set({ scratchpad: text }),
    }),
    {
      name: 'flowforge-app-storage-v2',
      partialize: (state) => ({
        userProfile: state.userProfile,
        projects: state.projects,
        tasks: state.tasks,
        notifications: state.notifications,
        notes: state.notes,
        calendarEvents: state.calendarEvents,
        aiMessages: state.aiMessages,
        githubToken: state.githubToken,
        googleAuthToken: state.googleAuthToken,
        timerSessions: state.timerSessions,
        scratchpad: state.scratchpad,
        sidebarCollapsed: state.sidebarCollapsed,
      }),
    }
  )
);
