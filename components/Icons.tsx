// Consistent 24px line icons (1.6 stroke, round caps) used across the site.

export type IconName =
  | "ear"
  | "nose"
  | "throat"
  | "child"
  | "vertigo"
  | "endoscope"
  | "hearing"
  | "leaf"
  | "history"
  | "examine"
  | "test"
  | "plan"
  | "shield"
  | "language"
  | "rupee"
  | "award"
  | "briefcase"
  | "clock"
  | "pin"
  | "phone"
  | "chat"
  | "book";

export function Icon({
  name,
  className = "w-6 h-6",
  strokeWidth = 1.6,
}: {
  name: IconName;
  className?: string;
  strokeWidth?: number;
}) {
  const p = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      {paths(name, p)}
    </svg>
  );
}

function paths(name: IconName, p: Record<string, unknown>) {
  switch (name) {
    case "ear":
      return (
        <g {...p}>
          <path d="M7 9a5 5 0 0 1 10 0c0 3-2.5 4-3.5 6-.6 1.3-.8 3-2.5 4a2.6 2.6 0 0 1-3.6-1.2" />
          <path d="M10 9.5a2 2 0 0 1 4 0c0 1.2-1 1.7-1.5 2.5" />
        </g>
      );
    case "nose":
      return (
        <g {...p}>
          <path d="M12 3c-.5 4-2 7-4 10a3 3 0 0 0 2.5 4.6c.6 0 1-.3 1.5-.6.5.3.9.6 1.5.6A3 3 0 0 0 16 13c-2-3-3.5-6-4-10Z" />
          <path d="M9.5 16.2c.4-.6 1-.9 1.6-.6M14.5 16.2c-.4-.6-1-.9-1.6-.6" />
          <path d="M4 20c2-.8 4-1 8-1s6 .2 8 1" />
        </g>
      );
    case "throat":
      return (
        <g {...p}>
          <path d="M8 3c0 3 1 4 1 7v11M16 3c0 3-1 4-1 7v11" />
          <path d="M9.5 13.5c1.5.8 3.5.8 5 0M9.5 17c1.5.8 3.5.8 5 0" />
        </g>
      );
    case "child":
      return (
        <g {...p}>
          <circle cx="12" cy="7" r="3.2" />
          <path d="M12 3.8c.8-1 2-1.1 2.6-.6" />
          <path d="M6 21v-2a6 6 0 0 1 12 0v2" />
          <path d="M8.8 7.2h.01M15.2 7.2h.01" strokeWidth={2.2} />
        </g>
      );
    case "vertigo":
      return (
        <g {...p}>
          <path d="M12 12m-1.5 0a1.5 1.5 0 1 0 3 0a3.5 3.5 0 1 0-7 0a5.5 5.5 0 1 0 11 0a7.5 7.5 0 1 0-15 0" />
        </g>
      );
    case "endoscope":
      return (
        <g {...p}>
          <path d="M3 20c3 0 4-2 6-4l7-7" />
          <circle cx="18" cy="7" r="2.6" />
          <path d="M18 7h.01" strokeWidth={2.4} />
          <path d="M20.5 4.5 22 3M21 9.5l1.3.8" />
        </g>
      );
    case "hearing":
      return (
        <g {...p}>
          <path d="M3 12h2l2-5 3 10 3-13 3 11 2-3h3" />
        </g>
      );
    case "leaf":
      return (
        <g {...p}>
          <path d="M5 19c0-8 5-13 15-14-1 10-6 15-14 15" />
          <path d="M5 19 13 11" />
        </g>
      );
    case "history":
      return (
        <g {...p}>
          <rect x="5" y="3.5" width="14" height="17" rx="2" />
          <path d="M9 3.5V2.5h6v1M8.5 9h7M8.5 12.5h7M8.5 16h4" />
        </g>
      );
    case "examine":
      return (
        <g {...p}>
          <circle cx="10.5" cy="10.5" r="6" />
          <path d="m15 15 5.5 5.5M8 10.5h5M10.5 8v5" />
        </g>
      );
    case "test":
      return (
        <g {...p}>
          <path d="M9 3h6M10 3v6L5 18.5A1.7 1.7 0 0 0 6.5 21h11a1.7 1.7 0 0 0 1.5-2.5L14 9V3" />
          <path d="M7.5 15h9" />
        </g>
      );
    case "plan":
      return (
        <g {...p}>
          <path d="M4 12.5 9 17.5 20 6.5" />
        </g>
      );
    case "shield":
      return (
        <g {...p}>
          <path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Z" />
          <path d="m9 12 2 2 4-4" />
        </g>
      );
    case "language":
      return (
        <g {...p}>
          <path d="M4 5h9M8.5 3v2M6 5c.5 3 2.5 5.5 5 7M11 5c-.5 3-2.5 6-6 8" />
          <path d="m12 21 4-9 4 9M13.5 18h5" />
        </g>
      );
    case "rupee":
      return (
        <g {...p}>
          <path d="M7 4h10M7 8.5h10M7 4h3.5a4.5 4.5 0 0 1 0 9H7l7.5 7" />
        </g>
      );
    case "award":
      return (
        <g {...p}>
          <circle cx="12" cy="9" r="5.5" />
          <path d="m8.5 13.5-1.5 7.5 5-2.5 5 2.5-1.5-7.5" />
        </g>
      );
    case "briefcase":
      return (
        <g {...p}>
          <rect x="3" y="7" width="18" height="13" rx="2" />
          <path d="M9 7V5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5v2M3 12.5h18" />
        </g>
      );
    case "clock":
      return (
        <g {...p}>
          <circle cx="12" cy="12" r="8.5" />
          <path d="M12 7.5V12l3 2" />
        </g>
      );
    case "pin":
      return (
        <g {...p}>
          <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
          <circle cx="12" cy="10" r="2.3" />
        </g>
      );
    case "phone":
      return (
        <g {...p}>
          <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2Z" />
        </g>
      );
    case "chat":
      return (
        <g {...p}>
          <path d="M20 12a8 8 0 0 1-11.9 7L4 20l1.1-3.9A8 8 0 1 1 20 12Z" />
        </g>
      );
    case "book":
      return (
        <g {...p}>
          <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5v-13ZM20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5v-13Z" />
        </g>
      );
  }
}
