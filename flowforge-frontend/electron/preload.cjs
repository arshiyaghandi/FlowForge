const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  git: {
    setRepo: (repoPath) => ipcRenderer.invoke('git:set-repo', repoPath),
    getRepo: () => ipcRenderer.invoke('git:get-repo'),
    getLog: (options) => ipcRenderer.invoke('git:log', options),
    getStatus: () => ipcRenderer.invoke('git:status'),
    getBranches: () => ipcRenderer.invoke('git:branches'),
  }
});
