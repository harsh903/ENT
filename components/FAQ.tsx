"use client";

import { useState } from "react";
import { SectionLabel } from "./About";
import { Icon } from "./Icons";

type QA = { q: string; a: string };

const groups: { id: string; label: string; items: QA[] }[] = [
  {
    id: "visit",
    label: "Consultations & fees",
    items: [
      { q: "What happens during a consultation?", a: "Each visit follows the same structure. Dr. Mukhopadhyay first takes a detailed history of your symptoms, then does a clinical ENT examination. If needed, investigations such as a hearing test, endoscopy or scans are advised. Finally, she explains her assessment and the treatment she recommends, so you leave with a clear plan." },
      { q: "What is the consultation fee?", a: "The consultation fee is approximately ₹500–₹700, depending on the nature of the visit. The exact amount is confirmed when you book. Payment is accepted in cash, UPI or card." },
      { q: "Which languages can I consult in?", a: "Dr. Mukhopadhyay speaks English, Hindi, Bengali and Sanskrit, so you can describe your symptoms in the language you are most comfortable with." },
      { q: "Will I need surgery?", a: "Most ENT problems do not need surgery. The clinic follows a conservative-first approach, using medicines, manoeuvres, lifestyle changes and follow-up wherever appropriate. Surgery is recommended only when it is medically necessary, and the reasons and alternatives are discussed openly with you." },
      { q: "Do you see children?", a: "Yes. Children's ENT care is part of the practice, including recurrent ear infections, enlarged adenoids, tonsil problems, snoring and hearing concerns." },
      { q: "Is endoscopy done at the clinic?", a: "Yes. Nasal and throat endoscopy are areas of special interest for Dr. Mukhopadhyay and are done in the clinic. A thin camera gives a clear view inside the nose, sinuses or throat. It is quick, and a local anaesthetic spray keeps it comfortable." },
      { q: "Is teleconsultation available?", a: "Yes, teleconsultations are available on WhatsApp video and Google Meet, which can be useful for follow-ups or if you are not in Goa. Some problems do need an in-person examination, and you will be told if that is the case." },
      { q: "What should I bring to my consultation?", a: "Please bring previous medical records, any hearing tests or scans, your current medicines and old prescriptions, and a short note of your symptoms and when they started." },
      { q: "How experienced is Dr. Mukhopadhyay?", a: "Dr. Anushri Mukhopadhyay (MBBS, MS ENT, DNB) has over 20 years of experience in medicine. This includes service with the Department of Health & Family Welfare, Government of Chhattisgarh, with association with G20-related activities, followed by work in corporate healthcare. She has conducted more than 5,000 consultations." },
      { q: "What does a holistic approach mean here?", a: "Alongside standard medical treatment, attention is given to sleep, stress, diet and lifestyle, which often affect ENT and balance symptoms. It means looking at you as a whole person, while staying firmly evidence-based." },
    ],
  },
  {
    id: "ear",
    label: "Ear & hearing",
    items: [
      { q: "When should I see an ENT doctor for my ear?", a: "See a specialist for ear pain lasting more than a couple of days, discharge from the ear, a blocked feeling that does not clear, sudden or gradual hearing loss, or ringing in the ears. Sudden hearing loss in one ear should be seen urgently." },
      { q: "Is hearing loss reversible?", a: "Some types, such as those caused by wax, infection or fluid behind the eardrum, are often fully treatable. Others need long-term management. Early evaluation makes a real difference, and hearing tests can be arranged through the clinic." },
      { q: "Should I clean my ears with cotton buds?", a: "It is best not to. Ears clean themselves, and buds tend to push wax deeper or scratch the ear canal. If wax is causing blockage, it can be removed safely in the clinic." },
      { q: "What causes ringing in the ears (tinnitus)?", a: "Tinnitus can come from hearing loss, noise exposure, wax, ear infections, stress or inner-ear conditions. A proper ear examination and hearing test help find the cause and guide treatment." },
      { q: "How can I protect my hearing?", a: "Keep headphone volume moderate, use ear protection around loud noise, treat ear infections early, and avoid putting oils or objects into the ear without advice." },
    ],
  },
  {
    id: "nose",
    label: "Nose & sinus",
    items: [
      { q: "Why does my nose stay blocked all the time?", a: "Persistent blockage can be due to allergies, sinusitis, a deviated nasal septum, enlarged turbinates or nasal polyps. A nasal endoscopy in the clinic usually shows the cause clearly." },
      { q: "What is sinusitis?", a: "Sinusitis is inflammation of the sinus cavities. It typically causes facial heaviness, headache, nasal congestion, post-nasal drip and a reduced sense of smell. Most cases settle with medical treatment." },
      { q: "Can sinus problems cause headaches?", a: "Yes. Sinus inflammation can cause pressure around the eyes, cheeks and forehead. Not every headache is from the sinuses, though, which is why an examination helps." },
      { q: "What are nasal polyps?", a: "Nasal polyps are soft, non-cancerous swellings inside the nose or sinuses. They can cause blockage, reduced smell and breathing difficulty, and are often linked to allergy or chronic sinusitis." },
      { q: "Can allergies affect my ears and throat too?", a: "Yes. Allergies can cause ear blockage, throat irritation, frequent sneezing, a runny nose and a chronic cough." },
    ],
  },
  {
    id: "throat",
    label: "Throat & voice",
    items: [
      { q: "Why do I keep getting throat infections?", a: "Repeated throat infections can be due to viral or bacterial infections, allergies, pollution, acid reflux, low immunity or chronic tonsil disease. Finding the trigger is the first step." },
      { q: "Why is my voice hoarse?", a: "Hoarseness can come from infection, voice strain, reflux, smoking, allergies or vocal cord problems. A voice change lasting more than two to three weeks should be examined, and throat endoscopy gives a direct view of the voice box." },
      { q: "What causes difficulty swallowing?", a: "Swallowing difficulty may be caused by throat infections, enlarged tonsils, reflux, nerve-related conditions or structural problems. It should always be assessed rather than ignored." },
      { q: "Is snoring harmful?", a: "Occasional snoring is usually harmless. Loud, regular snoring with daytime sleepiness or pauses in breathing can point to sleep apnoea and is worth evaluating." },
      { q: "What causes bad breath?", a: "Bad breath can come from dental problems, tonsil stones, throat infection, sinus disease, dry mouth, reflux or smoking." },
    ],
  },
  {
    id: "balance",
    label: "Vertigo & balance",
    items: [
      { q: "What is vertigo?", a: "Vertigo is the feeling that you or your surroundings are spinning, tilting or moving when you are actually still. It may come with nausea, imbalance, ear symptoms or anxiety." },
      { q: "Is vertigo a disease or a symptom?", a: "Vertigo is a symptom. The cause usually lies in the inner ear, but it can also involve the brain, neck or stress-related mechanisms. A careful evaluation finds which." },
      { q: "What is BPPV?", a: "BPPV (Benign Paroxysmal Positional Vertigo) is a common inner-ear condition that causes brief spinning with certain head movements, such as turning in bed. It is often treated in the clinic with simple repositioning manoeuvres." },
      { q: "Can vertigo be cured?", a: "Many causes of vertigo improve greatly or resolve completely with the right treatment. Some conditions need longer-term management and lifestyle changes." },
      { q: "Do I need an MRI for vertigo?", a: "Not usually. Scans are advised only when the history and examination suggest they are needed." },
      { q: "Can stress cause dizziness?", a: "Yes. Stress, anxiety and poor sleep can bring on or worsen dizziness and balance problems." },
      { q: "When is dizziness an emergency?", a: "Seek urgent care if dizziness comes with weakness, numbness, slurred speech, severe headache, double vision or fainting." },
      { q: "What should I do during a vertigo attack?", a: "Sit or lie down safely, avoid sudden head movements, keep your eyes on a fixed point, sip water, and don't drive until it settles. Then get it evaluated." },
    ],
  },
];

export default function FAQ() {
  const [tab, setTab] = useState(groups[0].id);
  const [open, setOpen] = useState<number | null>(0);
  const current = groups.find((g) => g.id === tab)!;

  return (
    <section id="faq" className="relative py-24 lg:py-28 bg-paper-50">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <SectionLabel index="09" title="FAQ" />
            <h2 className="mt-5 font-display tracking-tightest text-[36px] sm:text-[48px] lg:text-[52px] leading-[1.02] text-ink-900 text-balance">
              Common questions,
              <span className="font-light text-brand-600"> answered.</span>
            </h2>
            <p className="mt-5 text-[15px] leading-[1.65] text-ink-700 max-w-[38ch]">
              Answers to what patients ask most often about ENT conditions, consultations and treatment.
            </p>

            <div className="mt-8 rounded-2xl border border-brand-100 bg-brand-50 p-5 max-w-[340px]">
              <div className="flex items-center gap-2 text-brand-700 font-medium text-[14px]">
                <Icon name="chat" className="w-5 h-5" />
                Still have a question?
              </div>
              <p className="mt-2 text-[13.5px] leading-[1.6] text-ink-700">
                Message the clinic on WhatsApp at{" "}
                <a href="https://wa.me/917066601725" className="link-underline text-brand-700 font-medium">+91 70666 01725</a>.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div role="tablist" aria-label="FAQ topics" className="flex flex-wrap gap-2">
              {groups.map((g) => (
                <button
                  key={g.id}
                  role="tab"
                  type="button"
                  aria-selected={tab === g.id}
                  onClick={() => {
                    setTab(g.id);
                    setOpen(0);
                  }}
                  className={`rounded-full px-4 py-2 text-[13px] transition-colors border ${
                    tab === g.id
                      ? "bg-brand-600 border-brand-600 text-paper-50"
                      : "bg-paper-50 border-brand-100 text-ink-700 hover:border-brand-300 hover:text-brand-700"
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>

            <ul className="mt-6 divide-y divide-brand-100 border-y border-brand-100">
              {current.items.map((f, i) => {
                const isOpen = open === i;
                return (
                  <li key={f.q}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="w-full flex items-start justify-between gap-6 py-5 text-left group"
                    >
                      <div className="flex items-baseline gap-5">
                        <span className="font-mono text-[11px] tabular-nums text-brand-600 pt-1">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <h3 className="font-display text-[18px] sm:text-[21px] tracking-tightest text-ink-900 leading-[1.2]">{f.q}</h3>
                      </div>
                      <span
                        className={`mt-1 grid place-items-center w-8 h-8 shrink-0 rounded-full border transition-all ${
                          isOpen
                            ? "bg-brand-600 text-paper-50 border-brand-600 rotate-45"
                            : "border-brand-100 text-ink-700 group-hover:border-brand-600 group-hover:text-brand-600"
                        }`}
                      >
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                          <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                        </svg>
                      </span>
                    </button>
                    <div className={`grid transition-[grid-template-rows] duration-500 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                      <div className="overflow-hidden">
                        <p className="pb-6 pl-10 pr-12 text-[15px] leading-[1.7] text-ink-700 max-w-[64ch]">{f.a}</p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <p className="mt-5 text-[12.5px] text-ink-500">
              This information is general and is not a substitute for a medical consultation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
