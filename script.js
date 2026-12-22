/* ==========================================================================
   KÍNH VẠN HOA — NGUYỄN NHẬT ÁNH | BÀI THUYẾT TRÌNH TƯƠNG TÁC 16:9
   Vanilla JS thuần 60fps • Persistent Morph Engine • Click chuyển slide PowerPoint
   ========================================================================== */

/* ==========================================================================
   1. CẤU HÌNH TOÀN BỘ 15 HÌNH ẢNH ĐỘC LẬP (THAY ẢNH NỘI BỘ CHỈ TRONG 5 GIÂY)
   Gợi ý: Tạo thư mục ./images/ cạnh index.html rồi thay URL bên dưới thành
   đường dẫn cục bộ, ví dụ: './images/tac-gia.jpg' hoặc './images/bia-sach.jpg'
   ========================================================================== */
const IMAGE_CONFIG = {
  // Slide 1 — Ảnh bìa chính: Đường sách Nguyễn Văn Bình nhìn về Nhà thờ Đức Bà TP.HCM
  slide1Hero: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/c/c9/Nh%C3%A0_th%E1%BB%9D_%C4%90%E1%BB%A9c_B%C3%A0_nh%C3%ACn_t%E1%BB%AB_%C4%91%C6%B0%E1%BB%9Dng_Nguy%E1%BB%85n_V%C4%83n_B%C3%ACnh.jpg',
    fallbackTitle: 'Nắng sớm Đường sách Nguyễn Văn Bình — TP.HCM',
    caption: 'Đường sách Nguyễn Văn Bình — TP.HCM',
    objectPosition: 'center 34%'
  },

  // Slide 1 — Ảnh nhỏ khung tem bưu chính: Hồ Con Rùa Sài Gòn
  slide1Stamp: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/H%E1%BB%93_con_r%C3%B9a.jpg/1280px-H%E1%BB%93_con_r%C3%B9a.jpg',
    fallbackTitle: 'Hồ Con Rùa Sài Gòn'
  },

  // Slide 1 — Ảnh nhỏ Polaroid nghiêng: Góc sách cũ hoài niệm
  slide1Polaroid: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Old_books_on_bookshelf._%28Unsplash%29.jpg/1280px-Old_books_on_bookshelf._%28Unsplash%29.jpg',
    fallbackTitle: 'Ký ức trang sách cũ'
  },

  // Slide 2 — Ảnh chính: Bưu điện Trung tâm Sài Gòn bên Đường sách
  slide2Hero: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Saigon_Central_Post_Office_20190922.jpg/1280px-Saigon_Central_Post_Office_20190922.jpg',
    fallbackTitle: 'Di sản kiến trúc vàng nắng giữa trung tâm TP.HCM',
    caption: 'Bưu điện Trung tâm — biểu tượng đô thị Sài Gòn bên Đường sách',
    objectPosition: 'center 44%'
  },

  // Slide 2 — Ảnh tư liệu nhỏ cạnh phần dẫn: Giá sách văn học
  slide2Doc: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Books_on_a_Shelf.JPG/1280px-Books_on_a_Shelf.JPG',
    fallbackTitle: 'Tư liệu sách văn học TP.HCM'
  },

  // Slide 3 — Chân dung tác giả Nguyễn Nhật Ánh (Wikimedia Commons)
  slide3Author: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/d/dc/Nguyen_Nhat_Anh_in_January_2019.png',
    fallbackTitle: 'Chân dung nhà văn Nguyễn Nhật Ánh',
    caption: 'Nhà văn Nguyễn Nhật Ánh tại buổi giao lưu độc giả',
    objectPosition: 'center 18%'
  },

  // Slide 4 — Bìa bộ truyện Kính Vạn Hoa (Wikimedia / NXB Kim Đồng)
  slide4BookCover: {
    url: 'https://upload.wikimedia.org/wikipedia/vi/6/65/B%C3%ACa_truy%E1%BB%87n_K%C3%ADnh_v%E1%BA%A1n_hoa_2012.jpg',
    fallbackTitle: 'Ấn bản bộ truyện dài Kính Vạn Hoa (54 tập)',
    caption: 'Ấn bản bộ truyện Kính Vạn Hoa',
    objectPosition: 'center center'
  },

  // Slide 5 — Bộ ba nhân vật: Cổng trường THPT Marie Curie TP.HCM
  slide5School: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Main_gate_of_Marie_Curie_high_school_in_Ho_Chi_Minh_city.JPG/1280px-Main_gate_of_Marie_Curie_high_school_in_Ho_Chi_Minh_city.JPG',
    fallbackTitle: 'Cổng trường học cổ điển Sài Gòn',
    caption: 'Trường THPT Marie Curie — ký ức học trò',
    objectPosition: 'center 42%'
  },

  // Slide 6 — Học sinh áo dài đạp xe TP.HCM (nâng center 24% để không cắt chóp nón lá)
  slide6StudentStreet: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/a/aa/Bicycle_of_Ho_Chi_Minh_City.jpg',
    fallbackTitle: 'Tan trường trên phố TP.HCM',
    caption: 'Giờ tan trường trên phố Sài Gòn xưa',
    objectPosition: 'center 24%'
  },

  // Slide 7 — Ảnh chính Hero Morph: Dãy nhà phố xưa Chợ Lớn — Sài Gòn
  slide7OldSaigon: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/db/Cho_Lon_shophouses.jpg/1280px-Cho_Lon_shophouses.jpg',
    fallbackTitle: 'Dãy nhà phố xưa & con hẻm thân quen Sài Gòn',
    caption: 'Dãy nhà phố xưa & con hẻm thân quen Sài Gòn',
    objectPosition: 'center 45%'
  },

  // Slide 7 — Ảnh phụ 1: Sân trường cổ điển Sài Gòn (Trường Petrus Ký / Lê Hồng Phong)
  slide7School: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Tr%C6%B0%E1%BB%9Dng_Trung_H%E1%BB%8Dc_Petrus_K%C3%BD.jpg/1280px-Tr%C6%B0%E1%BB%9Dng_Trung_H%E1%BB%8Dc_Petrus_K%C3%BD.jpg',
    fallbackTitle: 'Sân trường Sài Gòn xưa rợp bóng cây'
  },

  // Slide 7 — Ảnh phụ 2: Không gian tiệm sách cũ ấm áp (độc lập, không trùng ảnh Slide 1)
  slide7Books: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Arty_Bees_Books.jpg/1280px-Arty_Bees_Books.jpg',
    fallbackTitle: 'Góc tiệm sách cũ & mùa hè học trò'
  },

  // Slide 8 — Giá trị nghệ thuật & Văn hóa đọc: Trang sách giấy mở dưới nắng ấm
  slide8Heritage: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/Open_book_in_sun_%28Unsplash%29.jpg/1280px-Open_book_in_sun_%28Unsplash%29.jpg',
    fallbackTitle: 'Trang sách giấy ấm áp nuôi dưỡng văn hóa đọc',
    caption: 'Trang sách nuôi dưỡng văn hóa đọc nhiều thế hệ',
    objectPosition: 'center 52%'
  },

  // Slide 9 — Ảnh kỷ niệm góc trên trái: Phố xưa Phùng Hưng (Chợ Lớn, TP.HCM)
  slide9MemoryLeft: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Phung_Hung_Street%2C_Cholon.jpg/1280px-Phung_Hung_Street%2C_Cholon.jpg',
    fallbackTitle: 'Góc phố kỷ niệm Sài Gòn'
  },

  // Slide 9 — Ảnh kỷ niệm góc dưới phải: Mái trường cổ điển TP.HCM (THPT Ernst Thälmann)
  slide9MemoryRight: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/Ho-Chi-Minh-City_Vietnam_Ernst-Th%C3%A4lmann-High-School-01.jpg/1280px-Ho-Chi-Minh-City_Vietnam_Ernst-Th%C3%A4lmann-High-School-01.jpg',
    fallbackTitle: 'Mái trường Sài Gòn xưa'
  }
};

/* ==========================================================================
   2. CẤU HÌNH TRẠNG THÁI MORPH CHO 9 SLIDE (TỌA ĐỘ CHUẨN 1920x1080)
   - Slide 5 & Slide 6 đồng bộ tuyệt đối: x=1364, y=104, w=460, h=206
   - Slide 8 → Slide 9: kích hoạt thu mờ nhanh 220ms ngay tại t=0ms
   ========================================================================== */
const SLIDE_CONFIGS = [
  {
    index: '01',
    label: 'MỞ ĐẦU',
    folio: { x: 96, y: 84, brick: false, centered: false },
    hero: { x: 1172, y: 148, w: 616, h: 760, r: 8, opacity: 1, imgKey: 'slide1Hero', bookMode: false, fastHide: false },
    prism: { x: 740, y: -120, scale: 1.06, rotate: 0, opacity: 0.24, spinMode: 'cover' },
    glowA: { x: -120, y: -110, w: 680, h: 680, color: 'rgba(214, 134, 39, 0.16)', opacity: 1 },
    glowB: { x: 1240, y: 560, w: 620, h: 620, color: 'rgba(181, 71, 58, 0.11)', opacity: 1 }
  },
  {
    index: '02',
    label: 'BỐI CẢNH VĂN HỌC TP.HCM',
    folio: { x: 96, y: 84, brick: false, centered: false },
    hero: { x: 1128, y: 112, w: 696, h: 320, r: 8, opacity: 1, imgKey: 'slide2Hero', bookMode: false, fastHide: false },
    prism: { x: 1470, y: 700, scale: 0.76, rotate: 45, opacity: 0.14, spinMode: 'none' },
    glowA: { x: 1180, y: -80, w: 640, h: 640, color: 'rgba(214, 134, 39, 0.14)', opacity: 1 },
    glowB: { x: -100, y: 620, w: 560, h: 560, color: 'rgba(181, 71, 58, 0.10)', opacity: 1 }
  },
  {
    index: '03',
    label: 'CHÂN DUNG TÁC GIẢ',
    folio: { x: 684, y: 84, brick: true, centered: false },
    hero: { x: 96, y: 120, w: 540, h: 832, r: 8, opacity: 1, imgKey: 'slide3Author', bookMode: false, fastHide: false },
    prism: { x: 1480, y: -170, scale: 0.86, rotate: 95, opacity: 0.16, spinMode: 'none' },
    glowA: { x: 40, y: 500, w: 600, h: 600, color: 'rgba(181, 71, 58, 0.12)', opacity: 1 },
    glowB: { x: 1320, y: 80, w: 540, h: 540, color: 'rgba(214, 134, 39, 0.13)', opacity: 1 }
  },
  {
    index: '04',
    label: 'TỔNG QUAN TÁC PHẨM',
    folio: { x: 96, y: 84, brick: false, centered: false },
    hero: { x: 1464, y: 120, w: 360, h: 526, r: 8, opacity: 1, imgKey: 'slide4BookCover', bookMode: true, fastHide: false },
    prism: { x: -160, y: 540, scale: 0.90, rotate: 145, opacity: 0.15, spinMode: 'none' },
    glowA: { x: 1220, y: 120, w: 640, h: 640, color: 'rgba(214, 134, 39, 0.15)', opacity: 1 },
    glowB: { x: 240, y: 660, w: 540, h: 540, color: 'rgba(181, 71, 58, 0.09)', opacity: 1 }
  },
  {
    index: '05',
    label: 'HỆ THỐNG NHÂN VẬT',
    folio: { x: 96, y: 84, brick: true, centered: false },
    hero: { x: 1364, y: 104, w: 460, h: 206, r: 8, opacity: 1, imgKey: 'slide5School', bookMode: false, fastHide: false },
    prism: { x: 680, y: -220, scale: 0.82, rotate: 195, opacity: 0.13, spinMode: 'none' },
    glowA: { x: 620, y: 200, w: 680, h: 680, color: 'rgba(214, 134, 39, 0.11)', opacity: 1 },
    glowB: { x: 1380, y: 640, w: 520, h: 520, color: 'rgba(181, 71, 58, 0.10)', opacity: 1 }
  },
  {
    index: '06',
    label: 'CỐT TRUYỆN & 54 MẢNH GHÉP',
    folio: { x: 96, y: 84, brick: false, centered: false },
    hero: { x: 1364, y: 104, w: 460, h: 206, r: 8, opacity: 1, imgKey: 'slide6StudentStreet', bookMode: false, fastHide: false },
    prism: { x: -180, y: -150, scale: 0.84, rotate: 245, opacity: 0.13, spinMode: 'none' },
    glowA: { x: 960, y: 420, w: 720, h: 720, color: 'rgba(214, 134, 39, 0.12)', opacity: 1 },
    glowB: { x: 80, y: 120, w: 500, h: 500, color: 'rgba(181, 71, 58, 0.09)', opacity: 1 }
  },
  {
    index: '07',
    label: 'KHÔNG GIAN SÀI GÒN — TP.HCM',
    folio: { x: 96, y: 84, brick: true, centered: false },
    hero: { x: 96, y: 304, w: 592, h: 620, r: 8, opacity: 1, imgKey: 'slide7OldSaigon', bookMode: false, fastHide: false },
    prism: { x: 1480, y: -180, scale: 0.88, rotate: 295, opacity: 0.15, spinMode: 'none' },
    glowA: { x: 120, y: 400, w: 640, h: 640, color: 'rgba(181, 71, 58, 0.12)', opacity: 1 },
    glowB: { x: 1220, y: 580, w: 580, h: 580, color: 'rgba(214, 134, 39, 0.12)', opacity: 1 }
  },
  {
    index: '08',
    label: 'GIÁ TRỊ NGHỆ THUẬT & DI SẢN',
    folio: { x: 96, y: 84, brick: false, centered: false },
    hero: { x: 1304, y: 104, w: 520, h: 232, r: 8, opacity: 1, imgKey: 'slide8Heritage', bookMode: false, fastHide: false },
    prism: { x: 680, y: 690, scale: 0.86, rotate: 335, opacity: 0.13, spinMode: 'none' },
    glowA: { x: 200, y: 260, w: 620, h: 620, color: 'rgba(214, 134, 39, 0.12)', opacity: 1 },
    glowB: { x: 1240, y: 260, w: 600, h: 600, color: 'rgba(181, 71, 58, 0.10)', opacity: 1 }
  },
  {
    index: '09',
    label: 'KẾT LUẬN & THẢO LUẬN',
    folio: { x: 960, y: 84, brick: true, centered: true },
    hero: { x: 1304, y: 104, w: 520, h: 232, r: 8, opacity: 0, imgKey: 'slide8Heritage', bookMode: false, fastHide: true },
    prism: { x: 680, y: 260, scale: 1.48, rotate: 360, opacity: 0.28, spinMode: 'finale' },
    glowA: { x: 520, y: 140, w: 860, h: 860, color: 'rgba(214, 134, 39, 0.16)', opacity: 1 },
    glowB: { x: 660, y: 360, w: 640, h: 640, color: 'rgba(181, 71, 58, 0.11)', opacity: 1 }
  }
];

/* ==========================================================================
   3. DỮ LIỆU TƯƠNG TÁC SLIDE 5 & SLIDE 6
   ========================================================================== */
const EPISODE_DATA = [
  {
    badge: 'TẬP 01 · KHỞI ĐẦU BỘ TRUYỆN',
    pillar: 'Phiêu lưu & “Phá án”',
    title: 'Nhà ảo thuật',
    iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="#9A3024" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 18h14M7 18l1.5-9h7L17 18"/><path d="M12 3l.8 2.2L15 6l-2.2.8L12 9l-.8-2.2L9 6l2.2-.8Z"/></svg>',
    summary: 'Mở đầu hành trình của bộ ba Quý Ròm, Tiểu Long và Nhỏ Hạnh khi cả nhóm say mê theo dõi gánh xiếc ảo thuật, rồi tự lần theo manh mối giải mã bí mật đằng sau những màn biểu diễn kỳ ảo trên sân khấu.',
    takeaway: 'Định hình chất trinh thám học trò duyên dáng, giới thiệu sắc nét tính cách đối lập nhưng gắn kết của bộ ba nhân vật chính.'
  },
  {
    badge: 'TẬP 08 · ĐỜI SỐNG GIA ĐÌNH',
    pillar: 'Tình bạn & Gia đình',
    title: 'Bắt đền hoa sứ',
    iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="#9B570B" stroke-width="1.7"><circle cx="12" cy="12" r="2.2" fill="#D68627"/><circle cx="12" cy="6.5" r="3"/><circle cx="17.2" cy="10.2" r="3"/><circle cx="15.2" cy="16.4" r="3"/><circle cx="8.8" cy="16.4" r="3"/><circle cx="6.8" cy="10.2" r="3"/></svg>',
    summary: 'Từ những trò nghịch ngợm trẻ con hồn nhiên gắn với đời sống gia đình và hàng xóm, bộ ba rơi vào tình huống dở khóc dở cười phải tìm cách “bắt đền” và sửa sai đầy đáng yêu trong dịp nghỉ hè.',
    takeaway: 'Khắc họa sinh động nét hồn nhiên, tinh nghịch và tình cảm gia đình ấm áp — nơi mỗi lỗi nhỏ mở ra bài học trưởng thành nhẹ nhàng.'
  },
  {
    badge: 'TẬP 09 · PHIÊU LƯU KỲ BÍ',
    pillar: 'Phiêu lưu & “Phá án”',
    title: 'Con mả con ma',
    iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="#161E24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5Z"/><path d="M15 4l.6 1.6L17.2 6l-1.6.6L15 8.2l-.6-1.6L12.8 6l1.6-.4Z"/></svg>',
    summary: 'Chuyến khám phá đầy hài hước và hồi hộp của Quý Ròm cùng Tiểu Long trước những lời đồn bí ẩn lúc về quê nghỉ hè, đối diện nỗi sợ mơ hồ bằng sự tò mò và trí thông minh tuổi học trò.',
    takeaway: 'Tiếng cười trong trẻo hóa giải nỗi sợ vô hình, tôn vinh lòng dũng cảm và tinh thần sẵn sàng sát cánh bên bạn bè.'
  },
  {
    badge: 'TẬP 30 · RUNG ĐỘNG TUỔI MỚI LỚN',
    pillar: 'Tình bạn & Rung động đầu đời',
    title: 'Quán Kem',
    iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="#9A3024" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 11h10l-3.5 8h-3L7 11Z"/><path d="M8.5 11a3.5 3.5 0 0 1 7 0"/><path d="M9 21h6M12 19v2"/></svg>',
    summary: 'Xoay quanh quán kem nhỏ thân quen của tuổi học trò Sài Gòn, nơi những hiểu lầm đáng yêu, sự quan tâm vụng về và những rung động tinh khôi đầu đời được kể lại bằng giọng văn dịu dàng, hóm hỉnh.',
    takeaway: 'Gửi gắm bài học ứng xử tinh tế, biết lắng nghe và sẻ chia — làm nên chất thơ trong sáng khó phai của tuổi mới lớn.'
  }
];

const CHAR_SYNERGY_HTML = {
  quyrom: '<strong>Quý Ròm</strong> là ngòi nổ sáng kiến — mang đến nhịp điệu lém lỉnh, thông minh và những màn tranh luận sôi nổi nhất nhóm.',
  tieulong: '<strong>Tiểu Long</strong> là điểm tựa nghĩa khí — sự chân thành, hiền hậu của cậu luôn cân bằng lại tính nóng nảy của Quý Ròm.',
  nhohanh: '<strong>Nhỏ Hạnh</strong> là nhịp cầu hòa giải — sự điềm tĩnh, hiểu biết sâu rộng giúp cả bộ ba gắn kết bền chặt qua mọi rắc rối.'
};

/* ==========================================================================
   4. KHỞI TẠO & ĐIỀU PHỐI HỆ THỐNG (STAGE SCALER + MORPH ENGINE + CLICK NAV)
   ========================================================================== */
(() => {
  const stage = document.getElementById('stage');
  const slides = Array.from(document.querySelectorAll('.slide'));
  const totalSlides = slides.length;

  const morphGlowA = document.getElementById('morph-glow-a');
  const morphGlowB = document.getElementById('morph-glow-b');
  const glowBreathA = morphGlowA.querySelector('.glow-breath');
  const glowBreathB = morphGlowB.querySelector('.glow-breath');
  const morphPrism = document.getElementById('morph-prism');
  const morphBookBacksheet = document.getElementById('morph-book-backsheet');
  const morphHeroFrame = document.getElementById('morph-hero-frame');
  const heroMediaWrap = document.getElementById('hero-media-wrap');
  const heroImgA = document.getElementById('hero-img-a');
  const heroImgB = document.getElementById('hero-img-b');
  const heroFallbackTitle = morphHeroFrame.querySelector('.fallback-title');
  const morphHeroCaption = document.getElementById('morph-hero-caption');
  const morphSectionFolio = document.getElementById('morph-section-folio');
  const folioIndexEl = document.getElementById('folio-index');
  const folioLabelEl = document.getElementById('folio-label');

  const hudControls = document.getElementById('hud-controls');
  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');
  const slideCounterEl = document.getElementById('slide-counter');
  const progressFillEl = document.getElementById('progress-fill');

  let currentIndex = 0;
  let transitionToken = 0;
  let pendingTimers = [];
  let isTransitionSettled = true;
  let activeImgSlot = 'a';
  let currentImgKey = null;
  let hudIdleTimer = null;

  /* ------------------------------------------------------------------------
     A. TỰ ĐỘNG SCALE STAGE 1920x1080 VỪA KHÍT MỌI MÀN HÌNH / TIVI
     ------------------------------------------------------------------------ */
  function updateStageScale() {
    const scale = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
    stage.style.transform = `scale(${scale})`;
  }

  /* ------------------------------------------------------------------------
     B. HỆ THỐNG TẢI ẢNH CHỐNG GỌI TRÙNG ONLOAD & ĐỒNG BỘ CHÚ THÍCH
     ------------------------------------------------------------------------ */
  function bindStaticImages() {
    const bindings = [
      { id: 's1-img-stamp', cfg: IMAGE_CONFIG.slide1Stamp },
      { id: 's1-img-polaroid', cfg: IMAGE_CONFIG.slide1Polaroid },
      { id: 's2-img-doc', cfg: IMAGE_CONFIG.slide2Doc },
      { id: 's7-img-school', cfg: IMAGE_CONFIG.slide7School },
      { id: 's7-img-books', cfg: IMAGE_CONFIG.slide7Books },
      { id: 's9-img-left', cfg: IMAGE_CONFIG.slide9MemoryLeft },
      { id: 's9-img-right', cfg: IMAGE_CONFIG.slide9MemoryRight }
    ];

    bindings.forEach(({ id, cfg }) => {
      const img = document.getElementById(id);
      if (!img || !cfg) return;
      const wrap = img.closest('.collage-img-wrap, .mini-img-wrap');
      const fallbackText = wrap ? wrap.querySelector('.fallback-title') : null;
      if (fallbackText) fallbackText.textContent = cfg.fallbackTitle || '';

      let settled = false;
      const handleLoad = () => {
        if (settled) return;
        settled = true;
        img.onload = null;
        img.onerror = null;
        if (wrap) wrap.classList.remove('is-fallback');
      };
      const handleError = () => {
        if (settled) return;
        settled = true;
        img.onload = null;
        img.onerror = null;
        if (wrap) wrap.classList.add('is-fallback');
      };

      img.onload = handleLoad;
      img.onerror = handleError;
      img.src = cfg.url;
      if (img.complete && img.naturalWidth > 0) {
        handleLoad();
      }
    });
  }

  function applyCaptionSynced(captionText) {
    if (captionText) {
      morphHeroCaption.textContent = captionText;
      morphHeroCaption.classList.remove('is-hidden', 'is-swapping');
    } else {
      morphHeroCaption.classList.add('is-hidden');
      morphHeroCaption.classList.remove('is-swapping');
    }
  }

  function updateHeroImage(imgKey) {
    const cfg = IMAGE_CONFIG[imgKey];
    if (!cfg) return;

    heroFallbackTitle.textContent = cfg.fallbackTitle || 'Kính Vạn Hoa — TP.HCM';

    if (currentImgKey === imgKey) {
      applyCaptionSynced(cfg.caption);
      return;
    }

    const isFirstLoad = currentImgKey === null;
    currentImgKey = imgKey;

    if (!isFirstLoad) {
      morphHeroCaption.classList.add('is-swapping');
    }

    const nextSlot = activeImgSlot === 'a' ? 'b' : 'a';
    const nextImg = nextSlot === 'a' ? heroImgA : heroImgB;
    const prevImg = activeImgSlot === 'a' ? heroImgA : heroImgB;
    const requestKey = imgKey;

    nextImg.style.objectPosition = cfg.objectPosition || 'center center';
    nextImg.alt = cfg.caption || cfg.fallbackTitle || '';

    let handled = false;

    const onLoaded = () => {
      if (handled) return;
      handled = true;
      nextImg.onload = null;
      nextImg.onerror = null;
      if (currentImgKey !== requestKey) return;

      heroMediaWrap.classList.remove('is-fallback');
      nextImg.classList.add('is-visible');
      prevImg.classList.remove('is-visible');
      activeImgSlot = nextSlot;
      applyCaptionSynced(cfg.caption);
    };

    const onErrored = () => {
      if (handled) return;
      handled = true;
      nextImg.onload = null;
      nextImg.onerror = null;
      if (currentImgKey !== requestKey) return;

      nextImg.classList.remove('is-visible');
      prevImg.classList.remove('is-visible');
      heroMediaWrap.classList.add('is-fallback');
      applyCaptionSynced(cfg.caption);
    };

    nextImg.onload = onLoaded;
    nextImg.onerror = onErrored;
    nextImg.src = cfg.url;

    if (nextImg.complete && nextImg.naturalWidth > 0) {
      onLoaded();
    }
  }

  function preloadPresentationImages() {
    Object.values(IMAGE_CONFIG).forEach((item) => {
      if (!item || !item.url) return;
      const pre = new Image();
      pre.decoding = 'async';
      pre.src = item.url;
    });
  }

  /* ------------------------------------------------------------------------
     C. CẬP NHẬT LỚP PERSISTENT MORPH LAYER
     ------------------------------------------------------------------------ */
  function replayCoverSettle() {
    heroMediaWrap.classList.remove('is-cover-settle');
    void heroMediaWrap.offsetWidth;
    heroMediaWrap.classList.add('is-cover-settle');
  }

  function applyHeroFastHide(heroCfg) {
    morphHeroFrame.classList.add('is-hiding-fast');
    morphHeroFrame.classList.remove('is-book-mode');
    if (morphBookBacksheet) morphBookBacksheet.classList.remove('is-visible');
    morphHeroFrame.style.transform = `translate3d(${heroCfg.x}px, ${heroCfg.y}px, 0) scale(0.96)`;
    morphHeroFrame.style.width = `${heroCfg.w}px`;
    morphHeroFrame.style.height = `${heroCfg.h}px`;
    morphHeroFrame.style.borderRadius = `${heroCfg.r}px`;
    morphHeroFrame.style.opacity = 0;
  }

  function updateMorphLayer(index, skipFastHideHero = false) {
    const cfg = SLIDE_CONFIGS[index];
    if (!cfg) return;

    // 1. Dải ánh sáng nắng ấm
    morphGlowA.style.width = `${cfg.glowA.w}px`;
    morphGlowA.style.height = `${cfg.glowA.h}px`;
    morphGlowA.style.transform = `translate3d(${cfg.glowA.x}px, ${cfg.glowA.y}px, 0)`;
    morphGlowA.style.opacity = cfg.glowA.opacity;
    glowBreathA.style.setProperty('--glow-color', cfg.glowA.color);

    morphGlowB.style.width = `${cfg.glowB.w}px`;
    morphGlowB.style.height = `${cfg.glowB.h}px`;
    morphGlowB.style.transform = `translate3d(${cfg.glowB.x}px, ${cfg.glowB.y}px, 0)`;
    morphGlowB.style.opacity = cfg.glowB.opacity;
    glowBreathB.style.setProperty('--glow-color', cfg.glowB.color);

    stage.classList.toggle('is-cover-active', index === 0);

    // 2. Lăng kính vạn hoa SVG
    morphPrism.style.transform = `translate3d(${cfg.prism.x}px, ${cfg.prism.y}px, 0) rotate(${cfg.prism.rotate}deg) scale(${cfg.prism.scale})`;
    morphPrism.style.opacity = cfg.prism.opacity;
    morphPrism.classList.toggle('is-cover-spin', cfg.prism.spinMode === 'cover');
    morphPrism.classList.toggle('is-finale-spin', cfg.prism.spinMode === 'finale');

    // 3. Khung ảnh Hero & giấy nền kép Slide 4
    if (!skipFastHideHero) {
      morphHeroFrame.classList.toggle('is-hiding-fast', Boolean(cfg.hero.fastHide));
      morphHeroFrame.classList.toggle('is-book-mode', Boolean(cfg.hero.bookMode));
      if (morphBookBacksheet) {
        morphBookBacksheet.classList.toggle('is-visible', Boolean(cfg.hero.bookMode));
      }

      if (cfg.hero.fastHide) {
        morphHeroFrame.style.transform = `translate3d(${cfg.hero.x}px, ${cfg.hero.y}px, 0) scale(0.96)`;
      } else {
        morphHeroFrame.style.transform = `translate3d(${cfg.hero.x}px, ${cfg.hero.y}px, 0)`;
      }
      morphHeroFrame.style.width = `${cfg.hero.w}px`;
      morphHeroFrame.style.height = `${cfg.hero.h}px`;
      morphHeroFrame.style.borderRadius = `${cfg.hero.r}px`;
      morphHeroFrame.style.opacity = cfg.hero.opacity;

      if (cfg.hero.opacity > 0) {
        updateHeroImage(cfg.hero.imgKey);
      }
    }

    if (index === 0) {
      replayCoverSettle();
    } else {
      heroMediaWrap.classList.remove('is-cover-settle');
    }

    // 4. Tiêu đề đầu trang sách (Running Folio)
    folioIndexEl.textContent = cfg.index;
    folioLabelEl.textContent = cfg.label;
    morphSectionFolio.classList.toggle('is-brick', Boolean(cfg.folio.brick));
    if (cfg.folio.centered) {
      morphSectionFolio.style.transform = `translate3d(${cfg.folio.x}px, ${cfg.folio.y}px, 0) translateX(-50%)`;
    } else {
      morphSectionFolio.style.transform = `translate3d(${cfg.folio.x}px, ${cfg.folio.y}px, 0)`;
    }
  }

  /* ------------------------------------------------------------------------
     D. BIÊN ĐẠO CHUYỂN SLIDE TÁCH BẠCH & THU MỜ NHANH SLIDE 8 → 9 TẠI 0MS
     ------------------------------------------------------------------------ */
  function clearPendingTimers() {
    pendingTimers.forEach((id) => clearTimeout(id));
    pendingTimers = [];
  }

  function scheduleTimer(fn, delay) {
    const id = setTimeout(() => {
      pendingTimers = pendingTimers.filter((t) => t !== id);
      fn();
    }, delay);
    pendingTimers.push(id);
    return id;
  }

  function resetSlideClasses(slideEl) {
    slideEl.classList.remove('is-active', 'is-exiting', 'is-entering', 'is-revealed');
  }

  function updateHUD(index) {
    const numStr = String(index + 1).padStart(2, '0');
    const totalStr = String(totalSlides).padStart(2, '0');
    slideCounterEl.textContent = `${numStr} / ${totalStr}`;

    const pct = ((index + 1) / totalSlides) * 100;
    progressFillEl.style.width = `${pct}%`;

    btnPrev.disabled = index === 0;
    btnNext.disabled = index === totalSlides - 1;
  }

  function goToSlide(targetIndex, options = {}) {
    const { initial = false } = options;
    const clamped = Math.max(0, Math.min(totalSlides - 1, targetIndex));

    if (!initial && clamped === currentIndex) return;

    const myToken = ++transitionToken;
    clearPendingTimers();

    const prevIndex = currentIndex;
    const prevSlide = slides[prevIndex];
    const nextSlide = slides[clamped];
    const wasSettled = isTransitionSettled;
    const targetCfg = SLIDE_CONFIGS[clamped];

    currentIndex = clamped;
    isTransitionSettled = false;

    // 1. Dọn sạch tuyệt đối mọi slide trung gian
    slides.forEach((s, idx) => {
      if (idx !== prevIndex && idx !== clamped) {
        resetSlideClasses(s);
      }
    });

    // Ẩn ngay giấy nền kép Slide 4 tại t=0ms khi rời Slide 4
    if (!targetCfg.hero.bookMode && morphBookBacksheet) {
      morphBookBacksheet.classList.remove('is-visible');
    }

    // 2. Slide cũ rút lui đồng bộ trong 180ms
    const shouldAnimateExit = !initial && wasSettled && prevSlide !== nextSlide;
    if (shouldAnimateExit) {
      prevSlide.classList.remove('is-active', 'is-entering', 'is-revealed');
      prevSlide.classList.add('is-exiting');

      scheduleTimer(() => {
        if (transitionToken !== myToken) return;
        resetSlideClasses(prevSlide);
      }, 195);
    } else if (!initial && prevSlide !== nextSlide) {
      resetSlideClasses(prevSlide);
    }

    updateHUD(clamped);

    // 3. Nếu đích là Slide 9 (fastHide): thu mờ khung Hero NGAY tại t=0ms trong 220ms
    const fastHideTriggered = Boolean(!initial && targetCfg.hero.fastHide);
    if (fastHideTriggered) {
      applyHeroFastHide(targetCfg.hero);
    }

    // 4. Kích hoạt Morph (lùi 100ms khi chuyển slide tuần tự để tránh đè chữ cũ)
    if (initial || !shouldAnimateExit) {
      updateMorphLayer(clamped, fastHideTriggered);
    } else {
      scheduleTimer(() => {
        if (transitionToken !== myToken) return;
        updateMorphLayer(clamped, fastHideTriggered);
      }, 100);
    }

    // 5. Chuẩn bị slide mới ẩn hoàn toàn rồi lộ diện mượt cùng nhịp đuổi stagger
    resetSlideClasses(nextSlide);
    nextSlide.classList.add('is-active', 'is-entering');
    void nextSlide.offsetWidth;

    const enterDelay = initial ? 60 : (shouldAnimateExit ? 245 : 95);
    scheduleTimer(() => {
      if (transitionToken !== myToken) return;
      nextSlide.classList.remove('is-entering');
      nextSlide.classList.add('is-revealed');
      isTransitionSettled = true;
    }, enterDelay);
  }

  function nextSlide() {
    if (currentIndex < totalSlides - 1) goToSlide(currentIndex + 1);
  }

  function prevSlide() {
    if (currentIndex > 0) goToSlide(currentIndex - 1);
  }

  /* ------------------------------------------------------------------------
     E. TƯƠNG TÁC SLIDE 5 (NHÂN VẬT) & SLIDE 6 (MỤC LỤC 4 TẬP + RỦ BOOKMARK)
     ------------------------------------------------------------------------ */
  function initSlide5Interactions() {
    const charCards = Array.from(document.querySelectorAll('.char-plate'));
    const synergyText = document.getElementById('s5-synergy-text');

    charCards.forEach((card) => {
      const activate = (e) => {
        e.stopPropagation();
        const key = card.dataset.char;
        charCards.forEach((c) => c.classList.toggle('is-highlighted', c === card));
        if (synergyText && CHAR_SYNERGY_HTML[key]) {
          synergyText.innerHTML = CHAR_SYNERGY_HTML[key];
        }
      };

      card.addEventListener('click', activate);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activate(e);
        }
      });
    });
  }

  function initSlide6Interactions() {
    const epButtons = Array.from(document.querySelectorAll('.ep-tab'));
    const detailInner = document.getElementById('ep-detail-inner');
    const bookmarkEl = document.getElementById('sheet-bookmark');
    const motifIconEl = document.getElementById('ep-motif-icon');
    const badgeEl = document.getElementById('ep-badge');
    const pillarTagEl = document.getElementById('ep-pillar-tag');
    const titleEl = document.getElementById('ep-detail-title');
    const summaryEl = document.getElementById('ep-summary');
    const takeawayEl = document.getElementById('ep-takeaway');
    const interactiveZone = document.querySelector('.s6-interactive-zone');

    let activeEp = 0;
    let epTimer = null;

    if (motifIconEl && EPISODE_DATA[0]) {
      motifIconEl.innerHTML = EPISODE_DATA[0].iconSvg;
    }

    if (interactiveZone) {
      interactiveZone.addEventListener('click', (e) => e.stopPropagation());
    }

    function pulseBookmark() {
      if (!bookmarkEl) return;
      bookmarkEl.classList.remove('is-bookmark-pulse');
      void bookmarkEl.offsetWidth;
      bookmarkEl.classList.add('is-bookmark-pulse');
    }

    function selectEpisode(epIdx) {
      const data = EPISODE_DATA[epIdx];
      if (!data || epIdx === activeEp) return;
      activeEp = epIdx;

      epButtons.forEach((btn, idx) => {
        const isSelected = idx === epIdx;
        btn.classList.toggle('is-active', isSelected);
        btn.setAttribute('aria-selected', String(isSelected));
      });

      pulseBookmark();
      clearTimeout(epTimer);
      detailInner.classList.add('is-switching');

      epTimer = setTimeout(() => {
        if (motifIconEl) motifIconEl.innerHTML = data.iconSvg;
        badgeEl.textContent = data.badge;
        pillarTagEl.textContent = data.pillar;
        titleEl.textContent = data.title;
        summaryEl.textContent = data.summary;
        takeawayEl.textContent = data.takeaway;
        detailInner.classList.remove('is-switching');
      }, 155);
    }

    epButtons.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        selectEpisode(Number(btn.dataset.ep));
      });
      btn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          e.stopPropagation();
          selectEpisode(Number(btn.dataset.ep));
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     F. ĐIỀU KHIỂN THUYẾT TRÌNH CHUẨN POWERPOINT
     ------------------------------------------------------------------------ */
  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      const root = document.documentElement;
      if (root.requestFullscreen) {
        root.requestFullscreen().catch(() => {});
      }
    } else if (document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  }

  function wakeHUD() {
    hudControls.classList.remove('is-idle');
    clearTimeout(hudIdleTimer);
    hudIdleTimer = setTimeout(() => {
      hudControls.classList.add('is-idle');
    }, 2800);
  }

  function initEvents() {
    window.addEventListener('resize', updateStageScale);
    document.addEventListener('fullscreenchange', updateStageScale);

    ['mousemove', 'mousedown', 'touchstart', 'keydown'].forEach((evt) => {
      window.addEventListener(evt, wakeHUD, { passive: true });
    });

    hudControls.addEventListener('click', (e) => e.stopPropagation());
    btnPrev.addEventListener('click', (e) => { e.stopPropagation(); prevSlide(); });
    btnNext.addEventListener('click', (e) => { e.stopPropagation(); nextSlide(); });

    stage.addEventListener('click', (e) => {
      if (e.button !== 0) return;
      const blocked = e.target.closest('[data-interactive="true"], [data-interactive-zone="true"], button, a');
      if (blocked) return;
      nextSlide();
    });

    window.addEventListener('keydown', (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      const key = e.key;
      const lower = key.toLowerCase();
      const targetInteractive = e.target && e.target.closest && e.target.closest('[data-interactive="true"]');

      if (lower === 'f') {
        e.preventDefault();
        toggleFullscreen();
        return;
      }

      if (key === 'ArrowRight' || key === 'PageDown') {
        e.preventDefault();
        nextSlide();
        return;
      }

      if (key === 'ArrowLeft' || key === 'PageUp') {
        e.preventDefault();
        prevSlide();
        return;
      }

      if (key === 'Home') {
        e.preventDefault();
        goToSlide(0);
        return;
      }

      if (key === 'End') {
        e.preventDefault();
        goToSlide(totalSlides - 1);
        return;
      }

      if ((key === ' ' || key === 'Enter') && !targetInteractive) {
        e.preventDefault();
        nextSlide();
      }
    });

    let touchStartX = 0;
    let touchStartY = 0;
    let touchValid = false;

    stage.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) return;
      if (e.target.closest('[data-interactive-zone="true"], [data-interactive="true"]')) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      touchValid = true;
    }, { passive: true });

    stage.addEventListener('touchend', (e) => {
      if (!touchValid) return;
      touchValid = false;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.35) {
        if (dx < 0) nextSlide();
        else prevSlide();
      }
    }, { passive: true });
  }

  /* ------------------------------------------------------------------------
     G. KHỞI CHẠY ỨNG DỤNG
     ------------------------------------------------------------------------ */
  function init() {
    updateStageScale();
    bindStaticImages();
    initSlide5Interactions();
    initSlide6Interactions();
    initEvents();
    goToSlide(0, { initial: true });
    wakeHUD();
    setTimeout(preloadPresentationImages, 350);
  }

  init();
})();
