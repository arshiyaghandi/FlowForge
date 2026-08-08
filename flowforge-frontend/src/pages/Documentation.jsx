import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { BookOpen, FileText, Folder, Save, Edit3, Eye, Code, Plus } from 'lucide-react';
import './Documentation.css';

const sampleDoc = `
# FlowForge Architecture Guide

Welcome to the **FlowForge Architecture Specification**.

## System Overview
FlowForge is designed as a hybrid **Offline-First Developer Operating System**.

### Core Pillars
1. **Frontend**: React 18 + Zustand + Recharts + Vite
2. **Backend**: Java 21 + Spring Boot 3.3 + PostgreSQL
3. **Real-time**: WebSocket STOMP for live notifications
4. **Desktop Native**: Tauri / Electron cross-platform wrapper

\`\`\`java
@RestController
@RequestMapping("/api/v1/projects")
public class ProjectController {
    // Endpoints for developer OS workspace
}
\`\`\`

> *Note: All local state synchronizes automatically with PostgreSQL cloud services when online.*
`;

export default function Documentation() {
  const [content, setContent] = useState(sampleDoc);
  const [activeDocTitle, setActiveDocTitle] = useState('Architecture Specification');
  const [previewMode, setPreviewMode] = useState('split'); // split, edit, preview

  return (
    <div className="docs-page animate-fade-in flex flex-col gap-4">
      <div className="page-header flex justify-between items-center">
        <div>
          <h2 className="page-title">Documentation & Knowledge Base</h2>
          <p className="page-subtitle">Built-in Markdown editor with code highlighting and instant preview</p>
        </div>
        <div className="flex gap-2">
          <div className="flex bg-secondary p-1 rounded-md border border-subtle">
            <button
              className={`btn btn-sm ${previewMode === 'edit' ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => setPreviewMode('edit')}
            >
              <Edit3 size={13} /> Write
            </button>
            <button
              className={`btn btn-sm ${previewMode === 'split' ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => setPreviewMode('split')}
            >
              <Code size={13} /> Split
            </button>
            <button
              className={`btn btn-sm ${previewMode === 'preview' ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => setPreviewMode('preview')}
            >
              <Eye size={13} /> Preview
            </button>
          </div>
          <button className="btn btn-primary btn-sm flex items-center gap-1">
            <Save size={14} /> Save Doc
          </button>
        </div>
      </div>

      <div className="docs-grid grid grid-cols-12 gap-6 min-h-[650px]">
        {/* Left Doc Navigation Sidebar */}
        <div className="col-span-3 card p-4 flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <h3 className="section-title mb-0">Documents Tree</h3>
            <button className="text-accent text-xs bg-none border-none cursor-pointer flex items-center gap-0.5">
              <Plus size={12} /> New
            </button>
          </div>

          <div className="doc-tree flex flex-col gap-1 text-xs">
            <div className="doc-tree-folder flex items-center gap-2 fw-600 text-secondary p-1.5">
              <Folder size={14} className="text-accent" />
              <span>CoreBank Docs</span>
            </div>
            <div
              className={`doc-tree-item flex items-center gap-2 p-2 rounded-md cursor-pointer ml-4 ${activeDocTitle === 'Architecture Specification' ? 'active' : ''}`}
              onClick={() => setActiveDocTitle('Architecture Specification')}
            >
              <FileText size={13} />
              <span>Architecture Spec</span>
            </div>
            <div
              className={`doc-tree-item flex items-center gap-2 p-2 rounded-md cursor-pointer ml-4 ${activeDocTitle === 'API Reference' ? 'active' : ''}`}
              onClick={() => setActiveDocTitle('API Reference')}
            >
              <FileText size={13} />
              <span>API Reference</span>
            </div>

            <div className="doc-tree-folder flex items-center gap-2 fw-600 text-secondary p-1.5 mt-2">
              <Folder size={14} className="text-teal" />
              <span>Guides & SOPs</span>
            </div>
            <div
              className={`doc-tree-item flex items-center gap-2 p-2 rounded-md cursor-pointer ml-4 ${activeDocTitle === 'Deployment Guide' ? 'active' : ''}`}
              onClick={() => setActiveDocTitle('Deployment Guide')}
            >
              <FileText size={13} />
              <span>Deployment SOP</span>
            </div>
          </div>
        </div>

        {/* Center / Right Markdown Editor & Preview */}
        <div className="col-span-9 card p-0 overflow-hidden flex flex-col">
          <div className="docs-editor-header p-3 bg-secondary border-b border-subtle flex justify-between items-center">
            <span className="fw-600 text-sm flex items-center gap-2">
              <FileText size={14} className="text-accent" /> {activeDocTitle}.md
            </span>
            <span className="text-xxs text-tertiary">Markdown Supported</span>
          </div>

          <div className="docs-editor-body flex-1 grid grid-cols-2">
            {(previewMode === 'edit' || previewMode === 'split') && (
              <textarea
                className={`docs-textarea p-4 font-mono text-xs ${previewMode === 'edit' ? 'col-span-2' : ''}`}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Type your markdown documentation here..."
              />
            )}

            {(previewMode === 'preview' || previewMode === 'split') && (
              <div className={`docs-preview p-6 overflow-y-auto ${previewMode === 'preview' ? 'col-span-2' : ''}`}>
                <ReactMarkdown>{content}</ReactMarkdown>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
