import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Shell } from "@/components/shell";
import { RequestForm } from "@/components/bits";
import { HOME_NEEDS_WIDE, KEEL_HURTS, KEEL_MAIL, OPS, PHONE, PHONE_TEL } from "@/lib/catalog";

export const Route = createFileRoute("/contact")({ component: Page });

function Page() {
  return (
    <Shell>
      <main className="mx-auto grid max-w-6xl gap-10 px-4 py-14 lg:grid-cols-2">
        <section>
          <p className="text-xs tracking-[0.16em] text-signal uppercase">Seraphtek</p>
          <h1 className="display mt-3 text-4xl">Request service.</h1>
          <p className="mt-3 text-sm text-mist">Residential, commercial, municipal, or a site that needs to be found. Same range-before-work rule.</p>
          <p className="mt-3 text-sm"><a href={PHONE_TEL}>{PHONE}</a> · <a href={`mailto:${OPS}`}>{OPS}</a></p>
          <div className="mt-6">
            <RequestForm needs={HOME_NEEDS_WIDE} subject="Service request — Seraphtek" storageKey="seraphtek-requests" />
          </div>
        </section>
        <section className="rounded-3xl bg-paper p-5 text-paper-ink">
          <p className="text-xs tracking-[0.16em] text-keel uppercase">Automation</p>
          <h2 className="display mt-3 text-3xl">Tell us the missed call or the quiet estimate.</h2>
          <p className="mt-3 text-sm text-paper-mute">This form does not deliver itself to an inbox. Saving stores a copy in this browser. Open in mail uses your own email app. Until a mailbox is connected, that is the whole path.</p>
          <AutomationForm />
        </section>
      </main>
    </Shell>
  );
}

function AutomationForm() {
  const [status, setStatus] = useState("");
  function save(openMail: boolean, form: HTMLFormElement) {
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? ""),
      business: String(data.get("business") ?? ""),
      town: String(data.get("town") ?? ""),
      reach: String(data.get("reach") ?? ""),
      hurt: String(data.get("hurt") ?? ""),
      week: String(data.get("week") ?? ""),
    };
    const prior = JSON.parse(localStorage.getItem("keel-consult") || "[]") as unknown[];
    prior.push(payload);
    localStorage.setItem("keel-consult", JSON.stringify(prior));
    setStatus("Saved in this browser under keel-consult.");
    if (openMail) {
      const body = encodeURIComponent(
        `Name: ${payload.name}\nBusiness: ${payload.business}\nTown: ${payload.town}\nPhone or email: ${payload.reach}\nWhat hurts: ${payload.hurt}\n\n${payload.week}`,
      );
      window.location.href = `mailto:${KEEL_MAIL}?subject=${encodeURIComponent("Automation consultation")}&body=${body}`;
    }
  }
  return (
    <form
      className="mt-5 grid gap-3"
      onSubmit={(e) => {
        e.preventDefault();
        save(false, e.currentTarget);
      }}
    >
      {[
        ["name", "Name"],
        ["business", "Business"],
        ["town", "Town"],
        ["reach", "Phone or email"],
      ].map(([name, label]) => (
        <label key={name} className="grid gap-1 text-sm">
          {label}
          <input name={name} required className="min-h-11 rounded-lg border border-paper-line bg-white px-3 text-paper-ink" />
        </label>
      ))}
      <label className="grid gap-1 text-sm">
        What hurts
        <select name="hurt" className="min-h-11 rounded-lg border border-paper-line bg-white px-3">
          {KEEL_HURTS.map((h) => <option key={h}>{h}</option>)}
        </select>
      </label>
      <label className="grid gap-1 text-sm">
        What a normal week looks like
        <textarea name="week" rows={4} className="rounded-lg border border-paper-line bg-white px-3 py-2" />
      </label>
      <div className="flex flex-wrap gap-3">
        <button type="submit" className="min-h-11 rounded-full bg-keel px-4 text-sm font-medium text-paper">Check and save</button>
        <button
          type="button"
          className="min-h-11 rounded-full border border-paper-ink/20 px-4 text-sm"
          onClick={(e) => {
            const form = (e.currentTarget.form);
            if (form && form.reportValidity()) save(true, form);
          }}
        >
          Open in mail
        </button>
      </div>
      {status ? <p className="text-sm text-paper-mute">{status}</p> : null}
      <p className="text-xs text-paper-mute">Do not put customer lists, medical details, or payment card numbers in the form.</p>
    </form>
  );
}
