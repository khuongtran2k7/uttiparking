/* =========================================================
   TÌM KIẾM CHỨC NĂNG & DỮ LIỆU - UTT PARKING
   ========================================================= */
(function () {
    const PAGES = [
        { title: 'Trang chủ', desc: 'Giới thiệu & tổng quan bãi đỗ', href: 'index.html', icon: 'fa-house',
          keywords: 'trang chu home gioi thieu dashboard' },
        { title: 'Quản lý xe vào / ra', desc: 'Check-in, check-out, thẻ RFID, tính phí', href: 'checkin-checkout.html', icon: 'fa-car-side',
          keywords: 'xe vao ra checkin checkout the rfid bien so gui xe lay xe quet the' },
        { title: 'Sơ đồ bãi đỗ', desc: 'Khu A/B, chỗ trống, đặt trước & bảo trì', href: 'map.html', icon: 'fa-map-location-dot',
          keywords: 'so do bai do map khu vuc cho trong slot khu a khu b' },
        { title: 'Đăng ký vé tháng', desc: 'Đăng ký, duyệt, gia hạn, in phiếu vé tháng', href: 'tickets.html', icon: 'fa-ticket',
          keywords: 've thang dang ky gia han duyet ticket' },
        { title: 'Phương tiện sinh viên', desc: 'Hồ sơ xe, biển số, sinh viên', href: 'vehicles.html', icon: 'fa-motorcycle',
          keywords: 'phuong tien sinh vien xe may bien so ho so mssv' },
        { title: 'Thống kê & Doanh thu', desc: 'Biểu đồ lưu lượng, doanh thu & xuất CSV', href: 'reports.html', icon: 'fa-chart-line',
          keywords: 'thong ke doanh thu bao cao report bieu do luu luong tien csv' },
        { title: 'Cấu hình hệ thống', desc: 'Biểu phí, sức chứa, danh sách đen, sao lưu', href: 'settings.html', icon: 'fa-gear',
          keywords: 'cai dat setting bieu phi gia suc chua cau hinh blacklist pin sao luu' },
        { title: 'Hướng dẫn & Đánh giá', desc: 'Video hướng dẫn, FAQ, góp ý & Admin', href: 'nguoidung.html', icon: 'fa-circle-question',
          keywords: 'huong dan danh gia gop y bao loi faq video khao sat admin support' }
    ];

    const savedTheme = localStorage.getItem('utt-theme');
    if (savedTheme === 'dark' || savedTheme === 'light') {
        document.documentElement.setAttribute('data-theme', savedTheme);
        const btn = document.getElementById('themeToggle');
        if (btn) btn.innerHTML = savedTheme === 'dark' ? '<i class="fa-regular fa-sun"></i>' : '<i class="fa-regular fa-moon"></i>';
    }

    const nameEl = document.querySelector('.sidebar-footer .name');
    if (nameEl && !nameEl.textContent.trim()) nameEl.textContent = 'Khương Đức Thắng';

    const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').trim();
    const esc = s => String(s ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
    const loadJson = (k, fb) => { try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch { return fb; } };

    const input = document.querySelector('.search-box input');
    if (!input) return;
    const box = input.closest('.search-box');
    const current = location.pathname.split('/').pop() || 'index.html';

    input.placeholder = 'Tìm chức năng, biển số, UID... (nhấn /)';
    input.setAttribute('autocomplete', 'off');

    const style = document.createElement('style');
    style.textContent = `
        .search-results{position:absolute;top:calc(100% + 8px);left:0;right:0;background:var(--bg-card);
            border:1px solid var(--border-color);border-radius:12px;box-shadow:var(--shadow-md);
            padding:6px;display:none;z-index:1100;max-height:360px;overflow-y:auto}
        .search-results.show{display:block}
        .search-results .grp{font-size:11px;font-weight:700;text-transform:uppercase;color:var(--text-secondary);
            padding:6px 10px 4px;letter-spacing:.4px}
        .search-results a{display:flex;align-items:center;gap:12px;padding:9px 12px;border-radius:8px;
            text-decoration:none;color:var(--text-primary)}
        .search-results a i{width:32px;height:32px;border-radius:8px;display:flex;align-items:center;
            justify-content:center;background:#e0e7ff;color:var(--utt-navy);font-size:14px;flex-shrink:0;position:static;transform:none}
        .search-results a .t{font-size:13.5px;font-weight:600}
        .search-results a .d{font-size:12px;color:var(--text-secondary)}
        .search-results a.active,.search-results a:hover{background:var(--bg-main)}
        .search-results a.active i,.search-results a:hover i{background:var(--utt-orange);color:#fff}
        .search-results .empty{padding:14px;text-align:center;font-size:13px;color:var(--text-secondary)}
        .search-results .here{margin-left:auto;font-size:11px;color:var(--text-secondary)}
    `;
    document.head.appendChild(style);

    const list = document.createElement('div');
    list.className = 'search-results';
    box.appendChild(list);

    let items = [], idx = -1;

    function collectData(n) {
        if (!n) return [];
        const out = [];
        loadJson('utt_cards_v1', []).forEach(c => {
            if (norm(`${c.uid} ${c.plate} ${c.owner}`).includes(n)) {
                out.push({ title: `${c.plate} · ${c.owner}`, desc: `Thẻ ${c.uid} (${c.locked ? 'Đã khóa' : c.type})`,
                    href: `checkin-checkout.html?uid=${encodeURIComponent(c.uid)}`, icon: 'fa-id-card', tag: 'Thẻ RFID' });
            }
        });
        loadJson('utt_tickets_v1', []).forEach(t => {
            if (norm(`${t.mssv} ${t.name} ${t.plate} ${t.uid}`).includes(n)) {
                out.push({ title: `${t.name} (${t.mssv})`, desc: `Vé tháng ${t.plate} · ${t.status}`,
                    href: `tickets.html?q=${encodeURIComponent(t.plate)}`, icon: 'fa-ticket', tag: 'Vé tháng' });
            }
        });
        return out.slice(0, 6);
    }

    function render(q) {
        const n = norm(q);
        const pageHits = PAGES.filter(p => !n || norm(p.title + ' ' + p.desc + ' ' + p.keywords).includes(n));
        const dataHits = collectData(n);
        items = [...pageHits, ...dataHits];
        idx = items.length && n ? 0 : -1;

        if (!items.length) {
            list.innerHTML = '<div class="empty">Không tìm thấy chức năng hoặc dữ liệu phù hợp</div>';
        } else {
            let html = '';
            if (pageHits.length) {
                html += '<div class="grp">Trang chức năng</div>' + pageHits.map((p, i) => `
                    <a href="${p.href}" data-i="${i}" class="${i === idx ? 'active' : ''}">
                        <i class="fa-solid ${p.icon}"></i>
                        <div><div class="t">${esc(p.title)}</div><div class="d">${esc(p.desc)}</div></div>
                        ${p.href === current ? '<span class="here">Đang xem</span>' : ''}
                    </a>`).join('');
            }
            if (dataHits.length) {
                html += '<div class="grp">Dữ liệu khớp</div>' + dataHits.map((d, j) => {
                    const i = pageHits.length + j;
                    return `<a href="${d.href}" data-i="${i}" class="${i === idx ? 'active' : ''}">
                        <i class="fa-solid ${d.icon}"></i>
                        <div><div class="t">${esc(d.title)}</div><div class="d">${esc(d.desc)}</div></div>
                        <span class="here">${esc(d.tag)}</span>
                    </a>`;
                }).join('');
            }
            list.innerHTML = html;
        }
        list.classList.add('show');
    }

    function highlight() {
        list.querySelectorAll('a').forEach((a, i) => a.classList.toggle('active', i === idx));
        const a = list.querySelector('a.active');
        if (a) a.scrollIntoView({ block: 'nearest' });
    }

    input.addEventListener('focus', () => render(input.value));
    input.addEventListener('input', () => render(input.value));
    input.addEventListener('keydown', e => {
        if (e.key === 'ArrowDown') { e.preventDefault(); if (items.length) { idx = (idx + 1) % items.length; highlight(); } }
        else if (e.key === 'ArrowUp') { e.preventDefault(); if (items.length) { idx = (idx - 1 + items.length) % items.length; highlight(); } }
        else if (e.key === 'Enter') { e.preventDefault(); const t = items[idx >= 0 ? idx : 0]; if (t) location.href = t.href; }
        else if (e.key === 'Escape') { list.classList.remove('show'); input.blur(); }
    });
    list.addEventListener('mousemove', e => { const a = e.target.closest('a'); if (a) { idx = +a.dataset.i; highlight(); } });
    document.addEventListener('click', e => { if (!box.contains(e.target)) list.classList.remove('show'); });
    document.addEventListener('keydown', e => {
        const typing = /input|textarea|select/i.test(document.activeElement.tagName);
        if ((e.key === '/' && !typing) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) {
            e.preventDefault(); input.focus();
        }
    });
})();
