// Tương tác dùng chung: menu, chọn dung tích, ảnh sản phẩm, popup voucher.
// Nội dung trang được build sẵn bởi scripts/build-site.mjs từ catalog.mjs + views.mjs.
import { findProduct, priceText, buyLink, voucher, activeVoucherCodes, shops } from './catalog.mjs';
import { buyButtons } from './views.mjs';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

// ---------- Menu
const menuButton = $('.store-menu');
const nav = $('#store-navigation');
function setMenu(open) {
  nav?.classList.toggle('open', open);
  menuButton?.setAttribute('aria-expanded', String(open));
  menuButton?.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
}
menuButton?.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
$$('#store-navigation a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', event => { if (event.key === 'Escape') setMenu(false); });
$$('#store-navigation a').forEach(link => {
  const url = new URL(link.href);
  if (!url.hash && url.pathname === location.pathname && url.pathname !== '/') link.setAttribute('aria-current', 'page');
});
if (location.pathname.startsWith('/san-pham/')) $('.nav-group-trigger')?.setAttribute('aria-current', 'page');

// ---------- Trang sản phẩm
const grid = $('.pdp-grid[data-product]');
if (grid) {
  const product = findProduct(grid.dataset.product);
  $$('[data-variant]').forEach(button => button.addEventListener('click', () => {
    const variant = product.variants[Number(button.dataset.variant)];
    $$('[data-variant]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    $$('[data-variant-price]').forEach(el => { el.textContent = priceText(variant); });
    $$('[data-variant-size]').forEach(el => { el.textContent = variant.size; });
    $('[data-buy-slot]').innerHTML = buyButtons(product, variant);
    const mobile = $('[data-mobile-buy]');
    const url = buyLink('shopee', variant, product) || buyLink('tiktok', variant, product);
    if (mobile && url && mobile.tagName === 'A') mobile.href = url;
  }));

  const photo = $('#pdp-photo');
  const thumbs = $$('[data-gallery-src]');
  const select = index => {
    const button = thumbs[(index + thumbs.length) % thumbs.length];
    photo.src = button.dataset.gallerySrc;
    thumbs.forEach(b => { b.classList.toggle('selected', b === button); b.setAttribute('aria-pressed', String(b === button)); });
    const counter = $('.gallery-counter');
    if (counter) counter.textContent = `${thumbs.indexOf(button) + 1} / ${thumbs.length}`;
  };
  const current = () => thumbs.findIndex(b => b.classList.contains('selected'));
  thumbs.forEach((b, i) => b.addEventListener('click', () => select(i)));
  $('[data-gallery-prev]')?.addEventListener('click', () => select(current() - 1));
  $('[data-gallery-next]')?.addEventListener('click', () => select(current() + 1));
  $('.pdp-main-photo')?.addEventListener('keydown', event => {
    if (!thumbs.length) return;
    if (event.key === 'ArrowLeft') select(current() - 1);
    if (event.key === 'ArrowRight') select(current() + 1);
  });
  if (photo) {
    photo.style.cursor = 'zoom-in';
    photo.addEventListener('click', () => {
      const dialog = $('#photo-dialog');
      $('img', dialog).src = photo.src; $('img', dialog).alt = photo.alt; dialog.showModal();
    });
  }
  $('[data-close-photo]')?.addEventListener('click', () => $('#photo-dialog').close());

  const openTarget = hash => { const t = hash ? document.getElementById(hash.slice(1)) : null; if (t?.matches('.pdp-accordion')) t.open = true; };
  $$('.pdp-section-nav a').forEach(a => a.addEventListener('click', () => openTarget(a.hash)));
  openTarget(location.hash);
}

// ---------- Popup voucher
const SEEN_KEY = 'acnelance.voucher.seenAt';
const SEVEN_DAYS = 7 * 24 * 60 * 60 * 1000;
function storage(action, value) {
  try {
    if (action === 'get') return localStorage.getItem(SEEN_KEY);
    localStorage.setItem(SEEN_KEY, value);
  } catch { return null; }
  return null;
}
function showVoucher(preview) {
  const codes = preview && !activeVoucherCodes().length
    ? voucher.codes.map(c => ({ ...c, code: 'MÃ-SẼ-CẬP-NHẬT', note: c.note || 'Nội dung ưu đãi sẽ cập nhật' }))
    : activeVoucherCodes();
  if (!codes.length) return;
  const dialog = document.createElement('dialog');
  dialog.className = 'voucher-dialog';
  dialog.setAttribute('aria-labelledby', 'voucher-title');
  dialog.innerHTML = `<button class="voucher-close" type="button" aria-label="Đóng ưu đãi">×</button><span class="eyebrow">ACNELANCE · ƯU ĐÃI</span><h2 id="voucher-title">${esc(voucher.title)}</h2><p>${esc(voucher.description)}</p><ul class="voucher-codes">${codes.map(c => {
    const shop = shops[c.platform];
    const url = shop?.url;
    return `<li><span class="voucher-platform">${esc(shop?.label || c.platform)}</span><code>${esc(c.code)}</code>${c.note ? `<small>${esc(c.note)}</small>` : ''}<div class="voucher-actions"><button type="button" class="store-button secondary" data-copy="${esc(c.code)}">Sao chép mã</button>${url ? `<a class="store-button" href="${esc(url)}" target="_blank" rel="noopener">Tới ${esc(shop.label)} <span>↗</span></a>` : ''}</div></li>`;
  }).join('')}</ul>${voucher.expires ? `<p class="voucher-expiry">${esc(voucher.expires)}</p>` : ''}<p class="voucher-fineprint">${voucher.demo ? 'Mã minh họa, chưa áp dụng. Mã chính thức sẽ được cập nhật khi gian hàng mở bán.' : 'Mã áp dụng theo điều kiện của từng gian hàng.'}</p>`;
  document.body.append(dialog);
  const close = () => { dialog.close(); storage('set', String(Date.now())); };
  $('.voucher-close', dialog).addEventListener('click', close);
  dialog.addEventListener('cancel', () => storage('set', String(Date.now())));
  dialog.addEventListener('click', event => { if (event.target === dialog) close(); });
  $$('[data-copy]', dialog).forEach(button => button.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(button.dataset.copy); button.textContent = 'Đã sao chép'; }
    catch { button.textContent = button.dataset.copy; }
  }));
  dialog.showModal();
}
const preview = new URLSearchParams(location.search).get('voucher') === 'preview';
const seenAt = Number(storage('get'));
if (preview) showVoucher(true);
else if (activeVoucherCodes().length && !(seenAt && Date.now() - seenAt < SEVEN_DAYS)) setTimeout(() => showVoucher(false), 2500);
