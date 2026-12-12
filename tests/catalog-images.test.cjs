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

test('rolls fill the frame and product crops remove excess margins without upscaling', async () => {
  const card = num => catalogCategories.find(category => category.num === num);
  assert.equal(card('07').fillCover, true);
  for (const [num, source] of [
    ['08', 'ya-lab-set'],
    ['10', 'bd-saw-alu'],
    ['13', 'bd-machine-rotary'],
  ]) {
    const { cover } = card(num);
    assert.equal(cover, `/images/catalog/${source}-cover.webp`);
    const crop = await sharp('public' + cover).metadata();
    const original = await sharp(`public/images/catalog/${source}.jpg`).metadata();
    assert.ok(crop.width <= original.width && crop.height <= original.height, cover);
    const frameScale = ({ width, height }) => Math.min(300 / width, 200 / height);
    assert.ok(frameScale(crop) > frameScale(original) * 1.08, cover);
  }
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
