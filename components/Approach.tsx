import { SectionLabel } from "./About";
import { Icon, type IconName } from "./Icons";

const steps: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "history",
    title: "Detailed history",
    body: "We start by listening. When did it begin, what makes it better or worse, what you've already tried. Most diagnoses begin here.",
  },
  {
    icon: "examine",
    title: "Clinical examination",
    body: "A thorough ENT examination of the ear, nose and throat, with endoscopy or balance testing where it adds something useful.",
  },
  {
    icon: "test",
    title: "Investigations",
    body: "Hearing tests, blood work or scans are advised only when they will change the plan, never as a routine.",
  },
  {
    icon: "plan",
    title: "Assessment & treatment",
    body: "You leave knowing what is going on, what the options are, and what to do next, with a plan made for you.",
  },
];

export default function Approach() {
  return (
    <section id="approach" className="relative py-24 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <SectionLabel index="03" title="How a consultation works" />
            <h2 className="mt-5 font-display tracking-tightest text-[36px] sm:text-[48px] lg:text-[56px] leading-[1.02] text-ink-900 text-balance">
              A structured, step-by-step
              <span className="font-light text-brand-600"> consultation.</span>
            </h2>
          </div>
          <p className="lg:col-span-5 text-[15px] text-ink-700 leading-[1.7] max-w-[44ch]">
            Every visit follows the same systematic path, so nothing important is missed and you always know where
            things stand.
          </p>
        </div>

        <ol className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map((s, i) => (
            <li key={s.title} className="relative rounded-2xl border border-brand-100 bg-paper-50 p-6">
              <div className="flex items-center justify-between">
                <span className="grid place-items-center w-12 h-12 rounded-xl bg-brand-600 text-paper-50">
                  <Icon name={s.icon} className="w-6 h-6" />
                </span>
                <span className="font-display text-[34px] leading-none text-brand-100">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="mt-5 font-display text-[19px] tracking-tightest text-ink-900">{s.title}</h3>
              <p className="mt-2 text-[14px] leading-[1.6] text-ink-700">{s.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-6 grid md:grid-cols-2 gap-4">
          <div className="flex gap-4 rounded-2xl bg-brand-50 border border-brand-100 p-6">
            <Icon name="shield" className="w-7 h-7 text-brand-600 shrink-0" />
            <div>
              <h3 className="font-display text-[17px] text-ink-900">Conservative care first</h3>
              <p className="mt-1.5 text-[14px] leading-[1.6] text-ink-700">
                Medicines, manoeuvres, lifestyle changes and watchful follow-up come first wherever they are appropriate.
                Surgery is recommended only when it is medically necessary, and the reasons are explained clearly.
              </p>
            </div>
          </div>
          <div className="flex gap-4 rounded-2xl bg-brand-50 border border-brand-100 p-6">
            <Icon name="child" className="w-7 h-7 text-brand-600 shrink-0" />
            <div>
              <h3 className="font-display text-[17px] text-ink-900">Individual, personal care</h3>
              <p className="mt-1.5 text-[14px] leading-[1.6] text-ink-700">
                Two people with the same symptom rarely need the same plan. Treatment is shaped around your age, health,
                work and what matters to you.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
