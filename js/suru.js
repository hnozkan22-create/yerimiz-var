// SÜRÜ: koyunlar yavaş yürüyenin peşinden gelir, koşandan kaçar.
// Onlar hayvanları fark etmez; sürünün içinde yavaş yürüyeni de fark etmezler.
(function () {
  var A = YV.ayar.suru, H = YV.harita;

  function kur(m) {
    var l = [], i, a, r, k;
    for (i = 0; i < A.sayi; i++) { a = i * 2.4; r = 18 + i * 6; k = { koyun: true, no: i, x: m.x + Math.cos(a) * r, y: m.y + Math.sin(a) * r, aci: a, adim: i, yuruyor: false, bekle: i * 0.7, hx: 0, hy: 0 }; k.hx = k.x; k.hy = k.y; H.carpis(k, 9, false); l.push(k); }
    return l;
  }
  function merkez(l) { var x = 0, y = 0; l.forEach(function (k) { x += k.x; y += k.y; }); return { x: x / l.length, y: y / l.length }; }

  function guncelle(D, dt) {
    var o = D.oyuncu, l = D.suru, m = merkez(l), icte = 0;
    D.gizli = false;
    if (Math.hypot(m.x - o.x, m.y - o.y) > 1100) return;
    var binili = D.kamyon.binili, kosuyor = o.hal === 'kos' || binili, alaz = D.yoldaslar.some(function (y) { return y.kisi === 'alaz'; });
    var pesinde = !kosuyor && Math.hypot(m.x - o.x, m.y - o.y) < (alaz ? A.cagriAlaz : A.cagri);
    l.forEach(function (k, i) {
      var dx = k.x - o.x, dy = k.y - o.y, d = Math.hypot(dx, dy) || 1, hiz = A.hiz;
      if (d < A.ortu) icte++;
      if (kosuyor && d < A.urkme) { k.hx = k.x + dx / d * 130; k.hy = k.y + dy / d * 130; hiz = A.kacisHiz; k.bekle = 1.5; }
      else if (pesinde) { // Gökçe'nin çevresinde yerini alır
        var a = i * 2.4, r = 27 + (i % 4) * 11; k.hx = o.x + Math.cos(a) * r; k.hy = o.y + Math.sin(a) * r;
      } else if ((k.bekle -= dt) < 0) { k.bekle = 3 + (i * 7 % 5); k.hx = m.x + Math.cos(D.zaman + i * 2) * 70; k.hy = m.y + Math.sin(D.zaman * 1.3 + i) * 60; hiz = A.hiz * 0.5; }
      var hx = k.hx - k.x, hy = k.hy - k.y, h = Math.hypot(hx, hy);
      k.yuruyor = h > 8;
      if (k.yuruyor) { hiz = Math.min(hiz, h * 3); k.x += hx / h * hiz * dt; k.y += hy / h * hiz * dt; if (Math.abs(hx) > 4) k.aci = hx < 0 ? Math.PI : 0; k.adim += dt * 9; }
      for (var j = 0; j < i; j++) { var b = l[j], ax = k.x - b.x, ay = k.y - b.y, u = Math.hypot(ax, ay); if (u > 0 && u < 20) { var it = (20 - u) * 0.3 / u; k.x += ax * it; k.y += ay * it; b.x -= ax * it; b.y -= ay * it; } }
      H.carpis(k, 9, false);
    });
    D.gizli = !binili && icte >= A.ortuSayi && o.hal !== 'kos' && o.hal !== 'yuru';
  }

  YV.suru = { kur: kur, merkez: merkez, guncelle: guncelle };
})();
