import { Link } from "@tanstack/react-router";
import { Shell } from "@/components/shell";

export function LegalDoc({
  kicker,
  title,
  lede,
  effective,
  sections,
}: {
  kicker: string;
  title: string;
  lede: string;
  effective: string;
  sections: { n: string; title: string; body: string[] }[];
}) {
  return (
    <Shell>
      <main className="mx-auto max-w-3xl px-4 py-14">
        <p className="text-xs tracking-[0.16em] text-signal uppercase">{kicker}</p>
        <h1 className="display mt-3 text-4xl">{title}</h1>
        <p className="mt-4 text-sm text-mist">{lede}</p>
        <p className="mt-2 text-sm">Effective {effective}</p>
        <div className="mt-8 space-y-8">
          {sections.map((s) => (
            <section key={s.n}>
              <h2 className="font-medium">
                <span className="mr-2 text-signal">{s.n}</span>
                {s.title}
              </h2>
              {s.body.map((p) => (
                <p key={p.slice(0, 48)} className="mt-2 text-sm leading-relaxed text-mist">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>
        <p className="mt-10 text-sm text-mist">
          Questions: <a className="text-fg" href="mailto:ops@seraphtek.com">ops@seraphtek.com</a> ·{" "}
          <a className="text-fg" href="tel:+16032121165">(603) 212-1165</a> · <Link to="/legal" className="underline">All legal documents</Link>
        </p>
      </main>
    </Shell>
  );
}
