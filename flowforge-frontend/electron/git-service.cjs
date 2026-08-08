const { exec } = require('child_process');
const util = require('util');
const execPromise = util.promisify(exec);

async function runGitCommand(command, repoPath) {
  try {
    const { stdout, stderr } = await execPromise(`git ${command}`, { cwd: repoPath });
    if (stderr && !stderr.includes('Cloning into') && !stderr.includes('Switched to branch')) {
       // git commands often output to stderr even when successful, but we can log it for debugging
       console.log(`Git stderr (${command}):`, stderr);
    }
    return { success: true, data: stdout.trim() };
  } catch (error) {
    console.error(`Git error (${command}):`, error.message);
    return { success: false, error: error.message };
  }
}

const gitService = {
  getStatus: async (repoPath) => {
    // Get porcelain status (easy to parse)
    const result = await runGitCommand('status --porcelain', repoPath);
    if (!result.success) return result;
    
    const lines = result.data.split('\n').filter(Boolean);
    const files = lines.map(line => {
      const status = line.substring(0, 2);
      const file = line.substring(3);
      return { status, file };
    });
    
    // Also get current branch
    const branchResult = await runGitCommand('branch --show-current', repoPath);
    const branch = branchResult.success ? branchResult.data : 'unknown';

    return { success: true, data: { branch, files } };
  },

  getLog: async (repoPath, options = {}) => {
    const maxCount = options.limit || 50;
    // Format: hash|author_name|date(ISO)|subject
    const format = '%h|%an|%cI|%s';
    const result = await runGitCommand(`log -n ${maxCount} --pretty=format:"${format}"`, repoPath);
    
    if (!result.success) return result;
    if (!result.data) return { success: true, data: [] };

    const commits = result.data.split('\n').map(line => {
      const [sha, author, date, message] = line.split('|');
      return { sha, author, date, message };
    });
    
    return { success: true, data: commits };
  },

  getBranches: async (repoPath) => {
    const result = await runGitCommand('branch --format="%(refname:short)"', repoPath);
    if (!result.success) return result;
    
    const branches = result.data.split('\n').filter(Boolean);
    return { success: true, data: branches };
  }
};

module.exports = gitService;
