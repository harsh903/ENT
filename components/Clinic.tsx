import { SectionLabel } from "./About";
import Photo from "./Photo";

const hours = [
  { d: "Mon to Sat", h: "10:00 - 1:00  ·  4:00 - 8:00" },
  { d: "Sunday", h: "Closed" },
  { d: "Emergency", h: "By appointment" },
];

export default function Clinic() {
  return (
    <section id="clinic" className="relative py-24 lg:py-28 bg-paper-50">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        <SectionLabel index="08" title="Visit the clinic" />
        <h2 className="mt-5 font-display tracking-tightest text-[36px] sm:text-[48px] lg:text-[56px] leading-[1.02] text-ink-900 max-w-[18ch] text-balance">
          Two sittings,
          <span className="font-light text-brand-600"> six days a week.</span>
        </h2>

        <div className="mt-12 grid lg:grid-cols-12 gap-8">
          {/* Image + caption */}
          <div className="lg:col-span-7">
            <figure className="relative aspect-[4/3] rounded-3xl border border-brand-100 overflow-hidden">
              <Photo slot="clinic" icon="pin" label="Expat Vida, Kadamba Plateau" alt="Jagvani Health & Wellness Clinic, Expat Vida, Kadamba Plateau, Old Goa" className="absolute inset-0" />
              <figcaption className="absolute bottom-5 left-5 right-5 rounded-2xl bg-paper-50/95 backdrop-blur p-5 flex items-start justify-between gap-6 flex-wrap">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-ultra text-ink-500">Address</div>
                  <div className="mt-1 font-display text-[18px] tracking-tightest text-ink-900 leading-[1.25]">
                    A-215, 2nd Floor, Expat Vida,<br/>
                    Kadamba Plateau, Old Goa, Goa 403402
                  </div>
                  <div className="mt-1 text-[12px] text-ink-600 italic">above Lenskart, Kadamba</div>
                </div>
                <a href="https://maps.google.com/?q=Expat+Vida+A-215+Kadamba+Plateau+above+Lenskart+Old+Goa+403402" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-brand-600 hover:bg-brand-700 text-paper-50 px-4 py-2 text-[12px]">
                  Open in maps →
                </a>
              </figcaption>
            </figure>

            <div className="mt-4 grid sm:grid-cols-3 gap-3">
              <Card label="Reception" value="+91 85540 01561" />
              <Card label="Whatsapp" value="+91 70666 01725" />
              <Card label="Email" value="mukhoanu009@gmail.com" />
            </div>
          </div>

          {/* Hours */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-ink-900/10 bg-paper-100 p-6">
              <div className="flex items-center justify-between">
                <div className="font-mono text-[11px] uppercase tracking-ultra text-ink-600">Hours</div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 text-brand-700 px-2.5 py-1 text-[11px] font-medium">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-500"/> Mon to Sat
                </span>
              </div>

              <ul className="mt-4 divide-y divide-ink-900/8">
                {hours.map((row) => (
                  <li key={row.d} className="flex items-baseline justify-between gap-4 py-3">
                    <span className="font-display text-[18px] tracking-tightest text-ink-900">{row.d}</span>
                    <span className="font-mono text-[12px] tabular-nums text-right text-ink-700">{row.h}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 deco-rule text-ink-400" />

              <div className="mt-5 grid grid-cols-2 gap-3 text-[13px]">
                <Card2 label="Payments" value="Cash · UPI · Cards" />
                <Card2 label="Access" value="Wheelchair · Lift · Parking" />
                <Card2 label="Consultation" value="₹500 – ₹700 (approx.)" />
                <Card2 label="Languages" value="English · Hindi · Bengali · Sanskrit" />
                <Card2 label="On-site" value="Nasal & throat endoscopy" />
                <Card2 label="Established" value="September 2025" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Card({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-ink-900/10 bg-paper-50 px-5 py-3">
      <div className="font-mono text-[10px] uppercase tracking-ultra text-ink-500">{label}</div>
      <div className="mt-0.5 font-display text-[16px] tracking-tightest text-ink-900">{value}</div>
    </div>
  );
}
function Card2({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-paper-50 border border-ink-900/8 px-3 py-2.5">
      <div className="font-mono text-[10px] uppercase tracking-ultra text-ink-500">{label}</div>
      <div className="mt-0.5 text-ink-800 leading-snug">{value}</div>
    </div>
  );
}
