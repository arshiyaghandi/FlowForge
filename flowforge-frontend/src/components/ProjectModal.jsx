import React, { useState, useEffect } from 'react';
import { X, FolderPlus, Sparkles, Folder, Key, AlignLeft, Layers, Flag, Code2, HardDrive, GitBranch, Calendar } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import './ProjectModal.css';

const COLORS = ['#7c6aff', '#0ea5e9', '#10b981', '#f59e0b', '#ef4444', '#ec4899', '#a855f7'];

export default function ProjectModal({ isOpen, onClose, projectToEdit = null }) {
  const { addProject, updateProject, userProfile } = useAppStore();

  const [formData, setFormData] = useState({
    name: '',
    key: '',
    description: '',
    status: 'ACTIVE',
    priority: 'MEDIUM',
    color: COLORS[0],
    techStack: '',
    repositoryUrl: '',
    localPath: '',
    deadline: '',
  });

  useEffect(() => {
    if (projectToEdit) {
      setFormData({
        name: projectToEdit.name || '',
        key: projectToEdit.key || '',
        description: projectToEdit.description || '',
        status: projectToEdit.status || 'ACTIVE',
        priority: projectToEdit.priority || 'MEDIUM',
        color: projectToEdit.color || COLORS[0],
        techStack: projectToEdit.techStack ? projectToEdit.techStack.join(', ') : '',
        repositoryUrl: projectToEdit.repositoryUrl || '',
        localPath: projectToEdit.localPath || '',
        deadline: projectToEdit.deadline || '',
      });
    } else {
      setFormData({
        name: '',
        key: '',
        description: '',
        status: 'ACTIVE',
        priority: 'MEDIUM',
        color: COLORS[0],
        techStack: '',
        repositoryUrl: '',
        localPath: '',
        deadline: '',
      });
    }
  }, [projectToEdit, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(s => ({ ...s, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formattedData = {
      ...formData,
      techStack: formData.techStack.split(',').map(s => s.trim()).filter(Boolean),
    };

    if (projectToEdit) {
      updateProject(projectToEdit.id, formattedData);
    } else {
      addProject({
        ...formattedData,
        progress: 0,
        owner: userProfile?.name || 'Developer',
        memberCount: 1,
        taskCount: 0,
        completedTaskCount: 0,
        currentBranch: 'main',
        openPRs: 0,
        openIssues: 0,
      });
    }
    onClose();
  };

  return (
    <div className="pm-overlay animate-fade-in" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="pm-dialog animate-scale-in">
        {/* Header */}
        <div className="pm-header">
          <div className="flex items-center gap-3">
            <div className="pm-icon-badge" style={{ background: `${formData.color}20`, color: formData.color }}>
              <FolderPlus size={20} />
            </div>
            <div>
              <h2 className="pm-title">{projectToEdit ? 'Edit Project' : 'Create New Project'}</h2>
              <p className="pm-subtitle">Configure your project workspace, repository link, and tech stack</p>
            </div>
          </div>
          <button className="pm-close-btn" onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        {/* Form Container */}
        <form onSubmit={handleSubmit} className="pm-form">
          <div className="pm-body">
            
            {/* Grid 2-column layout */}
            <div className="pm-grid">
              
              {/* Name */}
              <div className="pm-field">
                <label className="pm-label">Project Name <span className="text-danger">*</span></label>
                <div className="pm-input-wrap">
                  <Folder size={15} className="pm-input-icon" />
                  <input required type="text" name="name" className="input pm-input" value={formData.name} onChange={handleChange} placeholder="e.g. CoreBank API" />
                </div>
              </div>

              {/* Key */}
              <div className="pm-field">
                <label className="pm-label">Project Key <span className="text-danger">*</span></label>
                <div className="pm-input-wrap">
                  <Key size={15} className="pm-input-icon" />
                  <input required type="text" name="key" className="input pm-input uppercase" value={formData.key} onChange={handleChange} placeholder="e.g. CORE" maxLength={6} />
                </div>
              </div>

              {/* Status */}
              <div className="pm-field">
                <label className="pm-label">Status</label>
                <div className="pm-input-wrap">
                  <Layers size={15} className="pm-input-icon" />
                  <select name="status" className="input pm-input" value={formData.status} onChange={handleChange}>
                    <option value="ACTIVE">Active Workspace</option>
                    <option value="ON_HOLD">On Hold</option>
                    <option value="ARCHIVED">Archived</option>
                  </select>
                </div>
              </div>

              {/* Priority */}
              <div className="pm-field">
                <label className="pm-label">Priority</label>
                <div className="pm-input-wrap">
                  <Flag size={15} className="pm-input-icon" />
                  <select name="priority" className="input pm-input" value={formData.priority} onChange={handleChange}>
                    <option value="HIGH">High Priority</option>
                    <option value="MEDIUM">Medium Priority</option>
                    <option value="LOW">Low Priority</option>
                  </select>
                </div>
              </div>

              {/* Tech Stack */}
              <div className="pm-field pm-col-span-2">
                <label className="pm-label">Tech Stack (comma separated)</label>
                <div className="pm-input-wrap">
                  <Code2 size={15} className="pm-input-icon" />
                  <input type="text" name="techStack" className="input pm-input" value={formData.techStack} onChange={handleChange} placeholder="e.g. React, TypeScript, Node.js, PostgreSQL" />
                </div>
              </div>

              {/* Local Path */}
              <div className="pm-field">
                <label className="pm-label">Local Repository Folder</label>
                <div className="pm-input-wrap">
                  <HardDrive size={15} className="pm-input-icon" />
                  <input type="text" name="localPath" className="input pm-input" value={formData.localPath} onChange={handleChange} placeholder="e.g. C:\Projects\CoreBank" />
                </div>
              </div>

              {/* Repository URL */}
              <div className="pm-field">
                <label className="pm-label">Remote Repository (GitHub)</label>
                <div className="pm-input-wrap">
                  <GitBranch size={15} className="pm-input-icon" />
                  <input type="text" name="repositoryUrl" className="input pm-input" value={formData.repositoryUrl} onChange={handleChange} placeholder="https://github.com/org/repo" />
                </div>
              </div>

              {/* Deadline */}
              <div className="pm-field">
                <label className="pm-label">Target Deadline</label>
                <div className="pm-input-wrap">
                  <Calendar size={15} className="pm-input-icon" />
                  <input type="date" name="deadline" className="input pm-input" value={formData.deadline} onChange={handleChange} />
                </div>
              </div>

              {/* Color Accent Picker */}
              <div className="pm-field">
                <label className="pm-label">Project Accent Color</label>
                <div className="pm-color-picker">
                  {COLORS.map(c => (
                    <button
                      key={c}
                      type="button"
                      className={`pm-color-btn ${formData.color === c ? 'active' : ''}`}
                      style={{ background: c }}
                      onClick={() => setFormData(s => ({ ...s, color: c }))}
                    />
                  ))}
                </div>
              </div>

              {/* Description */}
              <div className="pm-field pm-col-span-2">
                <label className="pm-label">Project Description</label>
                <textarea name="description" className="input pm-textarea" rows={2} value={formData.description} onChange={handleChange} placeholder="Brief summary of goals, scope, or architecture..." />
              </div>

            </div>
          </div>

          {/* Fixed Footer */}
          <div className="pm-footer">
            <button type="button" className="btn btn-ghost btn-sm" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary btn-sm flex items-center gap-1.5">
              <Sparkles size={14} />
              <span>{projectToEdit ? 'Save Changes' : 'Create Project'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
