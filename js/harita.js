// HARİTA: zemin, engeller, eşya ve kişi yerleri. Ölçüler kare cinsinden.
(function () {
  var K = YV.ayar.kare, W = 140, H = 170, OX = 46, OY = 40; // OX, OY: lojman ve sokağın büyük haritadaki yeri
  var sx = 0, sy = 0, cizgi = {}, yapilar = [], bolgeler, esyalar = [], onlar = [];
  var zemin = [], engel = new Uint8Array(W * H); // engel: 0 boş, 1 herkese kapalı, 2 yalnız onlara kapalı
  var nesneler = [];
  for (var i = 0; i < W * H; i++) zemin.push('cimen');

  function alan(x, y, w, h, tip) {
    x += sx; y += sy;
    for (var b = y; b < y + h; b++) for (var a = x; a < x + w; a++) zemin[b * W + a] = tip;
  }
  function kapat(x, y, w, h, deger) {
    x += sx; y += sy;
    for (var b = y; b < y + h; b++) for (var a = x; a < x + w; a++) engel[b * W + a] = deger;
  }
  function koy(tip, x, y, w, h, ek) {
    var n = Object.assign({ tip: tip, x: x + sx, y: y + sy, w: w, h: h }, ek);
    nesneler.push(n);
    if (!n.gecilir) kapat(x, y, w, h, 1);
    return n;
  }

  // Yol. cizgi: ortadaki kesik çizgi (1 yatay, 2 dikey)
  function yol(x, y, w, h, tip) {
    alan(x, y, w, h, tip || 'asfalt'); if (tip) return;
    if (w > h) for (var a = x; a < x + w; a++) cizgi[(y + (h >> 1)) * W + a] = 1;
    else for (var b = y; b < y + h; b++) cizgi[b * W + x + (w >> 1)] = 2;
  }
  // İçine girilen bina. kapilar: duvardaki açıklıklar [x, y, genişlik], raflar: [x, y, genişlik] (binanın köşesine göre)
  function yapi(tip, x, y, w, h, kapilar, raflar) {
    alan(x + 1, y + 1, w - 2, h - 2, 'market');
    koy('duvar', x, y + 1, 1, h - 2); koy('duvar', x + w - 1, y + 1, 1, h - 2);
    [0, h - 1].forEach(function (d) {
      var a = 0; kapilar.filter(function (k) { return k[1] === d; }).sort(function (p, q) { return p[0] - q[0]; }).concat([[w, d, 0]]).forEach(function (k) {
        if (k[0] > a) koy('duvar', x + a, y + d, k[0] - a, 1); if (k[2]) alan(x + k[0], y + d, k[2], 1, 'market'); a = k[0] + k[2];
      });
    });
    raflar.forEach(function (r) { koy('raf', x + r[0], y + r[1], r[2], 1); });
    yapilar.push({ tip: tip, x: x, y: y, w: w, h: h, kapilar: kapilar });
  }
  function esya(yer, liste) { liste.forEach(function (e) { for (var i = 1; i < e.length; i++) esyalar.push([e[0], e[i][0], e[i][1], yer]); }); }

  // --- Büyük harita: yollar ---
  alan(3, 60, 134, 1, 'kaldirim'); alan(3, 66, 134, 1, 'kaldirim');
  yol(22, 22, 92, 5); yol(22, 22, 4, 121); yol(3, 61, 134, 5); yol(108, 6, 6, 158);
  yol(22, 140, 92, 3, 'toprak');
  yol(68, 97, 22, 2, 'toprak'); yol(88, 97, 2, 44, 'toprak'); yol(89, 86, 8, 2, 'toprak');

  // Mahalle
  koy('ev', 28, 52, 7, 7, { renk: 1 }); koy('ev', 28, 68, 7, 6, { renk: 0 }); koy('ev', 28, 78, 7, 6, { renk: 2 });
  yapi('evA', 36, 50, 9, 9, [[4, 8, 2]], [[1, 2, 3], [5, 5, 3]]); yapi('evB', 36, 69, 9, 9, [[3, 8, 2], [6, 0, 1]], [[1, 3, 3], [5, 5, 3]]);
  koy('araba', 31, 62, 2, 1, { renk: 1 }); koy('araba', 41, 65, 2, 1, { renk: 2 });
  esya('mahalle', [['konserve', [37.6, 52.5], [42, 55.5]], ['su', [39, 52.5], [37.8, 72.5]], ['pil', [43.2, 55.5]], ['ilac', [42, 74.5]], ['un', [38.9, 72.5]]]);
  // Okul
  yapi('okul', 4, 43, 16, 14, [[7, 13, 2], [3, 0, 2]], [[2, 3, 4], [9, 3, 4], [2, 6, 4], [9, 6, 4], [2, 9, 4], [9, 9, 4]]);
  alan(8, 57, 8, 3, 'beton'); koy('bayrak', 18, 58, 1, 1); koy('bank', 5, 58, 2, 1);
  esya('okul', [['pil', [6.8, 46.5], [14, 49.5]], ['su', [13.6, 46.5], [7, 52.5], [15.5, 52.5]], ['ilac', [9, 49.5]], ['konserve', [15.6, 46.5], [8.8, 52.5]]]);
  koy('bank', 8, 71, 2, 1); koy('bank', 13, 74, 2, 1); koy('tulumba', 11, 72, 1, 1);
  // Eczane
  yapi('eczane', 95, 50, 10, 9, [[4, 8, 2]], [[1, 2, 3], [6, 2, 3], [1, 5, 3], [6, 5, 3]]); koy('ev', 96, 68, 8, 6, { renk: 2 });
  esya('eczane', [['ilac', [96.8, 52.5], [98.4, 52.5], [102, 52.5], [97, 55.5]], ['su', [103, 55.5]], ['pil', [101.7, 55.5]]]);
  // Hastane
  yapi('hastane', 117, 41, 19, 17, [[8, 16, 3], [2, 0, 2]], [[2, 3, 5], [12, 3, 5], [2, 7, 5], [12, 7, 5], [2, 11, 5], [12, 11, 5]]);
  alan(117, 58, 19, 2, 'beton'); koy('araba', 119, 62, 2, 1, { renk: 3 }); koy('araba', 129, 64, 2, 1, { renk: 3 });
  esya('hastane', [['ilac', [119.8, 44.5], [122, 44.5], [130, 44.5], [133, 48.5], [120.5, 48.5], [131, 52.5]], ['su', [132.8, 44.5], [122.5, 52.5]], ['yakit', [134.6, 42.6]], ['pil', [122.8, 48.5], [130, 48.5]], ['konserve', [120, 52.5], [133, 52.5]]]);
  // Sanayi
  alan(50, 6, 50, 16, 'beton');
  yapi('atolye', 52, 7, 15, 13, [[6, 12, 3]], [[2, 3, 4], [9, 3, 4], [2, 7, 4], [9, 7, 4]]); yapi('depoBina', 72, 7, 15, 13, [[3, 12, 3], [10, 0, 2]], [[2, 3, 4], [9, 3, 4], [2, 7, 4], [9, 7, 4]]);
  koy('cop', 90, 10, 2, 1); koy('cop', 90, 14, 2, 1); koy('araba', 93, 17, 2, 1, { renk: 1 }); koy('araba', 68, 24, 2, 1, { renk: 0 }); koy('araba', 50, 20, 2, 1, { renk: 2 });
  esya('sanayi', [['yakit', [55, 10.5], [63, 14.5], [75.5, 10.5], [83, 14.5], [93.5, 12]], ['pil', [62.2, 10.5], [56, 14.5], [84, 10.5]], ['konserve', [76, 14.5]], ['su', [82, 10.5]]]);
  // Un fabrikası ve siren
  alan(3, 18, 19, 5, 'beton');
  yapi('fabrika', 3, 4, 17, 14, [[6, 13, 3], [12, 0, 2]], [[2, 3, 5], [10, 3, 5], [2, 6, 5], [10, 6, 5], [2, 9, 5], [10, 9, 5]]);
  koy('silo', 22, 6, 4, 4); koy('silo', 22, 12, 4, 4); koy('siren', 16, 20, 1, 1);
  esya('fabrika', [['un', [6, 7.5], [8.5, 7.5], [14, 7.5], [17, 7.5], [7, 10.5], [15.5, 10.5], [6, 13.5], [16, 13.5]], ['yakit', [18.6, 15.8]], ['pil', [14, 13.5]]]);
  // Çevre yolu ve tünel
  koy('tunel', 106, 2, 10, 4); koy('araba', 109, 10, 1, 2, { renk: 1 }); koy('araba', 112, 15, 1, 2, { renk: 0 }); koy('araba', 109, 32, 1, 2, { renk: 2 }); koy('araba', 111, 84, 1, 2, { renk: 1 });
  koy('araba', 109, 104, 1, 2, { renk: 2 }); koy('araba', 112, 128, 1, 2, { renk: 0 }); koy('barikat', 108, 162, 6, 1);
  esya('tunel', [['yakit', [108.6, 8], [113.4, 13]], ['ilac', [113.2, 8.2]], ['un', [110.6, 7.2]], ['konserve', [108.5, 14.2], [113.5, 18]]]);
  // Çiftlik evi ve mera
  yapi('ciftlik', 95, 77, 10, 9, [[4, 8, 2]], [[1, 2, 3], [6, 2, 3], [6, 5, 3]]); koy('balya', 93, 88, 1, 1); koy('balya', 105, 89, 1, 1);
  esya('ciftlik', [['konserve', [96.8, 79.5]], ['un', [98.2, 79.5]], ['su', [102, 79.5]], ['yakit', [103, 82.5]]]);
  // Köy
  koy('ev', 48, 131, 7, 6, { renk: 0 }); koy('ev', 72, 131, 7, 6, { renk: 2 }); koy('ev', 66, 147, 7, 6, { renk: 1 }); koy('ev', 92, 131, 7, 6, { renk: 1 });
  yapi('koyA', 59, 129, 9, 9, [[4, 8, 2]], [[1, 2, 3], [5, 5, 3]]); yapi('koyB', 54, 146, 9, 9, [[4, 0, 2], [3, 8, 2]], [[1, 3, 3], [5, 5, 3]]);
  koy('tulumba', 77, 146, 1, 1); alan(30, 147, 20, 10, 'ekin'); alan(82, 147, 18, 10, 'ekin'); koy('balya', 52, 158, 1, 1);
  esya('koy', [['un', [60.7, 131.5], [56, 149.5]], ['konserve', [62.2, 131.5], [65, 134.5], [60.2, 151.5]], ['su', [66.2, 134.5]], ['yakit', [61.2, 153.2]], ['ilac', [61.4, 151.5]]]);

  // --- Lojman ve sokak (kendi köşesine göre yazıldı) ---
  sx = OX; sy = OY;
  alan(17, 3, 16, 4, 'beton');          // marketin arkası
  [9, 16, 33, 40].forEach(function (x) { alan(x, 7, 1, 13, 'toprak'); });
  koy('ev', 2, 13, 7, 6, { renk: 0 });
  koy('ev', 10, 12, 6, 7, { renk: 1 });
  koy('ev', 34, 12, 6, 7, { renk: 2 });
  koy('ev', 41, 13, 6, 6, { renk: 0 });
  koy('ev', 2, 28, 7, 5, { renk: 2 });
  koy('ev', 10, 28, 6, 5, { renk: 0 });
  koy('ev', 18, 28, 6, 5, { renk: 1 });
  koy('ev', 32, 28, 7, 5, { renk: 1 });
  koy('ev', 41, 28, 5, 5, { renk: 2 });
  koy('araba', 8, 21, 2, 1, { renk: 0 });
  koy('araba', 15, 25, 2, 1, { renk: 1 });
  koy('araba', 35, 21, 2, 1, { renk: 2 });
  koy('araba', 40, 25, 2, 1, { renk: 0 });

  // --- Market ---
  var market = { x: 17, y: 7, w: 16, h: 13 };
  alan(18, 8, 14, 11, 'market');
  koy('duvar', 17, 7, 2, 1); koy('duvar', 21, 7, 12, 1);
  koy('duvar', 17, 19, 7, 1); koy('duvar', 26, 19, 7, 1);
  koy('duvar', 17, 8, 1, 11); koy('duvar', 32, 8, 1, 11);
  alan(24, 19, 2, 1, 'market'); alan(19, 7, 2, 1, 'market');
  [10, 13, 16].forEach(function (y) { koy('raf', 20, y, 4, 1); koy('raf', 26, y, 4, 1); });
  koy('kasa', 27, 18, 2, 1);
  koy('cop', 27, 3, 2, 1); koy('cop', 22, 3, 2, 1);

  // Kilitli depo: kapısını Yağız açar.
  alan(33, 3, 1, 4, 'beton'); alan(35, 4, 4, 3, 'market');
  koy('duvar', 34, 3, 6, 1); koy('duvar', 34, 7, 6, 1); koy('duvar', 39, 4, 1, 3);
  koy('duvar', 34, 4, 1, 1); koy('duvar', 34, 6, 1, 1);
  koy('kilitKapi', 34, 5, 1, 1);
  var kilit = { x: (OX + 34.5) * K, y: (OY + 5.5) * K };
  function kilitAc(acik) { kapat(OX + 34, OY + 5, 1, 1, acik ? 2 : 1); } // açılsa da onlar giremez

  // --- Tarla ve yol ---
  alan(27, 26, 2, 20, 'toprak');
  alan(22, 44, 7, 2, 'toprak');
  alan(22, 44, 2, 16, 'toprak');
  alan(4, 36, 20, 7, 'ekin');
  alan(31, 36, 13, 9, 'ekin');
  alan(4, 48, 16, 9, 'ekin');
  alan(27, 48, 17, 9, 'ekin');
  koy('balya', 25, 38, 1, 1); koy('balya', 25, 39, 1, 1);
  koy('balya', 30, 47, 1, 1); koy('balya', 20, 53, 1, 1);

  // --- Lojman ---
  var lojman = { x: 8, y: 60, w: 31, h: 24 };
  alan(9, 61, 29, 22, 'cimen');
  alan(21, 60, 4, 17, 'beton');
  alan(18, 65, 10, 1, 'beton'); alan(18, 73, 10, 1, 'beton'); alan(18, 79, 1, 1, 'beton');
  koy('tel', 8, 60, 14, 1); koy('tel', 24, 60, 15, 1);
  koy('tel', 8, 83, 31, 1);
  koy('tel', 8, 61, 1, 22); koy('tel', 38, 61, 1, 22);
  koy('kapi', 22, 60, 2, 1, { gecilir: true }); kapat(22, 60, 2, 1, 2);
  koy('lojmanBina', 11, 63, 7, 5); koy('lojmanBina', 28, 63, 7, 5);
  koy('lojmanBina', 11, 71, 7, 5); koy('lojmanBina', 28, 71, 7, 5);
  koy('lojmanBina', 11, 78, 7, 4);
  koy('ahir', 28, 78, 8, 4);
  koy('tulumba', 19, 69, 1, 1);
  koy('jenerator', 26, 68, 1, 1);
  koy('camasir', 12, 69, 5, 1, { gecilir: true });
  koy('bank', 26, 76, 2, 1);
  alan(20, 78, 6, 4, 'bahce');
  koy('depo', 22, 73, 2, 1, { gecilir: true });

  // --- Ağaçlar --- (haritanın kenarı ve birkaç tane içeride)
  function agac(x, y) { var k = (y + sy) * W + x + sx; if (!engel[k] && zemin[k] === 'cimen') koy('agac', x, y, 1, 1); }
  [[3, 4], [7, 6], [11, 5], [13, 9], [5, 10], [41, 6], [44, 3], [37, 9], [44, 10], [3, 34], [14, 34], [25, 34], [35, 34],
   [43, 34], [2, 46], [9, 45], [17, 46], [33, 46], [40, 46], [45, 51], [2, 52], [4, 62], [5, 70], [3, 78], [42, 64], [44, 72], [41, 80],
   [10, 69], [36, 69], [19, 62], [27, 61], [20, 76], [36, 76]].forEach(function (a) { agac(a[0], a[1]); });
  yapilar.push({ tip: 'market', x: market.x + OX, y: market.y + OY, w: market.w, h: market.h, kapilar: [] });
  sx = sy = 0;
  // Haritanın kenarı orman, içeride seyrek ağaç kümeleri. Yolların ve kapıların dibine ağaç konmaz.
  function rast(a, b) { var s = Math.sin(a * 91.7 + b * 47.3) * 9631.7; return s - Math.floor(s); }
  function bos(x, y) { for (var b = -1; b <= 1; b++) for (var a = -1; a <= 1; a++) { var k = (y + b) * W + x + a; if (engel[k] === 1 || zemin[k] !== 'cimen') return false; } return true; }
  for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) {
    var kenar = Math.min(x, y, W - 1 - x, H - 1 - y);
    if (kenar < 2) { if ((x + y) % 2 === 0 || kenar === 0) agac(x, y); kapat(x, y, 1, 1, 1); }
    else if (x > 54 && x < 85 && y > 99 && y < 124) continue;
    else if (rast(x, y) < (Math.sin(x * 0.19) + Math.sin(y * 0.16 + 1) > 0.9 ? 0.16 : 0.03) && bos(x, y)) agac(x, y);
  }

  function kareEngel(x, y) { return (x < 0 || y < 0 || x >= W || y >= H) ? 1 : engel[y * W + x]; }
  function kapaliMi(x, y, onlarMi) { var e = kareEngel(x, y); return e === 1 || (onlarMi && e === 2); }
  function zeminTip(px, py) { return zemin[Math.floor(py / K) * W + Math.floor(px / K)] || 'cimen'; }

  // Daireyi duvarların dışına iter.
  function carpis(v, r, onlarMi) {
    var cx = Math.floor(v.x / K), cy = Math.floor(v.y / K);
    for (var b = cy - 1; b <= cy + 1; b++) for (var a = cx - 1; a <= cx + 1; a++) {
      if (!kapaliMi(a, b, onlarMi)) continue;
      var nx = Math.max(a * K, Math.min(v.x, a * K + K)), ny = Math.max(b * K, Math.min(v.y, b * K + K));
      var dx = v.x - nx, dy = v.y - ny, d = Math.hypot(dx, dy);
      if (d > 0 && d < r) { v.x = nx + dx / d * r; v.y = ny + dy / d * r; }
    }
  }

  // İki nokta arasında duvar var mı? gen: yolun yarı genişliği.
  function yolAcik(x0, y0, x1, y1, gen, onlarMi) {
    var dx = x1 - x0, dy = y1 - y0, d = Math.hypot(dx, dy) || 1, n = Math.ceil(d / 10);
    var px = -dy / d * gen, py = dx / d * gen;
    for (var i = 0; i <= n; i++) {
      var x = x0 + dx * i / n, y = y0 + dy * i / n;
      if (kapaliMi(Math.floor((x + px) / K), Math.floor((y + py) / K), onlarMi)) return false;
      if (gen && kapaliMi(Math.floor((x - px) / K), Math.floor((y - py) / K), onlarMi)) return false;
    }
    return true;
  }

  // Hedef kareden başlayıp her kareye uzaklık yazar. Kalabalık aynı alanı paylaşır.
  function uzaklikAlani(tx, ty, onlarMi, enCok) {
    var alan = new Int16Array(W * H).fill(-1), kuyruk = new Int32Array(W * H), bas = 0, son = 0;
    alan[ty * W + tx] = 0; kuyruk[son++] = ty * W + tx;
    while (bas < son) {
      var k = kuyruk[bas++], x = k % W, y = (k / W) | 0;
      if (enCok && alan[k] >= enCok) break;
      for (var i = 0; i < 4; i++) {
        var a = x + (i === 0) - (i === 1), b = y + (i === 2) - (i === 3);
        if (kapaliMi(a, b, onlarMi) || alan[b * W + a] >= 0) continue;
        alan[b * W + a] = alan[k] + 1; kuyruk[son++] = b * W + a;
      }
    }
    return alan;
  }
  var onbellek = new Map();
  function yolAlani(tx, ty) {
    var k = ty * W + tx, a = onbellek.get(k);
    if (a) onbellek.delete(k); else a = uzaklikAlani(tx, ty, true, 110);
    onbellek.set(k, a);
    if (onbellek.size > 12) onbellek.delete(onbellek.keys().next().value);
    return a;
  }
  // Uzaklık alanında bir sonraki karenin ortası.
  function sonrakiKare(alan, px, py, onlarMi) {
    var x = Math.floor(px / K), y = Math.floor(py / K), iyi = alan[y * W + x], s = null;
    if (iyi < 0) iyi = 1e9;
    for (var b = -1; b <= 1; b++) for (var a = -1; a <= 1; a++) {
      if ((!a && !b) || kapaliMi(x + a, y + b, onlarMi)) continue;
      if (a && b && (kapaliMi(x + a, y, onlarMi) || kapaliMi(x, y + b, onlarMi))) continue;
      var d = alan[(y + b) * W + x + a];
      if (d >= 0 && d < iyi) { iyi = d; s = { x: (x + a + 0.5) * K, y: (y + b + 0.5) * K }; }
    }
    return s;
  }

  // Onların ulaşabildiği yerler. Ses lojmanın içindeyse en yakın dış noktaya (tellere) giderler.
  var disAlan = uzaklikAlani(OX + 24, OY + 23, true);
  function ulasilir(px, py) {
    var x = Math.floor(px / K), y = Math.floor(py / K);
    if (disAlan[y * W + x] >= 0) return { x: px, y: py };
    var iyi = Infinity, s = null;
    for (var k = 0; k < W * H; k++) {
      if (disAlan[k] < 0) continue;
      var a = (k % W + 0.5) * K, b = (((k / W) | 0) + 0.5) * K, d = (a - px) * (a - px) + (b - py) * (b - py);
      if (d < iyi) { iyi = d; s = { x: a, y: b }; }
    }
    return s;
  }

  function icinde(d, px, py) { return px >= d.x * K && py >= d.y * K && px < (d.x + d.w) * K && py < (d.y + d.h) * K; }

  // Bölgeler: haritadaki adları, sınırları ve orada bekleyenlerin sayısı. Uzaklaştıkça artar.
  bolgeler = {
    lojman: { x: 54, y: 100, w: 31, h: 24 }, market: { x: 46, y: 42, w: 46, h: 34 }, mahalle: { x: 27, y: 48, w: 19, h: 38, kisi: 5 }, ciftlik: { x: 91, y: 75, w: 16, h: 24, kisi: 2 },
    eczane: { x: 93, y: 48, w: 14, h: 20, kisi: 5 }, okul: { x: 3, y: 42, w: 19, h: 24, kisi: 7 }, koy: { x: 46, y: 127, w: 54, h: 32, kisi: 8 }, sanayi: { x: 48, y: 5, w: 52, h: 24, kisi: 9 },
    hastane: { x: 115, y: 40, w: 22, h: 27, kisi: 13 }, fabrika: { x: 3, y: 3, w: 24, h: 21, kisi: 10 }, tunel: { x: 105, y: 2, w: 12, h: 20, kisi: 10 }
  };
  Object.keys(bolgeler).forEach(function (ad, n) {
    var b = bolgeler[ad], kac = b.kisi || 0;
    for (var i = 0; kac && i < 400; i++) { // yerleri hep aynı çıkar
      var x = Math.floor(b.x + rast(i, n + 3) * b.w), y = Math.floor(b.y + rast(n + 9, i) * b.h);
      if (disAlan[y * W + x] < 0 || Math.hypot(x - 99, y - 92) < 7 || onlar.some(function (o) { return Math.hypot(o[0] - x, o[1] - y) < 2.5; })) continue;
      onlar.push([x + 0.5, y + 0.5]); kac--;
    }
  });
  [[109.5, 45], [111, 60], [110, 75], [111, 95], [110, 118], [24, 35], [23.5, 90], [24, 120], [40, 24], [102, 24]].forEach(function (o) { onlar.push(o); });
  function kay(l) { return l.map(function (e) { var i = typeof e[0] === 'string' ? 1 : 0, y = e.slice(); y[i] += OX; y[i + 1] += OY; return y; }); }
  function kayNesne(n) { Object.keys(n).forEach(function (k) { n[k] = [n[k][0] + OX, n[k][1] + OY]; }); return n; }
  function kaydir(d) { return { x: d.x + OX, y: d.y + OY, w: d.w, h: d.h }; }

  YV.harita = {
    W: W, H: H, zemin: zemin, nesneler: nesneler, market: kaydir(market), lojman: kaydir(lojman), cizgi: cizgi, yapilar: yapilar, bolgeler: bolgeler, suruYeri: { x: 99 * K, y: 92 * K },
    sokakY: (OY + 34) * K, siren: { x: 16.5 * K, y: 20.5 * K, siren: true }, kamyonYeri: { x: (OX + 26.5) * K, y: (OY + 56.5) * K, aci: -Math.PI / 2 },
    baslangic: { x: (OX + 23) * K, y: (OY + 70) * K },
    depo: { x: (OX + 23) * K, y: (OY + 73.5) * K },
    marketKapi: { x: (OX + 25) * K, y: (OY + 20) * K }, lojmanKapi: { x: (OX + 23) * K, y: (OY + 60.5) * K },
    esyalar: kay([
      ['un', 20.6, 10.5], ['konserve', 22.5, 10.5], ['ilac', 26.6, 10.5], ['ilac', 29, 10.5],
      ['su', 20.6, 13.5], ['su', 22.6, 13.5], ['konserve', 26.6, 13.5], ['un', 28.8, 13.5],
      ['pil', 20.6, 16.5], ['konserve', 23.2, 16.5], ['pil', 26.8, 16.5], ['su', 29, 16.5],
      ['pil', 28.4, 18.5], ['konserve', 18.8, 8.8], ['yakit', 26.4, 5.2], ['yakit', 39, 26.6],
      ['yakit', 38.4, 4.6, 'kilitli'], ['yakit', 38.4, 6.3, 'kilitli'], ['un', 37.2, 4.5, 'kilitli'], ['ilac', 36.2, 4.5, 'kilitli'], ['konserve', 37, 6.5, 'kilitli']
    ]).concat(esyalar),
    onlar: YV.gezinti ? [] : kay([
      [33, 41], [17.5, 50],
      [7, 24], [14, 22.6], [21.3, 23.6], [30.4, 21.8], [33.5, 24.6], [40, 23],
      [21.5, 11.8], [28.5, 14.8], [30.8, 9],
      [25, 5.5], [33.5, 9.5]
    ]).concat(onlar),
    isaretYerleri: kay([[3.5, 11.5], [43.5, 11.5], [12.5, 10.6], [37.5, 34.6], [11.5, 34.6], [6.5, 46]]),
    karsilasma: kay([[30, 35.4], [20.6, 46.6], [34, 20.5], [24.8, 56.5], [16.5, 20.5]]), // geri çevrilenlerin görünebileceği yerler
    kilit: kilit, kilitAc: kilitAc,
    // Herkesin lojmanda işini yaptığı yer
    isYerleri: kayNesne({ mutfak: [19.4, 66.6], su: [20.5, 69.6], bahce: [21.5, 77.6], hayvan: [27, 79.6], jenerator: [25.5, 69.4], nobet: [24.7, 62], revir: [26.9, 74.7], harita: [26.6, 66.4], dinlen: [26.6, 77.6] }),
    bacalar: nesneler.filter(function (n) { return n.tip === 'lojmanBina'; }).map(function (n) { return [(n.x + n.w * 0.24) * K + 6, n.y * K + 6]; }),
    isiklar: kay([[13, 67.5], [16, 67.5], [30, 67.5], [33, 67.5], [13, 75.5], [16, 75.5], [30, 75.5], [33, 75.5], [14.5, 81.5], [22, 59.6], [24, 59.6]]),
    kapaliMi: kapaliMi, zeminTip: zeminTip, carpis: carpis, yolAcik: yolAcik,
    uzaklikAlani: uzaklikAlani, yolAlani: yolAlani, sonrakiKare: sonrakiKare, ulasilir: ulasilir, icinde: icinde
  };
})();
