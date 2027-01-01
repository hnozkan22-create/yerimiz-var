// EKRAN YAZILARI VE PANELLER
(function () {
  var M = YV.metin, yaz = YV.yaz, EK = YV.ekip, el = function (id) { return document.getElementById(id); };
  var son = {}, bildirimZaman = 0;

  // Yazı değişmediyse sayfaya dokunma: telefon yorulmasın.
  function koy(id, metin) { if (son[id] !== metin) { son[id] = metin; el(id).textContent = metin; } }
  function sinif(id, ad, acik) { var k = id + '.' + ad; if (son[k] !== acik) { son[k] = acik; el(id).classList.toggle(ad, acik); } }
  function yap(etiket, sinifAdi, metin) { var e = document.createElement(etiket); if (sinifAdi) e.className = sinifAdi; if (metin != null) e.textContent = metin; return e; }

  function bildir(metin, gecici) {
    var b = el('bildirim'); b.textContent = metin + ' '; if (gecici) b.appendChild(yap('small', 'gecici', M.gecici.etiket)); b.classList.add('acik');
    clearTimeout(bildirimZaman); bildirimZaman = setTimeout(function () { b.classList.remove('acik'); }, 2600);
  }

  function guncelle(D) {
    var ss = Math.floor(D.saatKac), dk = Math.floor((D.saatKac - ss) * 6) * 10;
    koy('gunYazi', yaz(M.zaman.gun, { n: D.gun })); koy('saatYazi', String(ss).padStart(2, '0') + ':' + String(dk).padStart(2, '0'));
    koy('cantaDugme', yaz(M.dugme.canta, { n: YV.oyun.cantaYer(), k: YV.oyun.kapasite() }));
    sinif('cantaDugme', 'dolu', YV.oyun.cantaYer() >= YV.oyun.kapasite());
    koy('gorev', D.gorev);

    var y = D.yakin, m = M.dugme.kullan;
    if (y) m = y === D.saat ? M.dugme.saatAl : y === YV.harita.depo ? M.dugme.depo : y.kamyon ? M.dugme[YV.kamyon.is(D)] : y.siren ? M.dugme.siren : y === YV.harita.kilit ? (D.yoldaslar.some(function (k) { return k.kisi === 'yagiz'; }) ? M.dugme.kapiAc : M.dugme.kilitli) :
      y.kisi ? yaz(M.dugme.konus, { ad: M.kisi[y.kisi].ad }) : M.dugme.al + ': ' + M.esya[y.tip];
    koy('kullanDugme', m); sinif('kullanDugme', 'hazir', !!y);

    var s = D.saat;
    koy('saatDugme', !s.yerde ? M.dugme.saat : s.caliyor ? M.dugme.saatCaliyor : s.bitti ? M.dugme.saatYerde : yaz(M.dugme.saatKurulu, { n: Math.ceil(s.kalan) }));
    sinif('saatDugme', 'pasif', s.yerde);

    var n = Math.round(D.oyuncu.nefes / EK.nefes(D.ekip) * 50) * 2;
    if (son.nefes !== n) { son.nefes = n; el('kosDugme').style.setProperty('--nefes', n + '%'); }
    sinif('kosDugme', 'yorgun', D.oyuncu.yoruldu && !D.kamyon.binili);
    koy('kosYazi', D.kamyon.binili ? M.dugme.korna : M.dugme.kos);
    sinif('saatDugme', 'gizle', D.kamyon.binili);
  }

  // ---------- Paneller ----------
  // Pencereyi açan dokunuş, parmağın altına gelen düğmeye basmış sayılmasın:
  // düğmeler yalnız pencere açıldıktan sonra başlayan dokunuşla çalışır.
  var dokunuldu = false;
  el('panel').addEventListener('pointerdown', function () { dokunuldu = true; }, true);
  el('panel').addEventListener('click', function (e) { if (!dokunuldu && e.detail) { e.stopPropagation(); e.preventDefault(); } }, true);
  function panelAc(doldur, sinifAdi, kaydirma) {
    dokunuldu = false;
    var p = el('panel'); p.textContent = ''; p.className = sinifAdi || ''; doldur(p); el('perde').hidden = false; p.scrollTop = kaydirma || 0;
  }
  function panelKapat() { el('perde').hidden = true; }
  function dugme(p, metin, is, ek) { var b = yap('button', 'ana ' + (ek || ''), metin); b.type = 'button'; b.onclick = is; p.appendChild(b); return b; }
  function geciciMetin(p, metin) { var d = yap('p', 'hikaye', metin + ' '); d.appendChild(yap('small', 'gecici', M.gecici.etiket)); p.appendChild(d); }
  function simge(tip) {
    var t = yap('canvas'); t.width = t.height = 72; var c = t.getContext('2d'); c.translate(36, 38); c.scale(2.9, 2.9); YV.gorsel.esya(c, tip, 0, 0); return t;
  }
  var KAYNAK_SIMGE = { yemek: 'konserve', su: 'su', yakit: 'yakit', ilac: 'ilac', pil: 'pil' };
  function kaynaklar(p, E) {
    var l = yap('div', 'depoListe');
    Object.keys(M.kaynak).forEach(function (t) {
      var az = (t === 'su' && E.kaynak.su < EK.kisiSayisi(E)) || (t === 'yemek' && E.kaynak.yemek < EK.yemekGerek(E, 'tam')) || (t === 'yakit' && !E.kaynak.yakit);
      var k = yap('div', az ? 'az' : ''); k.appendChild(simge(KAYNAK_SIMGE[t])); k.appendChild(yap('b', '', E.kaynak[t])); k.appendChild(yap('span', '', M.kaynak[t])); l.appendChild(k);
    });
    p.appendChild(l);
    var m = yap('div', 'moral'), c = yap('div', 'cubuk'), d = yap('i'); d.style.width = E.moral + '%'; c.appendChild(d);
    m.appendChild(yap('b', '', M.moral.ad)); m.appendChild(c); m.appendChild(yap('span', '', M.moral.duzey[Math.min(4, Math.floor(E.moral / 20))]));
    m.appendChild(yap('span', 'sayi', yaz(M.moral.kisi, { n: EK.kisiSayisi(E) }))); p.appendChild(m);
  }
  function notlar(p, baslik, liste) {
    if (!liste.length) return;
    p.appendChild(yap('h2', '', baslik)); var u = yap('ul', 'not'); liste.forEach(function (n) { u.appendChild(yap('li', '', n)); }); p.appendChild(u);
  }
  function portre(kisi) {
    var t = yap('canvas', 'portre'); t.width = t.height = 112; YV.gorsel.portre(t.getContext('2d'), kisi, 112); return t;
  }
  function yildizlar(E, k, is) { var n = EK.yildiz(E, k, is); return n ? ' ' + '★'.repeat(n) : ''; }
  // Gökçe'nin seviyesi ve hakkı varsa seçimi
  function seviye(p, E, degisti) {
    var g = E.gokce, k = yap('div', 'seviye'), y = yap('div'), c = yap('div', 'cubuk'), d = yap('i'), alt = g.seviye > 1 ? EK.esik(g.seviye - 1) : 0, ust = EK.esik(g.seviye);
    d.style.width = Math.round((g.puan - alt) / (ust - alt) * 100) + '%'; c.appendChild(d);
    k.appendChild(portre('gokce')); y.appendChild(yap('b', '', yaz(M.seviye.gokce, { n: g.seviye }))); y.appendChild(c); y.appendChild(yap('span', '', yaz(M.seviye.kalan, { n: ust - g.puan }))); k.appendChild(y); p.appendChild(k);
    if (!g.hak) return;
    p.appendChild(yap('p', 'uyari', M.seviye.sec)); var l = yap('div', 'isler');
    ['nefes', 'sessiz', 'canta'].forEach(function (n) {
      var b = yap('button'); b.type = 'button'; b.appendChild(yap('b', '', M.seviye[n] + (g[n] ? ' ' + '★'.repeat(g[n]) : ''))); b.appendChild(yap('span', '', M.seviye[n + 'Bilgi']));
      b.onclick = function () { EK.gokceSec(E, n); degisti(); }; l.appendChild(b);
    });
    p.appendChild(l);
  }
  function sahne(p, kim, vakit) {
    var t = yap('canvas', 'sahne'); t.width = 720; t.height = 400; YV.gorsel.kapiSahne(t.getContext('2d'), 720, 400, kim, vakit); p.appendChild(t);
  }
  function isBilgi(is, kisi) { return M.is[is][kisi] || M.is[is].bilgi; }

  function sesDugmeleri(p) {
    var l = yap('div', 'sesler');
    [['ses', 'sesAcik', 'sesKapali'], ['muzik', 'muzikAcik', 'muzikKapali']].forEach(function (s) {
      var b = yap('button', 'kucuk'); b.type = 'button'; function koy() { b.textContent = M.dugme[YV.ses.acik(s[0]) ? s[1] : s[2]]; } koy();
      b.onclick = function () { YV.ses.degistir(s[0]); koy(); }; l.appendChild(b);
    });
    p.appendChild(l);
  }

  var panel = {
    baslik: function (yeni, kayittan) {
      function ac() {
        panelAc(function (p) {
          var u = yap('div', 'adi'); u.appendChild(yap('h1', '', M.oyunAdi)); p.appendChild(u);
          if (YV.gezinti) { u.appendChild(yap('b', '', M.baslik.gezinti)); u.appendChild(yap('p', '', M.baslik.gezintiBilgi)); } else geciciMetin(u, M.gecici.giris);
          var yan = yap('div', 'sesler');
          if (!kayittan) dugme(p, M.baslik.basla, yeni);
          else {
            dugme(p, M.dugme.kayittan, kayittan);
            var emin = false, b = dugme(yan, M.dugme.yeniOyun, function () { if (emin) yeni(); else { emin = true; b.textContent = M.dugme.yeniOyunEmin; } }, 'ikinci');
          }
          p.appendChild(yan); dugme(yan, M.baslik.nasil, nasil, 'ikinci'); sesDugmeleri(p);
        }, 'acilis');
      }
      function nasil() {
        panelAc(function (p) {
          p.appendChild(yap('h1', '', M.baslik.nasil));
          var u = yap('ul'); (YV.gezinti ? M.baslik.gezintiKurallar : M.baslik.kurallar).forEach(function (k) { u.appendChild(yap('li', '', k)); }); p.appendChild(u); dugme(p, M.baslik.geri, ac);
        });
      }
      ac();
    },
    // Defter: kaynaklar, dün gece olanlar ve iş dağıtımı
    sabah: function (D, degisti, basla) {
      var E = D.ekip, acik = null;
      function ciz(kaydirma) {
        panelAc(function (p) {
          p.appendChild(yap('h1', '', yaz(M.panel.sabah, { n: D.gun }))); geciciMetin(p, M.gecici.sabah);
          kaynaklar(p, E);
          if (!E.jenerator) p.appendChild(yap('p', 'uyari', M.panel.jenBozuk));
          notlar(p, M.panel.dunGece, E.notlar);
          if (E.tel >= 3) p.appendChild(yap('p', 'uyari', yaz(M.panel.tel, { n: E.tel })));
          seviye(p, E, function () { degisti(); ciz(el('panel').scrollTop); });
          p.appendChild(yap('h2', '', M.panel.isler)); p.appendChild(yap('p', 'ufak', M.seviye.bilgi));
          E.liste.slice().forEach(function (k) {
            var d = E.kisiler[k], s = yap('button', 'kisi' + (acik === k ? ' acik' : '')), y = yap('div'); s.type = 'button';
            s.appendChild(portre(k)); y.appendChild(yap('b', '', M.kisi[k].ad)); y.appendChild(yap('span', '', M.kisi[k].is)); s.appendChild(y);
            s.appendChild(yap('em', d.yarali ? 'yarali' : '', d.yarali ? yaz(M.ekip.yarali, { n: d.yarali }) : M.is[d.is].ad + yildizlar(E, k, d.is)));
            s.disabled = !!d.yarali; s.setAttribute('aria-expanded', acik === k);
            s.onclick = function () { acik = acik === k ? null : k; ciz(el('panel').scrollTop); };
            p.appendChild(s);
            if (acik !== k) return;
            var l = yap('div', 'isler');
            EK.ISLER.forEach(function (is) {
              if (!EK.olur(k, is)) return;
              var b = yap('button', d.is === is ? 'secili' : ''); b.type = 'button'; b.appendChild(yap('b', '', M.is[is].ad + yildizlar(E, k, is))); b.appendChild(yap('span', '', isBilgi(is, k)));
              var baska = is === 'dinlen' ? [] : EK.yapanlar(E, is).filter(function (x) { return x !== k; });
              if (baska.length) b.appendChild(yap('small', '', yaz(M.ekip.onunYerine, { ad: baska.map(function (x) { return M.kisi[x].ad; }).join(', ') })));
              b.onclick = function () { EK.ata(E, k, is); acik = null; degisti(); ciz(el('panel').scrollTop); };
              l.appendChild(b);
            });
            p.appendChild(l);
          });
          dugme(p, M.dugme.gunBasla, basla, 'yapisik');
        }, 'defter', kaydirma);
      }
      ciz(0);
    },
    ara: function (is, bitir) {
      panelAc(function (p) { p.appendChild(yap('h1', '', M.panel.ara)); dugme(p, M.dugme.devam, is); if (bitir) dugme(p, M.dugme.gunuBitir, bitir, 'ikinci'); sesDugmeleri(p); });
    },
    canta: function (D, birak, kapat) {
      panelAc(function (p) {
        p.appendChild(yap('h1', '', yaz(M.dugme.canta, { n: YV.oyun.cantaYer(), k: YV.oyun.kapasite() })));
        if (!D.canta.length) p.appendChild(yap('p', '', M.panel.bos));
        D.canta.forEach(function (e, i) {
          var s = yap('div', 'satir'), y = yap('div'); s.appendChild(simge(e.tip));
          y.appendChild(yap('b', '', M.esya[e.tip])); y.appendChild(yap('span', '', yaz(M.esyaYer, { n: YV.ayar.esya[e.tip].yer }))); s.appendChild(y);
          var b = yap('button', 'kucuk', M.dugme.birak); b.type = 'button'; b.onclick = function () { birak(i); }; s.appendChild(b); p.appendChild(s);
        });
        if (D.kamyon.yuk.length) p.appendChild(yap('p', '', yaz(M.panel.kasa, { n: YV.kamyon.kasaYer(D), k: YV.ayar.kamyon.kasa })));
        p.appendChild(yap('h2', '', M.panel.depo)); kaynaklar(p, D.ekip); dugme(p, M.dugme.devam, kapat, 'yapisik');
      });
    },
    yakalandi: function (is) {
      panelAc(function (p) { p.appendChild(yap('h1', '', M.panel.yakalandi)); geciciMetin(p, M.gecici.yakalandi); p.appendChild(yap('p', '', M.panel.yakalandiBilgi)); dugme(p, M.dugme.yeniden, is); });
    },
    aksam: function (D, sec) {
      var E = D.ekip;
      panelAc(function (p) {
        p.appendChild(yap('h1', '', yaz(M.panel.aksam, { n: D.gun }))); geciciMetin(p, M.gecici.aksam);
        notlar(p, M.panel.bugun, E.aksam); kaynaklar(p, E);
        p.appendChild(yap('h2', '', M.panel.sofra));
        p.appendChild(yap('p', '', yaz(M.panel.suGider, { n: Math.min(E.kaynak.su, EK.kisiSayisi(E)) })));
        var l = yap('div', 'isler');
        ['bol', 'tam', 'yarim', 'yok'].forEach(function (t) {
          var n = EK.yemekGerek(E, t), yeter = n <= E.kaynak.yemek;
          if (t === 'yok' && EK.yemekGerek(E, 'yarim') <= E.kaynak.yemek) return; // yemek varken kimse aç yatmaz
          var b = yap('button'); b.type = 'button'; b.disabled = !yeter;
          b.appendChild(yap('b', '', M.panel.porsiyon[t])); b.appendChild(yap('span', '', yaz(M.panel.porsiyonGider, { n: n })));
          b.onclick = function () { sec(t); }; l.appendChild(b);
        });
        p.appendChild(l);
      }, 'defter');
    },
    harita: function (D, tel, sec, kapat) {
      panelAc(function (p) {
        p.appendChild(yap('h1', '', M.panel.harita)); p.appendChild(yap('p', 'ufak', M.panel.haritaBilgi));
        if (tel >= 3) p.appendChild(yap('p', 'uyari', yaz(M.panel.tel, { n: tel })));
        var t = yap('canvas', 'buyukHarita'), H = YV.harita, o = 6; t.width = H.W * o; t.height = H.H * o; p.appendChild(t);
        function ciz() { YV.gorsel.harita(t.getContext('2d'), D, o); }
        ciz();
        t.onclick = function (e) {
          var r = t.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * H.W, y = (e.clientY - r.top) / r.height * H.H, en = 20, s = null;
          D.ekip.bilinen.forEach(function (b) { // en yakın bilinen yer
            var q = H.bolgeler[b], d = Math.hypot(Math.max(q.x - x, 0, x - q.x - q.w), Math.max(q.y - y, 0, y - q.y - q.h));
            if (b !== 'lojman' && d < en) { en = d; s = b; }
          });
          if (s) { sec(s); ciz(); }
        };
        dugme(p, M.dugme.kapat, kapat, 'yapisik');
      }, 'defter');
    },
    // Gece kapıda: konuş, sor, karar ver
    kapi: function (D, karar) {
      var E = D.ekip, g = E.kapi, S = M.gecici.kapi, soz = S[g.kim], hak = YV.ayar.kapi.soruHakki, soruldu = [];
      function ciz(kaydirma) {
        panelAc(function (p) {
          sahne(p, g.kim, 'gece');
          p.appendChild(yap('h1', '', yaz(M.panel.gece, { n: D.gun }))); geciciMetin(p, S.calindi);
          if (EK.yapanlar(E, 'nobet').indexOf('kaan') >= 0) p.appendChild(yap('p', 'yan', g.suphe ? S.kaanSupheli : S.kaanRahat));
          p.appendChild(yap('p', 'soz', soz.ilk));
          soruldu.forEach(function (q) { p.appendChild(yap('p', 'sor', S.sorular[q])); p.appendChild(yap('p', 'soz', soz[q])); });
          if (soruldu.length < hak) {
            p.appendChild(yap('p', 'yan', yaz(M.panel.soruHakki, { n: hak - soruldu.length })));
            var l = yap('div', 'sorular');
            Object.keys(S.sorular).forEach(function (q) {
              if (soruldu.indexOf(q) >= 0) return;
              var b = yap('button', '', S.sorular[q]); b.type = 'button'; b.onclick = function () { soruldu.push(q); ciz(el('panel').scrollTop); }; l.appendChild(b);
            });
            p.appendChild(l);
          }
          // Üç seçenek aynı görünür: oyun hangisinin doğru olduğunu söylemez.
          var q = yap('div', 'karar'); p.appendChild(q);
          dugme(q, M.dugme.yerVar, function () { karar('al'); });
          dugme(q, M.dugme.yerYok, function () { karar('gonder'); });
          var v = YV.ayar.kapi.verilenYemek, y = dugme(q, M.dugme.yemekVer, function () { karar('yemek'); });
          y.appendChild(yap('small', '', yaz(M.dugme.yemekVerBilgi, { n: v }))); y.disabled = E.kaynak.yemek < v;
        }, 'kapi', kaydirma);
      }
      ciz(0);
    },
    karsi: function (D, kim, hal, karar) {
      panelAc(function (p) {
        sahne(p, kim, 'gunduz'); p.appendChild(yap('h1', '', M.kisi[kim].ad)); geciciMetin(p, M.gecici.disarida[hal]);
        if (hal === 'ariyor') { var q = yap('div', 'karar'); p.appendChild(q); dugme(q, M.dugme.yerVar, function () { karar('al'); }); dugme(q, M.dugme.yerYok, function () { karar('gonder'); }); }
        else dugme(p, M.dugme.hoscakal, function () { karar('tamam'); });
      }, 'kapi');
    }
  };

  function sureSec(acik, is) {
    var s = el('sureSec'); s.hidden = !acik; s.textContent = '';
    if (acik) YV.ayar.saat.secenekler.forEach(function (n) {
      var b = yap('button', '', yaz(M.dugme.sure, { n: n })); b.type = 'button';
      b.addEventListener('pointerdown', function (e) { e.preventDefault(); is(n); }); s.appendChild(b);
    });
  }

  document.title = M.oyunAdi;
  el('surum').textContent = yaz(M.surum, { n: YV.surum });
  el('haritaDugme').textContent = M.dugme.harita;
  el('araDugme').setAttribute('aria-label', M.dugme.ara);

  YV.arayuz = {
    guncelle: guncelle, bildir: bildir, panel: panel, panelKapat: panelKapat, sureSec: sureSec,
    sureSecAcik: function () { return !el('sureSec').hidden; },
    goster: function (acik) { el('oyunArayuz').hidden = !acik; },
    hata: function (m) { var h = el('hata'); h.hidden = false; h.textContent = M.hata + m; }
  };
})();
