import Photo from "./Photo";
import { Icon } from "./Icons";

const quals = ["MBBS", "MS (ENT)", "DNB"];

export default function Hero() {
  return (
    <section id="top" className="relative pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24">
      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 reveal">
            <div className="inline-flex items-center gap-2.5 rounded-full bg-brand-50 border border-brand-100 pl-1.5 pr-3.5 py-1.5 text-brand-700">
              <span className="grid place-items-center rounded-full bg-brand-600 text-paper-50 px-2.5 py-0.5 font-display text-[13px]">
                20+
              </span>
              <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.1em] sm:tracking-ultra">Years of medical experience</span>
            </div>

            <h1 className="mt-5 sm:mt-6 font-display tracking-tightest text-ink-900 text-[32px] sm:text-[50px] lg:text-[62px] leading-[1.04] text-balance">
              Expert ENT, vertigo &amp; balance care
              <span className="font-light text-brand-600"> in Old Goa.</span>
            </h1>

            <div className="mt-6 sm:mt-7 flex flex-wrap items-center gap-x-4 gap-y-2.5">
              <div className="w-full sm:w-auto text-[16px] sm:text-[17px] text-ink-900 font-medium">Dr. Anushri Mukhopadhyay</div>
              <ul className="flex flex-wrap gap-2">
                {quals.map((q) => (
                  <li
                    key={q}
                    className="inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-paper-50 px-2.5 sm:px-3 py-0.5 sm:py-1 text-[12px] sm:text-[13px] font-medium text-brand-700"
                  >
                    <Icon name="award" className="w-3.5 h-3.5" />
                    {q}
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-5 max-w-[54ch] text-[15px] sm:text-[16px] leading-[1.6] text-ink-700">
              Unhurried, structured consultations for children and adults. Conservative treatment first;
              surgery only when it is truly needed.
            </p>

            <div className="mt-7 sm:mt-8 flex flex-wrap items-center gap-3">
              <a
                href="/#book"
                className="inline-flex items-center gap-3 rounded-full bg-brand-600 text-paper-50 pl-6 pr-2 py-2 text-[14px] font-medium hover:bg-brand-700 transition-colors"
              >
                Book a consultation
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-paper-50 text-brand-700">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M2 7h10m0 0L8 3m4 4L8 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </a>
              <a
                href="tel:+918554001561"
                className="inline-flex items-center gap-2 rounded-full border border-ink-900/15 bg-paper-50 px-5 py-3 text-[14px] text-ink-800 hover:border-brand-600 hover:text-brand-700 transition-colors"
              >
                <Icon name="phone" className="w-4 h-4" />
                +91 85540 01561
              </a>
            </div>
          </div>

          <aside className="lg:col-span-5 reveal">
            <figure className="relative aspect-[4/5] rounded-[28px] border border-brand-100 shadow-[0_30px_60px_-30px_rgba(11,125,186,0.45)] overflow-hidden">
              <Photo slot="doctor" icon="ear" label="Dr. Anushri Mukhopadhyay" alt="Dr. Anushri Mukhopadhyay, ENT specialist, at Jagvani Health & Wellness Clinic" className="absolute inset-0" />
              <span className="absolute top-5 left-5 inline-flex items-center gap-2 rounded-full bg-paper-50/95 backdrop-blur px-3 py-1.5 text-[10px] font-mono uppercase tracking-ultra text-ink-800">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inset-0 rounded-full bg-brand-400 animate-breathe" />
                  <span className="relative h-2 w-2 rounded-full bg-brand-500" />
                </span>
                Mon–Sat · 10–1 · 4–8
              </span>
              <figcaption className="absolute bottom-0 left-0 right-0 p-5">
                <div className="rounded-2xl bg-paper-50/95 backdrop-blur px-5 py-4 border border-brand-100">
                  <div className="font-mono text-[10px] uppercase tracking-ultra text-ink-500">Jagvani Health &amp; Wellness Clinic</div>
                  <div className="mt-1 font-display text-[17px] tracking-tightest text-ink-900 leading-snug">
                    A-215, 2nd Floor, Expat Vida, Kadamba Plateau, Old Goa 403402
                  </div>
                  <div className="mt-1 text-[12px] text-ink-600">Above Lenskart</div>
                </div>
              </figcaption>
            </figure>
          </aside>
        </div>

        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-px bg-brand-100 rounded-2xl overflow-hidden border border-brand-100">
          {[
            { k: "20+", v: "Years in medicine" },
            { k: "MS · DNB", v: "ENT qualifications" },
            { k: "5,000+", v: "Consultations" },
            { k: "4", v: "Languages spoken" },
          ].map((s) => (
            <div key={s.v} className="bg-paper-50 px-6 py-6">
              <div className="font-display text-[30px] sm:text-[38px] leading-none text-brand-700 tracking-tightest">{s.k}</div>
              <div className="mt-2 font-mono text-[10px] uppercase tracking-ultra text-ink-500">{s.v}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
