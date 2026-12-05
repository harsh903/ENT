import { SectionLabel } from "./About";
import { Icon, type IconName } from "./Icons";

type Group = { icon: IconName; title: string; tag: string; intro: string; items: string[] };

// All ENT services, grouped so patients can find their concern quickly.
const ent: Group[] = [
  {
    icon: "ear",
    title: "Ear care",
    tag: "Ear",
    intro: "Pain, infection, blockage and changes in hearing.",
    items: ["Ear pain & ear infections", "Blocked ears & wax", "Ear discharge", "Hearing difficulty", "Tinnitus (ringing in the ears)"],
  },
  {
    icon: "nose",
    title: "Nose & sinus care",
    tag: "Nose",
    intro: "Breathing, congestion, allergy and sinus problems.",
    items: ["Sinusitis", "Nasal blockage", "Nasal allergies & frequent sneezing", "Deviated nasal septum", "Nasal polyps"],
  },
  {
    icon: "throat",
    title: "Throat & voice care",
    tag: "Throat",
    intro: "Infections, voice changes and swallowing concerns.",
    items: ["Tonsillitis", "Persistent sore throat", "Hoarseness & voice changes", "Difficulty swallowing", "Throat irritation & reflux"],
  },
  {
    icon: "child",
    title: "Children's ENT",
    tag: "Paediatric",
    intro: "Gentle assessment for the problems children get most.",
    items: ["Recurrent ear infections", "Enlarged adenoids", "Tonsil problems", "Hearing concerns", "Snoring & mouth breathing"],
  },
  {
    icon: "endoscope",
    title: "Endoscopy & diagnostics",
    tag: "On site",
    intro: "A clear look inside, done in the clinic.",
    items: ["Diagnostic nasal endoscopy", "Throat & larynx endoscopy", "Otoscopic ear examination", "Hearing assessment", "Referral for scans only when needed"],
  },
];

const beyond: Group[] = [
  {
    icon: "vertigo",
    title: "Vertigo & balance care",
    tag: "Balance",
    intro: "Spinning, unsteadiness and dizziness, properly investigated.",
    items: ["BPPV & positional vertigo", "Vestibular migraine", "Ménière's disease", "Imbalance in older adults", "Repositioning manoeuvres"],
  },
  {
    icon: "leaf",
    title: "Holistic wellbeing",
    tag: "Wellness",
    intro: "Looking at sleep, stress and lifestyle alongside symptoms.",
    items: ["Stress-related dizziness", "Sleep & snoring advice", "Lifestyle guidance", "Long-term follow-up"],
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-24 lg:py-28 bg-paper-50">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <SectionLabel index="02" title="Treatments & services" />
            <h2 className="mt-5 font-display tracking-tightest text-[36px] sm:text-[48px] lg:text-[56px] leading-[1.02] text-ink-900 text-balance">
              Complete ear, nose &amp; throat care,
              <span className="font-light text-brand-600"> under one roof.</span>
            </h2>
          </div>
          <p className="lg:col-span-5 text-[15px] leading-[1.7] text-ink-700 max-w-[46ch]">
            Find your concern below. If you aren&apos;t sure which group it belongs to, that&apos;s fine. Book a
            consultation and we will work it out together.
          </p>
        </div>

        {/* ENT services */}
        <div className="mt-12 flex items-center gap-3">
          <span className="font-mono text-[11px] uppercase tracking-ultra text-brand-700">ENT services</span>
          <span className="h-px flex-1 bg-brand-100" />
        </div>
        <div className="mt-5 grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {ent.map((g) => (
            <ServiceCard key={g.title} g={g} />
          ))}
        </div>

        {/* Beyond ENT */}
        <div className="mt-12 flex items-center gap-3">
          <span className="font-mono text-[11px] uppercase tracking-ultra text-brand-700">Vertigo, balance &amp; wellbeing</span>
          <span className="h-px flex-1 bg-brand-100" />
        </div>
        <div className="mt-5 grid md:grid-cols-2 gap-4">
          {beyond.map((g) => (
            <ServiceCard key={g.title} g={g} wide />
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-brand-100 bg-brand-50 px-5 py-4 text-[14px] text-ink-700">
          <span className="flex items-center gap-2">
            <Icon name="chat" className="w-5 h-5 text-brand-600" />
            Teleconsultation available on WhatsApp video &amp; Google Meet.
          </span>
          <a href="/#book" className="font-mono text-[11px] uppercase tracking-ultra text-brand-700 link-underline">Book →</a>
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ g, wide = false }: { g: Group; wide?: boolean }) {
  return (
    <article className="group rounded-2xl border border-brand-100 bg-paper-50 p-6 hover:border-brand-300 hover:shadow-[0_18px_40px_-24px_rgba(11,125,186,0.45)] transition-all">
      <div className="flex items-center justify-between">
        <span className="grid place-items-center w-12 h-12 rounded-xl bg-brand-50 text-brand-600 group-hover:bg-brand-600 group-hover:text-paper-50 transition-colors">
          <Icon name={g.icon} className="w-6 h-6" />
        </span>
        <span className="font-mono text-[10px] uppercase tracking-ultra text-ink-500">{g.tag}</span>
      </div>
      <h3 className="mt-5 font-display text-[19px] tracking-tightest text-ink-900 leading-tight">{g.title}</h3>
      <p className="mt-1.5 text-[13.5px] leading-[1.55] text-ink-600">{g.intro}</p>
      <ul className={`mt-4 pt-4 border-t border-brand-100 grid gap-y-1.5 gap-x-6 ${wide ? "sm:grid-cols-2" : ""}`}>
        {g.items.map((i) => (
          <li key={i} className="flex items-start gap-2 text-[13.5px] text-ink-700 leading-snug">
            <span className="mt-[7px] h-1 w-1 rounded-full bg-brand-500 shrink-0" />
            {i}
          </li>
        ))}
      </ul>
    </article>
  );
}
