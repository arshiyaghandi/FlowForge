const http = require('http');
const { exec } = require('child_process');
const util = require('util');
const execPromise = util.promisify(exec);

let currentRepoPath = 'c:\\Users\\Asus\\Desktop\\FlowFogre';

async function runGitCommand(command, repoPath) {
  try {
    const { stdout } = await execPromise(`git ${command}`, { cwd: repoPath });
    return { success: true, data: stdout.trim() };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

const server = http.createServer(async (req, res) => {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  if (req.url === '/api/git/repo' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(currentRepoPath));
    return;
  }

  if (req.url === '/api/git/repo' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => { body += chunk.toString(); });
    req.on('end', () => {
      try {
        const { path } = JSON.parse(body);
        currentRepoPath = path;
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: true, path }));
      } catch (e) {
        res.writeHead(400);
        res.end();
      }
    });
    return;
  }

  if (req.url === '/api/git/status' && req.method === 'GET') {
    const result = await runGitCommand('status --porcelain', currentRepoPath);
    if (!result.success) {
      res.writeHead(500);
      return res.end(JSON.stringify(result));
    }
    const files = result.data.split('\n').filter(Boolean).map(line => ({
      status: line.substring(0, 2),
      file: line.substring(3)
    }));
    const branchRes = await runGitCommand('branch --show-current', currentRepoPath);
    const branch = branchRes.success ? branchRes.data : 'unknown';
    
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ success: true, data: { branch, files } }));
    return;
  }

  if (req.url === '/api/git/log' && req.method === 'GET') {
    const format = '%h|%an|%cI|%s';
    const result = await runGitCommand(`log -n 50 --pretty=format:"${format}"`, currentRepoPath);
    if (!result.success) {
      res.writeHead(500);
      return res.end(JSON.stringify(result));
    }
    const commits = result.data ? result.data.split('\n').map(line => {
      const [sha, author, date, message] = line.split('|');
      return { sha, author, date, message };
    }) : [];
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ success: true, data: commits }));
    return;
  }

  if (req.url === '/api/git/branches' && req.method === 'GET') {
    const result = await runGitCommand('branch --format="%(refname:short)"', currentRepoPath);
    if (!result.success) {
      res.writeHead(500);
      return res.end(JSON.stringify(result));
    }
    const branches = result.data.split('\n').filter(Boolean);
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ success: true, data: branches }));
    return;
  }

  res.writeHead(404);
  res.end();
});

server.listen(8081, () => {
  console.log('Local Git IPC Server running on port 8081');
});
