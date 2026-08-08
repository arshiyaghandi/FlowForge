import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Folder, GitBranch, GitPullRequest, CheckSquare,
  BookOpen, Settings, Users, BarChart3, Clock, Lock
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import KanbanBoard from '../components/tasks/KanbanBoard';
import ProjectModal from '../components/ProjectModal';
import { Pencil, Trash2 } from 'lucide-react';
import './ProjectDetail.css';

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const projects = useAppStore(s => s.projects);
  const tasks = useAppStore(s => s.tasks);
  const deleteProject = useAppStore(s => s.deleteProject);

  const project = projects.find((p) => p.id === id);

  if (!project) {
    return <div className="p-8 text-center text-secondary">Project not found or deleted. <Link to="/projects" className="text-accent underline">Go back</Link></div>;
  }

  return (
    <div className="project-detail animate-fade-in">
      {/* ── Project Header ── */}
      <div className="project-detail-header flex items-center justify-between gap-4 p-6 bg-secondary border border-subtle rounded-xl mb-6">
        <div className="flex items-center gap-4">
          <div className="project-icon-box" style={{ background: `${project.color}15`, border: `1px solid ${project.color}40` }}>
            <Folder size={24} style={{ color: project.color }} />
          </div>
          <div>
            <h2 className="project-name text-lg fw-700">{project.name}</h2>
            <p className="text-secondary text-sm">{project.description}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className={`badge badge-${project.priority === 'HIGH' ? 'danger' : 'warning'}`}>{project.priority} Priority</span>
          <span className="badge badge-teal">{project.status}</span>
          <div className="divider-v" style={{ height: 24 }}></div>
          <button className="btn btn-outline btn-icon" title="Edit Project" onClick={() => setIsModalOpen(true)}>
            <Pencil size={14} />
          </button>
          <button className="btn btn-danger btn-icon" title="Delete Project" onClick={() => {
            if (window.confirm('Are you sure you want to delete this project?')) {
              deleteProject(project.id);
              navigate('/projects');
            }
          }}>
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {/* ── Tabs Navigation ── */}
      <div className="tabs mb-6">
        {[
          { id: 'overview', label: 'Overview', icon: Folder },
          { id: 'tasks', label: 'Tasks (Kanban)', icon: CheckSquare },
          { id: 'git', label: 'Git Repositories', icon: GitBranch },
          { id: 'docs', label: 'Documentation', icon: BookOpen },
          { id: 'settings', label: 'Settings', icon: Settings },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              className={`tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <Icon size={14} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* ── Tab Content ── */}
      <div className="tab-content">
        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="overview-tab-grid grid grid-cols-3 gap-6">
            <div className="card widget col-span-2">
              <h3 className="widget-title mb-4">Project Overview</h3>
              <p className="text-secondary text-sm mb-4">This workspace contains the primary API endpoints, documentation guides, and local branch status for the enterprise software application. Integrate Docker compose or CI/CD pipelines under Settings tab.</p>
              <div className="project-overview-metrics grid grid-cols-3 gap-4">
                <div className="metric-box bg-input p-3 rounded-md border border-subtle">
                  <div className="text-secondary text-xs mb-1">Code Progress</div>
                  <div className="text-lg fw-700">{project.progress}%</div>
                </div>
                <div className="metric-box bg-input p-3 rounded-md border border-subtle">
                  <div className="text-secondary text-xs mb-1">Open Issues</div>
                  <div className="text-lg fw-700 text-danger">{project.openIssues}</div>
                </div>
                <div className="metric-box bg-input p-3 rounded-md border border-subtle">
                  <div className="text-secondary text-xs mb-1">Open Pull Requests</div>
                  <div className="text-lg fw-700 text-success">{project.openPRs}</div>
                </div>
              </div>
            </div>

            <div className="card widget">
              <h3 className="widget-title mb-4">Repository Info</h3>
              <div className="repo-info-list flex flex-col gap-3 text-sm">
                <div className="flex justify-between"><span className="text-secondary">Key:</span><span className="mono">{project.key}</span></div>
                <div className="flex justify-between"><span className="text-secondary">Active Branch:</span><span className="mono text-accent">{project.currentBranch}</span></div>
                <div className="flex justify-between"><span className="text-secondary">Github Link:</span><a href={project.repositoryUrl} target="_blank" rel="noreferrer" className="text-accent hover:underline truncate max-w-xs">{project.repositoryUrl}</a></div>
                <div className="flex justify-between"><span className="text-secondary">Deadline:</span><span className="fw-500">{project.deadline}</span></div>
              </div>
            </div>
          </div>
        )}

        {/* TASKS TAB */}
        {activeTab === 'tasks' && (
          <div className="tasks-tab-wrap">
            <KanbanBoard projectId={project.id} />
          </div>
        )}

        {/* GIT TAB */}
        {activeTab === 'git' && (
          <div className="git-tab-wrap card widget">
            <h3 className="widget-title mb-4">Branch Commits for {project.currentBranch}</h3>
            <div className="commit-timeline flex flex-col gap-3">
              {[
                { sha: 'a1b2c3d', message: 'feat: add JWT refresh token endpoint', date: '2 hours ago', projectId: project.id },
                { sha: 'e4f5g6h', message: 'fix: handle concurrent transaction locks', date: '5 hours ago', projectId: project.id },
                { sha: 'i7j8k9l', message: 'refactor: extract payment validation logic', date: 'Yesterday', projectId: project.id },
                { sha: 'm0n1o2p', message: 'chore: update Spring Boot to 3.3.2', date: '2 days ago', projectId: project.id },
              ].map(c => (
                <div key={c.sha} className="commit-row flex items-center justify-between p-3 bg-input rounded-md border border-subtle">
                  <div className="flex items-center gap-3">
                    <span className="mono text-xs text-accent bg-accent-primary-subtle p-1.5 rounded">{c.sha}</span>
                    <span className="text-sm fw-500">{c.message}</span>
                  </div>
                  <span className="text-xs text-secondary">{c.date}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* DOCS TAB */}
        {activeTab === 'docs' && (
          <div className="docs-tab-wrap card widget">
            <h3 className="widget-title mb-4">Project Architecture Documentation</h3>
            <div className="docs-editor-sim bg-input p-4 rounded-md border border-subtle">
              <h4 className="fw-700 text-md mb-2">1. System Context & Overview</h4>
              <p className="text-secondary text-sm mb-4">The core banking infrastructure acts as the ledger backend. High-level routing happens inside Vercel or Kubernetes gateway, proxying backend requests directly into Spring Boot container running inside AWS EKS cluster.</p>
              <h4 className="fw-700 text-md mb-2">2. Local Setup Guide</h4>
              <pre className="mono text-xs bg-secondary p-3 rounded border border-subtle mb-4">
{`docker-compose up -d postgres redis
mvn clean spring-boot:run`}
              </pre>
            </div>
          </div>
        )}

        {/* SETTINGS TAB */}
        {activeTab === 'settings' && (
          <div className="settings-tab-wrap card widget flex flex-col gap-6">
            <div>
              <h3 className="widget-title mb-2">Environment Variables & Secrets</h3>
              <p className="text-secondary text-sm">Configure key-value properties injected into your local project environment files securely.</p>
            </div>

            <div className="env-list flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <input type="text" className="input flex-1" value="DATABASE_URL" readOnly />
                <input type="text" className="input flex-1" value="jdbc:postgresql://localhost:5432/flowforge" readOnly />
                <Lock size={16} className="text-tertiary" />
              </div>
              <div className="flex items-center gap-3">
                <input type="text" className="input flex-1" value="JWT_SECRET_KEY" readOnly />
                <input type="password" className="input flex-1" value="SuperSecretLongSigningKeyMinimum256BitsLong" readOnly />
                <Lock size={16} className="text-accent" />
              </div>
            </div>
            <div>
              <button className="btn btn-primary btn-sm">Add variable</button>
            </div>
          </div>
        )}
      </div>

      <ProjectModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} projectToEdit={project} />
    </div>
  );
}
