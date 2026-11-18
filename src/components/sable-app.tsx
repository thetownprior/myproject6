import { useEffect, useMemo, useState } from "react";
import { CORPUS } from "@/lib/corpus";
import { useLedger } from "@/lib/ledger";
import { DEPTHS, desksIn, quote, searchIndex, tokenize, type Depth, type Hit } from "@/lib/search";
import { TopUp } from "@/components/top-up";

const TRIES = ["hotel rain", "neon type", "night train", "brass", "harbor"];

function Highlight({ text, tokens }: { text: string; tokens: string[] }) {
  if (tokens.length === 0) return <>{text}</>;
  const pattern = new RegExp(`(${tokens.map(escapeReg).join("|")})`, "ig");
  const parts = text.split(pattern);
  return (
    <>
      {parts.map((part, i) =>
        tokens.some((t) => t.toLowerCase() === part.toLowerCase()) ? (
          <mark key={i}>{part}</mark>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

function escapeReg(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

export function SableApp() {
  const credits = useLedger((s) => s.credits);
  const history = useLedger((s) => s.history);
  const spend = useLedger((s) => s.spend);
  const remember = useLedger((s) => s.remember);

  const [ready, setReady] = useState(false);
  const [query, setQuery] = useState("");
  const [depth, setDepth] = useState<Depth>("standard");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const [charged, setCharged] = useState<number | null>(null);
  const [hits, setHits] = useState<Hit[] | null>(null);
  const [asked, setAsked] = useState("");
  const [desk, setDesk] = useState<string>("All");
  const [topUp, setTopUp] = useState(false);
  const [needed, setNeeded] = useState<number | null>(null);

  useEffect(() => {
    void Promise.resolve(useLedger.persist.rehydrate()).then(() => setReady(true));
  }, []);

  const cost = quote(query, depth);
  const tokens = useMemo(() => tokenize(asked), [asked]);
  const visible = useMemo(() => {
    if (!hits) return [];
    if (desk === "All") return hits;
    return hits.filter((h) => h.entry.desk === desk);
  }, [hits, desk]);
  const desks = hits ? desksIn(hits) : [];
  const showResults = hits != null;

  async function run(nextQuery = query) {
    const clean = nextQuery.trim();
    if (!clean) {
      setStatus("Write a query first.");
      return;
    }
    if (!useLedger.persist.hasHydrated()) {
      await Promise.resolve(useLedger.persist.rehydrate());
      setReady(true);
    }
    const price = quote(clean, depth);
    const balance = useLedger.getState().credits;
    if (balance < price) {
      setNeeded(price);
      setTopUp(true);
      setStatus(`This search is ${price} credits. The tab has ${balance}.`);
      return;
    }
    setBusy(true);
    setStatus("Reading the index…");
    setNeeded(null);
    await new Promise((resolve) => setTimeout(resolve, 380));
    const found = searchIndex(clean, depth);
    const ok = spend(price, clean);
    if (!ok) {
      setBusy(false);
      setNeeded(price);
      setTopUp(true);
      setStatus("The tab came up short.");
      return;
    }
    remember(clean);
    setAsked(clean);
    setQuery(clean);
    setHits(found);
    setDesk("All");
    setCharged(price);
    setBusy(false);
    setStatus(found.length === 0 ? "The index kept nothing under that name." : "");
  }

  function reset() {
    setHits(null);
    setAsked("");
    setCharged(null);
    setStatus("");
    setDesk("All");
  }

  return (
    <div className="min-h-dvh bg-bg text-fg">
      <header className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 md:px-8">
        <button type="button" onClick={reset} className="text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass">
          <span className="block font-sans text-sm tracking-widest">SABLE</span>
          <span className="block text-xs text-muted">Night index</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setNeeded(null);
            setTopUp(true);
          }}
          className="nums h-11 border border-line px-4 text-sm hover:border-brass focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
        >
          {`${credits} cr`}
        </button>
      </header>

      <main className="mx-auto w-full max-w-5xl px-4 py-8 md:px-8 md:py-12">
        {!showResults ? (
          <section className="mx-auto max-w-3xl pt-8 md:pt-20">
            <p className="font-sans text-xs tracking-widest text-brass">METERED DESK</p>
            <h1 className="mt-4 font-serif text-5xl leading-none md:text-7xl">
              Ask the dark
              <span className="block">a precise question.</span>
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
              A local night index. Each search spends credits. Top up in crypto, then read what the desk files back.
            </p>
          </section>
        ) : null}

        <form
          className={showResults ? "border-b border-line pb-6" : "mt-10"}
          onSubmit={(e) => {
            e.preventDefault();
            void run();
          }}
        >
          <label htmlFor="q" className="font-sans text-xs tracking-widest text-muted">
            QUERY
          </label>
          <div className="mt-2 flex flex-col gap-3 md:flex-row md:items-stretch">
            <input
              id="q"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rain, a hotel lobby, brass…"
              autoComplete="off"
              className="h-14 w-full border-b border-line bg-transparent font-serif text-2xl text-fg outline-none placeholder:text-muted/70 focus:border-brass"
            />
            <button
              type="submit"
              disabled={busy}
              className="h-14 shrink-0 bg-brass px-6 text-bg disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
            >
              {busy ? "Reading…" : `Search · ${cost} cr`}
            </button>
          </div>

          <fieldset className="mt-5">
            <legend className="sr-only">Depth</legend>
            <div className="flex flex-wrap gap-2">
              {DEPTHS.map((item) => {
                const on = item.id === depth;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setDepth(item.id)}
                    className={`min-h-11 border px-3 py-2 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass ${on ? "border-brass text-fg" : "border-line text-muted"}`}
                  >
                    <span className="block text-sm">{item.label}</span>
                    <span className="block text-xs">{item.hint}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          <p className="nums mt-4 text-sm text-muted" role="status">
            {status ||
              `${cost} credits · base ${DEPTHS.find((d) => d.id === depth)?.base} plus a credit for each extra word`}
          </p>

          {!showResults && ready && history.length > 0 ? (
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="text-xs tracking-widest text-muted">RECENT</span>
              {history.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setQuery(item)}
                  className="h-10 border border-line px-3 text-sm text-muted hover:border-brass hover:text-fg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
                >
                  {item}
                </button>
              ))}
            </div>
          ) : null}

          {!showResults ? (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-xs tracking-widest text-muted">TRY</span>
              {TRIES.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setQuery(item)}
                  className="h-10 px-1 text-sm text-brass underline decoration-line underline-offset-4 hover:decoration-brass focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
                >
                  {item}
                </button>
              ))}
            </div>
          ) : null}
        </form>

        {showResults ? (
          <section className="pt-8" aria-live="polite">
            <div className="border border-line p-5 md:p-10">
              <p className="font-sans text-xs tracking-widest text-brass">
                BRIEF · {asked.toUpperCase()}
              </p>
              {hits && hits.length > 0 ? (
                <>
                  <h2 className="mt-4 max-w-3xl font-serif text-4xl leading-tight md:text-5xl">
                    {hits[0].entry.title}
                  </h2>
                  <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{hits[0].entry.lede}</p>
                  <p className="nums mt-6 text-sm text-muted">
                    {desks.join(" · ")} · {hits.length} return{hits.length === 1 ? "" : "s"} · {charged} credits
                  </p>
                </>
              ) : (
                <>
                  <h2 className="mt-4 font-serif text-4xl leading-tight">Nothing filed.</h2>
                  <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
                    The desk looked through {CORPUS.length} entries and kept none for “{asked}”. The search was still metered.
                  </p>
                  <p className="nums mt-6 text-sm text-muted">{charged} credits</p>
                </>
              )}
            </div>

            {hits && hits.length > 0 ? (
              <>
                <div className="mt-6 flex flex-wrap gap-2">
                  {["All", ...desks].map((name) => {
                    const on = desk === name;
                    return (
                      <button
                        key={name}
                        type="button"
                        aria-pressed={on}
                        onClick={() => setDesk(name)}
                        className={`h-10 border px-3 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass ${on ? "border-brass text-fg" : "border-line text-muted"}`}
                      >
                        {name}
                      </button>
                    );
                  })}
                </div>

                {visible.length === 0 ? (
                  <p className="mt-8 text-muted">Nothing in that desk. The other returns are still on the tab.</p>
                ) : (
                  <div className="mt-4">
                    {visible.map((hit, i) => (
                      <article key={hit.entry.id} className="grid gap-3 border-t border-line py-8 md:grid-cols-12 md:gap-6">
                        <div className="md:col-span-3">
                          <p className="nums font-sans text-sm tracking-widest text-brass">{pad(i + 1)}</p>
                          <p className="mt-3 text-sm">{hit.entry.desk}</p>
                          <p className="text-sm text-muted">{hit.entry.place}</p>
                          <p className="text-sm text-muted">{hit.entry.year}</p>
                        </div>
                        <div className="md:col-span-9">
                          <h3 className="font-serif text-3xl leading-tight">{hit.entry.title}</h3>
                          <p className="mt-3 text-lg leading-relaxed">
                            <Highlight text={hit.entry.lede} tokens={tokens} />
                          </p>
                          <p className="mt-3 leading-relaxed text-muted">
                            <Highlight text={hit.passage} tokens={tokens} />
                          </p>
                          <dl className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
                            {hit.entry.facts.map((fact) => (
                              <div key={fact.k} className="border-t border-line pt-2">
                                <dt className="text-xs tracking-widest text-muted">{fact.k.toUpperCase()}</dt>
                                <dd className="mt-1 text-sm">{fact.v}</dd>
                              </div>
                            ))}
                          </dl>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </>
            ) : null}
          </section>
        ) : (
          <p className="mx-auto mt-16 max-w-3xl text-sm text-muted">
            {CORPUS.length} entries on the desk · cities, rooms, weather, type, pictures, scores, objects. Credits stay in this browser.
          </p>
        )}
      </main>

      <TopUp
        open={topUp}
        needed={needed}
        onOpenChange={(open) => {
          setTopUp(open);
          if (!open) setNeeded(null);
        }}
      />
    </div>
  );
}
