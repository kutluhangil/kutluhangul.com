import type { ReactNode } from "react";

/** The Turkish words for posts.tsx, by post id. */
export const POSTS_TR: Record<number, { title: string; excerpt: ReactNode }> = {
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
