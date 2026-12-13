const test = require('node:test');
const assert = require('node:assert/strict');
const { pickRelease, tagToSemver } = require('./index');

const stable = { tag_name: 'v0.0.10' };
const rc = { tag_name: 'v0.0.11-rc.1', prerelease: true };

test('partial refs skip release candidates and GitHub prereleases', () => {
  const releases = [
    { tag_name: 'v0.0.14', draft: true },
    { tag_name: 'v0.0.13', prerelease: true },
    { tag_name: 'v0.0.12-rc.1' },
    rc, stable, { tag_name: 'v0.0.9' },
  ];
  for (const ref of ['v0', 'v0.0']) assert.equal(pickRelease(releases, ref), stable);
  assert.equal(pickRelease([rc], 'v0.0.11'), null);
});

test('an explicit RC ref selects the RC with its own tool-cache version', () => {
  assert.equal(pickRelease([stable, rc], rc.tag_name), rc);
  assert.equal(tagToSemver(rc.tag_name), '0.0.11-rc.1');
  assert.equal(tagToSemver('v0.0.11'), '0.0.11');
});
