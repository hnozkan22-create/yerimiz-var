// SES VE MÜZİK: hepsi burada, kodla üretilir; hazır ses dosyası yoktur.
// Ses çalmazsa oyun yine çalışır. Seçim (açık/kapalı) telefonda ayrı saklanır.
(function () {
  var A = YV.ayar.sesDuzeyi, AD = 'yerimizvar.ses', b = null, ana, sesHat, muzikHat, gurultu, surekli = {}, sec = { ses: true, muzik: true };
  try { Object.assign(sec, JSON.parse(localStorage.getItem(AD) || '{}')); } catch (e) { /* seçim okunamadıysa ikisi de açık */ }

  function kur() {
    var S = window.AudioContext || window.webkitAudioContext; if (!S) return;
    b = new S();
    ana = b.createDynamicsCompressor(); ana.threshold.value = -16; ana.ratio.value = 5; ana.connect(b.destination);
    sesHat = b.createGain(); sesHat.connect(ana); muzikHat = b.createGain(); muzikHat.connect(ana); duzey();
    gurultu = b.createBuffer(1, b.sampleRate * 2, b.sampleRate); var v = gurultu.getChannelData(0), i;
    for (i = 0; i < v.length; i++) v[i] = Math.random() * 2 - 1;
    surekliKur();
  }
  function duzey() { if (!b) return; sesHat.gain.setTargetAtTime(sec.ses ? A.ses : 0, b.currentTime, 0.05); muzikHat.gain.setTargetAtTime(sec.muzik ? A.muzik : 0, b.currentTime, 0.2); }
  // Telefon, ilk dokunuştan önce ses çalmaya izin vermez.
  function uyandir() { try { if (!b) kur(); if (b && b.state !== 'running' && !document.hidden) b.resume(); } catch (e) { b = null; } }
  ['pointerdown', 'pointerup', 'click', 'keydown'].forEach(function (o) { addEventListener(o, uyandir, true); });
  document.addEventListener('visibilitychange', function () { if (b) { if (document.hidden) b.suspend(); else b.resume(); } });

  // ---------- Yapı taşları ----------
  function cikis(guc, yon) { // ses düzeyi ve sağ-sol
    var g = b.createGain(); g.gain.value = guc;
    if (b.createStereoPanner) { var p = b.createStereoPanner(); p.pan.value = Math.max(-0.8, Math.min(0.8, yon || 0)); g.connect(p); p.connect(sesHat); } else g.connect(sesHat);
    return g;
  }
  function zarf(p, t, tepe, cikma, inme) { p.setValueAtTime(0.0001, t); p.linearRampToValueAtTime(tepe, t + cikma); p.exponentialRampToValueAtTime(0.0001, t + cikma + inme); }
  function hisir(h, t, tur, sik, q, tepe, cikma, inme) { // süzülmüş gürültü
    var s = b.createBufferSource(), f = b.createBiquadFilter(), g = b.createGain(); s.buffer = gurultu; f.type = tur; f.frequency.value = sik; f.Q.value = q;
    zarf(g.gain, t, tepe, cikma, inme); s.connect(f); f.connect(g); g.connect(h); s.start(t, Math.random()); s.stop(t + cikma + inme + 0.02); return f;
  }
  function ton(h, t, tur, sik, son, tepe, cikma, inme) {
    var o = b.createOscillator(), g = b.createGain(); o.type = tur; o.frequency.setValueAtTime(sik, t); if (son !== sik) o.frequency.exponentialRampToValueAtTime(son, t + cikma + inme);
    zarf(g.gain, t, tepe, cikma, inme); o.connect(g); g.connect(h); o.start(t); o.stop(t + cikma + inme + 0.02); return o;
  }

  var SES = {
    dokun: function (h, t) { ton(h, t, 'triangle', 520, 380, 0.16, 0.003, 0.06); },
    al: function (h, t) { hisir(h, t, 'bandpass', 1500, 2, 0.4, 0.003, 0.05); ton(h, t + 0.05, 'triangle', 330, 420, 0.25, 0.004, 0.12); },
    birak: function (h, t) { [0, 0.13, 0.24].forEach(function (g, i) { ton(h, t + g, 'sine', 150 - i * 14, 70, 0.5, 0.003, 0.11); hisir(h, t + g, 'lowpass', 900, 1, 0.3, 0.002, 0.05); }); },
    kilitli: function (h, t) { [0, 0.09].forEach(function (g) { hisir(h, t + g, 'bandpass', 2600, 5, 0.7, 0.002, 0.04); ton(h, t + g, 'square', 190, 140, 0.08, 0.002, 0.05); }); },
    kapi: function (h, t) { var o = ton(h, t, 'sawtooth', 130, 92, 0.1, 0.1, 0.7); o.frequency.setValueAtTime(130, t); for (var i = 1; i < 9; i++) o.frequency.linearRampToValueAtTime(105 + (i % 2) * 42 - i * 3, t + i * 0.085); hisir(h, t, 'bandpass', 900, 6, 0.5, 0.05, 0.6); ton(h, t + 0.75, 'sine', 90, 50, 0.6, 0.003, 0.18); },
    aracKapi: function (h, t) { ton(h, t, 'sine', 110, 48, 0.8, 0.002, 0.16); hisir(h, t, 'lowpass', 1400, 1, 0.5, 0.002, 0.08); },
    zil: function (h, t) { for (var i = 0; i < 9; i++) { ton(h, t + i * 0.055, 'square', 2050 + (i % 2) * 420, 2050 + (i % 2) * 420, 0.1, 0.002, 0.05); ton(h, t + i * 0.055, 'sine', 4100, 4100, 0.08, 0.002, 0.045); } },
    tik: function (h, t) { hisir(h, t, 'bandpass', 3800, 9, 0.5, 0.001, 0.02); },
    siren: function (h, t) { [1, 1.006].forEach(function (k) { var o = ton(h, t, 'sawtooth', 330 * k, 330 * k, 0.16, 0.25, 1.35); o.frequency.setValueAtTime(330 * k, t); o.frequency.linearRampToValueAtTime(620 * k, t + 0.8); o.frequency.linearRampToValueAtTime(340 * k, t + 1.6); }); },
    korna: function (h, t) { [311, 392].forEach(function (f) { ton(h, t, 'sawtooth', f, f, 0.18, 0.02, 0.5); ton(h, t, 'square', f / 2, f / 2, 0.08, 0.02, 0.5); }); },
    vurus: function (h, t) { [0, 0.34, 0.66].forEach(function (g) { ton(h, t + g, 'sine', 170, 62, 0.95, 0.002, 0.15); hisir(h, t + g, 'lowpass', 700, 2, 0.8, 0.002, 0.07); }); },
    yakalandi: function (h, t) { ton(h, t, 'sine', 110, 41, 0.9, 0.02, 1.6); ton(h, t, 'triangle', 164, 61, 0.3, 0.02, 1.3); hisir(h, t, 'lowpass', 300, 1, 0.6, 0.05, 1.2); },
    koyun: function (h, t) { var f = 330 + Math.random() * 130, s = 0.45 + Math.random() * 0.3, g = b.createBiquadFilter(), o; g.type = 'bandpass'; g.frequency.value = 950; g.Q.value = 1.6; g.connect(h); o = ton(g, t, 'sawtooth', f, f * 0.86, 0.5, 0.05, s); o.frequency.setValueAtTime(f, t); for (var i = 1; i < s * 24; i++) o.frequency.linearRampToValueAtTime(f * (1 - i * 0.008) * (i % 2 ? 1.07 : 0.95), t + i / 24); },
    kanat: function (h, t) { for (var i = 0; i < 9; i++) hisir(h, t + i * 0.065 + Math.random() * 0.02, 'bandpass', 1100 - i * 40, 1.4, 0.5 * (1 - i / 10), 0.008, 0.04); },
    kus: function (h, t) { var f = 2400 + Math.random() * 1500, n = 2 + Math.floor(Math.random() * 4), a = 0.08 + Math.random() * 0.07; for (var i = 0; i < n; i++) ton(h, t + i * a, 'sine', f * (1 + (i % 2) * 0.16), f * (0.86 + (i % 2) * 0.2), 0.1, 0.012, a * 0.6); },
    circir: function (h, t) { for (var i = 0; i < 4; i++) ton(h, t + i * 0.045, 'sine', 4300, 4250, 0.05, 0.006, 0.026); },
    suruklenme: function (h, t) { hisir(h, t, 'bandpass', 480 + Math.random() * 300, 1.1, 0.5, 0.09, 0.24); },
    nefes: function (h, t) { hisir(h, t, 'bandpass', 1250, 1.3, 0.16, 0.16, 0.16); hisir(h, t + 0.42, 'bandpass', 800, 1.3, 0.2, 0.1, 0.3); },
    seviye: function (h, t) { [0, 2, 4, 7].forEach(function (i, n) { tel(h, t + n * 0.13, i + 3, 0.5); }); },
    yer: function (h, t) { tel(h, t, 4, 0.5); tel(h, t + 0.17, 7, 0.45); }
  };
  var KAT = { kapi: 2.4, siren: 3.2, korna: 1.8, zil: 1.7, circir: 1.8, nefes: 2, kus: 1.3, kilitli: 1.3 }; // sesler birbirine denk duyulsun
  // Oyuncudan uzaklaştıkça azalır. x verilmezse hep aynı duyulur.
  function cal(ad, x, y, guc, menzil) {
    if (!b || b.state !== 'running' || !sec.ses) return;
    var o = YV.durum.oyuncu, g = (guc || 0.6) * (KAT[ad] || 1), yon = 0;
    if (x != null) { var d = Math.hypot(x - o.x, y - o.y), u = 1 - d / (menzil || 700); if (u <= 0.02) return; g *= u * u; yon = (x - o.x) / 420; }
    SES[ad](cikis(g, yon), b.currentTime + 0.005);
  }
  // Adım: yere göre değişir
  var ZEMIN = { cimen: [900, 0.8, 0.22, 0.09], ekin: [2600, 0.7, 0.34, 0.13], bahce: [700, 0.8, 0.26, 0.1], toprak: [620, 0.9, 0.3, 0.08], asfalt: [1700, 1.1, 0.24, 0.045], kaldirim: [1900, 1.3, 0.24, 0.045], beton: [1900, 1.3, 0.25, 0.05], market: [2300, 1.6, 0.24, 0.05] };
  function adim(zemin, hal) {
    if (!b || b.state !== 'running' || !sec.ses) return;
    var z = ZEMIN[zemin] || ZEMIN.cimen, g = hal === 'kos' ? 1.5 : hal === 'yavas' ? 0.3 : 0.8, h = cikis(g * (0.85 + Math.random() * 0.3)), t = b.currentTime + 0.005;
    hisir(h, t, 'bandpass', z[0] * (0.88 + Math.random() * 0.24), z[1], z[2], 0.006, z[3]); ton(h, t, 'sine', 105, 58, hal === 'kos' ? 0.3 : 0.14, 0.003, 0.06);
    if (yagis > 0.5 && zemin !== 'market') hisir(h, t + 0.02, 'highpass', 2600, 0.7, 0.14, 0.01, 0.09);
  }

  // ---------- Sürekli sesler: rüzgâr, yağmur, motor, jeneratör ----------
  function surekliKur() {
    function gur(tur, sik, q) { var s = b.createBufferSource(), f = b.createBiquadFilter(), g = b.createGain(); s.buffer = gurultu; s.loop = true; f.type = tur; f.frequency.value = sik; f.Q.value = q; g.gain.value = 0; s.connect(f); f.connect(g); g.connect(sesHat); s.start(); return { f: f, g: g.gain }; }
    surekli.ruzgar = gur('lowpass', 340, 0.6); surekli.yagmur = gur('highpass', 1900, 0.4); surekli.hisirti = gur('bandpass', 2900, 0.6);
    function motor(f1, suz) { var g = b.createGain(), f = b.createBiquadFilter(), o = b.createOscillator(), p = b.createOscillator(); g.gain.value = 0; f.type = 'lowpass'; f.frequency.value = suz; o.type = 'sawtooth'; p.type = 'square'; o.frequency.value = f1; p.frequency.value = f1 / 2; o.connect(f); p.connect(f); f.connect(g); g.connect(sesHat); o.start(); p.start(); return { o: o.frequency, p: p.frequency, f: f.frequency, g: g.gain }; }
    surekli.motor = motor(46, 300); surekli.jen = motor(58, 210);
    var g = b.createGain(), f = b.createBiquadFilter(); g.gain.value = 0; f.type = 'lowpass'; f.frequency.value = 190; [55, 55.7, 82.1].forEach(function (s) { var o = b.createOscillator(); o.type = 'sawtooth'; o.frequency.value = s; o.connect(f); o.start(); }); f.connect(g); g.connect(sesHat); surekli.yakin = g.gain;
  }
  var yagis = 0, say = { kus: 2, circir: 1, koyun: 3, adim: 0, nefes: 0, tik: 0 };
  function kur_(p, v, s) { p.setTargetAtTime(v, b.currentTime, s || 0.25); }

  // Her karede: çevre sesleri ve müzik
  function kare(D, dt) {
    if (!b || b.state !== 'running') return;
    muzikKare(D);
    var acik = D.mod === 'oyun', o = D.oyuncu, k = D.kamyon, ev = D.evIci, z = D.zaman;
    yagis = D.hava === 'yagmurlu' && D.mod !== 'baslik' ? 1 : 0;
    var kis = acik ? 1 : D.mod === 'baslik' ? 0.7 : 0.35;
    kur_(surekli.ruzgar.g, (0.09 + 0.05 * Math.sin(performance.now() / 3100) + 0.03 * Math.sin(performance.now() / 1370)) * kis * (ev ? 0.35 : 1));
    kur_(surekli.yagmur.g, yagis * 0.07 * kis * (ev ? 0.3 : 1)); kur_(surekli.yagmur.f.frequency, ev ? 700 : 1900);
    kur_(surekli.hisirti.g, acik && o.yuruyor && YV.harita.zeminTip(o.x, o.y) === 'ekin' ? 0.05 : 0, 0.08);
    var m = acik && k.binili && YV.kamyon.yakitVar(D), v = k.hiz / YV.ayar.kamyon.hiz, kis2 = D.yoldaslar.some(function (y) { return y.kisi === 'bengu'; }) ? 0.65 : 1;
    kur_(surekli.motor.g, m ? (0.13 + 0.13 * v) * kis2 : 0, 0.12); kur_(surekli.motor.o, 42 + 52 * v, 0.15); kur_(surekli.motor.p, 21 + 26 * v, 0.15); kur_(surekli.motor.f, 230 + 420 * v, 0.15);
    var j = YV.harita.isYerleri.jenerator, jd = Math.hypot(j[0] * YV.ayar.kare - o.x, j[1] * YV.ayar.kare - o.y); kur_(surekli.jen.g, acik && D.ekip.isik && D.ekip.jenerator ? 0.09 * Math.pow(Math.max(0, 1 - jd / 420), 2) : 0);

    // En yakındakiler: uzaktan ayak sürümesi, yaklaştıkça alçak bir uğultu
    var en = 1e9, enO = null, gelen = 0; if (acik && !D.lojmanda) D.onlar.forEach(function (n) { var d = Math.hypot(n.x - o.x, n.y - o.y); if (n.yuruyor && d < 320) gelen++; if (d < en) { en = d; enO = n; } });
    kur_(surekli.yakin, en < 230 && !k.binili ? 0.2 * Math.pow(1 - en / 230, 1.5) : 0, 0.3);
    if (!acik) return;
    say.adim -= dt; if (gelen && say.adim < 0) { var n = D.onlar.filter(function (n) { return n.yuruyor && Math.hypot(n.x - o.x, n.y - o.y) < 320; }); n = n[Math.floor(Math.random() * n.length)]; say.adim = Math.max(0.12, 0.6 / gelen); cal('suruklenme', n.x, n.y, 0.5, 340); }
    say.kus -= dt; if (say.kus < 0) { say.kus = 1.5 + Math.random() * 6; if (D.karanlik < 0.35 && !yagis) cal('kus', o.x + (Math.random() - 0.5) * 700, o.y - 200, 0.55, 900); }
    say.circir -= dt; if (say.circir < 0) { say.circir = 0.5 + Math.random() * 0.5; if (D.karanlik > 0.45 && !yagis) cal('circir', o.x + (Math.random() - 0.5) * 500, o.y, 0.6 * D.karanlik, 700); }
    say.koyun -= dt; if (say.koyun < 0) { say.koyun = 2 + Math.random() * 6; var s = D.suru[Math.floor(Math.random() * D.suru.length)]; if (s) cal('koyun', s.x, s.y, 0.5, 480); }
    say.nefes -= dt; if (say.nefes < 0 && !k.binili && (o.yoruldu || o.nefes < 1.6)) { say.nefes = 0.95; cal('nefes', null, null, 0.8); }
    say.tik -= dt; if (say.tik < 0 && D.saat.yerde && !D.saat.bitti && !D.saat.caliyor) { say.tik = 0.5; cal('tik', D.saat.x, D.saat.y, 0.5, 260); }
  }

  // ---------- Müzik ----------
  // Telli bir çalgı sesi: her nota bir kez hesaplanır, sonra saklanır.
  var DIZI = [0, 2, 3, 5, 7, 8, 10], teller = {};
  function sikligi(n) { return 110 * Math.pow(2, Math.floor(n / 7) + DIZI[((n % 7) + 7) % 7] / 12); } // la minör
  function telResmi(n) {
    if (teller[n]) return teller[n];
    var r = b.sampleRate, N = Math.round(r / sikligi(n)), u = Math.round(r * 2.6), t = b.createBuffer(1, u, r), v = t.getChannelData(0), h = new Float32Array(N), i, son = 0;
    for (i = 0; i < N; i++) { son = son * 0.45 + (Math.random() * 2 - 1) * 0.55; h[i] = son; }
    for (i = 0; i < u; i++) { var a = i % N, c = h[a]; v[i] = c * Math.min(1, (u - i) / (r * 0.3)); h[a] = (c + h[(a + 1) % N]) * 0.4985; }
    return (teller[n] = t);
  }
  function tel(h, t, n, guc) { var s = b.createBufferSource(), g = b.createGain(); s.buffer = telResmi(n); g.gain.value = guc; s.connect(g); g.connect(h); s.start(t); }
  function yastik(t, notalar, sure, guc) { // arkada uzun, yumuşak ses
    notalar.forEach(function (n) { [0.997, 1.003].forEach(function (k) { var o = b.createOscillator(), g = b.createGain(), f = b.createBiquadFilter(); o.type = 'triangle'; o.frequency.value = sikligi(n) * k; f.type = 'lowpass'; f.frequency.value = 700; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(guc, t + sure * 0.4); g.gain.linearRampToValueAtTime(0, t + sure * 1.15); o.connect(f); f.connect(g); g.connect(muzikHat); o.start(t); o.stop(t + sure * 1.2); }); });
  }
  // Her satır bir ölçü: [bas, kırık akor, ezgi]. Ezgide '-' beklemedir. Sayılar la minör dizisindeki sıra.
  var PARCA = {
    ev: { vurus: 0.47, guc: 1, olcu: [
      [0, [7, 9, 11, 9], [14, '-', '-', 16, 15, '-', 14, '-']], [5, [7, 9, 12, 9], [12, '-', '-', '-', 14, '-', 12, '-']], [2, [6, 9, 11, 9], [11, '-', 12, '-', 13, '-', 11, '-']], [6, [8, 10, 13, 10], [10, '-', '-', '-', '-', '-', '-', '-']],
      [0, [7, 9, 11, 9], ['-', '-', 11, 12, 14, '-', 16, '-']], [3, [7, 10, 12, 10], [17, '-', 16, '-', 14, '-', 15, '-']], [5, [7, 9, 12, 9], [14, '-', '-', 12, 11, '-', 9, '-']], [0, [7, 9, 11, 9], [7, '-', '-', '-', '-', '-', '-', '-']]] },
    aksam: { vurus: 0.6, guc: 0.9, olcu: [
      [0, [4, 7, 9, 7], ['-', '-', 11, '-', 9, '-', '-', '-']], [3, [5, 7, 10, 7], ['-', '-', 12, '-', 10, '-', 9, '-']], [5, [5, 7, 9, 7], [9, '-', '-', '-', 7, '-', '-', '-']], [4, [6, 8, 11, 8], [8, '-', '-', '-', '-', '-', '-', '-']]] }
  };
  var calan = null, sira = 0, sonraki = 0, seyrek = 25;
  function muzikKare(D) {
    var ne = { baslik: 'ev', sabah: 'ev', aksam: 'aksam', kapi: 'kapi', yakalandi: 'kapi' }[D.mod] || (D.mod === 'oyun' && D.lojmanda ? 'ev' : 'disari'), t = b.currentTime;
    if (ne !== calan) { calan = ne; sira = 0; sonraki = t + (ne === 'disari' ? 20 : 0.6); }
    if (!sec.muzik || t < sonraki - 0.25) return;
    if (sonraki < t) sonraki = t + 0.05;
    if (ne === 'disari') { // dışarıda sessizlik asıl; arada bir iki tek nota
      var n = [7, 9, 11, 14][Math.floor(Math.random() * 4)]; tel(muzikHat, sonraki, n, 0.16); tel(muzikHat, sonraki + 1.1, n - 2, 0.12); sonraki += 24 + Math.random() * 30; return;
    }
    if (ne === 'kapi') { yastik(sonraki, [-7, -3, sira % 2 ? 0 : 1], 5, 0.07); sonraki += 5; sira++; return; }
    var P = PARCA[ne], o = P.olcu[sira % P.olcu.length], v = P.vurus, g = P.guc * (D.mod === 'oyun' ? 0.5 : 1), ezgili = Math.floor(sira / P.olcu.length) % 3 !== 2;
    tel(muzikHat, sonraki, o[0], 0.34 * g); yastik(sonraki, [o[0], o[0] + 4], v * 4, 0.022 * g);
    o[1].forEach(function (n, i) { tel(muzikHat, sonraki + (i + 0.02 * Math.random()) * v, n, 0.17 * g); });
    if (ezgili) o[2].forEach(function (n, i) { if (n !== '-') tel(muzikHat, sonraki + i * v / 2 + 0.012, n, 0.27 * g); });
    sonraki += v * 4; sira++;
  }

  function degistir(ne) { sec[ne] = !sec[ne]; try { localStorage.setItem(AD, JSON.stringify(sec)); } catch (e) { /* saklanamazsa bu seferlik geçerli */ } uyandir(); duzey(); calan = null; return sec[ne]; }
  document.addEventListener('click', function (e) { if (e.target.closest('button')) cal('dokun', null, null, 0.5); });

  YV.ses = { cal: cal, adim: adim, kare: kare, degistir: degistir, acik: function (ne) { return sec[ne]; }, baglam: function () { return b; } };
})();
