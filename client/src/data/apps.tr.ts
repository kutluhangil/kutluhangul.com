/** The Turkish words for apps.ts: a summary per app, and [title, note] per chapter. */
type AppWords = { summary: string; href?: string; chapters: Record<string, [title: string, note: string]> };

export const APPS_TR: Record<string, AppWords> = {
  burnrate: {
    summary: "Yapay zekâ kod araçlarınızın gerçekte ne harcadığı, menü çubuğunda: Claude Code, Codex ve Antigravity için token, maliyet ve limitler, yerel kayıtlardan okunur.",
    href: "https://burnrate.kutluhangil.dev/",
    chapters: {
      overview: ["Genel bakış", "Bugün, hafta, ay ve yıl: her aracın maliyeti, token’ı ve limiti."],
      live: ["Canlı oturum", "Bir yapay zekâ aracı çalışırken karakter de çalışır, durunca uyur."],
      details: ["Araç sekmeleri", "Her seferinde tek araç: hızı, dönem harcaması ve son oturumları."],
      quotas: ["Abonelik limitleri", "Beş saatlik ve haftalık kullanım, bu cihazda ölçülür; sıfırlanma saatiyle."],
      money: ["Para birimi ve bütçe", "Günlük AMB kuruyla USD, EUR ya da TRY ve ay sonu tahmini."],
      settings: ["Ayarlar ve düzen", "Kutuları sürükleyip sıralayın, gerekmeyenleri gizleyin."],
    },
  },
  perde: {
    summary: "Diskinizdeki film klasörünü Apple TV tarzı bir sinemaya çevirir: afişler, puanlar, Türkçe altyazı ve 4K HDR oynatma.",
    href: "https://perde.kutluhangil.dev/tr/",
    chapters: {
      acilis: ["Açılış", "Her açılış sinema üzerine başka bir sözle başlar."],
      vitrin: ["Vitrin", "Filmin rengi pencerenin ışığı olur; kaldığınız yer bir tık uzakta."],
      kutuphane: ["Kütüphane", "Bütün filmler afişiyle; 4K, eksik altyazı ya da türe göre süzün."],
      film: ["Film sayfası", "Özet, oyuncular, dört ayrı puan ve dosyanın bilgileri."],
      oynatici: ["Oynatıcı", "Her biçimi açar; aynı anda iki altyazı, G tuşuyla istediğiniz saniyeye."],
      altyazi: ["Altyazı bul", "Dilinizde altyazı, dosyanın kendisiyle birebir eşleşir."],
      dosyalar: ["Dosyalar", "Her disk bir cam klasör; 4K ve eksik altyazı için akıllı klasörler."],
      duzen: ["Kütüphane düzeni", "Klasör adlarındaki etiketler temizlenir, artık dosyalar Çöp’e gider."],
      ayarlar: ["Ayarlar", "Yeni sürüm çıkınca uygulama haber verir, tek tıkla alırsınız."],
      geribildirim: ["Geri bildirim", "Kenar çubuğundaki parlayan satır doğrudan geliştiriciye yazar."],
    },
  },
  pulse: {
    summary: "Ev sunucum, menü çubuğunda canlı: sağlık puanı, işlemci, sıcaklık, fan, ağ ve bütün Docker konteynerleri.",
    chapters: {
      panel: ["Menü çubuğu paneli", "Menü çubuğundaki sunucuya bir tık, hepsi açılır."],
      tools: ["Araçlar menüsü", "Sağ tıklayın: SSH, Portainer, Cockpit ve siteler."],
      logs: ["Konteyner kayıtları", "Son kayıt satırlarını okumak için bir konteyner açın."],
      settings: ["Ayarlar", "Simgeyi ya da uyarıları değiştirin, menü çubuğu uyar."],
      window: ["Tepsi penceresi", "Aynı sunucu, GNOME üst çubuğundan GTK 4 ve libadwaita ile."],
      tray: ["Tepsi menüsü", "Araçlar için tepsi simgesine sağ tıklayın."],
      menu: ["Uygulama menüsü", "Tercihler, yenileme ve hakkında penceresi."],
    },
  },
  lunula: {
    summary: "Mac çentiği için Dynamic Island: çalan müzik, zamanlayıcı, sıradaki etkinlik ve dosya rafı. İmleci çentiğe götürün, canlı.",
    chapters: {
      notch: ["Çentik", "Lunula çentikte durur; üzerine gelince ada açılır."],
      music: ["Çalan müzik", "Kapak, ses dalgası ve düğmeler, hangi oynatıcı olursa olsun."],
      timer: ["Zamanlayıcı", "Bir odak süresi başlatın; çentik kapalıyken de saymaya devam eder."],
      shelf: ["Raf", "Dosyaları çentiğe sürükleyin, sonra istediğiniz yere bırakın."],
      approve: ["Onaylar", "Yapay zekâ ajanı komut çalıştırmadan önce sorar; çentikten yanıtlayın."],
      codes: ["2FA kodları", "Touch ID arkasında iki adımlı doğrulama kodları, bir tıkla kopyalanır."],
      settings: ["Ayarlar", "Adada neyin, hangi sırayla görüneceğini seçin."],
    },
  },
  screendrop: {
    summary: "iPhone’daki NameDrop anı, iki Mac ekranı arasında: imleç birleşim yerinden geçince iki ekran da su gibi dalgalanır.",
    chapters: {
      seam: ["Ekranlar arası geçiş", "İmleci bir ekrandan ötekine götürün, ikisi de dalgalanır."],
      settings: ["Ayarlar", "Güç, renk ve hangi kenarların sayılacağı, menü çubuğundan."],
    },
  },
  pricespawn: {
    summary: "Türkiye’deki bütün oyun mağazalarının fiyatları cebinizde: indirimler, en düşük fiyatlar, ücretsiz oyunlar ve fiyat alarmı. Yerel SwiftUI ve Compose.",
    chapters: {
      today: ["Bugün", "Günün en iyi fiyatı afiş gibi, altında bütün mağazalar."],
      game: ["Oyun sayfası", "Mağaza fiyatları yan yana; şimdi mi alınır, beklenir mi."],
      history: ["Fiyat geçmişi", "Bütün düşüşler tek grafikte, en düşük fiyata kadar."],
      watchlist: ["Takip listesi", "Oyunu hedef fiyatla takip edin, düşünce haber verir."],
      play: ["Ne oynasam?", "Akşamınızı anlatın, size bir oyun seçsin."],
      genres: ["Türler", "Kataloğun tamamı türlere göre."],
    },
  },
  subsense: {
    summary: "Hesap istemeyen abonelik takibi: gerçek aylık harcama, yenileme hatırlatması, takvim ve yıllık özet.",
    chapters: {
      overview: ["Genel bakış", "Gerçek uygulama, örnek veriyle: bu ay ne ödüyorsunuz, sırada ne yenileniyor."],
      subs: ["Abonelikler", "Her abonelik fiyatı, dönemi ve sonraki tarihiyle."],
      calendar: ["Takvim", "Ayın yenilemeleri, gün gün."],
      insights: ["Analiz", "Para nereye gidiyor: kategoriye ve aya göre."],
      discover: ["Keşfet", "Yüzlerce hizmetin güncel Türkiye ve ABD fiyatı."],
    },
  },
  hafizamda: {
    summary: "Türkiye’deki dil sınavları için kelime çalışması. FSRS ile planlanır: kelimeyi tam unutacağınız sırada geri getirir.",
    chapters: {
      today: ["Bugün", "Yalnız bugün çalışılacaklar, fazlası değil."],
      study: ["Çalış", "Kartı çevirin, ne kadar bildiğinizi söyleyin."],
      quiz: ["Test", "Aynı kelimeler, sınav sorusu olarak."],
      stats: ["İstatistik", "Hafta hafta ne kadarı aklınızda kalıyor."],
      badges: ["Rozetler", "Sınav yolunda küçük duraklar."],
      profile: ["Profil", "Sınavınız, hedefiniz ve günlük temponuz."],
    },
  },
  rainwend: {
    summary: "Bir yağmur damlasını sokağınızdan denize kadar takip edin: gerçek zamanda, gerçekten izleyeceği nehirler boyunca.",
    chapters: {
      home: ["Damlanız", "Şu an nerede ve daha ne kadar yolu var."],
      plan: ["Rota", "Sizinle deniz arasındaki dereler ve nehirler."],
      log: ["Günlük", "Geçtiği her yer için bir satır."],
      meet: ["Karşılaşma", "Farklı şehirlerden iki damla aynı nehirde."],
      sea: ["Deniz", "Vardığı gün."],
    },
  },
  farchime: {
    summary: "Özlediğiniz birinin yaşadığı yerdeki rüzgârla çalan bir rüzgâr çanı.",
    chapters: {
      chime: ["Çan", "Şu an orada esen rüzgârla kımıldar."],
      people: ["Kişiler", "Herkes için, yaşadığı yerde bir çan."],
      tune: ["Akort", "Boruları ve akort edilecekleri diziyi seçin."],
      rings: ["Çalışlar", "Ne zaman çaldı, rüzgâr ne kadar sertti."],
      night: ["Gece", "Onunla uyuyakalmak için sessiz saatler."],
    },
  },
  sepetim: {
    summary: "Kişisel enflasyonunuz: fişi tarayın, gerçekten aldığınız ürünlerin fiyatı nasıl değişmiş görün.",
    chapters: {
      summary: ["Özet", "Sepetiniz, önceki aylarla karşılaştırmalı."],
      scan: ["Fiş tara", "Satırlar telefonda okunur, siz onaylarsınız."],
      product: ["Ürün", "Tek ürünün fiyatı, alışveriş alışveriş."],
      products: ["Ürünler", "Aldığınız her şey ve her birinin ne kadar değiştiği."],
    },
  },
  akrabam: {
    summary: "Türkçede her akrabanın bir adı var. Aile içinde dokunarak ilerleyin; doğru hitabı söyler, sesli de okur.",
    chapters: {
      calc: ["Hesaplayıcı", "Annemin, erkek kardeşinin, eşi: zinciri kurun, hitabı alın."],
      region: ["Yöreler", "Aynı akrabaya ülkenin farklı yerlerinde farklı seslenilir."],
      tree: ["Soy ağacı", "Bütün aile, her birinin hitabıyla."],
      learn: ["Öğren", "Kim kimdir, kısa dersler."],
      quiz: ["Test", "Aklınızda ne kaldığını görmek için birkaç soru."],
    },
  },
  kirakanit: {
    summary: "Kiracının ve ev sahibinin birlikte onayladığı teslim tutanağı: oda oda fotoğraf, hasar listesi ve tek PDF.",
    chapters: {
      report: ["Tutanak", "Ev oda oda, kayda geçmesi gerekenlerle."],
      capture: ["Çekim", "Bir noktayı çekin, odasının altına yerleşir."],
      compare: ["Karşılaştır", "Giriş ve çıkış yan yana."],
      approve: ["Onay", "İki taraf da onaylar, tutanak PDF olur."],
    },
  },
  sesver: {
    summary: "Geliştirme aşamasında, depremler için sesli işaret: bir telefon ses deseni gönderir, öteki onu dinler. İnternet gerekmez.",
    chapters: {
      prep: ["Hazırlık", "Ses, pil ve izinler önceden denetlenir."],
      beacon: ["İşaret", "Telefon kendi ses desenini tekrarlar."],
      listen: ["Dinle", "Başka bir telefon deseni gürültünün içinden seçer."],
      near: ["Sinyal", "Durduğunuz yerde ne kadar güçlü."],
      map: ["Güç haritası", "Çevredeki ölçümler tek haritada."],
    },
  },
  liftgenius: {
    summary: "Kişisel antrenörler için müşteri takibi: üyeler ve paketleri, günün seansları, gelişim grafikleri ve ayın geliri.",
    chapters: {
      home: ["Ana sayfa", "Bu ayın geliri, bugünün seansları ve haftanın özeti."],
      clients: ["Üyeler", "Her üye, hedefi ve paketinde kalan seanslarla."],
      client: ["Üye profili", "İletişim, vücut ölçüleri ve kilo eğrisi bir dokunuşta."],
      calendar: ["Takvim", "Günün seansları; birini başlatın ya da tamamlandı deyin."],
      profile: ["Profil", "Salon, ekip ve uygulama ayarları."],
    },
  },
  vakti: {
    summary: "Günde bir sakin kart, sağlıklı yaşam ve ebeveynlik üzerine: ne yapmalı, ne zaman ve neden. Ücretsiz, reklamsız, tamamen çevrimdışı.",
    chapters: {
      feed: ["Akış", "Her seferinde tek kart; sonraki için kaydırın."],
      detail: ["Öneri", "Alışkanlık nereden geliyor, nasıl yapılır ve ilginç bir bilgi."],
      browse: ["Göz at", "Altı sağlıklı yaşam konusu, her birinin kendi resmi var."],
      favorites: ["Favoriler", "Karttaki kalbe dokunun, burada dursun."],
      settings: ["Ayarlar", "Günlük seri, dil, tema ve nazik bir hatırlatma."],
    },
  },
  rafca: {
    summary: "Kitaplığın fotoğrafını çekin, bütün kitaplar saniyeler içinde kataloglansın: su terazili çekim, perspektif düzeltme ve cihazda metin okuma.",
    chapters: {
      library: ["Kitaplık", "Her raftaki her kitap, okunduğu sırt görüntüsüyle."],
      scan: ["Raf tara", "Su terazisi çekimden önce telefonu düz tutar."],
      results: ["Sırtlar", "Her sırt kesilir, telefonda okunur ve bir kitapla eşleşir."],
      book: ["Kitap", "Sırt görüntüsü, renkleri ve kitabın raftaki yeri."],
    },
  },
  echomap: {
    summary: "Hayatınızın ses haritası: bir yerin sesini kaydedin, olduğu yere iğneleyin ve yıllar sonra yeniden dinleyin.",
    chapters: {
      map: ["Harita", "Her yankı kaydedildiği yerde parlar."],
      record: ["Kaydet", "Mikrofonu basılı tutun, yerin sesini yakalayın."],
      save: ["Sakla", "Bir başlık ve hatırlatacak bir satır ekleyin."],
      timeline: ["Zaman çizgisi", "Yankılarınız yıl yıl, en eski anılara kadar."],
    },
  },
};
