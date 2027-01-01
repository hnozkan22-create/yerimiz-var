// EKİP: kişiler, işler, kaynaklar, moral ve akşam hesabı.
(function () {
  var A = YV.ayar, M = YV.metin, yaz = YV.yaz, B = A.ekip;
  var KISILER = ['yagiz', 'bengu', 'alaz', 'duru', 'ezgi', 'kaan', 'ayca'];
  var ISLER = ['ikmal', 'mutfak', 'su', 'bahce', 'hayvan', 'jenerator', 'nobet', 'revir', 'harita', 'dinlen'];

  function kur() {
    var k = {};
    KISILER.forEach(function (ad) { k[ad] = { is: B.ilkIs[ad], yarali: 0, konustu: false }; });
    return { liste: KISILER.slice(), gelen: {}, kapi: null, sonKapi: 0, kisiler: k, kaynak: Object.assign({}, B.baslangic), moral: B.moralBaslangic, jenerator: true, isik: true, isaret: false, notlar: [], aksam: [],
      gokce: gokceKur(), bilinen: ilkBilinen(), hedef: 'market', tel: 0 };
  }
  function ilkBilinen() { return ['lojman', 'market', 'mahalle', 'ciftlik']; }
  function gokceKur() { return { puan: 0, seviye: 1, hak: 0, nefes: 0, sessiz: 0, canta: 0 }; }

  // ---------- Seviyeler ----------
  // Gökçe: eşya getirdikçe, yeni yer gördükçe, gün geçtikçe tecrübe kazanır. Her seviyede bir seçim yapar.
  function esik(sev) { return YV.ayar.gokce.ilkEsik * sev * (sev + 1) / 2; }
  function tecrube(E, n) {
    var g = E.gokce, atladi = false; g.puan += n;
    while (g.puan >= esik(g.seviye)) { g.seviye++; g.hak++; atladi = true; }
    return atladi;
  }
  function gokceSec(E, ne) { if (E.gokce.hak > 0) { E.gokce.hak--; E.gokce[ne]++; } }
  function nefes(E) { return A.oyuncu.nefes + E.gokce.nefes * A.gokce.nefes; }
  function adimSesi(E) { return Math.max(0.5, 1 - E.gokce.sessiz * A.gokce.sessiz); }
  // Ekip: aynı işi yaptıkça yıldız kazanır (0-3).
  function yildiz(E, kisi, is) { var g = (E.kisiler[kisi].tecrube || {})[is] || 0; return A.ustalik.filter(function (n) { return g >= n; }).length; }
  function ustalas(E) {
    E.liste.forEach(function (k) {
      var d = E.kisiler[k], t = d.tecrube = d.tecrube || {}, once;
      if (d.yarali || d.is === 'dinlen') return;
      once = yildiz(E, k, d.is); t[d.is] = (t[d.is] || 0) + 1;
      if (yildiz(E, k, d.is) > once) E.aksam.push(yaz(M.seviye.usta, { ad: M.kisi[k].ad, is: M.is[d.is].ad.toLocaleLowerCase('tr'), yildiz: '★'.repeat(once + 1) }));
    });
  }
  function bilir(E, kisi, is) { return ustaMi(is, kisi) || yildiz(E, kisi, is) >= 2; } // iki yıldız, ustası kadar iyi

  function yapanlar(E, is) { return E.liste.filter(function (k) { return E.kisiler[k].is === is && !E.kisiler[k].yarali; }); }
  function yapan(E, is) { return yapanlar(E, is)[0] || null; }
  function ustaMi(is, kisi) { return !!B.usta[is] && B.usta[is].indexOf(kisi) >= 0; }

  // İşlerin kişi sınırı var; yer yoksa önceki dinlenmeye geçer. Dinlenen sayısı serbesttir.
  function ata(E, kisi, is) {
    if (E.kisiler[kisi].yarali || !olur(kisi, is)) return;
    var digerleri = yapanlar(E, is).filter(function (k) { return k !== kisi; }), sinir = is === 'dinlen' ? 99 : is === 'ikmal' ? B.ikmalKisi : B.isKisi[is] || 1;
    while (digerleri.length >= sinir) E.kisiler[digerleri.shift()].is = 'dinlen';
    E.kisiler[kisi].is = is;
  }
  function olur(kisi, is) { return is !== 'harita' || ustaMi('harita', kisi); }

  function moral(E, n) { E.moral = Math.max(0, Math.min(100, E.moral + n)); }
  function kapasite(E) {
    return yapanlar(E, 'ikmal').reduce(function (t, k) { return t + (B.cantaOzel[k] || B.cantaKisi) + yildiz(E, k, 'ikmal'); }, A.canta.kapasite + E.gokce.canta * A.gokce.canta);
  }
  function depoya(E, tip) { var v = A.esya[tip].verir; Object.keys(v).forEach(function (k) { E.kaynak[k] += v[k]; }); }
  function yarala(E, kisi) { E.kisiler[kisi].yarali = B.yaraGun; }
  function kisiSayisi(E) { return E.liste.length + 1; }

  // Morali düşük ekip daha az iş çıkarır.
  function verim(E, n) { return E.moral < B.dusukMoral ? Math.ceil(n * B.dusukVerim) : n; }

  // Akşam: gün içinde yapılan işlerin sonucu.
  function aksamIsleri(E) {
    var n = [], k, v, T = M.ekip.sonuc;
    function ad(x) { return M.kisi[x].ad; }
    yapanlar(E, 'su').forEach(function (k) { var v = verim(E, (B.ozel.su[k] || B.su) + yildiz(E, k, 'su')); E.kaynak.su += v; n.push(yaz(T.su, { ad: ad(k), n: v })); });
    yapanlar(E, 'bahce').forEach(function (k) { var v = verim(E, (B.ozel.bahce[k] || B.bahce) + yildiz(E, k, 'bahce')); E.kaynak.yemek += v; n.push(yaz(T.bahce, { ad: ad(k), n: v })); });
    if ((k = yapan(E, 'hayvan'))) { v = verim(E, (ustaMi('hayvan', k) ? B.hayvanUsta : B.hayvan) + yildiz(E, k, 'hayvan')); E.kaynak.yemek += v; n.push(yaz(T.hayvan, { ad: ad(k), n: v })); }
    k = yapan(E, 'jenerator');
    if (k && !E.jenerator) {
      if (bilir(E, k, 'jenerator')) { E.jenerator = true; n.push(yaz(T.jenTamir, { ad: ad(k) })); } else n.push(yaz(T.jenOlmadi, { ad: ad(k) }));
    } else if (k) n.push(yaz(T.jenBakim, { ad: ad(k) }));
    if ((k = yapan(E, 'harita'))) {
      if (E.kaynak.pil > 0) {
        E.kaynak.pil--; E.isaret = true;
        var yeni = Object.keys(M.bolge).filter(function (b) { return E.bilinen.indexOf(b) < 0; })[0];
        if (yeni) E.bilinen.push(yeni);
        n.push(yeni ? yaz(T.haritaBolge, { ad: ad(k), yer: M.bolge[yeni] }) : yaz(T.harita, { ad: ad(k) }));
      } else n.push(yaz(T.haritaPil, { ad: ad(k) }));
    }
    E.aksam = n; ustalas(E);
  }

  // Seçilen porsiyon için kaç yemek gider?
  function yemekGerek(E, porsiyon) {
    var k = yapan(E, 'mutfak'), c = !k ? 1 : (ustaMi('mutfak', k) ? B.mutfakUsta : B.mutfak) + yildiz(E, k, 'mutfak') * 0.1;
    return Math.ceil(kisiSayisi(E) * B.porsiyon[porsiyon].miktar / c);
  }

  // Yemek yenir, gece geçer, yeni güne çıkılır.
  function gece(E, porsiyon) {
    var n = [], T = M.ekip.gece, k, K = E.kaynak, once = E.moral;
    var p = B.porsiyon[porsiyon];
    K.yemek -= yemekGerek(E, porsiyon); moral(E, p.moral); n.push(T.porsiyon[porsiyon]);
    if (K.su >= kisiSayisi(E)) K.su -= kisiSayisi(E); else { K.su = 0; moral(E, B.moralSusuz); n.push(T.susuz); }

    E.isik = E.jenerator && K.yakit > 0;
    if (E.isik) { K.yakit--; moral(E, B.moralIsik); } else { moral(E, B.moralKaranlik); n.push(E.jenerator ? T.yakitYok : T.jenBozuk); }

    if (E.tel >= A.tel.rahatsiz) { moral(E, Math.max(A.tel.moralSinir, -Math.ceil(E.tel / 2))); n.push(yaz(T.tel, { n: E.tel })); }
    tecrube(E, A.gokce.gun);

    k = yapanlar(E, 'nobet');
    if (!k.length) { moral(E, B.moralNobetsiz); n.push(T.nobetYok); } else if (k.some(function (x) { return bilir(E, x, 'nobet'); })) { moral(E, B.moralNobetUsta); }

    // Revir: bir yaralıya bakılır. Bakılmayan kendi kendine, daha geç iyileşir.
    var bakan = yapan(E, 'revir'), bakildi = false;
    E.liste.forEach(function (h) {
      var d = E.kisiler[h]; if (!d.yarali) return;
      var azal = 1;
      if (bakan && !bakildi) { bakildi = true; if (bilir(E, bakan, 'revir') && K.ilac > 0) { K.ilac--; azal = 9; } else azal = 2; }
      d.yarali = Math.max(0, d.yarali - azal);
      if (d.yarali) moral(E, B.moralYarali); else { d.is = 'dinlen'; n.push(yaz(T.iyilesti, { ad: M.kisi[h].ad })); }
    });

    moral(E, Math.min(B.dinlenSinir, yapanlar(E, 'dinlen').reduce(function (t, d) { return t + (B.dinlenOzel[d] || B.moralDinlen); }, 0)));
    var fazla = kisiSayisi(E) - B.rahatSayi;
    if (fazla > 0) { moral(E, fazla * B.moralKalabalik); n.push(T.kalabalik); }
    if (E.jenerator && E.isik && !yapan(E, 'jenerator') && Math.random() < B.jeneratorBozulma) { E.jenerator = false; n.push(T.jenBozuldu); }
    E.liste.forEach(function (h) { E.kisiler[h].konustu = false; });
    var fark = E.moral - once;
    n.push(fark > 0 ? yaz(T.moralArtti, { n: fark }) : fark < 0 ? yaz(T.moralDustu, { n: -fark }) : T.moralAyni);
    E.notlar = n;
  }

  // Gökçe biriyle konuşunca moral yükselir (kişi başına günde bir kez).
  function konus(E, kisi) { var d = E.kisiler[kisi]; if (!d.konustu) { d.konustu = true; moral(E, B.moralKonus); return true; } return false; }

  YV.ekip = {
    tecrube: tecrube, gokceSec: gokceSec, gokceKur: gokceKur, ilkBilinen: ilkBilinen, esik: esik, nefes: nefes, adimSesi: adimSesi, yildiz: yildiz,
    KISILER: KISILER, ISLER: ISLER, kur: kur, ata: ata, olur: olur, yapan: yapan, yapanlar: yapanlar,  kapasite: kapasite, depoya: depoya,
    yarala: yarala, aksamIsleri: aksamIsleri, yemekGerek: yemekGerek, gece: gece, konus: konus, moral: moral, kisiSayisi: kisiSayisi
  };
})();
