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
    aksam: 'Kapı kapandı. Herkes sofrada.',
    sabah: 'Çay demlendi. Kim ne yapacak?',
    konusma: {
      yagiz: ['Ayakkabılarını sıkı bağla.', 'Kapıyı ben hallederim.'],
      bengu: ['Kova ağırmış, bilesin.', 'Çantayı bana ver, taşırım.'],
      alaz: ['Hayvanlar bugün sakin.', 'Jeneratörün sesi değişti, bir bakarım.'],
      duru: ['Elini yıkadın mı?', 'Ağrı kesici görürsen al.'],
      ezgi: ['Un bulursan ekmek var.', 'Tencere boş durmasın.'],
      kaan: ['Kapıdayım.', 'Geç kalma.'],
      ayca: ['Pil bitmek üzere.', 'Haritada bir yer buldum gibi.']
    }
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
    devam: 'Devam et', birak: 'Bırak', yeniden: 'Sabaha dön', gunBasla: 'Güne başla', isSec: 'İşi seç',
    kapiAc: 'Kapıyı aç', kilitli: 'Kilitli', konus: '{ad} ile konuş', gunuBitir: 'Günü bitir',
    kayittan: 'Devam et', yeniOyun: 'Yeni oyun', yeniOyunEmin: 'Kayıt silinsin, baştan başla'
  },

  kaynak: { yemek: 'Yemek', su: 'Su', yakit: 'Yakıt', ilac: 'İlaç', pil: 'Pil' },
  moral: { ad: 'Moral', kisi: '{n} kişi', duzey: ['Çok düşük', 'Düşük', 'Orta', 'İyi', 'Çok iyi'] },

  kisi: {
    gokce: { ad: 'Gökçe', is: 'öğretmen' },
    yagiz: { ad: 'Yağız', is: 'polis' },
    bengu: { ad: 'Bengü', is: 'şoför' },
    alaz: { ad: 'Alaz', is: 'veteriner' },
    duru: { ad: 'Duru', is: 'doktor adayı' },
    ezgi: { ad: 'Ezgi', is: 'pastacı' },
    kaan: { ad: 'Kaan', is: 'eski jandarma' },
    ayca: { ad: 'Ayça', is: 'teknolojiden anlar' }
  },
  is: {
    ikmal: { ad: 'Gökçe\'yle gider', bilgi: 'Çanta büyür, adım sesi biraz artar.', yagiz: 'Kilitli kapıyı açar. Çanta büyür.', bengu: 'Çantayı en çok o büyütür.' },
    mutfak: { ad: 'Mutfak', bilgi: 'Yemek biraz daha çok kişiye yeter.', ezgi: 'Aynı malzemeden çok daha fazla yemek çıkarır.' },
    su: { ad: 'Su taşır', bilgi: 'Tulumbadan 8 su getirir.' },
    bahce: { ad: 'Bahçe', bilgi: '2 yemek getirir.' },
    hayvan: { ad: 'Ahır', bilgi: '2 yemek getirir.', alaz: '3 yemek getirir.' },
    jenerator: { ad: 'Jeneratör', bilgi: 'Bozulmasını önler, tamir edemez.', alaz: 'Bozuksa onarır, değilse bozulmasını önler.' },
    nobet: { ad: 'Nöbet', bilgi: 'Nöbetsiz gecede moral düşer.', kaan: 'O kapıdayken herkes daha rahat uyur.' },
    revir: { ad: 'Revir', bilgi: 'Yaralı biraz daha çabuk iyileşir.', duru: 'Bir ilaçla yaralıyı ertesi güne iyileştirir.' },
    harita: { ad: 'Harita', bilgi: 'Bir pil harcar, yarın için yeni bir yer bulur.' },
    dinlen: { ad: 'Dinlenir', bilgi: 'Moral biraz artar.' }
  },
  ekip: {
    yarali: 'Yaralı, {n} gün', onunYerine: 'Şimdi: {ad}',
    sonuc: {
      su: '{ad} {n} su taşıdı.', bahce: '{ad} bahçeden {n} yemek topladı.', hayvan: '{ad} ahırdan {n} yemek getirdi.',
      jenTamir: '{ad} jeneratörü onardı.', jenOlmadi: '{ad} jeneratörü onaramadı.', jenBakim: '{ad} jeneratöre baktı.',
      harita: '{ad} haritada yeni bir yer buldu.', haritaPil: 'Pil yok, {ad} haritaya bakamadı.'
    },
    gece: {
      porsiyon: { yok: 'Aç yatıldı.', yarim: 'Yarım porsiyon yendi.', tam: 'Herkes yemeğini yedi.', bol: 'Sofra doluydu.' },
      susuz: 'Su yetmedi.', yakitYok: 'Yakıt yok, gece karanlık geçti.', jenBozuk: 'Jeneratör bozuk, gece karanlık geçti.',
      jenBozuldu: 'Gece jeneratör bozuldu.', nobetYok: 'Nöbet tutan olmadı, kimse iyi uyuyamadı.', iyilesti: '{ad} iyileşti.',
      moralArtti: 'Moral {n} arttı.', moralDustu: 'Moral {n} düştü.', moralAyni: 'Moral aynı kaldı.'
    }
  },

  zaman: { gun: '{n}. gün' },

  esya: { konserve: 'Konserve', su: 'Su', ilac: 'İlaç', pil: 'Pil', un: 'Un', yakit: 'Yakıt' },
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
    kapiAcildi: '{ad} kapıyı açtı.', kilitli: 'Kapı kilitli. Yağız yanındaysa açar.',
    yaralandi: '{ad} yaralandı, lojmana döndü.',
    konus: '{ad}: {soz}',
    kayitBozuk: 'Kayıt okunamadı, yeni oyun başladı.', kayitYok: 'Bu tarayıcı kaydetmeye izin vermiyor.',
    nefes: 'Nefesin kesildi.'
  },

  panel: {
    canta: 'Çanta', depo: 'Depo', bos: 'Boş',
    ara: 'Ara verildi',
    yakalandi: 'Yakalandın',
    yakalandiBilgi: 'Bu sabaha dönersin. Bugün olanlar geri alınır.',
    sabah: '{n}. gün, sabah', dunGece: 'Dün gece', isler: 'Bugünün işleri', jenBozuk: 'Jeneratör bozuk.',
    aksam: '{n}. gün, akşam', bugun: 'Bugün', sofra: 'Sofraya ne kadar konsun?',
    porsiyon: { yok: 'Yemek yok', yarim: 'Yarım porsiyon', tam: 'Tam porsiyon', bol: 'Bol porsiyon' }, porsiyonGider: '{n} yemek gider',
    suGider: 'Herkes su içer, {n} su gider.'
  },

  harita: { market: 'MARKET', marketOk: 'Market', lojmanOk: 'Lojman', isaretOk: 'Yeni yer' },
  hata: 'Bir hata oldu. Bu yazıyı Claude\'a gönder: '
};

// Metindeki {n} gibi yerleri doldurur.
YV.yaz = function (kalip, deger) {
  return kalip.replace(/\{(\w+)\}/g, function (_, k) { return deger[k]; });
};
