import test from 'node:test';
import assert from 'node:assert/strict';
import { products, shops, priceText, buyLink, findProduct } from '../dist/catalog.mjs';
import { productPage, buyButtons, header, footer } from '../dist/views.mjs';

test('routine order: Bước 1 tẩy trang trước Bước 2 làm sạch', () => {
  const steps = [...products].sort((a, b) => a.step - b.step).map(p => p.slug);
  assert.deepEqual(steps, ['nuoc-tay-trang', 'purifying-blemish-care-cleanser']);
  assert.ok(header().indexOf('nuoc-tay-trang') < header().indexOf('purifying-blemish-care-cleanser'));
});
test('mỗi sản phẩm có 100 ml và 200 ml, INCI, công dụng, cách dùng, cảnh báo', () => {
  for (const p of products) {
    assert.deepEqual(p.variants.map(v => v.size), ['100 ml', '200 ml']);
    for (const key of ['inci', 'benefits', 'usage', 'warnings']) assert.ok(p[key]?.length, `${p.slug}.${key}`);
  }
});
test('chưa có giá thì hiện "Giá đang cập nhật", có giá thì hiện VND', () => {
  assert.equal(priceText({ price: null }), 'Giá đang cập nhật');
  assert.match(priceText({ price: 189000 }), /189\.000/);
});
test('nút mua: link riêng của dung tích > link shop > chờ mở bán', () => {
  const p = findProduct('purifying-blemish-care-cleanser');
  const v = { size: '200 ml', price: 1, links: { shopee: 'https://shopee.vn/x', tiktok: '' } };
  assert.equal(buyLink('shopee', v, p), 'https://shopee.vn/x');
  assert.equal(buyLink('tiktok', v, p), shops.tiktok.url);
  const html = buyButtons(p, v);
  assert.match(html, /href="https:\/\/shopee\.vn\/x"/);
  if (!shops.tiktok.url) assert.match(html, /TikTok Shop · Sắp mở bán/);
});
test('không còn tagline cũ, footer có thông tin doanh nghiệp', () => {
  const html = footer() + productPage('nuoc-tay-trang');
  assert.doesNotMatch(html, /Science of Balance/i);
  assert.match(html, /CÔNG TY TNHH MICA BEAUTY/);
  assert.match(html, /0318953364/);
});
test('không dùng từ cấm trong trang sản phẩm', () => {
  const html = (productPage('nuoc-tay-trang') + productPage('purifying-blemish-care-cleanser')).toLowerCase();
  for (const word of ['trị mụn', 'sạch mụn', 'trị thâm', 'dược mỹ phẩm', 'bác sĩ khuyên dùng', 'lâm sàng']) assert.ok(!html.includes(word), word);
});
