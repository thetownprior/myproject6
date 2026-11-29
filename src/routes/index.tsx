import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Shell, Eyebrow, H1 } from "@/components/shell";
import { Book, RequestForm } from "@/components/bits";
import { HOME_NEEDS_WIDE, OPS, PHONE, PHONE_TEL, WALK } from "@/lib/catalog";

export const Route = createFileRoute("/")({ component: Home });

const RISE = [
  ["R", "Remediate", "Find what is failing. Fix it. No padded hours."],
  ["I", "Integrate", "Devices, accounts, and networks made to work as one."],
  ["S", "Secure", "Cleanup, access, backups. Quiet protection."],
  ["E", "Evolve", "Tune-ups, upgrades, prepaid hours. Keep the environment moving."],
];

const STEPS = [
  ["01", "Request", "Tell me what is failing, or book a slot. Residential, business, municipal, or findable."],
  ["02", "Diagnose", "I confirm scope and quote a total range before anything starts. No surprise hours."],
  ["03", "Resolve", "On-site or remote. Flat rates when the job is known. Hourly only when it is not."],
  ["04", "Close", "You get a clear summary of what was done. Prepaid hours if you want a standing buffer."],
];

function Home() {
  const [step, setStep] = useState(0);
  const beat = WALK[step]!;
  return (
    <Shell>
      <main>
        <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-[1.2fr_0.8fr] md:py-24">
          <div>
            <Eyebrow>Residential · Commercial · Municipal</Eyebrow>
            <H1>
              We keep systems running.
              <span className="mt-2 block text-mist">Clear prices. Direct work.</span>
            </H1>
            <p className="mt-5 max-w-xl text-lg text-mist">
              Residential, commercial, and local government. On-site or remote. Same operator. Same pricing discipline.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#book" className="inline-flex min-h-11 items-center rounded-full bg-signal px-4 text-sm font-medium text-ink">
                Book a service call
              </a>
              <Link to="/residential" className="inline-flex min-h-11 items-center rounded-full border border-line px-4 text-sm">
                Residential rates
              </Link>
            </div>
            <p className="mt-5 text-sm text-mist">
              <a className="text-fg" href={PHONE_TEL}>{PHONE}</a>
              {" · "}
              <a className="text-fg" href={`mailto:${OPS}`}>{OPS}</a>
            </p>
            <p className="mt-6 text-xs tracking-[0.18em] text-mist uppercase">MA · ME · NH · RI · CT</p>
            <p className="mt-2 text-sm text-mist">Remediate · Integrate · Secure · Evolve</p>
          </div>
          <aside className="rounded-3xl border border-line bg-panel p-6">
            <p className="text-xs tracking-[0.16em] text-keel uppercase">Keel · on the same desk</p>
            <p className="display mt-3 text-3xl leading-tight">The call you missed still has a next step.</p>
            <p className="mt-3 text-sm text-mist">
              A text after a missed call, and follow-up after an estimate. Setup is a fixed fee. The monthly covers hosting, watching, and a limited number of changes.
            </p>
            <ol className="mt-5 space-y-2 text-sm">
              <li>6:42pm — Call missed</li>
              <li>6:43pm — One text, with a booking link</li>
              <li>Next morning — You confirm the time</li>
            </ol>
            <p className="mt-3 text-xs text-mist">Example only · not a client. North & Pine is a fictional shop.</p>
            <Link to="/services" className="mt-4 inline-flex text-sm text-signal">
              The two systems for sale
            </Link>
          </aside>
        </section>

        <section id="rise" className="scroll-mt-24 border-t border-line">
          <div className="mx-auto max-w-6xl px-4 py-16">
            <Eyebrow>Method</Eyebrow>
            <h2 className="display mt-2 text-4xl">RISE</h2>
            <p className="mt-2 text-mist">How the work is done. Not a slogan bolted on after the fact.</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {RISE.map(([k, t, d]) => (
                <article key={k} className="rounded-2xl border border-line bg-panel p-5">
                  <p className="display text-3xl text-signal">{k}</p>
                  <h3 className="mt-3 font-medium">{t}</h3>
                  <p className="mt-2 text-sm text-mist">{d}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-line">
          <div className="mx-auto max-w-6xl px-4 py-16">
            <h2 className="display text-3xl">Service lines</h2>
            <p className="mt-2 text-mist">Residential, commercial, and municipal. Three lines. One operator.</p>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <Line title="Residential" body="Homes and on-site systems. Repair, setup, Wi-Fi, networks, virus removal. I come to you, or I connect remotely." href="/residential" cta="Residential menu" />
              <Line title="Commercial" body="Small-to-mid sized firms that need a competent operator, not a retainer theater. Setup, networks, workstation issues, and practical security hygiene. Scoped work. Written range first." href="/commercial" cta="Commercial inquiry" />
              <Line title="Local Government" body="Libraries, schools, municipal courts, town halls, police and fire, other municipal properties. Straight communication. No vendor fog." href="/contact" cta="Municipal inquiry" />
            </div>
          </div>
        </section>

        <section className="border-t border-line bg-panel">
          <div className="mx-auto grid max-w-6xl gap-6 px-4 py-16 md:grid-cols-2">
            <div>
              <h2 className="display text-3xl">Rates</h2>
              <p className="mt-2 text-mist">Homes and shops. Separate menus. Residential flats and hourly live on their own page. Commercial keeps quoted ranges — including shop versions of the jobs that also happen at home.</p>
            </div>
            <div className="grid gap-4">
              <article className="rounded-2xl border border-line bg-ink p-5">
                <p className="text-sm text-mist">Residential</p>
                <p className="display mt-2 text-4xl">$65 <span className="text-lg text-mist">/ hour on-site</span></p>
                <p className="mt-2 text-sm text-mist">$69 remote. Published flats for virus, Wi-Fi, setup, backup, cameras, NAS, and the rest of the home menu. Pay the SKU or request a range item.</p>
                <Link to="/residential" className="mt-3 inline-flex text-sm text-signal">Residential menu</Link>
              </article>
              <article className="rounded-2xl border border-line bg-ink p-5">
                <p className="text-sm text-mist">Commercial</p>
                <p className="display mt-2 text-4xl">$135 <span className="text-lg text-mist">/ hour reference</span></p>
                <p className="mt-2 text-sm text-mist">$497 network audit as the front door. Quoted workstation, Wi-Fi, printer, Microsoft 365, NAS, VPN, conference room, and closet jobs — not the residential Stripe table.</p>
                <Link to="/commercial" className="mt-3 inline-flex text-sm text-signal">Commercial rates</Link>
              </article>
            </div>
          </div>
        </section>

        <section className="border-t border-line">
          <div className="mx-auto max-w-6xl px-4 py-16">
            <Eyebrow>Process</Eyebrow>
            <h2 className="display mt-2 text-3xl">How it works</h2>
            <ol className="mt-8 grid gap-4 md:grid-cols-4">
              {STEPS.map(([n, t, d]) => (
                <li key={n} className="rounded-2xl border border-line p-5">
                  <p className="text-xs text-signal">{n}</p>
                  <h3 className="mt-2 font-medium">{t}</h3>
                  <p className="mt-2 text-sm text-mist">{d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-paper text-paper-ink">
          <div className="mx-auto max-w-6xl px-4 py-16">
            <p className="text-xs font-medium tracking-[0.16em] text-keel uppercase">Keel · Maine and the United States · one founder</p>
            <h2 className="display mt-3 text-4xl leading-tight sm:text-5xl">The call you missed still has a next step.</h2>
            <p className="mt-4 max-w-2xl text-paper-mute">
              Keel builds a small number of business automations for shops and trades: a text after a missed call, and follow-up after an estimate. Setup is a fixed fee. The monthly covers hosting, watching, and a limited number of changes.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/contact" className="inline-flex min-h-11 items-center rounded-full bg-keel px-4 text-sm font-medium text-paper">Request a consultation</Link>
              <Link to="/pricing" className="inline-flex min-h-11 items-center rounded-full border border-paper-line px-4 text-sm">See planning prices</Link>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["Recover the call", "A missed ring gets a text while the job is still warm."],
                ["Follow the estimate", "Quiet quotes get a planned follow-up, then stop when someone replies."],
                ["Leave the retyping", "The first systems connect the phone, the inbox, and the calendar you have."],
                ["See the week", "You get a count of what ran, what failed, and what needs a person."],
              ].map(([t, d]) => (
                <article key={t} className="rounded-2xl border border-paper-line bg-white/60 p-4">
                  <h3 className="font-medium">{t}</h3>
                  <p className="mt-2 text-sm text-paper-mute">{d}</p>
                </article>
              ))}
            </div>

            <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <p className="text-xs tracking-[0.14em] text-paper-mute uppercase">Offered now</p>
                <h3 className="display mt-2 text-3xl">Two systems. The rest wait until these are boringly reliable.</h3>
                <Link to="/services" className="mt-3 inline-flex text-sm underline">All eight, including the ones not sold yet</Link>
                <article className="mt-6 border-t border-paper-line pt-4">
                  <h4 className="font-medium">Missed-call text-back</h4>
                  <p className="mt-1 text-sm text-paper-mute">From $1,200 to install and $149 a month. No talking robot in this version.</p>
                </article>
                <article className="mt-4 border-t border-paper-line pt-4">
                  <h4 className="font-medium">Estimate follow-up</h4>
                  <p className="mt-1 text-sm text-paper-mute">From $900 to install and $99 a month. It stops when they reply.</p>
                </article>
              </div>
              <div>
                <p className="text-xs tracking-[0.14em] text-paper-mute uppercase">Example walkthrough</p>
                <h3 className="display mt-2 text-3xl">What the first missed-call system actually does.</h3>
                <p className="mt-2 text-sm text-paper-mute">This is a demonstration with invented names and an invented phone number. It is not a result from a customer.</p>
                <div className="mt-5 rounded-[2rem] border border-paper-ink/15 bg-paper-ink p-4 text-paper">
                  <div className="mx-auto max-w-xs rounded-[1.5rem] border border-white/10 bg-black/40 p-4">
                    <p className="text-xs text-paper-mute">6:42 · Keel demo · Mobile</p>
                    <p className="mt-3 text-sm">Missed call</p>
                    <p className="display text-2xl">(415) 555-0148</p>
                    <p className="mt-1 text-xs text-paper-mute">Voicemail · 0:04 · 6:42pm · office closed</p>
                    <p className="mt-4 text-sm font-medium">{beat.t}</p>
                    <p className="mt-1 text-sm text-paper/80">{beat.d}</p>
                    {"meta" in beat && beat.meta ? <p className="mt-2 text-xs text-paper-mute">{beat.meta}</p> : null}
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {WALK.map((w, i) => (
                      <button
                        key={w.t}
                        type="button"
                        onClick={() => setStep(i)}
                        className={`min-h-11 rounded-full px-3 text-sm ${i === step ? "bg-keel text-paper" : "bg-white/10"}`}
                      >
                        0{i + 1}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <h3 className="display text-3xl">Entry prices, in writing.</h3>
              <p className="mt-2 max-w-2xl text-sm text-paper-mute">These are planning prices for a written scope, not a claim about what other agencies charge or what anyone has paid.</p>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[36rem] text-left text-sm">
                  <thead className="text-paper-mute">
                    <tr>
                      <th className="py-2 font-medium">Entry</th>
                      <th className="py-2 font-medium">Setup</th>
                      <th className="py-2 font-medium">Monthly</th>
                      <th className="py-2 font-medium">Included usage</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t border-paper-line">
                      <td className="py-3">Missed-call text-back</td>
                      <td>$1,200</td>
                      <td>$149</td>
                      <td>300 text segments a month</td>
                    </tr>
                    <tr className="border-t border-paper-line">
                      <td className="py-3">Estimate follow-up</td>
                      <td>$900</td>
                      <td>$99</td>
                      <td>Email only. No texting.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <Link to="/pricing" className="mt-4 inline-flex text-sm underline">Core and premium, and what is not included</Link>
            </div>
          </div>
        </section>

        <section id="web" className="scroll-mt-24 border-t border-line">
          <div className="mx-auto max-w-6xl px-4 py-16">
            <Eyebrow>Quoted production</Eyebrow>
            <h2 className="display mt-2 text-3xl">Website · SEO · AEO</h2>
            <p className="mt-2 max-w-2xl text-mist">A site that states the work, then the work that makes it findable. Kept off the residential Stripe table on purpose. Written range first. No rank-#1 promises.</p>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <Card title="Website Creation" body="Who you are, what you do, how to reach you. Fast on a phone. Not a $99 template mill." lines={["Operator site · 1–3 pages", "$797–$1,497", "Multi-page site", "$1,497–$2,497"]} cta="Request a site quote" href="/contact" />
              <Card title="Local SEO" body="Google Business Profile, consistent name/address/phone, service pages, sitemap. Maps move on reviews and GBP — not a pretty homepage." lines={["Local SEO foundation", "$497–$897", "Monthly SEO retainer", "$197–$347 / month"]} cta="Request SEO" href="/contact" />
              <Card title="AEO" body="Answer Engine Optimization. Schema, FAQ, and entity clarity so Google AI Overviews, ChatGPT, Gemini, and Perplexity can cite the business accurately." lines={["AEO pack", "$347–$597"]} cta="Request AEO" href="/contact" />
            </div>
            <article className="mt-4 rounded-2xl border border-line bg-panel p-5">
              <p className="text-xs tracking-wide text-mist uppercase">Combined · quoted</p>
              <h3 className="mt-2 text-xl font-medium">Site + Findable · $1,497–$2,497</h3>
              <p className="mt-2 text-sm text-mist">Operator site, local SEO foundation, and AEO pack scoped as one job. Multi-page builds and monthly retainers quoted on top. Range before work. No unpublished guesswork.</p>
              <a className="mt-3 inline-flex text-sm text-signal" href={`mailto:${OPS}?subject=Request%20%E2%80%94%20Site%20%2B%20Findable`}>Request this package</a>
            </article>
          </div>
        </section>

        <section id="advisory" className="scroll-mt-24 border-t border-line">
          <div className="mx-auto max-w-6xl px-4 py-16">
            <Eyebrow>Separate from IT</Eyebrow>
            <h2 className="display mt-2 text-3xl">AI · Cryptocurrency · Automation</h2>
            <p className="mt-2 max-w-2xl text-mist">Advisory and production work. Different knowledge. Different pricing. Kept off the residential table on purpose. The live automation practice is Keel — its planning prices are above. This card is Seraphtek’s published advisory range, including work that is not sold yet.</p>
            <div className="mt-8 grid gap-4 lg:grid-cols-2">
              <article className="rounded-2xl border border-line p-5">
                <h3 className="font-medium">AI Services</h3>
                <ul className="mt-3 space-y-2 text-sm text-mist">
                  <li className="flex justify-between gap-4"><span>AI Strategy Session</span><span className="text-fg">$397</span></li>
                  <li className="flex justify-between gap-4"><span>AI Implementation Sprint</span><span className="text-fg">$1,997–$3,497</span></li>
                  <li className="flex justify-between gap-4"><span>Monthly AI Advisory</span><span className="text-fg">$897 / month</span></li>
                </ul>
              </article>
              <article className="rounded-2xl border border-line p-5">
                <h3 className="font-medium">Cryptocurrency Consultation</h3>
                <ul className="mt-3 space-y-2 text-sm text-mist">
                  <li className="flex justify-between gap-4"><span>Crypto Orientation Session</span><span className="text-fg">$347</span></li>
                  <li className="flex justify-between gap-4"><span>Security & Setup Review</span><span className="text-fg">$697–$997</span></li>
                  <li className="flex justify-between gap-4"><span>Ongoing Advisory</span><span className="text-fg">$997–$1,497 / month</span></li>
                </ul>
                <p className="mt-3 text-xs text-mist">Educational and operational only. No investment advice.</p>
              </article>
              <article className="rounded-2xl border border-line p-5">
                <h3 className="font-medium">Automation Production</h3>
                <ul className="mt-3 space-y-2 text-sm text-mist">
                  <li className="flex justify-between gap-4"><span>Process Audit</span><span className="text-fg">$497</span></li>
                  <li className="flex justify-between gap-4"><span>Single Automation Build</span><span className="text-fg">$1,497–$2,997</span></li>
                  <li className="flex justify-between gap-4"><span>Multi-Process System</span><span className="text-fg">$4,497+</span></li>
                </ul>
                <p className="mt-3 text-sm">The two systems actually offered today are on <Link to="/services" className="text-signal">Keel</Link>. This wider card stays published.</p>
              </article>
              <article className="rounded-2xl border border-line p-5">
                <h3 className="font-medium">EL — Elevated Levolution</h3>
                <p className="mt-2 text-sm text-mist">A swarm of AI agents that can think, plan, research, code, and take real actions on a computer — running primarily on the user’s own machine instead of the cloud.</p>
                <ul className="mt-3 space-y-2 text-sm text-mist">
                  <li className="flex justify-between gap-4"><span>Core License (one-time)</span><span className="text-fg">$197–$247</span></li>
                  <li className="flex justify-between gap-4"><span>Continuity Plan</span><span className="text-fg">$19 / month or $179 / year</span></li>
                </ul>
                <p className="mt-3 text-xs tracking-wide text-mist uppercase">Next year · TBA</p>
                <h3 className="mt-6 font-medium">AI-assisted Cybersecurity Services</h3>
                <p className="mt-2 text-sm text-mist">Coming soon. No claims until the offering is ready. This space is reserved so the map stays honest.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="border-t border-line">
          <div className="mx-auto max-w-6xl px-4 py-16">
            <h2 className="display text-3xl">Service area</h2>
            <p className="mt-2">Massachusetts. Maine. New Hampshire. Rhode Island. Connecticut.</p>
            <p className="mt-3 max-w-2xl text-sm text-mist">LLC. One operator accountable for the work. 1099 technicians only when the job requires more hands. Transparent pricing is the point — not a marketing layer.</p>
            <p className="mt-4 flex flex-wrap gap-2 text-sm">
              {["MA", "ME", "NH", "RI", "CT"].map((s) => (
                <span key={s} className="rounded-full border border-line px-3 py-2">{s}</span>
              ))}
            </p>
          </div>
        </section>

        <section className="border-t border-line">
          <div className="mx-auto max-w-6xl px-4 py-16">
            <Book />
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 border-t border-line">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 lg:grid-cols-2">
            <div>
              <h2 className="display text-3xl">Request service.</h2>
              <p className="mt-3 text-mist">Residential, commercial, municipal, or a site that needs to be found. Book a service call on the calendar, call, or write the operator. Same range-before-work rule. Published home packages live on Residential. Keel consultations use the same form — pick the Keel line under Need.</p>
              <p className="mt-4 text-sm">
                <a className="text-signal" href={PHONE_TEL}>{PHONE}</a>
                {" · "}
                <a href={`mailto:${OPS}`}>{OPS}</a>
              </p>
            </div>
            <RequestForm needs={HOME_NEEDS_WIDE} subject="Service request — Seraphtek" storageKey="seraphtek-requests" />
          </div>
        </section>
      </main>
    </Shell>
  );
}

function Line({ title, body, href, cta }: { title: string; body: string; href: string; cta: string }) {
  return (
    <article className="flex flex-col rounded-2xl border border-line p-5">
      <h3 className="text-xl font-medium">{title}</h3>
      <p className="mt-2 flex-1 text-sm text-mist">{body}</p>
      <a href={href} className="mt-4 text-sm text-signal">{cta}</a>
    </article>
  );
}

function Card({ title, body, lines, cta, href }: { title: string; body: string; lines: string[]; cta: string; href: string }) {
  return (
    <article className="rounded-2xl border border-line p-5">
      <h3 className="font-medium">{title}</h3>
      <p className="mt-2 text-sm text-mist">{body}</p>
      <dl className="mt-4 space-y-1 text-sm">
        {lines.map((line, i) => (
          <div key={line} className={i % 2 ? "text-fg" : "text-mist"}>{line}</div>
        ))}
      </dl>
      <a href={href} className="mt-4 inline-flex text-sm text-signal">{cta}</a>
    </article>
  );
}
