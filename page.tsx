import Link from "next/link";
import {
  ArrowRight,
  Command,
  Download,
  Github,
  HardDrive,
  Network,
  PenLine,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { STILLSPACE_LINKS } from "@stillspace/shared";

/**
 * Stillspace landing page.
 *
 * Deliberately a single static route. Vercel serves it at the edge with zero
 * runtime cost; the only dynamic data is the download URL, which is a constant
 * import from `@stillspace/shared` so the desktop and web apps can never drift.
 */
export default function Page() {
  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 grid-backdrop" aria-hidden />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[600px] ember-glow" aria-hidden />

      <div className="relative">
        <Nav />
        <Hero />
        <Features />
        <Workflow />
        <LocalFirst />
        <CTA />
        <Footer />
      </div>
    </main>
  );
}

function Nav() {
  return (
    <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
      <div className="flex items-center gap-2">
        <Logo />
        <span className="font-semibold tracking-tight">Stillspace</span>
      </div>
      <nav className="hidden items-center gap-7 text-sm text-sub md:flex">
        <a href="#features" className="hover:text-ink">Features</a>
        <a href="#workflow" className="hover:text-ink">Workflow</a>
        <a href="#local-first" className="hover:text-ink">Local-first</a>
      </nav>
      <div className="flex items-center gap-2">
        <Link
          href={STILLSPACE_LINKS.github}
          className="hidden items-center gap-1.5 rounded-lg border border-line px-3 py-1.5 text-sm text-sub hover:text-ink sm:flex"
        >
          <Github className="h-4 w-4" />
          Star
        </Link>
        <a
          href={STILLSPACE_LINKS.downloadWindows}
          className="flex items-center gap-1.5 rounded-lg bg-ember px-3.5 py-1.5 text-sm font-medium text-black hover:brightness-110"
        >
          <Download className="h-4 w-4" />
          Download
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-20 pt-16 text-center sm:pt-24">
      <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-panel/60 px-3 py-1 text-xs text-sub">
        <Sparkles className="h-3.5 w-3.5 text-ember" />
        Open source · v0.1 · MIT licensed
      </div>
      <h1 className="mx-auto max-w-3xl text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
        A still space for
        <br />
        <span className="bg-gradient-to-r from-ember via-amber-300 to-ember bg-clip-text text-transparent">
          thinking in writing.
        </span>
      </h1>
      <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-sub sm:text-lg">
        A desktop workspace that combines Notion-style block editing with an
        Obsidian-style knowledge graph — and keeps every note as plain Markdown
        on your own machine. No cloud. No account. No lock-in.
      </p>
      <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <a
          href={STILLSPACE_LINKS.downloadWindows}
          className="group flex items-center gap-2 rounded-xl bg-ember px-6 py-3 text-base font-medium text-black transition hover:brightness-110"
        >
          <Download className="h-5 w-5" />
          Download for Windows
          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
        </a>
        <Link
          href={STILLSPACE_LINKS.github}
          className="flex items-center gap-2 rounded-xl border border-line bg-panel/50 px-6 py-3 text-base text-ink hover:border-sub"
        >
          <Github className="h-5 w-5" />
          View source
        </Link>
      </div>
      <p className="mt-4 text-xs text-sub">
        ~12 MB installer · macOS &amp; Linux builds on the roadmap
      </p>

      <HeroMock />
    </section>
  );
}

/** A pure-CSS stand-in for the editor screenshot. Keeps the page static. */
function HeroMock() {
  return (
    <div className="mx-auto mt-14 max-w-4xl">
      <div className="overflow-hidden rounded-xl border border-line bg-panel shadow-2xl shadow-black/50">
        <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-3 text-xs text-sub">welcome.md — Stillspace</span>
        </div>
        <div className="grid grid-cols-12 text-left">
          <div className="col-span-3 border-r border-line p-4 text-xs text-sub">
            <div className="mb-2 font-semibold uppercase tracking-wider">Vault</div>
            <SidebarRow text="welcome.md" active />
            <SidebarRow text="second thoughts" />
            <SidebarRow text="reading/" indent />
            <SidebarRow text="the bias that breaks us" indent />
            <SidebarRow text="journals/" />
          </div>
          <div className="col-span-9 p-6">
            <div className="mb-3 text-xl font-semibold tracking-tight">
              Welcome to Stillspace
            </div>
            <MockLine className="text-sub" />
            <MockLine className="w-5/6 text-sub" />
            <div className="mt-4 flex items-center gap-2 text-sm">
              <span className="h-3.5 w-3.5 rounded-sm border border-sub" />
              <span className="text-sub">Capture a thought before it evaporates</span>
            </div>
            <div className="mt-1 flex items-center gap-2 text-sm">
              <span className="flex h-3.5 w-3.5 items-center justify-center rounded-sm bg-ember" />
              <span>Link it to [[second thoughts]]</span>
            </div>
            <div className="mt-5 rounded-lg border border-line bg-bg p-4 font-mono text-xs text-sub">
              <span className="text-ember">const</span> garden ={" "}
              <span className="text-amber-300">grow</span>(notes);
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SidebarRow({ text, active, indent }: { text: string; active?: boolean; indent?: boolean }) {
  return (
    <div
      className={`rounded px-2 py-1 ${active ? "bg-secondary text-ink" : ""} ${indent ? "ml-3" : ""}`}
      style={{ background: active ? "rgba(255,255,255,0.08)" : undefined }}
    >
      {text}
    </div>
  );
}

function MockLine({ className }: { className?: string }) {
  return <div className={`mb-2 h-2.5 rounded bg-line ${className ?? ""}`} style={{ width: "100%" }} />;
}

const FEATURES = [
  {
    icon: PenLine,
    title: "Block editor",
    body: "TipTap-powered editing with slash commands (/todo, /code, /heading), multi-column blocks, and autosave on every keystroke.",
  },
  {
    icon: Network,
    title: "Knowledge graph",
    body: "A dependency-free canvas graph renders thousands of bidirectional [[wikilinks]] at 60fps. Pan, zoom, click to navigate.",
  },
  {
    icon: Command,
    title: "Command palette",
    body: "Cmd+K to jump between notes, run substring search across every body, and create notes — all without touching the mouse.",
  },
  {
    icon: HardDrive,
    title: "Plain Markdown",
    body: "Notes are .md files. Edit them in any tool, sync them with anything, and Stillspace picks up the changes.",
  },
  {
    icon: ShieldCheck,
    title: "Local-first",
    body: "Your notes never leave your disk. No account, no telemetry, no cloud round-trips — just a fast Rust core reading and writing files.",
  },
  {
    icon: Sparkles,
    title: "Native & light",
    body: "Tauri shell wraps a static web bundle. ~12 MB installer, sub-100MB RAM, instant cold start.",
  },
] as const;

function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-6 py-20">
      <SectionHeading
        eyebrow="Everything you need"
        title="Two tools, one workspace"
        subtitle="The block-editing fluency of Notion, the backlink-driven graph of Obsidian — without the subscription or the sync anxiety."
      />
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f) => (
          <div
            key={f.title}
            className="rounded-xl border border-line bg-panel/50 p-6 transition hover:border-sub"
          >
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-bg text-ember">
              <f.icon className="h-5 w-5" />
            </div>
            <h3 className="mb-1.5 text-base font-medium">{f.title}</h3>
            <p className="text-sm leading-relaxed text-sub">{f.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Workflow() {
  const steps = [
    {
      k: "01",
      title: "Capture",
      body: "Open the palette, name a note, and start typing. Slash for blocks, brackets for links. It saves itself.",
    },
    {
      k: "02",
      title: "Connect",
      body: "Wrap a phrase in [[double brackets]] and an edge appears in the graph. Two clicks and you're navigating your garden.",
    },
    {
      k: "03",
      title: "Cultivate",
      body: "Re-read the graph, notice clusters, follow a thread. The shape of your thinking becomes visible.",
    },
  ];
  return (
    <section id="workflow" className="mx-auto max-w-6xl px-6 py-20">
      <SectionHeading
        eyebrow="The workflow"
        title="Write, link, cultivate"
        subtitle="A digital garden isn't a folder hierarchy. It's a network that grows as you think out loud."
      />
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {steps.map((s) => (
          <div key={s.k} className="rounded-xl border border-line bg-panel/50 p-6">
            <div className="mb-3 font-mono text-sm text-ember">{s.k}</div>
            <h3 className="mb-1.5 text-base font-medium">{s.title}</h3>
            <p className="text-sm leading-relaxed text-sub">{s.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function LocalFirst() {
  return (
    <section id="local-first" className="mx-auto max-w-6xl px-6 py-20">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading
            align="left"
            eyebrow="Local-first"
            title="Your notes are files. Your files are yours."
            subtitle="Stillspace writes plain Markdown to a folder you control. Back it up with anything — git, Syncthing, iCloud, a thumb drive. There is no server to trust, and no company between you and your work."
          />
          <ul className="mt-6 space-y-3 text-sm text-sub">
            {[
              "No account. No login screen, ever.",
              "No telemetry. Nothing leaves your machine.",
              "MIT licensed. The whole stack is auditable.",
              "Rust core handles disk IO off the main thread.",
            ].map((t) => (
              <li key={t} className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-ember" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-line bg-bg p-5 font-mono text-xs leading-relaxed text-sub shadow-xl">
          <div className="mb-3 text-[11px] uppercase tracking-wider text-sub/70">
            %APPDATA%\Stillspace\vault
          </div>
          <Tree text="welcome.md" />
          <Tree text="second-thoughts.md" />
          <Tree text="reading/" />
          <Tree text="the-bias-that-breaks-us.md" depth={1} />
          <Tree text="journals/" />
          <Tree text="2026-06.md" depth={1} />
          <Tree text="index.md" />
          <div className="mt-3 border-t border-line pt-3 text-[11px]">
            <span className="text-ember">git</span> add . &amp;&amp;{" "}
            <span className="text-ember">git</span> commit -m{" "}
            <span className="text-amber-300">&quot;garden update&quot;</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Tree({ text, depth = 0 }: { text: string; depth?: number }) {
  return (
    <div style={{ paddingLeft: depth * 16 }} className="flex items-center gap-2 py-0.5">
      <span className="text-sub/50">{text.endsWith("/") ? "▸" : "·"}</span>
      <span className={text.endsWith("/") ? "text-ink" : ""}>{text}</span>
    </div>
  );
}

function CTA() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-24 text-center">
      <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        Start a still space today.
      </h2>
      <p className="mx-auto mt-4 max-w-md text-sub">
        Download the installer, double-click, and you&apos;re writing. No setup,
        no sign-up, no cloud.
      </p>
      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <a
          href={STILLSPACE_LINKS.downloadWindows}
          className="flex items-center gap-2 rounded-xl bg-ember px-6 py-3 text-base font-medium text-black hover:brightness-110"
        >
          <Download className="h-5 w-5" />
          Download Stillspace
        </a>
        <Link
          href={STILLSPACE_LINKS.github}
          className="flex items-center gap-2 rounded-xl border border-line bg-panel/50 px-6 py-3 text-base hover:border-sub"
        >
          <Github className="h-5 w-5" />
          Star on GitHub
        </Link>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-sub sm:flex-row">
        <div className="flex items-center gap-2">
          <Logo />
          <span>Stillspace</span>
          <span className="text-sub/60">· MIT · {new Date().getFullYear()}</span>
        </div>
        <div className="flex items-center gap-5">
          <Link href={STILLSPACE_LINKS.github} className="hover:text-ink">GitHub</Link>
          <a href="#features" className="hover:text-ink">Features</a>
          <a href={STILLSPACE_LINKS.downloadWindows} className="hover:text-ink">Download</a>
        </div>
      </div>
    </footer>
  );
}

function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}) {
  const centered = align === "center";
  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <div className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-ember">
        {eyebrow}
      </div>
      <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
      {subtitle && <p className="mt-3 text-base leading-relaxed text-sub">{subtitle}</p>}
    </div>
  );
}

function Logo() {
  return (
    <span className="flex h-7 w-7 items-center justify-center rounded-md bg-ember">
      <span className="h-3 w-3 rounded-sm bg-black/80" />
    </span>
  );
}
