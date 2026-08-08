import axios from 'axios';

const GITHUB_API_BASE = 'https://api.github.com';

export const getStoredToken = () => {
  return localStorage.getItem('flowforge_github_token') || '';
};

export const setStoredToken = (token) => {
  if (token) {
    localStorage.setItem('flowforge_github_token', token.trim());
  } else {
    localStorage.removeItem('flowforge_github_token');
  }
};

const getAuthHeaders = () => {
  const token = getStoredToken();
  return token ? { Authorization: `token ${token}` } : {};
};

export const fetchGithubUser = async () => {
  const token = getStoredToken();
  if (!token) return null;
  const res = await axios.get(`${GITHUB_API_BASE}/user`, {
    headers: getAuthHeaders(),
  });
  return res.data;
};

export const fetchGithubRepos = async () => {
  const token = getStoredToken();
  if (!token) return [];
  const res = await axios.get(`${GITHUB_API_BASE}/user/repos?sort=updated&per_page=30`, {
    headers: getAuthHeaders(),
  });
  return res.data;
};

export const fetchGithubCommits = async (owner, repo) => {
  const token = getStoredToken();
  if (!token) return [];
  const res = await axios.get(`${GITHUB_API_BASE}/repos/${owner}/${repo}/commits?per_page=20`, {
    headers: getAuthHeaders(),
  });
  return res.data.map((c) => ({
    sha: c.sha.substring(0, 7),
    fullSha: c.sha,
    message: c.commit.message,
    author: c.commit.author.name,
    date: new Date(c.commit.author.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    url: c.html_url,
  }));
};

export const fetchGithubPRs = async (owner, repo) => {
  const token = getStoredToken();
  if (!token) return [];
  const res = await axios.get(`${GITHUB_API_BASE}/repos/${owner}/${repo}/pulls?state=open&per_page=10`, {
    headers: getAuthHeaders(),
  });
  return res.data.map((pr) => ({
    id: pr.id,
    number: pr.number,
    title: pr.title,
    status: pr.draft ? 'DRAFT' : 'OPEN',
    author: pr.user.login,
    createdAt: new Date(pr.created_at).toLocaleDateString(),
    url: pr.html_url,
  }));
};

export const fetchGithubIssues = async (owner, repo) => {
  const token = getStoredToken();
  if (!token) return [];
  const res = await axios.get(`${GITHUB_API_BASE}/repos/${owner}/${repo}/issues?state=open&per_page=10`, {
    headers: getAuthHeaders(),
  });
  return res.data.filter(i => !i.pull_request).map((issue) => ({
    id: issue.id,
    number: issue.number,
    title: issue.title,
    author: issue.user.login,
    labels: issue.labels.map(l => l.name),
    url: issue.html_url,
  }));
};

export const fetchGithubContributions = async () => {
  const token = getStoredToken();
  if (!token) return null;
  
  try {
    const query = `
      query {
        viewer {
          contributionsCollection {
            contributionCalendar {
              totalContributions
              weeks {
                contributionDays {
                  contributionCount
                  date
                }
              }
            }
          }
        }
      }
    `;

    const res = await axios.post(
      'https://api.github.com/graphql',
      { query },
      {
        headers: {
          Authorization: `Bearer ${token.trim()}`,
        },
      }
    );

    if (res.data?.data?.viewer?.contributionsCollection?.contributionCalendar) {
      return res.data.data.viewer.contributionsCollection.contributionCalendar;
    }
    if (res.data?.errors) {
      console.error('GraphQL errors:', res.data.errors);
    }
  } catch (err) {
    console.error('Failed to fetch GitHub contributions via GraphQL:', err.message || err);
  }
  return null;
};

export const fetchGithubEventsAsContributions = async () => {
  const token = getStoredToken();
  if (!token) return [];
  
  try {
    const user = await fetchGithubUser();
    if (!user || !user.login) return [];
    
    const res = await axios.get(`${GITHUB_API_BASE}/users/${user.login}/events?per_page=100`, {
      headers: getAuthHeaders(),
    });
    
    const counts = {};
    (res.data || []).forEach(evt => {
      if (!evt.created_at) return;
      const dateStr = evt.created_at.split('T')[0];
      let increment = 1;
      if (evt.type === 'PushEvent' && evt.payload?.commits) {
        increment = evt.payload.commits.length;
      }
      counts[dateStr] = (counts[dateStr] || 0) + increment;
    });
    
    return Object.entries(counts).map(([date, count]) => ({ date, count }));
  } catch (err) {
    console.error('Failed to fetch GitHub events contribution fallback:', err);
    return [];
  }
};

