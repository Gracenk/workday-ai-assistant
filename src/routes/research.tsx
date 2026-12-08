import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Loader2, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { OutputPanel, PageHeader } from "@/components/output-panel";
import { useGenerate } from "@/lib/use-generate";

export const Route = createFileRoute("/research")({
  head: () => ({
    meta: [
      { title: "AI Research Assistant — AI Workplace Assistant" },
      { name: "description", content: "Research and summarise topics or articles with insights and recommendations." },
      { property: "og:title", content: "AI Research Assistant" },
      { property: "og:description", content: "Insights and recommendations on any topic or article." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ResearchPage,
});

function ResearchPage() {
  const [input, setInput] = useState("");
  const [focus, setFocus] = useState("");
  const g = useGenerate();
  return (
    <>
      <PageHeader title="AI Research Assistant" description="Enter a topic or question, or paste an article to analyse." />
      <div className="grid gap-6 lg:grid-cols-2">
        <form className="space-y-5 rounded-2xl border bg-card p-5 shadow-soft" onSubmit={(e) => { e.preventDefault(); void g.run({ tool: "research", input, focus }); }}>
          <div className="space-y-2">
            <Label htmlFor="topic">Topic or article</Label>
            <Textarea id="topic" required rows={12} value={input} onChange={(e) => setInput(e.target.value)} placeholder="e.g. Benefits and risks of a 4-day work week for a 50-person software company — or paste an article." />
          </div>
          <div className="space-y-2">
            <Label htmlFor="focus">Your goal (optional)</Label>
            <Input id="focus" value={focus} onChange={(e) => setFocus(e.target.value)} placeholder="e.g. Prepare a recommendation for leadership" />
          </div>
          <Button type="submit" variant="brand" className="w-full" disabled={g.loading || input.trim().length < 3}>
            {g.loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
            {g.loading ? "Researching…" : "Research"}
          </Button>
        </form>
        <OutputPanel output={g.output} setOutput={g.setOutput} loading={g.loading} error={g.error} onStop={g.stop} />
      </div>
    </>
  );
}
