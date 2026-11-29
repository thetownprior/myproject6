import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/shell";

export const Route = createFileRoute("/legal/")({ component: Page });

function Page() {
  return (
    <Shell>
      <main className="mx-auto max-w-3xl px-4 py-14">
        <h1 className="display text-4xl">Terms and agreements.</h1>
        <p className="mt-4 text-sm text-mist">
          These are the operating terms for Seraphtek work across Massachusetts, Maine, New Hampshire, Rhode Island, and Connecticut. A written quote, purchase order, or statement of work issued by Seraphtek controls if it conflicts — except that payment, cancellation, remote-access authorization, and limitation of liability still apply unless that writing expressly replaces them. Automation workflows get their own written scope before anything goes live; that scope sits on top of these terms for the automation job.
        </p>
        <p className="mt-2 text-sm">Effective September 19, 2026</p>
        <ol className="mt-8 space-y-4">
          <li><Link to="/legal/terms" className="text-signal">01 · Terms of Service</Link><p className="text-sm text-mist">Using the site, booking a slot, paying a package, and the rules that sit over every engagement.</p></li>
          <li><Link to="/legal/service" className="text-signal">02 · Service Agreement</Link><p className="text-sm text-mist">How the work is done. On-site and remote access, range-before-work, prepaid hours, commercial jobs, refunds, web, and advisory.</p></li>
          <li><Link to="/legal/privacy" className="text-signal">03 · Privacy Policy</Link><p className="text-sm text-mist">What we collect, why, who processes it (Stripe, Calendly, hosting), and how to reach the operator. Automation’s site disclosure is on the same page.</p></li>
        </ol>
        <p className="mt-8 text-sm text-mist">Booking a call, paying a package, submitting a request, or authorizing remote or on-site access means you agree to these documents.</p>
      </main>
    </Shell>
  );
}
