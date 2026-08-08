import React, { useState } from 'react';
import KanbanBoard from '../components/tasks/KanbanBoard';
import TaskDetail from '../components/tasks/TaskDetail';
import { useAppStore } from '../store/useAppStore';
import { Layers, Plus, Filter } from 'lucide-react';
import './Tasks.css';

export default function Tasks() {
  const { activeTaskId, closeTaskDetail, projects } = useAppStore();
  const [selectedProjectId, setSelectedProjectId] = useState('ALL');

  return (
    <div className="tasks-page animate-fade-in">
      <div className="page-header">
        <div>
          <h2 className="page-title">Task Board</h2>
          <p className="page-subtitle">Manage tasks across all projects using the professional Kanban board</p>
        </div>
        <div className="flex gap-2">
          {/* Project Filter */}
          <div className="flex items-center gap-2 bg-secondary px-3 py-1.5 rounded-md border border-subtle">
            <Filter size={14} className="text-secondary" />
            <select
              className="project-select-filter text-xs"
              value={selectedProjectId}
              onChange={(e) => setSelectedProjectId(e.target.value)}
            >
              <option value="ALL">All Projects</option>
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="kanban-wrapper mt-4">
        <KanbanBoard projectId={selectedProjectId === 'ALL' ? null : selectedProjectId} />
      </div>

      {activeTaskId && <TaskDetail />}
    </div>
  );
}
