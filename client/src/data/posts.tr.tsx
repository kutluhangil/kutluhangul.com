import type { ReactNode } from "react";

/** The Turkish words for posts.tsx, by post id. */
export const POSTS_TR: Record<number, { title: string; excerpt: ReactNode }> = {
  105: {
    title: "Tek portfolyoyu iki ayrı dünya gibi tasarlamak (ve 18 çalışan uygulama kopyası)",
    excerpt: (
      <div className="space-y-4">
        <p>Çoğu koyu tema yalnızca renkleri tersine çevirir. Bu siteyi baştan tasarlarken tema değiştirmenin bütün metinleri ve projeleri aynı tutarak bambaşka bir odaya geçmek gibi hissettirmesini istedim.</p>
        <p>Açık tema sıcak editöryal kâğıt, serif başlıklar ve sarı fosforlu kalem çizgisi; koyu tema ise derin uzay, mor cam yüzeyler, sade geometrik yazı tipi ve hero’nun arkasından doğan gerçek zamanlı WebGL kara delik oldu.</p>
        <p>Asıl mühendislik tarafı uygulama vitriniydi. Ekran görüntüleri bir masaüstü ya da mobil uygulamanın hissini hiçbir zaman tam anlatmıyor; o yüzden 18 uygulamanın tamamını aynı alan adında çalışan etkileşimli kopyalar olarak gömdüm. Masaüstü uygulamalar pencerede, telefon uygulamaları hemen yanındaki telefon çerçevesinde açılıyor ve ilk yüklemeyi yavaşlatmamak için ancak sayfa yerleştikten sonra yükleniyor.</p>
        <p>Yol boyunca canımı sıkan birkaç ders:</p>
        <ul>
          <li>GPU’suz Linux sunucuda WebGL sitelerinin ekran görüntüsünü almak aynı tarayıcı bağlamındaki sonraki çekimleri de bozuyordu; bu yüzden ağır 3B sahneler doğrulanmış yerel görüntülerle korunuyor.</li>
          <li>Yeni bir yayın eski JavaScript dosyalarını değiştirdiğinde açık kalan sekmelerde sayfa geçişi boş ekrana düşüyordu; artık site bayat dosyayı yakalayıp kendini bir kez temizce yeniliyor.</li>
          <li>İngilizceyi <code>/</code>, Türkçeyi <code>/tr</code> altında aynı tipli sözlükle tutmak, eksik bir çevirinin derlemeden geçmesini imkânsız kılıyor.</li>
        </ul>
      </div>
    ),
  },
  104: {
    title: "Tek başına 18 uygulama çıkarmak: menü çubuğundan yerel mobile",
    excerpt: (
      <div className="space-y-4">
        <p>Vitrindeki uygulamaların neredeyse hepsi kendi masamda ya da telefonumda çözmek istediğim küçük bir sıkıntıdan doğdu. Tek başıma, faz faz planlayıp ilerleyince o küçük fikirler 18 masaüstü ve mobil ürüne dönüştü.</p>
        <ul>
          <li><strong>Burnrate</strong> — Claude Code, Codex ve Antigravity’nin yerel kayıtlarını okuyan tek bir Go çekirdeği; üstünde macOS’ta yerel SwiftUI, Linux’ta GTK 4 ve Windows’ta Wails v3 arayüzüyle prompt’ları hiçbir yere göndermeden gerçek token ve maliyet takibi.</li>
          <li><strong>Perde</strong> — Harici diskteki film arşivini 4K HDR oynatma, çift altyazı ve dosya özetiyle eşleşen Türkçe altyazıyla Apple TV tadında bir macOS 26 Liquid Glass sinemasına çevirdi; şimdi App Store incelemesinde.</li>
          <li><strong>PriceSpawn, Hafızamda ve Farchime</strong> — Türkiye oyun mağazası fiyat takibi, dil sınavları için FSRS aralıklı tekrar ve özlediğiniz birinin şehrindeki gerçek rüzgârla çalan rüzgâr çanı; yerel SwiftUI, Kotlin Compose ve Flutter ile.</li>
        </ul>
        <p>En büyük sıçrama yeni çerçeve öğrenmek değil, son %10’a ciddiyetle eğilmek oldu: Apple notarization, sandbox dosya izinleri, Mac’ten Windows kurulum paketi derlemek ve bir menü çubuğu animasyonunun boştaki CPU kullanımını %20’den sıfıra yakın çekmek.</p>
      </div>
    ),
  },
  103: {
    title: "Herhangi bir dersten fazlasını öğreten beş gerçek hata",
    excerpt: (
      <div className="space-y-4">
        <p>Web siteleri, yerel uygulamalar ve Docker servisleri yayınlarken saatlerimi alan sinsi hataları bir defterde toplamaya başladım. İçlerinden beşi çalışma biçimimi kalıcı olarak değiştirdi:</p>
        <ul>
          <li><strong>Docker’da zombi Chrome süreçleri:</strong> Konteynerde <code>init: true</code> olmadan başsız Playwright çalıştırmak yüzlerce ölü süreç biriktiriyordu, çünkü PID 1 alt süreçleri toplamıyordu. Compose’a tek satır ekleyince sayı sıfıra indi.</li>
          <li><strong>Cloudflare Tunnel arkasında hız sınırı:</strong> <code>X-Forwarded-For</code> başlığına güvenmek sınırları aşmaya açıktı; istemci IP’si için <code>CF-Connecting-IP</code>’ye geçince açık kapandı.</li>
          <li><strong>Açık temada kaybolan Three.js parıltısı:</strong> <code>AdditiveBlending</code> siyah zeminde harika görünürken krem kâğıtta tamamen görünmez oluyor; açık temada <code>NormalBlending</code> şart.</li>
          <li><strong>Sentetik testi geçen ama tıklamayı yutan katmanlar:</strong> Bir dekoratif katman gerçek fare tıklamalarını engellerken Playwright’ın <code>.click()</code> komutu geçiyordu. <code>elementFromPoint</code> kontrolü bunu anında yakalıyor.</li>
          <li><strong>Küçük fazlar büyük yeniden yazımları yener:</strong> Tek seferde dev değişiklik yaptığımda gerileme çıktı; işi küçük, testli fazlara bölmek hem hızı hem sakinliği artırdı.</li>
        </ul>
      </div>
    ),
  },
  102: {
    title: "2012 model bir Mac mini’yi kendi ev bulutuma çevirmek",
    excerpt: (
      <div className="space-y-4">
        <p>PriceSpawn’ın gece çalışan fiyat taramaları 3.000 dakikalık GitHub Actions kotasını tüketip yan projelerin bulut faturaları kabarmaya başlayınca, 2012 model Intel i7 (16 GB RAM) bir Mac mini’ye ekransız Ubuntu Server 24.04 LTS kurdum.</p>
        <p>Bugün o sessiz alüminyum kutu neredeyse bütün arka uç servislerimi, zamanlanmış görevlerimi ve bu portfolyonun gece çalışan Playwright ekran görüntüsü servisini Docker içinde taşıyor.</p>
        <p>Düzeni sade ve güvenli tutan üç kural var:</p>
        <ul>
          <li><strong>Modemde sıfır açık port:</strong> Dışarıya açılan her site ve API yalnızca Cloudflare Tunnel üzerinden <code>*.kutluhangil.dev</code> adresinden çıkar.</li>
          <li><strong>Özel yönetim ağı:</strong> SSH, Portainer ve Cockpit yalnızca Tailscale üzerinden erişilir; açık internete hiç açılmaz.</li>
          <li><strong>Canlı görünürlük:</strong> Menü çubuğundan işlemci, sıcaklık, fan devri, sağlık puanı ve Docker kayıtlarını tek bakışta görmek için kendi küçük Go ajanımı ve SwiftUI / GTK 4 istemcim <strong>Pulse</strong>’ı yazdım.</li>
        </ul>
        <p>Kendi küçük, öngörülebilir Linux kutunu işletmek bana ağ, konteyner ve yayın konusunda aylarca bulut paneli tıklamaktan çok daha fazlasını öğretti.</p>
      </div>
    ),
  },
  101: {
    title: "Bütün yapay zekâ kod araçlarına ortak bir ikinci beyin kurmak",
    excerpt: (
      <div className="space-y-4">
        <p>Tek başıma onlarca repoda Claude Code, Codex ve Antigravity arasında gidip gelirken asıl darboğaz kod yazmak değil, üç hafta önce bir kararı <em>neden</em> verdiğimi hatırlamak oldu.</p>
        <p>Bunun için kendi kendini derleyen yerel bir Obsidian bilgi tabanı kurdum: <strong>Neural-Vault</strong>. Biten her kodlama oturumu arka planda proje durumuna, mimari kararlara ve çıkarılan derslere dönüştürülüyor; üstelik otomatik sır filtresi sayesinde anahtar, parola veya kişisel veri kasaya hiç girmiyor.</p>
        <p>Bütün notlar yerel SQLite FTS5 + vektör aramasıyla dizinleniyor ve MCP üzerinden bütün araçlara açılıyor. Böylece yarın hangi ajanı açarsam açayım dünkü hafızamla ve proje bağlamımla kaldığı yerden devam ediyor.</p>
        <p>Yapay zekâ ajanlarıyla çalışmak, kendi geçmişini her oturumda baştan anlatmayı bırakıp onlara temiz, derlenmiş bir hafıza verdiğinde bambaşka bir seviyeye çıkıyor.</p>
      </div>
    ),
  },
  0: {
    title: "GoIT Full Stack Developer programını başarıyla tamamladım",
    excerpt: (
      <div className="space-y-4">
        <p>10 aylık yoğun bir eğitimin ardından GoIT’in Full Stack Developer programını başarıyla tamamladım.</p>
        <p>Bu yolculuk, front end ve back end geliştirmeyi derinlemesine işleyen 700 saatin üzerinde eğitim içeriyordu.</p>
        <p>Program boyunca şunlarla çalıştım:</p>
        <ul>
          <li>HTML5 ve CSS3</li>
          <li>JavaScript (ES6+)</li>
          <li>React (Hooks, Router, Redux Toolkit)</li>
          <li>Node.js ve Express</li>
          <li>MongoDB</li>
          <li>TypeScript</li>
          <li>REST API’ler</li>
        </ul>
        <p>36’dan fazla teknik ödev ve 4 takım projesi tamamladım. Bitirme projesi, program boyunca öğrendiğimiz her şeyi bir araya getiren kapsamlı bir takım projesiydi.</p>
        <p>Öğrenme sürecinin dökümü:</p>
        <ul>
          <li>HTML ve CSS → 120 saat (6 ödev)</li>
          <li>JavaScript → 234 saat (12 ödev)</li>
          <li>React → 135 saat (8 ödev)</li>
          <li>Node.js → 155 saat (7 ödev)</li>
          <li>TypeScript → 25 saat (3 ödev)</li>
        </ul>
        <p>Bütün sınavları başarıyla geçtim ve bu sertifikayı aldım.</p>
        <p>Programın yanında bu dönemde 8 kişisel proje de geliştirdim; onları sırayla paylaşacağım.</p>
        <p>
          Çalışmalarıma buradan bakabilirsiniz:
          <br />
          🔗 <a href="https://github.com/kutluhangil" className="site-link">https://github.com/kutluhangil</a>
          <br />
          🔗 <a href="https://www.kutluhangul.com/tr" className="site-link">https://www.kutluhangul.com/tr</a>
        </p>
        <p>(Portfolyo sitem de yaptığım projelerden biri; çalışmalarımı orada ayrıntısıyla inceleyebilirsiniz.)</p>
        <p>Bu yolculukta, yazılımdaki teknik terimleri anlamaya ve kullanmaya odaklanan ek eğitimlerle İngilizcemi de geliştirdim.</p>
        <p>Her zaman kolay değildi ama adım adım ilerlediğimi görmek ve gerçek projeler yapmak hepsine değdi.</p>
        <p>Bu daha başlangıç; sırada ne olduğunu merakla bekliyorum 🚀</p>
        <p>Son olarak, bu yolculuktaki destekleri için bütün GoIT ekibine teşekkür ederim. Sürekli yönlendirmesi ve desteği için Sena’ya ayrıca teşekkürler 🙏</p>
      </div>
    ),
  },
  1: {
    title: "Operasyondan koda: kariyer değişimi hikâyem",
    excerpt: "Konaklama ve lojistikte geçen 8 yılı aşkın sürenin ardından yazılıma geçmek, verdiğim en bilinçli ve en ürkütücü karardı. Öğrendiklerimi burada anlatıyorum.",
  },
  2: {
    title: "Cinemania’yı yapmak: ilk takım projemden dersler",
    excerpt: "Farklı saat dilimlerinde 5 kişilik bir takımla çalışmak, gerçek dünyadaki geliştirme hakkında bana tek başıma yaptığım her projeden fazlasını öğretti. İş akışımız, kararlarımız ve peşimizi bırakmayan hatalar burada.",
  },
  3: {
    title: "“Now” sayfasının felsefesi",
    excerpt: "Derek Sivers’ın “/now” sayfası fikri yanıltıcı derecede basit ama şaşırtıcı derecede güçlü. İnsanların ne yaptığınızı sanmasını istediğinizi değil, gerçekten neye odaklandığınızı söylemeye zorluyor.",
  },
  4: {
    title: "CSS mimarisi: specificity ile savaşmayı neden bıraktım",
    excerpt: "Aylarca süren specificity savaşlarından ve !important suistimalinden sonra nihayet BEM, CSS Modules ve utility-first yaklaşımlarının başına oturdum. Gerçekten işe yarayanlar ve nedenleri burada.",
  },
  5: {
    title: "React Query’yi anlamak: veri çekmek için useEffect’e son",
    excerpt: "React Query kullanmaya aylarca direndim. Aslında neyi çözdüğünü, yani sunucu durumu ile istemci durumu ayrımını anlayınca elle yazılan fetch + useEffect kalıplarına dönmeyi hayal bile edemedim.",
  },
  6: {
    title: "Vibecoding üzerine: sezgi mühendislikle buluşunca",
    excerpt: "Geliştirmede bir an gelir: artık bir dersi izlemiyor ya da bir kalıbı kopyalamıyorsunuz, sorunun içinde sezerek ilerliyorsunuz. Ben buna vibecoding diyorum ve geliştirilmeye değer.",
  },
};
