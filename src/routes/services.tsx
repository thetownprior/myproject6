import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { KEEL_LATER, KEEL_OFFERS } from "@/lib/catalog";

export const Route = createFileRoute("/services")({ component: Page });

function Page() {
  return (
    <Shell>
      <main>
        <div className="bg-paper text-paper-ink">
          <div className="mx-auto max-w-6xl px-4 py-14">
            <p className="text-xs tracking-[0.16em] text-keel uppercase">Keel · Services</p>
            <h1 className="display mt-3 text-4xl sm:text-5xl">Eight ideas. Two for sale.</h1>
            <p className="mt-4 max-w-2xl text-paper-mute">The portfolio stays intact. Launching all eight at once would mean none of them are watched. Reviews, routing, invoices, inbox drafts, summaries, and a site qualifier are specified so they can be added after the first two are stable.</p>
            <h2 className="mt-12 text-sm tracking-[0.14em] uppercase">Offered now</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {KEEL_OFFERS.map((o) => (
                <article key={o.id} className="rounded-2xl border border-paper-line bg-white/70 p-5">
                  <h3 className="display text-2xl">{o.name}</h3>
                  <p className="mt-2 font-medium">{o.blurb}</p>
                  <p className="mt-2 text-sm text-paper-mute">{o.detail}</p>
                  <p className="mt-3 text-sm">{o.who}</p>
                  <p className="mt-3 text-sm">{o.price}</p>
                  <Link to="/contact" className="mt-4 inline-flex text-sm underline">Ask about this</Link>
                </article>
              ))}
            </div>
            <h2 className="mt-12 text-sm tracking-[0.14em] uppercase">Designed, not offered yet</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {KEEL_LATER.map((o) => (
                <article key={o.name} className="rounded-2xl border border-dashed border-paper-line p-5">
                  <p className="text-xs text-keel">Not for sale yet</p>
                  <h3 className="mt-1 font-medium">{o.name}</h3>
                  <p className="mt-2 text-sm text-paper-mute">{o.body}</p>
                  <p className="mt-2 text-sm">{o.range}</p>
                </article>
              ))}
            </div>
            <p className="mt-10 text-sm"><Link to="/pay" className="underline">Pay a deposit only after a written scope</Link></p>
          </div>
        </div>
      </main>
    </Shell>
  );
}
