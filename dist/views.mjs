// Giao diện dùng chung, chạy được cả khi build (Node) lẫn trên trình duyệt.
// Nội dung lấy từ catalog.mjs; sửa dữ liệu ở đó, không sửa ở đây.
import { products, combo, company, shops, priceText, buyLink, money, findProduct } from './catalog.mjs';

export const TAGLINE = 'Science to Balance. Balance to Restore.';
const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
const byStep = [...products].sort((a, b) => a.step - b.step);

// ---------------------------------------------------------------- header/footer
export function header() {
  const items = byStep.map(p => `<a href="${p.url}"><small>Bước ${p.step} · ${esc(p.stepLabel)}</small>${esc(p.name)}</a>`).join('');
  return `<header class="store-header site-header"><a class="shop-logo" href="/" aria-label="Acnelance — Trang chủ"><img src="/assets/acnelance-logo.png" alt="ACNELANCE" width="624" height="348"></a><nav id="store-navigation" aria-label="Điều hướng chính"><a href="/#ve-acnelance">Về Acnelance</a><div class="nav-group"><a class="nav-group-trigger" href="/#san-pham" aria-haspopup="true">Sản phẩm <span aria-hidden="true">▾</span></a><div class="nav-panel"><span class="nav-panel-label">Dòng Purifying · Routine 2 bước</span>${items}<a class="nav-panel-all" href="/cua-hang/">Xem tất cả sản phẩm <span aria-hidden="true">→</span></a></div></div><a href="/#van-de-ve-da">Vấn đề về da</a><a class="nav-shop-mobile" href="/cua-hang/">Cửa hàng</a></nav><div class="store-header-actions"><a class="nav-cta" href="/cua-hang/">Mua sắm <span>↗</span></a><button class="store-menu" aria-controls="store-navigation" aria-expanded="false" aria-label="Mở menu">☰</button></div></header>`;
}

export function companyBlock(extraClass = '') {
  const reg = company.registration ? ` ${esc(company.registration)}` : '';
  const moit = company.moitNoticeUrl ? `<a class="moit-badge" href="${esc(company.moitNoticeUrl)}" target="_blank" rel="noopener">Đã thông báo Bộ Công Thương ↗</a>` : '';
  return `<div class="company-block ${extraClass}"><strong>${esc(company.name)}</strong><span>Doanh nghiệp chịu trách nhiệm đưa sản phẩm Acnelance ra thị trường</span><dl><div><dt>Địa chỉ</dt><dd>${esc(company.address)}</dd></div><div><dt>Mã số doanh nghiệp / MST</dt><dd>${esc(company.taxCode)}${reg}</dd></div><div><dt>Người đại diện</dt><dd>${esc(company.representative)}</dd></div><div><dt>Hotline</dt><dd><a href="tel:${esc(company.phone)}">${esc(company.phone.replace(/(\d{4})(\d{3})(\d{3})/, '$1 $2 $3'))}</a></dd></div><div><dt>Email</dt><dd><a href="mailto:${esc(company.email)}">${esc(company.email)}</a></dd></div></dl>${moit}</div>`;
}

export function footer() {
  const shopLinks = ['shopee', 'tiktok'].filter(k => shops[k].url).map(k => `<a href="${esc(shops[k].url)}" target="_blank" rel="noopener">${shops[k].label} ↗</a>`).join('');
  return `<footer class="site-footer"><div class="footer-shell"><div class="footer-top"><div class="footer-identity"><a class="footer-logo" href="/" aria-label="Acnelance — Trang chủ"><img src="/assets/acnelance-logo.png" alt="ACNELANCE" width="624" height="348"></a><span class="footer-origin"><i aria-hidden="true"></i> Chăm sóc da từ Việt Nam</span></div><div class="footer-links"><strong>Khám phá Acnelance</strong><a href="/#ve-acnelance">Về Acnelance</a><a href="/#san-pham">Danh mục sản phẩm</a><a href="/#van-de-ve-da">Các vấn đề về da</a></div><div class="footer-links"><strong>Hỗ trợ khách hàng</strong><a href="/cua-hang/">Cửa hàng</a>${shopLinks}<a href="/#faq">Câu hỏi thường gặp</a><a href="/chinh-sach/#bao-mat">Chính sách bảo mật</a><a href="/chinh-sach/#cookie">Chính sách cookie</a></div><a class="back-top" href="#top"><span>↑</span><small>Về đầu trang</small></a></div>${companyBlock('footer-company')}<div class="footer-bottom"><span>© 2026 Acnelance · Thương hiệu Việt Nam</span><span class="footer-signature">${TAGLINE}</span><a href="/chinh-sach/">Thông tin pháp lý</a></div></div></footer>`;
}

// ---------------------------------------------------------------- building blocks
export function productVisual(p, { size = 'card', priority = false } = {}) {
  if (p.image) return `<img src="${esc(p.image)}" width="441" height="443" alt="Acnelance ${esc(p.name)}"${priority ? ' fetchpriority="high"' : ' loading="lazy"'}>`;
  return `<div class="product-placeholder product-placeholder-${size}" role="img" aria-label="${esc(p.name)} — ảnh sản phẩm đang cập nhật"><img src="/assets/acnelance-symbol.png" alt="" width="272" height="222"><span>${esc(p.titleLines.join(' '))}</span><small>Ảnh sản phẩm đang cập nhật</small></div>`;
}

function priceRange(p) {
  const prices = p.variants.map(v => v.price).filter(n => Number.isFinite(n) && n > 0);
  if (!prices.length) return '<span class="price price-pending">Giá đang cập nhật</span>';
  const min = Math.min(...prices), max = Math.max(...prices);
  return `<span class="price">${min === max ? money(min) : `${money(min)} – ${money(max)}`}</span>`;
}

export function buyButtons(p, variant, { compact = false } = {}) {
  const make = (platform, cls) => {
    const url = buyLink(platform, variant, p);
    const label = shops[platform].label;
    return url
      ? `<a class="store-button ${cls} full buy-${platform}" href="${esc(url)}" target="_blank" rel="noopener" data-buy="${platform}">Mua trên ${label} <span>↗</span></a>`
      : `<span class="store-button ${cls} full buy-${platform} is-pending" aria-disabled="true" data-buy="${platform}">${label} · Sắp mở bán <span>·</span></span>`;
  };
  return `<div class="buy-buttons${compact ? ' compact' : ''}">${make('shopee', '')}${make('tiktok', 'secondary')}</div>`;
}

function productCard(p, headingTag = 'h3') {
  return `<article class="store-product-card routine-card"><a class="store-product-photo" href="${p.url}" aria-label="Xem ${esc(p.name)}"><span class="product-badge">BƯỚC ${p.step} · ${esc(p.stepLabel.toUpperCase())}</span>${productVisual(p)}<span class="photo-explore">Xem chi tiết <span>↗</span></span></a><div class="product-card-body"><span class="eyebrow">${esc(p.line.toUpperCase())} · ${p.variants.map(v => v.size).join(' / ').toUpperCase()}</span><${headingTag}><a href="${p.url}">${esc(p.titleLines[0])}<br>${esc(p.titleLines[1])}</a></${headingTag}><p>${esc(p.subtitle)}</p><div class="price-row">${priceRange(p)}</div>${buyButtons(p, p.variants[p.variants.length - 1], { compact: true })}</div></article>`;
}

export function routineCards(headingTag = 'h3') {
  return `<div class="routine-grid">${byStep.map((p, i) => (i ? '<div class="routine-arrow" aria-hidden="true">→</div>' : '') + productCard(p, headingTag)).join('')}</div>`;
}

export function comboBlock(currentSlug = '') {
  const steps = byStep.map(p => `<li${p.slug === currentSlug ? ' class="current" aria-current="true"' : ''}><a href="${p.url}"><span>Bước ${p.step}</span><strong>${esc(p.stepLabel)}</strong><small>${esc(p.name)}</small></a></li>`).join('<li class="combo-plus" aria-hidden="true">→</li>');
  const price = Number.isFinite(combo.price) && combo.price > 0 ? `<span class="price">${money(combo.price)}</span>` : '<span class="price price-pending">Giá combo đang cập nhật</span>';
  const buttons = ['shopee', 'tiktok'].map((k, i) => {
    const url = combo.links[k] || shops[k].url;
    return url ? `<a class="store-button ${i ? 'secondary' : ''}" href="${esc(url)}" target="_blank" rel="noopener">Mua combo trên ${shops[k].label} <span>↗</span></a>` : '';
  }).join('');
  return `<section class="combo-block" aria-labelledby="combo-title-${currentSlug || 'all'}"><div class="combo-copy"><span class="eyebrow">GỢI Ý MUA KÈM · ROUTINE 2 BƯỚC</span><h2 id="combo-title-${currentSlug || 'all'}">Tẩy trang trước<br><span>Làm sạch sau</span></h2><p>${esc(combo.note)}. Buổi sáng chỉ cần Bước 2.</p></div><ol class="combo-steps">${steps}</ol><div class="combo-buy"><strong>${esc(combo.name)}</strong>${price}${buttons || '<small>Combo sẽ có trên Shopee Mall và TikTok Shop</small>'}</div></section>`;
}

const breadcrumbs = current => `<nav class="breadcrumbs" aria-label="Đường dẫn"><a href="/">Trang chủ</a><span>/</span>${current === 'Cửa hàng' ? '' : '<a href="/cua-hang/">Cửa hàng</a><span>/</span>'}<span aria-current="page">${esc(current)}</span></nav>`;

// ---------------------------------------------------------------- pages
export function catalogPage() {
  return `<div class="store-wrap">${breadcrumbs('Cửa hàng')}<section class="shop-intro"><div><span class="eyebrow">THE ACNELANCE STORE</span><h1>Dòng Purifying<br><span>Routine 2 bước</span></h1></div><p>Bước 1 tẩy trang, Bước 2 làm sạch. Mua chính hãng trên Shopee Mall và TikTok Shop.</p></section><div class="skin-needs"><div><span>LOẠI DA</span><strong>Dầu, mụn</strong></div><div><span>BƯỚC 1</span><strong>Tẩy trang</strong></div><div><span>BƯỚC 2</span><strong>Làm sạch</strong></div></div><div class="catalog-toolbar"><strong class="catalog-line">Dòng Purifying</strong><span>${products.length} sản phẩm</span></div>${routineCards('h2')}${comboBlock()}<p class="shop-note">Nút mua dẫn tới gian hàng chính hãng của Acnelance trên sàn. Giá, khuyến mãi và đổi trả áp dụng theo gian hàng.</p></div>`;
}

export function productPage(slug) {
  const p = findProduct(slug);
  const variant = p.variants[p.variants.length - 1];
  const photos = [p.image, ...p.gallery].filter(Boolean).slice(0, 10);
  const thumbs = photos.length > 1 ? `<div class="gallery-thumbnails" aria-label="Chọn ảnh sản phẩm">${photos.map((src, i) => `<button type="button" class="${i ? '' : 'selected'}" data-gallery-src="${esc(src)}" aria-pressed="${i ? 'false' : 'true'}" aria-label="Ảnh ${i + 1}"><img src="${esc(src)}" alt="" loading="lazy"></button>`).join('')}</div>` : '';
  const arrows = photos.length > 1 ? `<button type="button" class="gallery-arrow previous" data-gallery-prev aria-label="Ảnh trước">←</button><button type="button" class="gallery-arrow next" data-gallery-next aria-label="Ảnh tiếp theo">→</button><span class="gallery-counter" aria-live="polite">1 / ${photos.length}</span>` : '';
  const sizes = p.variants.map((v, i) => `<button type="button" data-variant="${i}" aria-pressed="${v === variant}">${esc(v.size)}<small>${esc(priceText(v))}</small></button>`).join('');
  const section = (id, n, title, body, open = false) => `<details class="pdp-accordion" id="${id}"${open ? ' open' : ''}><summary><span class="accordion-index">0${n}</span><h2>${title}</h2><span class="accordion-plus" aria-hidden="true">+</span></summary><div class="pdp-accordion-content">${body}</div></details>`;
  const list = items => `<ul class="care-list">${items.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`;
  const ingredients = `<div class="ingredient-cards">${p.keyIngredients.map(k => `<article><h3>${esc(k.name)}</h3><p>${esc(k.desc)}</p></article>`).join('')}</div><div class="inci-block"><span class="eyebrow">BẢNG THÀNH PHẦN ĐẦY ĐỦ (INCI)</span><p>${esc(p.inci)}</p></div>`;
  const usage = `<ol class="pdp-steps">${p.usage.map(t => `<li><p>${esc(t)}</p></li>`).join('')}</ol>`;
  const shelf = `<dl class="spec-table"><div><dt>Hạn sử dụng</dt><dd>${esc(p.shelfLife || 'Xem NSX và HSD in trên bao bì')}</dd></div><div><dt>Bảo quản</dt><dd>${esc(p.storage)}</dd></div><div><dt>Dung tích</dt><dd>${p.variants.map(v => esc(v.size)).join(' · ')}</dd></div><div><dt>Xuất xứ</dt><dd>Việt Nam</dd></div><div><dt>Chịu trách nhiệm</dt><dd>${esc(company.name)}</dd></div></dl>`;
  return `<div class="store-wrap">${breadcrumbs(p.name)}<section class="pdp-grid" data-product="${p.slug}"><div class="pdp-gallery"><div class="pdp-main-photo" tabindex="-1"><span class="product-badge">BƯỚC ${p.step} · ${esc(p.stepLabel.toUpperCase())}</span>${photos.length ? `<img id="pdp-photo" src="${esc(photos[0])}" width="441" height="443" alt="Acnelance ${esc(p.name)}" fetchpriority="high">` : productVisual(p, { size: 'large' })}${arrows}</div>${thumbs}<p class="gallery-note">${photos.length ? 'Bấm vào ảnh để phóng to' : 'Ảnh sản phẩm sẽ được cập nhật'}</p></div><div class="pdp-purchase"><span class="eyebrow">ACNELANCE / ${esc(p.line.toUpperCase())} · BƯỚC ${p.step}</span><h1>${esc(p.titleLines[0])}<span>${esc(p.titleLines[1])}</span></h1><p class="pdp-subtitle">${esc(p.subtitle)}</p><div class="pdp-facts">${p.chips.map(c => `<span>${esc(c)}</span>`).join('')}</div><div class="price-row pdp-price"><span class="price" data-variant-price>${esc(priceText(variant))}</span><span class="sample-price-label" data-variant-size>${esc(variant.size)}</span></div><p class="pdp-description">${esc(p.short)}</p><div class="size-choice variant-choice" role="group" aria-label="Chọn dung tích"><span>Dung tích</span>${sizes}</div><div data-buy-slot>${buyButtons(p, variant)}</div><p class="purchase-disclaimer">Bạn sẽ được chuyển tới gian hàng chính hãng của Acnelance. Mỗi làn da có thể có cảm nhận khác nhau.</p></div></section>${comboBlock(p.slug)}<nav class="pdp-section-nav" aria-label="Thông tin sản phẩm"><a href="#mo-ta">Mô tả</a><a href="#cong-dung">Công dụng</a><a href="#cach-dung">Cách dùng</a><a href="#canh-bao">Cảnh báo</a><a href="#han-su-dung">HSD</a><a href="#thanh-phan">Thành phần</a></nav><section class="pdp-short" id="mo-ta"><span class="eyebrow">MÔ TẢ NGẮN</span><p>${esc(p.subtitle)}. ${esc(p.short)}.</p></section>${section('cong-dung', 1, 'Công dụng', list(p.benefits), true)}${section('cach-dung', 2, 'Cách dùng', usage)}${section('canh-bao', 3, 'Cảnh báo', list(p.warnings))}${section('han-su-dung', 4, 'Hạn sử dụng & bảo quản', shelf)}<section class="pdp-ingredients" id="thanh-phan"><span class="eyebrow">THÀNH PHẦN</span><h2>Thành phần chính</h2>${ingredients}</section></div><div class="mobile-purchase"><div><strong data-variant-price>${esc(priceText(variant))}</strong><small data-variant-size>${esc(variant.size)}</small></div>${(() => { const url = buyLink('shopee', variant, p) || buyLink('tiktok', variant, p); return url ? `<a class="store-button" href="${esc(url)}" target="_blank" rel="noopener" data-mobile-buy>Mua ngay <span>↗</span></a>` : '<span class="store-button is-pending" aria-disabled="true" data-mobile-buy>Sắp mở bán</span>'; })()}</div><dialog class="photo-dialog" id="photo-dialog" aria-label="Ảnh phóng to"><button data-close-photo aria-label="Đóng ảnh">×</button><img alt="Ảnh sản phẩm phóng to"></dialog>`;
}

export function policiesPage() {
  return `<div class="store-wrap policies-wrap">${breadcrumbs('Chính sách & pháp lý')}<div class="policies-heading"><span class="eyebrow">SHOP WITH CLARITY</span><h1>Chính sách<br><span>& thông tin pháp lý</span></h1><p>Thông tin doanh nghiệp, mua hàng, bảo mật dữ liệu và cookie của website Acnelance.</p></div><div class="policy-layout"><nav aria-label="Mục lục chính sách"><a href="#doanh-nghiep">Doanh nghiệp chịu trách nhiệm</a><a href="#mua-hang">Mua hàng & đổi trả</a><a href="#bao-mat">Chính sách bảo mật</a><a href="#cookie">Chính sách cookie</a><a href="#lien-he">Liên hệ</a></nav><div><section id="doanh-nghiep"><h2>Doanh nghiệp chịu trách nhiệm</h2>${companyBlock('policy-company')}</section><section id="mua-hang"><h2>Mua hàng & đổi trả</h2><p>Website giới thiệu thông tin sản phẩm và không nhận đặt hàng hoặc thanh toán trực tiếp. Khi bấm nút mua, bạn được chuyển tới gian hàng chính hãng của Acnelance trên Shopee Mall hoặc TikTok Shop.</p><p>Giá bán, khuyến mãi, phí vận chuyển, thanh toán và đổi trả được áp dụng theo chính sách của gian hàng và của sàn nơi bạn đặt mua.</p><p>Nếu cần hỗ trợ về sản phẩm, vui lòng liên hệ hotline ${esc(company.phone)} hoặc email ${esc(company.email)}.</p></section><section id="bao-mat"><h2>Chính sách bảo mật</h2><p><strong>Dữ liệu chúng tôi thu thập.</strong> Website không có biểu mẫu đăng ký, tài khoản hay thanh toán, nên không thu thập họ tên, số điện thoại, địa chỉ hoặc thông tin thanh toán của bạn.</p><p><strong>Dữ liệu lưu trên trình duyệt.</strong> Website chỉ lưu một ghi nhớ nhỏ trên trình duyệt của bạn để không hiện lại popup ưu đãi nhiều lần. Ghi nhớ này không chứa thông tin cá nhân và không được gửi về máy chủ của chúng tôi.</p><p><strong>Khi mua trên sàn.</strong> Thông tin đặt hàng bạn cung cấp trên Shopee hoặc TikTok Shop được xử lý theo chính sách bảo mật của sàn đó. Acnelance chỉ nhận thông tin cần thiết để xử lý đơn hàng theo quy định của sàn.</p><p><strong>Quyền của bạn.</strong> Theo Nghị định 13/2023/NĐ-CP về bảo vệ dữ liệu cá nhân, bạn có quyền được biết, yêu cầu truy cập, chỉnh sửa hoặc xóa dữ liệu cá nhân liên quan đến bạn. Gửi yêu cầu tới ${esc(company.email)}, chúng tôi phản hồi trong thời hạn luật định.</p><p><strong>Đơn vị chịu trách nhiệm xử lý dữ liệu:</strong> ${esc(company.name)}, ${esc(company.address)}.</p></section><section id="cookie"><h2>Chính sách cookie</h2><p>Website Acnelance hiện không dùng cookie quảng cáo, cookie theo dõi hoặc công cụ phân tích của bên thứ ba. Font chữ và hình ảnh được tải trực tiếp từ website.</p><p>Website dùng bộ nhớ cục bộ của trình duyệt (localStorage) cho một mục duy nhất: ghi nhớ bạn đã xem popup ưu đãi, trong 7 ngày. Bạn có thể xóa mục này bất kỳ lúc nào bằng cách xóa dữ liệu trang web trong cài đặt trình duyệt.</p><p>Nếu sau này website bổ sung công cụ đo lường hoặc quảng cáo, chính sách này sẽ được cập nhật và bạn sẽ được hỏi ý kiến trước khi bật.</p></section><section id="lien-he"><h2>Liên hệ</h2><p>Hotline: <a href="tel:${esc(company.phone)}">${esc(company.phone)}</a> · Email: <a href="mailto:${esc(company.email)}">${esc(company.email)}</a></p><p>Cập nhật lần cuối: 12/2026.</p></section></div></div></div>`;
}

export function redirectPage(target) {
  return `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta http-equiv="refresh" content="0; url=${target}"><link rel="canonical" href="${target}"><title>Acnelance</title></head><body><a href="${target}">Đi tới cửa hàng Acnelance</a></body></html>`;
}
