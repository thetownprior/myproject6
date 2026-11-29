import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { CAL, CAL_ON, OPS, PHONE, PHONE_TEL, QUOTED, STATES, groupsOf, type Sku } from "@/lib/catalog";

export function Pay({ href, children = "Pay" }: { href: string; children?: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex min-h-11 items-center justify-center rounded-full bg-signal px-4 text-sm font-medium text-ink"
    >
      {children}
    </a>
  );
}

export function Ghost({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} className="inline-flex min-h-11 items-center justify-center rounded-full border border-line px-4 text-sm">
      {children}
    </a>
  );
}

export function SkuList({ rows, shop }: { rows: Sku[]; shop?: boolean }) {
  return (
    <div className="space-y-10">
      {groupsOf(rows).map(({ group, rows: items }) => (
        <section key={group}>
          <h3 className="text-sm font-medium tracking-wide text-mist">{group}</h3>
          <ul className="mt-3 divide-y divide-line border-y border-line">
            {items.map((item) => (
              <li key={item.name} className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-medium">{item.name}</p>
                  {item.note ? <p className="text-sm text-mist">{item.note}</p> : null}
                  {shop ? <p className="text-xs text-mist">Low end of the range, plus $135/hour at checkout.</p> : null}
                </div>
                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <p className="display text-xl">{item.price}</p>
                  <Pay href={item.href} />
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <div className="rounded-2xl border border-line bg-panel p-5">
        <p className="font-medium">Quoted job / deposit</p>
        <p className="mt-1 text-sm text-mist">
          After a range is agreed, enter that total or deposit at checkout. Minimum $25. Do not use this for unpublished guesswork.
        </p>
        <div className="mt-4">
          <Pay href={QUOTED}>Pay quoted amount</Pay>
        </div>
      </div>
    </div>
  );
}

export function Book() {
  return (
    <section id="book" className="scroll-mt-24">
      <p className="text-xs font-medium tracking-[0.16em] text-signal uppercase">Schedule</p>
      <h2 className="display mt-2 text-3xl">Book a service call.</h2>
      <p className="mt-3 max-w-2xl text-mist">
        On-site or remote. Pick a time on the live calendar. Booking holds the slot — scope and a range are still confirmed before work starts. Booking is subject to the{" "}
        <Link to="/legal/service" className="text-fg underline">Service Agreement</Link>. On-site cancel 24 hours ahead; remote 2 hours.
      </p>
      <div className="mt-4 flex flex-wrap gap-4 text-sm text-mist">
        <span>On-site <strong className="text-fg">60 min</strong> · $65/hr</span>
        <span>Remote <strong className="text-fg">45 min</strong> · $69</span>
      </div>
      <div className="mt-5 overflow-hidden rounded-2xl border border-line bg-panel">
        <iframe
          title="Book on-site service"
          src="https://calendly.com/seraphtek/on-site-service-call?hide_event_type_details=1&hide_gdpr_banner=1&background_color=101216&text_color=eceae4&primary_color=4ec4ee"
          className="h-[680px] w-full"
        />
      </div>
      <p className="mt-3 text-sm text-mist">
        Calendar not loading?{" "}
        <a className="text-signal" href={CAL_ON}>Open on-site booking</a>
        {" · "}
        <a className="text-signal" href={CAL}>Open in Calendly</a>
        . Calendar is Mon–Fri, 9–5 Eastern.
      </p>
    </section>
  );
}

export function RequestForm({
  needs,
  subject,
  storageKey,
  intro,
  mail = OPS,
}: {
  needs: string[];
  subject: string;
  storageKey: string;
  intro?: string;
  mail?: string;
}) {
  const [status, setStatus] = useState("");
  const [agree, setAgree] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!agree) {
      setStatus("Agree to the Terms and Service Agreement before sending.");
      return;
    }
    const data = new FormData(e.currentTarget);
    const payload = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      phone: String(data.get("phone") ?? ""),
      state: String(data.get("state") ?? ""),
      need: String(data.get("need") ?? ""),
      notes: String(data.get("notes") ?? ""),
      savedAt: new Date().toISOString(),
    };
    const prior = JSON.parse(localStorage.getItem(storageKey) || "[]") as unknown[];
    prior.push(payload);
    localStorage.setItem(storageKey, JSON.stringify(prior));
    const body = encodeURIComponent(
      `Name: ${payload.name}\nEmail: ${payload.email}\nPhone: ${payload.phone}\nState: ${payload.state}\nNeed: ${payload.need}\n\n${payload.notes}`,
    );
    setStatus("Saved in this browser. Your mail app can send it — nothing was posted to a server.");
    window.location.href = `mailto:${mail}?subject=${encodeURIComponent(subject)}&body=${body}`;
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-3 rounded-2xl border border-line bg-panel p-5">
      {intro ? <p className="text-sm text-mist">{intro}</p> : null}
      <div className="grid gap-3 sm:grid-cols-2">
        <Field name="name" label="Name" required />
        <Field name="email" label="Email" type="email" required />
        <Field name="phone" label="Phone" required />
        <label className="grid gap-1 text-sm">
          State
          <select name="state" className="min-h-11 rounded-lg border border-line bg-ink px-3" required>
            {STATES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
      </div>
      <label className="grid gap-1 text-sm">
        Need
        <select name="need" className="min-h-11 rounded-lg border border-line bg-ink px-3" required>
          {needs.map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>
      </label>
      <label className="grid gap-1 text-sm">
        Notes
        <textarea name="notes" rows={4} className="rounded-lg border border-line bg-ink px-3 py-2" />
      </label>
      <label className="flex items-start gap-2 text-sm text-mist">
        <input type="checkbox" className="mt-1" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
        <span>
          I agree to the <Link to="/legal/terms" className="text-fg underline">Terms of Service</Link> and{" "}
          <Link to="/legal/service" className="text-fg underline">Service Agreement</Link>, and I am authorized to request work on the systems involved.
        </span>
      </label>
      <div className="flex flex-wrap gap-3">
        <button type="submit" className="min-h-11 rounded-full bg-signal px-4 text-sm font-medium text-ink">
          Submit request
        </button>
        <a href="/#book" className="inline-flex min-h-11 items-center text-sm text-signal">
          Book a service call
        </a>
      </div>
      {status ? <p className="text-sm text-mist">{status}</p> : null}
      <p className="text-xs text-mist">
        No spam. A total range is quoted before work begins. Or call <a className="text-fg" href={PHONE_TEL}>{PHONE}</a>.{" "}
        <Link to="/legal/privacy" className="underline">Privacy</Link>.
      </p>
    </form>
  );
}

function Field({ name, label, type = "text", required }: { name: string; label: string; type?: string; required?: boolean }) {
  return (
    <label className="grid gap-1 text-sm">
      {label}
      <input name={name} type={type} required={required} className="min-h-11 rounded-lg border border-line bg-ink px-3" />
    </label>
  );
}

export function Faq({ items }: { items: readonly (readonly [string, string])[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map(([q, a]) => (
        <details key={q} className="group py-3">
          <summary className="cursor-pointer list-none py-2 font-medium marker:content-none">
            <span className="mr-2 text-signal">+</span>
            {q}
          </summary>
          <p className="pb-3 pl-5 text-sm leading-relaxed text-mist">{a}</p>
        </details>
      ))}
    </div>
  );
}

export function Paper({ children }: { children: React.ReactNode }) {
  return <div className="bg-paper text-paper-ink">{children}</div>;
}
