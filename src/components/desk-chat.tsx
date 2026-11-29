import { useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { askDesk } from "@/lib/chat.functions";

type Msg = { role: "user" | "assistant"; content: string };

const STARTERS = ["Home rate?", "Missed-call text?", "Shop audit?", "How do I cancel?"];

export function DeskChat() {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      content:
        "Desk for Seraphtek and Automation. Ask about a home rate, a shop job, or the missed-call text. I will not give investment advice.",
    },
  ]);

  async function send(text: string) {
    const content = text.trim();
    if (!content || busy) return;
    const next = [...messages, { role: "user" as const, content }];
    setMessages(next);
    setDraft("");
    setBusy(true);
    try {
      const res = await askDesk({ data: { messages: next } });
      setMessages((cur) => [...cur, { role: "assistant", content: res.text }]);
    } catch {
      setMessages((cur) => [
        ...cur,
        { role: "assistant", content: "The desk didn’t answer. Call (603) 212-1165 or write ops@seraphtek.com." },
      ]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-3">
      {open ? (
        <section
          role="dialog"
          aria-label="Desk chat"
          className="flex h-[min(32rem,70vh)] w-[min(22rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-line bg-panel shadow-2xl"
        >
          <header className="flex items-center justify-between border-b border-line px-4 py-3">
            <div>
              <p className="text-sm font-medium">Desk</p>
              <p className="text-xs text-mist">Seraphtek · Automation</p>
            </div>
            <button type="button" className="grid size-11 place-items-center" aria-label="Close chat" onClick={() => setOpen(false)}>
              <X className="size-5" />
            </button>
          </header>
          <div className="flex-1 space-y-3 overflow-y-auto px-3 py-3">
            {messages.map((m, i) => (
              <p
                key={i}
                className={`max-w-[95%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                  m.role === "user" ? "ml-auto bg-signal text-ink" : "bg-panel-2 text-fg"
                }`}
              >
                {m.content}
              </p>
            ))}
            {busy ? <p className="text-xs text-mist">Looking that up…</p> : null}
          </div>
          <div className="flex gap-2 overflow-x-auto px-3 pb-2">
            {STARTERS.map((s) => (
              <button
                key={s}
                type="button"
                className="shrink-0 rounded-full border border-line px-3 py-2 text-xs text-mist"
                onClick={() => void send(s)}
              >
                {s}
              </button>
            ))}
          </div>
          <form
            className="flex gap-2 border-t border-line p-3"
            onSubmit={(e) => {
              e.preventDefault();
              void send(draft);
            }}
          >
            <label className="sr-only" htmlFor="desk-q">
              Message
            </label>
            <input
              id="desk-q"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Ask a rate or a rule"
              className="min-w-0 flex-1 rounded-full border border-line bg-ink px-3 py-2 text-sm outline-none"
              maxLength={800}
            />
            <button type="submit" disabled={busy || !draft.trim()} className="rounded-full bg-signal px-3 py-2 text-sm font-medium text-ink disabled:opacity-50">
              Send
            </button>
          </form>
        </section>
      ) : null}
      <button
        type="button"
        className="grid size-14 place-items-center rounded-full bg-signal text-ink shadow-lg"
        aria-expanded={open}
        aria-label={open ? "Close desk chat" : "Open desk chat"}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <X className="size-6" /> : <MessageCircle className="size-6" />}
      </button>
    </div>
  );
}
