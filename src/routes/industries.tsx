import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/shell";

export const Route = createFileRoute("/industries")({ component: Page });

const ROWS = [
  ["Home services", "Plumbing, HVAC, electrical, and landscaping. The offer is missed-call text-back first, estimate follow-up second."],
  ["Auto and repair shops", "The phone rings while the bay is full. The first system is a text and a booking link, not a new shop-management product."],
  ["Dental and clinics", "Only where the practice already has a lawful way to text patients. No medical advice is generated. Appointment content stays inside their existing system."],
  ["Contractors who estimate", "Builders and specialty trades that send quotes and then get busy. Follow-up is the first system if the phone is already covered."],
];

function Page() {
  return (
    <Shell>
      <main className="bg-paper text-paper-ink">
        <div className="mx-auto max-w-3xl px-4 py-14">
          <p className="text-xs tracking-[0.16em] text-keel uppercase">Keel · Industries</p>
          <h1 className="display mt-3 text-4xl">Phone-led businesses, Maine first.</h1>
          <p className="mt-4 text-paper-mute">The SBA’s 2025 Maine profile counts 160,215 small businesses, 99.2% of Maine businesses, employing 290,518 people. Construction is the largest small-business industry in that profile, with 24,122 firms. That is why the first offers are built for trades that live on the phone and on estimates. It is not a claim that those firms are waiting to buy.</p>
          <p className="mt-3 text-sm text-paper-mute">Source: U.S. Small Business Administration, Office of Advocacy, 2025 Small Business Profile: Maine, published June 30, 2025. Counts mix Census nonemployer statistics and Statistics of U.S. Businesses; see the profile for vintages. National work is accepted when the phone system, calendar, and permission to text are straightforward. There is no office claimed in a specific Maine town yet.</p>
          <div className="mt-8 space-y-5">
            {ROWS.map(([t, d]) => (
              <article key={t}>
                <h2 className="font-medium">{t}</h2>
                <p className="mt-1 text-sm text-paper-mute">{d}</p>
              </article>
            ))}
          </div>
          <h2 className="mt-8 font-medium">Not the first customers</h2>
          <p className="mt-1 text-sm text-paper-mute">Enterprise IT departments, anyone who needs a custom app, and anyone asking for review gating or automatic payments. Those are a mismatch. Shops that need the network itself fixed — that is Seraphtek, on the commercial page, not a Keel workflow.</p>
          <Link to="/contact" className="mt-6 inline-flex underline">Say what you do and which offer fits</Link>
        </div>
      </main>
    </Shell>
  );
}
