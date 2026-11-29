import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/shell";

export const Route = createFileRoute("/about")({ component: Page });

function Page() {
  return (
    <Shell>
      <main className="mx-auto max-w-3xl px-4 py-14">
        <p className="text-xs tracking-[0.16em] text-signal uppercase">Both practices</p>
        <h1 className="display mt-3 text-4xl">One desk. Two names, kept honest.</h1>
        <p className="mt-4 text-mist">Seraphtek LLC is the New England IT operator: homes, shops, towns, sites, and advisory. Automation is the provisional name for the automation practice on the same desk. This page does not merge their claims.</p>

        <section className="mt-10 rounded-2xl border border-line p-5">
          <h2 className="font-medium">Seraphtek</h2>
          <p className="mt-2 text-sm text-mist">LLC. One operator accountable for the work. 1099 technicians only when the job requires more hands. Transparent pricing is the point — not a marketing layer. Massachusetts, Maine, New Hampshire, Rhode Island, Connecticut. Remediate, integrate, secure, evolve. (603) 212-1165 · ops@seraphtek.com.</p>
        </section>

        <section className="mt-4 rounded-2xl bg-paper p-5 text-paper-ink">
          <h2 className="display text-2xl">Automation</h2>
          <p className="mt-2 text-sm font-medium">A new practice. No borrowed reputation.</p>
          <p className="mt-3 text-sm text-paper-mute">Automation is the provisional name for a one-person agency. There is no staff, no funding round, and no list of customers. The work is installing and watching a few n8n workflows for small businesses, starting with Maine outreach and taking fit work elsewhere in the United States.</p>
          <p className="mt-3 text-sm text-paper-mute">A descriptive alternative, Maine Workflow Automation, was considered. Registry lookups for that name and for Automation domains were rate-limited, so this site does not claim that any domain is available or owned.</p>
          <p className="mt-3 text-sm text-paper-mute">The founder is the person who scopes, builds, and answers when something breaks. If a job needs a specialist, for example a practice’s phone vendor or an accountant, that person stays the client’s vendor. Automation does not pretend to be their IT department. When the job is the network, that is Seraphtek.</p>
          <p className="mt-3 text-sm text-paper-mute">There is no certification from n8n, Google, or anyone else to show, because none is held. Independence is stated on purpose.</p>
          <p className="mt-3 text-sm">No clients are claimed on Automation because there are none yet. Examples are examples. Provisional name. Domain and legal registration have not been completed. hello@keel.studio.</p>
        </section>
      </main>
    </Shell>
  );
}
