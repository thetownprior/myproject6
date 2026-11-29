import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ChevronRight, MapPin, ShieldCheck, Sparkles, Wrench } from "lucide-react";
import { useEffect, useState } from "react";
import { Shell, Eyebrow, H1 } from "@/components/shell";
import { Book, RequestForm } from "@/components/bits";
import { HOME_NEEDS_WIDE, OPS, PHONE, PHONE_TEL, WALK } from "@/lib/catalog";

export const Route = createFileRoute("/")({ component: Home });

type Mode = "home" | "shop" | "automation";
const MODES: { id: Mode; label: string; eyebrow: string; title: string; body: string; cta: string; href: string; metric: string; note: string }[] = [
  { id: "home", label: "Home systems", eyebrow: "Residential · direct rates", title: "When the Wi-Fi quits, the day does not have to.", body: "On-site or remote support for the device, account, network, and backup problems that make a home feel harder than it should.", cta: "See residential rates", href: "/residential", metric: "$65 / hr", note: "Published home pricing" },
  { id: "shop", label: "Workplaces", eyebrow: "Commercial · scoped work", title: "A competent operator for the jobs between vendors.", body: "Networks, POS floors, Microsoft 365, Wi-Fi, closets, and continuity — with a written range before the work starts.", cta: "Explore commercial", href: "/commercial", metric: "$497", note: "Network audit front door" },
  { id: "automation", label: "Keel automation", eyebrow: "Keel · watched workflows", title: "The missed call still gets a next step.", body: "Small, carefully scoped systems for phone-led businesses: one useful text, one booking path, and a person still in the loop.", cta: "See Keel services", href: "/services", metric: "$149 / mo", note: "Planning price from" },
];

const RISE = [
  ["R", "Remediate", "Find what is failing. Fix it. No padded hours."],
  ["I", "Integrate", "Devices, accounts, and networks made to work as one."],
  ["S", "Secure", "Cleanup, access, backups. Quiet protection."],
  ["E", "Evolve", "Tune-ups, upgrades, and systems that keep moving."],
] as const;

function Home() {
  const [mode, setMode] = useState<Mode>("home");
  const [step, setStep] = useState(0);
  const activeMode = MODES.find((item) => item.id === mode) ?? MODES[0];
  const beat = WALK[step]!;

  useEffect(() => {
    const timer = window.setInterval(() => setStep((current) => (current + 1) % WALK.length), 4300);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <Shell>
      <main>
        <section className="section-shell grid gap-10 py-16 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-28">
          <div className="reveal-up">
            <div className="flex flex-wrap items-center gap-3"><Eyebrow>Residential · Commercial · Municipal</Eyebrow><span className="rounded-full border border-line px-3 py-1 text-[0.65rem] uppercase tracking-[0.13em] text-mist">One operator · clear range</span></div>
            <H1>Keep the system. Lose the fog.</H1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-mist">Seraphtek is the direct line for practical IT across New England. Keel is the automation practice for the calls and estimates that disappear when the day gets busy.</p>
            <div className="mt-8 flex flex-wrap gap-3"><a href="#book" className="button-primary">Book a service call <ArrowRight className="size-4" /></a><Link to="/contact" className="button-secondary">Tell us what is stuck</Link></div>
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-mist"><a className="text-fg hover:text-signal" href={PHONE_TEL}>{PHONE}</a><a className="hover:text-signal" href={`mailto:${OPS}`}>{OPS}</a><span className="inline-flex items-center gap-1.5"><MapPin className="size-3.5 text-signal" /> MA · ME · NH · RI · CT</span></div>
          </div>
          <div className="reveal-up glass-panel relative overflow-hidden rounded-[1.7rem] p-2">
            <div className="noise rounded-[1.25rem] bg-panel p-5 sm:p-7">
              <div className="flex items-center justify-between gap-3"><span className="eyebrow text-[0.62rem]">Live service desk</span><span className="inline-flex items-center gap-2 text-xs text-mist"><span className="status-dot" /> accepting work</span></div>
              <div className="mt-7 grid gap-2" role="tablist" aria-label="Choose a service mode">
                {MODES.map((item) => <button key={item.id} type="button" role="tab" aria-selected={item.id === mode} onClick={() => setMode(item.id)} className="group flex min-h-12 items-center justify-between rounded-xl border border-line px-4 text-left transition-colors hover:border-signal/60"><span className={`text-sm font-medium ${item.id === mode ? "text-fg" : "text-mist"}`}>{item.label}</span><ChevronRight className={`size-4 transition-transform duration-200 ${item.id === mode ? "translate-x-1 text-signal" : "text-mist/50"}`} /></button>)}
              </div>
              <div key={activeMode.id} className="swap-in mt-7 border-t border-line pt-6"><p className="eyebrow text-[0.62rem]">{activeMode.eyebrow}</p><h2 className="display mt-3 text-3xl leading-tight sm:text-4xl">{activeMode.title}</h2><p className="mt-4 text-sm leading-6 text-mist">{activeMode.body}</p><div className="mt-6 flex items-end justify-between gap-4"><div><p className="display text-4xl text-signal">{activeMode.metric}</p><p className="mt-1 text-xs text-mist">{activeMode.note}</p></div><Link to={activeMode.href} className="button-quiet">Open page <ArrowUpRightIcon /></Link></div></div>
            </div>
          </div>
        </section>

        <section className="border-y border-line bg-panel/35">
          <div className="section-shell grid grid-cols-2 gap-6 py-6 sm:grid-cols-4"><Stat value="01" label="operator" /><Stat value="05" label="service states" /><Stat value="0" label="surprise hours" /><Stat value="24h" label="written notice" /></div>
        </section>

        <section id="rise" className="section-shell scroll-mt-24 py-20 sm:py-28"><div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end"><div><Eyebrow>The method</Eyebrow><h2 className="display mt-4 text-5xl leading-none">RISE, then repeat.</h2></div><p className="max-w-xl text-lg leading-8 text-mist">The work is intentionally small enough to explain. Diagnose the actual failure, make the system legible, and leave behind a next step instead of a mystery.</p></div><div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{RISE.map(([letter, title, body]) => <article key={letter} className="reveal-up card-lift rounded-[1.15rem] border border-line bg-panel p-5"><span className="display text-5xl text-signal">{letter}</span><h3 className="mt-8 font-medium">{title}</h3><p className="mt-3 text-sm leading-6 text-mist">{body}</p></article>)}</div></section>

        <section className="border-y border-line bg-panel/55"><div className="section-shell py-20 sm:py-24"><div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end"><div><Eyebrow>Choose your lane</Eyebrow><h2 className="display mt-4 text-4xl">Different problems. Same discipline.</h2></div><p className="max-w-xl text-sm leading-7 text-mist">Start where the problem lives. The page changes with you, so you can get to the right action without reading an entire brochure.</p></div><div className="mt-8 grid gap-4 md:grid-cols-3"><Lane icon={<Wrench className="size-5" />} title="Residential" text="Home networks, accounts, devices, backups, and the calm after the panic." href="/residential" /><Lane icon={<ShieldCheck className="size-5" />} title="Commercial" text="Scoped field IT for offices, shops, property, and municipal environments." href="/commercial" /><Lane icon={<Sparkles className="size-5" />} title="Keel" text="Watched workflows for missed calls and quiet estimates. Two offers, no theater." href="/services" /></div></div></section>

        <section className="section-shell py-20 sm:py-28"><div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]"><div><Eyebrow>Rates with edges</Eyebrow><h2 className="display mt-4 text-4xl">Know the shape of the spend.</h2><p className="mt-5 max-w-md text-sm leading-7 text-mist">Published home prices are straightforward. Commercial work begins with a written range. Keel keeps setup and monthly separate so the operating cost stays visible.</p><Link to="/pricing" className="button-secondary mt-7">Compare Keel tiers <ArrowRight className="size-4" /></Link></div><div className="grid gap-3 sm:grid-cols-3"><RateCard label="Residential" price="$65" suffix="/ hour" detail="On-site home rate. $69 remote session." href="/residential" /><RateCard label="Commercial" price="$135" suffix="/ hour" detail="$497 network audit as the front door." href="/commercial" /><RateCard label="Keel" price="$900" suffix="setup from" detail="Estimate follow-up, then $99 / month." href="/pricing" /></div></div></section>

        <section className="noise bg-paper text-paper-ink"><div className="section-shell py-20 sm:py-28"><div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start"><div><p className="eyebrow text-keel">Keel · live walkthrough</p><h2 className="display mt-4 text-5xl leading-[0.98]">A better handoff after the missed call.</h2><p className="mt-5 max-w-md leading-7 text-paper-mute">No talking robot in this version. One approved text, a booking link, a person in the loop, and a log when something needs attention.</p><div className="mt-7 flex flex-wrap gap-3"><Link to="/services" className="button-primary bg-keel text-paper hover:bg-[#d26847]">See the two offers <ArrowRight className="size-4" /></Link><Link to="/how-it-works" className="button-secondary border-paper-line text-paper-ink">How it works</Link></div></div><div className="rounded-[1.7rem] bg-paper-ink p-4 text-paper shadow-2xl"><div className="rounded-[1.25rem] border border-white/10 bg-black/25 p-5 sm:p-7"><div className="flex items-center justify-between text-xs text-paper-mute"><span>Keel demo / North & Pine</span><span>6:42 pm</span></div><div key={step} className="swap-in mt-16 min-h-44"><p className="text-xs uppercase tracking-[0.16em] text-paper-mute">Step {String(step + 1).padStart(2, "0")}</p><h3 className="display mt-3 text-3xl">{beat.t}</h3><p className="mt-3 max-w-md text-sm leading-6 text-paper/75">{beat.d}</p>{"meta" in beat && beat.meta ? <p className="mt-4 text-xs text-paper-mute">{beat.meta}</p> : null}</div><div className="mt-8 flex items-center gap-2">{WALK.map((item, index) => <button key={item.t} type="button" aria-label={`Show step ${index + 1}`} aria-pressed={index === step} onClick={() => setStep(index)} className={`h-2 flex-1 rounded-full transition-colors ${index === step ? "bg-keel" : "bg-white/15"}`} />)}</div></div></div></div></div></section>

        <section id="book" className="section-shell scroll-mt-24 py-20 sm:py-28"><Book /></section>
        <section id="contact" className="border-t border-line bg-panel/40"><div className="section-shell grid gap-10 py-20 lg:grid-cols-[0.75fr_1.25fr] lg:items-start"><div><Eyebrow>Start a conversation</Eyebrow><h2 className="display mt-4 text-4xl">Write the job in plain language.</h2><p className="mt-5 text-sm leading-7 text-mist">Tell the desk what is failing, what is changing, or what keeps getting missed. The next step is a clear scope — not a sales maze.</p><p className="mt-6 text-sm"><a className="text-signal" href={PHONE_TEL}>{PHONE}</a> <span className="text-line">·</span> <a href={`mailto:${OPS}`} className="hover:text-signal">{OPS}</a></p></div><RequestForm needs={HOME_NEEDS_WIDE} subject="Service request — Seraphtek" storageKey="seraphtek-requests" /></div></section>
      </main>
    </Shell>
  );
}

function ArrowUpRightIcon() { return <ArrowRight className="size-3.5" />; }
function Stat({ value, label }: { value: string; label: string }) { return <div><p className="display text-2xl text-signal tabular-nums">{value}</p><p className="mt-1 text-[0.68rem] uppercase tracking-[0.13em] text-mist">{label}</p></div>; }
function Lane({ icon, title, text, href }: { icon: React.ReactNode; title: string; text: string; href: string }) { return <Link to={href} className="card-lift group rounded-[1.15rem] border border-line bg-ink p-5"><span className="grid size-10 place-items-center rounded-xl border border-line text-signal transition-colors group-hover:border-signal">{icon}</span><h3 className="mt-8 text-lg font-medium">{title}</h3><p className="mt-3 min-h-20 text-sm leading-6 text-mist">{text}</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-signal">Open lane <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></span></Link>; }
function RateCard({ label, price, suffix, detail, href }: { label: string; price: string; suffix: string; detail: string; href: string }) { return <Link to={href} className="card-lift rounded-[1.15rem] border border-line bg-panel p-5"><p className="text-xs font-semibold uppercase tracking-[0.14em] text-mist">{label}</p><p className="display mt-6 text-4xl text-fg">{price}<span className="font-sans text-sm text-mist"> {suffix}</span></p><p className="mt-3 text-sm leading-6 text-mist">{detail}</p><span className="mt-5 inline-flex items-center gap-1 text-sm text-signal">View detail <ArrowRight className="size-3.5" /></span></Link>; }
