import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell, Eyebrow, H1 } from "@/components/shell";
import { Pay, SkuList } from "@/components/bits";
import { AUDIT, HOME_FLATS, HOME_HOURLY, KEEL_TIERS, PREPAID, QUOTED, SHOP_HOURLY, SHOP_JOBS } from "@/lib/catalog";

export const Route = createFileRoute("/pay")({ component: Page });

function Page() {
  return (
    <Shell>
      <main className="mx-auto max-w-6xl px-4 py-14">
        <Eyebrow>Stripe</Eyebrow>
        <H1>Pay the published price.</H1>
        <p className="mt-4 max-w-2xl text-mist">
          Cards run through Stripe. Seraphtek does not store full card numbers. Checkout asks for state and phone. Paying is acceptance of the <Link to="/legal/terms" className="underline">Terms</Link> and <Link to="/legal/service" className="underline">Service Agreement</Link>. Scheduling is confirmed after payment at ops@seraphtek.com.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <Tile title="On-site hour" price="$65" href={HOME_HOURLY.onsite.href} label="Pay on-site hour" note="Homes. 1-hour minimum. Up to 8 hours." />
          <Tile title="Remote session" price="$69" href={HOME_HOURLY.remote.href} label="Pay remote session" note="Up to 45 minutes. Then $25 / 15 min." />
          <Tile title="Shop hour" price="$135" href={SHOP_HOURLY.href} label="Pay $135/hr" note="After a written range. Not the home rate." />
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <Tile title="Network audit" price="$497" href={AUDIT.href} label="Pay the audit" note="Plus $135/hour, quantity 1–8." />
          {PREPAID.map((b) => (
            <Tile key={b.hours} title={`${b.hours} prepaid`} price={b.price} href={b.href} label="Pay block" note={b.note} />
          ))}
        </div>
        <article className="mt-4 rounded-2xl border border-signal/40 bg-panel p-5">
          <h2 className="font-medium">Quoted amount or Automation deposit</h2>
          <p className="mt-2 text-sm text-mist">After a range is agreed, enter that total or deposit. Minimum $25. Automation setup is half before work and half when live — a working assumption, not a contract until you sign one. Do not use this for unpublished guesswork, and do not pay a Automation tier before the scope is written.</p>
          <div className="mt-4"><Pay href={QUOTED}>Open quoted checkout</Pay></div>
          <ul className="mt-4 grid gap-2 text-sm text-mist sm:grid-cols-2">
            {KEEL_TIERS.flatMap((t) => t.rows.map((r) => (
              <li key={t.id + r.name}>{t.label} · {r.name}: {r.setup} setup, then {r.monthly}/mo</li>
            )))}
          </ul>
        </article>
        <h2 className="display mt-14 text-3xl">Home menu</h2>
        <div className="mt-6"><SkuList rows={HOME_FLATS} /></div>
        <h2 className="display mt-14 text-3xl">Shop menu</h2>
        <div className="mt-6"><SkuList rows={SHOP_JOBS} shop /></div>
      </main>
    </Shell>
  );
}

function Tile({ title, price, href, label, note }: { title: string; price: string; href: string; label: string; note: string }) {
  return (
    <article className="rounded-2xl border border-line bg-panel p-5">
      <p className="text-sm text-mist">{title}</p>
      <p className="display mt-1 text-3xl">{price}</p>
      <p className="mt-2 text-sm text-mist">{note}</p>
      <div className="mt-4"><Pay href={href}>{label}</Pay></div>
    </article>
  );
}
