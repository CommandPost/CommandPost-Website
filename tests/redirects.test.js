const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const redirects = {
  README: '/v3/',
  helper: '/v3/helper/',
  privacy: '/v3/privacy/',
  support: '/v3/support/',
  latenite: 'https://fcp.cafe/latenite/',
};

test('redirect frontmatter ends with a delimiter on its own line and a newline', () => {
  for (const name of Object.keys(redirects)) {
    const file = path.join(__dirname, '..', 'docs', name + '.md');
    const source = fs.readFileSync(file, 'utf8');
    assert.match(source, /^---\r?\n[\s\S]*\r?\n---\r?\n$/, file);
    assert.match(source, /^redirect: \S+$/m, file);
  }
});

const output = process.env.RETYPE_OUTPUT_PATH;
const built = { skip: !output && 'Set RETYPE_OUTPUT_PATH to the output of retype build docs' };
const read = file => fs.readFileSync(path.join(output, file), 'utf8');
const giscus = 'https://giscus.app/client.js';

test('Retype publishes immediate redirects without a Giscus footer', built, () => {
  const base = 'https://commandpost.fcp.cafe/';
  for (const [name, target] of Object.entries(redirects)) {
    const file = name === 'README' ? 'index.html' : name + '/index.html';
    const html = read(file);
    const refresh = html.match(/<meta http-equiv="refresh" content="0;\s*url=([^"]+)"/i);
    assert.ok(refresh, 'Missing refresh in ' + file);
    assert.equal(new URL(refresh[1], new URL(file, base)).href, new URL(target, base).href, file);
    assert.ok(!html.includes(giscus), file);
    assert.ok(!read(name.toLowerCase() + '.md').includes(giscus), name);
  }
  assert.ok(read('faq/index.html').includes('<meta http-equiv="refresh" content="0; url=../v3/faq/">'));
  assert.ok(read('commandpost-v3/introduction/index.html').includes('<meta http-equiv="refresh" content="0; url=../../v3/">'));
});

test('published pages keep frontmatter out of the body and metadata', built, () => {
  // Match page text and descriptions without flagging CSS such as visibility: hidden.
  const leaked = /(?:<p>|<title>|content=")(?:redirect: |visibility: hidden\b|label: [^"<\n]* redirect: )/;
  let legacyCount = 0;
  for (const file of fs.readdirSync(output, { recursive: true })) {
    if (file.endsWith('.html') && fs.statSync(path.join(output, file)).isFile()) {
      assert.ok(!leaked.test(read(file)), 'Leaked frontmatter in ' + file);
    }
    if (file.endsWith('.md') && fs.statSync(path.join(output, file)).isFile()) {
      const markdown = read(file);
      assert.doesNotMatch(markdown, /[^\n]---\n\n<script src="https:\/\/giscus\.app\/client\.js"/, file);
      if (file.startsWith('legacy-redirects' + path.sep)) {
        legacyCount++;
        assert.equal(markdown.trim(), '', 'Unexpected content in redirect ' + file);
      }
    }
  }
  assert.ok(legacyCount > 0, 'Expected generated legacy-redirects output');
});

test('Giscus stays separated from article text and off the demo and security pages', built, () => {
  const article = read('commandpost-v3/introduction.md');
  assert.ok(article.includes('\n\n---\n\n<script src="' + giscus + '"'));
  assert.ok(read('v3/index.html').includes(giscus));
  for (const page of ['try-in-browser', 'security']) {
    assert.ok(!read('v3/' + page + '/index.html').includes(giscus), page);
  }
});
