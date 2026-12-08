export type Tool = "email" | "meeting" | "research";
export type Tone = "Formal" | "Friendly" | "Persuasive";

export interface AiRequest {
  tool: Tool;
  input: string;
  tone?: Tone | undefined;
  recipient?: string | undefined;
  focus?: string | undefined;
}

const SHARED =
  "You are a careful workplace productivity assistant. Base everything strictly on the user's input. Never invent names, dates, figures or facts that the input does not contain; if information is missing, say so or use a clearly marked placeholder like [Name]. Respond in the same language as the user's input. Use plain Markdown-style headings and bullet points, no tables.";

export function buildPrompt(req: AiRequest): { instructions: string; input: string } {
  if (req.tool === "email") {
    const tone = req.tone ?? "Formal";
    const toneGuide: Record<Tone, string> = {
      Formal: "polished, respectful and concise business language",
      Friendly: "warm, approachable and conversational while staying professional",
      Persuasive: "confident and benefit-focused, with a clear call to action, without being pushy",
    };
    return {
      instructions: `${SHARED}\n\nTask: write one complete professional email.\nTone: ${tone} — ${toneGuide[tone]}.\nOutput format exactly:\nSubject: <subject line>\n\n<greeting>\n\n<body in short paragraphs>\n\n<closing>\n<sign-off placeholder>\nDo not add commentary before or after the email.`,
      input: `Recipient / context: ${req.recipient?.trim() || "not specified"}\n\nWhat the email must achieve:\n${req.input}`,
    };
  }
  if (req.tool === "meeting") {
    return {
      instructions: `${SHARED}\n\nTask: summarise the meeting notes provided.\nOutput these sections, in order, each as a heading:\n## Summary (3-5 sentences)\n## Key Points\n## Decisions\n## Action Items (format: - Task — Owner — Due date; write "Unassigned" or "No deadline given" when the notes don't say)\n## Deadlines\n## Open Questions\nIf a section has nothing in the notes, write "None mentioned."`,
      input: `Meeting notes:\n"""\n${req.input}\n"""`,
    };
  }
  return {
    instructions: `${SHARED}\n\nTask: act as a research analyst. The user gives a topic, question or article text.\nOutput these sections as headings:\n## Overview\n## Key Insights (bulleted)\n## Considerations & Risks\n## Recommendations (actionable, numbered)\n## Suggested Next Steps / Further Reading (describe what to look for; do not fabricate URLs or citations)\nIf the input is an article, ground insights in its content. If it is a topic, draw on general knowledge and flag where facts should be verified, since your knowledge may be outdated.`,
    input: `${req.focus?.trim() ? `Focus / goal: ${req.focus}\n\n` : ""}Topic or article:\n"""\n${req.input}\n"""`,
  };
}
