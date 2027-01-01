// GÖRSELLER: oyundaki her şeyin çizimi burada. Bir şeyin görünüşünü değiştirmek için
// yalnız onun fonksiyonu değişir; oyunun kuralları etkilenmez. Hepsi kodla çizilir.
(function () {
  var K = YV.ayar.kare, H = YV.harita;
  var R = {
    cimen: '#7c9150', ekin: '#c09a42', toprak: '#a08860', asfalt: '#62645f', kaldirim: '#a19c8c',
    beton: '#a8a290', market: '#c9c2ae', bahce: '#6e5a40',
    evCati: [['#b5623f', '#87442d', '#c97c55'], ['#8d7a68', '#6b5a4b', '#a59280'], ['#c07a46', '#925731', '#d2935e']],
    lojmanCati: ['#a84c35', '#7c3424', '#c06a4c'], araba: ['#8d9a9b', '#9b5b48', '#c2b48e', '#e9e6da'],
    golge: 'rgba(25,28,20,.28)'
  };
  // Hep aynı sonucu veren rastgelelik: harita her açılışta aynı görünür.
  function rast(x, y, n) { var s = Math.sin(x * 127.1 + y * 311.7 + n * 74.7) * 43758.5453; return s - Math.floor(s); }
  function yuvarlak(c, x, y, w, h, r) { c.beginPath(); c.roundRect ? c.roundRect(x, y, w, h, r) : c.rect(x, y, w, h); c.fill(); }
  function daire(c, x, y, r) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
  function oval(c, x, y, a, b) { c.beginPath(); c.ellipse(x, y, a, b, 0, 0, 7); c.fill(); }

  // ---------- Zemin ----------
  function zeminCiz(c, kx, ky) {
    var tip = H.zemin[ky * H.W + kx], x = kx * K, y = ky * K, i, a, b;
    c.fillStyle = R[tip]; c.fillRect(x, y, K, K);
    function r(n) { return rast(kx, ky, n); }
    if (tip === 'cimen') {
      var buyuk = Math.sin(kx * 0.55 + Math.sin(ky * 0.4) * 2) + Math.sin(ky * 0.47 + kx * 0.2);
      c.fillStyle = buyuk > 0 ? 'rgba(178,176,88,' + buyuk * 0.13 + ')' : 'rgba(48,84,48,' + -buyuk * 0.15 + ')'; c.fillRect(x, y, K, K);
      c.fillStyle = r(9) > 0.5 ? 'rgba(160,165,95,.20)' : 'rgba(70,90,50,.20)';
      oval(c, x + r(1) * K, y + r(2) * K, 8 + r(3) * 14, 6 + r(4) * 10);
      c.strokeStyle = 'rgba(62,76,40,.55)'; c.lineWidth = 1.2; c.beginPath();
      for (i = 0; i < 6; i++) { a = x + r(10 + i) * K; b = y + r(20 + i) * K; c.moveTo(a, b); c.lineTo(a - 2, b - 5); c.moveTo(a, b); c.lineTo(a + 2, b - 4); }
      c.stroke();
      if (r(30) > 0.84) for (i = 0; i < 4; i++) { c.fillStyle = ['#f3ead0', '#e3b94d', '#d0694f'][Math.floor(r(31) * 3)]; daire(c, x + r(32) * K + (r(34 + i) - 0.5) * 16, y + r(33) * K + (r(44 + i) - 0.5) * 12, 2); }
      if (r(60) > 0.94) { c.fillStyle = 'rgba(25,30,20,.3)'; oval(c, x + 15, y + 19, 7, 4); c.fillStyle = '#a19d8d'; oval(c, x + 13, y + 16, 6.5, 5); c.fillStyle = '#bdb9a8'; oval(c, x + 12, y + 14.5, 3.5, 2.3); }
    } else if (tip === 'ekin') {
      c.fillStyle = '#a5873e'; for (i = 0; i < 4; i++) c.fillRect(x, y + i * 8 + 5, K, 3);
      c.lineWidth = 1.5;
      for (i = 0; i < 12; i++) {
        a = x + (i % 4) * 8 + r(i) * 6; b = y + ((i / 4) | 0) * 11 + 8 + r(i + 20) * 4;
        c.strokeStyle = i % 3 ? '#d3b665' : '#8d7233';
        c.beginPath(); c.moveTo(a, b); c.lineTo(a + 2 + r(i + 40) * 2, b - 8); c.stroke();
      }
    } else if (tip === 'asfalt') {
      c.fillStyle = 'rgba(40,42,38,.18)'; oval(c, x + r(1) * K, y + r(2) * K, 10 * r(3) + 3, 6);
      var cz = H.cizgi[ky * H.W + kx]; c.fillStyle = 'rgba(215,207,175,.55)'; if (cz === 1 && kx % 3 !== 2) c.fillRect(x, y + 14, K, 3); if (cz === 2 && ky % 3 !== 2) c.fillRect(x - 2, y, 3, K);
      if (r(5) > 0.8) {
        c.strokeStyle = 'rgba(35,38,32,.6)'; c.lineWidth = 1.3; c.beginPath(); a = x + 4; b = y + r(6) * K; c.moveTo(a, b);
        for (i = 1; i < 4; i++) c.lineTo(a + i * 8, b + (r(6 + i) - 0.5) * 14); c.stroke();
      }
      if (r(11) > 0.9) { c.fillStyle = '#76824f'; oval(c, x + r(12) * K, y + r(13) * K, 4, 3); }
    } else if (tip === 'kaldirim' || tip === 'beton') {
      c.strokeStyle = 'rgba(70,66,52,.28)'; c.lineWidth = 1; c.strokeRect(x + 0.5, y + 0.5, K, K);
      if (tip === 'kaldirim') { c.beginPath(); c.moveTo(x + 16, y); c.lineTo(x + 16, y + K); c.stroke(); }
      if (r(7) > 0.7) { c.fillStyle = 'rgba(110,122,72,.8)'; oval(c, x + r(8) * K, y + K - 1, 5, 2.5); }
    } else if (tip === 'toprak') {
      c.fillStyle = 'rgba(80,62,38,.22)'; oval(c, x + r(1) * K, y + r(2) * K, 9, 5);
      c.fillStyle = 'rgba(215,198,160,.5)'; daire(c, x + r(3) * K, y + r(4) * K, 1.6); daire(c, x + r(5) * K, y + r(6) * K, 1.1);
    } else if (tip === 'market') {
      c.strokeStyle = 'rgba(110,100,78,.35)'; c.lineWidth = 1; c.strokeRect(x + 0.5, y + 0.5, K, K);
      if (r(4) > 0.75) { c.fillStyle = 'rgba(245,240,222,.8)'; c.save(); c.translate(x + 16, y + 16); c.rotate(r(5) * 3); c.fillRect(-5, -3, 9, 6); c.restore(); }
    } else if (tip === 'bahce') {
      c.fillStyle = '#5a4831'; c.fillRect(x, y + 6, K, 4); c.fillRect(x, y + 22, K, 4);
      for (i = 0; i < 4; i++) { c.fillStyle = i % 2 ? '#7f9a4c' : '#66853f'; a = x + 8 + (i % 2) * 16; b = y + 8 + ((i / 2) | 0) * 16; oval(c, a, b, 5, 4); }
    }
    // Çimen yolun kenarına taşsın, sınırlar cetvelle çizilmiş gibi durmasın.
    if (tip === 'toprak' || tip === 'beton' || tip === 'ekin' || tip === 'kaldirim') {
      [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(function (k, n) {
        var a = kx + k[0], b = ky + k[1];
        if (a < 0 || b < 0 || a >= H.W || b >= H.H || H.zemin[b * H.W + a] !== 'cimen') return;
        c.fillStyle = R.cimen;
        for (var j = 0; j < 4; j++) {
          var t = j * 8 + 4, u = 2 + r(50 + n * 5 + j) * 4;
          if (k[0]) oval(c, x + (k[0] > 0 ? K : 0), y + t, u, 5); else oval(c, x + t, y + (k[1] > 0 ? K : 0), 5, u);
        }
      });
    }
  }

  // ---------- Nesneler ----------
  // Hafif önden bakış: altta duvar ve pencereler, üstte kiremitli çatı.
  function bina(c, x, y, w, h, g) {
    var d = g.duvarBoy || 42, yd = y + h - d, i, k, sira = 0;
    c.fillStyle = 'rgba(22,26,18,.3)'; c.beginPath(); c.moveTo(x + w, y + 10); c.lineTo(x + w + 20, y + 30); c.lineTo(x + w + 20, y + h + 9); c.lineTo(x + 14, y + h + 9); c.lineTo(x, y + h); c.lineTo(x + w, y + h); c.fill();
    // duvar
    c.fillStyle = g.duvar; c.fillRect(x + 4, yd, w - 8, d);
    c.fillStyle = 'rgba(90,70,45,.22)'; c.fillRect(x + 4, y + h - 9, w - 8, 9);
    for (i = 0; i < 5; i++) { c.fillStyle = 'rgba(95,80,55,.16)'; oval(c, x + 14 + rast(x, y, i) * (w - 28), yd + 14 + rast(x, y, i + 9) * 24, 9, 5); }
    c.fillStyle = 'rgba(30,22,16,.35)'; c.fillRect(x + 4, yd, w - 8, 8);
    // pencereler ve kapı
    var n = Math.floor((w - 20) / 42), ara = (w - 8) / n, kapi = g.kapi === undefined ? Math.floor(n / 2) : g.kapi;
    for (i = 0; i < n; i++) {
      var px = x + 4 + ara * (i + 0.5);
      if (i === kapi) {
        c.fillStyle = g.kapiRenk || '#6b4a32'; c.fillRect(px - 9, y + h - 28, 18, 28); c.fillStyle = 'rgba(0,0,0,.2)'; c.fillRect(px - 6, y + h - 24, 12, 9); c.fillRect(px - 6, y + h - 12, 12, 9);
        c.fillStyle = '#e0c072'; daire(c, px + 6, y + h - 13, 1.5); c.fillStyle = '#b7ae98'; c.fillRect(px - 13, y + h - 1, 26, 5); continue;
      }
      c.fillStyle = '#f1e9d2'; c.fillRect(px - 11, yd + 11, 22, 20); c.fillStyle = '#3f5660'; c.fillRect(px - 9, yd + 13, 18, 16);
      c.fillStyle = 'rgba(180,212,214,.5)'; c.beginPath(); c.moveTo(px - 9, yd + 24); c.lineTo(px + 2, yd + 13); c.lineTo(px + 7, yd + 13); c.lineTo(px - 9, yd + 29); c.fill();
      c.fillStyle = '#f1e9d2'; c.fillRect(px - 1, yd + 13, 2, 16);
      if (g.tahta && rast(x + i, y, 4) > 0.5) { c.strokeStyle = '#8a6a44'; c.lineWidth = 4; c.beginPath(); c.moveTo(px - 12, yd + 15); c.lineTo(px + 12, yd + 20); c.moveTo(px - 12, yd + 27); c.lineTo(px + 12, yd + 23); c.stroke(); }
      else if (g.saksi && i % 2) { c.fillStyle = '#9c5337'; c.fillRect(px - 9, yd + 31, 18, 4); [-6, -1, 4].forEach(function (a, t) { c.fillStyle = ['#c8503c', '#e0a13a', '#c8503c'][t]; daire(c, px + a + 1, yd + 30, 2.6); }); }
    }
    // çatı: arka yüz karanlık, ön yüz aydınlık
    var ust = y - 8, alt = yd + 6, sirt = ust + (alt - ust) * 0.36;
    for (k = ust; k < alt - 1; k += 8) {
      var on = k >= sirt; c.fillStyle = on ? g.cati[0] : g.cati[1]; c.fillRect(x - 4, k, w + 8, Math.min(8, alt - k));
      c.fillStyle = on ? 'rgba(50,18,8,.25)' : 'rgba(40,14,8,.3)'; c.fillRect(x - 4, Math.min(k + 6.4, alt - 1.5), w + 8, 1.6);
      for (i = (sira++ % 2) * 5; i < w + 6; i += 10) {
        c.fillStyle = 'rgba(50,18,8,.2)'; c.fillRect(x - 4 + i, k, 1.3, Math.min(7, alt - k));
        var t = rast(x + i, k, 2); if (t > 0.84) { c.fillStyle = t > 0.93 ? 'rgba(255,215,170,.2)' : 'rgba(45,20,10,.2)'; c.fillRect(x - 3 + i, k, 8.5, Math.min(6.4, alt - k)); }
      }
    }
    c.fillStyle = g.cati[2]; c.fillRect(x - 5, sirt - 3, w + 10, 6); c.fillStyle = 'rgba(255,225,190,.35)'; c.fillRect(x - 5, sirt - 3, w + 10, 1.6);
    c.fillStyle = 'rgba(40,20,12,.55)'; c.fillRect(x - 5, alt - 1, w + 10, 2.5);
    c.strokeStyle = 'rgba(40,20,12,.5)'; c.lineWidth = 1.5; c.strokeRect(x - 4, ust, w + 8, alt - ust);
    if (g.sarmasik) for (i = 0; i < 16; i++) { c.fillStyle = i % 3 ? '#64803f' : '#83994f'; oval(c, x + rast(x, i, 1) * 34, y + h - 4 - rast(x, i, 2) * (d + 12), 6, 5); }
  }
  function baca(c, x, y) { c.fillStyle = R.golge; c.fillRect(x + 4, y + 4, 12, 12); c.fillStyle = '#b8a88e'; c.fillRect(x, y, 12, 12); c.fillStyle = '#3a322a'; c.fillRect(x + 3, y + 3, 6, 6); }

  var nesne = {
    ev: function (c, n, x, y, w, h) {
      bina(c, x, y, w, h, { duvar: ['#d9c49a', '#c9cbb8', '#d8ab8c'][n.renk], cati: R.evCati[n.renk], tahta: true, sarmasik: n.renk !== 1 }); baca(c, x + w * 0.68, y + 6);
    },
    lojmanBina: function (c, n, x, y, w, h) {
      bina(c, x, y, w, h, { duvar: '#e3d3a4', cati: R.lojmanCati, saksi: true, kapiRenk: '#3f5b4a' }); baca(c, x + w * 0.24, y + 6);
      c.strokeStyle = '#50504a'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x + w - 30, y + 16); c.lineTo(x + w - 30, y - 8); c.moveTo(x + w - 38, y - 5); c.lineTo(x + w - 22, y - 5); c.moveTo(x + w - 36, y); c.lineTo(x + w - 24, y); c.stroke();
    },
    ahir: function (c, n, x, y, w, h) {
      bina(c, x, y, w, h, { duvar: '#8d6a45', cati: ['#a98d5e', '#8a7048', '#c0a26d'], kapi: 2, kapiRenk: '#553b25' });
      c.fillStyle = '#d2b566'; oval(c, x - 12, y + h - 8, 12, 8); c.fillStyle = '#e3cb82'; oval(c, x - 14, y + h - 11, 7, 4);
    },
    kilitKapi: function (c, n, x, y) { c.fillStyle = '#4a463c'; c.fillRect(x + 4, y, 5, 32); }, // açık kapı; kapalı hâli kilitliDepo'da
    jenerator: function (c, n, x, y) {
      c.fillStyle = R.golge; c.fillRect(x + 4, y + 10, 32, 24); c.fillStyle = '#3c5a50'; yuvarlak(c, x - 1, y + 2, 34, 26, 4);
      c.fillStyle = '#52776a'; yuvarlak(c, x + 1, y + 2, 30, 11, 3); c.fillStyle = '#22302b'; for (var i = 0; i < 4; i++) c.fillRect(x + 4 + i * 5, y + 16, 3, 9);
      c.fillStyle = '#d8a032'; daire(c, x + 27, y + 20, 2.6); c.fillStyle = '#6e6e66'; c.fillRect(x + 23, y - 6, 4, 10);
    },
    camasir: function (c, n, x, y, w) {
      c.fillStyle = '#7a6248'; c.fillRect(x + 2, y - 8, 4, 34); c.fillRect(x + w - 6, y - 8, 4, 34);
      c.strokeStyle = '#e9e2cb'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x + 4, y - 4); c.quadraticCurveTo(x + w / 2, y + 4, x + w - 4, y - 4); c.stroke();
      ['#f1ead6', '#c0563f', '#6d93a3', '#e6c56b', '#f1ead6', '#7c9a70'].forEach(function (r, i) { c.fillStyle = R.golge; c.fillRect(x + 19 + i * 21, y + 18, 14, 5); c.fillStyle = r; c.fillRect(x + 14 + i * 21, y - 1, 15, 15 + (i % 3) * 3); c.fillStyle = 'rgba(0,0,0,.1)'; c.fillRect(x + 24 + i * 21, y - 1, 3, 15 + (i % 3) * 3); });
    },
    silo: function (c, n, x, y, w) {
      var r = w / 2; c.fillStyle = R.golge; daire(c, x + r + 12, y + r + 14, r); c.fillStyle = '#b9bbb2'; daire(c, x + r, y + r, r - 2); c.fillStyle = '#d3d4ca'; daire(c, x + r - 4, y + r - 5, r - 12);
      c.strokeStyle = 'rgba(70,72,66,.4)'; c.lineWidth = 1.5; c.beginPath(); for (var i = 0; i < 12; i++) { c.moveTo(x + r, y + r); c.lineTo(x + r + Math.cos(i * 0.524) * (r - 3), y + r + Math.sin(i * 0.524) * (r - 3)); } c.stroke(); c.fillStyle = '#8f9189'; daire(c, x + r, y + r, 9);
    },
    siren: function (c, n, x, y) {
      c.fillStyle = R.golge; oval(c, x + 22, y + 28, 14, 6); c.fillStyle = '#6a6c64'; c.fillRect(x + 13, y - 20, 6, 48); c.fillStyle = '#a8432f'; yuvarlak(c, x + 2, y - 34, 28, 17, 5); c.fillStyle = '#4a1e15'; oval(c, x + 4, y - 26, 4, 7); oval(c, x + 28, y - 26, 4, 7); c.fillStyle = '#d8a032'; c.fillRect(x + 10, y + 4, 12, 14);
    },
    bayrak: function (c, n, x, y) {
      c.fillStyle = R.golge; c.fillRect(x + 18, y + 22, 40, 4); c.fillStyle = '#b9b4a2'; yuvarlak(c, x + 6, y + 18, 20, 12, 3); c.fillStyle = '#d9d5c6'; c.fillRect(x + 14, y - 46, 4, 70); c.fillStyle = '#d8a032'; daire(c, x + 16, y - 47, 3.5);
    },
    tunel: function (c, n, x, y, w, h) {
      c.fillStyle = '#5c6a47'; c.fillRect(x - 20, y - 64, w + 40, h + 56); for (var i = 0; i < 26; i++) { c.fillStyle = i % 2 ? '#6b7a50' : '#4f5d3e'; oval(c, x - 14 + rast(i, 3, 1) * (w + 28), y - 50 + rast(i, 4, 1) * (h + 30), 24, 14); }
      c.fillStyle = '#8d897b'; c.fillRect(x + 20, y + 26, w - 40, h - 26); c.fillStyle = '#a7a292'; c.fillRect(x + 20, y + 26, w - 40, 14);
      c.fillStyle = '#16191a'; c.beginPath(); c.moveTo(x + 62, y + h); c.lineTo(x + 62, y + 78); c.quadraticCurveTo(x + w / 2, y + 34, x + w - 62, y + 78); c.lineTo(x + w - 62, y + h); c.fill();
      c.strokeStyle = '#c9c3b0'; c.lineWidth = 5; c.stroke(); c.fillStyle = '#a8543c'; c.fillRect(x + 70, y + h - 26, w - 140, 9); c.fillStyle = '#e6d9b6'; for (i = 0; i < 5; i++) c.fillRect(x + 78 + i * 38, y + h - 26, 17, 9);
      tabela(c, YV.metin.tabela.tunel, x + w / 2, y + 22, 130, '#3d5b4a');
    },
    bank: function (c, n, x, y, w) {
      c.fillStyle = R.golge; c.fillRect(x + 4, y + 16, w, 12); c.fillStyle = '#8a643d'; [6, 12, 18].forEach(function (a) { c.fillRect(x, y + a, w, 4.5); }); c.fillStyle = '#4b3a28'; c.fillRect(x + 4, y + 22, 4, 7); c.fillRect(x + w - 8, y + 22, 4, 7);
    },
    araba: function (c, n, x, y, w, h) {
      if (h > w) { c.save(); c.translate(x + w, y); c.rotate(Math.PI / 2); nesne.araba(c, n, 0, 0, h, w); c.restore(); return; }
      c.fillStyle = R.golge; yuvarlak(c, x + 3, y + 3, w, h + 2, 9);
      c.fillStyle = R.araba[n.renk]; yuvarlak(c, x - 2, y - 1, w + 4, h + 2, 9);
      c.fillStyle = '#39443f'; yuvarlak(c, x + 13, y + 3, 36, h - 6, 6);
      c.fillStyle = R.araba[n.renk]; yuvarlak(c, x + 21, y + 4, 19, h - 8, 3);
      c.fillStyle = 'rgba(90,60,35,.5)'; oval(c, x + 55, y + 9, 6, 4); oval(c, x + 6, y + 24, 5, 3);
      c.fillStyle = 'rgba(190,180,140,.35)'; c.fillRect(x + 22, y + 6, 17, 4);
      if (n.renk === 3) { c.fillStyle = '#b8402e'; c.fillRect(x + 27, y + 10, 4, 12); c.fillRect(x + 23, y + 14, 12, 4); }
    },
    barikat: function (c, n, x, y, w, h) {
      if (w > h) { for (var b = 0; b < n.w; b++) { c.fillStyle = R.golge; c.fillRect(x + b * K + 4, y + 8, 28, 20); c.fillStyle = '#c4bda8'; yuvarlak(c, x + b * K + 1, y + 5, 29, 20, 3); c.fillStyle = '#a8543c'; c.fillRect(x + b * K + 10, y + 5, 9, 20); } return; }
      for (var i = 0; i < n.h; i++) {
        c.fillStyle = R.golge; c.fillRect(x + 8, y + i * K + 4, 20, 28);
        c.fillStyle = '#c4bda8'; yuvarlak(c, x + 5, y + i * K + 1, 20, 29, 3);
        c.fillStyle = '#a8543c'; c.fillRect(x + 5, y + i * K + 10, 20, 9);
      }
    },
    duvar: function (c, n, x, y, w, h) {
      c.fillStyle = '#7b7362'; c.fillRect(x, y, w, h); c.fillStyle = '#8f8673'; c.fillRect(x + 4, y + 4, w - 8, h - 8);
    },
    raf: function (c, n, x, y, w, h) {
      c.fillStyle = 'rgba(40,34,22,.3)'; c.fillRect(x + 5, y + 8, w, h); c.fillStyle = '#8c7350'; c.fillRect(x, y, w, h - 8); c.fillStyle = '#a58a63'; c.fillRect(x + 2, y + 2, w - 4, h - 13);
      c.fillStyle = '#5c4931'; c.fillRect(x, y + h - 9, w, 11);
      for (var i = 0; i < w / 9 - 1; i++) { var t = rast(x + i, y, 1); if (t < 0.45) continue; c.fillStyle = ['#b8563f', '#d9a94a', '#5f8b8e', '#7f9a5b', '#e2d8bd'][Math.floor(t * 50) % 5]; c.fillRect(x + 3 + i * 9, y + h - 8 + (t > 0.7 ? 0 : 3), 7, t > 0.7 ? 8 : 5); }
    },
    kasa: function (c, n, x, y, w, h) {
      c.fillStyle = '#58604f'; c.fillRect(x, y + 3, w, h - 6); c.fillStyle = '#2f3430'; c.fillRect(x + 4, y + 8, 26, 14);
      c.fillStyle = '#c0b89e'; c.fillRect(x + 11, y + 9, 12, 10);
    },
    cop: function (c, n, x, y, w, h) {
      c.fillStyle = R.golge; c.fillRect(x + 5, y + 5, w, h); c.fillStyle = '#4e6250'; yuvarlak(c, x + 1, y + 2, w - 2, h - 4, 4);
      c.fillStyle = '#5f7661'; c.fillRect(x + 5, y + 6, w / 2 - 7, h - 12); c.fillRect(x + w / 2 + 2, y + 6, w / 2 - 7, h - 12);
    },
    balya: function (c, n, x, y) {
      c.fillStyle = R.golge; daire(c, x + 19, y + 20, 15); c.fillStyle = '#c9a955'; daire(c, x + 16, y + 16, 15);
      c.strokeStyle = '#97793a'; c.lineWidth = 1.5; [4, 8, 12].forEach(function (r) { c.beginPath(); c.arc(x + 16, y + 16, r, r, r + 5); c.stroke(); });
    },
    tel: function (c, n, x, y, w, h) {
      var yatay = w > h, boy = yatay ? w : h, i;
      c.strokeStyle = 'rgba(38,42,36,.45)'; c.lineWidth = 1; c.beginPath();
      for (i = 0; i <= boy; i += 8) {
        if (yatay) { c.moveTo(x + i, y + 10); c.lineTo(x + Math.min(w, i + 8), y + 22); c.moveTo(x + i, y + 22); c.lineTo(x + Math.min(w, i + 8), y + 10); }
        else { c.moveTo(x + 10, y + i); c.lineTo(x + 22, y + Math.min(h, i + 8)); c.moveTo(x + 22, y + i); c.lineTo(x + 10, y + Math.min(h, i + 8)); }
      }
      c.stroke();
      c.strokeStyle = '#d5cfba'; c.lineWidth = 1.5; c.beginPath();
      if (yatay) { c.moveTo(x, y + 10); c.lineTo(x + w, y + 10); c.moveTo(x, y + 22); c.lineTo(x + w, y + 22); }
      else { c.moveTo(x + 10, y); c.lineTo(x + 10, y + h); c.moveTo(x + 22, y); c.lineTo(x + 22, y + h); }
      c.stroke();
      for (i = 0; i <= boy; i += 64) {
        var a = yatay ? x + Math.min(i, w - 4) : x + 16, b = yatay ? y + 16 : y + Math.min(i, h - 4);
        c.fillStyle = R.golge; daire(c, a + 3, b + 4, 5); c.fillStyle = '#8c8a7c'; daire(c, a, b, 5); c.fillStyle = '#c6c2b0'; daire(c, a - 1, b - 1, 2.5);
      }
    },
    kapi: function (c, n, x, y, w) { // açık duran iki kanat
      c.fillStyle = '#5c6a50'; c.fillRect(x - 3, y + 8, 6, 40); c.fillRect(x + w - 3, y + 8, 6, 40);
      c.fillStyle = '#c9a63f'; c.fillRect(x - 5, y + 8, 10, 8); c.fillRect(x + w - 5, y + 8, 10, 8);
    },
    tulumba: function (c, n, x, y) {
      c.fillStyle = 'rgba(70,85,80,.5)'; oval(c, x + 24, y + 26, 13, 7);
      c.fillStyle = '#8b8a7e'; daire(c, x + 16, y + 16, 13); c.fillStyle = '#4f7a78'; daire(c, x + 16, y + 16, 8);
      c.fillStyle = '#35544f'; c.fillRect(x + 13, y - 2, 6, 20); c.fillRect(x + 17, y + 2, 15, 4);
    },
    depo: function (c, n, x, y, w, h) {
      c.fillStyle = '#6a6a58'; c.fillRect(x + 2, y - 6, w - 4, h + 12); c.fillStyle = '#5d4a30'; c.fillRect(x + 7, y - 1, w - 14, h + 2);
      c.fillStyle = '#75603f'; c.fillRect(x + 9, y + 1, w / 2 - 11, h - 2); c.fillRect(x + w / 2 + 2, y + 1, w / 2 - 11, h - 2);
      c.fillStyle = '#d0b056'; c.fillRect(x + w / 2 - 8, y + 12, 5, 8); c.fillRect(x + w / 2 + 3, y + 12, 5, 8);
    },
    agac: function (c, n, x, y) { // gövde yerde; yapraklar en üste ayrıca çizilir
      c.fillStyle = 'rgba(25,30,18,.25)'; oval(c, x + 24, y + 26, 26, 20); c.fillStyle = '#6a513a'; daire(c, x + 16, y + 16, 7);
    }
  };
  function agacTepe(c, n) {
    var x = n.x * K + 16, y = n.y * K + 6, r = 23 + rast(n.x, n.y, 3) * 9, i, a, t = rast(n.x, n.y, 5) > 0.75 ? ['#6f6a2f', '#948a3c', '#b9a94f', '#d3c46b'] : ['#3c5730', '#55733d', '#73914c', '#96ad60'];
    [[9, 0.62, 0.46, 0, 3], [8, 0.5, 0.38, -2, -3], [7, 0.36, 0.3, -5, -8], [4, 0.2, 0.2, -8, -12]].forEach(function (k, s) {
      c.fillStyle = t[s];
      for (i = 0; i < k[0]; i++) { a = i * 6.283 / k[0] + n.x + s; daire(c, x + k[3] + Math.cos(a) * r * k[1], y + k[4] + Math.sin(a) * r * k[1] * 0.9, r * k[2] * (0.85 + rast(n.x + i, n.y, s) * 0.3)); }
    });
  }

  function kilitliDepo(c) {
    var x = H.kilit.x - K / 2, y = H.kilit.y - 2.5 * K, w = 6 * K, h = 5 * K;
    bina(c, x, y, w, h, { duvar: '#b9b09a', cati: ['#8b8f86', '#6c7069', '#a5a99e'], kapi: -1 });
    c.fillStyle = '#4d5c62'; c.fillRect(x - 2, y + 2 * K - 2, 9, 36); c.fillStyle = '#d8a032'; c.fillRect(x - 4, y + 2 * K + 12, 7, 8);
  }

  function tabela(c, yazi, x, y, en, renk) {
    c.fillStyle = R.golge; c.fillRect(x - en / 2 + 4, y - 11, en, 30); c.fillStyle = renk; c.fillRect(x - en / 2, y - 15, en, 30); c.strokeStyle = '#f0e3c0'; c.lineWidth = 1.6; c.strokeRect(x - en / 2 + 3, y - 12, en - 6, 24);
    c.fillStyle = '#f0e3c0'; c.font = '700 19px "Roboto Condensed","Avenir Next Condensed",sans-serif-condensed,sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(yazi, x, y + 1);
  }
  // İçine girilen binaların dış görünüşü
  var DIS = {
    evA: { duvar: '#d8ab8c', cati: R.evCati[0] }, evB: { duvar: '#d9c49a', cati: R.evCati[2] }, ciftlik: { duvar: '#e0d3b0', cati: R.evCati[0], sarmasik: true },
    koyA: { duvar: '#cdbf9f', cati: R.evCati[1] }, koyB: { duvar: '#d8c08f', cati: R.evCati[2] },
    okul: { duz: '#a59a86', duvar: '#e6cf8d', tabela: '#3d5f74' }, eczane: { duz: '#9aa39b', duvar: '#e7e4d6', tabela: '#2f7a58' }, hastane: { duz: '#a9b0ae', duvar: '#dfe5e0', tabela: '#a8392a' },
    atolye: { duz: '#7f8582', duvar: '#a9a694', tabela: '#5a4a38', oluk: true }, depoBina: { duz: '#8a7f70', duvar: '#b09c80', oluk: true }, fabrika: { duz: '#8f8b80', duvar: '#c9b99a', tabela: '#8c5a2c', oluk: true }
  };
  function cati(c, m) {
    if (m.tip === 'market') { marketCati(c); return; }
    var g = DIS[m.tip], x = m.x * K, y = m.y * K, w = m.w * K, h = m.h * K, i, cy = y + h - 46;
    if (!g.duz) bina(c, x, y, w, h, { duvar: g.duvar, cati: g.cati, kapi: -1, tahta: true, sarmasik: g.sarmasik });
    else { // düz çatılı büyük bina
      c.fillStyle = 'rgba(22,26,18,.3)'; c.fillRect(x + w, y + 20, 20, h - 12);
      c.fillStyle = g.duz; c.fillRect(x, y, w, h - 46);
      if (g.oluk) { for (i = 0; i < w; i += 9) { c.fillStyle = i % 18 ? 'rgba(255,255,255,.07)' : 'rgba(30,26,20,.12)'; c.fillRect(x + i, y, 4, h - 46); } for (i = 0; i < 5; i++) { c.fillStyle = 'rgba(140,80,45,.25)'; oval(c, x + rast(m.x, i, 1) * w, y + rast(m.x, i, 2) * (h - 60), 20, 9); } }
      else { c.strokeStyle = 'rgba(50,52,46,.22)'; c.lineWidth = 1; c.beginPath(); for (i = 64; i < w; i += 64) { c.moveTo(x + i, y); c.lineTo(x + i, cy); } for (i = 64; i < h - 46; i += 64) { c.moveTo(x, y + i); c.lineTo(x + w, y + i); } c.stroke(); }
      c.strokeStyle = 'rgba(60,58,50,.6)'; c.lineWidth = 6; c.strokeRect(x + 3, y + 3, w - 6, h - 52);
      for (i = 0; i < Math.floor(w / 190); i++) { var bx = x + 50 + i * 170, by = y + 40 + rast(m.x, i, 7) * (h - 190); c.fillStyle = R.golge; c.fillRect(bx + 8, by + 9, 54, 38); c.fillStyle = '#c2c2b4'; c.fillRect(bx, by, 54, 38); c.strokeStyle = '#77786c'; c.lineWidth = 2; c.beginPath(); c.arc(bx + 27, by + 19, 12, 0, 7); c.stroke(); }
      if (m.tip === 'hastane') { c.fillStyle = '#f0ece0'; daire(c, x + w / 2, y + h * 0.4, 46); c.fillStyle = '#b8402e'; c.fillRect(x + w / 2 - 10, y + h * 0.4 - 32, 20, 64); c.fillRect(x + w / 2 - 32, y + h * 0.4 - 10, 64, 20); }
      c.fillStyle = g.duvar; c.fillRect(x, cy, w, 46); c.fillStyle = 'rgba(40,30,20,.3)'; c.fillRect(x, cy, w, 6); c.fillStyle = 'rgba(80,60,40,.3)'; c.fillRect(x, y + h - 8, w, 8);
      for (i = 0; i < Math.floor((w - 20) / 40); i++) { var px = x + 16 + i * 40; c.fillStyle = '#f1ead6'; c.fillRect(px, cy + 12, 26, 20); c.fillStyle = '#3c545e'; c.fillRect(px + 2, cy + 14, 22, 16); c.fillStyle = 'rgba(180,212,214,.45)'; c.fillRect(px + 2, cy + 14, 8, 16); if (rast(px, cy, 3) > 0.7) { c.strokeStyle = '#8a6a44'; c.lineWidth = 4; c.beginPath(); c.moveTo(px - 2, cy + 16); c.lineTo(px + 28, cy + 27); c.stroke(); } }
    }
    m.kapilar.forEach(function (k) { // kapı açıklıkları
      if (k[1] === 0) { c.fillStyle = '#2b302c'; c.fillRect(x + k[0] * K, y - 9, k[2] * K, 9); return; }
      var kx = x + k[0] * K, kw = k[2] * K; c.fillStyle = '#efe5ca'; c.fillRect(kx - 4, y + h - 36, kw + 8, 36); c.fillStyle = '#262b28'; c.fillRect(kx, y + h - 32, kw, 32); c.fillStyle = 'rgba(255,220,150,.08)'; c.fillRect(kx, y + h - 12, kw, 12);
      if (g.tabela) tabela(c, YV.metin.tabela[m.tip], kx + kw / 2, y + h - 62, m.tip === 'fabrika' ? 170 : 124, g.tabela);
    });
  }

  function marketCati(c) {
    var m = H.market, x = m.x * K, y = m.y * K, w = m.w * K, h = m.h * K, i;
    c.fillStyle = '#8f9083'; c.fillRect(x, y, w, h);
    c.strokeStyle = 'rgba(60,62,54,.3)'; c.lineWidth = 1; c.beginPath();
    for (i = 64; i < w; i += 64) { c.moveTo(x + i, y); c.lineTo(x + i, y + h); } c.stroke();
    c.strokeStyle = '#6c6d62'; c.lineWidth = 7; c.strokeRect(x + 3.5, y + 3.5, w - 7, h - 7);
    c.fillStyle = R.golge; c.fillRect(x + 76, y + 86, 62, 46); c.fillRect(x + 326, y + 146, 62, 46);
    c.fillStyle = '#b5b5a6'; c.fillRect(x + 68, y + 76, 62, 46); c.fillRect(x + 318, y + 136, 62, 46);
    c.strokeStyle = '#6c6d62'; c.lineWidth = 2; [[99, 99], [349, 159]].forEach(function (p) { c.beginPath(); c.arc(x + p[0], y + p[1], 15, 0, 7); c.stroke(); });
    // ön cephe: vitrinler ve tabela
    var cy = y + h - 50; c.fillStyle = '#d8ccab'; c.fillRect(x, cy, w, 50); c.fillStyle = 'rgba(40,30,20,.35)'; c.fillRect(x, cy, w, 6); c.fillStyle = '#8c5a44'; c.fillRect(x, y + h - 8, w, 8);
    for (i = 0; i < 8; i++) {
      var vx = x + 14 + i * 62; if (i > 3) vx += 6; if (vx > x + 6.6 * K && vx < x + 9.2 * K) continue;
      c.fillStyle = '#f0e7cd'; c.fillRect(vx, cy + 12, 50, 29); c.fillStyle = '#35505a'; c.fillRect(vx + 2, cy + 14, 46, 25);
      c.fillStyle = 'rgba(175,210,214,.4)'; c.beginPath(); c.moveTo(vx + 6, cy + 39); c.lineTo(vx + 26, cy + 14); c.lineTo(vx + 36, cy + 14); c.lineTo(vx + 16, cy + 39); c.fill();
      if (i % 3 === 1) { c.fillStyle = '#9a7449'; c.fillRect(vx - 2, cy + 18, 54, 5); c.fillRect(vx - 2, cy + 29, 54, 5); }
    }
    c.fillStyle = R.golge; c.fillRect(x + 124, cy - 30, w - 240, 40); c.fillStyle = '#b3452f'; c.fillRect(x + 120, cy - 34, w - 240, 38); c.strokeStyle = '#f0e3c0'; c.lineWidth = 2; c.strokeRect(x + 124, cy - 30, w - 248, 30);
    c.fillStyle = '#f0e3c0'; c.font = '700 24px "Roboto Condensed","Avenir Next Condensed",sans-serif-condensed,sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(YV.metin.harita.market, x + w / 2, cy - 14);
    c.fillStyle = '#2d3a36'; c.fillRect(x + 7 * K, y + h - 32, 2 * K, 32); c.fillStyle = 'rgba(175,210,214,.25)'; c.fillRect(x + 7 * K + 4, y + h - 28, 26, 28); c.fillRect(x + 8 * K + 2, y + h - 28, 26, 28);
    // kapı tentesi
    for (i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#e6d9b6' : '#a5432f'; c.fillRect(x + 7 * K - 8 + i * 10, y + h - 42, 10, 14); }
  }

  // ---------- Eşyalar ----------
  var esya = {
    konserve: function (c) { c.fillStyle = '#c9c6b8'; daire(c, 0, 0, 7); c.fillStyle = '#b8472f'; daire(c, 0, 0, 5.2); c.fillStyle = '#efe2bd'; c.fillRect(-3, -1, 6, 2); },
    su: function (c) { c.fillStyle = '#4f93a8'; yuvarlak(c, -5, -6, 10, 15, 3); c.fillStyle = '#a6d3dc'; c.fillRect(-3, -3, 3, 9); c.fillStyle = '#e8eee8'; c.fillRect(-2.5, -10, 5, 4); },
    ilac: function (c) { c.fillStyle = '#f2eee0'; yuvarlak(c, -8, -6, 16, 12, 2); c.fillStyle = '#3f8f6b'; c.fillRect(-1.5, -4, 3, 8); c.fillRect(-4, -1.5, 8, 3); },
    pil: function (c) { c.fillStyle = '#2f302c'; c.fillRect(-7, -6, 5.5, 12); c.fillRect(1.5, -6, 5.5, 12); c.fillStyle = '#d79a35'; c.fillRect(-7, -6, 5.5, 4); c.fillRect(1.5, -6, 5.5, 4); c.fillStyle = '#d8d5c8'; c.fillRect(-5.5, -8, 2.5, 2); c.fillRect(3, -8, 2.5, 2); },
    yakit: function (c) { c.fillStyle = '#a8392a'; yuvarlak(c, -8, -8, 16, 18, 3); c.fillStyle = '#c9523f'; c.fillRect(-6, -6, 5, 14); c.strokeStyle = '#7c2519'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(-5, -3); c.lineTo(5, 6); c.moveTo(5, -3); c.lineTo(-5, 6); c.stroke(); c.fillStyle = '#3a322a'; c.fillRect(2, -12, 5, 4); },
    un: function (c) { c.fillStyle = '#e6d7b4'; yuvarlak(c, -9, -9, 18, 19, 5); c.fillStyle = '#c0a877'; c.fillRect(-9, -6, 18, 2); c.fillStyle = '#9a6b3a'; oval(c, 0, 3, 4, 4); }
  };
  function esyaCiz(c, tip, x, y, olcek) { c.save(); c.translate(x, y); c.scale(olcek || 1, olcek || 1); esya[tip](c); c.restore(); }

  function calarSaat(c, x, y, titre) {
    c.save(); c.translate(x, y); if (titre) c.rotate(Math.sin(titre * 60) * 0.25);
    c.fillStyle = 'rgba(0,0,0,.25)'; oval(c, 2, 3, 9, 8);
    c.fillStyle = '#c9a23a'; daire(c, -5, -8, 4); daire(c, 5, -8, 4);
    c.fillStyle = '#b6472f'; daire(c, 0, 0, 9); c.fillStyle = '#f4ecd2'; daire(c, 0, 0, 6.5);
    c.strokeStyle = '#33302a'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(0, -4.5); c.lineTo(0, 0); c.lineTo(3, 1.5); c.stroke(); c.restore();
  }

  // ---------- Kişiler ---------- (GEÇİCİ görünüşler: saç, kıyafet ve renkler aşağıdaki GORUNUM listesinden değişir)
  var CIZGI = 'rgba(38,28,22,.6)';
  function parca(c, renk, yol, cizgisiz) { c.fillStyle = renk; c.beginPath(); yol(); c.fill(); if (!cizgisiz) { c.strokeStyle = CIZGI; c.lineWidth = 1.1; c.stroke(); } }
  function kutu(c, x, y, w, h, r) { if (c.roundRect) c.roundRect(x, y, w, h, r); else c.rect(x, y, w, h); }

  // aci: baktığı yön. Önden, arkadan ve yandan olmak üzere üç duruşu var.
  function kisiCiz(c, x, y, aci, adim, yuruyor, g, nefes) {
    var cs = Math.cos(aci), sn = Math.sin(aci), yan = Math.abs(cs) > Math.abs(sn) * 1.05, arka = !yan && sn < 0;
    var s = yuruyor ? Math.sin(adim) : 0, z = yuruyor ? Math.abs(Math.cos(adim)) * 1.6 : (nefes || 0), e = g.egik || 0;
    c.save(); c.translate(x, y + 9);
    c.fillStyle = 'rgba(18,22,14,.34)'; oval(c, 3, 0, 12, 5.5);
    if (yan && cs < 0) c.scale(-1, 1);
    // bacaklar
    c.lineCap = 'round'; c.lineJoin = 'round';
    function bacak(x0, x1, y1) { c.strokeStyle = CIZGI; c.lineWidth = 6.4; c.beginPath(); c.moveTo(x0, -10); c.lineTo(x1, y1); c.stroke(); c.strokeStyle = g.pantolon; c.lineWidth = 4.8; c.stroke(); c.fillStyle = g.ayak || '#3a2e26'; oval(c, x1 + (yan ? 1.5 : 0), y1 + 1, yan ? 4 : 3, 2.2); }
    if (yan) { bacak(-0.5, -s * 5.5, -1); bacak(0.5, s * 5.5, -1); } else { bacak(-3.4, -3.4, -1 - Math.max(0, s) * 3); bacak(3.4, 3.4, -1 - Math.max(0, -s) * 3); }
    c.translate(0, -z);
    // uzun saçın arkası
    if (g.sacTip === 'uzun' && !arka) parca(c, g.sac, function () { kutu(c, yan ? -9 : -8.6, -34, yan ? 11 : 17.2, 17, 6); });
    if (g.canta && !arka && !yan) parca(c, '#6b5034', function () { kutu(c, -9.5, -22, 19, 13, 4); });
    // kollar
    function kol(x0, x1, y1) { c.strokeStyle = CIZGI; c.lineWidth = 5.6; c.beginPath(); c.moveTo(x0, -20); c.lineTo(x1, y1); c.stroke(); c.strokeStyle = g.ust; c.lineWidth = 4.2; c.stroke(); c.fillStyle = g.ten; daire(c, x1, y1 + 1.5, 2.3); }
    var uzat = g.uzat || 0;
    if (yan) kol(-1, -s * 5 + uzat * 9, -12 - uzat * 4);
    // gövde
    var en = yan ? 11 : 15;
    parca(c, g.ust, function () { kutu(c, -en / 2, -24, en, 16, 4.5); });
    c.fillStyle = 'rgba(0,0,0,.13)'; c.fillRect(-en / 2 + 1, -12, en - 2, 3.4);
    if (g.onluk && !arka) { c.fillStyle = g.onluk; kutuDoldur(c, yan ? 0 : -4.6, -20, yan ? 5 : 9.2, 12.5, 2); }
    if (g.yelek) { c.fillStyle = g.yelek; c.fillRect(-en / 2 + 0.6, -23, yan ? 9 : 4, 14); if (!yan) c.fillRect(en / 2 - 4.6, -23, 4, 14); if (arka) c.fillRect(-en / 2 + 0.6, -23, en - 1.2, 14); }
    if (g.canta && arka) { parca(c, '#6b5034', function () { kutu(c, -6.5, -23, 13, 14, 3.5); }); parca(c, '#8a6a45', function () { kutu(c, -4.5, -16, 9, 6, 2); }); }
    if (g.canta && yan) parca(c, '#6b5034', function () { kutu(c, -11.5, -23, 7, 13, 3); });
    if (g.canta && !arka && !yan) { c.fillStyle = '#6b5034'; c.fillRect(-5.6, -23.5, 2, 11); c.fillRect(3.6, -23.5, 2, 11); }
    if (yan) kol(0.5, s * 5 + uzat * 11, -12 - uzat * 5); else { kol(-7.4, -8.8 + uzat * 2, -12 + s * 2.5 - uzat * 2); kol(7.4, 8.8 - uzat * 2, -12 - s * 2.5 - uzat * 2); }
    // baş
    c.translate(yan ? 1 + Math.abs(e) * 1.2 : e, -31 + Math.abs(e) * 1.3);
    if (e && !yan) c.rotate(e * 0.08);
    if (g.sacTip === 'topuz') parca(c, g.sac, function () { c.arc(yan ? -7 : 0, yan ? -4 : -8.5, 4.2, 0, 7); });
    if (g.sacTip === 'kuyruk' && yan) parca(c, g.sac, function () { c.ellipse(-9, 3, 3, 7, 0.3, 0, 7); });
    parca(c, g.ten, function () { c.arc(0, 0, 8.2, 0, 7); });
    if (!arka) {
      if (!yan) { // yüz
        c.fillStyle = 'rgba(200,90,70,.22)'; daire(c, -4.6, 3, 1.9); daire(c, 4.6, 3, 1.9);
        if (g.onlar) { c.strokeStyle = 'rgba(40,38,32,.75)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(-4.4, 1.6); c.lineTo(-1.8, 1.6); c.moveTo(1.8, 1.6); c.lineTo(4.4, 1.6); c.stroke(); }
        else { c.fillStyle = '#2c211b'; oval(c, -3, 1.2, 1.15, 1.6); oval(c, 3, 1.2, 1.15, 1.6); c.strokeStyle = 'rgba(110,50,40,.8)'; c.lineWidth = 1; c.beginPath(); c.arc(0, 3.2, 1.9, 0.5, 2.64); c.stroke(); }
        if (g.gozluk) { c.strokeStyle = '#2b2b33'; c.lineWidth = 1; c.strokeRect(-5.3, -0.8, 4.4, 3.8); c.strokeRect(0.9, -0.8, 4.4, 3.8); }
        if (g.sakal) { c.fillStyle = g.sakal; c.beginPath(); c.arc(0, 0.5, 8, 0.35, 2.79); c.quadraticCurveTo(0, 1.6, 7.5, 3.2); c.fill(); c.fillStyle = '#9b5f50'; c.fillRect(-1.6, 4.6, 3.2, 1); }
        if (g.biyik) { c.fillStyle = g.biyik; oval(c, 0, 3.6, 3.4, 1.2); }
      } else {
        c.fillStyle = '#2c211b'; if (g.onlar) c.fillRect(3.4, 1.4, 2.6, 1.1); else oval(c, 4.6, 1, 1.05, 1.6);
        if (g.gozluk) { c.strokeStyle = '#2b2b33'; c.lineWidth = 1; c.strokeRect(2.6, -0.9, 4.2, 3.8); c.beginPath(); c.moveTo(2.6, 0.6); c.lineTo(-2, 0); c.stroke(); }
        if (g.sakal) { c.fillStyle = g.sakal; c.beginPath(); c.arc(0, 0.5, 8, 0.25, 2); c.lineTo(0, 2); c.fill(); }
        if (g.biyik) { c.fillStyle = g.biyik; oval(c, 6, 3.6, 2.2, 1.2); }
      }
    }
    // saç
    parca(c, g.sac, function () {
      if (arka) { c.arc(0, -0.6, 8.7, 0, 7); if (g.sacTip === 'uzun') { c.rect(-8.2, 0, 16.4, 12); } }
      else if (yan) { c.arc(0, -0.6, 8.8, 1.9, 5.75); c.quadraticCurveTo(2, -3.4, -1.5, -1.5); c.lineTo(-2.5, 3.5); }
      else { c.arc(0, -0.6, 8.8, 3.0, 6.42); c.quadraticCurveTo(6.5, -3.6, 1.5, -4.2); c.quadraticCurveTo(-4.5, -4, -8.6, 0.6); }
    });
    c.fillStyle = 'rgba(255,235,205,.2)'; oval(c, -2.5, -6, 3.4, 1.5);
    if (g.sacTip === 'kuyruk' && arka) parca(c, g.sac, function () { c.ellipse(0, 7, 3.2, 7, 0, 0, 7); });
    if (g.sapka) {
      parca(c, g.sapka, function () { c.arc(0, -2, 9, Math.PI, 0); c.closePath(); });
      if (!arka) parca(c, g.sapka, function () { if (yan) kutu(c, 2, -3.6, 11, 2.8, 1.4); else kutu(c, -7, -3.8, 14, 3.2, 1.6); });
    }
    c.restore();
  }
  function kutuDoldur(c, x, y, w, h, r) { c.beginPath(); kutu(c, x, y, w, h, r); c.fill(); }

  var GORUNUM = {
    gokce: { ust: '#dda331', ten: '#efc39b', sac: '#55301f', pantolon: '#3f5266', canta: true, sacTip: 'topuz' },
    yagiz: { ust: '#2f4f7a', ten: '#dca67c', sac: '#241b17', pantolon: '#2b3340', sacTip: 'kisa' },
    bengu: { ust: '#6f93ad', ten: '#eebd92', sac: '#8a4a26', pantolon: '#47424d', sacTip: 'kuyruk', sapka: '#b4472f' },
    alaz: { ust: '#d8cfb2', yelek: '#5d7442', ten: '#d9a277', sac: '#3a271c', pantolon: '#6a5638', sacTip: 'kisa', sakal: '#3a271c' },
    duru: { ust: '#f0eee2', ten: '#f0c8a4', sac: '#2b2023', pantolon: '#4f7f83', sacTip: 'uzun' },
    ezgi: { ust: '#c65b6a', onluk: '#f5ecd6', ten: '#f0c09a', sac: '#b06a35', pantolon: '#5a4a58', sacTip: 'topuz' },
    kaan: { ust: '#6d7247', ten: '#d3a079', sac: '#8d8a82', pantolon: '#4c4d36', sacTip: 'kisa', biyik: '#8d8a82', sapka: '#565b38' },
    ayca: { ust: '#7a5d9c', ten: '#e9b78d', sac: '#1f1b25', pantolon: '#353846', sacTip: 'uzun', gozluk: true },
    // kapıya gelenler
    nuri: { ust: '#8a6b4a', yelek: '#5b5340', ten: '#cf9a70', sac: '#c9c5ba', pantolon: '#5a5140', sacTip: 'kisa', biyik: '#c9c5ba', sapka: '#8d7b55' },
    selin: { ust: '#3f8a86', ten: '#f0c5a0', sac: '#6b3420', pantolon: '#6e5566', sacTip: 'uzun' },
    cemal: { ust: '#3d5f93', ten: '#d8a27a', sac: '#2a211c', pantolon: '#3d5f93', sacTip: 'kisa', biyik: '#2a211c' },
    hatice: { ust: '#a9637d', onluk: '#e9dfc4', ten: '#e6b48c', sac: '#7c766e', pantolon: '#5c4a50', sacTip: 'topuz' },
    orhan: { ust: '#a8442f', ten: '#d49c72', sac: '#33261e', pantolon: '#3b4556', sacTip: 'kisa', sakal: '#33261e', sapka: '#2e4a45' },
    melek: { ust: '#7fb6b2', ten: '#eec19b', sac: '#3a2a22', pantolon: '#7fb6b2', sacTip: 'kuyruk' },
    tarik: { ust: '#3a3b40', ten: '#dcab83', sac: '#4a3526', pantolon: '#4a4a44', sacTip: 'kisa', canta: true },
    ismet: { ust: '#5d6a78', ten: '#cf9d77', sac: '#9b968c', pantolon: '#3c4148', sacTip: 'kisa', gozluk: true, biyik: '#9b968c' }
  };
  var USTLER = ['#77827b', '#85706a', '#6d7688', '#8a8163', '#617466', '#7d6a7c'], SACLAR = ['#45413b', '#736b5f', '#8f8b80', '#55473c'], PANT = ['#4b4c4a', '#55504a', '#434a50'], TIP = ['kisa', 'uzun', 'kisa', 'kuyruk'];
  var onlarGorunum = [];
  for (var i = 0; i < 20; i++) onlarGorunum.push({ onlar: true, ust: USTLER[i % 6], ten: '#aeb298', sac: SACLAR[i % 4], pantolon: PANT[i % 3], sacTip: TIP[i % 4], egik: i % 2 ? 2 : -2, uzat: 0 });

  YV.gorsel = {
    zemin: zeminCiz, nesne: nesne, agacTepe: agacTepe, cati: cati, kilitliDepo: kilitliDepo, esya: esyaCiz, saat: calarSaat,
    kisi: function (c, o, ad, zaman) { kisiCiz(c, o.x, o.y, o.aci, o.adim, o.yuruyor, GORUNUM[ad], Math.sin(zaman * 2.2 + o.adim) * 0.5 + 0.5); },
    onlardanBiri: function (c, o, zaman) {
      var g = onlarGorunum[o.gorunum % 20];
      if (o.kim) g = o.gorunus || (o.gorunus = Object.assign({}, GORUNUM[o.kim], { onlar: true, ten: '#aeb298', egik: 2 })); // tanıdık biri
      var sal = o.yuruyor ? 0 : Math.sin(zaman * 1.1 + o.gorunum) * 1.2; // dururken hafif sallanır
      g.uzat = o.yuruyor ? 1 : 0;
      kisiCiz(c, o.x + sal, o.y, o.aci, o.adim, o.yuruyor, g, 0);
      if (o.isaret > 0) { // bir şey duydu
        c.globalAlpha = Math.min(1, o.isaret * 2); c.strokeStyle = '#f4ead0'; c.lineWidth = 2; c.beginPath();
        c.arc(o.x, o.y - 30, 5, 3.6, 5.8); c.moveTo(o.x + 9, o.y - 34); c.arc(o.x, o.y - 30, 10, 5.8, 3.6, true); c.stroke(); c.globalAlpha = 1;
      }
    },
    koyun: function (c, o) {
      var s = o.yuruyor ? Math.sin(o.adim) * 2.4 : 0, sol = Math.cos(o.aci) < 0, r = o.no % 5 === 0 ? ['#6b5d50', '#7d6d5e', '#3a302a'] : ['#e4dcc6', '#f5efdf', '#4a4038'];
      c.save(); c.translate(o.x, o.y); c.fillStyle = 'rgba(18,22,14,.3)'; oval(c, 2, 8, 14, 5); if (sol) c.scale(-1, 1);
      c.strokeStyle = r[2]; c.lineWidth = 2.6; c.lineCap = 'round'; c.beginPath(); [[-7, s], [-3, -s], [4, s], [8, -s]].forEach(function (b) { c.moveTo(b[0], 1); c.lineTo(b[0] + b[1], 8); }); c.stroke();
      c.fillStyle = r[0]; [[-8, -3, 6], [-2, -1, 7.5], [5, -2, 6.5], [-9, -7, 4]].forEach(function (b) { daire(c, b[0], b[1], b[2]); });
      c.fillStyle = r[1]; [[-6, -7, 5.5], [0, -8, 6], [6, -6, 5]].forEach(function (b) { daire(c, b[0], b[1], b[2]); });
      var e = o.yuruyor ? 0 : Math.sin(o.no * 3) > 0 ? 5 : 0; // bazıları otlar
      c.fillStyle = r[2]; oval(c, 13, -6 + e, 4.6, 3.6); oval(c, 9.5, -8 + e, 2.4, 1.5); c.fillStyle = '#f5efdf'; daire(c, 14, -7 + e, 1); c.restore();
    },
    // Kamyon yukarıdan; kasadaki yük doldukça görünür
    kamyon: function (c, k, dolu, karanlik) {
      c.save(); c.translate(k.x + 7, k.y + 9); c.rotate(k.aci); c.fillStyle = 'rgba(18,22,14,.34)'; yuvarlak(c, -50, -23, 100, 46, 7); c.restore();
      c.save(); c.translate(k.x, k.y); c.rotate(k.aci);
      c.fillStyle = '#26282a'; [[-38, -25], [-38, 18], [22, -25], [22, 18]].forEach(function (t) { yuvarlak(c, t[0], t[1], 17, 7, 2); });
      c.fillStyle = '#5b4a35'; yuvarlak(c, -50, -22, 66, 44, 3); c.fillStyle = '#8a6c48'; c.fillRect(-46, -18, 58, 36); c.strokeStyle = 'rgba(50,34,20,.4)'; c.lineWidth = 1; c.beginPath(); for (var i = -12; i < 18; i += 6) { c.moveTo(-46, i); c.lineTo(12, i); } c.stroke();
      var n = Math.ceil(dolu * 8); for (i = 0; i < n; i++) { c.fillStyle = ['#c9a866', '#a8392a', '#4f93a8', '#d9c9a0'][i % 4]; yuvarlak(c, -43 + (i % 4) * 14, i < 4 ? -15 : 2, 12, 13, 2); c.fillStyle = 'rgba(0,0,0,.15)'; c.fillRect(-43 + (i % 4) * 14, i < 4 ? -6 : 11, 12, 2); }
      c.fillStyle = '#4c6b4a'; yuvarlak(c, 17, -21, 32, 42, 8); c.fillStyle = '#62865d'; yuvarlak(c, 18, -17, 15, 34, 4); c.fillStyle = '#2b3d42'; c.beginPath(); c.moveTo(34, -17); c.lineTo(42, -14); c.lineTo(42, 14); c.lineTo(34, 17); c.fill(); c.fillStyle = 'rgba(180,212,214,.45)'; c.beginPath(); c.moveTo(35, -14); c.lineTo(41, -12); c.lineTo(41, -2); c.lineTo(35, 2); c.fill();
      c.fillStyle = '#f2dc96'; c.fillRect(46, -17, 4, 7); c.fillRect(46, 10, 4, 7); c.fillStyle = '#39503a'; c.fillRect(30, -25, 4, 5); c.fillRect(30, 20, 4, 5);
      if (k.binili && karanlik > 0.15) { var g = c.createRadialGradient(50, 0, 6, 70, 0, 190); g.addColorStop(0, 'rgba(255,232,170,.5)'); g.addColorStop(1, 'rgba(255,232,170,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(49, -15); c.lineTo(230, -85); c.lineTo(230, 85); c.lineTo(49, 15); c.fill(); }
      c.restore();
    },
    sirenIsik: function (c, zaman) { if (!zaman || Math.sin(zaman * 9) < 0) return; c.fillStyle = 'rgba(255,120,80,.4)'; daire(c, H.siren.x, H.siren.y - 42, 26); c.fillStyle = '#ffd9a0'; daire(c, H.siren.x, H.siren.y - 42, 6); },
    // Harita ekranı
    harita: function (c, D, o) {
      var W = H.W, x, y, M = YV.metin, RENK = { cimen: '#c3c48c', ekin: '#dcbc63', toprak: '#c9a979', asfalt: '#8a877b', kaldirim: '#b7b09b', beton: '#c4bba2', market: '#e6dcc0', bahce: '#a98b5f' };
      for (y = 0; y < H.H; y++) for (x = 0; x < W; x++) { c.fillStyle = RENK[H.zemin[y * W + x]]; c.fillRect(x * o, y * o, o, o); }
      H.nesneler.forEach(function (n) {
        if (n.tip === 'agac') { c.fillStyle = '#8fa062'; daire(c, (n.x + 0.5) * o, (n.y + 0.5) * o, o * 0.8); return; }
        var r = { ev: '#b87a58', lojmanBina: '#a84c35', ahir: '#9a7a4c', duvar: '#6f6552', tel: '#5b6b56', tunel: '#4a4a44', silo: '#9fa199' }[n.tip]; if (r) { c.fillStyle = r; c.fillRect(n.x * o, n.y * o, n.w * o, n.h * o); }
      });
      c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
      Object.keys(H.bolgeler).forEach(function (b) {
        var q = H.bolgeler[b], bx = q.x * o, by = q.y * o, bw = q.w * o, bh = q.h * o, bilinir = D.ekip.bilinen.indexOf(b) >= 0, sec = D.ekip.hedef === b;
        if (!bilinir) { c.fillStyle = '#b3a57f'; yuvarlak(c, bx - 6, by - 6, bw + 12, bh + 12, 16); }
        if (sec) { c.strokeStyle = '#a5432f'; c.lineWidth = 7; c.strokeRect(bx, by, bw, bh); }
        c.font = '700 ' + (bilinir ? 36 : 52) + 'px "Roboto Condensed","Avenir Next Condensed",sans-serif-condensed,sans-serif'; var ad = bilinir ? M.bolge[b] : M.harita.bilinmiyor, ax = Math.max(110, Math.min(W * o - 75, bx + bw / 2)), ay = by + bh / 2;
        c.lineWidth = 9; c.strokeStyle = bilinir ? 'rgba(244,234,208,.92)' : 'rgba(0,0,0,0)'; c.strokeText(ad, ax, ay); c.fillStyle = sec ? '#a5432f' : bilinir ? '#2c2a21' : '#7d7252'; c.fillText(ad, ax, ay);
      });
      function nokta(p, renk, ad) { var a = p.x / K * o, b = p.y / K * o; c.fillStyle = '#fff6df'; daire(c, a, b, 17); c.fillStyle = renk; daire(c, a, b, 12); c.font = '700 30px "Roboto Condensed","Avenir Next Condensed",sans-serif-condensed,sans-serif'; c.lineWidth = 8; c.strokeStyle = 'rgba(244,234,208,.92)'; c.strokeText(ad, a, b + 36); c.fillStyle = renk; c.fillText(ad, a, b + 36); }
      if (!D.kamyon.binili) nokta(D.kamyon, '#3f6a3c', M.harita.kamyonOk); nokta(D.oyuncu, '#b9461f', M.harita.sen);
    },
    sozBalonu: function (c, x, y) {
      c.fillStyle = '#f4ead0'; kutuDoldur(c, x - 13, y - 9, 26, 16, 8); c.beginPath(); c.moveTo(x - 4, y + 6); c.lineTo(x, y + 12); c.lineTo(x + 4, y + 6); c.fill();
      c.fillStyle = '#3a342a'; [-6, 0, 6].forEach(function (a) { daire(c, x + a, y - 1, 1.8); });
    },
    // Kapıdaki kişinin resmi: gece tel kapının önünde, gündüz yol kenarında
    kapiSahne: function (c, w, h, ad, vakit) {
      var gece = vakit === 'gece', i, g = c.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, gece ? '#141b31' : '#9fc0c4'); g.addColorStop(0.62, gece ? '#2c3552' : '#e9dcae'); c.fillStyle = g; c.fillRect(0, 0, w, h);
      if (gece) { for (i = 0; i < 40; i++) { c.fillStyle = 'rgba(244,234,208,' + (0.2 + rast(i, 1, 1) * 0.6) + ')'; daire(c, rast(i, 2, 1) * w, rast(i, 3, 1) * h * 0.45, 1 + rast(i, 4, 1) * 1.6); } c.fillStyle = '#e9e0c2'; daire(c, w * 0.82, 62, 24); c.fillStyle = '#1a2239'; daire(c, w * 0.835, 54, 21); }
      c.fillStyle = gece ? '#1a2435' : '#7d9460'; for (i = 0; i < 15; i++) { var r = 34 + rast(i, 5, 2) * 40; daire(c, i * 54, h * 0.62 - r * 0.2, r); }
      c.fillStyle = gece ? '#3a3f3c' : '#8c9a58'; c.fillRect(0, h * 0.62, w, h);
      c.fillStyle = gece ? '#575045' : '#b59a6c'; c.beginPath(); c.moveTo(w * 0.42, h * 0.62); c.lineTo(w * 0.58, h * 0.62); c.lineTo(w * 0.86, h); c.lineTo(w * 0.14, h); c.fill();
      if (gece) { // lambanın ışığı
        var l = c.createRadialGradient(w / 2, h * 0.5, 10, w / 2, h * 0.55, w * 0.42); l.addColorStop(0, 'rgba(255,196,104,.62)'); l.addColorStop(1, 'rgba(255,170,70,0)'); c.fillStyle = l; c.fillRect(0, 0, w, h);
      }
      c.save(); c.translate(w / 2, h * 0.9); c.scale(6.6, 6.6); kisiCiz(c, 0, -9, Math.PI / 2, 0, false, GORUNUM[ad], 0); c.restore();
      if (!gece) return;
      // aralık duran tel kapı
      [0, w * 0.68].forEach(function (x, n) {
        var b = w * 0.32; c.strokeStyle = 'rgba(190,196,186,.38)'; c.lineWidth = 2; c.beginPath();
        for (i = -h; i < b; i += 26) { c.moveTo(x + Math.max(0, i), 70 + Math.max(0, -i)); c.lineTo(x + Math.min(b, i + h), 70 + Math.min(h, b - i)); c.moveTo(x + Math.min(b, i + h), 70 + Math.max(0, i + h - b)); c.lineTo(x + Math.max(0, i), 70 + Math.min(h, h + i)); }
        c.stroke(); c.fillStyle = '#4f5d4c'; c.fillRect(x, 62, b, 12); c.fillRect(x, h - 40, b, 12); c.fillRect(n ? x : x + b - 14, 50, 14, h);
        c.fillStyle = '#d8a032'; c.fillRect(n ? x : x + b - 14, 50, 14, 20);
      });
    },
    portre: function (c, ad, boy) {
      c.fillStyle = '#a9b58a'; c.fillRect(0, 0, boy, boy); c.fillStyle = '#93a274'; daire(c, boy / 2, boy, boy * 0.5);
      c.scale(boy / 30, boy / 30); kisiCiz(c, 15, 38, Math.PI / 2, 0, false, GORUNUM[ad], 0);
    }
  };
})();
