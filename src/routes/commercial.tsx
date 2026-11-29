import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell, Eyebrow, H1 } from "@/components/shell";
import { Faq, Pay, RequestForm, SkuList } from "@/components/bits";
import { AUDIT, OPS, PHONE, PHONE_TEL, PREPAID, QUOTED, SHOP_FAQ, SHOP_HOURLY, SHOP_JOBS, SHOP_NEEDS } from "@/lib/catalog";

export const Route = createFileRoute("/commercial")({ component: Page });

const FAMILIES = [
  ["POS systems and payment-network isolation", "Toast / Clover / Square / Lightspeed-class cutover. Registers, receipt printers, cash drawers, payment terminals. Dedicated VLAN or SSID so POS is not on guest Wi-Fi. Multi-register shops: switch, cabling, DHCP reservations. After-hours cutover — quoted first — so the floor is live before open.", "I am not the merchant of record. I do not perform PCI QSA audits."],
  ["Servers, files, and backup", "Windows Server or small-office server. NAS (Synology / QNAP). Shares and permissions. Local backup plus one offsite copy, with a restore test. Line-of-business app server. One RDS box for the owner who works from home. Microsoft 365 / Entra join and offboarding when that is the job.", "I do not run vSphere clusters or Exchange rebuilds."],
  ["Firewall, Cradlepoint, and network topology", "Firewall install or rebuild: UniFi, SonicWall, FortiGate, Meraki, pfSense / OPNsense. Cradlepoint / Ericsson Cradlepoint IBR / E300-class: SIM, APN, primary LTE or failover. Dual-WAN: cable or fiber plus Cradlepoint, probed and documented. VLAN plan: staff / guest / POS / cameras / IoT. Site-to-site or client VPN. DHCP, DNS, reservations. Written one-page diagram after the job.", ""],
  ["Keep the office alive", "Wired plant, patch panel, PoE switch, closet cleanup. Business Wi-Fi, staff vs guest. Printers and scan-to-folder. Microsoft 365 tenant hygiene. Remote access that is not “leave one PC on.” On-site vendor coordination (ISP, POS, cameras). Hire / term checklist. Multi-site property field with a quoted hour pool when the writing says so.", ""],
];

function Page() {
  return (
    <Shell>
      <main className="mx-auto max-w-6xl px-4 py-14">
        <Eyebrow>Commercial · New England</Eyebrow>
        <H1>Scoped commercial IT.</H1>
        <p className="mt-3 text-lg text-mist">Written range first.</p>
        <p className="mt-4 max-w-3xl text-mist">
          Seraphtek commercial work is scoped field IT for small-to-mid firms in Massachusetts, Maine, New Hampshire, Rhode Island, and Connecticut. One operator. Independent contractor — not your IT department unless a written retainer says so. You get a written total range before work starts. No monthly retainer required. The unit of work is the job, not a seat on a help desk.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Pay href={AUDIT.href}>Pay the audit</Pay>
          <a href="#jobs" className="inline-flex min-h-11 items-center rounded-full border border-line px-4 text-sm">Known jobs</a>
        </div>
        <p className="mt-4 text-sm text-mist">{PHONE} · <a href={`mailto:${OPS}?subject=Commercial%20inquiry`}>{OPS}</a></p>
        <p className="mt-3 text-xs tracking-[0.14em] text-mist uppercase">MA · ME · NH · RI · CT · Remediate · Integrate · Secure · Evolve</p>

        <section className="mt-14 rounded-3xl border border-line bg-panel p-6">
          <p className="text-xs tracking-[0.14em] text-signal uppercase">Front door</p>
          <h2 className="display mt-2 text-3xl">$497 network and access audit</h2>
          <p className="mt-3 max-w-3xl text-sm text-mist">Written punch list. WAN → firewall / Cradlepoint → switch → VLANs → POS / servers / Wi-Fi. What is single-point-of-failure. What is mis-segmented. Recommended first job with a dollar range. What I will not touch.</p>
          <p className="mt-3 text-sm">Lead offer · quoted. This is a commercial job. Checkout is $497 plus $135/hour (quantity 1–8). Discovery that expands the audit is requoted before it continues. Not a monthly retainer.</p>
          <ol className="mt-5 grid gap-3 text-sm md:grid-cols-4">
            {[
              ["01", "Pay", "Pay the stacked checkout: published service fee plus $135/hour."],
              ["02", "Written range", "You get a total range before anything starts. No surprise hours."],
              ["03", "Work", "On-site or remote after the range is agreed. After-hours and weekend cutovers are quoted first."],
              ["04", "Written summary", "What changed, what is still single-point, what I will not touch."],
            ].map(([n, t, d]) => (
              <li key={n}><p className="text-signal">{n} {t}</p><p className="mt-1 text-mist">{d}</p></li>
            ))}
          </ol>
        </section>

        <section className="mt-14">
          <h2 className="display text-3xl">Four families</h2>
          <p className="mt-2 text-sm text-mist">POS. Servers. Firewalls. The office. Scoped field IT. Not a help-desk seat. Not a second brand.</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {FAMILIES.map(([t, d, note]) => (
              <article key={t} className="rounded-2xl border border-line p-5">
                <h3 className="font-medium">{t}</h3>
                <p className="mt-2 text-sm text-mist">{d}</p>
                {note ? <p className="mt-3 text-sm">{note}</p> : null}
              </article>
            ))}
          </div>
        </section>

        <section className="mt-14 grid gap-4 md:grid-cols-2">
          <article className="rounded-2xl border border-line p-5">
            <h2 className="font-medium">Who this is for</h2>
            <p className="mt-2 text-sm text-mist">Owner-operator offices and shops — law, dental, CPA, clinics, retail, restaurants. Property managers with many doors. Regional MSPs that need field overflow, not a replacement MSP. Send the PO if you have one; the <Link to="/legal/service" className="underline">Service Agreement</Link> still sits underneath unless that packet expressly replaces a clause.</p>
          </article>
          <article className="rounded-2xl border border-line p-5">
            <h2 className="font-medium">Not</h2>
            <p className="mt-2 text-sm text-mist">Enterprise retainer theater. 24/7 SOC. PCI audit firm. A second brand. In-house IT. Guesswork checkout before a written range.</p>
          </article>
        </section>

        <section className="mt-14">
          <h2 className="display text-3xl">Published reference</h2>
          <p className="mt-2 max-w-3xl text-sm text-mist">Quote first. These rates as the floor. Commercial work is paid only after a written range. On-site reference is $135/hour with a one-hour minimum, then 15-minute increments. Travel inside the zone confirmed at booking is included; outside that zone is quoted before I roll. After-hours and weekend work is quoted first. Prepaid blocks are a residential buffer unless the writing for this job applies them. Payment is acceptance of the Terms and Service Agreement. Do not use this checkout for unpublished guesswork.</p>
          <article className="mt-6 max-w-xl rounded-2xl border border-line bg-panel p-5">
            <h3 className="font-medium">{SHOP_HOURLY.name}</h3>
            <p className="display mt-2 text-4xl">{SHOP_HOURLY.price} <span className="text-base text-mist">{SHOP_HOURLY.unit}</span></p>
            <ul className="mt-3 space-y-1 text-sm text-mist">{SHOP_HOURLY.lines.map((l) => <li key={l}>{l}</li>)}</ul>
            <div className="mt-4 flex flex-wrap gap-3">
              <Pay href={SHOP_HOURLY.href}>Pay $135/hr</Pay>
              <Pay href={QUOTED}>Pay quoted amount</Pay>
            </div>
          </article>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {PREPAID.map((b) => (
              <article key={b.hours} className="rounded-2xl border border-line p-5 text-sm">
                <p>Prepaid hours · residential · {b.price} / {b.hours}</p>
                <p className="mt-2 text-mist">Standing residential buffer. Applies to a commercial job only when the written range says so. Not a retainer. {b.note}</p>
                <a href="#contact" className="mt-3 inline-flex text-signal">Ask if a block applies</a>
              </article>
            ))}
          </div>
        </section>

        <section id="jobs" className="mt-16 scroll-mt-24">
          <h2 className="display text-3xl">Known jobs</h2>
          <p className="mt-2 max-w-3xl text-sm text-mist">Shop work with a published range. Workstation, Wi-Fi, printer, camera, NAS, VPN — the same class of job that lives on the home menu, priced for a shop or office. Plus floor jobs that only happen at work. Each Pay button is the low end of the range plus $135/hour. Change the hour quantity at checkout (1–8). If the job grows past that, I stop and requote.</p>
          <div className="mt-8"><SkuList rows={SHOP_JOBS} shop /></div>
        </section>

        <section className="mt-16 max-w-3xl text-sm text-mist">
          <h2 className="display text-3xl text-fg">The writing, then the work.</h2>
          <p className="mt-3">Requesting work, booking a slot, or paying a quoted amount means you agree to the Terms of Service, Service Agreement, and Privacy Policy. A signed quote or PO controls if it conflicts — except payment, cancellation, remote-access authorization, authority, and liability, which still apply unless that writing expressly replaces them.</p>
          <p className="mt-3">No surprise hours. If discovery is outside the range, I stop and requote. Time already spent diagnosing at a billed rate is payable.</p>
          <p className="mt-3">The person who books or pays must be able to bind the firm. An adult you designate must be present on site, or I need written permission to work unattended.</p>
          <p className="mt-3">Monday–Friday, 9:00–17:00 Eastern, unless we agree otherwise. On-site 24-hour cancel. Remote 2-hour cancel. After-hours quoted first.</p>
          <p className="mt-3">Do not put card numbers, medical records, student records, or Social Security numbers in the public form. Those jobs need a written addendum first.</p>
          <p className="mt-3">Labor on a completed repair is covered 14 days against the same cause, parts excluded. Audits, punch lists, and tune-ups are not warranted beyond the session. A remote session is consent to connect for the stated job. Support tools come off when we close unless you ask to leave them.</p>
        </section>

        <section className="mt-16">
          <h2 className="display text-3xl">Straight answers.</h2>
          <div className="mt-6"><Faq items={SHOP_FAQ} /></div>
        </section>

        <section id="contact" className="mt-16 scroll-mt-24">
          <h2 className="display text-3xl">Write the job.</h2>
          <p className="mt-2 max-w-2xl text-sm text-mist">Network and access audit, POS floor, server, firewall, property field, or MSP overflow. Same operator. Written range before work starts. The adult or authorized agent who books is the customer of record. Need a calendar slot after the range is agreed? <a className="text-signal" href="/#book">Book a service call</a>. Holding a slot is not a promise the job is in scope.</p>
          <p className="mt-3 text-sm"><a href={PHONE_TEL}>{PHONE}</a> · <a href={`mailto:${OPS}?subject=Commercial%20inquiry`}>{OPS}</a></p>
          <p className="mt-2 text-xs text-mist">Do not put payment-card, medical, student, or Social Security data in this form — those jobs need a written addendum first.</p>
          <div className="mt-6 max-w-2xl">
            <RequestForm needs={SHOP_NEEDS} subject="Commercial inquiry" storageKey="seraphtek-commercial" />
          </div>
        </section>
      </main>
    </Shell>
  );
}
