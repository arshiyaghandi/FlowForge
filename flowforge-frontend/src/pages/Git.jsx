import React, { useState, useEffect } from 'react';
import { GitBranch, Github, ExternalLink, Check, AlertCircle, RefreshCw, Folder, FileCode2 } from 'lucide-react';
import { getStoredToken, setStoredToken, fetchGithubUser, fetchGithubRepos, fetchGithubCommits, fetchGithubPRs } from '../services/githubService';
import { localGitService } from '../services/localGitService';
import { useAppStore } from '../store/useAppStore';
import './Git.css';

export default function Git() {
  const [activeTab, setActiveTab] = useState('local'); // 'local' or 'github'

  // GitHub State
  const [token, setTokenInput] = useState(getStoredToken());
  const [githubUser, setGithubUser] = useState(null);
  const [realRepos, setRealRepos] = useState([]);
  const [selectedRepo, setSelectedRepo] = useState(null);
  const [realCommits, setRealCommits] = useState([]);
  const [realPRs, setRealPRs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedCommit, setSelectedCommit] = useState(null);

  // Local Git State
  const [localRepoPath, setLocalRepoPath] = useState('');
  const [localStatus, setLocalStatus] = useState(null);
  const [localCommits, setLocalCommits] = useState([]);
  const [localBranches, setLocalBranches] = useState([]);
  const [localLoading, setLocalLoading] = useState(false);
  const [localError, setLocalError] = useState(null);
  const [isElectron, setIsElectron] = useState(localGitService.isElectron);

  useEffect(() => {
    if (getStoredToken()) {
      loadGithubData();
    }
    if (isElectron) {
      loadLocalGitData();
    }
  }, [isElectron]);

  const loadGithubData = async () => {
    setLoading(true);
    setError(null);
    try {
      const user = await fetchGithubUser();
      setGithubUser(user);
      const repos = await fetchGithubRepos();
      setRealRepos(repos);
      if (repos.length > 0) {
        handleSelectRepo(repos[0]);
      }
    } catch (err) {
      setError('Failed to load GitHub data. Check your Token or API rate limit.');
    } finally {
      setLoading(false);
    }
  };

  const loadLocalGitData = async () => {
    setLocalLoading(true);
    setLocalError(null);
    try {
      const repoPath = await localGitService.getRepo();
      setLocalRepoPath(repoPath);

      const statusRes = await localGitService.getStatus();
      if (!statusRes.success) throw new Error(statusRes.error);
      setLocalStatus(statusRes.data);

      const logRes = await localGitService.getLog();
      if (!logRes.success) throw new Error(logRes.error);
      setLocalCommits(logRes.data);

      const branchRes = await localGitService.getBranches();
      if (!branchRes.success) throw new Error(branchRes.error);
      setLocalBranches(branchRes.data);

    } catch (err) {
      setLocalError(err.message || 'Failed to load local Git data. Is this a Git repository?');
    } finally {
      setLocalLoading(false);
    }
  };

  const handleChangeLocalRepo = async (e) => {
    e.preventDefault();
    await localGitService.setRepo(localRepoPath);
    loadLocalGitData();
  };

  const handleSaveToken = (e) => {
    e.preventDefault();
    setStoredToken(token);
    useAppStore.getState().setGithubToken(token);
    loadGithubData();
  };

  const handleSelectRepo = async (repo) => {
    setSelectedRepo(repo);
    setLoading(true);
    try {
      const [commitsList, prsList] = await Promise.all([
        fetchGithubCommits(repo.owner.login, repo.name),
        fetchGithubPRs(repo.owner.login, repo.name),
      ]);
      setRealCommits(commitsList);
      setRealPRs(prsList);
      if (commitsList.length > 0) setSelectedCommit(commitsList[0]);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const isConnected = !!githubUser;

  return (
    <div className="git-page animate-fade-in flex flex-col gap-6">
      <div className="page-header flex justify-between items-center">
        <div>
          <h2 className="page-title flex items-center gap-2">
            <GitBranch size={22} className="text-accent" /> Source Control
          </h2>
          <p className="page-subtitle">Manage local Git repositories and connect to GitHub</p>
        </div>
        <div className="flex bg-secondary p-1 rounded-md border border-subtle" role="tablist" aria-label="Git source tabs">
          <button 
            role="tab"
            aria-selected={activeTab === 'local'}
            className={`btn btn-sm ${activeTab === 'local' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setActiveTab('local')}
          >
            Local Git
          </button>
          <button 
            role="tab"
            aria-selected={activeTab === 'github'}
            className={`btn btn-sm ${activeTab === 'github' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setActiveTab('github')}
          >
            GitHub
          </button>
        </div>
      </div>

      {activeTab === 'local' && (
        <div className="flex flex-col gap-6">
          {/* Refresh button for local git */}
          {isElectron && (
            <div className="flex justify-end mb-2">
              <button
                className="btn btn-ghost btn-sm"
                onClick={loadLocalGitData}
                disabled={localLoading}
                aria-label="Refresh local Git data"
              >
                {localLoading ? <RefreshCw size={14} className="animate-spin" /> : 'Refresh'}
              </button>
            </div>
          )}

          {!isElectron && (
            <div className="card p-4 bg-danger-subtle border border-danger text-danger text-sm flex gap-2">
              <AlertCircle size={16} /> 
              <span>Local Git features are only available in the Electron desktop app. Please run FlowForge as a desktop application.</span>
            </div>
          )}

          {isElectron && (
            <>
              <div className="card p-4 bg-secondary border border-subtle">
                <form onSubmit={handleChangeLocalRepo} className="flex gap-2 items-center">
                  <Folder size={16} className="text-accent" />
                  <span className="text-sm fw-600">Local Repository Path:</span>
                  <input
                    type="text"
                    className="input text-xs flex-1"
                    value={localRepoPath}
                    onChange={(e) => setLocalRepoPath(e.target.value)}
                  />
                  <button type="submit" className="btn btn-primary btn-sm flex items-center gap-1" disabled={localLoading}>
                    {localLoading ? <RefreshCw size={14} className="animate-spin" /> : 'Load Repo'}
                  </button>
                </form>
                {localError && <div className="text-danger text-xs flex items-center gap-1 mt-2"><AlertCircle size={12} /> {localError}</div>}
              </div>

              <div className="grid grid-cols-12 gap-6">
                {/* Branches & Status */}
                <div className="col-span-4 flex flex-col gap-6">
                  <div className="card p-4">
                    <h3 className="section-title">Current Status</h3>
                    <div className="flex items-center gap-2 mb-4">
                      <GitBranch size={16} className="text-accent" />
                      <span className="fw-600 text-sm">{localStatus?.branch || 'Unknown'}</span>
                    </div>
                    <h4 className="text-xs text-secondary mb-2 uppercase tracking-wide">Changed Files ({localStatus?.files?.length || 0})</h4>
                    <div className="flex flex-col gap-1 max-h-[250px] overflow-y-auto">
                      {localStatus?.files?.map((f, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs p-1.5 hover:bg-input rounded">
                          <span className={`font-mono w-6 text-center ${f.status.includes('M') ? 'text-warning' : f.status.includes('A') || f.status.includes('?') ? 'text-success' : 'text-danger'}`}>
                            {f.status}
                          </span>
                          <FileCode2 size={12} className="text-secondary" />
                          <span className="truncate">{f.file}</span>
                        </div>
                      ))}
                      {localStatus?.files?.length === 0 && (
                        <div className="text-xs text-secondary italic p-2">Working tree clean</div>
                      )}
                    </div>
                  </div>

                  <div className="card p-4">
                    <h3 className="section-title">Branches</h3>
                    <div className="flex flex-col gap-1 max-h-[250px] overflow-y-auto">
                      {localBranches.map((b) => (
                        <div key={b} className={`text-xs p-2 rounded cursor-pointer flex items-center gap-2 ${b === localStatus?.branch ? 'bg-accent-primary-subtle text-accent fw-600' : 'hover:bg-input'}`}>
                          <GitBranch size={12} />
                          <span className="truncate">{b}</span>
                          {b === localStatus?.branch && <span className="ml-auto text-xxs bg-accent-primary-subtle px-1 rounded">HEAD</span>}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Local Commits */}
                <div className="col-span-8 card p-4">
                  <h3 className="section-title mb-4">Commit History</h3>
                  <div className="flex flex-col gap-2 max-h-[600px] overflow-y-auto pr-2">
                    {localCommits.length === 0 && !localLoading && (
                      <div className="text-sm text-secondary italic p-4 text-center">No commits found in this repository.</div>
                    )}
                    {localCommits.map((c) => (
                      <div key={c.sha} className="p-3 bg-input border border-subtle rounded-md hover:border-accent transition-colors">
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex-1">
                            <div className="text-sm fw-600 text-primary mb-1">{c.message}</div>
                            <div className="text-xs text-secondary flex items-center gap-2">
                              <span>{c.author}</span>
                              <span className="text-tertiary">•</span>
                              <span>{new Date(c.date).toLocaleString()}</span>
                            </div>
                          </div>
                          <span className="mono text-xs text-accent bg-accent-primary-subtle px-2 py-1 rounded ml-2">{c.sha}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {activeTab === 'github' && (
        <div className="flex flex-col gap-6">
          <div className="flex justify-end">
            {isConnected && (
              <div className="flex items-center gap-2">
                <span className="badge badge-success text-xs flex items-center gap-1">
                  <Check size={12} /> Connected: @{githubUser.login}
                </span>
                <button className="btn btn-outline btn-sm" onClick={() => { setStoredToken(''); setGithubUser(null); }}>
                  Disconnect
                </button>
              </div>
            )}
          </div>

          {!isConnected && (
            <div className="card p-6 bg-secondary border border-subtle flex flex-col gap-4 max-w-2xl mx-auto mt-10">
              <div className="flex items-center gap-3">
                <Github size={24} className="text-accent" />
                <div>
                  <h3 className="text-md fw-700">Connect Your Real GitHub Account</h3>
                  <p className="text-secondary text-xs">Enter your Personal Access Token (PAT) to load real repos, live commits, and pull requests.</p>
                </div>
              </div>
              <form onSubmit={handleSaveToken} className="flex gap-2">
                <input
                  type="password"
                  className="input text-xs flex-1"
                  placeholder="ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
                  value={token}
                  onChange={(e) => setTokenInput(e.target.value)}
                />
                <button type="submit" className="btn btn-primary btn-sm flex items-center gap-1" disabled={loading}>
                  {loading ? <RefreshCw size={14} className="animate-spin" /> : <><Github size={14} /> Connect GitHub</>}
                </button>
              </form>
              {error && <div className="text-danger text-xs flex items-center gap-1"><AlertCircle size={12} /> {error}</div>}
              <div className="text-xxs text-tertiary">
                Need a token? Go to <strong>GitHub → Settings → Developer Settings → Personal Access Tokens</strong> and generate a token with <code>repo</code> scope.
              </div>
            </div>
          )}

          {isConnected && (
            <div className="git-main-grid grid grid-cols-12 gap-6">
              {/* Left: Repositories List */}
              <div className="col-span-3 card p-4 flex flex-col gap-4">
                <h3 className="section-title">Repositories</h3>
                <div className="repo-list flex flex-col gap-1.5 overflow-y-auto max-h-[500px]">
                  {realRepos.map((r) => (
                    <div
                      key={r.id}
                      className={`repo-item p-2.5 rounded-md flex items-center justify-between cursor-pointer text-xs ${selectedRepo?.id === r.id ? 'active' : 'hover:bg-input'}`}
                      onClick={() => handleSelectRepo(r)}
                    >
                      <div className="flex items-center gap-2 truncate">
                        <Github size={14} className="text-accent" />
                        <span className="fw-600 truncate">{r.name}</span>
                      </div>
                      <span className="badge badge-default text-xxs">{r.private ? 'Private' : 'Public'}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Center: Live Commits */}
              <div className="col-span-5 card p-4 flex flex-col gap-4">
                <div className="flex justify-between items-center">
                  <h3 className="section-title mb-0">Commits ({selectedRepo?.default_branch || 'main'})</h3>
                  {loading && <RefreshCw size={12} className="animate-spin text-accent" />}
                </div>
                <div className="commit-log flex flex-col gap-2 overflow-y-auto max-h-[550px]">
                  {realCommits.map((c) => (
                    <div
                      key={c.sha}
                      className={`commit-card p-3 rounded-lg border border-subtle cursor-pointer transition-all ${selectedCommit?.sha === c.sha ? 'border-accent bg-accent-primary-subtle' : 'hover:border-accent'}`}
                      onClick={() => setSelectedCommit(c)}
                    >
                      <div className="flex justify-between items-center mb-1">
                        <span className="mono text-xs text-accent fw-600 bg-secondary px-1.5 py-0.5 rounded">{c.sha.substring(0, 7)}</span>
                        <span className="text-xxs text-tertiary">{new Date(c.date).toLocaleDateString()}</span>
                      </div>
                      <div className="text-xs fw-500 text-primary mb-2 line-clamp-2">{c.message}</div>
                      <div className="flex justify-between items-center text-xxs text-secondary">
                        <span>{c.author}</span>
                        {c.url && (
                          <a href={c.url} target="_blank" rel="noreferrer" className="text-accent hover:underline flex items-center gap-0.5">
                            GitHub <ExternalLink size={10} />
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Commit Details & PRs */}
              <div className="col-span-4 flex flex-col gap-6">
                <div className="card p-4 flex flex-col gap-4">
                  <div className="text-xs fw-600 flex justify-between items-center border-b border-subtle pb-2">
                    <span>Open Pull Requests</span>
                    <span className="badge badge-purple">{realPRs.length}</span>
                  </div>
                  <div className="flex flex-col gap-2 max-h-[200px] overflow-y-auto">
                    {realPRs.length === 0 && <div className="text-xs text-secondary italic">No open pull requests</div>}
                    {realPRs.map((pr) => (
                      <div key={pr.id} className="flex flex-col gap-1 text-xs p-2 bg-input rounded border border-subtle hover:border-accent">
                        <div className="flex justify-between items-center">
                          <span className="text-accent fw-600 mr-1">#{pr.number}</span>
                          {pr.url && (
                            <a href={pr.url} target="_blank" rel="noreferrer" className="text-secondary hover:text-accent">
                              <ExternalLink size={12} />
                            </a>
                          )}
                        </div>
                        <div className="truncate text-primary fw-500">{pr.title}</div>
                        <div className="text-xxs text-secondary">by {pr.user?.login}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {selectedCommit && (
                  <div className="card p-4 flex flex-col gap-3">
                    <h3 className="section-title">Selected Commit</h3>
                    <div className="bg-input p-3 rounded-md border border-subtle">
                      <div className="text-xs fw-600 text-primary mb-2">{selectedCommit.message}</div>
                      <div className="flex flex-col gap-1 text-xxs text-secondary">
                        <div className="flex justify-between">
                          <span>SHA:</span>
                          <span className="mono text-accent">{selectedCommit.sha.substring(0, 7)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Author:</span>
                          <span>{selectedCommit.author}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Date:</span>
                          <span>{new Date(selectedCommit.date).toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
