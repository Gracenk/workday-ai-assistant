import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { navItems } from "@/components/app-sidebar";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard — AI Workplace Productivity Assistant" },
      { name: "description", content: "Write emails, summarise meetings and research topics with AI." },
      { property: "og:title", content: "AI Workplace Productivity Assistant" },
      { property: "og:description", content: "Write emails, summarise meetings and research topics with AI." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const blurbs: Record<string, string> = {
  "/email": "Turn a few instructions into a polished email in a Formal, Friendly or Persuasive tone.",
  "/meetings": "Paste or upload notes to get key points, decisions, action items and deadlines.",
  "/research": "Get a structured overview, insights and recommendations on any topic or article.",
};

function Index() {
  return (
    <div className="space-y-8">
      <section className="rounded-3xl bg-gradient-brand p-8 text-primary-foreground shadow-elegant sm:p-10">
        <p className="text-sm font-medium opacity-80">Welcome back</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">AI Workplace Productivity Assistant</h1>
        <p className="mt-3 max-w-2xl opacity-90">Three focused AI tools that work from what you actually give them — no canned templates.</p>
      </section>
      <section className="grid gap-5 md:grid-cols-3">
        {navItems.slice(1).map((t) => (
          <Link key={t.url} to={t.url} className="group rounded-2xl border bg-card p-6 shadow-soft transition hover:-translate-y-0.5 hover:border-primary/40">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-primary"><t.icon className="h-5 w-5" /></div>
            <h2 className="font-semibold">{t.title}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{blurbs[t.url]}</p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">Open <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
          </Link>
        ))}
      </section>
      <section className="flex gap-3 rounded-2xl border bg-muted/40 p-5 text-sm text-muted-foreground">
        <ShieldCheck className="h-5 w-5 shrink-0 text-primary" />
        <p><strong className="text-foreground">Responsible AI:</strong> Results are generated live by an AI model and may contain errors or omissions. Always review before sending or acting on them, and avoid entering confidential information. Nothing you enter is saved by this app.</p>
      </section>
    </div>
  );
}
