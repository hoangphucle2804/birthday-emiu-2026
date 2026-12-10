/* =========================================================
   HỘP QUÀ CÔNG CHÚA 2026 — VOUCHER MODULE (Ngày 11 → 15/12)
   Thiết kế biên lai/vé VIP giấy kem + vết khuyết + răng cưa + barcode
   Hỗ trợ vẽ Canvas HD & lưu ảnh mượt trên iPad/iPhone Safari và PC
   ========================================================= */
(() => {
  if (window.EMIU_VOUCHER) return;

  const VOUCHERS = {
    11: {
      day: 11,
      badge: 'SHOPEE VIP · 11/12',
      title: 'Phiếu Mua Sắm Shopee',
      sub: 'Ngăn 11 · Tự do chốt đơn không cần xin',
      value: '200.000đ',
      icon: '🛍️',
      holder: 'Công chúa của anh',
      sponsor: 'Anh bao 100%',
      condition: 'Gửi ảnh này là chốt đơn ngay',
      expiry: '1 tuần (11/12 – 18/12/2026)',
      code: 'EMIU-1112-SHP200',
      note: 'Thích gì cứ bỏ giỏ hàng rồi đưa phiếu này cho anh thanh toán nha 🧡',
      bg1: '#7d1e0c',
      bg2: '#3d0c04',
      accent: '#ee4d2d',
      accentSoft: '#ffe7df',
      paper: '#fff9f4',
      ink: '#3a140c',
      muted: '#8c5345',
      stamp: 'ĐÃ DUYỆT · ANH BAO'
    },
    12: {
      day: 12,
      badge: 'FOODIE VIP · 12/12',
      title: 'Voucher Đặt Đồ Ăn',
      sub: 'Ngăn 12 · Thèm gì đặt nấy bất kỳ lúc nào',
      value: '150.000đ',
      icon: '🍜',
      holder: 'Công chúa của anh',
      sponsor: 'Anh bao 100%',
      condition: 'GrabFood / ShopeeFood / ăn vặt tùy chọn',
      expiry: '1 tuần (12/12 – 19/12/2026)',
      code: 'EMIU-1212-FOD150',
      note: 'Đói lúc nào cứ quẹt mã này, anh đặt ship tận nơi cho em liền 💚',
      bg1: '#073124',
      bg2: '#031a13',
      accent: '#117a59',
      accentSoft: '#dff5ec',
      paper: '#fdf7ee',
      ink: '#102e24',
      muted: '#4d7366',
      stamp: 'ĐÃ DUYỆT · ANH BAO'
    },
    13: {
      day: 13,
      badge: 'NGỦ SỚM VIP · 13/12',
      title: 'Lệnh Đi Ngủ Sớm',
      sub: 'Ngăn 13 · Quyền lực tuyệt đối của Công chúa',
      value: '1 LẦN',
      icon: '🌙',
      holder: 'Công chúa của anh',
      sponsor: 'Anh chấp hành 100%',
      condition: 'Bảo anh đi ngủ sớm vô điều kiện, không cãi',
      expiry: 'Không giới hạn thời hạn',
      code: 'EMIU-1312-SLEEP1',
      note: 'Hôm nào thấy anh thức khuya cứ rút thẻ này ra, anh ngoan ngoãn tắt máy ngủ liền 💜',
      bg1: '#261654',
      bg2: '#110829',
      accent: '#6f42c1',
      accentSoft: '#ede5ff',
      paper: '#faf7ff',
      ink: '#211345',
      muted: '#66558f',
      stamp: 'CHẤP HÀNH NGAY'
    },
    14: {
      day: 14,
      badge: 'CALL 24/7 · 14/12',
      title: 'Video Call Bất Kỳ Lúc Nào',
      sub: 'Ngăn 14 · Đường dây nóng riêng của em',
      value: '1 LẦN',
      icon: '📹',
      holder: 'Công chúa của anh',
      sponsor: 'Anh nghe máy 100%',
      condition: 'Gọi bất cứ khung giờ nào em muốn',
      expiry: 'Đến hết 31/12/2026',
      code: 'EMIU-1412-CALL24',
      note: 'Nhớ anh lúc nào cứ dùng thẻ này, dù sáng sớm hay khuya muộn anh cũng bắt máy 💙',
      bg1: '#0e2d61',
      bg2: '#061533',
      accent: '#1e62d0',
      accentSoft: '#e2eeff',
      paper: '#f5f9ff',
      ink: '#10254a',
      muted: '#506a94',
      stamp: 'LUÔN SẴN SÀNG'
    },
    15: {
      day: 15,
      badge: 'BIRTHDAY ROYAL · 15/12',
      title: 'Điều Ước Sinh Nhật',
      sub: 'Ngăn 15 · Đặc quyền cao nhất ngày 15/12',
      value: 'ANH BAO',
      icon: '👑',
      holder: 'Công chúa sinh nhật',
      sponsor: 'Anh thực hiện 100%',
      condition: '1 món quà hoặc buổi hẹn bất kỳ em tự chọn',
      expiry: 'Hiệu lực trọn đời',
      code: 'EMIU-1512-ROYAL1',
      note: 'Chúc mừng sinh nhật Công chúa! Em ước gì cứ đưa tấm vé vàng này cho anh nhé 💛',
      bg1: '#5a1229',
      bg2: '#230612',
      accent: '#b88228',
      accentSoft: '#fff0cc',
      paper: '#fffaf0',
      ink: '#3a1020',
      muted: '#875766',
      stamp: 'HIỆU LỰC TRỌN ĐỜI'
    }
  };

  let styleInjected = false;
  function ensureStyle() {
    if (styleInjected) return;
    styleInjected = true;
    const st = document.createElement('style');
    st.textContent = `
.ev-ov{position:fixed;inset:0;z-index:9600;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(8,3,10,.78);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);overflow-y:auto;animation:evFade .22s ease}
@keyframes evFade{from{opacity:0}to{opacity:1}}
.ev-shell{width:min(410px,96vw);border-radius:26px;padding:20px 18px 18px;box-shadow:0 28px 70px rgba(0,0,0,.65),inset 0 1px 0 rgba(255,255,255,.16);color:#fff;font-family:Quicksand,system-ui,-apple-system,sans-serif;position:relative;margin:auto}
.ev-top{text-align:center;margin-bottom:14px}
.ev-check{width:52px;height:52px;border-radius:50%;margin:0 auto 10px;display:grid;place-items:center;font-size:24px;background:rgba(255,255,255,.14);border:2px solid rgba(255,255,255,.45);box-shadow:0 0 0 6px rgba(255,255,255,.07)}
.ev-top h2{margin:0 0 4px;font-family:"Dancing Script",Georgia,serif;font-size:30px;font-weight:700;color:#fff7e6;line-height:1.15}
.ev-top p{margin:0;font-size:13px;opacity:.88}
.ev-keypill{display:inline-flex;align-items:center;gap:8px;margin-top:10px;padding:7px 14px;border-radius:999px;background:linear-gradient(135deg,rgba(246,208,139,.24),rgba(227,155,79,.16));border:1px solid rgba(255,227,168,.65);color:#ffecc2;font-size:12.5px;font-weight:700;box-shadow:0 4px 16px rgba(240,195,122,.22)}
.ev-keypill svg{width:28px;height:14px;flex:0 0 auto}
.ev-ticket{position:relative;border-radius:18px 18px 0 0;padding:18px 18px 22px;box-shadow:0 16px 34px rgba(0,0,0,.35);overflow:visible}
.ev-ticket::before,.ev-ticket::after{content:"";position:absolute;top:110px;width:22px;height:22px;border-radius:50%;background:var(--ev-cut,#1a0a14);z-index:2}
.ev-ticket::before{left:-11px}
.ev-ticket::after{right:-11px}
.ev-hd{display:flex;align-items:center;justify-content:space-between;gap:8px;padding-bottom:12px;border-bottom:1.5px dashed rgba(0,0,0,.15);margin-bottom:14px}
.ev-brand{font-weight:800;font-size:13px;letter-spacing:.4px}
.ev-tag{font-size:11px;font-weight:700;padding:3px 9px;border-radius:999px;letter-spacing:.3px}
.ev-hero{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-bottom:14px;border-bottom:1.5px dashed rgba(0,0,0,.15);margin-bottom:12px}
.ev-hero-l{display:flex;align-items:center;gap:11px;min-width:0}
.ev-ico{width:46px;height:46px;border-radius:13px;display:grid;place-items:center;font-size:24px;flex:0 0 46px}
.ev-t{font-weight:800;font-size:15.5px;line-height:1.25}
.ev-s{font-size:11.5px;margin-top:2px;line-height:1.3}
.ev-val{font-weight:800;font-size:18px;white-space:nowrap;letter-spacing:-.2px}
.ev-rows{display:grid;gap:8px;font-size:12.5px;margin-bottom:14px}
.ev-row{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;padding-bottom:7px;border-bottom:1px solid rgba(0,0,0,.07)}
.ev-row:last-child{border-bottom:none;padding-bottom:0}
.ev-k{opacity:.72;flex:0 0 auto}
.ev-v{font-weight:700;text-align:right}
.ev-note{font-size:12px;line-height:1.45;padding:9px 11px;border-radius:10px;margin-bottom:14px;text-align:center;font-weight:600}
.ev-bc{text-align:center;padding-top:4px}
.ev-bc svg{width:100%;max-width:260px;height:38px;display:block;margin:0 auto}
.ev-code{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;letter-spacing:2.4px;margin-top:4px;opacity:.72;font-weight:700}
.ev-stamp{position:absolute;right:14px;bottom:58px;padding:4px 9px;border:2px solid currentColor;border-radius:7px;font-size:9.5px;font-weight:800;letter-spacing:.8px;transform:rotate(-11deg);opacity:.34;pointer-events:none}
.ev-scallop{height:12px;width:100%;display:block}
.ev-actions{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}
.ev-btn{appearance:none;border-radius:999px;padding:12px 14px;font:700 13.5px/1 Quicksand,system-ui,sans-serif;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;transition:transform .12s,opacity .15s}
.ev-btn:active{transform:scale(.97)}
.ev-btn.dl{background:rgba(255,255,255,.12);color:#fff;border:1.5px solid rgba(255,255,255,.35)}
.ev-btn.ok{background:#fdf7ee;color:#2b0d1b;border:none;box-shadow:0 6px 18px rgba(0,0,0,.28)}
.ev-msg{text-align:center;font-size:12px;margin-top:9px;min-height:16px;color:#ffecc8}
.ev-wlist{display:grid;gap:10px;margin-top:10px}
.ev-wcard{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 14px;border-radius:16px;border:1px solid rgba(255,255,255,.22);text-align:left;cursor:pointer;color:#fff;width:100%;font-family:inherit;transition:transform .14s}
.ev-wcard:active{transform:scale(.98)}
.ev-wcard.lock{opacity:.55;cursor:default;background:rgba(255,255,255,.06)!important;border-style:dashed}
.ev-wcard .ev-wi{width:40px;height:40px;border-radius:11px;display:grid;place-items:center;font-size:21px;background:rgba(255,255,255,.18);flex:0 0 40px}
.ev-wcard .ev-wt{font-weight:800;font-size:14px;line-height:1.25}
.ev-wcard .ev-ws{font-size:11.5px;opacity:.85;margin-top:2px}
.ev-wcard .ev-wv{font-weight:800;font-size:13.5px;padding:4px 9px;border-radius:999px;background:rgba(255,255,255,.18);white-space:nowrap}
.ev-trigger-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;padding:11px 18px;border-radius:999px;border:1.5px solid rgba(255,232,186,.85);background:linear-gradient(135deg,#f6d08b,#e39b4f);color:#3a1020;font:800 14px/1.1 Quicksand,system-ui,sans-serif;cursor:pointer;box-shadow:0 8px 22px rgba(240,195,122,.35);margin:6px 4px;text-decoration:none}
.ev-trigger-btn:active{transform:scale(.97)}
`;
    document.head.appendChild(st);
  }

  function makeBarcodeBits(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    const bars = [];
    for (let i = 0; i < 44; i++) {
      h ^= h << 13; h ^= h >>> 17; h ^= h << 5;
      const w = (Math.abs(h) % 3) + 1;
      const gap = ((Math.abs(h >> 4)) % 2) + 1;
      bars.push([w, gap]);
    }
    return bars;
  }

  function barcodeSvg(code, color) {
    const bars = makeBarcodeBits(code);
    let x = 4, rects = '';
    for (const [w, g] of bars) {
      rects += `<rect x="${x}" y="0" width="${w * 1.9}" height="38" fill="${color}"/>`;
      x += (w + g) * 2.05;
    }
    return `<svg viewBox="0 0 ${Math.ceil(x + 4)} 38" preserveAspectRatio="none" aria-hidden="true">${rects}</svg>`;
  }

  function drawRoundedRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function wrapLines(ctx, text, maxW) {
    const words = text.split(/\s+/);
    const lines = [];
    let cur = '';
    for (const w of words) {
      const test = cur ? cur + ' ' + w : w;
      if (ctx.measureText(test).width > maxW && cur) {
        lines.push(cur);
        cur = w;
      } else cur = test;
    }
    if (cur) lines.push(cur);
    return lines;
  }

  function renderVoucherCanvas(v) {
    const W = 900, H = 1340;
    const c = document.createElement('canvas');
    c.width = W; c.height = H;
    const ctx = c.getContext('2d');

    // Outer rich gradient background
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, v.bg1);
    bg.addColorStop(1, v.bg2);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Subtle radial glow at top
    const rg = ctx.createRadialGradient(W / 2, 160, 10, W / 2, 160, 420);
    rg.addColorStop(0, 'rgba(255,255,255,0.14)');
    rg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, W, 560);

    // Top check circle
    ctx.save();
    ctx.beginPath();
    ctx.arc(W / 2, 118, 46, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.14)';
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = 'rgba(255,255,255,0.55)';
    ctx.stroke();
    ctx.font = 'bold 46px system-ui, -apple-system, sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('✓', W / 2, 120);
    ctx.restore();

    // Header title
    ctx.fillStyle = '#fff7e6';
    ctx.font = 'bold 54px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('Voucher Đã Mở Khóa!', W / 2, 224);

    ctx.fillStyle = 'rgba(255,255,255,0.82)';
    ctx.font = '600 24px system-ui, -apple-system, sans-serif';
    ctx.fillText('HỘP QUÀ CÔNG CHÚA · 2026', W / 2, 268);

    // Ticket body with notches & scalloped bottom
    const tx = 66, ty = 318, tw = W - 132, th = 918, r = 34;
    const notchY = ty + 230, notchR = 24;
    const scallops = 14, scW = tw / scallops;

    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.42)';
    ctx.shadowBlur = 40;
    ctx.shadowOffsetY = 18;

    ctx.beginPath();
    ctx.moveTo(tx + r, ty);
    ctx.lineTo(tx + tw - r, ty);
    ctx.quadraticCurveTo(tx + tw, ty, tx + tw, ty + r);
    ctx.lineTo(tx + tw, notchY - notchR);
    ctx.arc(tx + tw, notchY, notchR, -Math.PI / 2, Math.PI / 2, true);
    ctx.lineTo(tx + tw, ty + th);
    for (let i = scallops - 1; i >= 0; i--) {
      const cx = tx + i * scW + scW / 2;
      ctx.arc(cx, ty + th, scW * 0.36, 0, Math.PI, false);
    }
    ctx.lineTo(tx, notchY + notchR);
    ctx.arc(tx, notchY, notchR, Math.PI / 2, -Math.PI / 2, true);
    ctx.lineTo(tx, ty + r);
    ctx.quadraticCurveTo(tx, ty, tx + r, ty);
    ctx.closePath();

    ctx.fillStyle = v.paper;
    ctx.fill();
    ctx.restore();

    // Ticket header bar
    ctx.fillStyle = v.ink;
    ctx.font = '800 26px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('Hộp quà Công chúa', tx + 40, ty + 58);

    // Pill badge
    ctx.font = '700 20px system-ui, -apple-system, sans-serif';
    const bw = ctx.measureText(v.badge).width + 34;
    drawRoundedRect(ctx, tx + tw - 40 - bw, ty + 30, bw, 38, 19);
    ctx.fillStyle = v.accentSoft;
    ctx.fill();
    ctx.fillStyle = v.accent;
    ctx.textAlign = 'center';
    ctx.fillText(v.badge, tx + tw - 40 - bw / 2, ty + 56);

    // Dashed line 1
    ctx.save();
    ctx.setLineDash([8, 8]);
    ctx.strokeStyle = 'rgba(0,0,0,0.16)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(tx + 36, ty + 96);
    ctx.lineTo(tx + tw - 36, ty + 96);
    ctx.stroke();

    // Hero block
    drawRoundedRect(ctx, tx + 40, ty + 124, 92, 92, 22);
    ctx.fillStyle = v.accentSoft;
    ctx.fill();
    ctx.font = '48px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(v.icon, tx + 86, ty + 172);
    ctx.textBaseline = 'alphabetic';

    ctx.textAlign = 'left';
    ctx.fillStyle = v.ink;
    ctx.font = '800 32px system-ui, -apple-system, sans-serif';
    ctx.fillText(v.title, tx + 152, ty + 162);

    ctx.fillStyle = v.muted;
    ctx.font = '600 21px system-ui, -apple-system, sans-serif';
    ctx.fillText(v.sub, tx + 152, ty + 196);

    // Value highlight
    ctx.textAlign = 'right';
    ctx.fillStyle = v.accent;
    ctx.font = '800 36px system-ui, -apple-system, sans-serif';
    ctx.fillText(v.value, tx + tw - 40, ty + 168);

    // Dashed line 2 (aligned with side notches)
    ctx.beginPath();
    ctx.moveTo(tx + 36, notchY);
    ctx.lineTo(tx + tw - 36, notchY);
    ctx.stroke();
    ctx.restore();

    // Detail rows
    const rows = [
      ['Tặng riêng cho', v.holder],
      ['Người tài trợ', v.sponsor],
      ['Cách sử dụng', v.condition],
      ['Hạn sử dụng', v.expiry],
      ['Mã phiếu', v.code]
    ];
    let ry = notchY + 56;
    for (let i = 0; i < rows.length; i++) {
      const [k, val] = rows[i];
      ctx.textAlign = 'left';
      ctx.fillStyle = v.muted;
      ctx.font = '600 23px system-ui, -apple-system, sans-serif';
      ctx.fillText(k, tx + 42, ry);

      ctx.textAlign = 'right';
      ctx.fillStyle = v.ink;
      ctx.font = '700 23px system-ui, -apple-system, sans-serif';
      ctx.fillText(val, tx + tw - 42, ry);

      if (i < rows.length - 1) {
        ctx.strokeStyle = 'rgba(0,0,0,0.08)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(tx + 40, ry + 22);
        ctx.lineTo(tx + tw - 40, ry + 22);
        ctx.stroke();
      }
      ry += 62;
    }

    // Sweet note box
    const noteY = ry + 10;
    ctx.font = '600 22px system-ui, -apple-system, sans-serif';
    const noteLines = wrapLines(ctx, v.note, tw - 128);
    const noteH = 38 + noteLines.length * 32;
    drawRoundedRect(ctx, tx + 40, noteY, tw - 80, noteH, 18);
    ctx.fillStyle = v.accentSoft;
    ctx.fill();
    ctx.fillStyle = v.ink;
    ctx.textAlign = 'center';
    noteLines.forEach((ln, idx) => {
      ctx.fillText(ln, W / 2, noteY + 38 + idx * 32);
    });

    // Stamp
    ctx.save();
    ctx.translate(tx + tw - 155, ty + th - 190);
    ctx.rotate(-0.19);
    ctx.strokeStyle = v.accent;
    ctx.globalAlpha = 0.36;
    ctx.lineWidth = 4;
    drawRoundedRect(ctx, -118, -26, 236, 52, 12);
    ctx.stroke();
    ctx.fillStyle = v.accent;
    ctx.font = '800 18px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(v.stamp, 0, 1);
    ctx.restore();

    // Barcode at bottom of ticket
    const bars = makeBarcodeBits(v.code);
    const bcTotal = bars.reduce((s, [w, g]) => s + (w + g) * 4.4, 0);
    let bx = (W - bcTotal) / 2;
    const by = ty + th - 126;
    ctx.fillStyle = v.ink;
    for (const [w, g] of bars) {
      ctx.fillRect(bx, by, w * 4.0, 68);
      bx += (w + g) * 4.4;
    }
    ctx.fillStyle = v.muted;
    ctx.font = '700 20px ui-monospace, Menlo, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(v.code.split('').join(' '), W / 2, by + 98);

    // Footer caption
    ctx.fillStyle = 'rgba(255,255,255,0.68)';
    ctx.font = '600 20px system-ui, -apple-system, sans-serif';
    ctx.fillText('Đưa ảnh này cho anh để đổi quà bất cứ lúc nào 💛', W / 2, H - 36);

    return c;
  }

  async function saveVoucherImage(v, msgEl) {
    try {
      if (msgEl) msgEl.textContent = 'Đang tạo ảnh sắc nét…';
      const canvas = renderVoucherCanvas(v);
      const blob = await new Promise(res => canvas.toBlob(res, 'image/png'));
      const fname = `voucher-ngay-${v.day}-${v.code.toLowerCase()}.png`;

      // Prefer native iOS/iPadOS Share Sheet so user can tap "Save Image" straight to Photos
      if (blob && navigator.share && navigator.canShare) {
        const file = new File([blob], fname, { type: 'image/png' });
        if (navigator.canShare({ files: [file] })) {
          try {
            await navigator.share({
              files: [file],
              title: v.title,
              text: `${v.title} (${v.value}) — Hộp quà Công chúa 2026`
            });
            if (msgEl) msgEl.textContent = 'Đã mở lưu ảnh! Chọn "Lưu hình ảnh" nhé 💛';
            return;
          } catch (err) {
            if (err && err.name === 'AbortError') {
              if (msgEl) msgEl.textContent = '';
              return;
            }
          }
        }
      }

      // Direct download fallback (desktop / Android / browsers without file share)
      const url = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = url;
      a.download = fname;
      document.body.appendChild(a);
      a.click();
      a.remove();
      if (msgEl) msgEl.textContent = 'Đã tải ảnh voucher về máy rồi nhé! 📥';
    } catch (e) {
      if (msgEl) msgEl.textContent = 'Bạn chụp màn hình tấm voucher này để lưu nhé!';
    }
  }

  const KEY_SVG = '<svg viewBox="0 0 150 56" aria-hidden="true"><circle cx="28" cy="28" r="19" fill="none" stroke="#f6d08b" stroke-width="8"/><path d="M28 19c-3-4-10-2-9 3 1 4 9 9 9 9s8-5 9-9c1-5-6-7-9-3z" fill="#ff9bb8"/><rect x="54" y="22" width="84" height="12" rx="4" fill="#f6d08b"/><rect x="110" y="34" width="8" height="13" rx="2" fill="#f6d08b"/><rect x="128" y="34" width="7" height="10" rx="2" fill="#f6d08b"/></svg>';

  function open(day, opts) {
    const v = VOUCHERS[day];
    if (!v) return;
    ensureStyle();
    const old = document.getElementById('evOverlay');
    if (old) old.remove();
    const keyHtml = opts && opts.keyLabel ? `<div class="ev-keypill">${KEY_SVG}<span>${opts.keyLabel}</span></div>` : '';

    const ov = document.createElement('div');
    ov.className = 'ev-ov';
    ov.id = 'evOverlay';
    ov.innerHTML = `
      <div class="ev-shell" style="background:linear-gradient(165deg,${v.bg1},${v.bg2});--ev-cut:${v.bg1}">
        <div class="ev-top">
          <div class="ev-check">✓</div>
          <h2>Voucher Đã Mở Khóa!</h2>
          <p>Phần thưởng riêng dành cho Công chúa ngày ${v.day}/12</p>
          ${keyHtml}
        </div>
        <div class="ev-ticket" style="background:${v.paper};color:${v.ink}">
          <div class="ev-hd">
            <span class="ev-brand">Hộp quà Công chúa</span>
            <span class="ev-tag" style="background:${v.accentSoft};color:${v.accent}">${v.badge}</span>
          </div>
          <div class="ev-hero">
            <div class="ev-hero-l">
              <div class="ev-ico" style="background:${v.accentSoft}">${v.icon}</div>
              <div>
                <div class="ev-t">${v.title}</div>
                <div class="ev-s" style="color:${v.muted}">${v.sub}</div>
              </div>
            </div>
            <div class="ev-val" style="color:${v.accent}">${v.value}</div>
          </div>
          <div class="ev-rows">
            <div class="ev-row"><span class="ev-k">Tặng riêng cho</span><span class="ev-v">${v.holder}</span></div>
            <div class="ev-row"><span class="ev-k">Người tài trợ</span><span class="ev-v">${v.sponsor}</span></div>
            <div class="ev-row"><span class="ev-k">Cách sử dụng</span><span class="ev-v">${v.condition}</span></div>
            <div class="ev-row"><span class="ev-k">Hạn sử dụng</span><span class="ev-v" style="color:${v.accent}">${v.expiry}</span></div>
            <div class="ev-row"><span class="ev-k">Mã phiếu</span><span class="ev-v">${v.code}</span></div>
          </div>
          <div class="ev-note" style="background:${v.accentSoft};color:${v.ink}">${v.note}</div>
          <div class="ev-stamp" style="color:${v.accent}">${v.stamp}</div>
          <div class="ev-bc">
            ${barcodeSvg(v.code, v.ink)}
            <div class="ev-code">${v.code}</div>
          </div>
        </div>
        <svg class="ev-scallop" viewBox="0 0 360 12" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,0 L360,0 L360,2 Q345,12 330,2 Q315,12 300,2 Q285,12 270,2 Q255,12 240,2 Q225,12 210,2 Q195,12 180,2 Q165,12 150,2 Q135,12 120,2 Q105,12 90,2 Q75,12 60,2 Q45,12 30,2 Q15,12 0,2 Z" fill="${v.paper}"/>
        </svg>
        <div class="ev-actions">
          <button class="ev-btn dl" id="evDlBtn" type="button">📥 Lưu ảnh</button>
          <button class="ev-btn ok" id="evOkBtn" type="button">Xong ✓</button>
        </div>
        <div class="ev-msg" id="evMsg"></div>
      </div>
    `;
    document.body.appendChild(ov);
    ov.querySelector('#evDlBtn').onclick = () => saveVoucherImage(v, ov.querySelector('#evMsg'));
    ov.querySelector('#evOkBtn').onclick = () => ov.remove();
    ov.addEventListener('click', e => { if (e.target === ov) ov.remove(); });
  }

  function openWallet(unlockedSet) {
    ensureStyle();
    const old = document.getElementById('evOverlay');
    if (old) old.remove();
    const days = [11, 12, 13, 14, 15];
    const count = days.filter(d => unlockedSet.has(d)).length;

    const ov = document.createElement('div');
    ov.className = 'ev-ov';
    ov.id = 'evOverlay';
    ov.innerHTML = `
      <div class="ev-shell" style="background:linear-gradient(165deg,#431129,#1a0611)">
        <div class="ev-top">
          <div class="ev-check">🎟️</div>
          <h2>Ví Voucher của Công chúa</h2>
          <p>Đã mở khóa ${count}/5 voucher (từ ngày 11/12 đến 15/12)</p>
        </div>
        <div class="ev-wlist">
          ${days.map(d => {
            const v = VOUCHERS[d];
            const ok = unlockedSet.has(d);
            return `<button type="button" class="ev-wcard ${ok ? '' : 'lock'}" data-day="${d}" ${ok ? `style="background:linear-gradient(135deg,${v.bg1},${v.accent})"` : ''}>
              <div style="display:flex;align-items:center;gap:10px;min-width:0">
                <div class="ev-wi">${ok ? v.icon : '🔒'}</div>
                <div>
                  <div class="ev-wt">${ok ? v.title : `Voucher bí mật ngày ${d}/12`}</div>
                  <div class="ev-ws">${ok ? v.expiry : `Thắng game ngày ${d}/12 để mở khóa`}</div>
                </div>
              </div>
              <div class="ev-wv">${ok ? v.value : 'Khóa'}</div>
            </button>`;
          }).join('')}
        </div>
        <div style="margin-top:14px;text-align:center">
          <button class="ev-btn ok" id="evWClose" type="button" style="width:100%">Đóng ví</button>
        </div>
      </div>
    `;
    document.body.appendChild(ov);
    ov.querySelectorAll('.ev-wcard:not(.lock)').forEach(btn => {
      btn.onclick = () => open(+btn.dataset.day);
    });
    ov.querySelector('#evWClose').onclick = () => ov.remove();
    ov.addEventListener('click', e => { if (e.target === ov) ov.remove(); });
  }

  function btnHtml(day, label) {
    const v = VOUCHERS[day];
    if (!v) return '';
    ensureStyle();
    const txt = label || `🎟️ Mở Voucher Ngày ${day}/12 (${v.value})`;
    return `<button type="button" class="ev-trigger-btn" onclick="window.EMIU_VOUCHER&&EMIU_VOUCHER.open(${day})">${txt}</button>`;
  }

  window.EMIU_VOUCHER = { VOUCHERS, open, openWallet, btnHtml };
})();
