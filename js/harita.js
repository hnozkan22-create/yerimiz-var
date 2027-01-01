// HARİTA: zemin, engeller, eşya ve kişi yerleri. Ölçüler kare cinsinden.
(function () {
  var K = YV.ayar.kare, W = 48, H = 91;
  var zemin = [], engel = new Uint8Array(W * H); // engel: 0 boş, 1 herkese kapalı, 2 yalnız onlara kapalı
  var nesneler = [];
  for (var i = 0; i < W * H; i++) zemin.push('cimen');

  function alan(x, y, w, h, tip) {
    for (var b = y; b < y + h; b++) for (var a = x; a < x + w; a++) zemin[b * W + a] = tip;
  }
  function kapat(x, y, w, h, deger) {
    for (var b = y; b < y + h; b++) for (var a = x; a < x + w; a++) engel[b * W + a] = deger;
  }
  function koy(tip, x, y, w, h, ek) {
    var n = Object.assign({ tip: tip, x: x, y: y, w: w, h: h }, ek);
    nesneler.push(n);
    if (!n.gecilir) kapat(x, y, w, h, 1);
    return n;
  }

  // --- Sokak ---
  alan(1, 21, 46, 5, 'asfalt');
  alan(1, 20, 46, 1, 'kaldirim');
  alan(1, 26, 46, 1, 'kaldirim');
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
  koy('barikat', 1, 21, 1, 5);
  koy('barikat', 46, 21, 1, 5);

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
  var kilit = { x: 34.5 * K, y: 5.5 * K };
  function kilitAc(acik) { kapat(34, 5, 1, 1, acik ? 2 : 1); } // açılsa da onlar giremez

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
  function agac(x, y) { if (!engel[y * W + x]) koy('agac', x, y, 1, 1); }
  for (var x = 0; x < W; x++) { agac(x, 0); agac(x, 1); for (var y2 = 85; y2 < H; y2++) if ((x + y2) % 2) agac(x, y2); }
  for (var y = 0; y < H; y++) { agac(0, y); agac(W - 1, y); }
  kapat(0, 0, W, 1, 1); kapat(0, 90, W, 1, 1);
  [[3, 4], [7, 6], [11, 5], [13, 9], [5, 10], [41, 6], [44, 3], [37, 9], [44, 10], [3, 34], [14, 34], [25, 34], [35, 34],
   [43, 34], [2, 46], [9, 45], [17, 46], [33, 46], [40, 46], [45, 51], [2, 52], [4, 62], [5, 70], [3, 78], [42, 64], [44, 72], [41, 80],
   [10, 69], [36, 69], [19, 62], [27, 61], [20, 76], [36, 76]].forEach(function (a) { agac(a[0], a[1]); });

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
  function uzaklikAlani(tx, ty, onlarMi) {
    var alan = new Int16Array(W * H).fill(-1), kuyruk = new Int32Array(W * H), bas = 0, son = 0;
    alan[ty * W + tx] = 0; kuyruk[son++] = ty * W + tx;
    while (bas < son) {
      var k = kuyruk[bas++], x = k % W, y = (k / W) | 0;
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
    if (a) onbellek.delete(k); else a = uzaklikAlani(tx, ty, true);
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
  var disAlan = uzaklikAlani(24, 23, true);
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

  YV.harita = {
    W: W, H: H, zemin: zemin, nesneler: nesneler, market: market, lojman: lojman,
    baslangic: { x: 23 * K, y: 70 * K },
    depo: { x: 23 * K, y: 73.5 * K },
    marketKapi: { x: 25 * K, y: 20 * K }, lojmanKapi: { x: 23 * K, y: 60.5 * K },
    esyalar: [
      ['un', 20.6, 10.5], ['konserve', 22.5, 10.5], ['ilac', 26.6, 10.5], ['ilac', 29, 10.5],
      ['su', 20.6, 13.5], ['su', 22.6, 13.5], ['konserve', 26.6, 13.5], ['un', 28.8, 13.5],
      ['pil', 20.6, 16.5], ['konserve', 23.2, 16.5], ['pil', 26.8, 16.5], ['su', 29, 16.5],
      ['pil', 28.4, 18.5], ['konserve', 18.8, 8.8], ['yakit', 26.4, 5.2], ['yakit', 39, 26.6],
      ['yakit', 38.4, 4.6, 'kilitli'], ['yakit', 38.4, 6.3, 'kilitli'], ['un', 37.2, 4.5, 'kilitli'], ['ilac', 36.2, 4.5, 'kilitli'], ['konserve', 37, 6.5, 'kilitli']
    ],
    isaretYerleri: [[3.5, 11.5], [43.5, 11.5], [12.5, 10.6], [37.5, 34.6], [11.5, 34.6], [6.5, 46]],
    karsilasma: [[30, 35.4], [20.6, 46.6], [34, 20.5], [24.8, 56.5], [16.5, 20.5]], // geri çevrilenlerin görünebileceği yerler
    kilit: kilit, kilitAc: kilitAc,
    // Herkesin lojmanda işini yaptığı yer
    isYerleri: { mutfak: [19.4, 66.6], su: [20.5, 69.6], bahce: [21.5, 77.6], hayvan: [27, 79.6], jenerator: [25.5, 69.4], nobet: [24.7, 62], revir: [26.9, 74.7], harita: [26.6, 66.4], dinlen: [26.6, 77.6] },
    onlar: [
      [33, 41], [17.5, 50],
      [7, 24], [14, 22.6], [21.3, 23.6], [30.4, 21.8], [33.5, 24.6], [40, 23],
      [21.5, 11.8], [28.5, 14.8], [30.8, 9],
      [25, 5.5], [33.5, 9.5]
    ],
    isiklar: [[13, 67.5], [16, 67.5], [30, 67.5], [33, 67.5], [13, 75.5], [16, 75.5], [30, 75.5], [33, 75.5], [14.5, 81.5], [22, 59.6], [24, 59.6]],
    kapaliMi: kapaliMi, zeminTip: zeminTip, carpis: carpis, yolAcik: yolAcik,
    uzaklikAlani: uzaklikAlani, yolAlani: yolAlani, sonrakiKare: sonrakiKare, ulasilir: ulasilir, icinde: icinde
  };
})();
