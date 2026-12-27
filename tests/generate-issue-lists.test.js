const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const bugTracker = require('../.github/scripts/generate-bug-tracker.js');
const wishlist = require('../.github/scripts/generate-wishlist.js');

const extractUrls = markdown => {
  if (!markdown) return [];
  return [...markdown.matchAll(/\]\((https:\/\/[^)]+)\)/g)].map(match => match[1]);
};

const withStagingDir = fn => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cp-website-trackers-'));
  try {
    return fn(dir);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
};

const makeIssue = ({
  number,
  title,
  state = 'open',
  labels = [],
  created_at = '2026-12-26T15:45:09Z',
  reactions = {},
  pull_request,
}) => ({
  number,
  title,
  state,
  labels: labels.map(name => ({ name })),
  created_at,
  html_url: `https://github.com/CommandPost/CommandPost/issues/${number}`,
  reactions: {
    '+1': 0,
    '-1': 0,
    laugh: 0,
    hooray: 0,
    confused: 0,
    heart: 0,
    rocket: 0,
    eyes: 0,
    ...reactions,
  },
  ...(pull_request ? { pull_request } : {}),
});

test('staging: open labelled bug, open feature/enhancement, and closed issues route accurately', () => {
  const fixture = [
    // (a) 1 labelled open bug
    makeIssue({
      number: 3674,
      title: 'Loupedeck CT displays remain black after macOS wakes from sleep',
      state: 'open',
      labels: ['bug', 'in progress'],
      created_at: '2026-12-26T15:45:09Z',
      reactions: { '+1': 3 },
    }),
    // (b) open feature request + open enhancement
    makeIssue({
      number: 4001,
      title: 'Add batch marker colour preset export',
      state: 'open',
      labels: ['feature request'],
      created_at: '2026-12-25T10:00:00Z',
      reactions: { '+1': 2, rocket: 1 },
    }),
    makeIssue({
      number: 4002,
      title: 'Enhance keyboard shortcut search ranking',
      state: 'open',
      labels: ['enhancement'],
      created_at: '2026-12-27T08:00:00Z',
      reactions: { heart: 1 },
    }),
    // (c) closed issues (both bug and feature request) must be excluded from both lists
    makeIssue({
      number: 3668,
      title: 'Add deep support for Adobe InDesign',
      state: 'closed',
      labels: ['feature request'],
      created_at: '2026-12-23T11:39:43Z',
      reactions: { '+1': 10 },
    }),
    makeIssue({
      number: 3669,
      title: 'Issues with Keyboard Shortcuts',
      state: 'CLOSED',
      labels: ['bug'],
      created_at: '2026-12-23T22:43:15Z',
      reactions: { '+1': 5 },
    }),
    // Unlabelled open issue and open PR must also be excluded
    makeIssue({
      number: 4003,
      title: 'Untriaged issue with no labels',
      state: 'open',
      labels: [],
      created_at: '2026-12-27T09:00:00Z',
    }),
    makeIssue({
      number: 4004,
      title: 'Open pull request with bug label',
      state: 'open',
      labels: ['bug'],
      created_at: '2026-12-27T09:30:00Z',
      pull_request: { url: 'https://api.github.com/repos/CommandPost/CommandPost/pulls/4004' },
    }),
  ];

  withStagingDir(dir => {
    bugTracker.generateBugTrackerFiles(fixture, dir);
    wishlist.generateWishlistFiles(fixture, dir);

    const bugRecent = fs.readFileSync(path.join(dir, 'bugtracker-recent.md'), 'utf8');
    const bugReactions = fs.readFileSync(path.join(dir, 'bugtracker-reactions.md'), 'utf8');
    const wishRecent = fs.readFileSync(path.join(dir, 'wishlist-recent.md'), 'utf8');
    const wishReactions = fs.readFileSync(path.join(dir, 'wishlist-reactions.md'), 'utf8');

    // (a) Open labelled bug appears in both bugtracker includes, not wishlist
    assert.equal(
      bugRecent,
      '- [Loupedeck CT displays remain black after macOS wakes from sleep (December 26, 2026)](https://github.com/CommandPost/CommandPost/issues/3674)\n'
    );
    assert.equal(bugReactions, bugRecent);
    assert.doesNotMatch(wishRecent, /3674/);
    assert.doesNotMatch(wishReactions, /3674/);

    // (b) Open feature request & enhancement appear in wishlist recent & reactions, not bugtracker
    assert.deepEqual(extractUrls(wishRecent), [
      'https://github.com/CommandPost/CommandPost/issues/4002',
      'https://github.com/CommandPost/CommandPost/issues/4001',
    ]);
    assert.deepEqual(extractUrls(wishReactions), [
      'https://github.com/CommandPost/CommandPost/issues/4001',
      'https://github.com/CommandPost/CommandPost/issues/4002',
    ]);
    assert.deepEqual(extractUrls(wishRecent).sort(), extractUrls(wishReactions).sort());
    assert.doesNotMatch(bugRecent, /4001|4002/);
    assert.doesNotMatch(bugReactions, /4001|4002/);

    // (c) Closed issues, unlabelled issues, and PRs are excluded from all four includes
    for (const content of [bugRecent, bugReactions, wishRecent, wishReactions]) {
      assert.doesNotMatch(content, /3668|3669|4003|4004/);
    }
  });
});

test('staging: empty open list produces identical empty recent and reactions includes', () => {
  const onlyClosed = [
    makeIssue({
      number: 3674,
      title: 'Loupedeck CT displays remain black after macOS wakes from sleep',
      state: 'closed',
      labels: ['bug'],
    }),
    makeIssue({
      number: 3668,
      title: 'Add deep support for Adobe InDesign',
      state: 'closed',
      labels: ['feature request'],
    }),
  ];

  for (const input of [[], onlyClosed]) {
    withStagingDir(dir => {
      bugTracker.generateBugTrackerFiles(input, dir);
      wishlist.generateWishlistFiles(input, dir);

      const bugRecent = fs.readFileSync(path.join(dir, 'bugtracker-recent.md'), 'utf8');
      const bugReactions = fs.readFileSync(path.join(dir, 'bugtracker-reactions.md'), 'utf8');
      const wishRecent = fs.readFileSync(path.join(dir, 'wishlist-recent.md'), 'utf8');
      const wishReactions = fs.readFileSync(path.join(dir, 'wishlist-reactions.md'), 'utf8');

      assert.equal(bugRecent, '');
      assert.equal(bugReactions, '');
      assert.equal(bugRecent, bugReactions);
      assert.equal(wishRecent, '');
      assert.equal(wishReactions, '');
      assert.equal(wishRecent, wishReactions);
    });
  }
});

test('unit: recent and reactions sorting agree on membership without mutating inputs', () => {
  const issues = [
    makeIssue({
      number: 101,
      title: 'Older popular bug',
      labels: ['bug'],
      created_at: '2026-12-01T12:00:00Z',
      reactions: { '+1': 7, eyes: 2 },
    }),
    makeIssue({
      number: 102,
      title: 'Newest quiet bug',
      labels: ['in progress'],
      created_at: '2026-12-27T06:31:23Z',
      reactions: {},
    }),
    makeIssue({
      number: 103,
      title: 'Middle bug tied on reactions',
      labels: ['bug'],
      created_at: '2026-12-20T00:00:00Z',
      reactions: {},
    }),
  ];
  const originalOrder = issues.map(issue => issue.number);

  withStagingDir(dir => {
    const result = bugTracker.generateBugTrackerFiles(issues, dir);

    assert.deepEqual(
      issues.map(issue => issue.number),
      originalOrder,
      'input array must not be mutated in place'
    );
    assert.deepEqual(extractUrls(result.recentContent), [
      'https://github.com/CommandPost/CommandPost/issues/102',
      'https://github.com/CommandPost/CommandPost/issues/103',
      'https://github.com/CommandPost/CommandPost/issues/101',
    ]);
    assert.deepEqual(extractUrls(result.reactionsContent), [
      'https://github.com/CommandPost/CommandPost/issues/101',
      'https://github.com/CommandPost/CommandPost/issues/102',
      'https://github.com/CommandPost/CommandPost/issues/103',
    ]);
    assert.deepEqual(
      extractUrls(result.recentContent).sort(),
      extractUrls(result.reactionsContent).sort()
    );
  });
});

test('unit: dates format deterministically in UTC and missing reactions default to zero', () => {
  const lateUtcIssue = {
    number: 3669,
    title: 'Late UTC day timestamp stays on UTC calendar day',
    state: 'open',
    labels: [{ name: 'tech support' }],
    created_at: '2026-12-23T22:43:15Z',
    html_url: 'https://github.com/CommandPost/CommandPost/issues/3669',
  };

  assert.equal(bugTracker.sumReactions(lateUtcIssue), 0);
  assert.equal(wishlist.sumReactions(lateUtcIssue), 0);
  assert.equal(
    bugTracker.formatMarkdown([lateUtcIssue], bugTracker.compareByRecent),
    '- [Late UTC day timestamp stays on UTC calendar day (December 23, 2026)](https://github.com/CommandPost/CommandPost/issues/3669)\n'
  );
});

test('unit: gh CLI JSON shape (createdAt, url, reactionGroups) is supported cleanly', () => {
  const ghIssues = [
    {
      number: 3674,
      title: 'Loupedeck CT sleep display issue',
      state: 'OPEN',
      labels: [{ name: 'bug' }, { name: 'in progress' }],
      createdAt: '2026-12-26T15:45:09Z',
      url: 'https://github.com/CommandPost/CommandPost/issues/3674',
      reactionGroups: [{ content: 'THUMBS_UP', users: { totalCount: 4 } }],
    },
    {
      number: 5001,
      title: 'Open wishlist feature',
      state: 'OPEN',
      labels: [{ name: 'feature request' }],
      createdAt: '2026-12-27T01:00:00Z',
      url: 'https://github.com/CommandPost/CommandPost/issues/5001',
      reactionGroups: [],
    },
  ];

  assert.equal(bugTracker.sumReactions(ghIssues[0]), 4);
  assert.equal(wishlist.sumReactions(ghIssues[1]), 0);

  withStagingDir(dir => {
    const bugResult = bugTracker.generateBugTrackerFiles(ghIssues, dir);
    const wishResult = wishlist.generateWishlistFiles(ghIssues, dir);

    assert.equal(
      bugResult.recentContent,
      '- [Loupedeck CT sleep display issue (December 26, 2026)](https://github.com/CommandPost/CommandPost/issues/3674)\n'
    );
    assert.equal(bugResult.reactionsContent, bugResult.recentContent);
    assert.equal(
      wishResult.recentContent,
      '- [Open wishlist feature (December 27, 2026)](https://github.com/CommandPost/CommandPost/issues/5001)\n'
    );
    assert.equal(wishResult.reactionsContent, wishResult.recentContent);
  });
});

test('staging: main() uses injectable fetchIssues without network access', async () => {
  const mockIssues = [
    makeIssue({
      number: 6001,
      title: 'Mock open bug',
      labels: ['bug'],
      created_at: '2026-12-26T12:00:00Z',
    }),
    makeIssue({
      number: 6002,
      title: 'Mock open feature',
      labels: ['feature request'],
      created_at: '2026-12-26T13:00:00Z',
    }),
  ];

  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cp-website-main-'));
  try {
    await bugTracker.main({ outputDir: dir, fetchIssues: async () => mockIssues });
    await wishlist.main({ outputDir: dir, fetchIssues: async () => mockIssues });

    assert.deepEqual(
      extractUrls(fs.readFileSync(path.join(dir, 'bugtracker-recent.md'), 'utf8')),
      ['https://github.com/CommandPost/CommandPost/issues/6001']
    );
    assert.deepEqual(
      extractUrls(fs.readFileSync(path.join(dir, 'bugtracker-reactions.md'), 'utf8')),
      ['https://github.com/CommandPost/CommandPost/issues/6001']
    );
    assert.deepEqual(
      extractUrls(fs.readFileSync(path.join(dir, 'wishlist-recent.md'), 'utf8')),
      ['https://github.com/CommandPost/CommandPost/issues/6002']
    );
    assert.deepEqual(
      extractUrls(fs.readFileSync(path.join(dir, 'wishlist-reactions.md'), 'utf8')),
      ['https://github.com/CommandPost/CommandPost/issues/6002']
    );
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('unit: formatMarkdown enforces the top-30 limit', () => {
  const manyIssues = Array.from({ length: 35 }, (_, idx) =>
    makeIssue({
      number: 7000 + idx,
      title: `Issue ${idx + 1}`,
      labels: ['bug'],
      created_at: new Date(Date.UTC(2026, 11, 1, 0, idx, 0)).toISOString(),
      reactions: { '+1': idx },
    })
  );

  const recentUrls = extractUrls(bugTracker.formatMarkdown(manyIssues, bugTracker.compareByRecent));
  const reactionUrls = extractUrls(bugTracker.formatMarkdown(manyIssues, bugTracker.compareByReactions));

  assert.equal(recentUrls.length, 30);
  assert.equal(reactionUrls.length, 30);
  assert.equal(recentUrls[0], 'https://github.com/CommandPost/CommandPost/issues/7034');
  assert.equal(reactionUrls[0], 'https://github.com/CommandPost/CommandPost/issues/7034');
});

test('docs: v3 bugtracker and wishlist pages wire includes, links, and redirects cleanly', () => {
  const repoRoot = path.resolve(__dirname, '..');
  const bugPage = fs.readFileSync(path.join(repoRoot, 'docs/commandpost-v3/bugtracker.md'), 'utf8');
  const wishPage = fs.readFileSync(path.join(repoRoot, 'docs/commandpost-v3/wishlist.md'), 'utf8');
  const redirectsScript = fs.readFileSync(path.join(repoRoot, '.github/scripts/generate-redirects.py'), 'utf8');

  assert.match(bugPage, /\{\{\s*include\s+"bugtracker-reactions"\s*\}\}/);
  assert.match(bugPage, /\{\{\s*include\s+"bugtracker-recent"\s*\}\}/);
  assert.match(bugPage, /https:\/\/github\.com\/CommandPost\/CommandPost\/issues/);

  assert.match(wishPage, /\{\{\s*include\s+"wishlist-reactions"\s*\}\}/);
  assert.match(wishPage, /\{\{\s*include\s+"wishlist-recent"\s*\}\}/);
  assert.match(wishPage, /https:\/\/github\.com\/CommandPost\/CommandPost\/issues/);

  assert.match(redirectsScript, /"bugtracker\.md"/);
  assert.match(redirectsScript, /"wishlist\.md"/);
});

