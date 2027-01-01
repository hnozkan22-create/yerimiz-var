// KAYIT: oyun telefonda saklanır. Kayıt bozuksa oyun çökmez, yeni oyun başlar.
(function () {
  var AD = YV.gezinti ? 'yerimizvar.gezinti' : 'yerimizvar.kayit', BICIM = 2, EK = YV.ekip, A = YV.ayar, H = YV.harita;

  function paketle(D) {
    var o = D.oyuncu, s = D.saat, k = D.kamyon;
    return {
      bicim: BICIM, mod: D.mod === 'sabah' || D.mod === 'aksam' || D.mod === 'kapi' ? D.mod : 'oyun', gun: D.gun, sure: D.sure, kilitAcik: D.kilitAcik, suru: YV.suru.merkez(D.suru),
      kamyon: { x: k.x, y: k.y, aci: k.aci, tank: k.tank, binili: k.binili, yuk: k.yuk.map(function (e) { return D.esyalar.indexOf(e); }) }, ekip: D.ekip,
      oyuncu: { x: o.x, y: o.y, aci: o.aci, nefes: o.nefes },
      onlar: D.onlar.map(function (n) { return [Math.round(n.x), Math.round(n.y), +n.aci.toFixed(2)]; }),
      esyalar: D.esyalar.map(function (e) { return { tip: e.tip, x: e.x, y: e.y, rx: e.rx, ry: e.ry, alindi: e.alindi, yer: e.yer }; }),
      canta: D.canta.map(function (e) { return D.esyalar.indexOf(e); }),
      saat: { yerde: s.yerde, x: s.x, y: s.y, kalan: s.kalan, caliyor: s.caliyor, bitti: s.bitti, vurus: 0 }
    };
  }

  function sart(d) { if (!d) throw new Error('kayıt'); }
  function sayi(n, az, cok) { sart(typeof n === 'number' && n >= az && n <= cok); return n; }
  function yerinde(x, y) { sayi(x, 0, H.W * A.kare - 1); sayi(y, 0, H.H * A.kare - 1); }

  function ekipYokla(k) {
    var E = k.ekip; sart(E); sayi(E.moral, 0, 100); sart(Array.isArray(E.notlar) && Array.isArray(E.aksam));
    Object.keys(A.ekip.baslangic).forEach(function (t) { sayi(E.kaynak[t], 0, 1e6); });
    if (!E.liste) { E.liste = EK.KISILER.slice(); E.gelen = {}; E.kapi = null; E.sonKapi = 0; } // 0.2.0 kayıtları
    sart(Array.isArray(E.liste) && E.gelen && typeof E.gelen === 'object'); sayi(E.sonKapi, 0, 1e5);
    Object.keys(E.gelen).forEach(function (ad) { sart(A.kapi.gelenler[ad] && E.gelen[ad].durum); if (E.gelen[ad].durum === 'haritada') sart(H.karsilasma[E.gelen[ad].yer]); });
    if (k.mod === 'kapi') sart(E.kapi && A.kapi.gelenler[E.kapi.kim]);
    E.liste.forEach(function (ad) { sart(YV.metin.kisi[ad]); var d = E.kisiler[ad]; sart(d && EK.ISLER.indexOf(d.is) >= 0); sayi(d.yarali, 0, 99); });
    // 0.3.0 ve öncesinde olmayanlar
    if (!E.gokce) E.gokce = EK.gokceKur(); if (!E.bilinen) E.bilinen = EK.ilkBilinen(); if (!YV.metin.bolge[E.hedef]) E.hedef = 'market'; E.tel = E.tel || 0;
    Object.keys(EK.gokceKur()).forEach(function (a) { sayi(E.gokce[a], 0, 1e6); }); sart(Array.isArray(E.bilinen) && E.bilinen.every(function (b) { return YV.metin.bolge[b]; }));
    return E;
  }

  // Kayıttaki her şeyi yokla, sonra oyuna koy. Yarım yükleme olmaz.
  function ac(D, k) {
    if (k && k.bicim === 1) { // küçük haritadan kalan kayıt: ekip ve gün korunur, gün sabahtan başlar
      sayi(k.gun, 1, 1e5); D.ekip = ekipYokla(k); D.ekip.kapi = null; D.gun = k.gun; return 'yeniSabah';
    }
    sart(k && k.bicim === BICIM && ['oyun', 'sabah', 'aksam', 'kapi'].indexOf(k.mod) >= 0);
    sayi(k.gun, 1, 1e5); sayi(k.sure, 0, 1e6);
    yerinde(k.oyuncu.x, k.oyuncu.y); sayi(k.oyuncu.aci, -1e6, 1e6); sayi(k.oyuncu.nefes, 0, 1e3);
    sart(Array.isArray(k.onlar) && k.onlar.length === H.onlar.length && Array.isArray(k.esyalar) && Array.isArray(k.canta));
    k.onlar.forEach(function (n) { yerinde(n[0], n[1]); sayi(n[2], -1e6, 1e6); });
    k.esyalar.forEach(function (e) { sart(A.esya[e.tip]); yerinde(e.x, e.y); yerinde(e.rx, e.ry); });
    k.canta.forEach(function (i) { sart(k.esyalar[i]); });
    sayi(k.saat.x, 0, 1e5); sayi(k.saat.y, 0, 1e5); sayi(k.saat.kalan, -100, 1e4);
    var E = ekipYokla(k);
    yerinde(k.kamyon.x, k.kamyon.y); sayi(k.kamyon.aci, -1e6, 1e6); sayi(k.kamyon.tank, 0, 10); k.kamyon.yuk.forEach(function (i) { sart(k.esyalar[i]); }); yerinde(k.suru.x, k.suru.y);

    var onlar = YV.onlar.kur();
    onlar.forEach(function (n, i) { n.x = k.onlar[i][0]; n.y = k.onlar[i][1]; n.aci = k.onlar[i][2]; });
    D.gun = k.gun; D.sure = k.sure; D.kilitAcik = !!k.kilitAcik; D.ekip = E; D.onlar = onlar; D.esyalar = k.esyalar; D.saat = k.saat;
    D.canta = k.canta.map(function (i) { return k.esyalar[i]; });
    Object.assign(D.oyuncu, k.oyuncu);
    D.kamyon = Object.assign(YV.kamyon.kur(), k.kamyon); D.kamyon.yuk = k.kamyon.yuk.map(function (i) { return k.esyalar[i]; }); D.suru = YV.suru.kur(k.suru);
    return k.mod;
  }

  function oku() { try { var s = localStorage.getItem(AD); return s ? JSON.parse(s) : null; } catch (e) { return { bozuk: true }; } }
  // sabah: günün başındaki hâl (yakalanınca buraya dönülür)
  function yaz_(D, sabah) { try { localStorage.setItem(AD, JSON.stringify({ simdi: paketle(D), sabah: sabah })); return true; } catch (e) { return false; } }
  function sil() { try { localStorage.removeItem(AD); } catch (e) { /* kayıt kapalıysa yapacak bir şey yok */ } }

  YV.kayit = { paketle: paketle, ac: ac, oku: oku, yaz: yaz_, sil: sil };
})();
