import React, { useState, useMemo, useEffect } from 'react';
import {
  ChevronLeft, ChevronRight, Plus, Calendar as CalendarIcon, Clock,
  X, LayoutGrid, List, Trash2, Check, RefreshCw
} from 'lucide-react';
import { useGoogleLogin } from '@react-oauth/google';
import { useAppStore } from '../store/useAppStore';
import { googleCalendarService } from '../services/googleCalendarService';
import './Calendar.css';
import './Calendar.css';

const INITIAL_EVENTS = [
  { id: 'ev1', title: 'Sprint 8 Review', type: 'SPRINT', date: '2025-08-08', time: '10:00', duration: '60 min', color: '#7c6aff', description: 'Review Sprint 8 deliverables with team' },
  { id: 'ev2', title: 'Architecture Review', type: 'MEETING', date: '2025-08-09', time: '14:00', duration: '90 min', color: '#3b82f6', description: 'Payment service event sourcing deep dive' },
  { id: 'ev3', title: 'JWT Auth Deadline', type: 'DEADLINE', date: '2025-08-10', time: '18:00', duration: null, color: '#ef4444', description: 'Complete JWT refresh token flow' },
  { id: 'ev4', title: 'Sprint 9 Planning', type: 'SPRINT', date: '2025-08-11', time: '09:00', duration: '120 min', color: '#7c6aff', description: 'Plan user stories for Sprint 9' },
  { id: 'ev5', title: 'v1.2.0 Release', type: 'RELEASE', date: '2025-08-15', time: '11:00', duration: null, color: '#22c55e', description: 'Deploy CoreBank v1.2.0' },
  { id: 'ev6', title: '1:1 with Lead', type: 'MEETING', date: '2025-08-13', time: '15:00', duration: '30 min', color: '#3b82f6', description: 'Career & roadmap sync' },
  { id: 'ev7', title: 'DB Optimization Review', type: 'MEETING', date: '2025-08-06', time: '11:00', duration: '45 min', color: '#3b82f6', description: 'Review query optimization results' },
  { id: 'ev8', title: 'Standup', type: 'MEETING', date: '2025-08-06', time: '09:00', duration: '15 min', color: '#f59e0b', description: 'Daily standup' },
];

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const DAYS_SHORT = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

const TYPE_COLORS = {
  SPRINT: '#7c6aff',
  MEETING: '#3b82f6',
  DEADLINE: '#ef4444',
  RELEASE: '#22c55e',
  GOOGLE: '#4285F4',
};

function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year, month) {
  return new Date(year, month, 1).getDay();
}

export default function Calendar() {
  const events = useAppStore(s => s.calendarEvents);
  const addCalendarEvent = useAppStore(s => s.addCalendarEvent);
  const deleteCalendarEvent = useAppStore(s => s.deleteCalendarEvent);
  const googleAuthToken = useAppStore(s => s.googleAuthToken);
  const setGoogleAuthToken = useAppStore(s => s.setGoogleAuthToken);
  const clearGoogleAuthToken = useAppStore(s => s.clearGoogleAuthToken);
  
  const googleEvents = useAppStore(s => s.googleEvents);
  const syncGoogleCalendarEvents = useAppStore(s => s.syncGoogleCalendarEvents);
  const [isSyncing, setIsSyncing] = useState(false);

  const now = new Date();
  const [currentYear, setCurrentYear] = useState(now.getFullYear());
  const [currentMonth, setCurrentMonth] = useState(now.getMonth());
  const [viewMode, setViewMode] = useState('month');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const todayDefault = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
  const [newTitle, setNewTitle] = useState('');
  const [newDate, setNewDate] = useState(todayDefault);
  const [newTime, setNewTime] = useState('10:00');
  const [newType, setNewType] = useState('MEETING');
  const [newDesc, setNewDesc] = useState('');

  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDay = getFirstDayOfMonth(currentYear, currentMonth);
  const prevMonthDays = getDaysInMonth(currentYear, currentMonth - 1);

  const todayStr = todayDefault;

  // Sync Google Events
  const syncGoogleEvents = async () => {
    if (!googleAuthToken) return;
    setIsSyncing(true);
    try {
      await syncGoogleCalendarEvents();
    } catch (err) {
      console.error('Failed to sync Google events:', err);
    } finally {
      setIsSyncing(false);
    }
  };

  useEffect(() => {
    if (googleAuthToken) {
      syncGoogleEvents();
    }
  }, [googleAuthToken]);

  const loginWithGoogle = useGoogleLogin({
    onSuccess: (tokenResponse) => {
      setGoogleAuthToken(tokenResponse.access_token);
    },
    scope: 'https://www.googleapis.com/auth/calendar.events',
  });

  const allEvents = useMemo(() => {
    return [...events, ...googleEvents];
  }, [events, googleEvents]);

  const filteredEvents = useMemo(() => {
    return allEvents.filter(e => categoryFilter === 'ALL' || e.type === categoryFilter);
  }, [allEvents, categoryFilter]);

  const getEventsForDay = (day) => {
    const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return filteredEvents.filter(e => e.date === dateStr);
  };

  const goToPrevMonth = () => {
    if (currentMonth === 0) { setCurrentMonth(11); setCurrentYear(y => y - 1); }
    else { setCurrentMonth(m => m - 1); }
  };

  const goToNextMonth = () => {
    if (currentMonth === 11) { setCurrentMonth(0); setCurrentYear(y => y + 1); }
    else { setCurrentMonth(m => m + 1); }
  };

  const handleCreateEvent = async (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    
    let evData = {
      title: newTitle, date: newDate, time: newTime,
      type: newType, color: TYPE_COLORS[newType] || '#3b82f6',
      description: newDesc,
    };

    if (googleAuthToken && newType === 'GOOGLE') {
      try {
        const created = await googleCalendarService.createEvent(googleAuthToken, evData);
        syncGoogleEvents(googleAuthToken);
      } catch (err) {
        alert('Failed to create in Google Calendar');
      }
    } else {
      addCalendarEvent(evData);
    }

    setShowAddModal(false);
    setNewTitle(''); setNewDesc('');
  };

  const handleDeleteEvent = async (id, isGoogle) => {
    if (isGoogle && googleAuthToken) {
      try {
        await googleCalendarService.deleteEvent(googleAuthToken, id);
        syncGoogleEvents(googleAuthToken);
      } catch (err) {
        alert('Failed to delete from Google Calendar');
      }
    } else {
      deleteCalendarEvent(id);
    }
    setSelectedEvent(null);
  };

  // Build calendar grid cells
  const calendarCells = [];
  // Previous month trailing days
  for (let i = firstDay - 1; i >= 0; i--) {
    calendarCells.push({ day: prevMonthDays - i, isCurrentMonth: false, key: `prev-${i}` });
  }
  // Current month
  for (let d = 1; d <= daysInMonth; d++) {
    calendarCells.push({ day: d, isCurrentMonth: true, key: `cur-${d}` });
  }
  // Next month fill (to complete 6 rows x 7 cols = 42 cells)
  const remaining = 42 - calendarCells.length;
  for (let i = 1; i <= remaining; i++) {
    calendarCells.push({ day: i, isCurrentMonth: false, key: `next-${i}` });
  }

  return (
    <div className="calendar-page animate-fade-in">
      {/* Header */}
      <div className="cal-header">
        <div>
          <h2 className="page-title">
            <CalendarIcon size={20} style={{color: 'var(--accent-primary)', marginRight: 8}} />
            Developer Calendar
          </h2>
          <p className="page-subtitle">Sprint cycles, code reviews, deadlines, and releases</p>
        </div>
        <div className="cal-header-actions">
          {googleAuthToken ? (
            <div className="cal-sync-status">
              <span className="cal-synced"><Check size={12} /> Connected</span>
              <button className="btn btn-ghost btn-sm" onClick={syncGoogleEvents} disabled={isSyncing}>
                <RefreshCw size={14} className={isSyncing ? 'anim-spin' : ''} />
              </button>
              <button className="btn btn-danger btn-sm" onClick={clearGoogleAuthToken}>Disconnect</button>
            </div>
          ) : (
            <button className="btn btn-outline btn-sm" onClick={() => loginWithGoogle()}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" style={{ marginRight: 6 }}>
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Connect Google
            </button>
          )}

          <div className="cal-view-switch">
            <button className={`cal-view-btn ${viewMode === 'month' ? 'active' : ''}`} onClick={() => setViewMode('month')}>
              <LayoutGrid size={13} /> Month
            </button>
            <button className={`cal-view-btn ${viewMode === 'agenda' ? 'active' : ''}`} onClick={() => setViewMode('agenda')}>
              <List size={13} /> Agenda
            </button>
          </div>
          <button className="btn btn-primary btn-sm" onClick={() => setShowAddModal(true)}>
            <Plus size={14} /> Add Event
          </button>
        </div>
      </div>

      {/* Category Filters + Month Nav */}
      <div className="cal-toolbar">
        <div className="cal-categories">
          {['ALL','SPRINT','MEETING','DEADLINE','RELEASE', 'GOOGLE'].map(cat => (
            <button
              key={cat}
              className={`cal-cat-btn ${categoryFilter === cat ? 'active' : ''}`}
              onClick={() => setCategoryFilter(cat)}
              style={cat !== 'ALL' && categoryFilter === cat ? { borderColor: TYPE_COLORS[cat], color: TYPE_COLORS[cat] } : {}}
            >
              {cat !== 'ALL' && <span className="cal-cat-dot" style={{ background: TYPE_COLORS[cat] }} />}
              {cat.charAt(0) + cat.slice(1).toLowerCase()}
            </button>
          ))}
        </div>
        <div className="cal-month-nav">
          <button className="cal-nav-arrow" onClick={goToPrevMonth}><ChevronLeft size={16} /></button>
          <span className="cal-month-label">{MONTHS[currentMonth]} {currentYear}</span>
          <button className="cal-nav-arrow" onClick={goToNextMonth}><ChevronRight size={16} /></button>
        </div>
      </div>

      {/* MONTH VIEW */}
      {viewMode === 'month' && (
        <div className="cal-grid-wrapper">
          {/* Weekday headers */}
          <div className="cal-weekday-row">
            {DAYS_SHORT.map(d => (
              <div key={d} className="cal-weekday-cell">{d}</div>
            ))}
          </div>

          {/* Calendar grid */}
          <div className="cal-grid">
            {calendarCells.map(cell => {
              const dayEvents = cell.isCurrentMonth ? getEventsForDay(cell.day) : [];
              const dateStr = cell.isCurrentMonth
                ? `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(cell.day).padStart(2, '0')}`
                : '';
              const isToday = dateStr === todayStr;

              return (
                <div
                  key={cell.key}
                  className={`cal-day-cell ${!cell.isCurrentMonth ? 'cal-day-other' : ''} ${isToday ? 'cal-day-today' : ''}`}
                >
                  <div className="cal-day-number">
                    <span className={isToday ? 'cal-today-badge' : ''}>{cell.day}</span>
                  </div>
                  <div className="cal-day-events">
                    {dayEvents.slice(0, 3).map(ev => (
                      <button
                        key={ev.id}
                        className="cal-event-chip"
                        style={{ '--ev-color': ev.color }}
                        onClick={() => setSelectedEvent(ev)}
                      >
                        <span className="cal-event-dot" style={{ background: ev.color }} />
                        <span className="cal-event-text">{ev.title}</span>
                      </button>
                    ))}
                    {dayEvents.length > 3 && (
                      <span className="cal-more-events">+{dayEvents.length - 3} more</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* AGENDA VIEW */}
      {viewMode === 'agenda' && (
        <div className="cal-agenda">
          {filteredEvents.length === 0 ? (
            <div className="empty-state">
              <CalendarIcon size={40} />
              <p>No events match your filter</p>
            </div>
          ) : (
            filteredEvents
              .sort((a, b) => a.date.localeCompare(b.date) || (a.time || '').localeCompare(b.time || ''))
              .map(ev => (
                <div
                  key={ev.id}
                  className="cal-agenda-item"
                  onClick={() => setSelectedEvent(ev)}
                >
                  <div className="cal-agenda-color" style={{ background: ev.color }} />
                  <div className="cal-agenda-body">
                    <div className="cal-agenda-title">{ev.title}</div>
                    <div className="cal-agenda-meta">
                      {ev.description && <span>{ev.description}</span>}
                    </div>
                  </div>
                  <div className="cal-agenda-right">
                    <div className="cal-agenda-date">{ev.date}</div>
                    <div className="cal-agenda-time">{ev.time || 'All day'}</div>
                  </div>
                </div>
              ))
          )}
        </div>
      )}

      {/* ADD EVENT MODAL */}
      {showAddModal && (
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()} style={{ maxWidth: 440 }}>
            <div className="cal-modal-header">
              <h3 className="cal-modal-title"><Plus size={16} /> Create Event</h3>
              <button className="cal-modal-close" onClick={() => setShowAddModal(false)}><X size={16} /></button>
            </div>
            <form onSubmit={handleCreateEvent} className="cal-modal-form">
              <label>
                <span>Title</span>
                <input type="text" className="input" placeholder="Sprint Planning..." value={newTitle} onChange={e => setNewTitle(e.target.value)} required />
              </label>
              <div className="cal-modal-row">
                <label>
                  <span>Date</span>
                  <input type="date" className="input" value={newDate} onChange={e => setNewDate(e.target.value)} />
                </label>
                <label>
                  <span>Time</span>
                  <input type="time" className="input" value={newTime} onChange={e => setNewTime(e.target.value)} />
                </label>
              </div>
              <label>
                <span>Type</span>
                <select className="input" value={newType} onChange={e => setNewType(e.target.value)}>
                  <option value="SPRINT">Sprint</option>
                  <option value="MEETING">Meeting</option>
                  <option value="DEADLINE">Deadline</option>
                  <option value="RELEASE">Release</option>
                  {googleAuthToken && <option value="GOOGLE">Google Calendar</option>}
                </select>
              </label>
              <label>
                <span>Description</span>
                <textarea className="input" rows={2} placeholder="Optional details..." value={newDesc} onChange={e => setNewDesc(e.target.value)} />
              </label>
              <div className="cal-modal-actions">
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => setShowAddModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary btn-sm">Create</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EVENT DETAIL MODAL */}
      {selectedEvent && (
        <div className="modal-overlay" onClick={() => setSelectedEvent(null)}>
          <div className="modal" onClick={e => e.stopPropagation()} style={{ maxWidth: 380 }}>
            <div className="cal-modal-header">
              <span className="badge" style={{ background: `${selectedEvent.color}20`, color: selectedEvent.color }}>{selectedEvent.type}</span>
              <button className="cal-modal-close" onClick={() => setSelectedEvent(null)}><X size={16} /></button>
            </div>
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>{selectedEvent.title}</h3>
            <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 16, lineHeight: 1.5 }}>
              {selectedEvent.description || 'No description.'}
            </p>
            <div className="cal-detail-meta">
              <div><CalendarIcon size={13} /> {selectedEvent.date}</div>
              <div><Clock size={13} /> {selectedEvent.time || 'All day'}</div>
              {selectedEvent.htmlLink && (
                <div style={{ marginTop: 8 }}>
                  <a href={selectedEvent.htmlLink} target="_blank" rel="noreferrer" style={{ color: 'var(--accent-primary)', fontSize: 13, textDecoration: 'none' }}>
                    View in Google Calendar ↗
                  </a>
                </div>
              )}
            </div>
            <button className="btn btn-danger btn-sm" style={{ width: '100%', marginTop: 16 }} onClick={() => handleDeleteEvent(selectedEvent.id, selectedEvent.type === 'GOOGLE')}>
              <Trash2 size={13} /> Delete Event
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
