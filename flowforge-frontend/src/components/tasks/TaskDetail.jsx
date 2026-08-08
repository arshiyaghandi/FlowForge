import React, { useState } from 'react';
import { X, Clock, User, Tag, GitBranch, CheckSquare, MessageSquare, Send } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import './TaskDetail.css';

export default function TaskDetail() {
  const { activeTaskId, closeTaskDetail, tasks, projects } = useAppStore();
  const task = tasks.find((t) => t.id === activeTaskId);
  const [commentText, setCommentText] = useState('');
  const [comments, setComments] = useState([
    { id: 1, author: 'Ali R.', text: 'Initial design review completed. Looks clean!', time: '2 hours ago' },
    { id: 2, author: 'Arshiya G.', text: 'Working on JWT filter implementation now.', time: '30 mins ago' },
  ]);

  if (!task) return null;

  const project = projects.find((p) => p.id === task.projectId);

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    setComments([
      ...comments,
      { id: Date.now(), author: 'Arshiya G.', text: commentText, time: 'Just now' },
    ]);
    setCommentText('');
  };

  return (
    <div className="task-detail-overlay" onClick={closeTaskDetail}>
      <div className="task-detail-panel animate-slide-in" onClick={(e) => e.stopPropagation()}>
        <div className="task-detail-header flex items-center justify-between p-4 border-b border-subtle">
          <div className="flex items-center gap-2">
            <span className="badge badge-purple">{project?.key || 'TASK'}</span>
            <span className="text-xs text-secondary mono">#{task.id}</span>
          </div>
          <button className="btn btn-ghost btn-sm btn-icon" onClick={closeTaskDetail}>
            <X size={16} />
          </button>
        </div>

        <div className="task-detail-body p-6 overflow-y-auto flex flex-col gap-6">
          <div>
            <h2 className="text-xl fw-700 mb-2">{task.title}</h2>
            <p className="text-secondary text-sm leading-relaxed">{task.description}</p>
          </div>

          <div className="task-detail-grid grid grid-cols-2 gap-4 bg-input p-4 rounded-lg border border-subtle">
            <div>
              <div className="text-xxs text-tertiary uppercase fw-600 mb-1">Status</div>
              <span className="badge badge-teal">{task.status}</span>
            </div>
            <div>
              <div className="text-xxs text-tertiary uppercase fw-600 mb-1">Priority</div>
              <span className={`badge badge-${task.priority === 'HIGH' ? 'danger' : 'warning'}`}>{task.priority}</span>
            </div>
            <div>
              <div className="text-xxs text-tertiary uppercase fw-600 mb-1">Assignee</div>
              <div className="flex items-center gap-2">
                <div className="avatar avatar-sm">{task.assignee}</div>
                <span className="text-xs fw-500">Arshiya G.</span>
              </div>
            </div>
            <div>
              <div className="text-xxs text-tertiary uppercase fw-600 mb-1">Story Points</div>
              <span className="text-xs fw-600 mono">{task.storyPoints || 3} SP</span>
            </div>
            <div>
              <div className="text-xxs text-tertiary uppercase fw-600 mb-1">Related Branch</div>
              <span className="mono text-xs text-accent flex items-center gap-1">
                <GitBranch size={12} /> {task.branch || 'feature/dev'}
              </span>
            </div>
            <div>
              <div className="text-xxs text-tertiary uppercase fw-600 mb-1">Deadline</div>
              <span className="text-xs text-secondary flex items-center gap-1">
                <Clock size={12} /> {task.deadline || '2025-08-15'}
              </span>
            </div>
          </div>

          {/* Checklist section */}
          <div>
            <h3 className="text-sm fw-600 mb-3 flex items-center gap-2">
              <CheckSquare size={14} /> Subtasks & Checklist
            </h3>
            <div className="checklist-items flex flex-col gap-2">
              <label className="flex items-center gap-2 text-xs cursor-pointer p-2 bg-secondary rounded border border-subtle">
                <input type="checkbox" defaultChecked className="task-checkbox" />
                <span>Define API contract specs</span>
              </label>
              <label className="flex items-center gap-2 text-xs cursor-pointer p-2 bg-secondary rounded border border-subtle">
                <input type="checkbox" defaultChecked className="task-checkbox" />
                <span>Write unit tests with 80%+ coverage</span>
              </label>
              <label className="flex items-center gap-2 text-xs cursor-pointer p-2 bg-secondary rounded border border-subtle">
                <input type="checkbox" className="task-checkbox" />
                <span>Deploy to staging environment</span>
              </label>
            </div>
          </div>

          {/* Activity & Comments */}
          <div>
            <h3 className="text-sm fw-600 mb-3 flex items-center gap-2">
              <MessageSquare size={14} /> Comments & Activity
            </h3>
            <div className="comments-list flex flex-col gap-3 mb-4">
              {comments.map((c) => (
                <div key={c.id} className="comment-box p-3 bg-secondary rounded-lg border border-subtle">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="fw-600 text-primary">{c.author}</span>
                    <span className="text-tertiary text-xxs">{c.time}</span>
                  </div>
                  <p className="text-xs text-secondary">{c.text}</p>
                </div>
              ))}
            </div>

            <form onSubmit={handleAddComment} className="flex gap-2">
              <input
                type="text"
                className="input text-xs flex-1"
                placeholder="Write a comment..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
              />
              <button type="submit" className="btn btn-primary btn-sm btn-icon">
                <Send size={14} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
