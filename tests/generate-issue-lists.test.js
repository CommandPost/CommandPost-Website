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

test('staging: open labelled bug, open feature/enhancement (mixed case & padded), closed issues, and PRs route accurately', () => {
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
    // (b) open mixed-case feature request alongside bug label (must route strictly to wishlist)
    makeIssue({
      number: 4001,
      title: 'Add batch marker colour preset export',
      state: 'open',
      labels: ['bug', 'Feature Request'],
      created_at: '2026-12-25T10:00:00Z',
      reactions: { '+1': 2, rocket: 1 },
    }),
    // (b) open padded mixed-case enhancement label (must route strictly to wishlist)
    makeIssue({
      number: 4002,
      title: 'Enhance keyboard shortcut search ranking',
      state: 'open',
      labels: ['  EnHaNcEmEnT  '],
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
    // Unlabelled open issue and open PRs (both bug-labelled and feature-labelled) must be excluded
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
    makeIssue({
      number: 4005,
      title: 'Open pull request with feature request label',
      state: 'open',
      labels: ['feature request'],
      created_at: '2026-12-27T09:45:00Z',
      pull_request: { url: 'https://api.github.com/repos/CommandPost/CommandPost/pulls/4005' },
    }),
  ];

  withStagingDir(dir => {
    bugTracker.generateBugTrackerFiles(fixture, dir);
    wishlist.generateWishlistFiles(fixture, dir);

    const bugRecent = fs.readFileSync(path.join(dir, 'bugtracker-recent.md'), 'utf8');
    const bugReactions = fs.readFileSync(path.join(dir, 'bugtracker-reactions.md'), 'utf8');
    const wishRecent = fs.readFileSync(path.join(dir, 'wishlist-recent.md'), 'utf8');
    const wishReactions = fs.readFileSync(path.join(dir, 'wishlist-reactions.md'), 'utf8');

    // Exact membership in all four generated files
    assert.equal(
      bugRecent,
      '- [Loupedeck CT displays remain black after macOS wakes from sleep (December 26, 2026)](https://github.com/CommandPost/CommandPost/issues/3674)\n'
    );
    assert.equal(bugReactions, bugRecent);
    assert.deepEqual(extractUrls(bugRecent), [
      'https://github.com/CommandPost/CommandPost/issues/3674',
    ]);
    assert.deepEqual(extractUrls(bugReactions), [
      'https://github.com/CommandPost/CommandPost/issues/3674',
    ]);

    assert.deepEqual(extractUrls(wishRecent), [
      'https://github.com/CommandPost/CommandPost/issues/4002',
      'https://github.com/CommandPost/CommandPost/issues/4001',
    ]);
    assert.deepEqual(extractUrls(wishReactions), [
      'https://github.com/CommandPost/CommandPost/issues/4001',
      'https://github.com/CommandPost/CommandPost/issues/4002',
    ]);
    assert.deepEqual(extractUrls(wishRecent).sort(), extractUrls(wishReactions).sort());

    for (const content of [bugRecent, bugReactions, wishRecent, wishReactions]) {
      assert.doesNotMatch(content, /3668|3669|4003|4004|4005/);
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

test('unit & staging: frozen scrambled arrays sort without mutation, enforce reaction order, and tie-break by recency', () => {
  // Older tied issue FIRST, newer tied issue SECOND, oldest most-popular issue LAST.
  const scrambledBugs = Object.freeze([
    makeIssue({
      number: 103,
      title: 'Older tied bug',
      labels: ['bug'],
      created_at: '2026-12-20T00:00:00Z',
      reactions: {},
    }),
    makeIssue({
      number: 102,
      title: 'Newer tied bug',
      labels: ['in progress'],
      created_at: '2026-12-27T06:31:23Z',
      reactions: {},
    }),
    makeIssue({
      number: 101,
      title: 'Oldest popular bug',
      labels: ['bug'],
      created_at: '2026-12-01T12:00:00Z',
      reactions: { '+1': 7, eyes: 2 },
    }),
  ]);

  const scrambledFeatures = Object.freeze([
    makeIssue({
      number: 203,
      title: 'Older tied feature',
      labels: ['feature request'],
      created_at: '2026-12-18T00:00:00Z',
      reactions: {},
    }),
    makeIssue({
      number: 202,
      title: 'Newer tied feature',
      labels: ['enhancement'],
      created_at: '2026-12-27T05:00:00Z',
      reactions: {},
    }),
    makeIssue({
      number: 201,
      title: 'Oldest popular feature',
      labels: ['feature request'],
      created_at: '2026-12-02T12:00:00Z',
      reactions: { '+1': 4, rocket: 3 },
    }),
  ]);

  const expectedBugRecent = [
    'https://github.com/CommandPost/CommandPost/issues/102',
    'https://github.com/CommandPost/CommandPost/issues/103',
    'https://github.com/CommandPost/CommandPost/issues/101',
  ];
  const expectedBugReactions = [
    'https://github.com/CommandPost/CommandPost/issues/101',
    'https://github.com/CommandPost/CommandPost/issues/102',
    'https://github.com/CommandPost/CommandPost/issues/103',
  ];
  const expectedWishRecent = [
    'https://github.com/CommandPost/CommandPost/issues/202',
    'https://github.com/CommandPost/CommandPost/issues/203',
    'https://github.com/CommandPost/CommandPost/issues/201',
  ];
  const expectedWishReactions = [
    'https://github.com/CommandPost/CommandPost/issues/201',
    'https://github.com/CommandPost/CommandPost/issues/202',
    'https://github.com/CommandPost/CommandPost/issues/203',
  ];

  // Direct formatter calls on frozen arrays catch any in-place sort mutation.
  assert.deepEqual(
    extractUrls(bugTracker.formatMarkdown(scrambledBugs, bugTracker.compareByRecent)),
    expectedBugRecent
  );
  assert.deepEqual(
    extractUrls(bugTracker.formatMarkdown(scrambledBugs, bugTracker.compareByReactions)),
    expectedBugReactions
  );
  assert.deepEqual(
    extractUrls(wishlist.formatMarkdown(scrambledFeatures, wishlist.compareByRecent)),
    expectedWishRecent
  );
  assert.deepEqual(
    extractUrls(wishlist.formatMarkdown(scrambledFeatures, wishlist.compareByReactions)),
    expectedWishReactions
  );

  // Verify generated files on disk match returned output for both generators.
  withStagingDir(dir => {
    const bugResult = bugTracker.generateBugTrackerFiles(scrambledBugs, dir);
    const wishResult = wishlist.generateWishlistFiles(scrambledFeatures, dir);

    const bugRecentFile = fs.readFileSync(path.join(dir, 'bugtracker-recent.md'), 'utf8');
    const bugReactionsFile = fs.readFileSync(path.join(dir, 'bugtracker-reactions.md'), 'utf8');
    const wishRecentFile = fs.readFileSync(path.join(dir, 'wishlist-recent.md'), 'utf8');
    const wishReactionsFile = fs.readFileSync(path.join(dir, 'wishlist-reactions.md'), 'utf8');

    assert.equal(bugRecentFile, bugResult.recentContent);
    assert.equal(bugReactionsFile, bugResult.reactionsContent);
    assert.equal(wishRecentFile, wishResult.recentContent);
    assert.equal(wishReactionsFile, wishResult.reactionsContent);

    assert.deepEqual(extractUrls(bugRecentFile), expectedBugRecent);
    assert.deepEqual(extractUrls(bugReactionsFile), expectedBugReactions);
    assert.deepEqual(extractUrls(wishRecentFile), expectedWishRecent);
    assert.deepEqual(extractUrls(wishReactionsFile), expectedWishReactions);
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

test('staging: main() rejects non-array responses without clobbering seeded files, while empty [] clears them', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cp-website-malformed-'));
  const seeded = {
    'bugtracker-recent.md': '- [Seeded bug recent (December 26, 2026)](https://github.com/CommandPost/CommandPost/issues/9001)\n',
    'bugtracker-reactions.md': '- [Seeded bug reactions (December 26, 2026)](https://github.com/CommandPost/CommandPost/issues/9001)\n',
    'wishlist-recent.md': '- [Seeded wish recent (December 26, 2026)](https://github.com/CommandPost/CommandPost/issues/9002)\n',
    'wishlist-reactions.md': '- [Seeded wish reactions (December 26, 2026)](https://github.com/CommandPost/CommandPost/issues/9002)\n',
  };

  try {
    for (const [name, content] of Object.entries(seeded)) {
      fs.writeFileSync(path.join(dir, name), content);
    }

    for (const malformed of [{ message: 'API rate limit exceeded' }, null, 'not-an-array']) {
      await assert.rejects(
        () => bugTracker.main({ outputDir: dir, fetchIssues: async () => malformed }),
        { name: 'TypeError', message: /Expected GitHub issues response to be an array/ }
      );
      await assert.rejects(
        () => wishlist.main({ outputDir: dir, fetchIssues: async () => malformed }),
        { name: 'TypeError', message: /Expected GitHub issues response to be an array/ }
      );

      for (const [name, content] of Object.entries(seeded)) {
        assert.equal(fs.readFileSync(path.join(dir, name), 'utf8'), content);
      }
    }

    // A genuine empty array clears all four includes cleanly.
    await bugTracker.main({ outputDir: dir, fetchIssues: async () => [] });
    await wishlist.main({ outputDir: dir, fetchIssues: async () => [] });

    for (const name of Object.keys(seeded)) {
      assert.equal(fs.readFileSync(path.join(dir, name), 'utf8'), '');
    }
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('unit: formatMarkdown enforces the top-30 limit with opposite recency and reaction rankings', () => {
  const manyIssues = Object.freeze(
    Array.from({ length: 35 }, (_, idx) =>
      makeIssue({
        number: 7000 + idx,
        title: `Issue ${idx + 1}`,
        labels: ['bug'],
        created_at: new Date(Date.UTC(2026, 11, 1, 0, idx, 0)).toISOString(),
        reactions: { '+1': 34 - idx },
      })
    )
  );

  const recentUrls = extractUrls(bugTracker.formatMarkdown(manyIssues, bugTracker.compareByRecent));
  const reactionUrls = extractUrls(bugTracker.formatMarkdown(manyIssues, bugTracker.compareByReactions));

  assert.equal(recentUrls.length, 30);
  assert.equal(reactionUrls.length, 30);
  assert.equal(recentUrls[0], 'https://github.com/CommandPost/CommandPost/issues/7034');
  assert.equal(reactionUrls[0], 'https://github.com/CommandPost/CommandPost/issues/7000');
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
