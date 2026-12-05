import Photo from "./Photo";

export default function About() {
  return (
    <section id="about" className="relative py-24 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        <SectionLabel index="01" title="About the clinic" />

        <div className="mt-10 grid lg:grid-cols-12 gap-10 items-center">
          <figure className="lg:col-span-5 rounded-3xl aspect-[4/5] border border-brand-100 overflow-hidden">
            <Photo slot="consult" icon="history" label="Consultation room" alt="Dr. Mukhopadhyay in consultation with a patient" />
          </figure>

          <div className="lg:col-span-7">
            <h2 className="font-display tracking-tightest text-[36px] sm:text-[48px] lg:text-[56px] leading-[1.02] text-ink-900 text-balance">
              Your ENT care centre
              <span className="font-light text-brand-600"> in Old Goa.</span>
            </h2>
            <p className="mt-6 max-w-[56ch] text-[15.5px] leading-[1.75] text-ink-700">
              Jagvani Health &amp; Wellness Clinic looks after the ear, nose and throat, along with vertigo, balance
              problems and general wellbeing. Children and adults are both seen here, whether it is a blocked ear, a
              sinus that keeps flaring up, a sore throat that won&apos;t settle, or dizziness that has been quietly
              getting in the way of everyday life.
            </p>
            <p className="mt-4 max-w-[56ch] text-[15.5px] leading-[1.75] text-ink-700">
              The clinic is led by Dr. Anushri Mukhopadhyay (MBBS, MS ENT, DNB), who has spent more than 20 years in
              medicine. Her way of working is simple: take time to understand the problem properly, find the cause,
              and treat it in the least invasive way that will actually work.
            </p>

            <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-[14px]">
              {[
                "ENT care for children & adults",
                "Nasal & throat endoscopy on site",
                "Vertigo & balance assessment",
                "Conservative treatment first",
                "English · Hindi · Bengali · Sanskrit",
                "Consultation ₹500–₹700",
              ].map((b) => (
                <li key={b} className="flex items-center gap-2.5 text-ink-700">
                  <span className="grid place-items-center w-5 h-5 rounded-full bg-brand-50 text-brand-600">
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path d="m2 5 2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SectionLabel({ index, title, light = false }: { index: string; title: string; light?: boolean }) {
  return (
    <div className="flex items-center gap-4">
      <span className={`font-mono text-[11px] uppercase tracking-ultra ${light ? "text-brand-200" : "text-brand-600"}`}>{index}</span>
      <span className={`deco-rule w-12 ${light ? "text-paper-100/40" : "text-brand-300"}`} />
      <span className={`font-mono text-[11px] uppercase tracking-ultra ${light ? "text-paper-100/80" : "text-ink-600"}`}>{title}</span>
    </div>
  );
}
