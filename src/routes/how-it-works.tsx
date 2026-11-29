import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/shell";

export const Route = createFileRoute("/how-it-works")({ component: Page });

function Page() {
  return (
    <Shell>
      <main className="bg-paper text-paper-ink">
        <div className="mx-auto max-w-3xl px-4 py-14">
          <p className="text-xs tracking-[0.16em] text-keel uppercase">Keel · How it works</p>
          <h1 className="display mt-3 text-4xl">One workflow, then proof it runs.</h1>
          <p className="mt-4 text-paper-mute">The engine is n8n. Clients receive the messages, the calendar updates, and the log. They do not get a login to rebuild the workflow. That is both a delivery choice and a license boundary: consulting is allowed; handing people the builder is a different product.</p>
          <ol className="mt-8 space-y-5">
            {[
              ["1", "A short call", "What gets missed, which tools you already pay for, and whether texting is even allowed in your setup."],
              ["2", "A written scope", "Trigger, messages, who confirms a booking, what stops a sequence, the fee, and the usage cap."],
              ["3", "Build and test", "Sample data first. Then one real day with you watching. Alerts if a run fails."],
              ["4", "Handover", "A one-page runbook. You keep the ability to leave. The monthly is optional after the two-week tuning window."],
            ].map(([n, t, d]) => (
              <li key={n} className="grid grid-cols-[2rem_1fr] gap-3">
                <span className="display text-2xl text-keel">{n}</span>
                <div>
                  <h2 className="font-medium">{t}</h2>
                  <p className="mt-1 text-sm text-paper-mute">{d}</p>
                </div>
              </li>
            ))}
          </ol>
          <h2 className="display mt-10 text-2xl">What the missed-call example is doing</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-paper-mute">
            <li>Your phone system, or a forwarding rule, marks a call as missed.</li>
            <li>n8n checks that this number was not texted in the last few hours.</li>
            <li>One approved text goes out, with STOP.</li>
            <li>A reply can collect a preferred time. A person confirms it.</li>
            <li>Failures notify you. They do not fail silently.</li>
          </ul>
          <p className="mt-3 text-sm">This is the shape of the product. It is not a recording of a client. Field IT — the router, the POS VLAN, the closet — is still Seraphtek, with a written range before anyone rolls.</p>
          <Link to="/contact" className="mt-6 inline-flex underline">Book the short call</Link>
        </div>
      </main>
    </Shell>
  );
}
