const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const gitService = require('./git-service.cjs');

// Store the main window
let mainWindow;

// Define default repository path (can be changed later by user preferences)
let currentRepoPath = 'c:\\Users\\Asus\\Desktop\\FlowFogre'; // Defaulting to the workspace root for now

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      nodeIntegration: false,
      contextIsolation: true,
    },
    autoHideMenuBar: true,
  });

  const isDev = process.env.NODE_ENV === 'development' || !app.isPackaged;
  if (isDev) {
    // We are running Vite dev server on 5173
    mainWindow.loadURL('http://localhost:5173');
    // mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
  }
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// IPC handlers for Git commands
ipcMain.handle('git:set-repo', async (event, repoPath) => {
  currentRepoPath = repoPath;
  return { success: true, path: currentRepoPath };
});

ipcMain.handle('git:get-repo', async () => {
  return currentRepoPath;
});

ipcMain.handle('git:log', async (event, options) => {
  return await gitService.getLog(currentRepoPath, options);
});

ipcMain.handle('git:status', async () => {
  return await gitService.getStatus(currentRepoPath);
});

ipcMain.handle('git:branches', async () => {
  return await gitService.getBranches(currentRepoPath);
});
