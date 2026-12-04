const assert = require('node:assert/strict');
const test = require('node:test');
const { loadTypeScript } = require('./load-typescript.cjs');
const { catalogCategories } = loadTypeScript('src/lib/catalogCategories.ts');
const { searchCatalog } = loadTypeScript('src/lib/catalogSearch.ts');
const slugs = (query) => Array.from(searchCatalog(catalogCategories, query), (item) => item.slug);

test('empty input leaves the full catalog visible in its original order', () => {
  assert.deepEqual(slugs('  '), Array.from(catalogCategories, (item) => item.slug));
});

test('a buyer can find a category by an existing technical acronym', () => {
  assert.deepEqual(slugs('  lDCo  '), ['cutoff-large']);
});

test('words can match separate catalogue fields and mixed-case Cyrillic', () => {
  assert.deepEqual(slugs('  1400 ШЛИФОВАЛЬНЫЕ  '), ['grinding-wheels']);
});

test('a range matches copied punctuation and a nonexistent item has no results', () => {
  assert.ok(slugs('125-400').includes('discs-125-400'));
  assert.deepEqual(slugs('XYZ-NONEXISTENT-5'), []);
});
