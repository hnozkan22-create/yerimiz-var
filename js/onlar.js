// ONLAR: görmezler. Sese ve yakındaki kokuya gelirler, ses kesilince dururlar.
(function () {
  var A = YV.ayar.onlar, H = YV.harita, K = YV.ayar.kare;

  function kur() {
    return H.onlar.map(function (p, i) {
      return {
        x: p[0] * K, y: p[1] * K, aci: (i * 2.4) % 6.28, adim: i, gorunum: i,
        hiz: A.hiz + ((i * 7) % 11 / 10 - 0.5) * 2 * A.hizFarki,
        hedef: null, guc: 0, koku: 0, isaret: 0, yon: null, yonSure: 0, takip: 0, ex: 0, ey: 0
      };
    });
  }

  function yonel(o, x, y, guc, hedef) {
    if (!o.hedef) { o.isaret = 0.9; o.takip = 0; o.ex = o.x; o.ey = o.y; }
    o.hedef = hedef || H.ulasilir(x, y); o.guc = guc; o.yonSure = 0;
  }

  // Bir ses çıktı. Duyan herkes, daha güçlü bir sese gitmiyorsa oraya döner.
  function duy(liste, x, y, uzaklik) {
    var hedef = null;
    liste.forEach(function (o) {
      var guc = uzaklik - Math.hypot(o.x - x, o.y - y);
      if (guc > 0 && guc >= o.guc * 0.9) yonel(o, x, y, guc, { x: (hedef = hedef || H.ulasilir(x, y)).x, y: hedef.y });
    });
  }

  function onuKapali(liste, o) {
    var d = Math.hypot(o.hedef.x - o.x, o.hedef.y - o.y);
    return d < 100 && liste.some(function (b) {
      return b !== o && Math.hypot(b.x - o.x, b.y - o.y) < 20 && Math.hypot(o.hedef.x - b.x, o.hedef.y - b.y) < d - 4;
    });
  }

  // Oyuncuyu yakalayan olursa true döner.
  function guncelle(liste, oyuncu, guvende, dt) {
    var yakalandi = false;
    // Uzakta duranlar hesaba katılmaz: telefon yorulmasın.
    liste = liste.filter(function (o) { return o.hedef || (Math.abs(o.x - oyuncu.x) < 900 && Math.abs(o.y - oyuncu.y) < 900); });
    liste.forEach(function (o, i) {
      o.guc = Math.max(0, o.guc - A.unutma * dt);
      o.isaret = Math.max(0, o.isaret - dt);

      var od = Math.hypot(o.x - oyuncu.x, o.y - oyuncu.y);
      if (!guvende && od < A.yakalama) yakalandi = true;
      if (!guvende && od < A.kokuUzaklik && H.yolAcik(o.x, o.y, oyuncu.x, oyuncu.y, 0, true)) {
        o.koku += dt;
        if (o.koku > A.kokuSure) yonel(o, oyuncu.x, oyuncu.y, Math.max(o.guc, 40));
      } else o.koku = Math.max(0, o.koku - dt);

      var hx = 0, hy = 0;
      if (o.hedef) {
        if (Math.hypot(o.hedef.x - o.x, o.hedef.y - o.y) < 14) o.hedef = null;
        else {
          o.yonSure -= dt;
          if (o.yonSure <= 0) {
            o.yonSure = 0.2;
            o.yon = H.yolAcik(o.x, o.y, o.hedef.x, o.hedef.y, A.yaricap, true) ? o.hedef :
              H.sonrakiKare(H.yolAlani(Math.floor(o.hedef.x / K), Math.floor(o.hedef.y / K)), o.x, o.y, true) || o.hedef;
          }
          var dx = o.yon.x - o.x, dy = o.yon.y - o.y, d = Math.hypot(dx, dy);
          if (d < 3) o.yonSure = 0;
          else { hx = dx / d; hy = dy / d; }
          // Kalabalıkta ilerleyemiyorsa durur.
          o.takip += dt;
          if (o.takip > 1.2) {
            if (Math.hypot(o.x - o.ex, o.y - o.ey) < 10) o.hedef = null;
            o.takip = 0; o.ex = o.x; o.ey = o.y;
          }
        }
      }
      // Hedefe yaklaşınca öndekinin arkasında bekler, üst üste binmezler.
      if (o.hedef && (hx || hy) && onuKapali(liste, o)) hx = hy = 0;
      o.yuruyor = !!(hx || hy);
      if (o.yuruyor) {
        var fark = Math.atan2(hy, hx) - o.aci;
        fark = Math.atan2(Math.sin(fark), Math.cos(fark));
        o.aci += fark * Math.min(1, dt * 5);
        o.adim += dt * 5;
        o.x += hx * o.hiz * dt; o.y += hy * o.hiz * dt;
      }
      // Birbirlerinin içine girmesinler.
      for (var j = 0; j < i; j++) {
        var b = liste[j], ax = o.x - b.x, ay = o.y - b.y, m = Math.hypot(ax, ay);
        if (m > 0 && m < 21) {
          var it = (21 - m) * 0.4 / m;
          o.x += ax * it; o.y += ay * it; b.x -= ax * it; b.y -= ay * it;
        }
      }
    });
    liste.forEach(function (o) { H.carpis(o, A.yaricap, true); });
    return yakalandi;
  }

  YV.onlar = { kur: kur, duy: duy, guncelle: guncelle };
})();
