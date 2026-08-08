import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Folder, Search, Plus, Calendar, GitBranch, GitPullRequest, Info, Users } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import ProjectModal from '../components/ProjectModal';
import './Projects.css';

export default function Projects() {
  const projects = useAppStore(s => s.projects);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('ALL'); // ALL, ACTIVE, ARCHIVED
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredProjects = projects.filter((p) => {
    const matchesQuery = p.name.toLowerCase().includes(query.toLowerCase()) ||
                         (p.techStack || []).some(t => t.toLowerCase().includes(query.toLowerCase()));
    const matchesFilter = filter === 'ALL' || p.status === filter;
    return matchesQuery && matchesFilter;
  });

  return (
    <div className="projects-page animate-fade-in">
      <div className="page-header">
        <div>
          <h2 className="page-title">Projects</h2>
          <p className="page-subtitle">Manage your primary workspaces, repositories, and documentation</p>
        </div>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
          <Plus size={16} /> New Project
        </button>
      </div>

      {/* Filter and Search controls */}
      <div className="projects-controls flex items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2 bg-secondary p-1 rounded-md border border-subtle">
          {['ALL', 'ACTIVE', 'ARCHIVED'].map((f) => (
            <button
              key={f}
              className={`btn btn-sm ${filter === f ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="search-wrap relative flex-1 max-w-sm">
          <Search size={14} className="absolute search-icon-left text-secondary" />
          <input
            type="text"
            className="input search-input-projects"
            placeholder="Search projects or tech..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Projects Grid */}
      {filteredProjects.length === 0 ? (
        <div className="card p-8 flex flex-col items-center justify-center text-center gap-3">
          <Folder size={48} className="text-secondary" style={{ opacity: 0.3 }} />
          <div>
            <h3 className="text-md fw-600">No projects found</h3>
            <p className="text-sm text-secondary mt-1">Get started by creating a new workspace or project repository.</p>
          </div>
          <button className="btn btn-primary mt-2" onClick={() => setIsModalOpen(true)}>
            <Plus size={16} /> Create Your First Project
          </button>
        </div>
      ) : (
        <div className="projects-grid">
          {filteredProjects.map((p) => (
            <div key={p.id} className="card project-card flex flex-col gap-4">
              <div className="project-card-header flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="project-color-bar" style={{ background: p.color }} />
                  <div>
                    <h3 className="project-card-title text-md fw-600">
                      <Link to={`/projects/${p.id}`} className="hover:underline">{p.name}</Link>
                    </h3>
                    <span className="project-key text-xxs text-tertiary">{p.key}</span>
                  </div>
                </div>
                <span className={`badge badge-${p.priority === 'HIGH' ? 'danger' : p.priority === 'MEDIUM' ? 'warning' : 'info'} text-xs`}>
                  {p.priority}
                </span>
              </div>

              <p className="project-card-desc text-secondary text-sm flex-1">{p.description}</p>

              <div className="project-card-tech flex flex-wrap gap-1.5">
                {(p.techStack || []).map((tech) => (
                  <span key={tech} className="tech-badge mono text-xxs">{tech}</span>
                ))}
              </div>

              <div className="divider" style={{ margin: '8px 0' }} />

              <div className="project-card-progress flex flex-col gap-1.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-secondary">Progress</span>
                  <span className="fw-600">{p.progress}%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-bar-fill" style={{ width: `${p.progress}%`, background: p.color }} />
                </div>
              </div>

              <div className="project-card-footer flex justify-between items-center text-xs text-secondary mt-1">
                <div className="flex gap-4">
                  <span className="flex items-center gap-1" title="Git Branch">
                    <GitBranch size={12} />
                    <span className="mono text-xxs truncate max-w-xs">{p.currentBranch}</span>
                  </span>
                  <span className="flex items-center gap-1" title="Pull Requests">
                    <GitPullRequest size={12} />
                    <span>{p.openPRs}</span>
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <Users size={12} />
                  <span>{p.memberCount} members</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}


      <ProjectModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
