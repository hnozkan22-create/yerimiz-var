// DENGE AYARLARI
// Oyunun bütün sayıları burada. Uzaklıklar: 32 = haritada bir kare. Süreler saniye.
YV.ayar = {
  kare: 32,                 // bir karenin boyu
  ekrandaKare: 12.5,        // ekranın dar kenarına kaç kare sığar (küçülürse yakınlaşır)

  gun: {
    sure: 330,              // 08:00'den 20:00'ye kadar geçen gerçek süre
    baslangicSaat: 8,
    bitisSaat: 20,
    kararmaBasla: 16.5,     // hava kararmaya başlar
    kararmaBitir: 19.5,     // tam karanlık
    aksamSaat: 19,          // bu saatten sonra lojmandaysan gün biter
    enGecSaat: 23           // saat burada durur, dönmeni bekler
  },

  oyuncu: {
    yaricap: 9,
    yavasHiz: 36,
    yuruHiz: 68,
    kosHiz: 130,
    yavasEsik: 0.62,        // joystick bundan az itilirse sessiz yürünür
    nefes: 6,               // kaç saniye koşulabilir
    nefesDolma: 0.6,        // dinlenince saniyede dolan miktar
    nefesEsik: 1.2          // nefes bitince yeniden koşmak için gereken miktar
  },

  // Sesin gittiği uzaklık
  ses: {
    yavas: 20,
    yuru: 112,
    kos: 330,
    esyaAl: 44,
    kapi: 90,
    saat: 620,
    geceCarpani: 1.25,      // gece ortalık sessizdir, ses daha uzağa gider
    zemin: { ekin: 1.5, cimen: 0.85, toprak: 0.9, asfalt: 1, kaldirim: 1, beton: 1, market: 1, bahce: 0.9 },
    adimArasi: { yavas: 0.62, yuru: 0.42, kos: 0.27 }
  },

  onlar: {
    yaricap: 9,
    hiz: 50,
    hizFarki: 7,            // her biri biraz farklı yürür
    kokuUzaklik: 46,        // bu kadar yakında kokunu alabilir
    kokuSure: 1.1,          // kokuyu fark etmesi için geçen süre
    yakalama: 19,
    unutma: 120             // eski ses saniyede bu kadar önemini yitirir
  },

  canta: { kapasite: 8 },

  // yer: çantada kapladığı yer. verir: depoya konunca ne olur.
  esya: {
    konserve: { yer: 1, verir: { yemek: 2 } },
    su:       { yer: 2, verir: { su: 4 } },
    ilac:     { yer: 1, verir: { ilac: 1 } },
    pil:      { yer: 1, verir: { pil: 1 } },
    un:       { yer: 3, verir: { yemek: 5 } },
    yakit:    { yer: 3, verir: { yakit: 2 } }
  },

  // Ertesi gün boşalan yerlerin ne kadarı yeniden dolar (0 ile 1 arası)
  yenilenme: { market: 0.4, kilitli: 0.3 },
  isaretEsya: ['konserve', 'su', 'un'],   // Ayça'nın bulduğu yerde çıkanlar

  ekip: {
    baslangic: { yemek: 10, su: 16, yakit: 3, ilac: 1, pil: 1 },
    moralBaslangic: 60,
    ilkIs: { yagiz: 'ikmal', bengu: 'su', alaz: 'hayvan', duru: 'revir', ezgi: 'mutfak', kaan: 'nobet', ayca: 'harita' },
    usta: { mutfak: 'ezgi', hayvan: 'alaz', jenerator: 'alaz', nobet: 'kaan', revir: 'duru', harita: 'ayca' },
    ikmalKisi: 2,             // Gökçe'yle en çok kaç kişi gider
    cantaKisi: 3,             // her gelen çantaya bu kadar yer katar
    cantaBengu: 5,
    kalabalikSes: 0.1,        // her gelen, adım sesini bu kadar artırır
    yaraGun: 3,               // bakılmazsa kaç günde iyileşir

    su: 8, bahce: 2, hayvan: 2, hayvanUsta: 3,
    mutfak: 1.2, mutfakUsta: 1.5,   // aynı malzemeden kaç kat yemek çıkar

    porsiyon: {
      yok:   { miktar: 0,   moral: -14 },
      yarim: { miktar: 0.5, moral: -5 },
      tam:   { miktar: 1,   moral: 2 },
      bol:   { miktar: 1.5, moral: 7 }
    },
    moralSusuz: -10, moralIsik: 1, moralKaranlik: -5,
    moralNobetsiz: -4, moralNobetUsta: 1, moralYarali: -2, moralDinlen: 1, moralKonus: 1,
    dusukMoral: 35, dusukVerim: 0.6,  // moral bunun altındaysa işler yarım çıkar
    jeneratorBozulma: 0.2             // bakılmayan jeneratör her gece bu olasılıkla bozulur
  },

  saat: {
    secenekler: [10, 20, 40], // kaç saniye sonra çalsın
    calma: 18,                // kaç saniye çalar
    vurus: 0.9                // zil vuruşları arası
  },

  uzanma: 46                // eşya alma uzaklığı
};
