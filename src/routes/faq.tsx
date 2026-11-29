import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { Faq } from "@/components/bits";
import { KEEL_FAQ, SHOP_FAQ } from "@/lib/catalog";

export const Route = createFileRoute("/faq")({ component: Page });

function Page() {
  return (
    <Shell>
      <main className="mx-auto max-w-3xl px-4 py-14">
        <p className="text-xs tracking-[0.16em] text-signal uppercase">FAQ</p>
        <h1 className="display mt-3 text-4xl">Before you write.</h1>
        <p className="mt-3 text-sm text-mist">Short answers. Where the law is involved, treat them as a description of the product boundary, not as advice for your business.</p>
        <h2 className="mt-10 font-medium">Automation</h2>
        <div className="mt-3"><Faq items={KEEL_FAQ} /></div>
        <h2 className="mt-10 font-medium">Seraphtek commercial</h2>
        <div className="mt-3"><Faq items={SHOP_FAQ} /></div>
      </main>
    </Shell>
  );
}
