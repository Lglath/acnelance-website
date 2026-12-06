// ============================================================================
// ACNELANCE — DỮ LIỆU WEBSITE (sửa file này để cập nhật sản phẩm, giá, link mua,
// voucher và thông tin doanh nghiệp; không cần sửa HTML).
// Ô để trống ('' hoặc null) = web tự ẩn hoặc hiện "Đang cập nhật".
// ============================================================================

// Link gian hàng chung, dùng khi sản phẩm chưa có link riêng.
export const shops = Object.freeze({
  shopee: { label: 'Shopee Mall', url: '' },   // TODO: link Shopee Mall của Acnelance
  tiktok: { label: 'TikTok Shop', url: '' }    // TODO: link TikTok Shop của Acnelance
});

// Popup voucher hiện khi khách vào web lần đầu (nhớ 7 ngày trên trình duyệt).
// Popup chỉ bật khi có ít nhất 1 mã. Xem thử: thêm ?voucher=preview vào cuối link.
export const voucher = Object.freeze({
  title: 'Quà chào bạn mới',
  description: 'Dùng mã khi đặt Acnelance trên Shopee Mall hoặc TikTok Shop',
  expires: '',                                   // ví dụ: 'Hạn dùng đến 31/12/2026'
  // DEMO 12/2026: mã minh họa để xem popup. Thay bằng mã thật khi có.
  demo: true,
  codes: [
    { platform: 'shopee', code: 'ACNELANCE20', note: 'Mã minh họa · Giảm 20.000 ₫ cho đơn từ 199.000 ₫' },
    { platform: 'tiktok', code: 'ACNETIKTOK20', note: 'Mã minh họa · Giảm 20.000 ₫ cho đơn từ 199.000 ₫' }
  ]
});

// Doanh nghiệp chịu trách nhiệm đưa sản phẩm ra thị trường.
export const company = Object.freeze({
  name: 'CÔNG TY TNHH MICA BEAUTY',
  address: 'Số 76/22C, Đường số 59, Phường An Hội Tây, Thành phố Hồ Chí Minh, Việt Nam',
  taxCode: '0318953364',               // Mã số thuế = Mã số doanh nghiệp
  registration: '',                    // TODO: 'do Sở Tài chính TP.HCM cấp lần đầu ngày ...'
  representative: 'Ông Hoàng Văn Bảng — Giám đốc',
  phone: '0706678184',
  email: 'micabeautyvietnam@gmail.com',
  // Link xác nhận "Đã thông báo Bộ Công Thương" (online.gov.vn). Để trống thì ẩn huy hiệu.
  moitNoticeUrl: ''
});

export const products = Object.freeze([
  {
    slug: 'nuoc-tay-trang',
    step: 1, stepLabel: 'Tẩy trang', line: 'Purifying',
    name: 'Nước tẩy trang Purifying',          // TODO: tên chính thức in trên chai
    titleLines: ['Nước tẩy trang', 'Purifying'],
    subtitle: 'Nước tẩy trang micellar gốc đường cho da dầu mụn',
    short: 'Làm sạch lớp trang điểm, kem chống nắng, dầu thừa và bụi bẩn ở bước đầu tiên của routine',
    chips: ['Micellar gốc đường', 'Không cồn', 'Không hương liệu'],
    image: '/assets/products/ntt-01.webp',
    gallery: [2, 3, 4, 5, 6, 7, 8].map(n => `/assets/products/ntt-0${n}.webp`),
    // Giá tạm (12/2026), đổi khi có giá chính thức
    variants: [
      { size: '100 ml', price: 149000, links: { shopee: '', tiktok: '' } },
      { size: '200 ml', price: 249000, links: { shopee: '', tiktok: '' } }
    ],
    benefits: [
      'Làm sạch lớp trang điểm, kem chống nắng vùng mặt, mắt và môi',
      'Làm sạch dầu thừa, bụi bẩn và bã nhờn',
      'Giúp làm sạch và thông thoáng lỗ chân lông',
      'Làm dịu da, giúp da mềm mịn'
    ],
    keyIngredients: [
      { name: 'Next-gen Dual Sugar Micellar', desc: 'Hệ Micellar kép Anionic & Non-ionic, kết hợp cơ chế tương tác ưa dầu và lực đẩy điện tích trong cùng một hệ làm sạch gốc đường.' },
      { name: 'Hydration Complex', desc: 'Phức hợp 4 thành phần cấp ẩm: Glycerin, Sorbitol, Propanediol và Butylene Glycol. Giúp duy trì độ ẩm và hạn chế khô căng sau khi tẩy trang.' },
      { name: 'Dual Soothing Complex', desc: 'Phức hợp làm dịu kép từ Allantoin và chiết xuất rau má (Centella Asiatica). Giúp làm dịu da, giảm cảm giác khó chịu và hỗ trợ duy trì hàng rào bảo vệ da.' },
      { name: 'Gentle Formulation', desc: 'Không cồn · Không hương liệu · Không dầu khoáng · Không chất làm sạch sulfate.' }
    ],
    inci: 'WATER, BUTYLENE GLYCOL, PROPANEDIOL, HYDROXYACETOPHENONE, ALLANTOIN, CENTELLA ASIATICA EXTRACT, LAURYL GLUCOSIDE, SODIUM LAURYL GLUCOSE CARBOXYLATE, SORBITOL, SODIUM CHLORIDE, GLYCERIN, DISODIUM EDTA, POTASSIUM SORBATE, SODIUM BENZOATE, 1,2-HEXANEDIOL',
    // TODO: đối chiếu cách dùng và cảnh báo với nhãn chính thức
    usage: [
      'Thấm sản phẩm ra bông tẩy trang',
      'Áp bông lên vùng mắt và môi vài giây để lớp trang điểm tan ra',
      'Lau nhẹ theo chiều từ trong ra ngoài, không chà xát',
      'Tiếp tục với Bước 2: sữa rửa mặt Purifying'
    ],
    warnings: [
      'Chỉ dùng ngoài da',
      'Tránh để sản phẩm đi vào mắt; nếu dính vào mắt, rửa ngay với nước sạch',
      'Ngừng sử dụng nếu xuất hiện kích ứng',
      'Để xa tầm tay trẻ em'
    ],
    shelfLife: '',                               // TODO: ví dụ '36 tháng kể từ NSX · 12 tháng sau khi mở nắp'
    storage: 'Bảo quản nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp'
  },
  {
    slug: 'purifying-blemish-care-cleanser',
    step: 2, stepLabel: 'Làm sạch', line: 'Purifying',
    name: 'Purifying Blemish Care Cleanser',
    titleLines: ['Purifying', 'Blemish Care Cleanser'],
    subtitle: 'Sữa rửa mặt hỗ trợ ngừa mụn cho da dầu mụn',
    short: 'Gel trong tạo bọt mịn, làm sạch dầu thừa, bụi bẩn và sợi bã nhờn sau bước tẩy trang',
    chips: ['Gel trong', 'Bọt mịn', 'Low pH'],
    image: '/assets/hero.webp',                  // TODO: thay ảnh bao bì mới
    gallery: ['/assets/texture-editorial.png', '/assets/ingredients.webp'],
    // Giá tạm (12/2026), đổi khi có giá chính thức
    variants: [
      { size: '100 ml', price: 169000, links: { shopee: '', tiktok: '' } },
      { size: '200 ml', price: 289000, links: { shopee: '', tiktok: '' } }
    ],
    benefits: [
      'Làm sạch da, bụi bẩn, dầu thừa và sợi bã nhờn',
      'Làm sạch lớp kem chống nắng và trang điểm',
      'Dưỡng ẩm, giúp da mềm mịn',
      'Hỗ trợ ngăn ngừa và giúp giảm tình trạng mụn'
    ],
    keyIngredients: [
      { name: '01. Cleansing System — Hệ làm sạch', desc: 'Sự kết hợp các thành phần Sodium Laureth Sulfate, Ammonium Lauryl Sulfate, Cocamidopropyl Betaine và PEG-7 Glyceryl Cocoate giúp làm sạch bụi bẩn, dầu thừa, sợi bã nhờn, lớp kem chống nắng và trang điểm trên da.' },
      { name: '02. Oil Control System — Hệ chăm sóc da dầu mụn', desc: 'Zinc PCA 0,2%: hỗ trợ kiểm soát dầu thừa. Tea Tree Leaf Oil (tinh dầu tràm trà): hỗ trợ chăm sóc làn da dễ nổi mụn.' },
      { name: '03. Hydration & Soothing System — Hệ dưỡng ẩm và làm dịu', desc: 'Panthenol (Vitamin B5): hỗ trợ dưỡng ẩm và làm dịu da. Centella Asiatica Extract (chiết xuất rau má): hỗ trợ làm dịu da. Allantoin: hỗ trợ làm dịu và làm mềm da. Trehalose, Glycerin và Propanediol: hệ thành phần giữ ẩm.' }
    ],
    inci: 'WATER, SODIUM LAURETH SULFATE, AMMONIUM LAURYL SULFATE, COCAMIDOPROPYL BETAINE, PEG-7 GLYCERYL COCOATE, HEXYLENE GLYCOL, PEG-120 METHYL GLUCOSE DIOLEATE, ZINC PCA, ARGININE, ALLANTOIN, PANTHENOL, TREHALOSE, MELALEUCA ALTERNIFOLIA (TEA TREE) LEAF OIL, CENTELLA ASIATICA EXTRACT, SODIUM CHLORIDE, SORBITAN CAPRYLATE, GLYCERIN, PROPANEDIOL, DISODIUM EDTA, ETHYLHEXYLGLYCERIN, BENZOIC ACID, PHENOXYETHANOL, POTASSIUM SORBATE, SODIUM BENZOATE',
    usage: [
      'Làm ướt da mặt và lòng bàn tay',
      'Cho lượng gel vừa đủ ra tay, thêm nước',
      'Xoa nhẹ trong lòng bàn tay để tạo bọt',
      'Mát xa 20–30 giây, sau đó rửa sạch với nước'
    ],
    warnings: [
      'Chỉ dùng ngoài da, tránh tiếp xúc với mắt',
      'Ngừng sử dụng nếu xuất hiện kích ứng',
      'Để xa tầm tay trẻ em',
      'Đây là mỹ phẩm, không phải thuốc và không thay thế thuốc điều trị'
    ],
    shelfLife: '',                               // TODO: HSD theo nhãn
    storage: 'Bảo quản nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp'
  }
].map(p => ({ ...p, url: `/san-pham/${p.slug}/` })));

// Combo routine 2 bước (Bước 1 Tẩy trang → Bước 2 Làm sạch)
export const combo = Object.freeze({
  name: 'Bộ đôi Purifying: Tẩy trang + Làm sạch',
  note: 'Routine 2 bước cho da dầu mụn, dùng mỗi tối',
  price: 499000,                                 // Giá tạm: NTT 200 ml + SRM 200 ml
  links: { shopee: '', tiktok: '' }              // TODO: link combo trên sàn
});

// ---------------------------------------------------------------------------
export const findProduct = slug => products.find(p => p.slug === slug) || null;
export function money(value) {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND', maximumFractionDigits: 0 }).format(value);
}
export function priceText(variant) {
  return Number.isFinite(variant?.price) && variant.price > 0 ? money(variant.price) : 'Giá đang cập nhật';
}
export function buyLink(platform, variant, product) {
  const own = variant?.links?.[platform];
  if (own) return own;
  return shops[platform]?.url || '';
}
export const activeVoucherCodes = () => voucher.codes.filter(c => c.code && c.code.trim());
