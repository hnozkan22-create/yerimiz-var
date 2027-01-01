// DOKUNMATİK: solda joystick, sağda düğmeler. (Klavye de çalışır: ok tuşları / WASD, Shift, E)
(function () {
  var g = { x: 0, y: 0, guc: 0, kos: false }, el = function (id) { return document.getElementById(id); };
  var BOY = 54; // topun gidebileceği en uzak yer
  var joy = el('joy'), top_ = el('joyTop'), alan = el('joyAlan'), parmak = null, mx = 0, my = 0;
  var tus = {};

  function joyKonum(x, y) {
    var dx = x - mx, dy = y - my, d = Math.hypot(dx, dy), u = Math.min(d, BOY);
    g.guc = u / BOY;
    if (g.guc < 0.12) { g.guc = g.x = g.y = 0; } else { g.x = dx / d; g.y = dy / d; }
    top_.style.transform = d ? 'translate(' + dx / d * u + 'px,' + dy / d * u + 'px)' : '';
  }
  alan.addEventListener('pointerdown', function (e) {
    if (parmak !== null) return;
    parmak = e.pointerId; alan.setPointerCapture(parmak);
    mx = Math.max(70, e.clientX); my = Math.min(innerHeight - 70, e.clientY);
    joy.style.left = mx + 'px'; joy.style.top = my + 'px'; joy.style.bottom = 'auto';
    joy.classList.add('tutuldu');
    joyKonum(e.clientX, e.clientY);
  });
  alan.addEventListener('pointermove', function (e) { if (e.pointerId === parmak) joyKonum(e.clientX, e.clientY); });
  function joyBirak(e) { if (!e || e.pointerId === parmak) sifirlaJoy(); }
  function sifirlaJoy() {
    parmak = null; g.x = g.y = g.guc = 0;
    joy.removeAttribute('style'); joy.classList.remove('tutuldu'); top_.style.transform = '';
  }
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (o) { alan.addEventListener(o, joyBirak); });

  var kos = el('kosDugme');
  kos.addEventListener('pointerdown', function (e) { kos.setPointerCapture(e.pointerId); g.kos = true; kos.classList.add('basili'); });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (o) {
    kos.addEventListener(o, function () { g.kos = false; kos.classList.remove('basili'); });
  });

  // Oyun düğmeleri parmak değer değmez çalışır (başka parmak ekrandayken "click" gelmeyebilir).
  function bas(id, is) { el(id).addEventListener('pointerdown', function (e) { e.preventDefault(); is(); }); }

  // Sayfa kaymasın, yakınlaşmasın, yazı seçilmesin.
  ['gesturestart', 'contextmenu', 'dblclick'].forEach(function (o) { document.addEventListener(o, function (e) { e.preventDefault(); }); });
  document.addEventListener('touchmove', function (e) { if (!e.target.closest('#panel')) e.preventDefault(); }, { passive: false });

  function klavye() {
    var x = (tus.d || tus.arrowright ? 1 : 0) - (tus.a || tus.arrowleft ? 1 : 0);
    var y = (tus.s || tus.arrowdown ? 1 : 0) - (tus.w || tus.arrowup ? 1 : 0), d = Math.hypot(x, y);
    g.x = d ? x / d : 0; g.y = d ? y / d : 0; g.guc = d ? 1 : 0; g.kos = !!tus.shift;
  }
  addEventListener('keydown', function (e) {
    tus[e.key.toLowerCase()] = true; klavye();
    if (e.key.toLowerCase() === 'e' && !e.repeat) YV.oyun.kullan();
  });
  addEventListener('keyup', function (e) { tus[e.key.toLowerCase()] = false; klavye(); });

  YV.kontrol = {
    girdi: g, bas: bas,
    sifirla: function () { sifirlaJoy(); tus = {}; g.kos = false; kos.classList.remove('basili'); }
  };
})();
