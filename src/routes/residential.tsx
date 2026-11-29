import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell, Eyebrow, H1 } from "@/components/shell";
import { Book, Pay, RequestForm, SkuList } from "@/components/bits";
import { HOME_FLATS, HOME_HOURLY, HOME_NEEDS, OPS, PHONE, PHONE_TEL, PREPAID } from "@/lib/catalog";

export const Route = createFileRoute("/residential")({ component: Page });

function Page() {
  return (
    <Shell>
      <main className="mx-auto max-w-6xl px-4 py-14">
        <Eyebrow>Residential · New England</Eyebrow>
        <H1>Home IT. Published prices.</H1>
        <p className="mt-4 max-w-2xl text-lg text-mist">$65 on-site. Flats when the job is known.</p>
        <p className="mt-3 max-w-2xl text-mist">
          Repair, setup, Wi-Fi, virus, backup, cameras. I come to the house, or I connect remotely. Same operator. Commercial and municipal stay on the commercial page at $135/hour, quoted first.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="#menu" className="inline-flex min-h-11 items-center rounded-full bg-signal px-4 text-sm font-medium text-ink">Flat-rate menu</a>
          <a href="#book" className="inline-flex min-h-11 items-center rounded-full border border-line px-4 text-sm">Book a time</a>
        </div>
        <p className="mt-4 text-sm text-mist">
          <a className="text-fg" href={PHONE_TEL}>{PHONE}</a> · <a href={`mailto:${OPS}?subject=Residential%20inquiry`}>{OPS}</a>
        </p>
        <p className="mt-4 text-xs tracking-[0.16em] text-mist uppercase">MA · ME · NH · RI · CT · Homes only</p>

        <section className="mt-14">
          <h2 className="display text-3xl">Hourly & remote</h2>
          <p className="mt-2 max-w-2xl text-sm text-mist">
            Pay the rate. Then book the slot. Checkout asks for state and phone. Scheduling is confirmed after payment at {OPS}. Range jobs that are not on the menu still get a written total first. Payment is acceptance of the <Link to="/legal/terms" className="underline">Terms of Service</Link> and <Link to="/legal/service" className="underline">Service Agreement</Link>.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {[HOME_HOURLY.onsite, HOME_HOURLY.remote].map((card) => (
              <article key={card.name} className="rounded-2xl border border-line bg-panel p-5">
                <h3 className="font-medium">{card.name}</h3>
                <p className="display mt-2 text-4xl">{card.price} <span className="text-base text-mist">{card.unit}</span></p>
                <ul className="mt-3 space-y-1 text-sm text-mist">
                  {card.lines.map((l) => <li key={l}>{l}</li>)}
                </ul>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Pay href={card.href}>{card.name.startsWith("Remote") ? "Pay remote session" : "Pay on-site hour"}</Pay>
                  <a href="#book" className="inline-flex min-h-11 items-center text-sm text-signal">Then book a time</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="menu" className="mt-16 scroll-mt-24">
          <h2 className="display text-3xl">Flat-rate menu</h2>
          <p className="mt-2 max-w-2xl text-sm text-mist">Known home jobs. One price. Every row pays on Stripe. The checkout is the published service fee plus $65/hour where the link is stacked that way. Change the hour quantity at checkout (1–8). If the job grows past that, I stop and requote.</p>
          <div className="mt-8">
            <SkuList rows={HOME_FLATS} />
          </div>
        </section>

        <section className="mt-16">
          <h2 className="display text-3xl">Standing buffer</h2>
          <p className="mt-2 max-w-2xl text-sm text-mist">Used against residential field and remote work as it happens. Not a commercial retainer unless a writing for that job says so. Unused hours expire 12 months after purchase.</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {PREPAID.map((b) => (
              <article key={b.hours} className="rounded-2xl border border-line p-5">
                <p className="text-sm text-mist">{b.name}</p>
                <p className="display mt-1 text-3xl">{b.price} <span className="text-base text-mist">{b.hours}</span></p>
                <p className="mt-2 text-sm text-mist">{b.note}</p>
                <div className="mt-4"><Pay href={b.href}>Pay {b.hours.split(" ")[0]}-hour block</Pay></div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="display text-3xl">How a home job runs.</h2>
          <ol className="mt-6 grid gap-3 md:grid-cols-4">
            {[
              ["01", "Pick the job", "Pay a published SKU, or request a range item. Homes only on this page."],
              ["02", "Book the slot", "On-site or remote. Payment holds the SKU; the calendar holds the time."],
              ["03", "Work", "If it is outside the published job, I stop and requote. No surprise hours."],
              ["04", "Close", "You get a short summary. Prepaid hours if you want a standing buffer."],
            ].map(([n, t, d]) => (
              <li key={n} className="rounded-2xl border border-line p-4">
                <p className="text-xs text-signal">{n}</p>
                <h3 className="mt-1 font-medium">{t}</h3>
                <p className="mt-2 text-sm text-mist">{d}</p>
              </li>
            ))}
          </ol>
        </section>

        <div className="mt-16"><Book /></div>

        <section id="contact" className="mt-16 scroll-mt-24">
          <h2 className="display text-3xl">Write the job.</h2>
          <p className="mt-2 max-w-2xl text-sm text-mist">Pay a published SKU above. Use this form only if the job is not on the menu. Shop and office work lives on <Link to="/commercial" className="text-signal">Commercial</Link>. Homes in MA, ME, NH, RI, and CT.</p>
          <div className="mt-6 max-w-2xl">
            <RequestForm needs={HOME_NEEDS} subject="Residential inquiry" storageKey="seraphtek-residential" mail={OPS} />
          </div>
        </section>
      </main>
    </Shell>
  );
}
