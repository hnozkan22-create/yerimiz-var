// GÖRSELLER: oyundaki her şeyin çizimi burada. Bir şeyin görünüşünü değiştirmek için
// yalnız onun fonksiyonu değişir; oyunun kuralları etkilenmez. Hepsi kodla çizilir.
(function () {
  var K = YV.ayar.kare, H = YV.harita;
  var R = {
    cimen: '#7d8a55', ekin: '#b99a4b', toprak: '#a08860', asfalt: '#62645f', kaldirim: '#a19c8c',
    beton: '#a8a290', market: '#c9c2ae', bahce: '#6e5a40',
    evCati: [['#9c5a41', '#87492f'], ['#7f6a58', '#6c5847'], ['#a86f4a', '#925b38']],
    lojmanCati: ['#8b4a38', '#763a2a'], araba: ['#8d9a9b', '#9b5b48', '#c2b48e'],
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
      c.fillStyle = r(9) > 0.5 ? 'rgba(160,165,95,.20)' : 'rgba(70,90,50,.20)';
      oval(c, x + r(1) * K, y + r(2) * K, 8 + r(3) * 14, 6 + r(4) * 10);
      c.strokeStyle = 'rgba(62,76,40,.55)'; c.lineWidth = 1.2; c.beginPath();
      for (i = 0; i < 3; i++) { a = x + r(10 + i) * K; b = y + r(20 + i) * K; c.moveTo(a, b); c.lineTo(a - 2, b - 5); c.moveTo(a, b); c.lineTo(a + 2, b - 4); }
      c.stroke();
      if (r(30) > 0.9) { c.fillStyle = r(31) > 0.5 ? '#e4dcae' : '#c98a6a'; daire(c, x + r(32) * K, y + r(33) * K, 1.8); }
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
      if (ky === 23 && kx % 3 !== 2) { c.fillStyle = 'rgba(215,207,175,.55)'; c.fillRect(x, y + 14, K, 3); }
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
  function cati(c, x, y, w, h, renk) { // kırma çatı
    c.fillStyle = R.golge; c.fillRect(x + 7, y + 8, w, h);
    var s = Math.min(w, h) * 0.42, my = y + h / 2;
    c.fillStyle = renk[0]; c.beginPath(); c.moveTo(x, y); c.lineTo(x + w, y); c.lineTo(x + w - s, my); c.lineTo(x + s, my); c.fill();
    c.fillStyle = renk[1]; c.beginPath(); c.moveTo(x, y + h); c.lineTo(x + w, y + h); c.lineTo(x + w - s, my); c.lineTo(x + s, my); c.fill();
    c.fillStyle = renk[1]; c.globalAlpha = 0.75; c.beginPath(); c.moveTo(x + w, y); c.lineTo(x + w, y + h); c.lineTo(x + w - s, my); c.fill();
    c.globalAlpha = 1; c.fillStyle = renk[0]; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + h); c.lineTo(x + s, my); c.fill();
    c.strokeStyle = 'rgba(40,20,12,.18)'; c.lineWidth = 1; c.beginPath();
    for (var i = 8; i < h; i += 8) { var ic = Math.min(i, h - i) / (h / 2) * s; c.moveTo(x + ic, y + i); c.lineTo(x + w - ic, y + i); }
    c.stroke();
    c.strokeStyle = 'rgba(255,225,190,.35)'; c.lineWidth = 2; c.beginPath();
    c.moveTo(x, y); c.lineTo(x + s, my); c.lineTo(x + w - s, my); c.lineTo(x + w, y); c.moveTo(x, y + h); c.lineTo(x + s, my); c.moveTo(x + w, y + h); c.lineTo(x + w - s, my); c.stroke();
    c.strokeStyle = 'rgba(40,24,16,.5)'; c.strokeRect(x + 1, y + 1, w - 2, h - 2);
  }
  function baca(c, x, y) { c.fillStyle = R.golge; c.fillRect(x + 4, y + 4, 12, 12); c.fillStyle = '#b8a88e'; c.fillRect(x, y, 12, 12); c.fillStyle = '#3a322a'; c.fillRect(x + 3, y + 3, 6, 6); }

  var nesne = {
    ev: function (c, n, x, y, w, h) {
      cati(c, x, y, w, h, R.evCati[n.renk]); baca(c, x + w * 0.62, y + h * 0.2);
      if (n.renk !== 1) { c.fillStyle = 'rgba(95,115,60,.75)'; oval(c, x + w * 0.2, y + h - 6, 16, 8); oval(c, x + w * 0.1, y + h - 14, 9, 10); }
    },
    lojmanBina: function (c, n, x, y, w, h) {
      var ic = n.x < 23; // giriş avluya bakar
      c.fillStyle = '#d0c39c'; c.fillRect(ic ? x + w - 2 : x - 12, y + h / 2 - 14, 14, 28);
      c.fillStyle = '#6b4a35'; c.fillRect(ic ? x + w + 7 : x - 11, y + h / 2 - 8, 4, 16);
      cati(c, x, y, w, h, R.lojmanCati); baca(c, x + w * 0.3, y + h * 0.18);
    },
    ahir: function (c, n, x, y, w, h) {
      cati(c, x, y, w, h, ['#8a7350', '#75603f']);
      c.fillStyle = '#5b4327'; c.fillRect(x - 5, y + h / 2 - 20, 7, 40); c.fillStyle = '#d2b566'; oval(c, x - 10, y + h / 2 + 24, 9, 6);
    },
    araba: function (c, n, x, y, w, h) {
      c.fillStyle = R.golge; yuvarlak(c, x + 3, y + 3, w, h + 2, 9);
      c.fillStyle = R.araba[n.renk]; yuvarlak(c, x - 2, y - 1, w + 4, h + 2, 9);
      c.fillStyle = '#39443f'; yuvarlak(c, x + 13, y + 3, 36, h - 6, 6);
      c.fillStyle = R.araba[n.renk]; yuvarlak(c, x + 21, y + 4, 19, h - 8, 3);
      c.fillStyle = 'rgba(90,60,35,.5)'; oval(c, x + 55, y + 9, 6, 4); oval(c, x + 6, y + 24, 5, 3);
      c.fillStyle = 'rgba(190,180,140,.35)'; c.fillRect(x + 22, y + 6, 17, 4);
    },
    barikat: function (c, n, x, y, w, h) {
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
      c.fillStyle = 'rgba(40,34,22,.25)'; c.fillRect(x + 4, y + 5, w, h);
      c.fillStyle = '#6d6250'; c.fillRect(x, y + 2, w, h - 4); c.fillStyle = '#857961'; c.fillRect(x + 3, y + 5, w - 6, h - 10);
      c.fillStyle = '#5b5141'; c.fillRect(x, y + h / 2 - 1, w, 2);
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
    var x = n.x * K + 16, y = n.y * K + 14, r = 20 + rast(n.x, n.y, 3) * 8, i, a;
    c.fillStyle = '#4c6138'; for (i = 0; i < 6; i++) { a = i * 1.05 + n.x; daire(c, x + Math.cos(a) * r * 0.5, y + Math.sin(a) * r * 0.5, r * 0.6); }
    c.fillStyle = '#61794a'; for (i = 0; i < 4; i++) { a = i * 1.57 + n.y; daire(c, x - 4 + Math.cos(a) * r * 0.32, y - 5 + Math.sin(a) * r * 0.32, r * 0.4); }
    c.fillStyle = 'rgba(160,175,105,.45)'; daire(c, x - 7, y - 9, r * 0.28);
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
    // tabela
    c.fillStyle = '#a5432f'; c.fillRect(x + 120, y + h - 46, w - 240, 34);
    c.fillStyle = '#f0e3c0'; c.font = '700 24px "Roboto Condensed","Avenir Next Condensed",sans-serif-condensed,sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(YV.metin.harita.market, x + w / 2, y + h - 28);
    // kapı tentesi
    for (i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#e6d9b6' : '#a5432f'; c.fillRect(x + 7 * K + i * 8, y + h - 9, 8, 16); }
  }

  // ---------- Eşyalar ----------
  var esya = {
    konserve: function (c) { c.fillStyle = '#c9c6b8'; daire(c, 0, 0, 7); c.fillStyle = '#b8472f'; daire(c, 0, 0, 5.2); c.fillStyle = '#efe2bd'; c.fillRect(-3, -1, 6, 2); },
    su: function (c) { c.fillStyle = '#4f93a8'; yuvarlak(c, -5, -6, 10, 15, 3); c.fillStyle = '#a6d3dc'; c.fillRect(-3, -3, 3, 9); c.fillStyle = '#e8eee8'; c.fillRect(-2.5, -10, 5, 4); },
    ilac: function (c) { c.fillStyle = '#f2eee0'; yuvarlak(c, -8, -6, 16, 12, 2); c.fillStyle = '#3f8f6b'; c.fillRect(-1.5, -4, 3, 8); c.fillRect(-4, -1.5, 8, 3); },
    pil: function (c) { c.fillStyle = '#2f302c'; c.fillRect(-7, -6, 5.5, 12); c.fillRect(1.5, -6, 5.5, 12); c.fillStyle = '#d79a35'; c.fillRect(-7, -6, 5.5, 4); c.fillRect(1.5, -6, 5.5, 4); c.fillStyle = '#d8d5c8'; c.fillRect(-5.5, -8, 2.5, 2); c.fillRect(3, -8, 2.5, 2); },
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

  // ---------- Kişiler ---------- (yukarıdan; yüz sağa bakar, sonra döndürülür)
  function kisi(c, x, y, aci, adim, yuruyor, g) {
    var s = yuruyor ? Math.sin(adim) : 0;
    c.save(); c.translate(x, y);
    c.fillStyle = 'rgba(20,24,16,.3)'; oval(c, 3, 4, 11, 10);
    c.rotate(aci); c.scale(1.12, 1.12);
    c.fillStyle = g.ayak; oval(c, s * 6, -4, 4.5, 2.7); oval(c, -s * 6, 4, 4.5, 2.7);
    c.strokeStyle = g.ust; c.lineWidth = 4.6; c.lineCap = 'round'; c.beginPath();
    c.moveTo(0, -8.5); c.lineTo((g.kol || 2) - s * 4, -9.5); c.moveTo(0, 8.5); c.lineTo((g.kol || 2) + s * 4, 9.5); c.stroke();
    c.fillStyle = g.ten; daire(c, (g.kol || 2) - s * 4 + 2.5, -9.5, 2); daire(c, (g.kol || 2) + s * 4 + 2.5, 9.5, 2);
    c.fillStyle = g.ust; oval(c, 0, 0, 5.8, 10);
    if (g.canta) { c.fillStyle = '#5b4630'; yuvarlak(c, -11, -6.5, 8, 13, 3); c.fillStyle = '#7d6242'; yuvarlak(c, -10, -4, 4, 8, 2); }
    var e = g.egik || 0; // başı yana düşük
    c.fillStyle = g.ten; daire(c, 2.5, e, 5.3);
    c.fillStyle = g.sac; c.beginPath(); c.arc(1.2, e, 5.9, 0.95, 5.33); c.fill();
    if (g.topuz) daire(c, -5, e, 3.2);
    c.restore();
  }
  var GOKCE = { ust: '#d8a032', ten: '#e9bd94', sac: '#4b2e20', ayak: '#3b4754', canta: true, topuz: true };
  var USTLER = ['#6f7a74', '#7b6b66', '#6a7180', '#80785f', '#5f6f63'], SACLAR = ['#3d3a35', '#6b6459', '#8b8678', '#4e4238'];
  var onlarGorunum = [];
  for (var i = 0; i < 20; i++) onlarGorunum.push({ ust: USTLER[i % 5], ten: '#a9ac93', sac: SACLAR[i % 4], ayak: '#3a3c38', kol: 5, egik: i % 2 ? 2 : -2 });

  YV.gorsel = {
    zemin: zeminCiz, nesne: nesne, agacTepe: agacTepe, marketCati: marketCati, esya: esyaCiz, saat: calarSaat,
    gokce: function (c, o) { kisi(c, o.x, o.y, o.aci, o.adim, o.yuruyor, GOKCE); },
    onlardanBiri: function (c, o, zaman) {
      var sal = o.yuruyor ? 0 : Math.sin(zaman * 1.3 + o.gorunum) * 0.12; // dururken hafif sallanır
      kisi(c, o.x, o.y, o.aci + sal, o.adim, !!o.yuruyor, onlarGorunum[o.gorunum % 20]);
      if (o.isaret > 0) { // bir şey duydu
        c.globalAlpha = Math.min(1, o.isaret * 2); c.strokeStyle = '#f4ead0'; c.lineWidth = 2; c.beginPath();
        c.arc(o.x, o.y - 14, 5, 3.6, 5.8); c.moveTo(o.x + 9, o.y - 18); c.arc(o.x, o.y - 14, 10, 5.8, 3.6, true); c.stroke(); c.globalAlpha = 1;
      }
    }
  };
})();
