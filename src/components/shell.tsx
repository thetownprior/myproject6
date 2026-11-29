import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { KEEL_MAIL, OPS, PHONE, PHONE_TEL } from "@/lib/catalog";
import { DeskChat } from "@/components/desk-chat";

const NAV = [
  { to: "/#rise", label: "RISE" },
  { to: "/residential", label: "Residential" },
  { to: "/commercial", label: "Commercial" },
  { to: "/services", label: "Keel" },
  { to: "/pricing", label: "Pricing" },
  { to: "/pay", label: "Pay" },
  { to: "/#book", label: "Book" },
  { to: "/contact", label: "Contact" },
] as const;

export function Shell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen bg-ink text-fg">
      <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-signal focus:px-3 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <header className="sticky top-0 z-40 border-b border-line bg-ink/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
          <Link to="/" className="flex min-w-0 items-baseline gap-2">
            <span className="display text-lg tracking-tight">Seraphtek</span>
            <span className="text-xs font-medium tracking-wide text-keel">Keel</span>
          </Link>
          <nav className="ml-auto hidden items-center gap-4 text-sm text-mist lg:flex">
            {NAV.map((item) => (
              <a key={item.label} href={item.to} className="hover:text-fg">
                {item.label}
              </a>
            ))}
          </nav>
          <a href={PHONE_TEL} className="ml-auto hidden text-sm text-signal lg:ml-4 lg:inline">
            {PHONE}
          </a>
          <a href="/#book" className="hidden rounded-full bg-signal px-3 py-2 text-sm font-medium text-ink lg:inline">
            Book a call
          </a>
          <button
            type="button"
            className="ml-auto grid size-11 place-items-center rounded-full border border-line lg:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
        {open ? (
          <div className="border-t border-line px-4 py-3 lg:hidden">
            <div className="grid gap-1">
              {NAV.map((item) => (
                <a key={item.label} href={item.to} className="rounded-lg px-2 py-3 text-base" onClick={() => setOpen(false)}>
                  {item.label}
                </a>
              ))}
              <a href={PHONE_TEL} className="rounded-lg px-2 py-3 text-signal">
                {PHONE}
              </a>
            </div>
          </div>
        ) : null}
      </header>
      <div id="content">{children}</div>
      <footer className="border-t border-line">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-2">
          <div>
            <p className="text-sm text-mist">General IT and AI · New England</p>
            <p className="mt-2">
              <a className="text-signal" href={PHONE_TEL}>{PHONE}</a>
              <span className="text-mist"> · </span>
              <a className="hover:text-signal" href={`mailto:${OPS}`}>{OPS}</a>
            </p>
            <p className="mt-3 max-w-md text-sm text-mist">
              Remediate · Integrate · Secure · Evolve. Sole-member LLC. Residential, commercial, and municipal across MA, ME, NH, RI, and CT.
            </p>
          </div>
          <div>
            <p className="display text-lg text-paper">Keel</p>
            <p className="mt-2 max-w-md text-sm text-mist">
              A one-person automation practice for small businesses in Maine and, where the work fits, elsewhere in the United States. No clients are claimed because there are none yet. Examples are examples. Provisional name. Domain and legal registration have not been completed.
            </p>
            <p className="mt-2 text-sm">
              <a className="hover:text-signal" href={`mailto:${KEEL_MAIL}`}>{KEEL_MAIL}</a>
            </p>
            <p className="mt-3 text-xs text-mist">
              n8n is a trademark of its owners. Keel is not an official partner and is not affiliated with Google, Twilio, or any CRM vendor.
            </p>
          </div>
        </div>
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 border-t border-line px-4 py-4 text-xs text-mist">
          <span>© 2026 Seraphtek. All rights reserved.</span>
          <Link to="/services" className="hover:text-fg">Keel services</Link>
          <Link to="/industries" className="hover:text-fg">Industries</Link>
          <Link to="/how-it-works" className="hover:text-fg">How Keel works</Link>
          <Link to="/about" className="hover:text-fg">About</Link>
          <Link to="/faq" className="hover:text-fg">FAQ</Link>
          <Link to="/pay" className="hover:text-fg">Pay</Link>
          <a href="https://youtube.com/@seraphtek" className="hover:text-fg">YouTube</a>
          <a href="https://tiktok.com/@seraphtek" className="hover:text-fg">TikTok</a>
          <a href="https://instagram.com/seraphtek" className="hover:text-fg">Instagram</a>
          <a href="https://facebook.com/seraphtek" className="hover:text-fg">Facebook</a>
          <a href="https://x.com/Todstradamus" className="hover:text-fg">X</a>
          <Link to="/legal/terms" className="hover:text-fg">Terms</Link>
          <Link to="/legal/service" className="hover:text-fg">Service Agreement</Link>
          <Link to="/legal/privacy" className="hover:text-fg">Privacy</Link>
        </div>
      </footer>
      <DeskChat />
    </div>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="text-xs font-medium tracking-[0.16em] text-signal uppercase">{children}</p>;
}

export function H1({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return (
    <h1 className={`display text-4xl leading-[1.12] tracking-tight sm:text-5xl ${light ? "text-paper-ink" : ""}`}>
      {children}
    </h1>
  );
}
