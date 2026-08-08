const WebSocket = require('ws');
const os = require('os');
const pty = require('node-pty');

const wss = new WebSocket.Server({ port: 8081 });
console.log('Terminal WebSocket server started on port 8081');

wss.on('connection', (ws) => {
  console.log('Client connected to terminal');
  
  // Use powershell on Windows, bash otherwise
  const shell = os.platform() === 'win32' ? 'powershell.exe' : 'bash';
  
  const ptyProcess = pty.spawn(shell, [], {
    name: 'xterm-color',
    cols: 80,
    rows: 30,
    cwd: process.env.USERPROFILE || process.env.HOME,
    env: process.env
  });

  // Relay terminal output to the WebSocket client
  ptyProcess.onData((data) => {
    ws.send(data);
  });

  // Relay client input to the terminal
  ws.on('message', (message) => {
    ptyProcess.write(message);
  });

  ws.on('close', () => {
    console.log('Client disconnected from terminal');
    ptyProcess.kill();
  });
});
