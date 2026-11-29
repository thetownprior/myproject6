import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Home, Laptop, Wifi } from "lucide-react";
import { Shell, PageHeader } from "@/components/shell";
import { Book, Pay, RequestForm, SkuList } from "@/components/bits";
import { HOME_FLATS, HOME_HOURLY, HOME_NEEDS, OPS, PHONE, PHONE_TEL, PREPAID } from "@/lib/catalog";

export const Route = createFileRoute("/residential")({ component: Page });

function Page() {
  return (
    <Shell>
      <main>
        <PageHeader eyebrow="Residential · New England" title={<>Home IT, without the runaround.</>} lede="$65 on-site. $69 remote. Published flats when the job is known. One operator, five states, and a clear handoff when the work is done." />
        <div className="section-shell -mt-8 pb-20 sm:pb-28">
          <div className="grid gap-4 md:grid-cols-3">
            <RateCard icon={<Home className="size-5" />} title={HOME_HOURLY.onsite.name} price={HOME_HOURLY.onsite.price} suffix={HOME_HOURLY.onsite.unit} detail="Homes only · 1-hour minimum · travel inside the confirmed zone." href={HOME_HOURLY.onsite.href} cta="Pay on-site hour" />
            <RateCard icon={<Laptop className="size-5" />} title={HOME_HOURLY.remote.name} price={HOME_HOURLY.remote.price} suffix={HOME_HOURLY.remote.unit} detail="Up to 45 minutes · software, virus checks, email, Wi-Fi, printers." href={HOME_HOURLY.remote.href} cta="Pay remote session" />
            <div className="card-lift rounded-[1.15rem] border border-signal/40 bg-panel p-5"><span className="grid size-10 place-items-center rounded-xl border border-signal/40 text-signal"><Wifi className="size-5" /></span><p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-signal">How it works</p><p className="mt-2 text-lg font-medium">Pay the known job. Book the slot.</p><p className="mt-2 text-sm leading-6 text-mist">Anything outside the published menu gets a written range before work begins.</p><a href="#book" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-signal">Book a time <ArrowRight className="size-4" /></a></div>
          </div>
        </div>

        <section id="menu" className="section-shell scroll-mt-24 pb-20 sm:pb-28"><div className="grid gap-10 lg:grid-cols-[0.65fr_1.35fr] lg:items-start"><div className="lg:sticky lg:top-28"><p className="eyebrow">Published menu</p><h2 className="display mt-4 text-4xl">Find the fix, not the fine print.</h2><p className="mt-5 text-sm leading-7 text-mist">Use the category tabs or search by the thing that is stuck. Each published row links to the matching Stripe checkout.</p><p className="mt-5 text-xs leading-5 text-mist">Payment is acceptance of the <Link to="/legal/terms" className="text-fg underline">Terms of Service</Link> and <Link to="/legal/service" className="text-fg underline">Service Agreement</Link>.</p></div><SkuList rows={HOME_FLATS} /></div></section>

        <section className="border-y border-line bg-panel/45"><div className="section-shell grid gap-10 py-20 lg:grid-cols-[0.7fr_1.3fr] lg:items-start"><div><p className="eyebrow">Standing buffer</p><h2 className="display mt-4 text-4xl">Keep a few hours ready.</h2><p className="mt-4 text-sm leading-7 text-mist">Prepaid residential hours are a buffer, not a commercial retainer. Unused hours expire 12 months after purchase.</p></div><div className="grid gap-4 sm:grid-cols-2">{PREPAID.map((item) => <article key={item.hours} className="rounded-[1.15rem] border border-line bg-ink p-5"><p className="text-xs uppercase tracking-[0.14em] text-mist">{item.hours} · prepaid</p><p className="display mt-3 text-4xl text-fg">{item.price}</p><p className="mt-3 text-sm leading-6 text-mist">{item.note}</p><div className="mt-5"><Pay href={item.href}>Pay {item.hours.split(" ")[0]}-hour block</Pay></div></article>)}</div></div></section>

        <section className="section-shell py-20 sm:py-28"><div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]"><div><p className="eyebrow">A predictable close</p><h2 className="display mt-4 text-4xl">Every home job has four beats.</h2></div><ol className="grid gap-3 sm:grid-cols-2">{[["01", "Pick the job", "Pay a published SKU or request a range item."], ["02", "Book the slot", "On-site or remote. Payment holds the SKU; the calendar holds the time."], ["03", "Work", "If it is outside the published job, the work stops and gets requoted."], ["04", "Close", "You get a short summary and a clear next step."]].map(([number, title, text]) => <li key={number} className="rounded-[1.15rem] border border-line p-5"><p className="text-xs font-semibold text-signal">{number}</p><h3 className="mt-4 font-medium">{title}</h3><p className="mt-2 text-sm leading-6 text-mist">{text}</p></li>)}</ol></div></section>

        <section className="section-shell pb-20 sm:pb-28"><Book /></section>
        <section id="contact" className="border-t border-line bg-panel/35"><div className="section-shell grid gap-10 py-20 lg:grid-cols-[0.7fr_1.3fr] lg:items-start"><div><p className="eyebrow">Not on the menu?</p><h2 className="display mt-4 text-4xl">Write the job.</h2><p className="mt-5 text-sm leading-7 text-mist">Use this form for a home job that needs a custom range. Call <a href={PHONE_TEL} className="text-signal">{PHONE}</a> or email <a href={`mailto:${OPS}`} className="text-signal">{OPS}</a> if the situation is urgent.</p></div><RequestForm needs={HOME_NEEDS} subject="Residential inquiry" storageKey="seraphtek-residential" mail={OPS} /></div></section>
      </main>
    </Shell>
  );
}

function RateCard({ icon, title, price, suffix, detail, href, cta }: { icon: React.ReactNode; title: string; price: string; suffix: string; detail: string; href: string; cta: string }) {
  return <article className="card-lift rounded-[1.15rem] border border-line bg-panel p-5"><span className="grid size-10 place-items-center rounded-xl border border-line text-signal">{icon}</span><p className="mt-6 text-sm font-medium">{title}</p><p className="display mt-2 text-4xl">{price} <span className="font-sans text-sm text-mist">{suffix}</span></p><p className="mt-3 min-h-12 text-sm leading-6 text-mist">{detail}</p><a href={href} target="_blank" rel="noreferrer" className="button-primary mt-5">{cta} <ArrowRight className="size-4" /></a></article>;
}
