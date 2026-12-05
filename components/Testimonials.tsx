import { SectionLabel } from "./About";
import { Icon, type IconName } from "./Icons";

const beliefs: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "history",
    title: "Listen before treating",
    body: "Most of what's needed for a diagnosis is in the patient's own story. It deserves time, not a rushed five minutes.",
  },
  {
    icon: "shield",
    title: "Least invasive first",
    body: "If a problem can be settled with medicines, manoeuvres or simple changes, that comes first. Surgery is for when it's really needed.",
  },
  {
    icon: "vertigo",
    title: "Dizziness is not “just giddiness”",
    body: "Vertigo has a cause, and finding it properly is what helps people move with confidence again.",
  },
  {
    icon: "leaf",
    title: "Treat the person, not the part",
    body: "Sleep, stress, work and diet all affect ENT symptoms. Good care looks at the whole picture.",
  },
];

export default function Testimonials() {
  return (
    <section className="relative py-24 lg:py-28 bg-paper-50">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <SectionLabel index="06" title="What guides the practice" />
            <h2 className="mt-5 font-display tracking-tightest text-[36px] sm:text-[48px] lg:text-[56px] leading-[1.02] text-ink-900 text-balance">
              Four beliefs,
              <span className="font-light text-brand-600"> one practice.</span>
            </h2>
          </div>
        </div>

        <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {beliefs.map((b) => (
            <figure key={b.title} className="rounded-2xl border border-brand-100 bg-paper-100 p-6 hover:border-brand-300 transition-colors">
              <span className="grid place-items-center w-11 h-11 rounded-xl bg-paper-50 text-brand-600 border border-brand-100">
                <Icon name={b.icon} className="w-5 h-5" />
              </span>
              <h3 className="mt-5 font-display text-[18px] tracking-tightest text-ink-900">{b.title}</h3>
              <p className="mt-2 text-[14px] leading-[1.6] text-ink-700">{b.body}</p>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
