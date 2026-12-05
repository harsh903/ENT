import { SectionLabel } from "./About";
import { Icon } from "./Icons";
import Photo from "./Photo";

const credentials = [
  { degree: "MBBS", school: "Bachelor of Medicine & Bachelor of Surgery", tag: "Medicine" },
  { degree: "MS (ENT)", school: "Master of Surgery, Otorhinolaryngology", tag: "Specialist" },
  { degree: "DNB", school: "Diplomate of National Board", tag: "Specialist" },
];

const additional = ["MBA · Master of Business Administration", "AFIH · Associate Fellow of Industrial Health"];

const interests = [
  { title: "Nasal endoscopy", body: "Looking directly inside the nose and sinuses to find the cause of blockage, polyps or recurring sinusitis." },
  { title: "Throat endoscopy", body: "Examining the throat and voice box to assess hoarseness, swallowing trouble and persistent throat symptoms." },
  { title: "Vertigo & balance", body: "Careful bedside assessment of dizziness and BPPV, including repositioning manoeuvres." },
];

const expertise = [
  "Ear infections & hearing problems",
  "Sinusitis & nasal allergies",
  "Throat infections & voice disorders",
  "Paediatric ENT conditions",
  "Vertigo, BPPV & balance disorders",
  "Tinnitus",
  "Occupational & corporate health",
  "Holistic wellbeing",
];

const languages = ["English", "Hindi", "Bengali", "Sanskrit"];

export default function Education() {
  return (
    <section id="doctor" className="relative py-24 lg:py-28 bg-brand-800 text-paper-100 overflow-hidden">
      <DotsPattern />

      <div className="relative mx-auto max-w-[1320px] px-6 lg:px-10">
        <SectionLabel index="04" title="Meet the doctor" light />

        <div className="mt-8 grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <h2 className="font-display tracking-tightest text-[36px] sm:text-[48px] lg:text-[56px] leading-[1.02] text-paper-50 text-balance">
              Dr. Anushri Mukhopadhyay
              <span className="block font-light text-brand-200 text-[24px] sm:text-[30px] lg:text-[34px] mt-2">
                ENT Specialist · MBBS, MS (ENT), DNB
              </span>
            </h2>
            <p className="mt-6 max-w-[62ch] text-[15.5px] leading-[1.75] text-paper-100/85">
              Dr. Mukhopadhyay has worked in medicine for more than 20 years, in clinics, in government health
              services with the Department of Health &amp; Family Welfare in Chhattisgarh, in medical education and in
              corporate healthcare. That range shows in how she practises. She listens first, explains plainly, and
              looks at the whole person rather than one symptom in isolation.
            </p>
          </div>
          <div className="lg:col-span-4">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-paper-100/15">
              <Photo slot="endoscopy" icon="endoscope" label="Endoscopy" alt="ENT endoscopy examination at the clinic" />
            </div>
          </div>
        </div>

        <div className="mt-14 grid lg:grid-cols-12 gap-8">
          {/* Qualifications */}
          <div className="lg:col-span-5">
            <Heading icon="award">Qualifications</Heading>
            <div className="mt-4 space-y-3">
              {credentials.map((c) => (
                <article key={c.degree} className="rounded-2xl border border-paper-100/15 bg-brand-900/40 px-5 py-4">
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="font-display text-[22px] tracking-tightest text-paper-50">{c.degree}</div>
                    <div className="font-mono text-[10px] uppercase tracking-ultra text-brand-200">{c.tag}</div>
                  </div>
                  <div className="mt-0.5 text-paper-100/75 text-[14px]">{c.school}</div>
                </article>
              ))}
              <ul className="pt-1 space-y-1 text-[13px] text-paper-100/70">
                {additional.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Interests + expertise */}
          <div className="lg:col-span-7 space-y-10">
            <div>
              <Heading icon="endoscope">Areas of interest</Heading>
              <div className="mt-4 grid sm:grid-cols-3 gap-3">
                {interests.map((i) => (
                  <div key={i.title} className="rounded-2xl bg-paper-50 text-ink-900 p-5">
                    <div className="font-display text-[16px] text-brand-700">{i.title}</div>
                    <p className="mt-1.5 text-[13px] leading-[1.55] text-ink-700">{i.body}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-10">
              <div>
                <Heading icon="briefcase">Medical expertise</Heading>
                <ul className="mt-4 space-y-2">
                  {expertise.map((e) => (
                    <li key={e} className="flex items-center gap-2.5 text-[14px] text-paper-100/90">
                      <span className="h-1 w-3 rounded-full bg-brand-300" />
                      {e}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-8">
                <div>
                  <Heading icon="language">Languages</Heading>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {languages.map((m) => (
                      <li key={m} className="rounded-full border border-paper-100/25 bg-brand-900/40 px-3.5 py-1.5 text-[13px] text-paper-50">
                        {m}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <Heading icon="rupee">Consultation fee</Heading>
                  <p className="mt-3 font-display text-[28px] text-paper-50 leading-none">₹500 – ₹700</p>
                  <p className="mt-2 text-[13px] text-paper-100/70">Approximate. Confirmed at the time of booking.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Heading({ icon, children }: { icon: Parameters<typeof Icon>[0]["name"]; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-ultra text-brand-200">
      <Icon name={icon} className="w-4 h-4" />
      {children}
    </div>
  );
}

function DotsPattern() {
  return (
    <svg aria-hidden className="pointer-events-none absolute inset-0 w-full h-full text-paper-100/[0.06]">
      <defs>
        <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#dots)" />
    </svg>
  );
}
