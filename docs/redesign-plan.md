# kutluhangul.com — "Notebook" yeniden tasarım planı

Eski "Grand Hotel" temasının yerine defter/kâğıt teması gelir: Courier Prime, kâğıt dokusu,
çizgili nav, fosforlu kalem vurgusu, karakalem portre ve mühür. Projeler GitHub'dan otomatik
gelen, kaydırınca üst üste dizilen bir site destesiyle (ProjectDeck) gösterilir.

Yığın aynı kalır: Vite + React 18 + Tailwind 3 + shadcn yapısı (`client/src/components/ui`),
Vercel'de yayın (`api/` serverless fonksiyonları).

## Veri akışı (projeler)

```
GitHub (kutluhangil, public, fork değil, homepage dolu)
   │
   ├─ api/projects.ts ........ canlı, CDN önbellekli (30 dk) GitHub vekili
   │                           → yeni repo + homepage eklenince en geç ~30 dk'da sitede
   │
   ├─ api/repo.ts ............ proje dosyası ayrıntısı (README, diller, commit'ler), 1 sa önbellek
   │
   ├─ script/sync-projects.ts  her `npm run build`'de çalışır (hata verirse eski veriyle devam)
   │     ├─ client/src/data/projects.snapshot.json  ilk boya + yedek veri
   │     ├─ client/public/files/<slug>.json         ayrıntı yedeği (token varsa)
   │     ├─ client/public/sitemap.xml
   │     └─ --snap: client/public/projects/<slug>.webp + <slug>.m.webp
   │
   └─ deploy/shots (macmini-server) her gece → shots.kutluhangil.dev/index.json + WebP
```

- Kural: GitHub tek kaynak. Repo açıklaması = kart özeti, homepage = site linki,
  dil = vurgu rengi, topics/yıldız/lisans = teknik bilgi.
- `client/src/data/projects.overrides.ts`: gizle, öne çıkar (sıra), ad/link düzelt.
- Görüntüsü henüz alınmamış yeni site geçici olarak microlink ekran görüntüsüyle görünür.

## Fazlar (hepsi tamam, 2026-12-01)

### Faz 1 — Hero + proje destesi + otomatik senkron ✅
- `components/ui/henry.tsx` (hero), `components/ui/scroll-stacking-cards.tsx` (deste)
- Hero'nun sağ yarısı uygulama dizini (`HeroAppIndex`); karakalem çizim ve mühür 2026-12-01'de kaldırıldı, yerine uygulama turu geldi (`docs/apps-plan.md`)

### Faz 2 — Proje dosyaları ✅
- Ana sayfada `#files`: tüm açık repolar; arama, canlı/yalnız kod ve dil filtresi, sıralama
- `/work/:slug`: GitHub linki, amaç, durum, tarih, lisans, yıldız, topic, dil çubuğu,
  README (sanitize edilmiş HTML, görseller jsDelivr'dan), son commit'ler
- `api/repo.ts` canlı ayrıntı (1 sa önbellek); yedeği `public/files/<slug>.json` (senkronda yazılır)

### Faz 3 — Kalan ana sayfa bölümleri ✅
- Hakkımda + yol haritası + GoIT ekip projeleri, araç kutusu, sertifika, notlar, iletişim formu (Web3Forms)
- Eski otel bileşenleri silindi

### Faz 4 — İkincil sayfalar + otomatik ekran görüntüsü ✅
- `/blog`, `/now`, `/uses`, 404 defter temasında; `/workshop*` → proje dosyalarına yönlenir
- Otel teması (DayNight, Navigation, Grain, Fraunces vb.) ve kullanılmayan veritabanı katmanı kaldırıldı
- `deploy/shots`: `macmini-server`'da Docker, her gece 03:30 tüm siteleri masaüstü + telefon çeker,
  `https://shots.kutluhangil.dev` (Cloudflare Tunnel `shots`) üzerinden `index.json` + WebP sunar
- Site önce sunucu görüntüsünü, yoksa build'deki kopyayı, o da yoksa microlink'i kullanır
- 3B/WebGL siteler GPU'suz sunucuda zaman aşımına düşebilir; o zaman build'deki kopya kalır

### Faz 5 — Yayın ✅
- OG görseli `public/og-image.png`, sitemap her build'de tüm proje dosyalarıyla yeniden yazılır
- Ana paket 220 → 170 KB gzip (form kütüphaneleri ve drizzle istemciden çıktı)
- Vercel projesi `my-journey-portfolio` (www.kutluhangul.com)

## Komutlar

```bash
npm run projects:sync          # GitHub'dan veriyi çek, snapshot yaz
npm run projects:snap          # + eksik/eskiyen ekran görüntülerini al
npm run projects:snap -- --force   # tüm görüntüleri yeniden al
deploy/shots/deploy.sh         # sunucudaki ekran görüntüsü işini kur/güncelle
deploy/shots/deploy.sh --now   # + hemen bir tur çek
```
