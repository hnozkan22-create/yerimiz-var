// OYUNUN BÜTÜN YAZILARI
// {n}, {ad} gibi yerlere oyun kendisi yazı koyar, onları silme.
// "gecici" bölümündekiler GEÇİCİ hikâye metnidir; oyunda da GEÇİCİ etiketiyle görünür.
YV.metin = {
  oyunAdi: 'Yerimiz Var',
  surum: 'sürüm {n}',

  gecici: {
    etiket: 'GEÇİCİ',
    giris: 'Evde yiyecek azaldı. Çantayı alıp markete kadar gideceksin.',
    yakalandi: 'Bugün dönemedin.',
    aksam: 'Kapı kapandı. Herkes içeride.'
  },

  baslik: {
    basla: 'Başla',
    kurallar: [
      'Onlar görmez. Sesi duyar, çok yaklaşırsan kokunu alır.',
      'Joystick\'i az itersen sessiz yürürsün.',
      'Koşarsan uzaktakiler de duyar.',
      'Çalar saati kur, uzağa bırak. Oraya giderler.'
    ]
  },

  dugme: {
    kos: 'Koş', kullan: 'Al / Kullan', al: 'Al', depo: 'Depoya bırak', saatAl: 'Saati al',
    saat: 'Saat kur', saatKurulu: '{n} sn', saatCaliyor: 'Çalıyor', saatYerde: 'Saat yerde',
    sure: '{n} sn', canta: 'Çanta {n}/{k}', ara: 'Ara ver',
    devam: 'Devam et', birak: 'Bırak', yeniden: 'Lojmandan yeniden başla', yeniGun: 'Yeni güne başla'
  },

  zaman: { gun: '{n}. gün' },

  esya: { konserve: 'Konserve', su: 'Su', ilac: 'İlaç', pil: 'Pil', un: 'Un' },
  esyaYer: '{n} yer kaplar',

  gorev: {
    marketeGit: 'Kapıdan çık, tarla yolundan markete git.',
    sokak: 'Sokak burası. Joystick\'i az it, sessiz yürü.',
    topla: 'Rafa yaklaş, "Al" düğmesine bas.',
    don: 'Çantadakileri lojmana götür.',
    depo: 'Depo kapağı avluda. Yanına gidip bırak.',
    aksam: 'Hava kararıyor. Lojmana dön.'
  },

  bildirim: {
    alindi: '{ad} alındı.',
    cantaDolu: '{ad} sığmıyor. Çantayı açıp bir şey bırakabilirsin.',
    depoyaKondu: 'Depoya kondu: {ad}',
    cantaBos: 'Çanta boş.',
    saatKuruldu: 'Saat {n} saniye sonra çalacak. Uzaklaş.',
    saatCaliyor: 'Saat çalıyor.',
    saatSustu: 'Saat sustu.',
    saatAlindi: 'Saat yine sende.',
    saatLojmanda: 'Saati burada kurma, tellere gelirler.',
    nefes: 'Nefesin kesildi.'
  },

  panel: {
    canta: 'Çanta', depo: 'Depo', bos: 'Boş',
    ara: 'Ara verildi',
    yakalandi: 'Yakalandın',
    yakalandiBilgi: 'Çantanda ne varsa markete geri döndü. Depodakiler duruyor.',
    aksam: '{n}. gün bitti',
    aksamBilgi: 'Çantandakiler de depoya kondu. Yarın markette yine eşya olacak.'
  },

  harita: { market: 'MARKET', marketOk: 'Market', lojmanOk: 'Lojman' },
  hata: 'Bir hata oldu. Bu yazıyı Claude\'a gönder: '
};

// Metindeki {n} gibi yerleri doldurur.
YV.yaz = function (kalip, deger) {
  return kalip.replace(/\{(\w+)\}/g, function (_, k) { return deger[k]; });
};
