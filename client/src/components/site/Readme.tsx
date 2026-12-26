import Markdown, { defaultUrlTransform, type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import rehypeSanitize, { defaultSchema } from "rehype-sanitize";
import { GITHUB_USER } from "@/lib/projects";
import { cn } from "@/lib/utils";

// GitHub's own allowlist, plus the bits READMEs here lean on: centred blocks, sized images, <picture>.
const schema = {
  ...defaultSchema,
  tagNames: [...(defaultSchema.tagNames ?? []), "picture", "source"],
  attributes: {
    ...defaultSchema.attributes,
    "*": [...(defaultSchema.attributes?.["*"] ?? []), "align"],
    img: [...(defaultSchema.attributes?.img ?? []), "width", "height", "loading"],
    source: ["srcSet", "media", "type"],
  },
};

const RAW_FILE = /^https:\/\/(?:raw\.githubusercontent\.com\/([^/]+)\/([^/]+)\/([^/]+)|github\.com\/([^/]+)\/([^/]+)\/(?:raw|blob)\/([^/]+))\/(.+?)(?:\?raw=true)?$/;

/**
 * Relative links point into the repo on GitHub; images go through jsDelivr, which serves SVGs with
 * an image type (raw.githubusercontent.com sends them as text, and browsers refuse to draw them).
 */
function urlResolver(repo: string, branch: string) {
  const cdn = (user: string, name: string, ref: string, path: string) => `https://cdn.jsdelivr.net/gh/${user}/${name}@${ref}/${path}`;

  return (url: string, key: string) => {
    const safe = defaultUrlTransform(url);
    if (!safe || safe.startsWith("#") || safe.startsWith("mailto:")) return safe;

    const raw = RAW_FILE.exec(safe);
    if (raw && key !== "href") {
      const [, u1, n1, r1, u2, n2, r2, path] = raw;
      return cdn(u1 ?? u2, n1 ?? n2, r1 ?? r2, path);
    }
    if (/^[a-z][a-z0-9+.-]*:|^\/\//i.test(safe)) return safe;

    const path = safe.replace(/^\.?\//, "");
    return key === "src" || key === "srcSet"
      ? cdn(GITHUB_USER, repo, branch, path)
      : `https://github.com/${GITHUB_USER}/${repo}/blob/${branch}/${path}`;
  };
}

const components: Components = {
  h1: ({ children }) => <h2 className="mt-12 mb-4 text-2xl font-bold tracking-[-0.01em] first:mt-0">{children}</h2>,
  h2: ({ children }) => <h3 className="mt-12 mb-4 border-b border-site-line pb-2 text-xl font-bold first:mt-0">{children}</h3>,
  h3: ({ children }) => <h4 className="mt-8 mb-3 text-lg font-bold">{children}</h4>,
  h4: ({ children }) => <h5 className="site-eyebrow mt-6 mb-2">{children}</h5>,
  p: ({ children, ...rest }) => (
    <p className={cn("my-4 leading-[1.95] text-site-muted [&_img]:inline-block [&_img]:align-middle", centred(rest))}>{children}</p>
  ),
  div: ({ children, ...rest }) => <div className={centred(rest)}>{children}</div>,
  a: ({ children, href }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="site-link">
      {children}
    </a>
  ),
  ul: ({ children }) => <ul className="my-4 list-disc space-y-1.5 pl-6 text-site-muted marker:text-site-faint">{children}</ul>,
  ol: ({ children }) => <ol className="my-4 list-decimal space-y-1.5 pl-6 text-site-muted marker:text-site-faint">{children}</ol>,
  li: ({ children }) => <li className="leading-[1.85]">{children}</li>,
  strong: ({ children }) => <strong className="font-bold text-site-ink">{children}</strong>,
  code: ({ children, className }) =>
    className?.includes("language-") ? (
      <code className="text-[13px] text-[#f4f0ff]">{children}</code>
    ) : (
      <code className="rounded bg-site-ink/[0.07] px-1.5 py-0.5 text-[0.88em] text-site-ink">{children}</code>
    ),
  pre: ({ children }) => <pre className="my-5 overflow-x-auto rounded-xl border border-white/10 bg-[#15121f] p-5 leading-relaxed text-[#f4f0ff]">{children}</pre>,
  blockquote: ({ children }) => <blockquote className="my-5 border-l-2 border-site-mark pl-5 text-site-muted italic">{children}</blockquote>,
  img: ({ src, alt, width }) => (
    <img src={src} alt={alt ?? ""} width={width} loading="lazy" decoding="async" className="my-2 inline-block h-auto max-w-full rounded-md" />
  ),
  hr: () => <hr className="my-10 border-site-line" />,
  table: ({ children }) => (
    <div className="my-6 overflow-x-auto">
      <table className="w-full border-collapse text-sm">{children}</table>
    </div>
  ),
  th: ({ children }) => <th className="border-b border-site-ink px-3 py-2 text-left font-bold">{children}</th>,
  td: ({ children }) => <td className="border-b border-site-line px-3 py-2 align-top text-site-muted">{children}</td>,
  details: ({ children }) => <details className="my-4 rounded-lg border border-site-line px-4 py-3 text-site-muted">{children}</details>,
  summary: ({ children }) => <summary className="cursor-pointer font-bold text-site-ink">{children}</summary>,
};

function centred(props: object) {
  return (props as { align?: string }).align === "center" ? "text-center [&_img]:mx-auto" : undefined;
}

export function Readme({ markdown, repo, branch }: { markdown: string; repo: string; branch: string }) {
  const resolve = urlResolver(repo, branch);
  // srcset is not one of the attributes react-markdown runs through urlTransform
  const source: Components["source"] = ({ srcSet, media, type }) => (
    <source srcSet={srcSet?.split(",").map((part) => part.trim().replace(/^\S+/, (u) => resolve(u, "srcSet"))).join(", ")} media={media} type={type} />
  );

  return (
    <div className="readme text-[15px] break-words">
      <Markdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw, [rehypeSanitize, schema]]}
        urlTransform={resolve}
        components={{ ...components, source }}
      >
        {markdown}
      </Markdown>
    </div>
  );
}
