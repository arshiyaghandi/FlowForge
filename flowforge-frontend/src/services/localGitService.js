/**
 * Service to interact with the local Git repository via Electron IPC.
 */
class LocalGitService {
  constructor() {
    this.isElectron = !!window.electronAPI;
  }

  async setRepo(repoPath) {
    if (!this.isElectron) return { success: false, error: 'Not running in Electron' };
    return await window.electronAPI.git.setRepo(repoPath);
  }

  async getRepo() {
    if (!this.isElectron) return null;
    return await window.electronAPI.git.getRepo();
  }

  async getStatus() {
    if (!this.isElectron) return { success: false, error: 'Not running in Electron' };
    return await window.electronAPI.git.getStatus();
  }

  async getLog(options = {}) {
    if (!this.isElectron) return { success: false, error: 'Not running in Electron' };
    return await window.electronAPI.git.getLog(options);
  }

  async getBranches() {
    if (!this.isElectron) return { success: false, error: 'Not running in Electron' };
    return await window.electronAPI.git.getBranches();
  }
}

export const localGitService = new LocalGitService();
