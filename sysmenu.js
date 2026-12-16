/*!
 * เมนูรวมระบบของโรงเรียนปากช่อง (ทีม DSDS) — ไฟล์กลางไฟล์เดียว ทุกเว็บแอปดึงไปใช้
 * https://pcschool-dev.github.io/dsds/sysmenu.js
 *
 * ใส่ในเว็บแอป (บรรทัดเดียว):
 *   <script src="https://pcschool-dev.github.io/dsds/sysmenu.js" data-current="doc" defer></script>
 *
 * ตัวเลือก (ใส่เป็น attribute ของ <script>):
 *   data-current  รหัสระบบที่กำลังใช้อยู่ (ดู SYSTEMS ข้างล่าง) -> ขึ้นบนสุด ป้าย "ใช้อยู่"
 *   data-grad     สีหัวแผง เช่น "linear-gradient(135deg,#7a2e3a,#a3485a)"   (ค่าเริ่มต้น = ครามของระบบรับหนังสือ)
 *   data-accent   สีหลัก (ไอคอนระบบที่ใช้อยู่ ป้าย ปุ่มลอย) เช่น "#7a2e3a"
 *   data-fab      ปุ่มลอยเมื่อหน้าไม่มีปุ่มของตัวเอง: top-right (ค่าเริ่มต้น) | top-left | bottom-right | bottom-left | off
 *
 * ปุ่มเปิดเมนูของระบบเอง: ใส่ data-sysmenu ที่ปุ่มไหนก็ได้ (กี่ปุ่มก็ได้) เช่น
 *   <button type="button" data-sysmenu aria-label="ระบบอื่นของโรงเรียน"><i class="bi bi-list"></i></button>
 * มีปุ่มแบบนี้ในหน้าแล้ว -> ไม่สร้างปุ่มลอย
 * เรียกจากโค้ด: DSDSMenu.open() / DSDSMenu.close()
 *   data-splash   "off" = ไม่แสดงหน้าสโลแกน DSDS ; ปกติแสดง 1 ครั้ง/7 วัน/เว็บ (data-splash-days="n" เปลี่ยนได้) ; ไม่แสดงในเบราว์เซอร์ของ LINE/FB/IG (1.6.1)
 *   หลังออกจากระบบ: จับปุ่ม "ออกจากระบบ"/logout ให้เอง (1.5.0) ; ปิดเฉพาะส่วนนี้ data-splash-logout="off" ; เรียกเองได้ DSDSMenu.splash()
 * กล่องเกี่ยวกับ/ติดต่องาน DSDS (about.js): ปุ่มท้ายแผงมีให้เอง ; เปิดจากโค้ด DSDSMenu.about() — แถวสถานะ LINE ต่อระบบ ดูหัว about.js
 * ความเป็นส่วนตัวและข้อมูล (privacy.js, 1.6.0): ปุ่มท้ายแผง + การ์ดแจ้งครั้งแรกต่อระบบ (ตามรหัส data-current) ; เปิดจากโค้ด DSDSMenu.privacy()
 *   data-privacy  "off" = ไม่แสดงการ์ดแจ้งครั้งแรก (ระบบที่มีหน้ายินยอมของตัวเองแล้ว) ปุ่มท้ายแผงยังอยู่
 * แบบประเมินการใช้งาน (survey.js, 1.6.0): นับวันที่เปิดระบบไว้ในเครื่อง ครบ 3 วันจึงถาม ถามซ้ำทุก 60 วัน (คำถาม/รอบ แก้ได้ในหน้าแอดมินแบบประเมิน) ; ปิด: data-survey="off"
 *   1.7.0 ปุ่ม "ให้ดาวระบบนี้" ท้ายแผง เปิดแบบประเมินเองได้ทุกเมื่อ (data-survey="off" ซ่อนปุ่มด้วย) ; เรียกจากโค้ด DSDSMenu.survey()
 * 1.9.0 มือถือ (จอ ≤560px): แผงงอกลงมาจากปุ่มที่กด แล้วหดกลับเข้าปุ่มตอนปิด ; ปัดหัวแผงหรือขีดล่างขึ้นเพื่อปิด ; จอกว้างยังเลื่อนจากขวาเหมือนเดิม
 *
 *   data-audience "student" = ผู้ใช้เป็นนักเรียน -> เห็นเฉพาะระบบที่คอลัมน์ "ผู้ใช้" ในชีตเป็น นักเรียน หรือ ทุกคน (เว้นว่าง = ทุกคน)
 *                 (หรือเรียก DSDSMenu.setAudience('student') หลังล็อกอิน; 'teacher' หรือไม่ระบุ = เห็นครบ) — แค่จัดเมนู ไม่ใช่การกันสิทธิ์
 *   data-admin    "1" = แสดงลิงก์ "จัดการรายการระบบ" ท้ายแผง (หรือเรียก DSDSMenu.setAdmin(true) หลังรู้ว่าผู้ใช้เป็นแอดมิน)
 *
 * รายการระบบ: อ่านจาก Google Sheet "รายการระบบ DSDS" (SHEET_ID ข้างล่าง) — ทีม DSDS แก้ในชีตได้เลย ไม่ต้องแก้ไฟล์นี้
 *   ชีตต้องเปิด "ทุกคนที่มีลิงก์ดูได้" ; สิทธิ์แก้ = คนที่ได้รับแชร์เป็นผู้แก้ไข (ลิงก์ "จัดการรายการระบบ" แค่พาไปชีต ไม่ได้ให้สิทธิ์)
 *   จำรายการล่าสุดไว้ในเครื่อง (localStorage) เปิดแผงได้ทันที แล้วอ่านชีตใหม่เบื้องหลังทุก 5 นาที
 *   อ่านชีตไม่ได้ + ไม่เคยจำไว้ -> ใช้ GROUPS/SYSTEMS/REQUEST ข้างล่างเป็นรายการสำรอง
 */
(function () {
  'use strict';
  if (window.DSDSMenu) return;   // โหลดซ้ำ -> ใช้ตัวเดิม

  // ===== รายการระบบ (แก้ที่นี่ที่เดียว) =====
  var GROUPS = [
    { id: 'saraban', name: 'งานสารบรรณ', tone: 'indigo' },
    { id: 'teach', name: 'งานครูและการเรียนการสอน', tone: 'teal' },
    { id: 'admit', name: 'งานรับนักเรียน', tone: 'amber' },
    { id: 'account', name: 'บัญชีผู้ใช้', tone: 'slate' }
  ];
  var SYSTEMS = [
    { id: 'doc', group: 'saraban', icon: 'bi-envelope-paper', name: 'ระบบรับหนังสือราชการ', desc: 'รับหนังสือ เสนอ สั่งการ', url: 'https://govdoc.web.app/' },
    { id: 'senddoc', group: 'saraban', icon: 'bi-send', name: 'ระบบบันทึกหนังสือราชการ', desc: 'ออกเลขหนังสือ ส่งหนังสือ', url: 'https://pcschool-dev.github.io/senddoc' },
    { id: 'ask', group: 'teach', icon: 'bi-clipboard-check', name: 'ระบบประเมินครูผู้สอน', desc: 'นักเรียนประเมินการสอนของครู', soon: true, url: 'https://pcschool-dev.github.io/ask/' },
    { id: 'check', group: 'teach', icon: 'bi-check2-square', name: 'ระบบเช็กชื่อ | คะแนน', desc: 'เช็กชื่อเข้าเรียน บันทึกคะแนน', soon: true, url: 'https://pcschool-dev.github.io/check/' },
    { id: 'homework', group: 'teach', icon: 'bi-journal-text', name: 'ระบบส่งการบ้านนักเรียน', desc: 'สั่งงาน รับงาน ตรวจงานออนไลน์', soon: true, url: 'https://pcschool-dev.github.io/homework/' },
    { id: 'regpc', group: 'admit', icon: 'bi-mortarboard', name: 'ระบบรับสมัครนักเรียน', desc: 'สมัครเรียน ยืนยันสิทธิ์ รายงานตัว', soon: true, url: 'https://pcschool-dev.github.io/regpc' },
    { id: 'admin', group: 'admit', icon: 'bi-people', name: 'ระบบจัดการรับสมัครนักเรียน', desc: 'สำหรับเจ้าหน้าที่รับสมัคร', soon: true, url: 'https://pcschool-dev.github.io/admin/' },
    { id: 'account', group: 'account', icon: 'bi-person-circle', name: 'บัญชีผู้ใช้ โรงเรียนปากช่อง', desc: 'บัญชีเดียว เข้าได้ทุกระบบ', url: 'https://pcschool-dev.github.io/account' },
    { id: 'dss', group: 'teach', icon: 'bi-ui-radios', name: 'ระบบเช็กชื่อและกรอกคะแนน', desc: 'เช็กชื่อและกรอกคะแนนได้ในไม่กี่แตะ ใช้ได้ทั้งมือถือและคอม', url: 'https://dss-pc.web.app/' }
  ];
  var REQUEST = { icon: 'bi-lightbulb', name: 'ขอพัฒนาเว็บแอปใช้งาน', desc: 'มีงานที่อยากให้เป็นระบบออนไลน์? แจ้งทีม DSDS',
    url: 'https://reqdigital.web.app' };
  var SHEET_ID = '1MjY_5Uvw2Mgyb2ejG5sBb-mBnqaCJ79xVwI9s7aN5XA';
  var SHEET_EDIT = 'https://docs.google.com/spreadsheets/d/' + SHEET_ID + '/edit';
  // ชื่อย่อ (ป้ายหน้าชื่อระบบ) ลำดับ: คอลัมน์ "ชื่อย่อ" ในชีต ("-" = ไม่แสดง) → CODES ด้านล่าง (รหัสที่ชื่อย่อต่างจากรหัส) → รหัสระบบตัวพิมพ์ใหญ่
  var CODES = { doc: 'DOC', senddoc: 'SEND', dss: 'DSS', ask: 'EVAL', hr: 'HR', check: 'DSS', homework: 'HW', regpc: 'REG', admin: 'ADMIT', account: 'ID', clubs: 'CLUB' };
  var TONES = { 'คราม': 'indigo', 'เขียว': 'teal', 'ส้ม': 'amber', 'เทา': 'slate', 'ชมพู': 'pink', 'ฟ้า': 'sky' };
  var CACHE_KEY = 'dsm-list-v2', CACHE_TTL = 5 * 60 * 1000;
  var LOGO = 'https://lh5.googleusercontent.com/d/1Q28ttbihnvUUF-kEBwdEj04kVyQ8h0n-';
  var ICONS_CSS = 'https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css';

  // ===== ตัวเลือกจาก <script> =====
  var me = document.currentScript || (function () {
    var s = document.querySelectorAll('script[src*="sysmenu.js"]'); return s[s.length - 1];
  })();
  function opt(k, d) { var v = me && me.getAttribute('data-' + k); return v == null || v === '' ? d : v; }
  var CURRENT = opt('current', '');
  var GRAD = opt('grad', 'linear-gradient(135deg, #4f46e5 0%, #2563eb 55%, #38bdf8 120%)');
  var ACCENT = opt('accent', '#4338ca');
  // 1.8.0: ไม่ได้ตั้ง data-grad/data-accent -> ใช้สีของระบบที่เปิดอยู่ (meta theme-color) ; อ่านไม่ได้ = ค่าเดิม
  (function () {
    if (opt('grad', '') || opt('accent', '')) return;
    var m = document.querySelector('meta[name="theme-color"]'), c = m && String(m.getAttribute('content') || '').trim();
    // 1.8.3: theme-color สว่าง (เช่น DOC #eef2f7) ใช้ทำหัวแผงตัวหนังสือขาวไม่ได้ -> ข้าม ใช้ค่าเดิม
    function lumOf(h) { return [1, 3, 5].map(function (i) { var v = parseInt(h.substr(i, 2), 16) / 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }).reduce(function (a, v, i) { return a + v * [.2126, .7152, .0722][i]; }, 0); }
    if (c && /^#[0-9a-f]{6}$/i.test(c) && lumOf(c) < .3) { ACCENT = c; GRAD = 'linear-gradient(135deg, ' + c + ' 0%, color-mix(in srgb, ' + c + ' 62%, #000) 100%)'; }
  })();
  var FAB = opt('fab', 'top-right');
  var ADMIN = opt('admin', '') === '1';
  function audOf(v) { v = String(v || '').trim().toLowerCase(); return /^(student|นักเรียน)$/.test(v) ? 'student' : /^(teacher|ครู)$/.test(v) ? 'teacher' : ''; }
  var AUDIENCE = audOf(opt('audience', window.DSDS_AUDIENCE || ''));   // หน้าที่โหลดก่อนเมนู ตั้ง window.DSDS_AUDIENCE ไว้ได้
  // นักเรียนเห็นเฉพาะระบบ นักเรียน/ทุกคน ; ครูหรือไม่ระบุ = เห็นครบ
  function shown(s) { return AUDIENCE !== 'student' || !s.aud || s.aud === 'student'; }
  // ค่าสีมาจาก attribute ที่เจ้าของระบบเขียนเอง แต่ก็กันไว้ไม่ให้หลุดออกจากค่า CSS
  function cssSafe(v) { return String(v).replace(/[;{}<>]/g, ''); }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  var CSS = [
    '.dsm-root, .dsm-root * { box-sizing: border-box; }',
    '.dsm-root { --dsm-grad: ' + cssSafe(GRAD) + '; --dsm-accent: ' + cssSafe(ACCENT) + '; font-family: inherit; }',
    '.dsm-scrim { position: fixed; inset: 0; z-index: 2147483000; background: rgba(15,23,42,.5); opacity: 0; pointer-events: none; transition: opacity .22s; }',
    '.dsm-panel { position: fixed; top: 0; right: 0; bottom: 0; z-index: 2147483001; width: min(360px, 90vw); background: #f4f6fb; color: #0f172a;',
    '  display: flex; flex-direction: column; box-shadow: -16px 0 40px rgba(15,23,42,.28); text-align: left; line-height: 1.4; font-size: 16px;',
    '  transform: translateX(105%); visibility: hidden; transition: transform .28s cubic-bezier(.2,.9,.3,1), visibility 0s .28s; }',
    'html.dsm-open, html.dsm-open body { overflow: hidden; }',
    'html.dsm-open .dsm-scrim { opacity: 1; pointer-events: auto; }',
    'html.dsm-open .dsm-panel { transform: none; visibility: visible; transition: transform .28s cubic-bezier(.2,.9,.3,1); }',
    '.dsm-head { position: relative; display: flex; align-items: center; gap: 12px; padding: 18px 16px 16px; padding-top: calc(18px + env(safe-area-inset-top, 0px));',
    '  color: #fff; background: var(--dsm-grad); overflow: hidden; }',
    '.dsm-head::after { content: ""; position: absolute; width: 160px; height: 160px; border-radius: 50%; right: -50px; top: -70px; background: rgba(255,255,255,.14); pointer-events: none; }',
    '.dsm-logo { width: 46px; height: 46px; flex: none; border-radius: 14px; background: rgba(255,255,255,.95); display: inline-flex; align-items: center; justify-content: center;',
    '  color: var(--dsm-accent); font-size: 1.3rem; box-shadow: 0 6px 16px rgba(15,23,42,.18); overflow: hidden; }',
    '.dsm-logo img { width: 100%; height: 100%; object-fit: contain; padding: 5px; display: block; }',
    '.dsm-htx { flex: 1; min-width: 0; }',
    '.dsm-title { font-weight: 700; font-size: 1.06rem; line-height: 1.3; margin: 0; color: #fff; }',
    '.dsm-sub { font-size: .78rem; opacity: .9; margin-top: 2px; }',
    '.dsm-close { position: relative; z-index: 1; width: 38px; height: 38px; flex: none; padding: 0; margin: 0; border: 0; border-radius: 12px; cursor: pointer;',
    '  background: rgba(255,255,255,.18); color: #fff; font-size: 1rem; display: inline-flex; align-items: center; justify-content: center; transition: background .15s; }',
    '.dsm-close:hover { background: rgba(255,255,255,.3); }',
    '.dsm-close:focus-visible { outline: 3px solid rgba(255,255,255,.6); outline-offset: 2px; }',
    '.dsm-body { flex: 1; overflow-y: auto; overscroll-behavior: contain; padding: 6px 14px 16px; }',
    '.dsm-sec { font-size: .74rem; font-weight: 600; color: #64748b; letter-spacing: .02em; margin: 16px 4px 7px; }',
    '.dsm-group { background: #fff; border: 1px solid #e6ebf3; border-radius: 16px; overflow: hidden; box-shadow: 0 1px 2px rgba(15,23,42,.04); }',
    '.dsm-item, .dsm-req { display: flex; align-items: center; gap: 12px; padding: 11px 12px; color: #0f172a !important; text-decoration: none !important; }',
    '.dsm-item + .dsm-item { border-top: 1px solid #eef1f6; }',
    'a.dsm-item { transition: background .15s; }',
    'a.dsm-item:hover, a.dsm-item:focus-visible { background: #f6f8fd; outline: none; }',
    'a.dsm-item:focus-visible { box-shadow: inset 0 0 0 2px rgba(79,70,229,.45); }',
    '.dsm-ic { width: 40px; height: 40px; flex: none; border-radius: 12px; display: inline-flex; align-items: center; justify-content: center; font-size: 1.18rem;',
    '  background: var(--dsm-bg); color: var(--dsm-fg); }',
    '.dsm-indigo { --dsm-bg: #eef2ff; --dsm-fg: #4338ca; }',
    '.dsm-teal { --dsm-bg: #e6f6f3; --dsm-fg: #0f766e; }',
    '.dsm-amber { --dsm-bg: #fff4e0; --dsm-fg: #b45309; }',
    '.dsm-slate { --dsm-bg: #eef1f6; --dsm-fg: #475569; }',
    '.dsm-pink { --dsm-bg: #fdecf3; --dsm-fg: #be185d; }',
    '.dsm-sky { --dsm-bg: #e6f4fd; --dsm-fg: #0369a1; }',
    '.dsm-item.is-soon { cursor: default; }',
    '.dsm-item.is-soon .dsm-ic, .dsm-item.is-soon .dsm-tx { opacity: .55; }',
    '.dsm-soon { flex: none; font-size: .7rem; font-weight: 600; color: #92400e; background: #fef3c7; border-radius: 999px; padding: 2px 9px; }',
    '.dsm-admin { display: inline-flex; align-items: center; gap: 6px; font-weight: 600; color: var(--dsm-accent) !important; text-decoration: none !important; }',
    '.dsm-admin:hover { text-decoration: underline !important; }',
    '.dsm-tx { min-width: 0; flex: 1; display: flex; flex-direction: column; line-height: 1.35; }',
    '.dsm-tx b { font-weight: 600; font-size: .92rem; }',
    '.dsm-tx small { font-size: .76rem; color: #64748b; }',
    '.dsm-code { display: inline-block; margin-right: 7px; padding: 0 6px; border-radius: 6px; vertical-align: 1px; font-size: .68rem; font-weight: 800;',
    '  letter-spacing: .05em; line-height: 1.6; background: var(--dsm-bg); color: var(--dsm-fg); }',
    '.dsm-item.is-current .dsm-code { background: var(--dsm-fg); color: #fff; }',
    '.dsm-go { flex: none; color: #b6c0cf; font-size: .9rem; transition: transform .15s, color .15s; }',
    'a.dsm-item:hover .dsm-go { color: var(--dsm-accent); transform: translate(2px, -2px); }',
    '.dsm-item.is-current { background: linear-gradient(90deg, #f1f3fb, #fff); }',
    '.dsm-item.is-current .dsm-ic { background: var(--dsm-grad); color: #fff; box-shadow: 0 4px 10px rgba(15,23,42,.18); }',
    '.dsm-here { flex: none; font-size: .7rem; font-weight: 600; color: var(--dsm-accent); background: #fff; border: 1px solid currentColor; border-radius: 999px; padding: 1px 9px; }',
    '.dsm-req { margin-top: 18px; border-radius: 16px; border: 1px solid #fde3a7; background: linear-gradient(135deg, #fffbeb, #fff7e6); transition: border-color .15s, box-shadow .15s; }',
    '.dsm-req:hover { border-color: #f6c35b; box-shadow: 0 6px 16px rgba(180,83,9,.12); }',
    '.dsm-req .dsm-ic { --dsm-bg: #fde68a; --dsm-fg: #92400e; }',
    '.dsm-req:hover .dsm-go { transform: translateX(3px); color: #b45309; }',
    '.dsm-foot { flex: none; text-align: center; font-size: .72rem; color: #94a3b8; padding: 8px 12px; padding-bottom: calc(10px + env(safe-area-inset-bottom, 0px));',
    '  border-top: 1px solid #e6ebf3; background: #fff; }',
    '.dsm-about { display: flex; align-items: center; justify-content: center; gap: 7px; width: 100%; min-height: 40px; margin: 0 0 6px; padding: 0 12px;',
    '  border: 1px solid #e2e8f0; border-radius: 12px; background: #f8fafc; color: #0f172a; font: inherit; font-size: .84rem; font-weight: 600; cursor: pointer; }',
    '.dsm-about:hover, .dsm-about:focus-visible { background: #eff6ff; border-color: #bfdbfe; outline: none; }',
    '.dsm-about .bi-line { color: #06c755; font-size: 1.05rem; }',
    '.dsm-about .bi-shield-check { color: #8a2432; font-size: 1rem; }',
    '.dsm-about .bi-star-fill { color: #e3a008; font-size: 1rem; }',
    '.dsm-fab { position: fixed; z-index: 2147482000; width: 42px; height: 42px; padding: 0; margin: 0; border-radius: 13px; cursor: pointer;',
    '  border: 1.5px solid rgba(255,255,255,.9); background: var(--dsm-grad); color: #fff; font-size: 1.4rem; line-height: 1;',
    '  display: inline-flex; align-items: center; justify-content: center; box-shadow: 0 6px 18px rgba(15,23,42,.25); transition: transform .12s, box-shadow .15s; }',
    '.dsm-fab:hover { box-shadow: 0 8px 22px rgba(15,23,42,.32); }',
    '.dsm-fab:active { transform: scale(.95); }',
    '.dsm-fab:focus-visible { outline: 3px solid rgba(79,70,229,.4); outline-offset: 2px; }',
    '.dsm-fab.top-right { top: calc(12px + env(safe-area-inset-top, 0px)); right: 12px; }',
    '.dsm-fab.top-left { top: calc(12px + env(safe-area-inset-top, 0px)); left: 12px; }',
    '.dsm-fab.bottom-right { bottom: calc(16px + env(safe-area-inset-bottom, 0px)); right: 16px; }',
    '.dsm-fab.bottom-left { bottom: calc(16px + env(safe-area-inset-bottom, 0px)); left: 16px; }',
    // โหมดมืด/ถนอมสายตา ตามหน้าเว็บ: ระบบที่มีโหมดตั้ง data-theme (หรือ data-bs-theme ของ Bootstrap) ที่ <html>
    // 1.8.5: + data-scheme (EMS ตั้งโหมดมืด "อัตโนมัติตามเครื่อง" เป็น data-scheme="dark" โดยไม่มี data-theme → แผงเคยสว่าง)
    // ไม่ใช้ prefers-color-scheme ตรง ๆ — ระบบที่ยังไม่มีโหมดมืดจะได้แผงมืดบนหน้าสว่าง
    'html[data-theme="dark"] .dsm-scrim, html[data-bs-theme="dark"] .dsm-scrim, html[data-scheme="dark"] .dsm-scrim { background: rgba(0,0,0,.6); }',
    'html[data-theme="dark"] .dsm-panel, html[data-bs-theme="dark"] .dsm-panel, html[data-scheme="dark"] .dsm-panel { background: #10151e; color: #e6ebf3; box-shadow: -16px 0 40px rgba(0,0,0,.55); }',
    'html[data-theme="dark"] .dsm-sec, html[data-bs-theme="dark"] .dsm-sec, html[data-scheme="dark"] .dsm-sec { color: #9aa6b8; }',
    'html[data-theme="dark"] .dsm-group, html[data-bs-theme="dark"] .dsm-group, html[data-scheme="dark"] .dsm-group { background: #1b212b; border-color: #2a3240; box-shadow: none; }',
    'html[data-theme="dark"] .dsm-item, html[data-theme="dark"] .dsm-req, html[data-bs-theme="dark"] .dsm-item, html[data-bs-theme="dark"] .dsm-req, html[data-scheme="dark"] .dsm-item, html[data-scheme="dark"] .dsm-req { color: #e6ebf3 !important; }',
    'html[data-theme="dark"] .dsm-item + .dsm-item, html[data-bs-theme="dark"] .dsm-item + .dsm-item, html[data-scheme="dark"] .dsm-item + .dsm-item { border-top-color: #262d39; }',
    'html[data-theme="dark"] a.dsm-item:hover, html[data-theme="dark"] a.dsm-item:focus-visible, html[data-bs-theme="dark"] a.dsm-item:hover, html[data-bs-theme="dark"] a.dsm-item:focus-visible, html[data-scheme="dark"] a.dsm-item:hover, html[data-scheme="dark"] a.dsm-item:focus-visible { background: #222a36; }',
    'html[data-theme="dark"] .dsm-indigo, html[data-bs-theme="dark"] .dsm-indigo, html[data-scheme="dark"] .dsm-indigo { --dsm-bg: #262b4a; --dsm-fg: #a5b4fc; }',
    'html[data-theme="dark"] .dsm-teal, html[data-bs-theme="dark"] .dsm-teal, html[data-scheme="dark"] .dsm-teal { --dsm-bg: #173430; --dsm-fg: #5eead4; }',
    'html[data-theme="dark"] .dsm-amber, html[data-bs-theme="dark"] .dsm-amber, html[data-scheme="dark"] .dsm-amber { --dsm-bg: #3a2c14; --dsm-fg: #fcd34d; }',
    'html[data-theme="dark"] .dsm-slate, html[data-bs-theme="dark"] .dsm-slate, html[data-scheme="dark"] .dsm-slate { --dsm-bg: #262d39; --dsm-fg: #cbd5e1; }',
    'html[data-theme="dark"] .dsm-pink, html[data-bs-theme="dark"] .dsm-pink, html[data-scheme="dark"] .dsm-pink { --dsm-bg: #3a1b2b; --dsm-fg: #f9a8d4; }',
    'html[data-theme="dark"] .dsm-sky, html[data-bs-theme="dark"] .dsm-sky, html[data-scheme="dark"] .dsm-sky { --dsm-bg: #13304a; --dsm-fg: #7dd3fc; }',
    'html[data-theme="dark"] .dsm-soon, html[data-bs-theme="dark"] .dsm-soon, html[data-scheme="dark"] .dsm-soon { color: #fcd34d; background: #3a2c14; }',
    'html[data-theme="dark"] .dsm-tx small, html[data-bs-theme="dark"] .dsm-tx small, html[data-scheme="dark"] .dsm-tx small { color: #9aa6b8; }',
    'html[data-theme="dark"] .dsm-go, html[data-bs-theme="dark"] .dsm-go, html[data-scheme="dark"] .dsm-go { color: #5b6678; }',
    'html[data-theme="dark"] a.dsm-item:hover .dsm-go, html[data-theme="dark"] .dsm-admin, html[data-theme="dark"] .dsm-here, html[data-bs-theme="dark"] a.dsm-item:hover .dsm-go, html[data-bs-theme="dark"] .dsm-admin, html[data-bs-theme="dark"] .dsm-here, html[data-scheme="dark"] a.dsm-item:hover .dsm-go, html[data-scheme="dark"] .dsm-admin, html[data-scheme="dark"] .dsm-here { color: #a5b4fc !important; }',
    'html[data-theme="dark"] .dsm-item.is-current, html[data-bs-theme="dark"] .dsm-item.is-current, html[data-scheme="dark"] .dsm-item.is-current { background: linear-gradient(90deg, #232a3d, #1b212b); }',
    'html[data-theme="dark"] .dsm-here, html[data-bs-theme="dark"] .dsm-here, html[data-scheme="dark"] .dsm-here { background: transparent; }',
    'html[data-theme="dark"] .dsm-req, html[data-bs-theme="dark"] .dsm-req, html[data-scheme="dark"] .dsm-req { border-color: #4a3a1a; background: linear-gradient(135deg, #2a2214, #221c12); }',
    'html[data-theme="dark"] .dsm-req:hover, html[data-bs-theme="dark"] .dsm-req:hover, html[data-scheme="dark"] .dsm-req:hover { border-color: #a16207; box-shadow: none; }',
    'html[data-theme="dark"] .dsm-req .dsm-ic, html[data-bs-theme="dark"] .dsm-req .dsm-ic, html[data-scheme="dark"] .dsm-req .dsm-ic { --dsm-bg: #4a3a1a; --dsm-fg: #fcd34d; }',
    'html[data-theme="dark"] .dsm-req:hover .dsm-go, html[data-bs-theme="dark"] .dsm-req:hover .dsm-go, html[data-scheme="dark"] .dsm-req:hover .dsm-go { color: #fcd34d; }',
    'html[data-theme="dark"] .dsm-foot, html[data-bs-theme="dark"] .dsm-foot, html[data-scheme="dark"] .dsm-foot { background: #1b212b; border-top-color: #2a3240; color: #7f8da1; }',
    'html[data-theme="dark"] .dsm-about, html[data-bs-theme="dark"] .dsm-about, html[data-scheme="dark"] .dsm-about { background: #10151e; border-color: #2a3240; color: #e6ebf3; }',
    'html[data-theme="dark"] .dsm-about:hover, html[data-bs-theme="dark"] .dsm-about:hover, html[data-scheme="dark"] .dsm-about:hover { background: #222a36; }',
    'html[data-theme="dark"] .dsm-about .bi-shield-check, html[data-bs-theme="dark"] .dsm-about .bi-shield-check, html[data-scheme="dark"] .dsm-about .bi-shield-check { color: #f0a3b0; }',
    'html[data-theme="warm"] .dsm-panel { background: #ede6d8; color: #2f281f; }',
    'html[data-theme="warm"] .dsm-sec { color: #7a6e5f; }',
    'html[data-theme="warm"] .dsm-group { background: #f9f3e8; border-color: #e5dccb; }',
    'html[data-theme="warm"] .dsm-item, html[data-theme="warm"] .dsm-req { color: #2f281f !important; }',
    'html[data-theme="warm"] .dsm-item + .dsm-item { border-top-color: #ece3d3; }',
    'html[data-theme="warm"] a.dsm-item:hover, html[data-theme="warm"] a.dsm-item:focus-visible { background: #f2ebde; }',
    'html[data-theme="warm"] .dsm-tx small { color: #7a6e5f; }',
    'html[data-theme="warm"] .dsm-item.is-current { background: linear-gradient(90deg, #efe7d8, #f9f3e8); }',
    'html[data-theme="warm"] .dsm-here { background: #f9f3e8; }',
    'html[data-theme="warm"] .dsm-foot { background: #f9f3e8; border-top-color: #e5dccb; color: #8f8372; }',
    // ===== 1.8.0 หน้าตาใหม่ =====
    '.dsm-panel { width: min(380px, 92vw); }',
    '.dsm-title { font-size: 1.1rem; }',
    '.dsm-body { padding: 0 14px 18px; }',
    '.dsm-search { position: sticky; top: 0; z-index: 2; margin: 0 -14px; padding: 12px 14px 8px; background: #f4f6fb; }',
    '.dsm-search > i { position: absolute; left: 28px; top: 50%; margin-top: 2px; transform: translateY(-50%); color: #94a3b8; pointer-events: none; }',
    '.dsm-q { width: 100%; height: 42px; border: 1px solid #dbe2ee; border-radius: 12px; background: #fff; color: inherit; font: inherit; font-size: .92rem; padding: 0 12px 0 38px; outline: none; -webkit-appearance: none; }',
    '.dsm-q:focus { border-color: var(--dsm-accent); box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsm-accent) 22%, transparent); }',
    '.dsm-none { text-align: center; color: #94a3b8; font-size: .88rem; padding: 28px 0; }',
    '.dsm-sec { margin: 18px 4px 8px; font-size: .72rem; font-weight: 700; letter-spacing: .04em; color: #7b8799; }',
    '.dsm-group { border-radius: 18px; border-color: #e3e9f2; box-shadow: 0 1px 2px rgba(15,23,42,.04), 0 4px 14px rgba(15,23,42,.04); }',
    '.dsm-item, .dsm-req { padding: 12px 14px; min-height: 64px; }',
    '.dsm-tx b { font-size: .95rem; line-height: 1.35; }',
    '.dsm-tx small { font-size: .78rem; line-height: 1.35; display: -webkit-box; -webkit-line-clamp: 1; -webkit-box-orient: vertical; overflow: hidden; }',
    '.dsm-code { font-size: .64rem; padding: 0 5px; margin-right: 6px; }',
    '.dsm-item.is-current { background: color-mix(in srgb, var(--dsm-accent) 9%, #fff); box-shadow: inset 4px 0 0 var(--dsm-accent); min-height: 74px; }',
    '.dsm-item.is-current .dsm-tx b { font-size: 1rem; }',
    '.dsm-item.is-current .dsm-tx small { color: var(--dsm-accent); font-weight: 600; }',
    '.dsm-item.is-current .dsm-ic { width: 46px; height: 46px; border-radius: 14px; font-size: 1.3rem; }',
    '.dsm-here { background: var(--dsm-accent); color: #fff; border-color: transparent; padding: 2px 11px; }',
    '.dsm-acts { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-bottom: 6px; }',
    '.dsm-act { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 9px 4px 8px; border: 1px solid #e2e8f0; border-radius: 14px; background: #f8fafc; color: #0f172a; font: inherit; cursor: pointer; transition: background .15s, border-color .15s; }',
    '.dsm-act:hover, .dsm-act:focus-visible { background: #eff6ff; border-color: #bfdbfe; outline: none; }',
    '.dsm-act > i { font-size: 1.25rem; line-height: 1; }',
    '.dsm-act .bi-line { color: #06c755; } .dsm-act .bi-shield-check { color: var(--dsm-accent); } .dsm-act .bi-star-fill { color: #e3a008; }',
    '.dsm-act > span { font-size: .68rem; line-height: 1.3; text-align: center; color: #475569; font-weight: 600; }',
    '.dsm-grip { display: none; }',
    // 1.9.0 มือถือ: แผงงอกลงมาจากปุ่มที่กด (ไม่ขึ้นจากขอบล่าง) ; ปิด = หดกลับเข้าปุ่ม ; ปัดขีดล่าง/หัวแผงขึ้นเพื่อปิด
    '@media (max-width: 560px) {',
    '  .dsm-panel { top: var(--dsm-top, calc(64px + env(safe-area-inset-top, 0px))); bottom: auto; left: 10px; right: 10px; width: auto;',
    '    max-height: calc(100dvh - var(--dsm-top, calc(64px + env(safe-area-inset-top, 0px))) - 12px - env(safe-area-inset-bottom, 0px));',
    '    border-radius: 22px; overflow: hidden; box-shadow: 0 18px 44px rgba(15,23,42,.38);',
    '    transform-origin: var(--dsm-ox, 90%) 0; transform: translateY(-12px) scale(.86); opacity: 0;',
    '    transition: transform .2s cubic-bezier(.4,0,1,1), opacity .16s, visibility 0s .2s; }',
    '  html.dsm-open .dsm-panel { transform: none; opacity: 1; transition: transform .24s cubic-bezier(.2,.9,.3,1.1), opacity .16s; }',
    '  .dsm-panel.dsm-drag { transition: none !important; }',
    '  .dsm-body { min-height: 0; }',
    '  .dsm-head { padding-top: 16px; touch-action: none; }',
    '  .dsm-foot { padding-bottom: 4px; }',
    '  .dsm-grip { display: flex; flex: none; justify-content: center; align-items: center; height: 26px; cursor: grab; touch-action: none; }',
    '  .dsm-grip::before { content: ""; width: 42px; height: 5px; border-radius: 5px; background: #cbd5e1; }',
    '  html[data-theme="dark"] .dsm-grip::before, html[data-bs-theme="dark"] .dsm-grip::before, html[data-scheme="dark"] .dsm-grip::before { background: #475569; }',
    '}',
    '@media (prefers-reduced-motion: reduce) { .dsm-panel, html.dsm-open .dsm-panel, .dsm-scrim { transition: none !important; } }',
    'html[data-theme="dark"] .dsm-search, html[data-bs-theme="dark"] .dsm-search, html[data-scheme="dark"] .dsm-search { background: #10151e; }',
    'html[data-theme="dark"] .dsm-q, html[data-bs-theme="dark"] .dsm-q, html[data-scheme="dark"] .dsm-q { background: #1b212b; border-color: #2a3240; }',
    'html[data-theme="dark"] .dsm-act, html[data-bs-theme="dark"] .dsm-act, html[data-scheme="dark"] .dsm-act { background: #10151e; border-color: #2a3240; color: #e6ebf3; }',
    'html[data-theme="dark"] .dsm-act > span, html[data-bs-theme="dark"] .dsm-act > span, html[data-scheme="dark"] .dsm-act > span { color: #b6c0cf; }',
    'html[data-theme="dark"] .dsm-item.is-current, html[data-bs-theme="dark"] .dsm-item.is-current, html[data-scheme="dark"] .dsm-item.is-current { background: color-mix(in srgb, var(--dsm-accent) 18%, #1b212b); }',
    'html[data-theme="warm"] .dsm-search { background: #ede6d8; }',
    '@media print { .dsm-root, .dsm-fab, [data-sysmenu] { display: none !important; } }'
  ].join('\n');

  function codeOf(s) {
    var c = s.code != null && s.code !== '' ? s.code : (CODES[s.id] || String(s.id || '').toUpperCase());
    return c === '-' ? '' : String(c).slice(0, 6);
  }
  function codeHtml(s) { var c = codeOf(s); return c ? '<span class="dsm-code">' + esc(c) + '</span>' : ''; }
  function itemHtml(s, tone, current) {
    if (current) {
      return '<div class="dsm-item is-current dsm-' + tone + '" aria-current="page">' +
        '<span class="dsm-ic"><i class="bi ' + esc(s.icon) + '"></i></span>' +
        '<span class="dsm-tx"><b>' + codeHtml(s) + esc(s.name) + '</b><small>คุณอยู่ที่ระบบนี้</small></span>' +
        '<span class="dsm-here">ใช้อยู่</span></div>';
    }
    if (s.soon) {
      return '<div class="dsm-item is-soon dsm-' + tone + '">' +
        '<span class="dsm-ic"><i class="bi ' + esc(s.icon) + '"></i></span>' +
        '<span class="dsm-tx"><b>' + codeHtml(s) + esc(s.name) + '</b><small>' + esc(s.desc) + '</small></span>' +
        '<span class="dsm-soon">เร็ว ๆ นี้</span></div>';
    }
    return '<a class="dsm-item dsm-' + tone + '" href="' + esc(s.url) + '" target="_blank" rel="noopener">' +
      '<span class="dsm-ic"><i class="bi ' + esc(s.icon) + '"></i></span>' +
      '<span class="dsm-tx"><b>' + codeHtml(s) + esc(s.name) + '</b><small>' + esc(s.desc) + '</small></span>' +
      '<i class="bi bi-arrow-up-right dsm-go" aria-hidden="true"></i></a>';
  }

  // ===== ข้อมูลที่แสดง: รายการสำรองในไฟล์ -> แทนด้วยชีต (ผ่านแคชในเครื่อง) =====
  var DATA = {
    groups: GROUPS.map(function (g) { return { id: g.id, name: g.name, tone: g.tone }; }),
    systems: SYSTEMS.slice(), request: REQUEST
  };
  var okUrl = function (u) { return /^https:\/\/[^\s"'<>]+$/.test(String(u || '')); };
  // รับได้ทั้ง "bi-xxx" และ "bi bi-xxx" (คัดลอกมาจากหน้า Bootstrap Icons)
  var okIcon = function (i) { i = String(i || '').trim().replace(/^bi\s+/, ''); return /^bi-[a-z0-9-]+$/.test(i) ? i : 'bi-app'; };

  function bodyHtml() {
    var toneOf = {}; DATA.groups.forEach(function (g) { toneOf[g.id] = g.tone; });
    var cur = null; DATA.systems.forEach(function (s) { if (s.id === CURRENT) cur = s; });
    // สำรอง: รหัสในชีตไม่ตรงกับ data-current (เช่น EMS ส่ง "dss" แต่ชีตใช้ "ems") -> จับคู่จากโดเมนของลิงก์ที่ตรงกับหน้านี้
    if (!cur && CURRENT) { var hs = location.hostname; DATA.systems.forEach(function (s) { if (!cur && !s.soon) { try { if (hs && new URL(s.url).hostname === hs) cur = s; } catch (e) {} } }); }
    var h = '<div class="dsm-search"><i class="bi bi-search" aria-hidden="true"></i><input type="search" class="dsm-q" placeholder="ค้นหาระบบ เช่น ลา เช็กชื่อ หนังสือ" aria-label="ค้นหาระบบ" autocomplete="off"></div>';
    if (cur) h += '<div class="dsm-sec">กำลังใช้งาน</div><div class="dsm-group">' + itemHtml(cur, toneOf[cur.group] || 'indigo', true) + '</div>';
    DATA.groups.forEach(function (g) {
      var list = DATA.systems.filter(function (s) { return s.group === g.id && s !== cur && shown(s); });
      if (!list.length) return;
      h += '<div class="dsm-sec">' + esc(g.name) + '</div><div class="dsm-group">' +
        list.map(function (s) { return itemHtml(s, g.tone, false); }).join('') + '</div>';
    });
    h += '<div class="dsm-none" hidden>ไม่พบระบบที่ค้นหา</div>';
    var R = DATA.request;
    if (R && okUrl(R.url)) {
      h += '<a class="dsm-req" href="' + esc(R.url) + '" target="_blank" rel="noopener">' +
        '<span class="dsm-ic"><i class="bi ' + esc(okIcon(R.icon)) + '"></i></span>' +
        '<span class="dsm-tx"><b>' + esc(R.name) + '</b><small>' + esc(R.desc) + '</small></span>' +
        '<i class="bi bi-chevron-right dsm-go" aria-hidden="true"></i></a>';
    }
    return h;
  }
  function subText() { return DATA.systems.filter(function (s) { return !s.soon && shown(s); }).length + ' ระบบ · ทีม DSDS'; }
  // ปุ่มกล่อง "เกี่ยวกับ/ติดต่องาน DSDS" (about.js โหลดตอนกดครั้งแรก) — ทุกระบบได้กล่องเดียวกันโดยไม่ต้องแก้ระบบ
  function footHtml() {
    return '<div class="dsm-acts"><button type="button" class="dsm-act" data-dsds-about-load><i class="bi bi-line" aria-hidden="true"></i><span>ติดต่อทีมงาน<br>ขอความช่วยเหลือ</span></button>' +
      '<button type="button" class="dsm-act" data-dsds-privacy-load><i class="bi bi-shield-check" aria-hidden="true"></i><span>ความเป็นส่วนตัว<br>และข้อมูล</span></button>' +
      (opt('survey', '') === 'off' ? '' : '<button type="button" class="dsm-act" data-dsds-survey-load><i class="bi bi-star-fill" aria-hidden="true"></i><span>ให้ดาวระบบนี้<br>ความพึงพอใจ</span></button>') + '</div>' + (ADMIN ? '<a class="dsm-admin" href="' + SHEET_EDIT + '" target="_blank" rel="noopener"><i class="bi bi-pencil-square"></i>จัดการรายการระบบ (Google Sheet)</a>'
                 : 'ลิงก์ทุกระบบเปิดในแท็บใหม่');
  }
  var ABOUT_SRC = (me && me.src ? me.src.replace(/sysmenu\.js(\?.*)?$/, 'about.js') : '') || 'https://pcschool-dev.github.io/dsds/about.js';
  var aboutQ = null;
  function withAbout(fn, fail) {
    if (window.DSDSAbout) { fn(window.DSDSAbout); return; }
    if (aboutQ) { aboutQ.push(fn); return; }
    aboutQ = [fn];
    var sc = document.createElement('script'); sc.src = ABOUT_SRC + '?v=' + Math.floor(Date.now() / 36e5);   // แคชได้ชั่วโมงละครั้ง
    sc.onload = function () { var q = aboutQ || []; aboutQ = null; if (window.DSDSAbout) q.forEach(function (f) { f(window.DSDSAbout); }); };
    sc.onerror = function () { aboutQ = null; if (fail) fail(); };
    document.head.appendChild(sc);
  }
  function openAbout() {
    withAbout(function (A) { A.open(); }, function () { window.open('https://pcschool-dev.github.io/dsds/line.html', '_blank', 'noopener'); });
  }
  // ===== ความเป็นส่วนตัวและข้อมูล (privacy.js โหลดเมื่อต้องใช้ : ไม่อ่านฐานข้อมูลใด จำการกดรับทราบไว้ในเครื่อง) =====
  var PRIV_SRC = (me && me.src ? me.src.replace(/sysmenu\.js(\?.*)?$/, 'privacy.js') : '') || 'https://pcschool-dev.github.io/dsds/privacy.js';
  var PRIV_VER = '2569-1';   // ต้องตรงกับ VERSION ใน privacy.js (ใช้เช็คในเครื่องก่อน จะได้ไม่โหลดไฟล์ถ้าเคยกดรับทราบแล้ว)
  var privQ = null;
  function withPrivacy(fn, fail) {
    if (window.DSDSPrivacy) { fn(window.DSDSPrivacy); return; }
    if (privQ) { privQ.push(fn); return; }
    privQ = [fn];
    var sc = document.createElement('script'); sc.src = PRIV_SRC + '?v=' + Math.floor(Date.now() / 36e5);
    sc.onload = function () { var q = privQ || []; privQ = null; if (window.DSDSPrivacy) q.forEach(function (f) { f(window.DSDSPrivacy); }); };
    sc.onerror = function () { privQ = null; if (fail) fail(); };
    document.head.appendChild(sc);
  }
  function openPrivacy() {
    withPrivacy(function (P) { P.open(CURRENT); }, function () { window.open('https://pcschool-dev.github.io/dsds/privacy.html', '_blank', 'noopener'); });
  }
  // การ์ดแจ้งครั้งแรก: รอให้หน้าสโลแกนหายก่อน แล้วค่อยโชว์ (ไม่ทับกัน)
  function privacyNotice() {
    if (opt('privacy', '') === 'off') return;
    var k = null; try { k = localStorage.getItem('dsds.pdpa.' + (CURRENT || '_')); } catch (e) { return; }
    if (k === PRIV_VER) return;
    var tries = 0;
    (function wait() {
      if (document.querySelector('.dsa-splash') && tries++ < 20) { setTimeout(wait, 500); return; }
      withPrivacy(function (P) { P.notice(CURRENT); });
    })();
  }
  // ===== แบบประเมินการใช้งาน: นับวันที่เปิดระบบ (เครื่องนี้) -> ครบ 3 วัน + รับทราบการแจ้งข้อมูลแล้ว + ถึงรอบ -> โหลด survey.js =====
  var SURVEY_SRC = (me && me.src ? me.src.replace(/sysmenu\.js(\?.*)?$/, 'survey.js') : '') || 'https://pcschool-dev.github.io/dsds/survey.js';
  function surveyCheck() {
    if (opt('survey', '') === 'off') return;
    var id = CURRENT || '_', d = new Date(), t = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(), u, nx;
    try {
      u = JSON.parse(localStorage.getItem('dsds.use.' + id) || 'null') || { n: 0 };
      if (u.d !== t) { u.d = t; u.n = (u.n || 0) + 1; localStorage.setItem('dsds.use.' + id, JSON.stringify(u)); }
      if (opt('privacy', '') !== 'off' && localStorage.getItem('dsds.pdpa.' + id) !== PRIV_VER) return;
      nx = (JSON.parse(localStorage.getItem('dsds.survey.' + id) || 'null') || {}).next || 0;
      var first = (JSON.parse(localStorage.getItem('dsds.survey.cfg') || 'null') || {}).first;   // ค่าตั้งจากหน้าแอดมิน (survey.js จำไว้)
      first = first >= 0 ? first : 3;
    } catch (e) { return; }
    if (u.n < first || nx > Date.now()) return;
    setTimeout(function () {
      if (window.DSDSSurvey) { window.DSDSSurvey.maybe(id, AUDIENCE); return; }
      var sc = document.createElement('script'); sc.src = SURVEY_SRC + '?v=' + Math.floor(Date.now() / 36e5);
      sc.onload = function () { if (window.DSDSSurvey) window.DSDSSurvey.maybe(id, AUDIENCE); };
      document.head.appendChild(sc);
    }, 20000);   // ให้ผู้ใช้เริ่มงานก่อน ไม่ถามทันทีที่เปิด
  }
  // 1.7.0 ปุ่ม "ให้ดาวระบบนี้" ท้ายแผง: เปิดแบบประเมินเองได้ทุกเมื่อ (ไม่ต้องรอรอบ)
  function openSurvey() {
    var id = CURRENT || '_';
    function go() { if (window.DSDSSurvey) window.DSDSSurvey.open(id, AUDIENCE); }
    if (window.DSDSSurvey) { go(); return; }
    var sc = document.createElement('script'); sc.src = SURVEY_SRC + '?v=' + Math.floor(Date.now() / 36e5);
    sc.onload = go; document.head.appendChild(sc);
  }
  // หน้าสโลแกน DSDS: ครั้งแรกในรอบ 7 วัน (เช็กวันในเครื่องก่อน ไม่โหลด about.js ถ้าเคยเห็นแล้ว) ; force = หลังออกจากระบบ
  var SPLASH = opt('splash', '') !== 'off' && !(window.DSDS_ABOUT && window.DSDS_ABOUT.splash === false);
  var SPLASH_DAYS = Math.max(1, Number(opt('splash-days', '')) || 7);
  function splash(force) {
    if (!SPLASH && !force) return;
    var p = null; try { p = sessionStorage.getItem('dsds.splash.pending'); } catch (e) {}
    if (p) force = true;   // หน้าก่อนในแท็บนี้โชว์ไม่ครบ (เช่น ออกจากระบบแล้วโหลดหน้า login ใหม่) -> โชว์ต่อที่หน้านี้
    // เช็กความถี่ก่อน ไม่โหลด about.js ถ้ายังไม่ถึงรอบ (กติกาเดียวกับ about.js 1.1.0):
    // ปกติ 1 ครั้ง/7 วัน/เว็บ (data-splash-days เปลี่ยนได้) ; หลังออกจากระบบไม่เกิน 1 ครั้ง/วัน ; เบราว์เซอร์ในแอป LINE/FB/IG/TikTok ไม่แสดง
    if (!p) {
      if (/\bLine\/|FBAN|FBAV|FB_IAB|Instagram|BytedanceWebview|musical_ly|TikTok|MicroMessenger|KAKAOTALK/i.test(navigator.userAgent || '')) { disarm(); return; }
      var last = 0, d = new Date(), t = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
      try { last = Number(localStorage.getItem('dsds.splash.last')) || 0; if (!last && localStorage.getItem('dsds.splash.day') === t) last = Date.now(); } catch (e) {}
      if (Date.now() - last < (force ? 0.8 : SPLASH_DAYS) * 864e5) { if (force) disarm(); return; }
    }
    disarm();
    withAbout(function (A) { A.set({ splashDays: SPLASH_DAYS }); A.splash({ force: !!force }); });
  }

  // ===== สโลแกนหลังออกจากระบบ อัตโนมัติทุกระบบ (ไม่ต้องแก้โค้ดของระบบ) =====
  // กดปุ่ม/ลิงก์ "ออกจากระบบ" (หรือ id/class/onclick มีคำว่า logout/signout) -> เฝ้าดู 20 วิ
  //  - หน้า login โผล่มา (ช่องรหัสผ่าน/กล่องที่ id-class มี login เพิ่งมองเห็น หรือข้อความ "ออกจากระบบแล้ว") -> โชว์สโลแกน
  //  - หน้าโหลดใหม่/เปลี่ยนหน้า -> หน้าถัดไปในแท็บเดิมโชว์ (sessionStorage)
  //  - กด "ยกเลิก" ในกล่องยืนยัน / หมดเวลา -> ไม่โชว์
  // ปิดเฉพาะส่วนนี้: data-splash-logout="off" ; ระบบเรียก DSDSMenu.splash() เองก็ได้ ไม่โชว์ซ้ำ
  var LOGOUT_KEY = 'dsds.splash.logout', LOGOUT_MS = 20000, AUTO_LOGOUT = SPLASH && opt('splash-logout', '') !== 'off';
  var armAt = 0, armSeen = null, armObs = null, armTimer = null;
  var LOGIN_SEL = 'input[type=password], [id*=login i], [class*=login i], [id*=signin i], [class*=signin i]';
  function visible(el) { return !!(el && (el.offsetWidth || el.offsetHeight || el.getClientRects().length)) && getComputedStyle(el).visibility !== 'hidden'; }
  function loginVisibleNow() {
    var out = [];
    document.querySelectorAll(LOGIN_SEL).forEach(function (el) { if (!el.closest('.dsm-root, .dsa-splash') && visible(el)) out.push(el); });
    return out;
  }
  function disarm() {
    armAt = 0; armSeen = null;
    if (armObs) { armObs.disconnect(); armObs = null; }
    if (armTimer) { clearInterval(armTimer); armTimer = null; }
    try { sessionStorage.removeItem(LOGOUT_KEY); } catch (e) {}
  }
  function armCheck() {
    if (!armAt) return;
    if (Date.now() - armAt > LOGOUT_MS) { disarm(); return; }
    var hit = loginVisibleNow().some(function (el) { return armSeen.indexOf(el) < 0; });
    if (!hit) { var b = document.body && document.body.innerText || ''; hit = b.indexOf('ออกจากระบบแล้ว') >= 0 && armSeen.done !== true; }
    if (hit) splash(true);
  }
  function arm() {
    disarm();
    armAt = Date.now(); armSeen = loginVisibleNow();
    armSeen.done = ((document.body && document.body.innerText) || '').indexOf('ออกจากระบบแล้ว') >= 0;
    try { sessionStorage.setItem(LOGOUT_KEY, String(armAt)); } catch (e) {}
    if (window.MutationObserver) {
      var q = 0;
      armObs = new MutationObserver(function () { if (!q) { q = 1; setTimeout(function () { q = 0; armCheck(); }, 120); } });
      armObs.observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'style', 'hidden'] });
    }
    armTimer = setInterval(armCheck, 500);
  }
  function isLogoutEl(el) {
    if (el.closest('.dsm-root, .dsa-splash, .dsa-root')) return false;
    var key = [el.id, typeof el.className === 'string' ? el.className : '', el.getAttribute('onclick') || '', el.getAttribute('href') || '', el.getAttribute('data-action') || ''].join(' ');
    if (/log-?out|sign-?out/i.test(key)) return true;
    var tx = ((el.textContent || '') + ' ' + (el.getAttribute('title') || '') + ' ' + (el.getAttribute('aria-label') || '')).replace(/\s+/g, ' ').trim();
    return tx.length <= 40 && /ออกจากระบบ|ล็อกเอาต์|log ?out|sign ?out/i.test(tx) && !/ออกจากระบบแล้ว|อัตโนมัติ/.test(tx);
  }
  if (AUTO_LOGOUT) {
    document.addEventListener('click', function (e) {
      var t = e.target && e.target.closest ? e.target.closest('button, a, [role=button], [role=menuitem], .dropdown-item, input[type=button], input[type=submit]') : null;
      if (!t) return;
      if (isLogoutEl(t)) { arm(); return; }
      if (armAt && (t.closest('.swal2-cancel, .swal2-deny, .swal2-close, [data-bs-dismiss=modal]') || /^(ยกเลิก|ไม่|cancel)$/i.test((t.textContent || '').trim()))) disarm();
    }, true);
    document.addEventListener('keydown', function (e) { if (armAt && e.key === 'Escape') disarm(); }, true);
  }
  function logoutCarried() {   // หน้าก่อนในแท็บนี้เพิ่งกดออกจากระบบแล้วหน้าโหลดใหม่ -> โชว์ที่หน้านี้
    var v = null; try { v = Number(sessionStorage.getItem(LOGOUT_KEY)); sessionStorage.removeItem(LOGOUT_KEY); } catch (e) {}
    return AUTO_LOGOUT && v && Date.now() - v < LOGOUT_MS;
  }
  function panelHtml() {
    return '<div class="dsm-scrim" data-dsm-close></div>' +
      '<aside class="dsm-panel" id="dsmPanel" role="dialog" aria-modal="true" aria-labelledby="dsmTitle" aria-hidden="true">' +
      '<div class="dsm-head"><div class="dsm-logo"><img src="' + LOGO + '" alt="" onerror="this.parentNode.innerHTML=\'&lt;i class=&quot;bi bi-grid-3x3-gap-fill&quot;&gt;&lt;/i&gt;\'"></div>' +
      '<div class="dsm-htx"><div class="dsm-title" id="dsmTitle">ระบบของโรงเรียนปากช่อง</div>' +
      '<div class="dsm-sub">' + esc(subText()) + '</div></div>' +
      '<button type="button" class="dsm-close" data-dsm-close aria-label="ปิด"><i class="bi bi-x-lg"></i></button></div>' +
      '<div class="dsm-body">' + bodyHtml() + '</div>' +
      '<div class="dsm-foot">' + footHtml() + '</div>' +
      '<div class="dsm-grip" aria-hidden="true" title="ปัดขึ้นเพื่อปิด"></div></aside>';
  }
  function rerender() {
    if (!root) return;
    root.querySelector('.dsm-body').innerHTML = bodyHtml();
    root.querySelector('.dsm-sub').textContent = subText();
    root.querySelector('.dsm-foot').innerHTML = footHtml();
  }

  // ----- อ่านชีตผ่าน gviz (JSONP — ใช้ได้ในหน้าของ Apps Script ที่ fetch ข้ามโดเมนไม่ได้) -----
  var seq = 0;
  function loadSheet(name, done) {
    var cb = '__dsmSheet' + (++seq) + '_' + Date.now(), sc = document.createElement('script'), fin = false;
    function end(v) { if (fin) return; fin = true; try { delete window[cb]; } catch (e) { window[cb] = undefined; } if (sc.parentNode) sc.parentNode.removeChild(sc); done(v); }
    window[cb] = function (res) {
      try {
        if (!res || res.status === 'error' || !res.table) return end(null);
        var cols = res.table.cols.map(function (c) { return String(c.label || '').trim(); });
        end(res.table.rows.map(function (r) {
          var o = {}; cols.forEach(function (k, i) { var c = r.c && r.c[i]; o[k] = c && c.v != null ? c.v : ''; }); return o;
        }));
      } catch (e) { end(null); }
    };
    sc.onerror = function () { end(null); };
    setTimeout(function () { end(null); }, 8000);
    sc.src = 'https://docs.google.com/spreadsheets/d/' + SHEET_ID + '/gviz/tq?headers=1&tqx=responseHandler:' + cb + '&sheet=' + encodeURIComponent(name);
    document.head.appendChild(sc);
  }
  function fromSheet(rows, conf) {
    var list = (rows || []).map(function (r) {
      return { order: Number(r['ลำดับ']) || 9999, id: String(r['รหัส'] || '').trim(), group: String(r['กลุ่ม'] || '').trim() || 'อื่น ๆ',
        tone: TONES[String(r['สีกลุ่ม'] || '').trim()] || '', name: String(r['ชื่อระบบ'] || '').trim(), desc: String(r['คำอธิบาย'] || '').trim(),
        code: String(r['ชื่อย่อ'] || '').trim(), icon: okIcon(String(r['ไอคอน'] || '').trim()), url: String(r['ลิงก์'] || '').trim(), status: String(r['สถานะ'] || '').trim(), aud: audOf(r['ผู้ใช้']) };
    }).filter(function (s) { return s.name && s.status !== 'ซ่อน'; });
    list.forEach(function (s) { s.soon = s.status === 'เร็ว ๆ นี้' || s.status === 'เร็วๆนี้'; });
    list = list.filter(function (s) { return s.soon || okUrl(s.url); });
    if (!list.length) return null;
    list.sort(function (a, b) { return a.order - b.order; });
    var groups = [], seen = {}, cycle = ['indigo', 'teal', 'amber', 'slate', 'pink', 'sky'];
    list.forEach(function (s) {
      if (!seen[s.group]) { seen[s.group] = 1; groups.push({ id: s.group, name: s.group, tone: s.tone || cycle[groups.length % cycle.length] }); }
    });
    var kv = {}; (conf || []).forEach(function (r) { kv[String(r['หัวข้อ'] || '').trim()] = String(r['ค่า'] || '').trim(); });
    var req = { icon: REQUEST.icon, name: kv['ชื่อปุ่มขอพัฒนา'] || REQUEST.name, desc: kv['คำอธิบายปุ่มขอพัฒนา'] || REQUEST.desc,
      url: okUrl(kv['ลิงก์ปุ่มขอพัฒนา']) ? kv['ลิงก์ปุ่มขอพัฒนา'] : REQUEST.url };
    return { groups: groups, systems: list.map(function (s) {
      return { id: s.id, code: s.code, group: s.group, icon: s.icon, name: s.name, desc: s.desc, url: s.url, soon: s.soon, aud: s.aud };
    }), request: req };
  }
  function store(get, v) {
    try { if (get) return JSON.parse(localStorage.getItem(CACHE_KEY) || 'null'); localStorage.setItem(CACHE_KEY, JSON.stringify(v)); } catch (e) {}
    return null;
  }
  var loading = false, fetchedAt = 0;
  function refresh(force) {
    if (loading || (!force && Date.now() - fetchedAt < CACHE_TTL)) return;
    loading = true;
    loadSheet('ระบบ', function (rows) {
      loadSheet('ตั้งค่า', function (conf) {
        loading = false;
        var d = rows && fromSheet(rows, conf);
        if (!d) return;   // อ่านไม่ได้ -> คงรายการเดิม (แคช/สำรอง)
        fetchedAt = Date.now();
        DATA = d; store(false, { at: fetchedAt, data: d }); rerender();
      });
    });
  }
  (function () {
    var c = store(true);
    if (c && c.data && c.data.systems && c.data.systems.length) { DATA = c.data; fetchedAt = c.at || 0; }
  })();

  var root = null, lastOpener = null;
  function ensure() {
    if (root) return;
    if (!document.querySelector('link[href*="bootstrap-icons"]')) {
      var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = ICONS_CSS; document.head.appendChild(l);
    }
    var st = document.createElement('style'); st.id = 'dsm-style'; st.textContent = CSS; document.head.appendChild(st);
    root = document.createElement('div'); root.className = 'dsm-root'; root.innerHTML = panelHtml();
    document.body.appendChild(root);
  }
  function setExpanded(v) {
    document.querySelectorAll('[data-sysmenu], .dsm-fab').forEach(function (b) { b.setAttribute('aria-expanded', v ? 'true' : 'false'); });
  }
  // 1.8.1: ตามสกินของหน้า (EMS เปลี่ยนสีแถบบน .top ตอนรัน) — ทำทุกครั้งที่เปิดแผง ; เฉพาะ data-current=dss|ems หรือ data-skin="auto"
  function skinSync() {
    if (!root || opt('skin', '') === 'off') return;
    var rgb = null;
    function lumC(a) { var f = a.map(function (v) { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * f[0] + .7152 * f[1] + .0722 * f[2]; }
    // อ่านสีจาก css: rgb()/rgba() หรือ color(srgb r g b / a) (ที่ color-mix คืนมา) ; โปร่งใส/ขาวจัด = ข้าม
    function pc(str) {
      var hx = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(str || '');
      if (hx) { var t = hx[1].length === 3 ? hx[1].replace(/./g, '$&$&') : hx[1]; str = 'rgb(' + parseInt(t.slice(0, 2), 16) + ',' + parseInt(t.slice(2, 4), 16) + ',' + parseInt(t.slice(4), 16) + ')'; }
      var m = /rgba?\(\s*(\d+(?:\.\d+)?)[ ,]+(\d+(?:\.\d+)?)[ ,]+(\d+(?:\.\d+)?)(?:[ ,/]+([\d.]+%?))?/.exec(str), k = 1, a;
      if (!m) { m = /color\(\s*srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.]+%?))?/.exec(str); k = 255; }
      if (!m) return null;
      a = m[4] == null ? 1 : (/%$/.test(m[4]) ? parseFloat(m[4]) / 100 : +m[4]);
      var c = [m[1] * k, m[2] * k, m[3] * k];
      return a < .5 || lumC(c) > .5 ? null : c;
    }
    var tb = document.getElementById('topbar') || document.querySelector('nav.topbar, .topbar'), i, tp = document.querySelector('.top'), cs;
    if (tb) { cs = getComputedStyle(tb); rgb = pc(cs.backgroundColor) || pc(cs.backgroundImage); }
    if (!rgb) rgb = pc(getComputedStyle(document.documentElement).getPropertyValue('--brand').trim());
    // 1.8.4: ไม่มี #topbar/--brand -> ดูชิ้นที่อยู่บนสุดของหน้า (แถบหัวของระบบนั้น) ไล่ขึ้นหาพื้นทึบ
    if (!rgb) {
      var pe = document.elementFromPoint(Math.round(innerWidth * .3), 8);
      for (i = 0; pe && pe !== document.documentElement && i < 8 && !rgb; i++, pe = pe.parentElement) {
        if (pe.closest && pe.closest('.dsm-root')) break;
        cs = getComputedStyle(pe); rgb = pc(cs.backgroundColor) || pc(cs.backgroundImage);
        if (rgb && Math.max.apply(null, rgb) - Math.min.apply(null, rgb) < 25) rgb = null;   // เทา/ดำ/ขาวล้วน = พื้นหน้าเว็บ ไม่ใช่สีระบบ
      }
    }
    if (!rgb && tp) { cs = getComputedStyle(tp); rgb = pc(cs.backgroundColor) || pc(cs.backgroundImage); }
    if (!rgb) return;
    var h = document.documentElement, dark = h.getAttribute('data-theme') === 'dark' || h.getAttribute('data-bs-theme') === 'dark' || h.getAttribute('data-scheme') === 'dark';   // 1.8.5: EMS โหมดอัตโนมัติตั้งแค่ data-scheme
    function hex(a) { return '#' + a.map(function (v) { return ('0' + Math.max(0, Math.min(255, Math.round(v))).toString(16)).slice(-2); }).join(''); }
    function mix(a, b, t) { return a.map(function (v, k) { return v + (b[k] - v) * t; }); }
    function lum(a) { var f = a.map(function (v) { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * f[0] + .7152 * f[1] + .0722 * f[2]; }
    var acc = rgb.slice(), n = 0;
    if (dark) { while (lum(acc) < .25 && n++ < 12) acc = mix(acc, [255, 255, 255], .12); }
    else { while (lum(acc) > .16 && n++ < 12) acc = mix(acc, [0, 0, 0], .12); }
    var from = mix(rgb, [0, 0, 0], .18), to = mix(rgb, [255, 255, 255], .14);
    root.style.setProperty('--dsm-grad', 'linear-gradient(135deg, ' + hex(from) + ' 0%, ' + hex(rgb) + ' 55%, ' + hex(to) + ' 130%)');
    root.style.setProperty('--dsm-accent', hex(acc));
  }
  // 1.9.0: วางแผงใต้ปุ่มที่กด + ให้หดเข้าจุดกึ่งกลางปุ่ม (เฉพาะจอแคบ)
  function placeFrom(opener) {
    var p = root && root.querySelector('.dsm-panel');
    if (!p) return;
    p.style.removeProperty('--dsm-top'); p.style.removeProperty('--dsm-ox');
    if (!window.matchMedia || !window.matchMedia('(max-width: 560px)').matches) return;
    var r = opener && opener.getBoundingClientRect ? opener.getBoundingClientRect() : null;
    if (!r || !r.width || r.top > window.innerHeight * .45) return;   // ปุ่มอยู่ล่างจอ/มองไม่เห็น -> ใช้ค่าเริ่มต้น
    var top = Math.max(8, Math.min(r.bottom + 8, window.innerHeight * .4));
    var w = window.innerWidth - 20, ox = Math.max(8, Math.min(w - 8, r.left + r.width / 2 - 10));
    p.style.setProperty('--dsm-top', Math.round(top) + 'px');
    p.style.setProperty('--dsm-ox', Math.round(ox) + 'px');
  }
  // 1.9.0: ลากหัวแผง/ขีดล่างขึ้นเพื่อปิด ; ลากไม่ถึง -> เด้งกลับ
  function bindDrag() {
    var p = root.querySelector('.dsm-panel'), y0 = null, t0 = 0, dy = 0;
    function narrow() { return window.matchMedia && window.matchMedia('(max-width: 560px)').matches; }
    function start(e) {
      if (!narrow() || (e.button != null && e.button !== 0)) return;
      if (e.target.closest && e.target.closest('button, a, input')) return;
      y0 = e.clientY; t0 = Date.now(); dy = 0;
      p.classList.add('dsm-drag');
      try { e.currentTarget.setPointerCapture(e.pointerId); } catch (x) {}
    }
    function move(e) {
      if (y0 == null) return;
      dy = e.clientY - y0;
      var d = dy < 0 ? dy : dy / 6;   // ลงได้นิดเดียว (ยางยืด)
      p.style.transform = 'translateY(' + d + 'px)';
      p.style.opacity = dy < 0 ? String(Math.max(.35, 1 + dy / 400)) : '';
    }
    function end() {
      if (y0 == null) return;
      var v = dy / Math.max(1, Date.now() - t0);
      y0 = null;
      p.classList.remove('dsm-drag');
      p.style.transform = ''; p.style.opacity = '';
      if (dy < -70 || (dy < -20 && v < -.5)) close();
    }
    [p.querySelector('.dsm-head'), p.querySelector('.dsm-grip')].forEach(function (el) {
      if (!el || !window.PointerEvent) return;
      el.addEventListener('pointerdown', start);
      el.addEventListener('pointermove', move);
      el.addEventListener('pointerup', end);
      el.addEventListener('pointercancel', end);
    });
  }
  function open(opener) {
    ensure();
    if (!root.__dsmDrag) { root.__dsmDrag = 1; bindDrag(); }
    skinSync();
    placeFrom(opener);
    lastOpener = opener || document.activeElement;
    document.documentElement.classList.add('dsm-open');
    refresh(false);
    root.querySelector('.dsm-panel').setAttribute('aria-hidden', 'false');
    setExpanded(true);
    setTimeout(function () { var c = root.querySelector('.dsm-close'); if (c) c.focus(); }, 50);
  }
  function close() {
    if (!root || !document.documentElement.classList.contains('dsm-open')) return;
    document.documentElement.classList.remove('dsm-open');
    root.querySelector('.dsm-panel').setAttribute('aria-hidden', 'true');
    setExpanded(false);
    if (lastOpener && lastOpener.focus) { try { lastOpener.focus(); } catch (e) {} }
  }

  // กดปุ่มที่มี data-sysmenu (รวมปุ่มที่หน้าเว็บสร้างทีหลัง) / ปุ่มปิด / พื้นมืด
  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target : null;
    if (!t) return;
    var b = t.closest('[data-sysmenu], .dsm-fab');
    if (b) { e.preventDefault(); open(b); return; }
    if (t.closest('[data-dsds-about-load]')) { e.preventDefault(); close(); openAbout(); return; }
    if (t.closest('[data-dsds-privacy-load]')) { e.preventDefault(); close(); openPrivacy(); return; }
    if (t.closest('[data-dsds-survey-load]')) { e.preventDefault(); close(); openSurvey(); return; }
    if (t.closest('[data-dsm-close]')) { e.preventDefault(); close(); }
  });
  document.addEventListener('input', function (e) {
    var q = e.target && e.target.classList && e.target.classList.contains('dsm-q') ? e.target : null;
    if (!q || !root) return;
    var k = q.value.trim().toLowerCase(), any = false, body = root.querySelector('.dsm-body');
    body.querySelectorAll('.dsm-group').forEach(function (g) {
      var n = 0;
      g.querySelectorAll('.dsm-item').forEach(function (it) { var ok = !k || it.textContent.toLowerCase().indexOf(k) > -1; it.hidden = !ok; if (ok) n++; });
      g.hidden = !n; if (g.previousElementSibling) g.previousElementSibling.hidden = !n; if (n) any = true;
    });
    var none = body.querySelector('.dsm-none'); if (none) none.hidden = any || !k;
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });

  function init() {
    ensure();
    splash(logoutCarried());
    setTimeout(privacyNotice, 1200);
    surveyCheck();
    refresh(false);
    document.querySelectorAll('[data-sysmenu]').forEach(function (b) {
      b.setAttribute('aria-controls', 'dsmPanel'); b.setAttribute('aria-expanded', 'false');
      if (!b.getAttribute('aria-label')) b.setAttribute('aria-label', 'ระบบอื่นของโรงเรียน');
    });
    if (FAB !== 'off' && !document.querySelector('[data-sysmenu]')) {
      var f = document.createElement('button');
      f.type = 'button'; f.className = 'dsm-fab dsm-root ' + (/^(top|bottom)-(left|right)$/.test(FAB) ? FAB : 'top-right');
      f.title = 'ระบบอื่นของโรงเรียน'; f.setAttribute('aria-label', 'ระบบอื่นของโรงเรียน');
      f.setAttribute('aria-controls', 'dsmPanel'); f.setAttribute('aria-expanded', 'false');
      f.innerHTML = '<i class="bi bi-list"></i>';
      document.body.appendChild(f);
    }
  }

  window.DSDSMenu = {
    open: function () { open(); }, close: close, refresh: function () { refresh(true); },
    setAdmin: function (v) { ADMIN = !!v; rerender(); },
    survey: openSurvey,
    setAudience: function (v) { AUDIENCE = audOf(v); rerender(); },
    about: openAbout, privacy: openPrivacy, splash: function () { splash(true); },
    get systems() { return DATA.systems.slice(); }, version: '1.9.0'
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
