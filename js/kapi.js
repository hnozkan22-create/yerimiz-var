// KAPI: gece gelenler, karar ve sonradan olanlar. Oyun hangi kararın doğru olduğunu söylemez.
// E.gelen[kişi] = { durum, gun, ... }  durum: iceride, reddedildi, haritada, onlarda, bitti
(function () {
  var A = YV.ayar.kapi, M = YV.metin, EK = YV.ekip, yaz = YV.yaz;
  var GELENLER = Object.keys(A.gelenler);

  function sec(oranlar) { // { a: 0.5, b: 0.5 } içinden biri
    var z = Math.random(), son = null;
    for (var k in oranlar) { son = k; if ((z -= oranlar[k]) < 0) return k; }
    return son;
  }

  // Bu gece kapı çalınacak mı? Çalınırsa E.kapi dolar. Nöbetçi yoksa duyulmayabilir.
  function calindiMi(E, gun) {
    E.kapi = null;
    var kalan = GELENLER.filter(function (k) { return !E.gelen[k]; });
    if (!kalan.length || E.tel >= YV.ayar.tel.kapiKapali || gun < A.ilkGece) return false;
    if (gun > A.ilkGece && (gun - E.sonKapi < 2 || Math.random() > A.olasilik)) return false;
    E.sonKapi = gun;
    if (gun > A.ilkGece && !EK.yapan(E, 'nobet') && Math.random() < A.duyulmama) { E.notlar.push(M.ekip.gece.duyulmadi); return false; }
    var kim = kalan[Math.floor(Math.random() * kalan.length)], niyet = sec(A.niyet);
    // Kaan kapıdaysa bir şey fark eder; her zaman haklı çıkmaz.
    var suphe = Math.random() < A.kaanDogru ? niyet === 'gider' : niyet !== 'gider';
    E.kapi = { kim: kim, niyet: niyet, suphe: suphe };
    return true;
  }

  function iceriAl(E, kim, niyet, gun) {
    E.gelen[kim] = { durum: 'iceride', gun: gun, niyet: niyet, kalis: 3 + Math.floor(Math.random() * 3) };
    E.liste.push(kim);
    E.kisiler[kim] = { is: 'dinlen', yarali: A.gelenler[kim].yarali || 0, konustu: false };
  }

  // karar: al, yemek (yemek verip gönder), gonder
  function karar(E, k, gun) {
    var g = E.kapi, kim = g.kim, T = M.ekip.kapi, n = [];
    EK.moral(E, A.moral[k]);
    if (k === 'al') {
      iceriAl(E, kim, g.niyet, gun); n.push(yaz(T.al, { ad: M.kisi[kim].ad }));
      if (g.niyet === 'getirir') { var h = A.hediye[GELENLER.indexOf(kim) % A.hediye.length]; E.kaynak[h.ne] += h.kac; n.push(yaz(T.getirdi, { ad: M.kisi[kim].ad, n: h.kac, ne: M.kaynak[h.ne].toLocaleLowerCase('tr') })); }
    } else {
      E.gelen[kim] = { durum: 'reddedildi', gun: gun, sonra: sec(k === 'yemek' ? A.sonraYemekli : A.sonra) };
      if (k === 'yemek') E.kaynak.yemek -= A.verilenYemek;
      n.push(yaz(T[k], { ad: M.kisi[kim].ad, n: A.verilenYemek }));
    }
    E.notlar = n.concat(E.notlar); E.kapi = null;
  }

  // Her sabah: biri gitmiş olabilir, geri çevrilen biri dışarıda görünebilir.
  function sabah(E, gun) {
    GELENLER.forEach(function (k) {
      var g = E.gelen[k]; if (!g) return;
      if (g.durum === 'iceride' && g.niyet === 'gider' && gun - g.gun >= g.kalis && !E.kisiler[k].yarali) {
        var y = Math.min(E.kaynak.yemek, A.goturulenYemek);
        E.kaynak.yemek -= y; E.liste.splice(E.liste.indexOf(k), 1); delete E.kisiler[k]; g.durum = 'bitti';
        E.notlar.unshift(yaz(y ? M.ekip.kapi.gittiYemek : M.ekip.kapi.gitti, { ad: M.kisi[k].ad, n: y }));
      }
      if (g.durum === 'haritada') { g.durum = 'reddedildi'; }
    });
    var bekleyen = GELENLER.filter(function (k) { var g = E.gelen[k]; return g && g.durum === 'reddedildi' && gun - g.gun >= A.gorunmeGun; });
    bekleyen.filter(function (k) { return E.gelen[k].sonra === 'onlarda'; }).forEach(function (k) { E.gelen[k].durum = 'onlarda'; });
    bekleyen = bekleyen.filter(function (k) { return E.gelen[k].durum === 'reddedildi'; });
    if (bekleyen.length && Math.random() < A.gorunme) {
      var kim = bekleyen[Math.floor(Math.random() * bekleyen.length)];
      E.gelen[kim].durum = 'haritada'; E.gelen[kim].yer = Math.floor(Math.random() * YV.harita.karsilasma.length);
    }
  }

  function durumda(E, d) { return GELENLER.filter(function (k) { return E.gelen[k] && E.gelen[k].durum === d; }); }

  YV.kapi = { GELENLER: GELENLER, calindiMi: calindiMi, karar: karar, sabah: sabah, iceriAl: iceriAl, durumda: durumda };
})();
