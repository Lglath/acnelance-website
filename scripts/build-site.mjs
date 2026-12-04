// Build toàn bộ trang từ dist/catalog.mjs + dist/views.mjs.
// Chạy: node scripts/build-site.mjs   (sau mỗi lần sửa catalog.mjs hoặc views.mjs)
import fs from 'node:fs';
import path from 'node:path';
import { products } from '../dist/catalog.mjs';
import { header, footer, routineCards, comboBlock, catalogPage, productPage, policiesPage, redirectPage, TAGLINE } from '../dist/views.mjs';

const dist = 'dist';
const write = (dir, html) => { fs.mkdirSync(path.join(dist, dir), { recursive: true }); fs.writeFileSync(path.join(dist, dir, 'index.html'), html); };

const page = ({ title, description, body, bodyAttrs = '' }) => `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#0752c1"><meta name="description" content="${description}"><title>${title}</title><link rel="icon" href="/assets/acnelance-symbol.png"><link rel="stylesheet" href="/fonts.css"><link rel="stylesheet" href="/style.css"><link rel="stylesheet" href="/commerce.css"><link rel="stylesheet" href="/site.css"></head><body class="store-body" id="top" ${bodyAttrs}><a class="skip" href="#store-main">Đến nội dung chính</a>${header()}<main id="store-main" tabindex="-1">${body}</main>${footer()}<script type="module" src="/shop.js"></script></body></html>`;

write('cua-hang', page({ title: 'Cửa hàng | ACNELANCE', description: 'Dòng Purifying của Acnelance: Bước 1 Nước tẩy trang, Bước 2 Sữa rửa mặt cho da dầu mụn.', body: catalogPage(), bodyAttrs: 'data-store-page="catalog"' }));
for (const p of products) {
  write(path.join('san-pham', p.slug), page({ title: `${p.name} | ACNELANCE`, description: `${p.subtitle}. ${p.short}.`, body: productPage(p.slug), bodyAttrs: 'data-store-page="product"' }));
}
write('chinh-sach', page({ title: 'Chính sách & pháp lý | ACNELANCE', description: 'Thông tin doanh nghiệp, chính sách bảo mật và cookie của Acnelance.', body: policiesPage(), bodyAttrs: 'data-store-page="policies"' }));
// Giỏ hàng/thanh toán mẫu đã bỏ: mua trên Shopee Mall / TikTok Shop. Giữ đường dẫn cũ, chuyển về cửa hàng.
for (const old of ['gio-hang', 'thanh-toan', 'don-hang']) write(old, redirectPage('/cua-hang/'));

// Trang chủ: thay header, footer và khối sản phẩm.
let home = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
home = home.replace(/<header[\s\S]*?<\/header>/, header())
  .replace(/<footer[\s\S]*?<\/footer>/, footer())
  .replace(/<!--slot:routine-->[\s\S]*?<!--\/slot:routine-->/, `<!--slot:routine-->${routineCards('h3')}${comboBlock()}<!--/slot:routine-->`);
if (!home.includes('rel="icon"')) home = home.replace('</title>', '</title><link rel="icon" href="/assets/acnelance-symbol.png">');
fs.writeFileSync(path.join(dist, 'index.html'), home);

// Kiểm tra tagline thống nhất.
for (const file of ['index.html', 'cua-hang/index.html']) {
  const html = fs.readFileSync(path.join(dist, file), 'utf8');
  if (/Science of Balance|Balance · Balance|BALANCE · BALANCE/i.test(html)) throw new Error(`Tagline cũ còn trong ${file}`);
  if (!html.includes(TAGLINE)) throw new Error(`Thiếu tagline trong ${file}`);
}
console.log(`Built home, store, ${products.length} product pages, policies`);
