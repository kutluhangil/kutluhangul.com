import type { ReactNode } from "react";
import { POSTS_TR } from "@/data/posts.tr";
import type { Lang } from "@/lib/i18n";

/** Notes on the blog page, newest first. A post with only an excerpt shows "full story soon". */
export type Post = {
  id: number;
  title: string;
  excerpt: ReactNode;
  category: "Dev" | "Notes";
  date: string;
  /** Minutes. */
  readTime: number;
  published: boolean;
};

const posts: Post[] = [
  {
    id: 0,
    title: "Successfully Completed the Full Stack Developer Program at GoIT",
    excerpt: (
      <div className="space-y-4">
        <p>After 10 months of intensive learning, I've successfully completed the Full Stack Developer program at GoIT.</p>
        <p>This journey included 700+ hours of training, covering both frontend and backend development in depth.</p>
        <p>During the program, I worked with:</p>
        <ul>
          <li>HTML5 & CSS3</li>
          <li>JavaScript (ES6+)</li>
          <li>React (Hooks, Router, Redux Toolkit)</li>
          <li>Node.js & Express</li>
          <li>MongoDB</li>
          <li>TypeScript</li>
          <li>REST APIs</li>
        </ul>
        <p>I completed 36+ technical assignments and 4 team projects. The final project was a comprehensive team project that brought together everything we learned throughout the program.</p>
        <p>Breakdown of the learning process:</p>
        <ul>
          <li>HTML & CSS → 120 hours (6 assignments)</li>
          <li>JavaScript → 234 hours (12 assignments)</li>
          <li>React → 135 hours (8 assignments)</li>
          <li>Node.js → 155 hours (7 assignments)</li>
          <li>TypeScript → 25 hours (3 assignments)</li>
        </ul>
        <p>I successfully passed all exams and earned this certificate.</p>
        <p>In addition to the program, I also developed 8 personal projects during this period, which I'll be sharing gradually.</p>
        <p>You can check my work here:<br />
          🔗 <a href="https://github.com/kutluhangil" className="site-link">https://github.com/kutluhangil</a><br />
          🔗 <a href="https://www.kutluhangul.com/" className="site-link">https://www.kutluhangul.com/</a>
        </p>
        <p>(My portfolio website is also one of the projects I built — you can explore my work there in detail.)</p>
        <p>Throughout this journey, I also improved my English by completing additional training focused on understanding and using technical terms in software development.</p>
        <p>It wasn't always easy, but seeing my progress step by step and building real projects made it all worth it.</p>
        <p>This is just the beginning — I'm excited for what's next 🚀</p>
        <p>Finally, I would like to thank the entire GoIT team for their support throughout this journey. Special thanks to Sena for her continuous guidance and support 🙏</p>
      </div>
    ),
    category: "Dev",
    date: "2026-04-16",
    readTime: 4,
    published: true,
  },
  {
    id: 1,
    title: "From Operations to Code: My Career Transition Story",
    excerpt:
      "After 8+ years in hospitality and logistics, making the decision to pivot into software development was the most deliberate — and terrifying — choice I've made. Here's what I learned.",
    category: "Notes",
    date: "2025-03-15",
    readTime: 5,
    published: true,
  },
  {
    id: 2,
    title: "Building Cinemania: Lessons from My First Team Project",
    excerpt:
      "Working in a team of 5 across different timezones taught me more about real-world development than any solo project. Here's a breakdown of our workflow, decisions, and the bugs that haunted us.",
    category: "Dev",
    date: "2025-02-28",
    readTime: 8,
    published: true,
  },
  {
    id: 3,
    title: "The 'Now' Page Philosophy",
    excerpt:
      "Derek Sivers' concept of a '/now' page is deceptively simple but surprisingly powerful. It forces you to articulate what you're actually focused on — not just what you want people to think you're doing.",
    category: "Notes",
    date: "2025-01-10",
    readTime: 3,
    published: true,
  },
  {
    id: 4,
    title: "CSS Architecture: Why I Stopped Fighting with Specificity",
    excerpt:
      "After months of specificity wars and !important abuse, I finally sat down with BEM, CSS Modules, and utility-first methodologies. Here's what actually stuck and why.",
    category: "Dev",
    date: "2024-12-05",
    readTime: 4,
    published: true,
  },
  {
    id: 5,
    title: "Understanding React Query: No More useEffect for Data Fetching",
    excerpt:
      "I resisted using React Query for months. Once I understood what it was actually solving — server state vs. client state — I couldn't imagine going back to manual fetch + useEffect patterns.",
    category: "Dev",
    date: "2024-11-20",
    readTime: 6,
    published: true,
  },
  {
    id: 6,
    title: "On Vibecoding: When Intuition Meets Engineering",
    excerpt:
      "There's a moment in development where you're no longer just following a tutorial or copying a pattern — you're feeling your way through the problem. I call this vibecoding, and it's worth cultivating.",
    category: "Dev",
    date: "2024-10-14",
    readTime: 5,
    published: true,
  },
];

const published = posts.filter((p) => p.published);

export const POSTS: Record<Lang, Post[]> = {
  en: published,
  tr: published.map((p) => ({ ...p, ...POSTS_TR[p.id] })),
};
