// KAMYON: hızlı ve geniş kasalı, ama en çok sesi o çıkarır. Bengü sürerse daha az.
(function () {
  var A = YV.ayar.kamyon, H = YV.harita, K = YV.ayar.kare, EK = YV.ekip;

  function kur() { var y = H.kamyonYeri; return { kamyon: true, x: y.x, y: y.y, aci: y.aci, hiz: 0, tank: 1, yuk: [], binili: false, sesSure: 0, sarili: 0, korna: 0 }; }
  function yakitVar(D) { return D.kamyon.tank > 0 || D.ekip.kaynak.yakit > 0; }
  function evde(D) { return Math.hypot(D.kamyon.x - H.lojmanKapi.x, D.kamyon.y - H.lojmanKapi.y) < A.evUzaklik || H.icinde(H.lojman, D.kamyon.x, D.kamyon.y); }
  function bengu(D) { return D.yoldaslar.some(function (y) { return y.kisi === 'bengu'; }); }

  function acik(k, aci, uzak) { return H.yolAcik(k.x, k.y, k.x + Math.cos(aci) * uzak, k.y + Math.sin(aci) * uzak, A.yaricap - 5, false); }
  // Gitmek istediği yöne en yakın açık yönün farkı; hepsi kapalıysa 0.
  function kivril(k, yon) {
    if (acik(k, yon, 96)) { k.yan = 0; return 0; }
    for (var a = 0.3; a < 1.1; a += 0.3) {
      var sol = k.yan !== 1 && acik(k, yon - a, 84), sag = k.yan !== -1 && acik(k, yon + a, 84);
      if (sol || sag) { k.yan = sol && sag ? (Math.sin(k.aci - yon) < 0 ? -1 : 1) : sol ? -1 : 1; return k.yan * a; } // engel bitene kadar aynı yandan
    }
    k.yan = 0; return 0;
  }

  // sonuc: '' , 'yakit' (yakıt bitti) ya da 'sarildi'
  function sur(D, g, dt, ses) {
    var k = D.kamyon, sonuc = '', zemin = H.zeminTip(k.x, k.y), hedef = 0, fark = 0;
    if (k.tank <= 0 && D.ekip.kaynak.yakit > 0) { D.ekip.kaynak.yakit--; k.tank += 1; }
    if (g.guc > 0 && k.tank > 0) {
      fark = Math.atan2(g.y, g.x) - k.aci; fark = Math.atan2(Math.sin(fark), Math.cos(fark));
      // Önünde ağaç, araba gibi küçük bir engel varsa açık olan yana kıvrılır.
      if (Math.abs(fark) < 1.3) { var yan = kivril(k, k.aci + fark); if (yan) fark += yan; }
      var don = A.donus * dt; k.aci += Math.max(-don, Math.min(don, fark));
      hedef = A.hiz * (g.guc < YV.ayar.oyuncu.yavasEsik ? 0.5 : 1) * (A.zemin[zemin] || A.zemin.diger) * Math.max(0.15, Math.cos(fark));
    }
    k.hiz += (hedef - k.hiz) * Math.min(1, dt * (hedef > k.hiz ? 1.6 : 3.5));
    var once = { x: k.x, y: k.y }, cs = Math.cos(k.aci), sn = Math.sin(k.aci);
    k.x += cs * k.hiz * dt; k.y += sn * k.hiz * dt;
    // Önü ve arkası ayrı ayrı engele çarpar.
    var it = 0;
    [22, -22].forEach(function (u) {
      var p = { x: k.x + cs * u, y: k.y + sn * u }, x = p.x, y = p.y; H.carpis(p, A.yaricap, false);
      k.x += p.x - x; k.y += p.y - y; it += Math.hypot(p.x - x, p.y - y);
    });
    if (it > 1) k.hiz *= 0.9;
    var yol = Math.hypot(k.x - once.x, k.y - once.y), vardi = k.tank > 0;
    k.tank = Math.max(0, k.tank - yol / (A.yakitKare * K));
    if (vardi && k.tank <= 0 && !D.ekip.kaynak.yakit) sonuc = 'yakit';

    // Onlar kenara itilir; çok kişi olursa kamyon yavaşlar, durursa etrafı sarılır.
    var yakin = 0;
    D.onlar.forEach(function (o) {
      var dx = o.x - k.x, dy = o.y - k.y; if (Math.abs(dx) > 90 || Math.abs(dy) > 90) return;
      var boy = dx * cs + dy * sn, en = -dx * sn + dy * cs;
      if (Math.abs(boy) < 75 && Math.abs(en) < 50) yakin++;
      if (Math.abs(boy) < 54 && Math.abs(en) < 31) { var yon = en >= 0 ? 1 : -1, p = Math.min(31 - Math.abs(en), 160 * dt); o.x -= sn * yon * p; o.y += cs * yon * p; }
    });
    k.hiz *= Math.max(0, 1 - Math.min(yakin, 8) * 0.16 * dt);
    k.sarili = yakin >= A.sarmaKisi && k.hiz < 45 ? k.sarili + dt : Math.max(0, k.sarili - dt * 2);
    if (k.sarili > A.sarmaSure) sonuc = 'sarildi';

    k.korna = Math.max(0, k.korna - dt); k.sesSure -= dt;
    if (k.sesSure <= 0 && k.tank > 0) {
      k.sesSure = 0.5; ses(k.x, k.y, YV.ayar.ses.kamyon * (bengu(D) ? A.benguSes : 1) * (k.hiz < 12 ? 0.35 : k.hiz < A.hiz * 0.55 ? 0.7 : 1), 0.35);
    }
    return sonuc;
  }

  function kasaYer(D) { return D.kamyon.yuk.reduce(function (t, e) { return t + YV.ayar.esya[e.tip].yer; }, 0); }
  // Çantadakilerden sığanı kasaya koyar.
  function yukle(D) {
    var n = 0;
    D.canta = D.canta.filter(function (e) { if (kasaYer(D) + YV.ayar.esya[e.tip].yer > A.kasa) return true; D.kamyon.yuk.push(e); n++; return false; });
    return n;
  }
  // Kullan düğmesi kamyonun yanında ne yapar?
  function is(D) {
    if (D.kamyon.binili) return 'in';
    if (evde(D)) return D.kamyon.yuk.length ? 'bosalt' : 'bin';
    return D.canta.length && D.canta.some(function (e) { return kasaYer(D) + YV.ayar.esya[e.tip].yer <= A.kasa; }) ? 'yukle' : 'bin';
  }
  // Kapısının yanında boş yer bulur.
  function inisYeri(D) {
    var k = D.kamyon, iyi = null;
    [[10, -36], [10, 36], [-20, -36], [-20, 36], [-62, 0], [64, 0]].some(function (u) {
      var x = k.x + Math.cos(k.aci) * u[0] - Math.sin(k.aci) * u[1], y = k.y + Math.sin(k.aci) * u[0] + Math.cos(k.aci) * u[1];
      if (H.kapaliMi(Math.floor(x / K), Math.floor(y / K)) || !H.yolAcik(k.x, k.y, x, y, 0, false)) return false;
      iyi = { x: x, y: y }; return true;
    });
    return iyi || { x: k.x, y: k.y };
  }

  YV.kamyon = { kur: kur, sur: sur, evde: evde, yakitVar: yakitVar, kasaYer: kasaYer, yukle: yukle, is: is, inisYeri: inisYeri };
})();
