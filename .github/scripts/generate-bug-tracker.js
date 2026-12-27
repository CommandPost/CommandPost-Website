const fs = require('fs');
const path = require('path');

const ISSUES_API_URL = 'https://api.github.com/repos/commandpost/commandpost/issues';
const FEATURE_LABELS = new Set(['feature request', 'enhancement']);

const getLabelNames = issue =>
  (Array.isArray(issue && issue.labels) ? issue.labels : [])
    .map(label => (typeof label === 'string' ? label : label && label.name))
    .filter(Boolean)
    .map(name => name.trim().toLowerCase());

const isOpenIssue = issue =>
  Boolean(issue) &&
  String(issue.state || '').toLowerCase() === 'open' &&
  !issue.pull_request;

const isFeatureIssue = issue =>
  getLabelNames(issue).some(name => FEATURE_LABELS.has(name));

const filterIssues = issues =>
  (Array.isArray(issues) ? issues : []).filter(
    issue => isOpenIssue(issue) && getLabelNames(issue).length > 0 && !isFeatureIssue(issue)
  );

const getCreatedAt = issue => issue.created_at || issue.createdAt;
const getHtmlUrl = issue => issue.html_url || issue.url;

const sumReactions = issue => {
  if (!issue) return 0;
  if (issue.reactions && typeof issue.reactions === 'object') {
    let total = 0;
    total += issue.reactions['+1'] || 0;
    total += issue.reactions['-1'] || 0;
    total += issue.reactions['laugh'] || 0;
    total += issue.reactions['hooray'] || 0;
    total += issue.reactions['confused'] || 0;
    total += issue.reactions['heart'] || 0;
    total += issue.reactions['rocket'] || 0;
    total += issue.reactions['eyes'] || 0;
    return total;
  }
  if (Array.isArray(issue.reactionGroups)) {
    return issue.reactionGroups.reduce(
      (total, group) => total + ((group && group.users && group.users.totalCount) || 0),
      0
    );
  }
  return 0;
};

const compareByRecent = (a, b) => new Date(getCreatedAt(b)) - new Date(getCreatedAt(a));
const compareByReactions = (a, b) => (sumReactions(b) - sumReactions(a)) || compareByRecent(a, b);

const formatMarkdown = (issues, sortFunc, limit = 30) => {
  const selected = [...issues].sort(sortFunc).slice(0, limit);
  let content = '';

  for (const issue of selected) {
    const date = new Date(getCreatedAt(issue)).toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    });
    content += `- [${issue.title} (${date})](${getHtmlUrl(issue)})\n`;
  }

  return content;
};

const generateMarkdown = (issues, outputPath, sortFunc) => {
  const content = formatMarkdown(issues, sortFunc);
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, content);
  return content;
};

const generateBugTrackerFiles = (issues, outputDir = path.join('docs', '_includes')) => {
  const filteredIssues = filterIssues(issues);
  const recentPath = path.join(outputDir, 'bugtracker-recent.md');
  const reactionsPath = path.join(outputDir, 'bugtracker-reactions.md');

  const recentContent = generateMarkdown(filteredIssues, recentPath, compareByRecent);
  const reactionsContent = generateMarkdown(filteredIssues, reactionsPath, compareByReactions);

  return {
    filteredIssues,
    recentPath,
    reactionsPath,
    recentContent,
    reactionsContent,
  };
};

const getIssues = async ({ token = process.env.GITHUB_TOKEN } = {}) => {
  const headers = token ? { Authorization: `Bearer ${token}` } : {};

  try {
    const axios = require('axios');
    const response = await axios.get(ISSUES_API_URL, {
      headers,
      params: {
        state: 'open',
        per_page: 100,
      },
    });
    return response.data;
  } catch (err) {
    if (err && err.code === 'MODULE_NOT_FOUND') {
      const response = await fetch(`${ISSUES_API_URL}?state=open&per_page=100`, { headers });
      if (!response.ok) {
        throw new Error(`GitHub API request failed with status ${response.status}`);
      }
      return response.json();
    }
    throw err;
  }
};

const main = async ({ outputDir = path.join('docs', '_includes'), fetchIssues = getIssues } = {}) => {
  const issues = await fetchIssues();
  if (!Array.isArray(issues)) {
    throw new TypeError(
      `Expected GitHub issues response to be an array, received ${issues === null ? 'null' : typeof issues}`
    );
  }
  return generateBugTrackerFiles(issues, outputDir);
};

if (require.main === module) {
  main().catch(err => {
    console.error(err);
    process.exitCode = 1;
  });
}

module.exports = {
  ISSUES_API_URL,
  FEATURE_LABELS,
  getLabelNames,
  isOpenIssue,
  isFeatureIssue,
  filterIssues,
  sumReactions,
  compareByRecent,
  compareByReactions,
  formatMarkdown,
  generateMarkdown,
  generateBugTrackerFiles,
  getIssues,
  main,
};
