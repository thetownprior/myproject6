import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, MapPin, Phone, ShieldCheck, Wrench } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Shell, Eyebrow, H1 } from "@/components/shell";
import { Book, RequestForm } from "@/components/bits";
import { HOME_NEEDS, PHONE_TEL, WALK } from "@/lib/catalog";

export const Route = createFileRoute("/")({ component: Home });

type Mode = "home" | "business" | "keel";
const MODES = [
  {
    id: "home" as const,
    label: "Home technology",
    title: "Get the Wi-Fi, computer, or home office working again.",
    text: "Residential support for devices, networks, accounts, and backups.",
    href: "/residential",
    cta: "Explore home IT",
    price: "From $65 / hour",
  },
  {
    id: "business" as const,
    label: "Business technology",
    title: "Keep the systems behind your work dependable.",
    text: "Practical support for offices, shops, property, and local organizations.",
    href: "/commercial",
    cta: "Explore business IT",
    price: "$135 / hour · written range first",
  },
  {
    id: "keel" as const,
    label: "Keel automation",
    title: "Make sure the next customer gets a reply.",
    text: "Small, accountable follow-up systems for missed calls and estimates.",
    href: "/services",
    cta: "Explore Keel",
    price: "Setup + a defined monthly plan",
  },
];

const REQUEST_NEEDS = [...HOME_NEEDS, "Business IT inquiry", "Municipal IT inquiry", "Other technology request"];

const RISE = [
  ["R", "Repair", "Fix the problem in front of you."],
  ["I", "Improve", "Make the next time easier."],
  ["S", "Secure", "Protect the systems that matter."],
  ["E", "Explain", "Leave the work clear and documented."],
] as const;

function Home() {
  const [mode, setMode] = useState<Mode>("home");
  const [step, setStep] = useState(0);
  const active = MODES.find((item) => item.id === mode)!;

  return (
    <Shell>
      <main>
        <section className="section-shell grid gap-12 py-16 sm:py-24 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
          <div className="reveal-up">
            <Eyebrow>Seraphtek · Independent technology support · New England</Eyebrow>
            <H1>Technology that works. People who actually fix it.</H1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-mist sm:text-xl">
              Clear help for homes and businesses. Straight answers, defined scope, and a real person responsible for the work.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#book" className="button-primary">Book a service call <ArrowRight className="size-4" /></a>
              <Link to="/pricing" className="button-secondary">See pricing</Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3 text-sm text-mist">
              <a className="inline-flex items-center gap-2 text-fg hover:text-signal" href={PHONE_TEL}>
                <Phone className="size-4 text-signal" /> (603) 212-1165
              </a>
              <span className="inline-flex items-center gap-2"><MapPin className="size-4 text-signal" /> MA · ME · NH · RI · CT</span>
            </div>
          </div>

          <div className="glass-panel rounded-[1.7rem] p-3 reveal-up">
            <div className="rounded-[1.25rem] bg-panel p-5 sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <p className="eyebrow">Choose your starting point</p>
                <span className="text-xs text-mist">01 / 03</span>
              </div>
              <div className="mt-6 grid gap-2">
                {MODES.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={item.id === mode}
                    onClick={() => setMode(item.id)}
                    className={`flex min-h-14 items-center justify-between gap-3 rounded-xl border px-4 text-left transition-colors ${
                      item.id === mode
                        ? item.id === "keel"
                          ? "border-keel bg-keel text-paper"
                          : "border-signal bg-signal text-ink"
                        : "border-line text-fg hover:border-signal/60"
                    }`}
                  >
                    <span className="text-sm font-semibold sm:text-base">{item.label}</span>
                    <ArrowRight className="size-4 shrink-0" />
                  </button>
                ))}
              </div>
              <article key={active.id} className="swap-in mt-6 border-t border-line pt-6" aria-live="polite">
                <p className={`text-sm font-semibold ${mode === "keel" ? "text-keel" : "text-signal"}`}>{active.price}</p>
                <h2 className="display mt-3 text-3xl leading-tight sm:text-4xl">{active.title}</h2>
                <p className="mt-3 text-sm leading-6 text-mist">{active.text}</p>
                <Link to={active.href} className={`mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold ${mode === "keel" ? "text-keel" : "text-signal"}`}>
                  {active.cta} <ArrowRight className="size-4" />
                </Link>
              </article>
            </div>
          </div>
        </section>

        <section className="border-y border-line bg-panel/45">
          <div className="section-shell grid gap-5 py-7 sm:grid-cols-3">
            <Trust title="Clear before work starts" body="Know the rate or written range before the work begins." icon={<Check className="size-5" />} />
            <Trust title="A person stays accountable" body="No mystery handoff and no pretending automation is a person." icon={<ShieldCheck className="size-5" />} />
            <Trust title="Practical, not theatrical" body="Fix the issue. Explain the change. Leave a usable system." icon={<Wrench className="size-5" />} />
          </div>
        </section>

        <CostEstimator />

        <section className="section-shell py-20 sm:py-28">
          <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-end">
            <div><Eyebrow>The Seraphtek method</Eyebrow><h2 className="display mt-4 text-5xl leading-none">Good work should be easy to understand.</h2></div>
            <p className="max-w-xl text-lg leading-8 text-mist">The goal is not to make technology sound complicated. It is to make the problem smaller, the next step clearer, and the result easier to live with.</p>
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {RISE.map(([letter, title, body]) => (
              <article key={letter} className="card-lift rounded-2xl border border-line bg-panel p-5">
                <span className="display text-5xl text-signal">{letter}</span>
                <h3 className="mt-8 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-mist">{body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="noise bg-paper text-paper-ink">
          <div className="section-shell grid gap-10 py-20 sm:py-28 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <div>
              <p className="eyebrow text-keel">Keel · Business automation</p>
              <h2 className="display mt-4 text-5xl leading-[0.98]">The call you missed still has a next step.</h2>
              <p className="mt-5 max-w-md text-base leading-7 text-paper-mute">
                Keel builds focused follow-up systems for calls and estimates. You approve the wording. A person stays in charge of the customer relationship.
              </p>
              <Link to="/services" className="button-primary mt-7 bg-keel text-paper hover:bg-[#b95c42]">
                Explore Keel <ArrowRight className="size-4" />
              </Link>
              <p className="mt-4 text-xs leading-5 text-paper-mute">Separate automation offer from Seraphtek's hands-on IT support.</p>
            </div>
            <div className="rounded-[1.7rem] bg-paper-ink p-4 text-paper">
              <div className="rounded-[1.25rem] border border-white/10 bg-black/25 p-6 sm:p-8">
                <div className="flex items-center justify-between text-xs text-paper-mute">
                  <span>Example workflow · not a customer result</span>
                  <span>Step {step + 1} / {WALK.length}</span>
                </div>
                <div key={step} className="swap-in mt-12 min-h-36">
                  <h3 className="display text-3xl">{WALK[step]!.t}</h3>
                  <p className="mt-3 max-w-md text-sm leading-6 text-paper/75">{WALK[step]!.d}</p>
                </div>
                <div className="mt-8 flex gap-2" aria-label="Workflow steps">
                  {WALK.map((item, index) => (
                    <button
                      key={item.t}
                      type="button"
                      aria-label={`Show workflow step ${index + 1}: ${item.t}`}
                      aria-pressed={step === index}
                      onClick={() => setStep(index)}
                      className={`h-2 flex-1 rounded-full transition-colors ${step === index ? "bg-keel" : "bg-white/15 hover:bg-white/30"}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="book" className="section-shell scroll-mt-24 py-20 sm:py-28"><Book /></section>

        <section className="border-t border-line bg-panel/40">
          <div className="section-shell grid gap-10 py-20 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
            <div><Eyebrow>Start a conversation</Eyebrow><h2 className="display mt-4 text-4xl">Tell us what is stuck.</h2><p className="mt-5 text-base leading-7 text-mist">Use plain language. Include what is happening and what you need the system to do.</p></div>
            <RequestForm needs={REQUEST_NEEDS} subject="Service request — Seraphtek" storageKey="seraphtek-requests" />
          </div>
        </section>
      </main>
    </Shell>
  );
}

type EstimateKind = "visit" | "remote" | "business" | "keel";
function CostEstimator() {
  const [kind, setKind] = useState<EstimateKind>("visit");
  const [hours, setHours] = useState(2);
  const labels: Record<EstimateKind, string> = {
    visit: "Residential on-site",
    remote: "Remote support",
    business: "Business IT",
    keel: "Keel · estimate follow-up",
  };
  const estimate = kind === "visit" ? 65 * Math.max(1, hours) : kind === "remote" ? 69 : kind === "business" ? 135 * Math.max(1, hours) : 900;
  const suffix =
    kind === "visit" ? `for ${Math.max(1, hours)} hour${hours === 1 ? "" : "s"}` :
    kind === "remote" ? "for one session, up to 45 minutes" :
    kind === "business" ? `for about ${Math.max(1, hours)} hour${hours === 1 ? "" : "s"} · written range first` :
    "setup · then $99 / month";
  const destination = kind === "keel" ? "/pricing" : kind === "business" ? "/commercial" : "/residential";

  return (
    <section className="section-shell py-16 sm:py-20">
      <div className="grid gap-10 rounded-[1.7rem] border border-line bg-panel p-6 sm:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div><Eyebrow>Published starting points</Eyebrow><h2 className="display mt-4 text-4xl leading-tight">Know the shape of the cost.</h2><p className="mt-4 max-w-md text-base leading-7 text-mist">Choose the closest service. This is a planning figure, not a final quote; scope is confirmed before work starts.</p></div>
        <div>
          <div className="grid gap-2 sm:grid-cols-2">
            {(Object.keys(labels) as EstimateKind[]).map((item) => (
              <button key={item} type="button" aria-pressed={item === kind} onClick={() => setKind(item)} className={`min-h-14 rounded-xl border px-4 text-left text-sm font-semibold transition-colors ${item === kind ? item === "keel" ? "border-keel bg-keel text-paper" : "border-signal bg-signal text-ink" : "border-line text-fg hover:border-signal/60"}`}>{labels[item]}</button>
            ))}
          </div>
          {kind !== "remote" && kind !== "keel" ? (
            <label className="mt-5 grid gap-2 text-sm"><span>How many hours should we plan for?</span><select value={hours} onChange={(event) => setHours(Number(event.target.value))} className="min-h-12 rounded-xl border border-line bg-ink px-4 text-fg"><option value="1">1 hour</option><option value="2">2 hours</option><option value="3">3 hours</option><option value="4">4 hours</option></select></label>
          ) : null}
          <div className="mt-5 rounded-2xl bg-ink p-5 text-fg" aria-live="polite">
            <p className="text-xs uppercase tracking-[0.15em] text-mist">Planning figure</p>
            <p className={`display mt-2 text-5xl ${kind === "keel" ? "text-keel" : "text-signal"}`}>${estimate.toLocaleString()}</p>
            <p className="mt-2 text-sm text-mist">{suffix}</p>
            <Link to={destination} className={`mt-5 inline-flex items-center gap-2 text-sm font-semibold ${kind === "keel" ? "text-keel" : "text-signal"}`}>See scope and details <ArrowRight className="size-4" /></Link>
          </div>
          {kind === "keel" ? <p className="mt-3 text-xs leading-5 text-mist">Estimate follow-up Entry tier. Missed-call text-back starts at $1,200 setup + $149 / month.</p> : null}
        </div>
      </div>
    </section>
  );
}

function Trust({ icon, title, body }: { icon: ReactNode; title: string; body: string }) {
  return <div className="flex items-start gap-3"><span className="grid size-10 shrink-0 place-items-center rounded-xl border border-line text-signal">{icon}</span><div><h2 className="text-sm font-semibold">{title}</h2><p className="mt-1 text-xs leading-5 text-mist">{body}</p></div></div>;
}
