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
      ayca: ['Pil bitmek üzere.', 'Haritada bir yer buldum gibi.'],
      nuri: ['Toprak iyi burada.'], selin: ['Söküğün varsa getir.'], cemal: ['Tulumbanın contası eskimiş.'], hatice: ['Ocağı ben yaktım.'],
      orhan: ['Yük taşımaya alışığım.'], melek: ['Ateşin yok, iyi.'], tarik: ['Kabloları topladım.'], ismet: ['Ayağım daha iyi.']
    },
    // Kapıya gelenler. Kişiler de sözler de GEÇİCİ.
    kapi: {
      calindi: 'Kapı çalındı.',
      kaanSupheli: 'Kaan: Gözü hep arkamızda, hoşuma gitmedi.',
      kaanRahat: 'Kaan: Yorgun birine benziyor, o kadar.',
      sorular: { nereden: 'Nereden geliyorsun?', is: 'Ne iş yaparsın?', yalniz: 'Yalnız mısın?' },
      nuri: { ilk: 'İyi akşamlar. Bir gece kalsam olur mu?', nereden: 'Köy tarafından. Üç gündür yoldayım.', is: 'Bahçıvandım. Toprağı bilirim.', yalniz: 'Yalnızım, evet.' },
      selin: { ilk: 'Işığı gördüm. Girebilir miyim?', nereden: 'Çevre yolundan yürüdüm.', is: 'Terziyim. Dikiş makinem de vardı.', yalniz: 'Buraya kadar tek geldim.' },
      cemal: { ilk: 'Kusura bakmayın, geç oldu.', nereden: 'Sanayiden. Dükkânda kalıyordum.', is: 'Su tesisatçısıyım.', yalniz: 'Çırağım vardı, o başka yere gitti.' },
      hatice: { ilk: 'Yemek kokusu buraya kadar geliyor.', nereden: 'Mahalleden. Evde bir şey kalmadı.', is: 'Okulun yemekhanesindeydim.', yalniz: 'Kimse yok yanımda.' },
      orhan: { ilk: 'Kamyonum yolda kaldı. Yeriniz var mı?', nereden: 'Uzun yoldan. Saymadım.', is: 'Kamyoncuyum. Yük taşırım.', yalniz: 'Hep yalnız giderim.' },
      melek: { ilk: 'Hasta var mı içeride? Bakabilirim.', nereden: 'Hastaneden çıktım, dönemedim.', is: 'Hemşireyim.', yalniz: 'Ekipten bir ben kaldım.' },
      tarik: { ilk: 'Selam. Bir köşe yeter bana.', nereden: 'Şuradan, buradan.', is: 'Elektrikçiyim sayılır.', yalniz: 'Yalnızım. Neden sordun?' },
      ismet: { ilk: 'Ayağımı burktum. Biraz otursam yeter.', nereden: 'Tarladan düştüm yola.', is: 'Bekçiydim. Gece uyumam.', yalniz: 'Bir başımayım.' }
    },
    disarida: {
      iyi: 'Ben bir yer buldum, iyiyim. Al, bu bende fazla.',
      ariyor: 'Yine karşılaştık. Hâlâ yer arıyorum.',
      onlarda: 'Bu kıyafeti tanıyorsun.'
    }
  },

  baslik: {
    basla: 'Başla', nasil: 'Nasıl oynanır', geri: 'Geri',
    gezinti: 'Gezinti', gezintiBilgi: 'Haritada onlar yok. Gerisi oyunla aynı.',
    gezintiKurallar: ['Joystick ile yürü, Koş ile hızlan.', 'Lojman kapısının sağında kamyon var.', 'Haritada bir yere dokun, ok orayı göstersin.', 'Hava kararınca lojmana dön, gün biter.'],
    kurallar: [
      'Onlar görmez. Sesi duyar, çok yaklaşırsan kokunu alır.',
      'Joystick\'i az itersen sessiz yürürsün.',
      'Koşarsan uzaktakiler de duyar.',
      'Çalar saati kur, uzağa bırak. Oraya giderler.',
      'Kamyon hızlıdır ama çok ses çıkarır.'
    ]
  },

  dugme: {
    sesAcik: 'Ses: Açık', sesKapali: 'Ses: Kapalı', muzikAcik: 'Müzik: Açık', muzikKapali: 'Müzik: Kapalı',
    kos: 'Koş', kullan: 'Al / Kullan', al: 'Al', depo: 'Depoya bırak', saatAl: 'Saati al',
    saat: 'Saat kur', saatKurulu: '{n} sn', saatCaliyor: 'Çalıyor', saatYerde: 'Saat yerde',
    sure: '{n} sn', canta: 'Çanta {n}/{k}', ara: 'Ara ver',
    devam: 'Devam et', birak: 'Bırak', yeniden: 'Sabaha dön', gunBasla: 'Güne başla', isSec: 'İşi seç',
    kapiAc: 'Kapıyı aç', kilitli: 'Kilitli', konus: '{ad} ile konuş', gunuBitir: 'Günü bitir', harita: 'Harita', kapat: 'Kapat',
    bin: 'Kamyona bin', in: 'İn', yukle: 'Kasaya koy', bosalt: 'Kamyonu boşalt', korna: 'Korna', siren: 'Sireni çalıştır',
    yerVar: 'Yerimiz var', yerYok: 'Yerimiz yok', yemekVer: 'Yemek ver, gönder', yemekVerBilgi: '{n} yemek gider', hoscakal: 'Yoluna devam et',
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
    ayca: { ad: 'Ayça', is: 'teknolojiden anlar' },
    nuri: { ad: 'Nuri', is: 'bahçıvan' }, selin: { ad: 'Selin', is: 'terzi' }, cemal: { ad: 'Cemal', is: 'tesisatçı' }, hatice: { ad: 'Hatice', is: 'aşçı' },
    orhan: { ad: 'Orhan', is: 'kamyoncu' }, melek: { ad: 'Melek', is: 'hemşire' }, tarik: { ad: 'Tarık', is: 'elektrikçi' }, ismet: { ad: 'İsmet', is: 'bekçi' }
  },
  is: {
    ikmal: { ad: 'Gökçe\'yle gider', bilgi: 'Çanta büyür, adım sesi biraz artar.', yagiz: 'Kilitli kapıyı açar. Çanta büyür.', bengu: 'Çantayı çok büyütür.', orhan: 'Çantayı çok büyütür.' },
    mutfak: { ad: 'Mutfak', bilgi: 'Yemek biraz daha çok kişiye yeter.', ezgi: 'Aynı malzemeden çok daha fazla yemek çıkarır.', hatice: 'Aynı malzemeden çok daha fazla yemek çıkarır.' },
    su: { ad: 'Su taşır', bilgi: 'Tulumbadan 8 su getirir.', cemal: '12 su getirir.' },
    bahce: { ad: 'Bahçe', bilgi: '2 yemek getirir.', nuri: '4 yemek getirir.' },
    hayvan: { ad: 'Ahır', bilgi: '2 yemek getirir.', alaz: '3 yemek getirir.' },
    jenerator: { ad: 'Jeneratör', bilgi: 'Bozulmasını önler, tamir edemez.', alaz: 'Bozuksa onarır, değilse bozulmasını önler.', tarik: 'Bozuksa onarır, değilse bozulmasını önler.' },
    nobet: { ad: 'Nöbet', bilgi: 'Nöbetsiz gecede moral düşer.', kaan: 'O kapıdayken herkes daha rahat uyur.', ismet: 'O kapıdayken herkes daha rahat uyur.' },
    revir: { ad: 'Revir', bilgi: 'Yaralı biraz daha çabuk iyileşir.', duru: 'Bir ilaçla yaralıyı ertesi güne iyileştirir.', melek: 'Bir ilaçla yaralıyı ertesi güne iyileştirir.' },
    harita: { ad: 'Harita', bilgi: 'Bir pil harcar, yarın için yeni bir yer bulur.' },
    dinlen: { ad: 'Dinlenir', bilgi: 'Moral biraz artar.', selin: 'Sökükleri diker, moral daha çok artar.' }
  },
  bolge: {
    lojman: 'Lojman', market: 'Market', mahalle: 'Mahalle', ciftlik: 'Çiftlik', eczane: 'Eczane', okul: 'Okul',
    koy: 'Köy', sanayi: 'Sanayi', hastane: 'Hastane', fabrika: 'Un fabrikası', tunel: 'Tünel'
  },
  tabela: { okul: 'OKUL', eczane: 'ECZANE', hastane: 'HASTANE', atolye: 'SANAYİ', fabrika: 'UN FABRİKASI', tunel: 'TÜNEL' },
  seviye: {
    gokce: 'Gökçe {n}. seviye', kalan: 'Sonraki seviyeye {n} puan', sec: 'Seviye atladın. Birini seç:',
    nefes: 'Uzun nefes', nefesBilgi: 'Daha uzun koşarsın.', sessiz: 'Sessiz adım', sessizBilgi: 'Adımların daha az duyulur.', canta: 'Büyük çanta', cantaBilgi: 'Çantana 1 yer daha.',
    usta: '{ad}, {is} işinde ustalaştı: {yildiz}', bilgi: 'Aynı işi yapan ustalaşır, yıldız kazanır.'
  },
  ekip: {
    yarali: 'Yaralı, {n} gün', onunYerine: 'Şimdi: {ad}',
    sonuc: {
      su: '{ad} {n} su taşıdı.', bahce: '{ad} bahçeden {n} yemek topladı.', hayvan: '{ad} ahırdan {n} yemek getirdi.',
      jenTamir: '{ad} jeneratörü onardı.', jenOlmadi: '{ad} jeneratörü onaramadı.', jenBakim: '{ad} jeneratöre baktı.',
      harita: '{ad} haritada yeni bir yer buldu.', haritaBolge: '{ad} haritada yeni bir yer buldu: {yer}.', haritaPil: 'Pil yok, {ad} haritaya bakamadı.'
    },
    kapi: {
      al: '{ad} içeri girdi.', gonder: '{ad} gitti.', yemek: '{ad} yola çıktı. Yanına {n} yemek verildi.',
      getirdi: '{ad} yanında {n} {ne} getirmiş.', gitti: '{ad} gece gitmiş.', gittiYemek: '{ad} gece gitmiş. Kilerden {n} yemek eksik.'
    },
    gece: {
      duyulmadi: 'Gece kapı çalınmış olabilir. Sabah eşikte ayak izi vardı.',
      porsiyon: { yok: 'Aç yatıldı.', yarim: 'Yarım porsiyon yendi.', tam: 'Herkes yemeğini yedi.', bol: 'Sofra doluydu.' },
      tel: 'Gece tellerde {n} kişi vardı, ses kesilmedi.', susuz: 'Su yetmedi.', kalabalik: 'Ev kalabalık, herkes rahat uyuyamadı.', yakitYok: 'Yakıt yok, gece karanlık geçti.', jenBozuk: 'Jeneratör bozuk, gece karanlık geçti.',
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
    aksam: 'Hava kararıyor. Lojmana dön.',
    surus: 'Joystick ile sür. Yolda daha hızlı gider.', gizli: 'Sürünün içindesin, seni fark etmiyorlar.', bolge: '{ad} tarafındasın.', hedef: 'Hedefin: {ad}.'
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
    bolge: 'Yeni yer: {ad}', yakitBitti: 'Yakıt bitti.', yakitYok: 'Kamyonda yakıt yok.', yuklendi: 'Kasaya kondu. Kasa {n}/{k}', bosaldi: 'Kamyon boşaldı: {ad}',
    siren: 'Siren çalıyor.', sarildi: 'Etrafın sarılıyor, uzaklaş.', tel: 'Tellerde {n} kişi var.', seviye: 'Gökçe seviye atladı.', hedef: 'Ok artık orayı gösteriyor: {ad}',
    nefes: 'Nefesin kesildi.'
  },

  panel: {
    canta: 'Çanta', depo: 'Depo', bos: 'Boş',
    ara: 'Ara verildi', harita: 'Harita', haritaBilgi: 'Gitmek istediğin yere dokun, ok orayı göstersin.', kasa: 'Kamyon kasası {n}/{k}', tel: 'Tellerde {n} kişi var.', gece: '{n}. gün, gece', soruHakki: '{n} soru sorabilirsin',
    yakalandi: 'Yakalandın',
    yakalandiBilgi: 'Bu sabaha dönersin. Bugün olanlar geri alınır.',
    sabah: '{n}. gün, sabah', dunGece: 'Dün gece', isler: 'Bugünün işleri', jenBozuk: 'Jeneratör bozuk.',
    aksam: '{n}. gün, akşam', bugun: 'Bugün', sofra: 'Sofraya ne kadar konsun?',
    porsiyon: { yok: 'Yemek yok', yarim: 'Yarım porsiyon', tam: 'Tam porsiyon', bol: 'Bol porsiyon' }, porsiyonGider: '{n} yemek gider',
    suGider: 'Herkes su içer, {n} su gider.'
  },

  harita: { market: 'MARKET', marketOk: 'Market', lojmanOk: 'Lojman', isaretOk: 'Yeni yer', kamyonOk: 'Kamyon', sen: 'Sen', bilinmiyor: '?' },
  hata: 'Bir hata oldu. Bu yazıyı Claude\'a gönder: '
};

// Metindeki {n} gibi yerleri doldurur.
YV.yaz = function (kalip, deger) {
  return kalip.replace(/\{(\w+)\}/g, function (_, k) { return deger[k]; });
};
