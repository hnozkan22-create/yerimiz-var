// OYUN: durum, kurallar ve ana döngü.
(function () {
  var A = YV.ayar, M = YV.metin, H = YV.harita, K = A.kare, U = YV.arayuz, girdi = YV.kontrol.girdi, yaz = YV.yaz, EK = YV.ekip, KY = YV.kayit, KP = YV.kapi, KM = YV.kamyon, SU = YV.suru, S = YV.ses;

  function esyaKur() { return H.esyalar.map(function (e) { return esyaYap(e[0], e[1] * K, e[2] * K, e[3] || 'market'); }); }
  function esyaYap(tip, x, y, yer) { return { tip: tip, x: x, y: y, rx: x, ry: y, alindi: false, yer: yer }; }
  function oyuncuKur() { return { x: H.baslangic.x, y: H.baslangic.y, aci: -Math.PI / 2, adim: 0, yuruyor: false, adimSure: 0, nefes: A.oyuncu.nefes, yoruldu: false }; }
  function saatKur() { return { yerde: false, x: 0, y: 0, kalan: 0, caliyor: false, bitti: false, vurus: 0 }; }

  // mod: baslik, sabah, oyun, ara, canta, yakalandi, aksam, kapi, karsi, harita
  var D = YV.durum = {
    mod: 'baslik', gun: 1, sure: 0, zaman: 0, saatKac: A.gun.baslangicSaat, karanlik: 0, ekip: EK.kur(), kilitAcik: false,
    oyuncu: oyuncuKur(), onlar: YV.onlar.kur(), esyalar: esyaKur(), canta: [], saat: saatKur(),
    halkalar: [], yakin: null, gorev: '', lojmanda: true, marketteMi: false, kameraAtla: true, uyarildi: false,
    iz: [], yoldaslar: [], evdekiler: [], karsi: null, kamyon: KM.kur(), suru: SU.kur(H.suruYeri), gizli: false, siren: 0, sirenVurus: 0, bolge: null
  };
  var sabahKaydi = null, kayitSure = 0, kayitUyari = false;

  function kaydet() {
    if (D.mod === 'baslik' || D.mod === 'yakalandi') return;
    kayitSure = 0;
    if (!KY.yaz(D, sabahKaydi) && !kayitUyari) { kayitUyari = true; U.bildir(M.bildirim.kayitYok); }
  }

  // ---------- Gün akışı ----------
  function yeniOyun() {
    KY.sil(); sabahKaydi = null; D.gun = 1; D.ekip = EK.kur(); D.esyalar = esyaKur(); D.kamyon = KM.kur(); sabah();
  }
  function telde(n) { var l = H.lojman, p = A.tel.uzaklik; return n.x > l.x * K - p && n.y > l.y * K - p && n.x < (l.x + l.w) * K + p && n.y < (l.y + l.h) * K + p; }
  function telSayi() { return D.onlar.filter(telde).length; }
  function sabah(telKalsin) {
    var eski = D.onlar; D.onlar = YV.onlar.kur();
    if (telKalsin) eski.forEach(function (n, i) { if (telde(n)) { D.onlar[i].x = n.x; D.onlar[i].y = n.y; } }); // tellere yığılanlar sabah da orada
    D.sure = 0; D.oyuncu = oyuncuKur(); D.suru = SU.kur(H.suruYeri); D.kamyon.binili = false; D.kamyon.hiz = 0; D.canta = []; D.saat = saatKur(); D.kilitAcik = false;
    sabahAc();
  }
  function hazirla() { // gün başında ya da kayıttan açınca geçici şeyleri sıfırla
    D.halkalar = []; D.yakin = null; D.kameraAtla = true; D.uyarildi = false; D.gizli = false; D.siren = 0; D.bolge = null; H.kilitAc(D.kilitAcik);
    D.iz = [{ x: D.oyuncu.x, y: D.oyuncu.y }]; zamanGuncelle(0); ekipYerlestir(); gelenlerYerlestir();
  }
  // Geri çevrilenlerden biri haritada olabilir ya da onların arasına karışmıştır.
  function gelenlerYerlestir() {
    var E = D.ekip, h = KP.durumda(E, 'haritada')[0], y = h && H.karsilasma[E.gelen[h].yer];
    D.karsi = h ? { kisi: h, disarida: true, x: y[0] * K, y: y[1] * K, aci: Math.PI / 2, adim: 0, yuruyor: false } : null;
    KP.durumda(E, 'onlarda').forEach(function (k, i) { if (D.onlar.length) D.onlar[i * 2 % D.onlar.length].kim = k; });
  }
  function sabahAc() {
    D.mod = 'sabah'; hazirla(); U.goster(false); YV.kontrol.sifirla(); kaydet();
    U.panel.sabah(D, function () { ekipYerlestir(); kaydet(); }, function () {
      sabahKaydi = JSON.parse(JSON.stringify(KY.paketle(D))); // yakalanınca buraya dönülür
      hazirla(); oynat(); kaydet();
    });
  }
  function aksamBaslat() {
    if (KM.evde(D)) kamyonBosalt(); D.kamyon.binili = false; D.ekip.tel = telSayi();
    depoyaKoy(); durdur('aksam'); EK.aksamIsleri(D.ekip); aksamAc();
  }
  function aksamAc() {
    D.mod = 'aksam'; U.goster(false); kaydet();
    U.panel.aksam(D, function (porsiyon) { EK.gece(D.ekip, porsiyon); if (KP.calindiMi(D.ekip, D.gun)) kapiAc(); else ertesiGun(); });
  }
  function ertesiGun() { D.gun++; KP.sabah(D.ekip, D.gun); esyaYenile(); sabah(true); }
  function kapiAc() {
    D.mod = 'kapi'; U.goster(false); kaydet(); S.cal('vurus');
    if (navigator.vibrate) navigator.vibrate([60, 120, 60]);
    U.panel.kapi(D, function (k) { KP.karar(D.ekip, k, D.gun); ertesiGun(); });
  }
  function esyaYenile() {
    var ilk = esyaKur(), kalan = [];
    ilk.forEach(function (e) { // rafta duran kalır, boşalanın bir kısmı dolar
      var duruyor = D.esyalar.some(function (d) { return !d.alindi && d.tip === e.tip && d.rx === e.rx && d.ry === e.ry; });
      if (duruyor || Math.random() < (A.yenilenme[e.yer] || A.yenilenme.uzak)) kalan.push(e);
    });
    if (D.ekip.isaret) {
      var y = H.isaretYerleri[(D.gun - 1) % H.isaretYerleri.length];
      A.isaretEsya.forEach(function (t, i) { kalan.push(esyaYap(t, y[0] * K + (i - 1) * 26, y[1] * K + (i % 2) * 14, 'isaret')); });
      D.ekip.isaret = false;
    }
    D.esyalar = kalan.concat(D.kamyon.yuk); // uzakta kalan kamyonun yükü de sayılır
  }
  function kayittanAc(k) {
    var mod = null;
    try { mod = KY.ac(D, k.simdi); } catch (e) { try { mod = KY.ac(D, k.sabah); } catch (e2) { /* ikisi de bozuk */ } }
    if (!mod) { yeniOyun(); U.bildir(M.bildirim.kayitBozuk); return; }
    sabahKaydi = k.sabah;
    if (mod === 'yeniSabah') { sabahKaydi = null; D.esyalar = esyaKur(); D.kamyon = KM.kur(); sabah(); }
    else if (mod === 'sabah') sabahAc(); else { hazirla(); if (mod === 'aksam') aksamAc(); else if (mod === 'kapi') kapiAc(); else oynat(); }
  }
  function sabahaDon() {
    try { KY.ac(D, JSON.parse(JSON.stringify(sabahKaydi))); } catch (e) { yeniOyun(); return; }
    sabah(true);
  }

  function oynat() { U.panelKapat(); U.goster(true); U.sureSec(false); D.mod = 'oyun'; }
  function durdur(mod) { D.mod = mod; YV.kontrol.sifirla(); U.sureSec(false); }

  function cantaYer() { return D.canta.reduce(function (t, e) { return t + A.esya[e.tip].yer; }, 0); }
  function kapasite() { return EK.kapasite(D.ekip); }

  // ---------- Ekip haritada ----------
  function ekipYerlestir() {
    var E = D.ekip, o = D.oyuncu, dinlenen = 0;
    D.yoldaslar = EK.yapanlar(E, 'ikmal').map(function (k, i) { return { kisi: k, x: o.x - 24 + i * 48, y: o.y + 22, aci: o.aci, adim: 0, yuruyor: false }; });
    var yerde = {};
    D.evdekiler = E.liste.filter(function (k) { return !E.kisiler[k].yarali && E.kisiler[k].is !== 'ikmal'; }).map(function (k, i) {
      var is = E.kisiler[k].is, y = H.isYerleri[is], kay = is === 'dinlen' ? dinlenen++ : yerde[is] || 0; yerde[is] = 1;
      return { kisi: k, x: y[0] * K + (kay % 3) * 30, y: y[1] * K + Math.floor(kay / 3) * 30, aci: Math.PI / 2, adim: i, yuruyor: false };
    });
  }
  // Yanındakiler Gökçe'nin geçtiği yerden, arkasından yürür.
  function yoldasGuncelle(dt) {
    var o = D.oyuncu, iz = D.iz, son = iz[iz.length - 1];
    if (Math.hypot(o.x - son.x, o.y - son.y) > 4) { iz.push({ x: o.x, y: o.y }); if (iz.length > 60) iz.shift(); }
    D.yoldaslar.forEach(function (y, i) {
      var h = iz[iz.length - 1 - (i + 1) * 7], dx, dy, d;
      if (!h) { y.yuruyor = false; return; }
      dx = h.x - y.x; dy = h.y - y.y; d = Math.hypot(dx, dy);
      y.yuruyor = d > 1.5;
      if (!y.yuruyor) return;
      var hiz = Math.min(d, Math.max(70, d * 6) * dt); y.x += dx / d * hiz; y.y += dy / d * hiz;
      if (d > 3) y.aci = Math.atan2(dy, dx);
      y.adim += dt * 10;
    });
    D.evdekiler.forEach(function (e) { var dx = o.x - e.x, dy = o.y - e.y; e.aci = Math.hypot(dx, dy) < 90 ? Math.atan2(dy, dx) : Math.PI / 2; });
    if (D.lojmanda || D.gizli) return;
    D.yoldaslar = D.yoldaslar.filter(function (y) {
      if (!D.onlar.some(function (n) { return Math.hypot(n.x - y.x, n.y - y.y) < A.onlar.yakalama - 4; })) return true;
      EK.yarala(D.ekip, y.kisi); U.bildir(yaz(M.bildirim.yaralandi, { ad: M.kisi[y.kisi].ad }));
      return false;
    });
  }

  function sesCikar(x, y, uzaklik, koyu) {
    uzaklik *= 1 + (A.ses.geceCarpani - 1) * D.karanlik;
    D.halkalar.push({ x: x, y: y, r: uzaklik, t: 0, omur: 0.5 + uzaklik / 500, koyu: koyu || 0.5 });
    YV.onlar.duy(D.onlar, x, y, uzaklik);
  }

  // ---------- Oyuncu ----------
  function oyuncuGuncelle(dt) {
    var o = D.oyuncu, a = A.oyuncu, hal = null, enCok = EK.nefes(D.ekip);
    if (D.kamyon.binili) { surus(dt); return; }
    if (girdi.guc > 0) hal = girdi.kos && !o.yoruldu ? 'kos' : girdi.guc < a.yavasEsik ? 'yavas' : 'yuru';
    if (hal === 'kos') {
      o.nefes -= dt;
      if (o.nefes <= 0) { o.nefes = 0; o.yoruldu = true; U.bildir(M.bildirim.nefes); }
    } else {
      o.nefes = Math.min(enCok, o.nefes + a.nefesDolma * dt);
      if (o.nefes > a.nefesEsik) o.yoruldu = false;
    }
    o.yuruyor = !!hal; o.hal = hal;
    if (!hal) { o.adimSure = 0.12; return; }
    var hiz = a[hal + 'Hiz'];
    o.x += girdi.x * hiz * dt; o.y += girdi.y * hiz * dt;
    H.carpis(o, a.yaricap, false);
    var fark = Math.atan2(girdi.y, girdi.x) - o.aci;
    o.aci += Math.atan2(Math.sin(fark), Math.cos(fark)) * Math.min(1, dt * 12);
    o.adim += dt * (4 + hiz / 14);
    o.adimSure -= dt;
    if (o.adimSure <= 0) {
      o.adimSure = A.ses.adimArasi[hal];
      S.adim(H.zeminTip(o.x, o.y), hal); YV.efekt.adim(D, hal);
      if (D.gizli) return; // sürünün içinde adımları duyulmaz
      sesCikar(o.x, o.y, A.ses[hal] * EK.adimSesi(D.ekip) * (1 + D.yoldaslar.length * A.ekip.kalabalikSes) * (A.ses.zemin[H.zeminTip(o.x, o.y)] || 1), hal === 'kos' ? 0.65 : 0.45);
    }
  }

  // ---------- Kamyon ----------
  function surus(dt) {
    var k = D.kamyon, o = D.oyuncu, s = KM.sur(D, girdi, dt, sesCikar);
    o.x = k.x; o.y = k.y; o.hal = null; o.yuruyor = false; o.nefes = Math.min(EK.nefes(D.ekip), o.nefes + A.oyuncu.nefesDolma * dt);
    if (girdi.kos && k.korna <= 0) { k.korna = A.kamyon.kornaArasi; S.cal('korna'); sesCikar(k.x, k.y, A.ses.korna, 0.6); }
    if (s === 'yakit') U.bildir(M.bildirim.yakitBitti);
    if (k.sarili > 1.5 && !k.uyarildi) U.bildir(M.bildirim.sarildi);
    k.uyarildi = k.sarili > 1.5; D.sarildi = s === 'sarildi';
  }
  function kamyonIs() {
    var k = D.kamyon, o = D.oyuncu, is = KM.is(D), p;
    S.cal(is === 'yukle' || is === 'bosalt' ? 'birak' : 'aracKapi');
    if (is === 'bosalt') U.bildir(yaz(M.bildirim.bosaldi, { ad: kamyonBosalt() }));
    else if (is === 'yukle') { KM.yukle(D); U.bildir(yaz(M.bildirim.yuklendi, { n: KM.kasaYer(D), k: A.kamyon.kasa })); }
    else if (is === 'in') {
      k.binili = false; k.hiz = 0; p = KM.inisYeri(D); o.x = p.x; o.y = p.y; H.carpis(o, A.oyuncu.yaricap, false);
      D.iz = [{ x: o.x, y: o.y }]; D.yoldaslar.forEach(function (y) { y.x = o.x; y.y = o.y; });
    } else if (!KM.yakitVar(D)) U.bildir(M.bildirim.yakitYok);
    else { k.binili = true; k.sarili = 0; YV.kontrol.sifirla(); }
    kaydet();
  }
  function kamyonBosalt() { var l = D.kamyon.yuk, ad = listeYaz(l); D.kamyon.yuk = []; depola(l); return ad; }
  function depola(l) { l.forEach(function (e) { EK.depoya(D.ekip, e.tip); }); if (EK.tecrube(D.ekip, l.length * A.gokce.esya)) { U.bildir(M.bildirim.seviye); S.cal('seviye'); } }

  // Elinin yetiştiği en yakın şey
  function yakinBul() {
    var o = D.oyuncu, en = A.uzanma, s = null;
    if (D.kamyon.binili) { D.yakin = D.kamyon; return; }
    function bak(n) { var d = Math.hypot(n.x - o.x, n.y - o.y); if (d < en) { en = d; s = n; } }
    D.esyalar.forEach(function (e) { if (!e.alindi) bak(e); });
    if (D.saat.yerde) bak(D.saat);
    if (D.canta.length) bak(H.depo);
    if (!D.kilitAcik) bak(H.kilit);
    if (!s && D.lojmanda) D.evdekiler.forEach(bak);
    if (D.karsi) bak(D.karsi);
    if (D.siren <= 0) bak(H.siren);
    if (!s && Math.hypot(D.kamyon.x - o.x, D.kamyon.y - o.y) < A.uzanma + 32) s = D.kamyon;
    D.yakin = s;
  }

  function listeYaz(liste) {
    var say = {}; liste.forEach(function (e) { say[e.tip] = (say[e.tip] || 0) + 1; });
    return Object.keys(say).map(function (t) { return say[t] + ' ' + M.esya[t].toLocaleLowerCase('tr'); }).join(', ');
  }
  function depoyaKoy() { var l = D.canta; D.canta = []; depola(l); }

  function kullan() {
    if (D.mod !== 'oyun') return;
    yakinBul();
    var y = D.yakin, o = D.oyuncu;
    if (!y) return;
    if (y === H.depo) { U.bildir(yaz(M.bildirim.depoyaKondu, { ad: listeYaz(D.canta) })); S.cal('birak'); depoyaKoy(); kaydet(); }
    else if (y === D.kamyon) kamyonIs();
    else if (y.siren) { D.siren = A.siren.calma; D.sirenVurus = 0; U.bildir(M.bildirim.siren); }
    else if (y.disarida) karsilas(y);
    else if (y.kisi) {
      EK.konus(D.ekip, y.kisi); var sozler = M.gecici.konusma[y.kisi];
      U.bildir(yaz(M.bildirim.konus, { ad: M.kisi[y.kisi].ad, soz: sozler[Math.floor(Math.random() * sozler.length)] }), true);
    }
    else if (y === H.kilit) {
      var acan = D.yoldaslar.filter(function (k) { return k.kisi === 'yagiz'; })[0];
      if (!acan) { U.bildir(M.bildirim.kilitli); S.cal('kilitli'); }
      else { D.kilitAcik = true; H.kilitAc(true); S.cal('kapi'); sesCikar(H.kilit.x, H.kilit.y, A.ses.kapi); U.bildir(yaz(M.bildirim.kapiAcildi, { ad: M.kisi.yagiz.ad })); }
    }
    else if (y === D.saat) { D.saat = saatKur(); S.cal('al'); U.bildir(M.bildirim.saatAlindi); }
    else if (cantaYer() + A.esya[y.tip].yer > kapasite()) U.bildir(yaz(M.bildirim.cantaDolu, { ad: M.esya[y.tip] }));
    else { y.alindi = true; D.canta.push(y); S.cal('al'); sesCikar(o.x, o.y, A.ses.esyaAl); U.bildir(yaz(M.bildirim.alindi, { ad: M.esya[y.tip] })); }
    yakinBul();
  }

  // Geri çevrilen biriyle dışarıda karşılaşma
  function karsilas(y) {
    var E = D.ekip, g = E.gelen[y.kisi]; durdur('karsi');
    U.panel.karsi(D, y.kisi, g.sonra, function (k) {
      if (k === 'al') { KP.iceriAl(E, y.kisi, 'kalir', D.gun); E.kisiler[y.kisi].yarali = 0; EK.moral(E, A.kapi.moral.al); U.bildir(yaz(M.ekip.kapi.al, { ad: M.kisi[y.kisi].ad })); }
      else g.durum = 'bitti';
      if (g.sonra === 'iyi') D.esyalar.push(esyaYap('ilac', y.x + 14, y.y + 12, 'market'));
      D.karsi = null;
      if (k === 'al') { // kendi yolundan lojmana gider
        D.evdekiler.push({ kisi: y.kisi, x: H.isYerleri.dinlen[0] * K, y: H.isYerleri.dinlen[1] * K, aci: Math.PI / 2, adim: 0, yuruyor: false });
      }
      oynat(); kaydet();
    });
  }

  // ---------- Çalar saat ----------
  function saatDugmesi() {
    if (D.mod !== 'oyun' || D.saat.yerde || D.kamyon.binili) return;
    if (D.lojmanda) { U.bildir(M.bildirim.saatLojmanda); return; }
    U.sureSec(!U.sureSecAcik(), function (n) {
      U.sureSec(false);
      if (D.mod !== 'oyun') return;
      D.saat = { yerde: true, x: D.oyuncu.x, y: D.oyuncu.y, kalan: n, caliyor: false, bitti: false, vurus: 0 };
      U.bildir(yaz(M.bildirim.saatKuruldu, { n: n }));
    });
  }
  function saatGuncelle(dt) {
    if (D.siren > 0) { // fabrika sireni
      D.siren -= dt; D.sirenVurus -= dt;
      if (D.sirenVurus <= 0) { D.sirenVurus = A.siren.vurus; S.cal('siren', H.siren.x, H.siren.y, 1, 3600); sesCikar(H.siren.x, H.siren.y, A.ses.siren, 0.6); }
    }
    var s = D.saat;
    if (!s.yerde || s.bitti) return;
    s.kalan -= dt;
    if (!s.caliyor) { if (s.kalan <= 0) { s.caliyor = true; s.kalan = A.saat.calma; U.bildir(M.bildirim.saatCaliyor); } return; }
    s.vurus -= dt;
    if (s.vurus <= 0) { s.vurus = A.saat.vurus; S.cal('zil', s.x, s.y, 0.8, 1300); sesCikar(s.x, s.y, A.ses.saat, 0.55); }
    if (s.kalan <= 0) { s.caliyor = false; s.bitti = true; U.bildir(M.bildirim.saatSustu); }
  }

  // ---------- Zaman ve görev yazısı ----------
  function zamanGuncelle(dt) {
    var g = A.gun;
    D.sure += dt;
    D.saatKac = Math.min(g.enGecSaat, g.baslangicSaat + D.sure / g.sure * (g.bitisSaat - g.baslangicSaat));
    var k = Math.max(0, Math.min(1, (D.saatKac - g.kararmaBasla) / (g.kararmaBitir - g.kararmaBasla)));
    D.karanlik = k * k * (3 - 2 * k);
    if (k > 0 && !D.uyarildi) { D.uyarildi = true; if (!D.lojmanda) U.bildir(M.gorev.aksam); }
  }
  function gorevBul() {
    var g = M.gorev, o = D.oyuncu;
    if (D.kamyon.binili) return D.karanlik > 0 && !D.lojmanda ? g.aksam : g.surus;
    if (D.gizli) return g.gizli;
    if (D.lojmanda && D.canta.length) return g.depo;
    if (D.karanlik > 0 && !D.lojmanda) return g.aksam;
    if (D.canta.length && (!D.marketteMi || cantaYer() >= kapasite())) return g.don;
    if (D.marketteMi) return g.topla;
    if (D.bolge && D.bolge !== 'market' && D.bolge !== 'lojman') return yaz(g.bolge, { ad: M.bolge[D.bolge] });
    if (D.ekip.hedef !== 'market') return yaz(g.hedef, { ad: M.bolge[D.ekip.hedef] });
    return o.y < H.sokakY ? g.sokak : g.marketeGit;
  }

  function bolgeBul() {
    var o = D.oyuncu, E = D.ekip, b = null;
    for (var ad in H.bolgeler) if (H.icinde(H.bolgeler[ad], o.x, o.y)) { b = ad; break; }
    if (b && b !== D.bolge && E.bilinen.indexOf(b) < 0) {
      E.bilinen.push(b); S.cal('yer'); U.bildir(yaz(EK.tecrube(E, A.gokce.bolge) ? M.bildirim.bolge + '. ' + M.bildirim.seviye : M.bildirim.bolge, { ad: M.bolge[b] }));
    }
    D.bolge = b;
  }

  function guncelle(dt) {
    D.zaman += dt;
    zamanGuncelle(dt); oyuncuGuncelle(dt);
    if ((kayitSure += dt) > 8) kaydet();
    D.lojmanda = H.icinde(H.lojman, D.oyuncu.x, D.oyuncu.y);
    D.marketteMi = H.icinde(H.market, D.oyuncu.x, D.oyuncu.y);
    D.evIci = D.marketteMi || H.yapilar.some(function (m) { return H.icinde(m, D.oyuncu.x, D.oyuncu.y); });
    bolgeBul(); saatGuncelle(dt); SU.guncelle(D, dt); if (!D.kamyon.binili) yoldasGuncelle(dt);
    D.halkalar = D.halkalar.filter(function (h) { h.t += dt; return h.t < h.omur; });
    var yakalandi = YV.onlar.guncelle(D.onlar, D.oyuncu, D.lojmanda || D.gizli || D.kamyon.binili, dt) || D.sarildi;
    D.sarildi = false;
    if (D.karsi) { var k = D.karsi; k.aci = Math.hypot(D.oyuncu.x - k.x, D.oyuncu.y - k.y) < 120 ? Math.atan2(D.oyuncu.y - k.y, D.oyuncu.x - k.x) : Math.PI / 2; }
    D.onlar.forEach(function (n) {
      if (!n.kim || D.ekip.gelen[n.kim].goruldu || Math.hypot(n.x - D.oyuncu.x, n.y - D.oyuncu.y) > 150) return;
      D.ekip.gelen[n.kim].goruldu = true; U.bildir(M.gecici.disarida.onlarda, true);
    });
    yakinBul(); D.gorev = gorevBul();
    if (yakalandi) {
      if (navigator.vibrate) navigator.vibrate(120);
      durdur('yakalandi'); S.cal('yakalandi');
      U.panel.yakalandi(sabahaDon);
    } else if (D.lojmanda && D.saatKac >= A.gun.aksamSaat) aksamBaslat();
  }

  function cantaAc() {
    if (D.mod !== 'oyun') return;
    durdur('canta');
    function goster() {
      U.panel.canta(D, function (i) {
        var e = D.canta.splice(i, 1)[0], a = D.canta.length * 1.3;
        e.alindi = false; e.x = D.oyuncu.x + Math.cos(a) * 7; e.y = D.oyuncu.y + Math.sin(a) * 7; goster();
      }, oynat);
    }
    goster();
  }
  function haritaAc() {
    if (D.mod !== 'oyun') return;
    durdur('harita'); U.panel.harita(D, telSayi(), function (b) { D.ekip.hedef = b; kaydet(); }, oynat);
  }
  function araVer() { if (D.mod === 'oyun') { durdur('ara'); U.panel.ara(oynat, D.lojmanda ? aksamBaslat : null); kaydet(); } }

  YV.kontrol.bas('kullanDugme', kullan);
  YV.kontrol.bas('saatDugme', saatDugmesi);
  document.getElementById('cantaDugme').onclick = cantaAc;
  document.getElementById('araDugme').onclick = araVer;
  document.getElementById('haritaDugme').onclick = haritaAc;
  document.addEventListener('visibilitychange', function () { if (document.hidden) araVer(); });
  addEventListener('pagehide', function () { if (D.mod === 'oyun' || D.mod === 'ara' || D.mod === 'canta') kaydet(); });
  addEventListener('blur', YV.kontrol.sifirla);
  // Kullanıcının konsolu yok: hata olursa ekranda görünsün.
  addEventListener('error', function (e) { U.hata(e.message + ' (' + String(e.filename).split('/').pop().split('?')[0] + ':' + e.lineno + ')'); });

  // Android uygulamasında telefonun geri tuşu: önce oyunu durdurur ya da açık pencereyi kapatır. false: uygulama kapanabilir.
  function geri() {
    if (D.mod === 'oyun') { araVer(); return true; }
    if (D.mod === 'ara' || D.mod === 'canta' || D.mod === 'harita') { oynat(); return true; }
    return false;
  }

  YV.oyun = { geri: geri, kullan: kullan, cantaYer: cantaYer, kapasite: kapasite, guncelle: guncelle };

  var once = 0;
  function dongu(t) {
    requestAnimationFrame(dongu);
    var dt = Math.min(0.05, (t - once) / 1000); once = t;
    if (D.mod === 'oyun') { guncelle(dt); U.guncelle(D); }
    YV.cizim.ciz(D, dt); S.kare(D, dt);
  }
  hazirla();
  var kayit = KY.oku();
  U.panel.baslik(yeniOyun, kayit && function () { kayittanAc(kayit); });
  requestAnimationFrame(dongu);
})();
