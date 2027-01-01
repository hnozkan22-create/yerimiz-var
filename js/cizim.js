// EKRANA ÇİZME: kamera, harita parçaları, karanlık, ses halkaları, yön okları.
(function () {
  var K = YV.ayar.kare, H = YV.harita, G = YV.gorsel, EF = YV.efekt, T = document.getElementById('tuval'), c = T.getContext('2d', { alpha: false });
  var PARCA = 8, parcalar = new Map(), olcek = 1, dpr = 1, gw = 1, gh = 1, kam = { x: 0, y: 0 }, catilar = new Map(), ileri = { x: 0, y: 0 };
  var agaclar = H.nesneler.filter(function (n) { return n.tip === 'agac'; });

  // Bir kez üretilen yumuşak resimler
  function resim(boy, cizdir) { var t = document.createElement('canvas'); t.width = t.height = boy; cizdir(t.getContext('2d')); return t; }
  var bulut = resim(256, function (b) {
    [[60, 70, 52], [105, 60, 44], [85, 95, 40], [190, 180, 46], [160, 200, 38]].forEach(function (d) {
      var g = b.createRadialGradient(d[0], d[1], 0, d[0], d[1], d[2]); g.addColorStop(0, 'rgba(22,32,38,.17)'); g.addColorStop(1, 'rgba(22,32,38,0)');
      b.fillStyle = g; b.fillRect(0, 0, 256, 256);
    });
  });
  var kenar = resim(128, function (b) {
    var g = b.createRadialGradient(64, 58, 34, 64, 62, 92); g.addColorStop(0, 'rgba(255,226,160,.07)'); g.addColorStop(0.45, 'rgba(60,40,20,.03)'); g.addColorStop(1, 'rgba(18,16,24,.36)');
    b.fillStyle = g; b.fillRect(0, 0, 128, 128);
  });

  function boyutla() {
    dpr = Math.min(2, devicePixelRatio || 1); // orta seviye telefon için üst sınır
    T.width = Math.round(innerWidth * dpr); T.height = Math.round(innerHeight * dpr);
    var eski = olcek;
    olcek = Math.max(1, Math.round(Math.min(T.width, T.height) / YV.ayar.ekrandaKare)) / K; // kare tam piksel olsun, çizgi kalmasın
    gw = T.width / olcek; gh = T.height / olcek;
    if (eski !== olcek) { parcalar.clear(); catilar.clear(); }
  }
  // Çatı resimleri gerektikçe çizilir, son görülen birkaçı saklanır.
  function catiResmi(m) {
    var t = catilar.get(m); if (t) return t;
    if (catilar.size >= 6) catilar.delete(catilar.keys().next().value);
    t = document.createElement('canvas'); t.width = (m.w + 2) * K * olcek; t.height = (m.h + 2) * K * olcek;
    var b = t.getContext('2d'); b.scale(olcek, olcek); b.translate(-(m.x - 1) * K, -(m.y - 1) * K); G.cati(b, m);
    catilar.set(m, t); return t;
  }

  // Değişmeyen zemin ve binalar 8x8 karelik resimlere bir kez çizilir.
  function parca(px, py) {
    var ad = px + ',' + py, p = parcalar.get(ad);
    if (p) { parcalar.delete(ad); parcalar.set(ad, p); return p; }
    p = parcalar.size >= 44 ? parcalar.get(parcalar.keys().next().value) : document.createElement('canvas');
    if (parcalar.size >= 44) parcalar.delete(parcalar.keys().next().value);
    p.width = p.height = Math.round(PARCA * K * olcek);
    var b = p.getContext('2d'), x0 = px * PARCA, y0 = py * PARCA;
    b.scale(olcek, olcek); b.translate(-x0 * K, -y0 * K);
    for (var y = y0 - 1; y <= y0 + PARCA; y++) for (var x = x0 - 1; x <= x0 + PARCA; x++)
      if (x >= 0 && y >= 0 && x < H.W && y < H.H) G.zemin(b, x, y);
    H.nesneler.forEach(function (n) {
      if (n.x + n.w + 2 < x0 || n.y + n.h + 2 < y0 || n.x - 2 > x0 + PARCA || n.y - 2 > y0 + PARCA) return;
      G.nesne[n.tip](b, n, n.x * K, n.y * K, n.w * K, n.h * K);
    });
    parcalar.set(ad, p);
    return p;
  }

  function sinirla(v, a, b) { return Math.max(a, Math.min(b, v)); }

  function ciz(D, dt) {
    var o = D.oyuncu, i, p;
    if (D.mod === 'baslik') { EF.acilis(c, T.width, T.height); return; }
    D.hava = EF.hava(D.gun);
    // Kamera: oyuncu biraz yukarıda dursun, düğmelerin altında kalmasın.
    // Kamyonda kamera gidilen yöne kayar ki önünü gör.
    var k2 = D.kamyon, hizli = k2.binili ? k2.hiz / YV.ayar.kamyon.hiz : 0;
    ileri.x += (Math.cos(k2.aci) * 90 * hizli - ileri.x) * Math.min(1, dt * 2); ileri.y += (Math.sin(k2.aci) * 170 * hizli - ileri.y) * Math.min(1, dt * 2);
    var hx = sinirla(o.x + ileri.x - gw / 2, 0, Math.max(0, H.W * K - gw)), hy = sinirla(o.y + ileri.y - gh * 0.45, 0, Math.max(0, H.H * K - gh));
    var t = D.kameraAtla ? 1 : Math.min(1, dt * 7); D.kameraAtla = false;
    kam.x += (hx - kam.x) * t; kam.y += (hy - kam.y) * t;
    var kx = Math.round(kam.x * olcek), ky = Math.round(kam.y * olcek), cam = { x: kx / olcek, y: ky / olcek };

    c.setTransform(1, 0, 0, 1, 0, 0);
    var b = Math.round(PARCA * K * olcek);
    for (var y = Math.floor(ky / b); y * b < ky + T.height; y++) for (var x = Math.floor(kx / b); x * b < kx + T.width; x++)
      c.drawImage(parca(x, y), x * b - kx, y * b - ky);

    c.setTransform(olcek, 0, 0, olcek, -kx, -ky);
    function gorunur(n, pay) { return n.x > cam.x - pay && n.y > cam.y - pay && n.x < cam.x + gw + pay && n.y < cam.y + gh + pay; }

    EF.guncelle(D, D.mod === 'oyun' ? dt : 0, cam, gw, gh); EF.yer(c, D, cam, gw, gh);
    var yakinAgac = agaclar.filter(function (a) { return gorunur({ x: a.x * K + 16, y: a.y * K + 14 }, 50); });
    D.esyalar.forEach(function (e) {
      if (e.alindi || !gorunur(e, 20)) return;
      if (e === D.yakin) { c.strokeStyle = '#fff3c4'; c.lineWidth = 2; c.beginPath(); c.arc(e.x, e.y, 14 + Math.sin(D.zaman * 5), 0, 7); c.stroke(); }
      G.esya(c, e.tip, e.x, e.y, 1.1);
    });
    if (D.saat.yerde) G.saat(c, D.saat.x, D.saat.y, D.saat.caliyor ? D.zaman : 0);
    if (D.siren > 0 || gorunur(H.siren, 40)) G.sirenIsik(c, D.siren > 0 ? D.zaman : 0);
    // Kişiler: aşağıdaki öndedir, üstte çizilir.
    var kisiler = D.onlar.concat(D.kamyon.binili ? [] : D.yoldaslar.concat(o), D.evdekiler, D.karsi || [], D.suru, D.kamyon).filter(function (n) { return gorunur(n, 70); });
    kisiler.sort(function (a, b) { return a.y - b.y; });
    EF.golgeler(c, D, kisiler, yakinAgac);
    kisiler.forEach(function (n) { if (n.kamyon) G.kamyon(c, n, YV.kamyon.kasaYer(D) / YV.ayar.kamyon.kasa, D.karanlik); else if (n.koyun) G.koyun(c, n); else if (n === o) G.kisi(c, o, 'gokce', D.zaman); else if (n.kisi) G.kisi(c, n, n.kisi, D.zaman); else G.onlardanBiri(c, n, D.zaman); });

    if (D.karsi) G.sozBalonu(c, D.karsi.x, D.karsi.y - 48);

    // Kilitli deponun çatısı ve kapısı
    if (!D.kilitAcik && gorunur(H.kilit, 260)) G.kilitliDepo(c);

    // Çatılar: içeri girince ya da kapıya varınca açılır.
    H.yapilar.forEach(function (m) {
      if (!gorunur({ x: (m.x + m.w / 2) * K, y: (m.y + m.h / 2) * K }, 360)) return;
      var ac = !D.kamyon.binili && H.icinde({ x: m.x - 0.2, y: m.y - 1, w: m.w + 0.4, h: m.h + 1.6 }, o.x, o.y);
      m.saydam = m.saydam === undefined ? 1 : m.saydam + ((ac ? 0 : 1) - m.saydam) * Math.min(1, dt * 6);
      if (m.saydam <= 0.02) return;
      var r = catiResmi(m); c.globalAlpha = m.saydam; c.drawImage(r, (m.x - 1) * K, (m.y - 1) * K, (m.w + 2) * K, (m.h + 2) * K); c.globalAlpha = 1;
    });

    for (i = 0; i < yakinAgac.length; i++) {
      p = yakinAgac[i]; var ax = p.x * K + 16, ay = p.y * K + 14;
      c.globalAlpha = Math.hypot(ax - o.x, ay - o.y) < 40 ? 0.45 : 1; G.agacTepe(c, p);
    }
    c.globalAlpha = 1;

    EF.ust(c, D, cam, gw, gh);

    // Yavaş geçen bulut gölgeleri
    if (D.karanlik < 0.9) {
      c.globalAlpha = 1 - D.karanlik;
      var bb = 900, bx = (D.zaman * 9) % bb, by = (D.zaman * 4) % bb;
      for (y = Math.floor((cam.y - by) / bb); y * bb + by < cam.y + gh; y++) for (x = Math.floor((cam.x - bx) / bb); x * bb + bx < cam.x + gw; x++)
        c.drawImage(bulut, x * bb + bx, y * bb + by, bb, bb);
      c.globalAlpha = 1;
    }

    c.setTransform(1, 0, 0, 1, 0, 0); EF.gok(c, D, T.width, T.height, cam, olcek); c.setTransform(olcek, 0, 0, olcek, -kx, -ky);

    // Akşam
    var k = D.karanlik;
    if (k > 0) {
      c.setTransform(1, 0, 0, 1, 0, 0);
      var sx = (o.x - cam.x) * olcek, sy = (o.y - cam.y) * olcek, yr = Math.min(T.width, T.height);
      c.fillStyle = 'rgba(196,98,40,' + 0.24 * Math.sin(Math.PI * Math.min(1, k * 1.1)) + ')'; c.fillRect(0, 0, T.width, T.height);
      var g = c.createRadialGradient(sx, sy, yr * 0.12, sx, sy, yr * 0.75);
      g.addColorStop(0, 'rgba(18,24,46,' + 0.38 * k + ')'); g.addColorStop(1, 'rgba(12,16,34,' + 0.77 * k + ')');
      c.fillStyle = g; c.fillRect(0, 0, T.width, T.height);
      c.setTransform(olcek, 0, 0, olcek, -kx, -ky); c.globalCompositeOperation = 'lighter';
      if (D.ekip.isik && D.ekip.jenerator) H.isiklar.forEach(function (l) {
        var q = { x: l[0] * K, y: l[1] * K }; if (!gorunur(q, 80)) return;
        var r = c.createRadialGradient(q.x, q.y, 2, q.x, q.y, 70);
        r.addColorStop(0, 'rgba(255,190,95,' + 0.6 * k + ')'); r.addColorStop(1, 'rgba(255,160,60,0)');
        c.fillStyle = r; c.fillRect(q.x - 70, q.y - 70, 140, 140);
      });
      EF.isiklar(c, D);
      c.globalCompositeOperation = 'source-over';
    }

    // Kenarlar hafif koyu, ışık ortada
    c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(kenar, 0, 0, T.width, T.height); c.setTransform(olcek, 0, 0, olcek, -kx, -ky);

    // Ses halkaları
    D.halkalar.forEach(function (h) {
      var u = h.t / h.omur, r = h.r * (1 - (1 - u) * (1 - u));
      c.strokeStyle = 'rgba(255,248,222,' + (1 - u) * h.koyu + ')'; c.lineWidth = 2; c.beginPath(); c.arc(h.x, h.y, r, 0, 7); c.stroke();
      c.fillStyle = 'rgba(255,248,222,' + (1 - u) * 0.07 + ')'; c.fill();
    });

    yonOklari(D, cam);
    onHazirla(Math.floor(kx / b), Math.floor(ky / b), Math.ceil(T.width / b), Math.ceil(T.height / b));
  }

  // Birazdan görünecek komşu parçaları, her karede bir tane, önceden çizer: yürürken takılma olmaz.
  function onHazirla(x0, y0, w, h) {
    for (var y = y0 - 1; y <= y0 + h + 1; y++) for (var x = x0 - 1; x <= x0 + w + 1; x++) {
      if (x < 0 || y < 0 || x * PARCA >= H.W || y * PARCA >= H.H || parcalar.has(x + ',' + y)) continue;
      parca(x, y); return;
    }
  }

  function yonOklari(D, cam) {
    if (D.mod === 'baslik' || D.mod === 'sabah' || D.mod === 'aksam' || D.mod === 'kapi') return;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    var w = innerWidth, h = innerHeight, oran = olcek / dpr, konan = [];
    function ok(hedef, yazi) {
      var x = (hedef.x - cam.x) * oran, y = (hedef.y - cam.y) * oran;
      if (x > 10 && x < w - 10 && y > 60 && y < h - 40) return;
      var a = Math.atan2(y - h * 0.45, x - w / 2);
      x = sinirla(x, 42, w - 42); y = sinirla(y, 150, h - (x > w - 190 ? 330 : 250));
      konan.forEach(function (k) { if (Math.abs(k[0] - x) < 56 && Math.abs(k[1] - y) < 46) y = k[1] + (k[1] > h / 2 ? -48 : 48); }); // oklar üst üste binmesin
      konan.push([x, y]);
      c.font = '600 13px "Roboto Condensed","Avenir Next Condensed",sans-serif-condensed,sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillStyle = 'rgba(24,30,26,.78)'; c.beginPath(); c.arc(x, y, 13, 0, 7); c.fill();
      c.lineWidth = 3; c.lineJoin = 'round'; c.strokeStyle = 'rgba(24,30,26,.78)'; c.strokeText(yazi, x, y + 24);
      c.fillStyle = '#f4ead0'; c.fillText(yazi, x, y + 24);
      c.save(); c.translate(x, y); c.rotate(a); c.beginPath(); c.moveTo(8, 0); c.lineTo(-5, -6); c.lineTo(-2, 0); c.lineTo(-5, 6); c.fill(); c.restore();
    }
    if (!D.lojmanda) ok(H.lojmanKapi, YV.metin.harita.lojmanOk);
    var yeni = D.esyalar.filter(function (e) { return e.yer === 'isaret' && !e.alindi; })[0];
    if (yeni && !D.karanlik) ok(yeni, YV.metin.harita.isaretOk);
    var he = D.ekip.hedef, q = H.bolgeler[he];
    if (!D.karanlik && D.bolge !== he) ok(he === 'market' ? H.marketKapi : { x: (q.x + q.w / 2) * K, y: (q.y + q.h / 2) * K }, YV.metin.bolge[he]);
    if (!D.kamyon.binili && !D.lojmanda && !YV.kamyon.evde(D)) ok(D.kamyon, YV.metin.harita.kamyonOk);
  }

  addEventListener('resize', boyutla);
  boyutla();
  YV.cizim = { ciz: ciz };
})();
