import { build as esbuild } from "esbuild";
import { build as viteBuild } from "vite";
import { mkdir, readFile, rm, writeFile } from "fs/promises";
import { tr } from "@/data/content.tr";
import { profile } from "@/data/profile";

// server deps to bundle to reduce openat(2) syscalls
// which helps cold start times
const allowlist = [
  "@google/generative-ai",
  "axios",
  "cors",
  "date-fns",
  "express",
  "express-rate-limit",
  "jsonwebtoken",
  "multer",
  "nanoid",
  "nodemailer",
  "openai",
  "stripe",
  "uuid",
  "xlsx",
  "zod",
];

/** /tr gets a page of its own, so a shared Turkish link previews in Turkish before any script runs. */
async function writeTurkishPage() {
  const title = `${profile.name} — ${tr.role}`;
  const page = (await readFile("dist/public/index.html", "utf-8"))
    .replace('<html lang="en">', '<html lang="tr">')
    .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
    .replace(/((?:og|twitter):title" content=")[^"]*/g, `$1${title}`)
    .replace(/((?:name="description|(?:og|twitter):description)" content=")[^"]*/g, `$1${tr.description}`)
    .replace(/(rel="canonical" href="|og:url" content=")[^"]*/g, "$1https://www.kutluhangul.com/tr");
  await mkdir("dist/public/tr", { recursive: true });
  await writeFile("dist/public/tr/index.html", page);
}

async function buildAll() {
  await rm("dist", { recursive: true, force: true });

  console.log("building client...");
  await viteBuild();
  await writeTurkishPage();

  console.log("building server...");
  const pkg = JSON.parse(await readFile("package.json", "utf-8"));
  const allDeps = [
    ...Object.keys(pkg.dependencies || {}),
    ...Object.keys(pkg.devDependencies || {}),
  ];
  const externals = allDeps.filter((dep) => !allowlist.includes(dep));

  await esbuild({
    entryPoints: ["server/index.ts"],
    platform: "node",
    bundle: true,
    format: "cjs",
    outfile: "dist/index.cjs",
    define: {
      "process.env.NODE_ENV": '"production"',
    },
    minify: true,
    external: externals,
    logLevel: "info",
  });
}

buildAll().catch((err) => {
  console.error(err);
  process.exit(1);
});
