import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { Loader2, Upload, ListChecks } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { OutputPanel, PageHeader } from "@/components/output-panel";
import { useGenerate } from "@/lib/use-generate";

export const Route = createFileRoute("/meetings")({
  head: () => ({
    meta: [
      { title: "Meeting Notes Summarizer — AI Workplace Assistant" },
      { name: "description", content: "Summarise meeting notes into key points, decisions, action items and deadlines." },
      { property: "og:title", content: "Meeting Notes Summarizer" },
      { property: "og:description", content: "Turn meeting notes into decisions and action items with AI." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MeetingsPage,
});

function MeetingsPage() {
  const [input, setInput] = useState("");
  const [fileMsg, setFileMsg] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const g = useGenerate();

  const onFile = async (f: File | undefined) => {
    if (!f) return;
    if (!/\.(txt|md|csv|vtt|srt)$/i.test(f.name) && !f.type.startsWith("text/")) {
      setFileMsg("Please upload a text file (.txt, .md, .vtt, .srt). For Word or PDF, copy and paste the text.");
      return;
    }
    setInput(await f.text());
    setFileMsg(`Loaded ${f.name}`);
  };

  return (
    <>
      <PageHeader title="Meeting Notes Summarizer" description="Paste or upload notes or a transcript." />
      <div className="grid gap-6 lg:grid-cols-2">
        <form className="space-y-5 rounded-2xl border bg-card p-5 shadow-soft" onSubmit={(e) => { e.preventDefault(); void g.run({ tool: "meeting", input }); }}>
          <div className="space-y-2">
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2">
              <Label htmlFor="notes">Meeting notes</Label>
              <Button type="button" size="sm" variant="outline" onClick={() => fileRef.current?.click()}><Upload className="h-4 w-4" />Upload file</Button>
              <input ref={fileRef} type="file" accept=".txt,.md,.csv,.vtt,.srt,text/*" className="hidden" onChange={(e) => void onFile(e.target.files?.[0])} />
            </div>
            <Textarea id="notes" required rows={14} value={input} onChange={(e) => setInput(e.target.value)} placeholder="Paste your notes or transcript here…" />
            {fileMsg && <p className="text-xs text-muted-foreground">{fileMsg}</p>}
          </div>
          <Button type="submit" variant="brand" className="w-full" disabled={g.loading || input.trim().length < 3}>
            {g.loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ListChecks className="h-4 w-4" />}
            {g.loading ? "Summarising…" : "Summarise notes"}
          </Button>
        </form>
        <OutputPanel output={g.output} setOutput={g.setOutput} loading={g.loading} error={g.error} onStop={g.stop} />
      </div>
    </>
  );
}
