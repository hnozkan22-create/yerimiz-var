// EKİP: kişiler, işler, kaynaklar, moral ve akşam hesabı.
(function () {
  var A = YV.ayar, M = YV.metin, yaz = YV.yaz, B = A.ekip;
  var KISILER = ['yagiz', 'bengu', 'alaz', 'duru', 'ezgi', 'kaan', 'ayca'];
  var ISLER = ['ikmal', 'mutfak', 'su', 'bahce', 'hayvan', 'jenerator', 'nobet', 'revir', 'harita', 'dinlen'];

  function kur() {
    var k = {};
    KISILER.forEach(function (ad) { k[ad] = { is: B.ilkIs[ad], yarali: 0, konustu: false }; });
    return { kisiler: k, kaynak: Object.assign({}, B.baslangic), moral: B.moralBaslangic, jenerator: true, isik: true, isaret: false, notlar: [], aksam: [] };
  }

  function yapanlar(E, is) { return KISILER.filter(function (k) { return E.kisiler[k].is === is && !E.kisiler[k].yarali; }); }
  function yapan(E, is) { return yapanlar(E, is)[0] || null; }
  function usta(is) { return B.usta[is] || null; }

  // Bir işi aynı gün bir kişi yapar. İkmale iki kişi gelebilir, dinlenen sayısı serbesttir.
  function ata(E, kisi, is) {
    if (E.kisiler[kisi].yarali || !olur(kisi, is)) return;
    var digerleri = yapanlar(E, is).filter(function (k) { return k !== kisi; }), sinir = is === 'dinlen' ? 99 : is === 'ikmal' ? B.ikmalKisi : 1;
    while (digerleri.length >= sinir) E.kisiler[digerleri.shift()].is = 'dinlen';
    E.kisiler[kisi].is = is;
  }
  function olur(kisi, is) { return is !== 'harita' || kisi === usta('harita'); }

  function moral(E, n) { E.moral = Math.max(0, Math.min(100, E.moral + n)); }
  function kapasite(E) {
    return yapanlar(E, 'ikmal').reduce(function (t, k) { return t + (k === 'bengu' ? B.cantaBengu : B.cantaKisi); }, A.canta.kapasite);
  }
  function depoya(E, tip) { var v = A.esya[tip].verir; Object.keys(v).forEach(function (k) { E.kaynak[k] += v[k]; }); }
  function yarala(E, kisi) { E.kisiler[kisi].yarali = B.yaraGun; }
  function kisiSayisi() { return KISILER.length + 1; }

  // Morali düşük ekip daha az iş çıkarır.
  function verim(E, n) { return E.moral < B.dusukMoral ? Math.ceil(n * B.dusukVerim) : n; }

  // Akşam: gün içinde yapılan işlerin sonucu.
  function aksamIsleri(E) {
    var n = [], k, v, T = M.ekip.sonuc;
    function ad(x) { return M.kisi[x].ad; }
    if ((k = yapan(E, 'su'))) { v = verim(E, B.su); E.kaynak.su += v; n.push(yaz(T.su, { ad: ad(k), n: v })); }
    if ((k = yapan(E, 'bahce'))) { v = verim(E, B.bahce); E.kaynak.yemek += v; n.push(yaz(T.bahce, { ad: ad(k), n: v })); }
    if ((k = yapan(E, 'hayvan'))) { v = verim(E, k === usta('hayvan') ? B.hayvanUsta : B.hayvan); E.kaynak.yemek += v; n.push(yaz(T.hayvan, { ad: ad(k), n: v })); }
    k = yapan(E, 'jenerator');
    if (k && !E.jenerator) {
      if (k === usta('jenerator')) { E.jenerator = true; n.push(yaz(T.jenTamir, { ad: ad(k) })); } else n.push(yaz(T.jenOlmadi, { ad: ad(k) }));
    } else if (k) n.push(yaz(T.jenBakim, { ad: ad(k) }));
    if ((k = yapan(E, 'harita'))) {
      if (E.kaynak.pil > 0) { E.kaynak.pil--; E.isaret = true; n.push(yaz(T.harita, { ad: ad(k) })); } else n.push(yaz(T.haritaPil, { ad: ad(k) }));
    }
    E.aksam = n;
  }

  // Seçilen porsiyon için kaç yemek gider?
  function yemekGerek(E, porsiyon) {
    var k = yapan(E, 'mutfak'), c = !k ? 1 : k === usta('mutfak') ? B.mutfakUsta : B.mutfak;
    return Math.ceil(kisiSayisi() * B.porsiyon[porsiyon].miktar / c);
  }

  // Yemek yenir, gece geçer, yeni güne çıkılır.
  function gece(E, porsiyon) {
    var n = [], T = M.ekip.gece, k, K = E.kaynak, once = E.moral;
    var p = B.porsiyon[porsiyon];
    K.yemek -= yemekGerek(E, porsiyon); moral(E, p.moral); n.push(T.porsiyon[porsiyon]);
    if (K.su >= kisiSayisi()) K.su -= kisiSayisi(); else { K.su = 0; moral(E, B.moralSusuz); n.push(T.susuz); }

    E.isik = E.jenerator && K.yakit > 0;
    if (E.isik) { K.yakit--; moral(E, B.moralIsik); } else { moral(E, B.moralKaranlik); n.push(E.jenerator ? T.yakitYok : T.jenBozuk); }

    k = yapan(E, 'nobet');
    if (!k) { moral(E, B.moralNobetsiz); n.push(T.nobetYok); } else if (k === usta('nobet')) { moral(E, B.moralNobetUsta); }

    // Revir: bir yaralıya bakılır. Bakılmayan kendi kendine, daha geç iyileşir.
    var bakan = yapan(E, 'revir'), bakildi = false;
    KISILER.forEach(function (h) {
      var d = E.kisiler[h]; if (!d.yarali) return;
      var azal = 1;
      if (bakan && !bakildi) { bakildi = true; if (bakan === usta('revir') && K.ilac > 0) { K.ilac--; azal = 9; } else azal = 2; }
      d.yarali = Math.max(0, d.yarali - azal);
      if (d.yarali) moral(E, B.moralYarali); else { d.is = 'dinlen'; n.push(yaz(T.iyilesti, { ad: M.kisi[h].ad })); }
    });

    moral(E, yapanlar(E, 'dinlen').length * B.moralDinlen);
    if (E.jenerator && E.isik && !yapan(E, 'jenerator') && Math.random() < B.jeneratorBozulma) { E.jenerator = false; n.push(T.jenBozuldu); }
    KISILER.forEach(function (h) { E.kisiler[h].konustu = false; });
    var fark = E.moral - once;
    n.push(fark > 0 ? yaz(T.moralArtti, { n: fark }) : fark < 0 ? yaz(T.moralDustu, { n: -fark }) : T.moralAyni);
    E.notlar = n;
  }

  // Gökçe biriyle konuşunca moral yükselir (kişi başına günde bir kez).
  function konus(E, kisi) { var d = E.kisiler[kisi]; if (!d.konustu) { d.konustu = true; moral(E, B.moralKonus); return true; } return false; }

  YV.ekip = {
    KISILER: KISILER, ISLER: ISLER, kur: kur, ata: ata, olur: olur, yapan: yapan, yapanlar: yapanlar, usta: usta, kapasite: kapasite, depoya: depoya,
    yarala: yarala, aksamIsleri: aksamIsleri, yemekGerek: yemekGerek, gece: gece, konus: konus, moral: moral, kisiSayisi: kisiSayisi
  };
})();
