// IŞIK, HAVA VE KÜÇÜK HAREKETLER: gölgeler, toz, yaprak, duman, kuşlar, yağmur, sis, el feneri ve açılış resmi.
// Yalnız görüntüdür; oyunun kurallarını değiştirmez.
(function () {
  var H = YV.harita, K = YV.ayar.kare, G = YV.gorsel, tozlar = [], kuslar = [], yapraklar = [], tozSure = 0, kusSure = 1, dumanSure = 0;
  var HAVA = ['acik', 'acik', 'sisli', 'acik', 'yagmurlu', 'acik', 'acik', 'yagmurlu', 'sisli', 'acik'];
  function rast(a, b) { var s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); }
  function daire(c, x, y, r) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
  function oval(c, x, y, a, b, d) { c.beginPath(); c.ellipse(x, y, a, b, d || 0, 0, 7); c.fill(); }
  function hava(gun) { return HAVA[(gun - 1) % HAVA.length]; }

  var sisResim = document.createElement('canvas'); sisResim.width = sisResim.height = 256;
  (function (b) { for (var i = 0; i < 16; i++) { var x = 50 + rast(i, 1) * 156, y = 60 + rast(i, 2) * 136, r = 26 + rast(i, 3) * 26, g = b.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(226,228,214,.3)'); g.addColorStop(1, 'rgba(226,228,214,0)'); b.fillStyle = g; b.fillRect(0, 0, 256, 256); } })(sisResim.getContext('2d'));

  function toz(x, y, renk, boy, hiz, omur) { if (tozlar.length < 90) tozlar.push({ x: x, y: y, vx: (Math.random() - 0.5) * hiz, vy: (Math.random() - 0.7) * hiz, r: boy, t: 0, omur: omur, renk: renk }); }
  function adim(D, hal) { // koşunca yerden toz ya da su sıçrar
    if (hal !== 'kos') return; var o = D.oyuncu, z = H.zeminTip(o.x, o.y), su = D.hava === 'yagmurlu';
    for (var i = 0; i < 3; i++) toz(o.x, o.y + 9, su ? '190,214,220' : z === 'asfalt' || z === 'market' ? '190,184,168' : '196,170,120', su ? 1.6 : 3, su ? 46 : 24, su ? 0.3 : 0.55);
  }

  function guncelle(D, dt, cam, gw, gh) {
    var o = D.oyuncu, k = D.kamyon, i, su = D.hava === 'yagmurlu';
    tozlar = tozlar.filter(function (p) { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; if (p.duman) p.vx += dt * 3; return p.t < p.omur; });
    tozSure -= dt;
    if (k.binili && k.hiz > 40 && tozSure < 0) {
      tozSure = 0.05; var z = H.zeminTip(k.x, k.y), ax = k.x - Math.cos(k.aci) * 48, ay = k.y - Math.sin(k.aci) * 48, s = Math.random() < 0.5 ? -18 : 18;
      toz(ax - Math.sin(k.aci) * s, ay + Math.cos(k.aci) * s, su ? '196,214,220' : z === 'asfalt' ? '120,118,110' : '200,172,120', z === 'asfalt' ? 3 : 6, 26, z === 'asfalt' ? 0.5 : 0.95);
    }
    dumanSure -= dt; if (dumanSure < 0) { dumanSure = 0.4; H.bacalar.forEach(function (b) { if (b[0] > cam.x - 80 && b[1] > cam.y - 40 && b[0] < cam.x + gw + 80 && b[1] < cam.y + gh + 120) tozlar.push({ x: b[0], y: b[1], vx: 3 + Math.random() * 4, vy: -15, r: 4, t: 0, omur: 3.2, renk: '226,222,208', duman: true }); }); }

    // Yapraklar ekranın çevresinde döner durur
    while (yapraklar.length < 12) yapraklar.push({ x: cam.x + Math.random() * gw, y: cam.y + Math.random() * gh, f: Math.random() * 6, renk: ['#c98a34', '#b5602f', '#a8a04a', '#8c9a4c'][yapraklar.length % 4] });
    yapraklar.forEach(function (y) { y.f += dt * 2.4; y.x += (13 + Math.sin(y.f) * 20) * dt; y.y += (15 + Math.cos(y.f * 0.7) * 8) * dt; if (y.x > cam.x + gw + 20) y.x -= gw + 40; if (y.y > cam.y + gh + 20) y.y -= gh + 40; if (y.x < cam.x - 20) y.x += gw + 40; if (y.y < cam.y - 20) y.y += gh + 40; });

    // Yerde yem arayan kuşlar: koşana ve kamyona havalanır
    kusSure -= dt;
    if (kusSure < 0) {
      kusSure = 3; kuslar = kuslar.filter(function (b) { return Math.hypot(b.x - o.x, b.y - o.y) < 1000; });
      if (!kuslar.length && D.karanlik < 0.3 && !su) {
        var a = Math.random() * 6.28, bx = o.x + Math.cos(a) * 480, by = o.y + Math.sin(a) * 640;
        if (bx > 64 && by > 64 && bx < H.W * K - 64 && by < H.H * K - 64 && !H.kapaliMi(Math.floor(bx / K), Math.floor(by / K)) && H.zeminTip(bx, by) !== 'market') for (i = 0; i < 6; i++) kuslar.push({ x: bx + (Math.random() - 0.5) * 80, y: by + (Math.random() - 0.5) * 60, f: Math.random() * 6, yon: Math.random() < 0.5 ? -1 : 1, z: 0, uc: false });
      }
    }
    var kacis = k.binili && k.hiz > 30 ? 230 : o.hal === 'kos' ? 170 : o.hal === 'yuru' ? 75 : 34, ses = false;
    kuslar.forEach(function (b) {
      b.f += dt * (b.uc ? 22 : 3);
      if (b.uc) { b.z += 75 * dt; b.x += b.vx * dt; b.y += b.vy * dt; return; }
      if (Math.hypot(b.x - o.x, b.y - o.y) < kacis) { ses = true; kuslar.forEach(function (q) { if (!q.uc && Math.hypot(q.x - b.x, q.y - b.y) < 150) { var u = Math.atan2(q.y - o.y, q.x - o.x) + (Math.random() - 0.5) * 0.9; q.uc = true; q.vx = Math.cos(u) * 190; q.vy = Math.sin(u) * 130; q.yon = q.vx < 0 ? -1 : 1; } }); }
    });
    if (ses) YV.ses.cal('kanat', o.x, o.y, 0.6);
  }

  // Güneşin yerine göre uzayan gölgeler
  function golgeler(c, D, kisiler, agaclar) {
    var u = Math.max(0, Math.min(1, (D.saatKac - 8) / 11)), yon = (u - 0.5) * 2, boy = 7 + 23 * Math.abs(yon), kuv = (D.hava === 'acik' ? 0.24 : 0.1) * (1 - D.karanlik);
    if (kuv < 0.02) return;
    c.fillStyle = 'rgba(24,26,32,' + kuv + ')'; c.beginPath();
    var d = yon < 0 ? Math.PI - 0.3 : 0.3, cs = Math.cos(d), sn = Math.sin(d);
    function g(x, y, b, en) { c.moveTo(x + cs * b * 2, y + sn * b * 2); c.ellipse(x + cs * b, y + sn * b, b, en, d, 0, 6.283); }
    kisiler.forEach(function (n) { if (!n.kamyon) g(n.x, n.y + (n.koyun ? 6 : 9), n.koyun ? boy * 0.6 : boy, 5); });
    agaclar.forEach(function (a) { g(a.x * K + 16, a.y * K + 22, boy * 1.7, 17); });
    c.fill();
  }

  // Ekinler rüzgârda sallanır; kuş, toz ve duman
  function yer(c, D, cam, gw, gh) {
    var x0 = Math.floor(cam.x / K), y0 = Math.floor(cam.y / K), x1 = x0 + gw / K + 1, y1 = y0 + gh / K + 1, x, y, t = D.zaman;
    c.strokeStyle = 'rgba(246,214,128,.55)'; c.lineWidth = 1.6; c.beginPath();
    for (y = y0; y < y1; y++) for (x = x0; x < x1; x++) if (H.zemin[y * H.W + x] === 'ekin') for (var i = 0; i < 2; i++) {
      var px = x * K + rast(x + i * 7, y) * 30, py = y * K + 12 + rast(x, y + i * 9) * 20, s = Math.sin(t * 1.7 + x * 0.5 + y * 0.25) * 4; c.moveTo(px, py); c.quadraticCurveTo(px + s * 0.3, py - 7, px + s, py - 13);
    }
    c.stroke();
    kuslar.forEach(function (b) { if (!b.uc) kus(c, b); });
    if (D.hava === 'yagmurlu') { // damlaların yerdeki halkaları
      c.strokeStyle = 'rgba(214,230,234,.5)'; c.lineWidth = 1; c.beginPath();
      for (i = 0; i < 26; i++) { var f = t * 2.2 + i * 0.37, n = Math.floor(f), u = f - n, dx = cam.x + rast(i, n) * gw, dy = cam.y + rast(n, i + 3) * gh; if (H.zeminTip(dx, dy) === 'market') continue; c.moveTo(dx + 1 + u * 6, dy); c.ellipse(dx, dy, 1 + u * 6, 0.5 + u * 3, 0, 0, 6.283); } c.stroke();
    }
  }
  function kus(c, b) {
    var y = b.y - b.z; c.fillStyle = 'rgba(20,24,18,.22)'; oval(c, b.x + b.z * 0.4, b.y + 3, 5, 2);
    c.save(); c.translate(b.x, y); c.scale(b.yon, 1); c.fillStyle = '#5d6268'; oval(c, 0, 0, 5.4, 3.3); c.fillStyle = '#474c54';
    if (b.uc) { var k = Math.sin(b.f) * 7; c.beginPath(); c.moveTo(-3, 0); c.lineTo(-1, -k - 2); c.lineTo(3, 0); c.fill(); daire(c, 5, -1.5, 2.1); }
    else { var e = Math.sin(b.f) > 0.2 ? 2.6 : -2.6; c.fillRect(-8, -1, 4, 2); daire(c, 4.6, e, 2.1); c.fillStyle = '#d9a040'; c.fillRect(6, e, 2.4, 1); }
    c.restore();
  }
  function ust(c, D, cam, gw, gh) {
    tozlar.forEach(function (p) { var u = p.t / p.omur; c.fillStyle = 'rgba(' + p.renk + ',' + (1 - u) * (p.duman ? 0.34 : 0.55) + ')'; daire(c, p.x, p.y, p.r * (1 + u * (p.duman ? 2.6 : 1.3))); });
    kuslar.forEach(function (b) { if (b.uc) kus(c, b); });
    if (!D.evIci) yapraklar.forEach(function (y) { c.fillStyle = y.renk; oval(c, y.x, y.y, 3.4, 1.7 * Math.abs(Math.cos(y.f)) + 0.4, y.f * 0.6); });
  }

  // Ekran koordinatında: günün rengi, sis ve yağmur
  function gok(c, D, w, h, cam, olcek) {
    var sabah = Math.max(0, 1 - (D.saatKac - 8) / 2.5), t = performance.now() / 1000, i;
    if (D.hava === 'acik' && sabah > 0) { var g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, 'rgba(255,206,120,' + 0.25 * sabah + ')'); g.addColorStop(1, 'rgba(120,130,190,' + 0.1 * sabah + ')'); c.fillStyle = g; c.fillRect(0, 0, w, h); }
    if (D.hava === 'yagmurlu') { c.fillStyle = 'rgba(38,58,82,.25)'; c.fillRect(0, 0, w, h); }
    if (D.hava === 'sisli') {
      c.fillStyle = 'rgba(206,210,198,.15)'; c.fillRect(0, 0, w, h); c.globalAlpha = 0.75 - D.karanlik * 0.45; var b = w * 1.1, x0 = -((cam.x * olcek * 1 + t * 9 * olcek) % b + b) % b, y0 = -((cam.y * olcek) % b + b) % b;
      for (var y = y0; y < h; y += b) for (var x = x0; x < w; x += b) c.drawImage(sisResim, x, y, b * 1.15, b * 1.15); c.globalAlpha = 1;
    }
    if (D.hava === 'yagmurlu' && !D.evIci) {
      c.strokeStyle = 'rgba(206,224,232,.34)'; c.lineWidth = Math.max(1, w / 420); c.beginPath();
      for (i = 0; i < 80; i++) { var v = 1.5 + rast(i, 5), u = (t * v + rast(i, 6)) % 1, n = Math.floor(t * v + rast(i, 6)), px = (rast(i, n % 97) * 1.2 - 0.1) * w - u * w * 0.05, py = u * h * 1.1 - h * 0.05; c.moveTo(px, py); c.lineTo(px - w * 0.006, py + h * 0.028); } c.stroke();
    }
  }

  // Karanlıkta el feneri ve kamyon farı (ışık eklenerek çizilir)
  function koni(c, x, y, aci, uzun, en, guc) {
    var g = c.createRadialGradient(x, y, 4, x, y, uzun); g.addColorStop(0, 'rgba(255,226,160,' + guc + ')'); g.addColorStop(0.5, 'rgba(255,214,140,' + guc * 0.45 + ')'); g.addColorStop(1, 'rgba(255,200,120,0)'); c.fillStyle = g;
    [1, 0.72].forEach(function (k) { c.beginPath(); c.moveTo(x, y); c.arc(x, y, uzun, aci - en * k, aci + en * k); c.fill(); });
  }
  function isiklar(c, D) {
    var o = D.oyuncu, k = D.kamyon, g = D.karanlik;
    if (k.binili) { [-14, 14].forEach(function (s) { koni(c, k.x + Math.cos(k.aci) * 48 - Math.sin(k.aci) * s, k.y + Math.sin(k.aci) * 48 + Math.cos(k.aci) * s, k.aci, 330, 0.34, 0.3 * g); }); }
    else if (!D.lojmanda && g > 0.3) koni(c, o.x + Math.cos(o.aci) * 9, o.y - 8 + Math.sin(o.aci) * 6, o.aci, 230, 0.46, 0.36 * g);
  }

  // ---------- Açılış resmi ----------
  var acilis = null;
  function acilisCiz(c, w, h) { // değişmeyen kısım
    var i, x, u = w / 390, uf = h * 0.5; c.clearRect(0, 0, w, h);
    var g = c.createLinearGradient(0, 0, 0, uf); g.addColorStop(0, '#1f3346'); g.addColorStop(0.45, '#58606b'); g.addColorStop(0.75, '#c0805a'); g.addColorStop(1, '#f0b968'); c.fillStyle = g; c.fillRect(0, 0, w, uf + 2);
    g = c.createRadialGradient(w * 0.7, uf * 0.93, 0, w * 0.7, uf * 0.93, w * 0.75); g.addColorStop(0, 'rgba(255,226,160,.85)'); g.addColorStop(0.12, 'rgba(255,208,130,.5)'); g.addColorStop(1, 'rgba(255,180,100,0)'); c.fillStyle = g; c.fillRect(0, 0, w, uf);
    c.fillStyle = '#ffe9b4'; daire(c, w * 0.7, uf * 0.93, 21 * u);
    [[0.1, 0.5, 120], [0.62, 0.62, 160], [0.28, 0.76, 190], [0.95, 0.42, 110]].forEach(function (b, n) { for (i = 0; i < 7; i++) { c.fillStyle = n % 2 ? 'rgba(246,190,130,.13)' : 'rgba(150,120,122,.16)'; oval(c, b[0] * w + (i - 3) * b[2] * u * 0.15, b[1] * uf + Math.sin(i * 2) * 3 * u, b[2] * u * 0.28, (4 + i % 3 * 2) * u); } });
    function tepe(y, d, renk, s) { c.fillStyle = renk; c.beginPath(); c.moveTo(0, h); for (x = 0; x <= w; x += 6) c.lineTo(x, y + Math.sin(x / w * 5 + s) * d + Math.sin(x / w * 11 + s * 3) * d * 0.35); c.lineTo(w, h); c.fill(); }
    tepe(uf * 0.93, 15 * u, '#8d6f62', 1); 
    // Uzakta kasaba: okul, un fabrikası, siren direği
    c.fillStyle = '#6a5854'; var ty = uf * 0.975; [[0.04, 30, 24], [0.13, 24, 34], [0.2, 40, 20], [0.33, 26, 27], [0.42, 20, 18], [0.82, 46, 30], [0.95, 30, 22]].forEach(function (b) { c.fillRect(b[0] * w, ty - b[2] * u, b[1] * u, 60 * u); });
    c.fillRect(0.82 * w + 4 * u, ty - 52 * u, 11 * u, 60 * u); c.fillRect(0.82 * w + 19 * u, ty - 58 * u, 11 * u, 60 * u); daire(c, 0.82 * w + 9.5 * u, ty - 52 * u, 5.5 * u); daire(c, 0.82 * w + 24.5 * u, ty - 58 * u, 5.5 * u); c.fillRect(0.5 * w, ty - 46 * u, 2 * u, 60 * u); c.fillRect(0.5 * w - 5 * u, ty - 48 * u, 12 * u, 5 * u);
    tepe(uf, 7 * u, '#57564a', 2.4);
    // Ekin tarlası
    g = c.createLinearGradient(0, uf, 0, h * 0.74); g.addColorStop(0, '#9a7f45'); g.addColorStop(1, '#8a6a34'); c.fillStyle = g; c.fillRect(0, uf + 6 * u, w, h * 0.3);
    for (i = 0; i < 900; i++) { var q = rast(i, 1), yy = uf + 8 * u + q * h * 0.25; x = rast(i, 2) * w; c.strokeStyle = rast(i, 3) > 0.5 ? 'rgba(236,190,104,.5)' : 'rgba(84,60,28,.4)'; c.lineWidth = (0.6 + q) * u; c.beginPath(); c.moveTo(x, yy); c.lineTo(x + 2 * u, yy - (4 + q * 13) * u); c.stroke(); }
    // Yol
    c.fillStyle = '#a88a62'; c.beginPath(); c.moveTo(w * 0.53, uf + 4 * u); c.quadraticCurveTo(w * 0.42, h * 0.62, w * 0.24, h); c.lineTo(w * 0.82, h); c.quadraticCurveTo(w * 0.57, h * 0.62, w * 0.55, uf + 4 * u); c.fill();
    c.strokeStyle = 'rgba(92,66,42,.35)'; c.lineWidth = 5 * u; [0.4, 0.66].forEach(function (a) { c.beginPath(); c.moveTo(w * 0.54, uf + 8 * u); c.quadraticCurveTo(w * (0.44 + a * 0.12), h * 0.64, w * a, h); c.stroke(); });
    // Lojman
    function bina(bx, by, bw, bh, yanan) {
      c.fillStyle = 'rgba(20,18,20,.35)'; c.fillRect(bx - 8 * u, by + bh - 3 * u, bw + 22 * u, 9 * u); c.fillStyle = '#b98f63'; c.fillRect(bx, by, bw, bh); c.fillStyle = 'rgba(40,26,30,.28)'; c.fillRect(bx, by, bw * 0.55, bh);
      c.fillStyle = '#7c3526'; c.beginPath(); c.moveTo(bx - 8 * u, by + 2 * u); c.lineTo(bx + 12 * u, by - 27 * u); c.lineTo(bx + bw - 12 * u, by - 27 * u); c.lineTo(bx + bw + 8 * u, by + 2 * u); c.fill(); c.strokeStyle = 'rgba(40,14,10,.35)'; c.lineWidth = u; for (var r = 1; r < 4; r++) { c.beginPath(); c.moveTo(bx - 8 * u + r * 5 * u, by + 2 * u - r * 7 * u); c.lineTo(bx + bw + 8 * u - r * 5 * u, by + 2 * u - r * 7 * u); c.stroke(); }
      c.fillStyle = '#8f7a66'; c.fillRect(bx + bw - 30 * u, by - 39 * u, 9 * u, 17 * u);
      for (r = 0; r < Math.floor(bh / (27 * u)); r++) for (var s = 0; s < Math.floor((bw - 8 * u) / (23 * u)); s++) { var px = bx + 9 * u + s * 23 * u, py = by + 9 * u + r * 26 * u, yan = yanan.indexOf(r * 10 + s) >= 0; c.fillStyle = '#e6d3ae'; c.fillRect(px - 1.5 * u, py - 1.5 * u, 15 * u, 17 * u); if (yan) { c.save(); c.shadowColor = '#ffc864'; c.shadowBlur = 16 * u; } c.fillStyle = yan ? '#ffd98a' : '#34444e'; c.fillRect(px, py, 12 * u, 14 * u); if (yan) c.restore(); c.fillStyle = yan ? 'rgba(150,90,40,.5)' : 'rgba(0,0,0,.3)'; c.fillRect(px + 5.4 * u, py, 1.2 * u, 14 * u); }
    }
    bina(-14 * u, h * 0.5 + 8 * u, 118 * u, 62 * u, [2, 12]); bina(w - 112 * u, h * 0.5 + 16 * u, 128 * u, 62 * u, [1]);
    // Ön çayır
    c.fillStyle = '#4f5b38'; c.beginPath(); c.moveTo(0, h * 0.615); c.quadraticCurveTo(w * 0.3, h * 0.625, w * 0.385, h * 0.66); c.quadraticCurveTo(w * 0.33, h * 0.82, w * 0.2, h); c.lineTo(0, h); c.fill(); c.beginPath(); c.moveTo(w, h * 0.625); c.quadraticCurveTo(w * 0.72, h * 0.63, w * 0.61, h * 0.66); c.quadraticCurveTo(w * 0.72, h * 0.82, w * 0.86, h); c.lineTo(w, h); c.fill();
    for (i = 0; i < 520; i++) { x = rast(i, 8) * w; q = rast(i, 9); if (Math.abs(x / w - 0.5 - q * 0.03) < 0.13 + q * 0.24) continue; yy = h * (0.635 + q * 0.36); c.strokeStyle = ['rgba(118,132,72,.7)', 'rgba(44,54,34,.7)', 'rgba(170,150,80,.5)'][i % 3]; c.lineWidth = 1.5 * u; c.beginPath(); c.moveTo(x, yy); c.lineTo(x + (rast(i, 4) - 0.5) * 6 * u, yy - (5 + q * 10) * u); c.stroke(); }
    // Tel ve açık kapı
    function tel(x0, x1, y0, y1) {
      c.strokeStyle = 'rgba(206,202,182,.5)'; c.lineWidth = 1.1 * u; for (i = 0; i < 5; i++) { c.beginPath(); c.moveTo(x0, y0 - (8 + i * 10) * u); c.lineTo(x1, y1 - (8 + i * 12) * u); c.stroke(); }
      for (i = 0; i <= 4; i++) { var p = i / 4; c.fillStyle = '#3a382f'; c.fillRect(x0 + (x1 - x0) * p - 2 * u, y0 + (y1 - y0) * p - (54 + p * 9) * u, 4 * u, (58 + p * 9) * u); }
    }
    tel(0, w * 0.3, h * 0.655, h * 0.69); tel(w, w * 0.7, h * 0.66, h * 0.69);
    [0.3, 0.7].forEach(function (a) { c.fillStyle = '#4a4438'; c.fillRect(w * a - 5 * u, h * 0.69 - 74 * u, 10 * u, 80 * u); c.fillStyle = '#d8a032'; c.fillRect(w * a - 5 * u, h * 0.69 - 66 * u, 10 * u, 7 * u); });
  }
  function acilisKare(c, w, h) {
    if (!acilis || acilis.width !== w || acilis.height !== h) { acilis = document.createElement('canvas'); acilis.width = w; acilis.height = h; acilisCiz(acilis.getContext('2d'), w, h); }
    var t = performance.now() / 1000, u = w / 390, i, o = { x: 0, y: 0, aci: -Math.PI / 2, adim: 0, yuruyor: false };
    c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(acilis, 0, 0);
    for (i = 0; i < 9; i++) { var f = (t * 0.1 + i / 9) % 1, dx = 78 * u + f * 38 * u + Math.sin(f * 5) * 5 * u, dy = h * 0.5 - 32 * u - f * 84 * u, r = (7 + f * 20) * u, g = c.createRadialGradient(dx, dy, 0, dx, dy, r); g.addColorStop(0, 'rgba(236,214,196,' + 0.3 * (1 - f) + ')'); g.addColorStop(1, 'rgba(236,214,196,0)'); c.fillStyle = g; daire(c, dx, dy, r); }
    // Tarlada uzaktan görünenler (gezintide koyunlar)
    [[0.4, 0.545, 0.55], [0.47, 0.532, 0.45], [0.64, 0.54, 0.5], [0.58, 0.528, 0.42]].forEach(function (p, n) {
      c.save(); c.translate(p[0] * w + Math.sin(t * 0.5 + n) * 2 * u, p[1] * h); c.scale(p[2] * u, p[2] * u);
      if (YV.gezinti) G.koyun(c, { x: 0, y: 0, no: n + 1, aci: n % 2 ? Math.PI : 0, adim: 0, yuruyor: false });
      else { c.fillStyle = '#3d3732'; daire(c, 0, -29, 6.5); c.beginPath(); c.moveTo(-8, -24); c.lineTo(8, -24); c.lineTo(6, 4); c.lineTo(-6, 4); c.fill(); } c.restore();
    });
    // Gökçe, arkasından
    c.save(); c.translate(w * 0.5, h * 0.675); c.scale(2.3 * u, 2.3 * u); c.fillStyle = 'rgba(28,20,24,.28)'; oval(c, -10, 20, 26, 6, -0.5); G.kisi(c, o, 'gokce', t * 0.6); c.restore();
    for (i = 0; i < 16; i++) { f = (t * 0.03 + rast(i, 21)) % 1; c.fillStyle = 'rgba(255,224,150,' + 0.55 * Math.sin(f * 3.14) + ')'; daire(c, (rast(i, 22) + Math.sin(t * 0.3 + i) * 0.03) * w, h * (0.9 - f * 0.45), (0.9 + rast(i, 23)) * u); }
  }

  YV.efekt = { hava: hava, adim: adim, guncelle: guncelle, golgeler: golgeler, yer: yer, ust: ust, gok: gok, isiklar: isiklar, acilis: acilisKare };
})();
