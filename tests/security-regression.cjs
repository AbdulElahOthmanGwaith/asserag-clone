const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { escapeHtml, safeHttpUrl } = require('../security-utils.js');

const script = fs.readFileSync(path.join(__dirname, '..', 'script.js'), 'utf8');
const index = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

assert.equal(
  escapeHtml('<img src=x onerror=alert(1)>"\'&'),
  '&lt;img src=x onerror=alert(1)&gt;&quot;&#39;&amp;'
);
assert.equal(safeHttpUrl('javascript:alert(1)'), '');
assert.equal(safeHttpUrl('data:text/html,<script>alert(1)</script>'), '');
assert.equal(safeHttpUrl('https://example.com/docs'), 'https://example.com/docs');

assert.match(script, /SecurityUtils\.escapeHtml\(tool\.name\)/);
assert.match(script, /SecurityUtils\.escapeHtml\(description\)/);
assert.match(script, /SecurityUtils\.escapeHtml\(feature\)/);
assert.match(script, /SecurityUtils\.safeHttpUrl\(tool\.github\)/);
assert.match(script, /SecurityUtils\.safeHttpUrl\(tool\.website\)/);

const externalLinks = script.match(/<a\s+href="\$\{SecurityUtils\.escapeHtml\(.*?\}"[^>]*>/g) || [];
assert.equal(externalLinks.length, 2, 'expected both external tool links to be rendered');
for (const link of externalLinks) {
  assert.match(link, /target="_blank"/);
  assert.match(link, /rel="noopener noreferrer"/);
}

for (const link of index.match(/<a\s+href="https:\/\/[^>]+target="_blank"[^>]*>/g) || []) {
  assert.match(link, /rel="noopener noreferrer"/);
}

console.log('asserag-clone security regression tests passed');
