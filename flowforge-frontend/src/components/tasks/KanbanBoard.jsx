import React, { useState } from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { Plus, GripVertical, CheckSquare, MessageSquare, Tag, Flame, Clock } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import './KanbanBoard.css';

const COLUMNS = [
  { id: 'BACKLOG', name: 'Backlog', color: '#55556a' },
  { id: 'TODO', name: 'To Do', color: '#3b82f6' },
  { id: 'IN_PROGRESS', name: 'In Progress', color: '#7c6aff' },
  { id: 'CODE_REVIEW', name: 'Code Review', color: '#f59e0b' },
  { id: 'TESTING', name: 'Testing', color: '#ec4899' },
  { id: 'DONE', name: 'Done', color: '#22c55e' }
];

export default function KanbanBoard({ projectId = null }) {
  const { tasks, projects, updateTaskStatus, addTask, setActiveTask } = useAppStore();
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [addingToColumn, setAddingToColumn] = useState(null);

  // Filter tasks if projectId is provided
  const boardTasks = projectId ? tasks.filter((t) => t.projectId === projectId) : tasks;

  const handleDragEnd = (result) => {
    const { destination, source, draggableId } = result;
    if (!destination) return;
    if (destination.droppableId === source.droppableId && destination.index === source.index) return;

    // Update status in Zustand store
    updateTaskStatus(draggableId, destination.droppableId);
  };

  const handleAddTask = (columnId) => {
    if (!newTaskTitle.trim()) return;
    const newTask = {
      projectId: projectId || 'p1', // fallback to p1 if global
      title: newTaskTitle,
      description: 'New task created from Kanban.',
      status: columnId,
      priority: 'MEDIUM',
      storyPoints: 3,
      estimatedHours: 6,
      assignee: 'AG',
      deadline: '2025-08-20',
      labels: ['Feature'],
    };
    addTask(newTask);
    setNewTaskTitle('');
    setAddingToColumn(null);
  };

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <div className="kanban-container">
        {COLUMNS.map((col) => {
          const colTasks = boardTasks.filter((t) => t.status === col.id);
          return (
            <div key={col.id} className="kanban-column flex flex-col">
              <div className="column-header flex justify-between items-center mb-3">
                <div className="flex items-center gap-2">
                  <div className="col-dot" style={{ background: col.color }} />
                  <span className="col-name fw-600 text-sm">{col.name}</span>
                  <span className="col-count text-xxs text-secondary bg-input px-1.5 py-0.5 rounded-full">{colTasks.length}</span>
                </div>
                <button
                  className="add-task-btn text-secondary bg-none border-none cursor-pointer hover:text-primary"
                  onClick={() => setAddingToColumn(col.id)}
                >
                  <Plus size={14} />
                </button>
              </div>

              {addingToColumn === col.id && (
                <div className="add-task-form card p-3 mb-3 flex flex-col gap-2">
                  <input
                    type="text"
                    className="input text-xs"
                    placeholder="Task title..."
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAddTask(col.id)}
                  />
                  <div className="flex justify-end gap-2">
                    <button className="btn btn-ghost btn-sm text-xxs" onClick={() => setAddingToColumn(null)}>Cancel</button>
                    <button className="btn btn-primary btn-sm text-xxs" onClick={() => handleAddTask(col.id)}>Add</button>
                  </div>
                </div>
              )}

              <Droppable droppableId={col.id}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className={`column-body flex-1 flex flex-col gap-3 min-h-[300px] rounded-lg p-1 ${snapshot.isDraggingOver ? 'dragging-over' : ''}`}
                  >
                    {colTasks.map((task, index) => (
                      <Draggable key={task.id} draggableId={task.id} index={index}>
                        {(provided, snapshot) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            className={`card task-card p-3 flex flex-col gap-2 cursor-pointer ${snapshot.isDragging ? 'dragging' : ''}`}
                            onClick={() => setActiveTask(task.id)}
                          >
                            <div className="flex justify-between items-start">
                              <span className={`badge badge-${task.priority === 'HIGH' ? 'danger' : task.priority === 'MEDIUM' ? 'warning' : 'info'} text-xxs`}>
                                {task.priority}
                              </span>
                              {task.storyPoints && (
                                <span className="text-xxs text-secondary fw-600 bg-input px-1.5 py-0.5 rounded">{task.storyPoints} SP</span>
                              )}
                            </div>
                            <div className="task-card-title text-xs fw-600 line-clamp-2">{task.title}</div>
                            {task.labels && task.labels.length > 0 && (
                              <div className="task-card-labels flex flex-wrap gap-1">
                                {task.labels.map((l) => (
                                  <span key={l} className="task-label-pill text-xxs text-secondary">{l}</span>
                                ))}
                              </div>
                            )}
                            <div className="divider" style={{ margin: '6px 0' }} />
                            <div className="task-card-footer flex justify-between items-center text-xs text-secondary">
                              <span className="flex items-center gap-1">
                                <Clock size={11} />
                                <span className="text-xxs">{task.deadline}</span>
                              </span>
                              <div className="avatar avatar-sm">{task.assignee}</div>
                            </div>
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </div>
          );
        })}
      </div>
    </DragDropContext>
  );
}
