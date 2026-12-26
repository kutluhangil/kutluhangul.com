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
| 1 | Menü (üzerine gelince ikon çizilir), GitHub, LinkedIn, TR/EN, tema düğmesi | solda cam hap | düz satır |
| 2 | Hero + uygulamalar (`#apps`) | kara deliğin önünde cam pencere + telefon | gün batımı üstünde pencere + telefon |
| 3 | Ne yapıyorum | 4×2 ızgara | üç ikon |
| 4 | Siteler (`#work`) | kart destesi, 6 site | aynı |
| 5 | Hakkımda (`#about`) | noktalı küre + yol | aynı |
| 6 | Notlar | liste | liste |
| 7 | LinkedIn (`#linkedin`) | Elfsight akışı, koyu kartlar | aynı, açık kartlar |
| 8 | İletişim (`#contact`) | kara delik | gün batımı paneli |
| 9 | Alt bilgi | dört bağlantı kutusu, mor ufukta uygulama ikonları | aynı, gün batımında ikonlar |

Bütün repolar ana sayfadan `/work` sayfasına taşınır; eski `/#files` bağlantısı oraya gider.
Sertifika, ekip projeleri ve GitHub etkinliği `/about` sayfasına taşınır.

## Fazlar (hepsi bitti, 2026-12-27)

1. **Uygulamalar:** yeni kopyalar, Burnrate, liste verisi.
2. **Tema temeli:** renk ve yazı değişkenleri, tema düğmesi, Orange'ın kaldırılması, iç sayfalar.
3. **Hero + uygulama sahnesi:** iki temada pencere ve telefon.
4. **Ana sayfanın kalanı:** bölümler, `/work`, `/about`.
5. **Temizlik ve kontrol:** eski dosyalar, README, tema testi, telefon ve hız kontrolü, yayın.
6. **İki dil:** İngilizce `/`, Türkçe `/tr`; metinler `content.en.ts` ve `content.tr.ts` içinde, tip ikisini eşit tutar.
7. **Menü, geçiş, alt bilgi, LinkedIn:** logo kalktı; koyuya geçişte kara delik, açığa geçişte gün doğumu.

`main`'e giden her commit yayına çıkabildiği için her faz tek başına çalışan bir site bırakır.
