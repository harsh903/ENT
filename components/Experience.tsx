import { SectionLabel } from "./About";

const entries = [
  {
    period: "Sept 2025 – Present",
    role: "Founder & ENT Specialist",
    where: "Jagvani Health & Wellness Clinic, Old Goa",
    detail: "Runs her own ENT, vertigo and balance practice with in-clinic nasal and throat endoscopy, seeing children and adults Monday to Saturday.",
    note: "Goa",
  },
  {
    period: "Corporate healthcare",
    role: "Health Consultant",
    where: "Nestlé · Micro Labs",
    detail: "Moved into corporate healthcare after government service, adding an occupational health and wellness dimension to her practice.",
    note: "Corporate",
  },
  {
    period: "Government service",
    role: "Government Healthcare Professional",
    where: "Department of Health & Family Welfare, Government of Chhattisgarh",
    detail: "Served in the state health department, including association with G20-related activities.",
    note: "Chhattisgarh",
  },
  {
    period: "Medical education",
    role: "Teaching & Healthcare",
    where: "Chengdu University of TCM · Guangzhou University",
    detail: "Taught and supported medical education for international students, alongside healthcare-related work.",
    note: "China",
  },
  {
    period: "Clinical practice",
    role: "Medical Practitioner & Residency",
    where: "Clinical residency and hospital practice",
    detail: "Built the clinical foundation of her career: ward work, outpatient clinics and hands-on patient care.",
    note: "Foundation",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <SectionLabel index="05" title="Professional experience" />
            <h2 className="mt-5 font-display tracking-tightest text-[36px] sm:text-[48px] lg:text-[56px] leading-[1.02] text-ink-900 text-balance">
              Two decades of medicine,
              <span className="font-light text-brand-600"> brought to your consultation.</span>
            </h2>
          </div>
          <p className="lg:col-span-5 text-[15px] text-ink-700 leading-[1.6] max-w-[40ch]">
            More than 20 years across clinical practice, public health, medical education and corporate healthcare, with wide exposure to both treatment and wellness, and 5,000+ consultations to date.
          </p>
        </div>

        <ol className="mt-12 relative">
          <span aria-hidden className="hidden md:block absolute left-[200px] top-2 bottom-2 w-px bg-ink-900/15" />
          {entries.map((e, i) => (
            <li key={i} className="relative grid md:grid-cols-[200px_24px_1fr] gap-y-2 md:gap-x-6 py-5 border-t border-ink-900/10 first:border-t-0">
              <div className="font-mono text-[11px] uppercase tracking-ultra text-ink-500 pt-1.5">{e.period}</div>
              <div className="hidden md:flex justify-center pt-2.5">
                <span className="grid place-items-center w-3 h-3 rounded-full bg-paper-100 ring-1 ring-ink-900/20">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-4 flex-wrap">
                <div className="max-w-[64ch]">
                  <h3 className="font-display text-[22px] tracking-tightest text-ink-900 leading-tight">{e.role}</h3>
                  <div className="mt-0.5 text-[13.5px] text-brand-700">{e.where}</div>
                  <p className="mt-1.5 text-[13.5px] leading-[1.6] text-ink-700">{e.detail}</p>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-ultra text-brand-600">{e.note}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
