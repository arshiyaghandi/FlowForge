import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Folder, CheckSquare, FileText, Compass, Command } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import './CommandPalette.css';

export default function CommandPalette() {
  const navigate = useNavigate();
  const { closeCommandPalette, tasks, projects } = useAppStore();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const items = [
    // Pages
    { id: 'p-dash', title: 'Go to Dashboard', type: 'page', route: '/', icon: Compass },
    { id: 'p-proj', title: 'Go to Projects', type: 'page', route: '/projects', icon: Compass },
    { id: 'p-task', title: 'Go to Tasks (Kanban)', type: 'page', route: '/tasks', icon: Compass },
    { id: 'p-git', title: 'Go to Git Hub', type: 'page', route: '/git', icon: Compass },
    { id: 'p-docs', title: 'Go to Documentation', type: 'page', route: '/docs', icon: Compass },
    { id: 'p-terminal', title: 'Go to Terminal', type: 'page', route: '/terminal', icon: Compass },
    { id: 'p-ai', title: 'Go to AI Assistant', type: 'page', route: '/ai', icon: Compass },
    { id: 'p-notes', title: 'Go to Notes', type: 'page', route: '/notes', icon: Compass },
    { id: 'p-settings', title: 'Go to Settings', type: 'page', route: '/settings', icon: Compass },
    // Projects
    ...projects.map((p) => ({
      id: `proj-${p.id}`,
      title: `Project: ${p.name} [${p.key}]`,
      type: 'project',
      route: `/projects/${p.id}`,
      icon: Folder,
    })),
    // Tasks
    ...tasks.map((t) => ({
      id: `task-${t.id}`,
      title: `Task: ${t.title}`,
      type: 'task',
      route: '/tasks',
      icon: CheckSquare,
    })),
  ];

  const filteredItems = items.filter((item) =>
    item.title.toLowerCase().includes(query.toLowerCase())
  );

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filteredItems.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredItems[selectedIndex]) {
        navigate(filteredItems[selectedIndex].route);
        closeCommandPalette();
      }
    }
  };

  const handleItemClick = (route) => {
    navigate(route);
    closeCommandPalette();
  };

  return (
    <div className="command-palette-overlay" onClick={closeCommandPalette}>
      <div className="command-palette" onClick={(e) => e.stopPropagation()} onKeyDown={handleKeyDown}>
        <div className="command-palette-header">
          <Search size={18} className="search-icon" />
          <input
            ref={inputRef}
            type="text"
            className="command-palette-input"
            placeholder="Type a command or search..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
          />
          <div className="esc-key">ESC</div>
        </div>

        <div className="command-palette-results">
          {filteredItems.length === 0 ? (
            <div className="no-results text-secondary text-sm">No results found for "{query}"</div>
          ) : (
            filteredItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  className={`command-item ${idx === selectedIndex ? 'selected' : ''}`}
                  onClick={() => handleItemClick(item.route)}
                >
                  <div className="flex items-center gap-3">
                    <Icon size={16} className="item-icon" />
                    <span className="item-title">{item.title}</span>
                  </div>
                  <span className="item-badge">{item.type}</span>
                </div>
              );
            })
          )}
        </div>

        <div className="command-palette-footer">
          <div className="flex items-center gap-4 text-xs text-tertiary">
            <span className="flex items-center gap-1">
              <kbd className="palette-kbd">↑↓</kbd> to navigate
            </span>
            <span className="flex items-center gap-1">
              <kbd className="palette-kbd">Enter</kbd> to select
            </span>
            <span className="flex items-center gap-1">
              <kbd className="palette-kbd">Esc</kbd> to close
            </span>
          </div>
          <div className="flex items-center gap-1 text-xs text-tertiary">
            <Command size={12} />
            <span>FlowForge Command Palette</span>
          </div>
        </div>
      </div>
    </div>
  );
}
