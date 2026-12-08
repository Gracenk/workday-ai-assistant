import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Loader2, Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { OutputPanel, PageHeader } from "@/components/output-panel";
import { useGenerate } from "@/lib/use-generate";
import type { Tone } from "@/lib/prompts";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/email")({
  head: () => ({
    meta: [
      { title: "Smart Email Generator — AI Workplace Assistant" },
      { name: "description", content: "Generate personalised professional emails in Formal, Friendly or Persuasive tones." },
      { property: "og:title", content: "Smart Email Generator" },
      { property: "og:description", content: "Generate personalised professional emails with AI." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EmailPage,
});

const tones: Tone[] = ["Formal", "Friendly", "Persuasive"];

function EmailPage() {
  const [input, setInput] = useState("");
  const [recipient, setRecipient] = useState("");
  const [tone, setTone] = useState<Tone>("Formal");
  const g = useGenerate();
  return (
    <>
      <PageHeader title="Smart Email Generator" description="Describe what you need to say and who it's for." />
      <div className="grid gap-6 lg:grid-cols-2">
        <form className="space-y-5 rounded-2xl border bg-card p-5 shadow-soft" onSubmit={(e) => { e.preventDefault(); void g.run({ tool: "email", input, tone, recipient }); }}>
          <div className="space-y-2">
            <Label htmlFor="recipient">Recipient & context</Label>
            <Input id="recipient" value={recipient} onChange={(e) => setRecipient(e.target.value)} placeholder="e.g. Sarah, my manager" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="instr">What should the email say?</Label>
            <Textarea id="instr" required minLength={3} rows={8} value={input} onChange={(e) => setInput(e.target.value)} placeholder="e.g. Ask to move Thursday's project review to Monday because the client data arrives late. Offer 10am or 2pm." />
          </div>
          <div className="space-y-2">
            <Label>Tone</Label>
            <div className="grid grid-cols-3 gap-2" role="radiogroup">
              {tones.map((t) => (
                <button type="button" key={t} role="radio" aria-checked={tone === t} onClick={() => setTone(t)}
                  className={cn("rounded-lg border px-3 py-2 text-sm font-medium transition", tone === t ? "border-primary bg-accent text-primary" : "hover:bg-muted")}>{t}</button>
              ))}
            </div>
          </div>
          <Button type="submit" variant="brand" className="w-full" disabled={g.loading || input.trim().length < 3}>
            {g.loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Wand2 className="h-4 w-4" />}
            {g.loading ? "Writing…" : "Generate email"}
          </Button>
        </form>
        <OutputPanel output={g.output} setOutput={g.setOutput} loading={g.loading} error={g.error} onStop={g.stop} />
      </div>
    </>
  );
}
