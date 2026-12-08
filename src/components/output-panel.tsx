import { useState } from "react";
import { Check, Copy, Loader2, Square, AlertCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface Props {
  output: string;
  setOutput: (v: string) => void;
  loading: boolean;
  error: string | null;
  onStop: () => void;
}

export function OutputPanel({ output, setOutput, loading, error, onStop }: Props) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <div className="flex h-full flex-col rounded-2xl border bg-card p-5 shadow-soft">
      <div className="mb-3 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2">
        <h2 className="min-w-0 truncate font-semibold">Result <span className="text-xs font-normal text-muted-foreground">(editable)</span></h2>
        <div className="flex gap-2">
          {loading && (
            <Button size="sm" variant="outline" onClick={onStop}><Square className="h-3.5 w-3.5" />Stop</Button>
          )}
          <Button size="sm" variant="secondary" onClick={copy} disabled={!output}>
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? "Copied" : "Copy"}
          </Button>
        </div>
      </div>
      {error && (
        <Alert variant="destructive" className="mb-3">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      {loading && !output ? (
        <div className="flex min-h-80 flex-1 flex-col items-center justify-center gap-3 rounded-xl bg-muted/50 text-muted-foreground">
          <Loader2 className="h-7 w-7 animate-spin text-primary" />
          <p className="text-sm">AI is thinking…</p>
        </div>
      ) : !output && !error ? (
        <div className="flex min-h-80 flex-1 flex-col items-center justify-center gap-2 rounded-xl border border-dashed text-center text-muted-foreground">
          <Sparkles className="h-6 w-6 text-primary" />
          <p className="max-w-xs text-sm">Your AI-generated result will appear here, ready to edit and copy.</p>
        </div>
      ) : (
        <Textarea value={output} onChange={(e) => setOutput(e.target.value)} className="min-h-80 flex-1 resize-y text-sm leading-relaxed" aria-label="Generated result" />
      )}
      <p className="mt-3 text-xs text-muted-foreground">
        AI can make mistakes. Review, fact-check and edit before sharing. Don't paste confidential or personal data you aren't allowed to share.
      </p>
    </div>
  );
}

export function PageHeader({ title, description }: { title: string; description: string }) {
  return (
    <div className="mb-6">
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
      <p className="mt-1 text-muted-foreground">{description}</p>
    </div>
  );
}
