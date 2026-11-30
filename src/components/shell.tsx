import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu, PhoneCall, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { OPS, PHONE, PHONE_TEL } from "@/lib/catalog";
import { DeskChat } from "@/components/desk-chat";

const NAV = [
  { to: "/residential", label: "Home IT" },
  { to: "/commercial", label: "Business IT" },
  { to: "/services", label: "Keel" },
  { to: "/pricing", label: "Keel pricing" },
] as const;

export function Shell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="site-shell min-h-screen bg-ink text-fg">
      <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-signal focus:px-3 focus:py-2 focus:text-ink">Skip to content</a>
      <div className="border-b border-line bg-panel/70 px-4 py-2 text-center text-[0.68rem] tracking-wide text-mist"><span className="inline-flex items-center gap-2"><span className="status-dot" /> Serving MA · ME · NH · RI · CT</span></div>
      <header className="sticky top-0 z-40 border-b border-line/80 bg-ink/90 backdrop-blur-xl">
        <div className="section-shell flex min-h-20 items-center gap-5">
          <Link to="/" className="group flex min-w-0 items-center gap-3" onClick={() => setOpen(false)}>
            <span className="grid size-10 place-items-center rounded-xl bg-signal text-base font-semibold text-ink transition-transform duration-200 group-hover:rotate-6">S</span>
            <span className="display text-xl leading-none tracking-tight">Seraphtek</span>
          </Link>
          <nav className="ml-auto hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
            {NAV.map((item) => <Link key={item.label} to={item.to} className={`rounded-full px-4 py-2.5 text-sm font-medium transition-colors hover:bg-panel ${item.to === "/services" ? "text-keel hover:text-keel" : "text-mist hover:text-fg"}`}>{item.label}</Link>)}
            <Link to="/about" className="rounded-full px-4 py-2.5 text-sm font-medium text-mist transition-colors hover:bg-panel hover:text-fg">About</Link>
          </nav>
          <div className="ml-auto hidden items-center gap-4 lg:flex"><a href={PHONE_TEL} className="inline-flex items-center gap-2 text-sm text-mist transition-colors hover:text-signal"><PhoneCall className="size-4" /> {PHONE}</a><a href="/#book" className="button-primary">Book service <ArrowUpRight className="size-4" /></a></div>
          <button type="button" className="ml-auto grid size-12 place-items-center rounded-full border border-line text-mist transition-colors hover:border-signal hover:text-signal lg:hidden" aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((value) => !value)}>{open ? <X className="size-5" /> : <Menu className="size-5" />}</button>
        </div>
        {open ? <div className="border-t border-line bg-panel/95 px-4 py-4 lg:hidden"><nav className="section-shell grid gap-1" aria-label="Mobile navigation">{NAV.map((item) => <Link key={item.label} to={item.to} className={`rounded-lg px-3 py-4 text-lg hover:bg-panel-2 ${item.to === "/services" ? "text-keel hover:text-keel" : "text-mist hover:text-fg"}`} onClick={() => setOpen(false)}>{item.label}</Link>)}<Link to="/about" className="rounded-lg px-3 py-4 text-lg text-mist hover:bg-panel-2 hover:text-fg" onClick={() => setOpen(false)}>About</Link><a href="/#book" className="button-primary mt-3 w-full" onClick={() => setOpen(false)}>Book service <ArrowUpRight className="size-4" /></a></nav></div> : null}
      </header>
      <div id="content">{children}</div>
      <footer className="border-t border-line bg-panel/40"><div className="section-shell grid gap-10 py-14 lg:grid-cols-[1.3fr_0.7fr]"><div><p className="eyebrow">Seraphtek</p><h2 className="display mt-4 max-w-xl text-4xl leading-[1.02]">IT that makes sense.</h2><p className="mt-4 max-w-md text-base leading-7 text-mist">Straightforward help for homes and businesses. Keel is a separate automation practice for missed calls and estimate follow-up.</p><div className="mt-6 flex flex-wrap gap-3"><a href={PHONE_TEL} className="button-secondary">Call {PHONE}</a><a href={`mailto:${OPS}`} className="button-quiet">{OPS}</a></div></div><div className="grid grid-cols-2 gap-8 text-sm"><div><p className="text-xs font-semibold uppercase tracking-[0.15em] text-mist">Go to</p><div className="mt-4 grid gap-3 text-mist"><Link to="/residential" className="hover:text-fg">Home IT</Link><Link to="/commercial" className="hover:text-fg">Business IT</Link><Link to="/services" className="hover:text-keel">Keel automation</Link><Link to="/how-it-works" className="hover:text-fg">How it works</Link><Link to="/pricing" className="hover:text-keel">Keel pricing</Link></div></div><div><p className="text-xs font-semibold uppercase tracking-[0.15em] text-mist">Help</p><div className="mt-4 grid gap-3 text-mist"><Link to="/contact" className="hover:text-fg">Request service</Link><Link to="/pay" className="hover:text-fg">Pay a bill</Link><Link to="/faq" className="hover:text-fg">FAQ</Link><Link to="/about" className="hover:text-fg">About</Link></div></div></div></div><div className="border-t border-line"><div className="section-shell flex flex-wrap items-center justify-between gap-3 py-5 text-xs text-mist"><span>© 2026 Seraphtek LLC · New England</span><div className="flex flex-wrap gap-x-4 gap-y-2"><Link to="/legal/terms" className="hover:text-fg">Terms</Link><Link to="/legal/service" className="hover:text-fg">Service Agreement</Link><Link to="/legal/privacy" className="hover:text-fg">Privacy</Link></div></div></div></footer>
      <DeskChat />
    </div>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) { return <p className="eyebrow">{children}</p>; }
export function H1({ children, light }: { children: ReactNode; light?: boolean }) { return <h1 className={`display text-balance text-5xl leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl ${light ? "text-paper-ink" : ""}`}>{children}</h1>; }
export function PageHeader({ eyebrow, title, lede, light = false }: { eyebrow: string; title: ReactNode; lede: string; light?: boolean }) { return <header className={`page-hero ${light ? "bg-paper text-paper-ink" : ""}`}><div className="section-shell relative z-10 max-w-4xl"><p className={light ? "eyebrow text-keel" : "eyebrow"}>{eyebrow}</p><h1 className="display mt-5 max-w-4xl text-balance text-5xl leading-[0.98] tracking-tight sm:text-6xl">{title}</h1><p className={`mt-6 max-w-2xl text-lg leading-8 ${light ? "text-paper-mute" : "text-mist"}`}>{lede}</p></div></header>; }
