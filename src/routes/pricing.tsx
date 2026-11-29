import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { Pay } from "@/components/bits";
import { KEEL_TIERS, QUOTED } from "@/lib/catalog";

export const Route = createFileRoute("/pricing")({ component: Page });

function Page() {
  return (
    <Shell>
      <main className="bg-paper text-paper-ink">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <p className="text-xs tracking-[0.16em] text-keel uppercase">Keel · Pricing</p>
          <h1 className="display mt-3 text-4xl sm:text-5xl">A setup fee, then a capped monthly.</h1>
          <p className="mt-4 max-w-2xl text-paper-mute">These figures are planning prices for Keel’s first offers. They are not published market averages, and they are not a quote until the scope is written down. The original wider ranges are still the starting hypothesis; these numbers sit inside or just above them so the monthly hours and the texting cap can be real.</p>
          <div className="mt-10 space-y-12">
            {KEEL_TIERS.map((tier) => (
              <section key={tier.id}>
                <h2 className="display text-3xl">{tier.label}</h2>
                <p className="mt-2 max-w-2xl">{tier.lede}</p>
                <p className="mt-1 text-sm text-paper-mute">{tier.time}</p>
                <p className="mt-1 text-sm text-paper-mute">{tier.changes}</p>
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  {tier.rows.map((row) => (
                    <article key={row.name} className="rounded-2xl border border-paper-line bg-white/70 p-5">
                      <h3 className="font-medium">{row.name}</h3>
                      <p className="display mt-2 text-3xl">{row.setup} <span className="text-base">setup</span></p>
                      <p className="text-sm">then {row.monthly} a month</p>
                      <p className="mt-2 text-sm">Included: {row.included}.</p>
                      <ul className="mt-3 space-y-1 text-sm text-paper-mute">
                        {row.points.map((p) => <li key={p}>{p}</li>)}
                      </ul>
                      <div className="mt-4">
                        <Pay href={QUOTED}>Pay deposit on Stripe</Pay>
                      </div>
                      <p className="mt-2 text-xs text-paper-mute">Enter the agreed amount at Stripe. Half of setup is the working assumption before work starts. Not a bill until the scope is written.</p>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
          <section className="mt-14 max-w-3xl text-sm">
            <h2 className="display text-3xl">What the fees cover</h2>
            <h3 className="mt-4 font-medium">Setup</h3>
            <p className="mt-1 text-paper-mute">The workflow, the wording, the connections to tools you already pay for, a test with sample data, error alerts, two weeks of fixes, and a one-page runbook. Half is due before work starts. Half is due when it is live. That payment split is the working assumption, not a contract until you sign one.</p>
            <h3 className="mt-4 font-medium">Monthly</h3>
            <p className="mt-1 text-paper-mute">Hosting on an instance clients do not log into, monitoring, the included change hours, and the included text or email volume. It is not a blank check for new automations. A new system is a new setup.</p>
            <h3 className="mt-4 font-medium">Not included</h3>
            <ul className="mt-1 list-disc space-y-1 pl-5 text-paper-mute">
              <li>AI phone agents that talk to the caller. That is a later project with its own consent, recording, and cost rules.</li>
              <li>Asking only happy customers for reviews, or offering anything in exchange for a review.</li>
              <li>Sending email or texts without a person, beyond the exact messages you approved in advance.</li>
              <li>Approving, scheduling, or sending payments.</li>
              <li>Unlimited edits. Work past the monthly hours is quoted, not absorbed.</li>
              <li>Extra locations, extra inboxes, and new systems that were not in the written scope.</li>
              <li>Text segments above the cap. Those are billed at the carrier’s cost, shown on the invoice.</li>
            </ul>
            <p className="mt-4 text-paper-mute">How a customer can tell it worked: missed calls that received a text, replies, bookings a person confirmed, and estimates that got a reply. Those counts are reported. They are not a promise of revenue.</p>
            <Link to="/contact" className="mt-4 inline-flex underline">Ask for a written scope</Link>
          </section>
          <p className="mt-10 text-sm">Seraphtek residential and commercial prices stay on their own pages and pay their own Stripe SKUs. <Link to="/pay" className="underline">All pay links</Link>.</p>
        </div>
      </main>
    </Shell>
  );
}
