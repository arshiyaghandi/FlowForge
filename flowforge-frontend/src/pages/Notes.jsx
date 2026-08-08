import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { StickyNote, Search, Plus, Pin, Tag, Trash2, Edit, X } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import './Notes.css';

export default function Notes() {
  const notes = useAppStore(s => s.notes);
  const addNote = useAppStore(s => s.addNote);
  const updateNote = useAppStore(s => s.updateNote);
  const deleteNote = useAppStore(s => s.deleteNote);
  const toggleNotePin = useAppStore(s => s.toggleNotePin);

  const [activeNote, setActiveNote] = useState(notes[0] || null);
  const [query, setQuery] = useState('');
  const [showNewModal, setShowNewModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newTags, setNewTags] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');

  const filteredNotes = notes.filter(
    (n) => n.title.toLowerCase().includes(query.toLowerCase()) || n.content.toLowerCase().includes(query.toLowerCase())
  );

  // Keep activeNote in sync with store
  const currentNote = notes.find(n => n.id === activeNote?.id) || null;

  const handleTogglePin = (id, e) => {
    e.stopPropagation();
    toggleNotePin(id);
  };

  const handleCreateNote = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const note = {
      title: newTitle,
      content: newContent,
      tags: newTags.split(',').map(t => t.trim()).filter(Boolean),
      isPinned: false,
    };
    addNote(note);
    setShowNewModal(false);
    setNewTitle(''); setNewContent(''); setNewTags('');
  };

  const handleStartEdit = () => {
    if (!currentNote) return;
    setEditTitle(currentNote.title);
    setEditContent(currentNote.content);
    setIsEditing(true);
  };

  const handleSaveEdit = () => {
    if (!currentNote) return;
    updateNote(currentNote.id, { title: editTitle, content: editContent });
    setIsEditing(false);
  };

  const handleDelete = (id) => {
    deleteNote(id);
    if (activeNote?.id === id) setActiveNote(null);
  };

  return (
    <div className="notes-page animate-fade-in flex flex-col gap-4">
      <div className="page-header flex justify-between items-center">
        <div>
          <h2 className="page-title flex items-center gap-2">
            <StickyNote size={20} className="text-warning" /> Developer Notes & Scratchpad
          </h2>
          <p className="page-subtitle">Quick technical notes, architecture decisions, and backlinked guides</p>
        </div>
        <button className="btn btn-primary btn-sm flex items-center gap-1" onClick={() => setShowNewModal(true)}>
          <Plus size={14} /> New Note
        </button>
      </div>

      <div className="notes-grid grid grid-cols-12 gap-6 min-h-[600px]">
        {/* Notes List Sidebar */}
        <div className="col-span-4 card p-4 flex flex-col gap-4">
          <div className="search-wrap relative">
            <Search size={14} className="absolute search-icon-left text-secondary" />
            <input
              type="text"
              className="input search-input-notes"
              placeholder="Search notes or tags..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div className="notes-stack flex flex-col gap-2 overflow-y-auto max-h-[520px]">
            {filteredNotes.map((n) => (
              <div
                key={n.id}
                className={`note-card p-3 rounded-lg border border-subtle cursor-pointer transition-all ${currentNote?.id === n.id ? 'active' : ''}`}
                onClick={() => { setActiveNote(n); setIsEditing(false); }}
              >
                <div className="flex justify-between items-start mb-1">
                  <span className="fw-600 text-xs text-primary truncate">{n.title}</span>
                  <div className="flex items-center gap-1">
                    <button
                      className={`btn btn-ghost btn-sm btn-icon ${n.isPinned ? 'text-warning' : 'text-tertiary'}`}
                      onClick={(e) => handleTogglePin(n.id, e)}
                    >
                      <Pin size={12} />
                    </button>
                    <button
                      className="btn btn-ghost btn-sm btn-icon text-tertiary"
                      onClick={(e) => { e.stopPropagation(); handleDelete(n.id); }}
                    >
                      <Trash2 size={11} />
                    </button>
                  </div>
                </div>
                <p className="text-xxs text-secondary line-clamp-2 mb-2">{n.content}</p>
                <div className="flex flex-wrap gap-1">
                  {n.tags.map((t) => (
                    <span key={t} className="tag text-xxs">#{t}</span>
                  ))}
                </div>
              </div>
            ))}
            {filteredNotes.length === 0 && (
              <div className="empty-state">
                <StickyNote size={32} />
                <p>No notes found</p>
              </div>
            )}
          </div>
        </div>

        {/* Note Content Editor / Viewer */}
        <div className="col-span-8 card p-6 flex flex-col gap-4">
          {currentNote ? (
            <>
              <div className="flex justify-between items-center border-b border-subtle pb-3">
                {isEditing ? (
                  <input type="text" className="input" value={editTitle} onChange={e => setEditTitle(e.target.value)} style={{maxWidth: 400}} />
                ) : (
                  <h3 className="text-lg fw-700">{currentNote.title}</h3>
                )}
                <div className="flex items-center gap-2">
                  <span className="text-xxs text-tertiary">Updated {currentNote.updatedAt}</span>
                  {isEditing ? (
                    <button className="btn btn-primary btn-sm" onClick={handleSaveEdit}>Save</button>
                  ) : (
                    <button className="btn btn-ghost btn-sm" onClick={handleStartEdit}><Edit size={13} /> Edit</button>
                  )}
                </div>
              </div>
              <div className="note-markdown-body overflow-y-auto flex-1 text-sm text-secondary leading-relaxed">
                {isEditing ? (
                  <textarea
                    className="input"
                    style={{ minHeight: 300, resize: 'vertical' }}
                    value={editContent}
                    onChange={e => setEditContent(e.target.value)}
                  />
                ) : (
                  <ReactMarkdown>{currentNote.content}</ReactMarkdown>
                )}
              </div>
            </>
          ) : (
            <div className="empty-state">
              <StickyNote size={40} />
              <p>Select a note to view or create a new one</p>
            </div>
          )}
        </div>
      </div>

      {/* New Note Modal */}
      {showNewModal && (
        <div className="modal-overlay" onClick={() => setShowNewModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()} style={{ maxWidth: 480 }}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-md fw-700 flex items-center gap-2"><Plus size={16} style={{color: 'var(--accent-primary)'}} /> New Note</h3>
              <button className="btn btn-ghost btn-icon" onClick={() => setShowNewModal(false)}><X size={16} /></button>
            </div>
            <form onSubmit={handleCreateNote} className="flex flex-col gap-3">
              <label className="flex flex-col gap-1">
                <span className="text-xs fw-500 text-secondary">Title</span>
                <input type="text" className="input" placeholder="Note title..." value={newTitle} onChange={e => setNewTitle(e.target.value)} required />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-xs fw-500 text-secondary">Content (Markdown)</span>
                <textarea className="input" rows={5} placeholder="Write in markdown..." value={newContent} onChange={e => setNewContent(e.target.value)} />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-xs fw-500 text-secondary">Tags (comma-separated)</span>
                <input type="text" className="input" placeholder="react, backend, api" value={newTags} onChange={e => setNewTags(e.target.value)} />
              </label>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => setShowNewModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary btn-sm">Create Note</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
