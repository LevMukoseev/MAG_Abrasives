const assert = require('node:assert/strict');
const test = require('node:test');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const sharp = require('sharp');
const { loadTypeScript } = require('./load-typescript.cjs');
const { catalogCategories } = loadTypeScript('src/lib/catalogCategories.ts');
const { default: CatalogSection } = loadTypeScript('src/components/CatalogSection.tsx');

test('catalog cards use responsive frames without inset image padding', () => {
  const html = renderToStaticMarkup(React.createElement(CatalogSection));
  const photos = catalogCategories.filter(category => category.cover);
  const images = html.match(/<img [^>]+>/g);
  assert.equal(images.length, photos.length);
  assert.equal(html.match(/aspect-\[3\/2\]/g).length, catalogCategories.length);
  images.forEach((image, index) => {
    assert.doesNotMatch(image, /\bp-\d/);
    assert.match(image, photos[index].fillCover ? /object-cover/ : /object-contain/);
  });
});

test('dedicated card crops keep the full source available in the gallery', async () => {
  for (const { cover, gallery } of catalogCategories) {
    if (!cover) continue;
    const { width, height } = await sharp('public' + cover).metadata();
    assert.ok(width >= 600 && height >= 400, cover);
    const original = cover.replace('-cover.webp', '.jpg');
    assert.ok(gallery.some(image => image.src === original), original);
    await sharp('public' + original).metadata();
  }
});
