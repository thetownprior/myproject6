import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Check, ChevronDown, Search, Send } from "lucide-react";
import { useMemo, useState, type FormEvent } from "react";
import { CAL, CAL_ON, OPS, PHONE, PHONE_TEL, QUOTED, STATES, groupsOf, type Sku } from "@/lib/catalog";

export function Pay({ href, children = "Pay" }: { href: string; children?: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="button-primary">
      {children} <ArrowUpRight className="size-3.5" />
    </a>
  );
}

export function Ghost({ href, children }: { href: string; children: React.ReactNode }) {
  return <a href={href} className="button-secondary">{children}</a>;
}

export function SkuList({ rows, shop }: { rows: Sku[]; shop?: boolean }) {
  const groups = groupsOf(rows);
  const [group, setGroup] = useState("All");
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const clean = query.trim().toLowerCase();
    return rows.filter((row) => (group === "All" || row.group === group) && (!clean || `${row.name} ${row.note ?? ""}`.toLowerCase().includes(clean)));
  }, [group, query, rows]);
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="eyebrow">Browse the menu</p>
          <h3 className="display mt-2 text-3xl">Only open what you need.</h3>
        </div>
        <label className="relative block min-w-64">
          <span className="sr-only">Search service menu</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-mist" />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search a job" className="h-11 w-full rounded-full border border-line bg-panel pl-10 pr-4 text-sm outline-none placeholder:text-mist/70" />
        </label>
      </div>
      <div className="tab-row" role="tablist" aria-label="Service categories">
        <button type="button" role="tab" aria-selected={group === "All"} className="tab-button" onClick={() => setGroup("All")}>All services</button>
        {groups.map(({ group: name }) => (
          <button key={name} type="button" role="tab" aria-selected={group === name} className="tab-button" onClick={() => setGroup(name)}>{name}</button>
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {filtered.map((item) => (
          <article key={item.name} className="card-lift rounded-[1.15rem] border border-line bg-panel p-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.13em] text-mist">{item.group}</p>
                <h4 className="mt-2 text-sm font-medium leading-6">{item.name}</h4>
              </div>
              <p className="display shrink-0 text-xl text-signal">{item.price}</p>
            </div>
            {item.note ? <p className="mt-3 text-xs leading-5 text-mist">{item.note}</p> : null}
            {shop ? <p className="mt-3 text-[0.68rem] leading-5 text-mist">Low end of the range, plus $135/hour at checkout.</p> : null}
            <a href={item.href} target="_blank" rel="noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-1 text-xs font-semibold text-signal hover:text-fg">Open checkout <ArrowUpRight className="size-3.5" /></a>
          </article>
        ))}
      </div>
      {filtered.length === 0 ? <div className="rounded-[1.15rem] border border-dashed border-line p-8 text-center text-sm text-mist">No published job matches that search. Request a scoped range instead.</div> : null}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-[1.15rem] border border-signal/30 bg-panel p-5">
        <div><p className="font-medium">Need a job that is not on the menu?</p><p className="mt-1 text-sm text-mist">Written range first. Unpublished guesswork stays out of checkout.</p></div>
        <Pay href={QUOTED}>Pay quoted amount</Pay>
      </div>
    </div>
  );
}

export function Book() {
  return (
    <section id="book" className="scroll-mt-24">
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <div>
          <p className="eyebrow">Schedule</p>
          <h2 className="display mt-3 text-4xl leading-tight">Pick a time. Then we write the job.</h2>
          <p className="mt-4 text-sm leading-7 text-mist">On-site or remote. Booking holds the slot; scope and a range are still confirmed before work starts.</p>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-[1rem] border border-line bg-panel p-4"><p className="text-xs text-mist">On-site</p><p className="display mt-1 text-2xl">$65<span className="font-sans text-xs text-mist"> / hr</span></p><p className="mt-1 text-xs text-mist">60 min · Mon–Fri</p></div>
            <div className="rounded-[1rem] border border-line bg-panel p-4"><p className="text-xs text-mist">Remote</p><p className="display mt-1 text-2xl">$69</p><p className="mt-1 text-xs text-mist">45 min session</p></div>
          </div>
        </div>
        <div className="overflow-hidden rounded-[1.7rem] border border-line bg-panel shadow-2xl">
          <iframe title="Book on-site service" src="https://calendly.com/seraphtek/on-site-service-call?hide_event_type_details=1&hide_gdpr_banner=1&background_color=101419&text_color=eef3f4&primary_color=8fe0ef" className="h-[620px] w-full" />
        </div>
      </div>
      <p className="mt-4 text-sm text-mist">Calendar not loading? <a className="text-signal" href={CAL_ON}>Open on-site booking</a> <span className="text-line">·</span> <a className="text-signal" href={CAL}>Open in Calendly</a>. Call <a className="text-fg" href={PHONE_TEL}>{PHONE}</a>.</p>
    </section>
  );
}

export function RequestForm({ needs, subject, storageKey, intro, mail = OPS }: { needs: string[]; subject: string; storageKey: string; intro?: string; mail?: string }) {
  const [status, setStatus] = useState("");
  const [agree, setAgree] = useState(false);
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!agree) { setStatus("Agree to the Terms and Service Agreement before sending."); return; }
    const data = new FormData(event.currentTarget);
    const payload = {
      name: String(data.get("name") ?? ""), email: String(data.get("email") ?? ""), phone: String(data.get("phone") ?? ""), state: String(data.get("state") ?? ""), need: String(data.get("need") ?? ""), notes: String(data.get("notes") ?? ""), savedAt: new Date().toISOString(),
    };
    const prior = JSON.parse(localStorage.getItem(storageKey) || "[]") as unknown[];
    prior.push(payload);
    localStorage.setItem(storageKey, JSON.stringify(prior));
    const body = encodeURIComponent(`Name: ${payload.name}\nEmail: ${payload.email}\nPhone: ${payload.phone}\nState: ${payload.state}\nNeed: ${payload.need}\n\n${payload.notes}`);
    setStatus("Saved in this browser. Your mail app can send it — nothing was posted to a server.");
    window.location.href = `mailto:${mail}?subject=${encodeURIComponent(subject)}&body=${body}`;
  }
  return (
    <form onSubmit={onSubmit} className="glass-panel rounded-[1.7rem] p-5 sm:p-7">
      {intro ? <p className="mb-5 text-sm leading-6 text-mist">{intro}</p> : null}
      <div className="grid gap-4 sm:grid-cols-2">
        <Field name="name" label="Name" required />
        <Field name="email" label="Email" type="email" required />
        <Field name="phone" label="Phone" required />
        <label className="grid gap-2 text-sm"><span>State</span><select name="state" className="min-h-11 rounded-lg border border-line bg-ink px-3 text-fg outline-none" required>{STATES.map((state) => <option key={state}>{state}</option>)}</select></label>
      </div>
      <label className="mt-4 grid gap-2 text-sm"><span>What needs attention?</span><select name="need" className="min-h-11 rounded-lg border border-line bg-ink px-3 text-fg outline-none" required>{needs.map((need) => <option key={need}>{need}</option>)}</select></label>
      <label className="mt-4 grid gap-2 text-sm"><span>Short description</span><textarea name="notes" rows={4} className="rounded-lg border border-line bg-ink px-3 py-3 text-fg outline-none" placeholder="What is failing, changing, or getting missed?" /></label>
      <label className="mt-4 flex items-start gap-3 text-xs leading-5 text-mist"><input type="checkbox" className="mt-1 size-4 accent-signal" checked={agree} onChange={(event) => setAgree(event.target.checked)} /><span>I agree to the <Link to="/legal/terms" className="text-fg underline">Terms of Service</Link> and <Link to="/legal/service" className="text-fg underline">Service Agreement</Link>, and I am authorized to request work.</span></label>
      <div className="mt-5 flex flex-wrap items-center gap-3"><button type="submit" className="button-primary">Send request <Send className="size-3.5" /></button><a href="/#book" className="button-quiet">Book a call</a></div>
      {status ? <p className="mt-4 text-sm text-signal" role="status">{status}</p> : null}
      <p className="mt-5 text-xs leading-5 text-mist">No spam. A total range is quoted before work begins. Do not put card numbers, medical records, student records, or SSNs in this form.</p>
    </form>
  );
}

function Field({ name, label, type = "text", required }: { name: string; label: string; type?: string; required?: boolean }) {
  return <label className="grid gap-2 text-sm"><span>{label}</span><input name={name} type={type} required={required} className="min-h-11 rounded-lg border border-line bg-ink px-3 text-fg outline-none placeholder:text-mist/70" /></label>;
}

export function Faq({ items }: { items: readonly (readonly [string, string])[] }) {
  return (
    <div className="grid gap-3">
      {items.map(([question, answer], index) => (
        <details key={question} className="group rounded-[1.15rem] border border-line bg-panel px-5 py-1 open:border-signal/50" open={index === 0}>
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium marker:hidden"><span>{question}</span><ChevronDown className="size-4 shrink-0 text-mist transition-transform duration-200 group-open:rotate-180" /></summary>
          <p className="max-w-2xl pb-5 text-sm leading-7 text-mist">{answer}</p>
        </details>
      ))}
    </div>
  );
}

export function Paper({ children }: { children: React.ReactNode }) {
  return <div className="bg-paper text-paper-ink">{children}</div>;
}

export function SignalList({ items }: { items: string[] }) {
  return <ul className="grid gap-3 text-sm text-mist">{items.map((item) => <li key={item} className="flex gap-3"><Check className="mt-0.5 size-4 shrink-0 text-signal" />{item}</li>)}</ul>;
}
