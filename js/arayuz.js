// EKRAN YAZILARI VE PANELLER
(function () {
  var M = YV.metin, yaz = YV.yaz, el = function (id) { return document.getElementById(id); };
  var son = {}, bildirimZaman = 0;

  // Yazı değişmediyse sayfaya dokunma: telefon yorulmasın.
  function koy(id, metin) { if (son[id] !== metin) { son[id] = metin; el(id).textContent = metin; } }
  function sinif(id, ad, acik) { var k = id + '.' + ad; if (son[k] !== acik) { son[k] = acik; el(id).classList.toggle(ad, acik); } }
  function yap(etiket, sinifAdi, metin) { var e = document.createElement(etiket); if (sinifAdi) e.className = sinifAdi; if (metin != null) e.textContent = metin; return e; }

  function bildir(metin) {
    var b = el('bildirim'); b.textContent = metin; b.classList.add('acik');
    clearTimeout(bildirimZaman); bildirimZaman = setTimeout(function () { b.classList.remove('acik'); }, 2600);
  }

  function guncelle(D) {
    var ss = Math.floor(D.saatKac), dk = Math.floor((D.saatKac - ss) * 6) * 10;
    koy('gunYazi', yaz(M.zaman.gun, { n: D.gun })); koy('saatYazi', String(ss).padStart(2, '0') + ':' + String(dk).padStart(2, '0'));
    koy('cantaDugme', yaz(M.dugme.canta, { n: YV.oyun.cantaYer(), k: YV.ayar.canta.kapasite }));
    sinif('cantaDugme', 'dolu', YV.oyun.cantaYer() >= YV.ayar.canta.kapasite);
    koy('gorev', D.gorev);

    var y = D.yakin, m = M.dugme.kullan;
    if (y) m = y === D.saat ? M.dugme.saatAl : y === YV.harita.depo ? M.dugme.depo : M.dugme.al + ': ' + M.esya[y.tip];
    koy('kullanDugme', m); sinif('kullanDugme', 'hazir', !!y);

    var s = D.saat;
    koy('saatDugme', !s.yerde ? M.dugme.saat : s.caliyor ? M.dugme.saatCaliyor : s.bitti ? M.dugme.saatYerde : yaz(M.dugme.saatKurulu, { n: Math.ceil(s.kalan) }));
    sinif('saatDugme', 'pasif', s.yerde);

    var n = Math.round(D.oyuncu.nefes / YV.ayar.oyuncu.nefes * 50) * 2;
    if (son.nefes !== n) { son.nefes = n; el('kosDugme').style.setProperty('--nefes', n + '%'); }
    sinif('kosDugme', 'yorgun', D.oyuncu.yoruldu);
  }

  // ---------- Paneller ----------
  function panelAc(doldur) {
    var p = el('panel'); p.textContent = ''; p.scrollTop = 0; doldur(p); el('perde').hidden = false;
  }
  function panelKapat() { el('perde').hidden = true; }
  function dugme(p, metin, is, ek) { var b = yap('button', 'ana ' + (ek || ''), metin); b.type = 'button'; b.onclick = is; p.appendChild(b); return b; }
  function geciciMetin(p, metin) { var d = yap('p', 'hikaye', metin + ' '); d.appendChild(yap('small', 'gecici', M.gecici.etiket)); p.appendChild(d); }
  function simge(tip) {
    var t = yap('canvas'); t.width = t.height = 72; var c = t.getContext('2d'); c.translate(36, 38); c.scale(2.9, 2.9); YV.gorsel.esya(c, tip, 0, 0); return t;
  }
  function depoListe(p, D) {
    p.appendChild(yap('h2', '', M.panel.depo));
    var l = yap('div', 'depoListe');
    Object.keys(YV.ayar.esya).forEach(function (t) {
      var k = yap('div', D.depo[t] ? '' : 'yok'); k.appendChild(simge(t)); k.appendChild(yap('b', '', D.depo[t] || 0)); k.appendChild(yap('span', '', M.esya[t])); l.appendChild(k);
    });
    p.appendChild(l);
  }

  var panel = {
    baslik: function (is) {
      panelAc(function (p) {
        p.appendChild(yap('h1', '', M.oyunAdi)); geciciMetin(p, M.gecici.giris);
        var u = yap('ul'); M.baslik.kurallar.forEach(function (k) { u.appendChild(yap('li', '', k)); }); p.appendChild(u);
        dugme(p, M.baslik.basla, is);
      });
    },
    ara: function (is) { panelAc(function (p) { p.appendChild(yap('h1', '', M.panel.ara)); dugme(p, M.dugme.devam, is); }); },
    canta: function (D, birak, kapat) {
      panelAc(function (p) {
        p.appendChild(yap('h1', '', yaz(M.dugme.canta, { n: YV.oyun.cantaYer(), k: YV.ayar.canta.kapasite })));
        if (!D.canta.length) p.appendChild(yap('p', '', M.panel.bos));
        D.canta.forEach(function (e, i) {
          var s = yap('div', 'satir'), y = yap('div'); s.appendChild(simge(e.tip));
          y.appendChild(yap('b', '', M.esya[e.tip])); y.appendChild(yap('span', '', yaz(M.esyaYer, { n: YV.ayar.esya[e.tip].yer }))); s.appendChild(y);
          var b = yap('button', 'kucuk', M.dugme.birak); b.type = 'button'; b.onclick = function () { birak(i); }; s.appendChild(b); p.appendChild(s);
        });
        depoListe(p, D); dugme(p, M.dugme.devam, kapat, 'yapisik');
      });
    },
    yakalandi: function (is) {
      panelAc(function (p) { p.appendChild(yap('h1', '', M.panel.yakalandi)); geciciMetin(p, M.gecici.yakalandi); p.appendChild(yap('p', '', M.panel.yakalandiBilgi)); dugme(p, M.dugme.yeniden, is); });
    },
    aksam: function (D, is) {
      panelAc(function (p) {
        p.appendChild(yap('h1', '', yaz(M.panel.aksam, { n: D.gun }))); geciciMetin(p, M.gecici.aksam); p.appendChild(yap('p', '', M.panel.aksamBilgi));
        depoListe(p, D); dugme(p, M.dugme.yeniGun, is);
      });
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
  el('kosDugme').querySelector('span').textContent = M.dugme.kos;
  el('araDugme').setAttribute('aria-label', M.dugme.ara);

  YV.arayuz = {
    guncelle: guncelle, bildir: bildir, panel: panel, panelKapat: panelKapat, sureSec: sureSec,
    sureSecAcik: function () { return !el('sureSec').hidden; },
    goster: function (acik) { el('oyunArayuz').hidden = !acik; },
    hata: function (m) { var h = el('hata'); h.hidden = false; h.textContent = M.hata + m; }
  };
})();
