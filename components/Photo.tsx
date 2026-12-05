import { images, type ImageSlot } from "@/lib/images";
import { Icon, type IconName } from "./Icons";

// Shows the configured photo for a slot, or a clean branded panel
// (soft sky gradient + icon + caption) until a real photo is added.
export default function Photo({
  slot,
  alt,
  icon,
  label,
  className = "",
}: {
  slot: ImageSlot;
  alt: string;
  icon: IconName;
  label?: string;
  className?: string;
}) {
  const src = images[slot];

  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={src} alt={alt} loading="lazy" className={`object-cover w-full h-full ${className}`} />
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-brand-100 via-brand-50 to-paper-50 ${className}`}
    >
      <svg aria-hidden className="absolute inset-0 w-full h-full text-brand-400/25">
        <defs>
          <pattern id={`rings-${slot}`} width="160" height="160" patternUnits="userSpaceOnUse">
            <circle cx="80" cy="80" r="30" fill="none" stroke="currentColor" />
            <circle cx="80" cy="80" r="55" fill="none" stroke="currentColor" />
            <circle cx="80" cy="80" r="80" fill="none" stroke="currentColor" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#rings-${slot})`} />
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <div className="flex flex-col items-center gap-3 text-center px-6">
          <span className="grid place-items-center w-16 h-16 rounded-2xl bg-paper-50 text-brand-600 shadow-[0_12px_30px_-12px_rgba(11,125,186,0.45)]">
            <Icon name={icon} className="w-8 h-8" />
          </span>
          {label && (
            <span className="font-mono text-[10px] uppercase tracking-ultra text-brand-700">{label}</span>
          )}
        </div>
      </div>
    </div>
  );
}
