# İki tema: koyu "Reflect", açık "Readwise" (2026-12-26)

Notebook ve Orange temalarının yerine geçer. İki tema aynı içeriği iki ayrı tasarımla gösterir:

- **Koyu:** Reflect'in düzeni. `#030014` zemin, mor ışıma, kara delik, cam çerçeveli pencere, Inter + geometrik başlık.
- **Açık:** Readwise'ın düzeni. `#fbf9f3` zemin, gün batımı renkleri, sarı fosfor vurgu, Source Serif 4 başlık + Albert Sans gövde.

Kaynak: 21st.dev'deki yakalanmış bölümler (13 + 11). Düzen, ölçü, renk ve hareket oradan alınır.
Markaların logosu, ürün görseli, videosu, kitap kapağı, kullanıcı yorumu ve ücretli yazı tipi (Aeonik) alınmaz;
kara delik ve gün batımı zemini bu repoda çizilir. Dışarıdan görsel bağlantısı verilmez.

## Ana sayfa (kısa)

| Sıra | İçerik | Koyu | Açık |
|---|---|---|---|
| 1 | Menü + tema düğmesi | ortada cam hap | düz satır |
| 2 | Hero + uygulamalar (`#apps`) | kara deliğin önünde cam pencere + telefon | gün batımı üstünde pencere + telefon |
| 3 | Ne yapıyorum | 4×2 ızgara | üç ikon |
| 4 | Siteler (`#work`) | kart destesi, 6 site | aynı |
| 5 | Hakkımda (`#about`) | noktalı küre + yol | aynı |
| 6 | İletişim (`#contact`) | kara delik | gün batımı paneli |
| 7 | Alt bilgi | sütunlu | sütunlu |

Bütün repolar ana sayfadan `/work` sayfasına taşınır; eski `/#files` bağlantısı oraya gider.
Sertifika, ekip projeleri ve GitHub etkinliği `/about` sayfasına taşınır.

## Fazlar (hepsi bitti, 2026-12-27)

1. **Uygulamalar:** yeni kopyalar, Burnrate, liste verisi.
2. **Tema temeli:** renk ve yazı değişkenleri, tema düğmesi, Orange'ın kaldırılması, iç sayfalar.
3. **Hero + uygulama sahnesi:** iki temada pencere ve telefon.
4. **Ana sayfanın kalanı:** bölümler, `/work`, `/about`.
5. **Temizlik ve kontrol:** eski dosyalar, README, tema testi, telefon ve hız kontrolü, yayın.

`main`'e giden her commit yayına çıkabildiği için her faz tek başına çalışan bir site bırakır.
