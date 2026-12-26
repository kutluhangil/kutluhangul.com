# Uygulamalar bölümü (`#apps`)

Hero'daki karakalem çizim kaldırıldı (2026-12-01). Yerine GitHub'daki uygulamalar (web sitesi olmayanlar) geldi. İlk sürümde pencerede ekran görüntüleri vardı; "çakma duruyor" geri bildirimiyle (2026-12-01) her uygulama Perde sitesindeki tur gibi **tıklanabilir, çalışan bir kopya** oldu.

## Yapı

- **Hero'nun sağ yarısı:** `HeroAppIndex`. İçindekiler sayfası gibi bir uygulama listesi; bir satıra tıklanınca o uygulama aşağıda açılır. Seçimi `lib/app-pick.ts` paylaşır.
- **`AppsSection`:** Üstte uygulama sekmeleri, ortada tek pencere (`components/apps/AppStage.tsx`), altında bölüm kapsülü (`‹ ▶ başlık n/N ›`), platform seçici ve Perde'deki gibi bölüm ikonlarından oluşan bir dock.
  - Bölümler kendiliğinden ilerler; kopyanın içine tıklanınca tur durur. Son bölümden sonra sıradaki uygulamaya geçilir.
- **Pencere:** Her kopya bir iframe'dir (`client/public/apps/<slug>/`). Masaüstü kopyalar 1200×750, telefon kopyaları 390×844 için çizilir ve kutuya ölçeklenir. Telefonun durum çubuğunu, çentiğini ya da kamera deliğini pencere çizer.
  - Uygulama değişince çerçeve yaylı bir animasyonla biçim değiştirir (Mac penceresi ↔ telefon). Yeni kopya yüklenince blueprint ızgarasından yukarıdan aşağı açılır, önünden kehribar bir tarama çizgisi geçer.
  - Dar ekranda `fluid` kopya (Perde) kendi dar düzenleriyle tam boy açılır; diğer masaüstü kopyalar küçültülür.

## Bölümler kopyaya nasıl ulaşır

- **Mesaj:** `{ appTour: 1, perdeTour: 1, chapter, auto }` ve `{ os }`. Kopyalar `_kit/tour.js` ile karşılar; yeni telefon kopyaları ortak ekran, sekme çubuğu ve panel stillerini `_kit/phone.css` ve `_kit/phone.js` dosyalarından alır; Perde'nin turu kendi `perdeTour` protokolünü dinler.
- **Hash:** SubSense'in kendi yönlendiricisi (`#/subs`, `#/calendar`…).
- **Tıklama:** Pulse mesaj almaz; bölüm, aynı kökenli iframe'in içinde düğmeye tıklar (`act`).

## Kopyalar

| Uygulama | Kaynak |
|---|---|
| Perde | Perde reposundaki `site/public/tour` (sitenin kendi turu), olduğu gibi kopyalandı |
| Pulse | Pulse reposundaki `site/dist/tour` ve `_astro` dosyaları; yollar `/apps/pulse/` olarak yeniden yazıldı |
| Burnrate | Burnrate reposundaki `site/public/tour`, olduğu gibi kopyalandı (eski adı UsageAI Bar; QuotaDeck bu uygulamayla birleşti) |
| SubSense | Gerçek web uygulaması (`apps/web`), örnek veriyle, hesapsız derlendi |
| Vakti | Elle kopya; uygulamanın kendi ipuçları (`tips.json`), suluboya kartları ve Fraunces fontu |
| LiftGenius, PriceSpawn, Echo Map, Rafça, Hafızamda, Rainwend, Farchime, Sepetim, Akrabam, KiraKanıt, Ses Ver | Elle kopya; renk ve fontlar uygulamanın token dosyalarından, ekranlar uygulama görüntülerinden |
| Lunula | Elle kopya; uygulamanın tasarım stüdyosundan (`docs/design/lunula-v25-craft-studio.html`) |
| ScreenDrop | Elle kopya; dalga uygulamanın `Ripple.metal` shader'ının WebGL'e taşınmış hali |

SubSense derlemesi reposuna dokunmadan geçici bir klasörde yapıldı: girişe örnek veriyi açan küçük bir dosya (`src/tour.tsx`) eklenip `vite build --base /apps/subsense/` çalıştırıldı. Uygulama güncellenince aynı adımla yeniden derlenir.

## Listede olmayanlar

- KahveOrman Flutter: kurs projesi.
- PopcornTrakt: asıl yüzü web.
- Stark-Tower: yerel bir panel.
- Fork'lar.
