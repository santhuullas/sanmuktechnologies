/**
 * Inline SVG icon set — stroke-based, consistent 24px viewBox.
 * Keeps the site dependency-free and fully static-export safe.
 */

export type IconName =
  | "check"
  | "arrow-right"
  | "arrow-up-right"
  | "code"
  | "globe"
  | "database"
  | "workflow"
  | "chart"
  | "shield"
  | "users"
  | "cog"
  | "layers"
  | "puzzle"
  | "cloud"
  | "refresh"
  | "building"
  | "factory"
  | "cart"
  | "heart"
  | "graduation"
  | "bank"
  | "truck"
  | "home"
  | "phone"
  | "mail"
  | "pin"
  | "clock"
  | "menu"
  | "close"
  | "spark"
  | "target"
  | "compass"
  | "handshake"
  | "rocket"
  | "clipboard"
  | "search"
  | "home-2"
  | "chevron-down"
  | "chat"
  | "bell"
  | "bolt"
  | "check-circle"
  | "check-square"
  | "folder"
  | "inbox"
  | "pen"
  | "plane"
  | "gauge"
  | "linkedin"
  | "x-social"
  | "youtube";

const paths: Record<IconName, React.ReactNode> = {
  check: <path d="M4 12.5l5 5L20 6.5" />,
  "arrow-right": <path d="M4 12h16m0 0l-6-6m6 6l-6 6" />,
  "arrow-up-right": <path d="M7 17L17 7m0 0H8m9 0v9" />,
  code: <path d="M8 6l-6 6 6 6m8-12l6 6-6 6M14 4l-4 16" />,
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.7 2.6 4 5.7 4 9s-1.3 6.4-4 9c-2.7-2.6-4-5.7-4-9s1.3-6.4 4-9z" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="5.5" rx="8" ry="3" />
      <path d="M4 5.5V18.5c0 1.66 3.58 3 8 3s8-1.34 8-3V5.5M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
    </>
  ),
  workflow: (
    <>
      <rect x="3" y="3" width="6" height="6" rx="1.5" />
      <rect x="15" y="15" width="6" height="6" rx="1.5" />
      <path d="M9 6h6a3 3 0 013 3v6M6 9v3a3 3 0 003 3h6" />
    </>
  ),
  chart: <path d="M4 20V10m6 10V4m6 16v-7m4-9H3" />,
  shield: <path d="M12 3l8 3v6c0 4.97-3.4 8.36-8 9-4.6-.64-8-4.03-8-9V6l8-3z" />,
  users: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M3.5 20c.6-3.4 2.9-5.2 5.5-5.2s4.9 1.8 5.5 5.2M16 5.1a3.5 3.5 0 010 5.8m4.5 9.1c-.4-2.6-1.9-4.3-4-5" />
    </>
  ),
  cog: (
    <>
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 2.8l1.5 2.7a7 7 0 013 .9l3-.6 1.6 2.8-2.1 2.2a7.2 7.2 0 010 2.4l2.1 2.2-1.6 2.8-3-.6a7 7 0 01-3 .9L12 21.2l-1.5-2.7a7 7 0 01-3-.9l-3 .6-1.6-2.8 2.1-2.2a7.2 7.2 0 010-2.4L2.9 8.6l1.6-2.8 3 .6a7 7 0 013-.9L12 2.8z" />
    </>
  ),
  layers: <path d="M12 3l9 5-9 5-9-5 9-5zM3 12.5l9 5 9-5M3 17l9 5 9-5" />,
  puzzle: (
    <path d="M10 3.5h4v3.2a2 2 0 104 0V3.5h2.5V8h-3.2a2 2 0 100 4h3.2v8.5H14v-3.2a2 2 0 10-4 0v3.2H3.5V12h3.2a2 2 0 100-4H3.5V3.5H10z" />
  ),
  cloud: <path d="M6.5 19a4.5 4.5 0 01-.6-8.97A6 6 0 0117.7 8.6 4.75 4.75 0 0117.5 18H6.5z" />,
  refresh: <path d="M20 12a8 8 0 11-2.34-5.66M20 4v4h-4" />,
  building: (
    <>
      <path d="M4 21h16M6 21V5a1 1 0 011-1h10a1 1 0 011 1v16" />
      <path d="M9.5 8h2m3 0h2m-7 4h2m3 0h2m-7 4h2m3 0h2" />
    </>
  ),
  factory: <path d="M3 21V10l6 4v-4l6 4V6l6-3v18H3z" />,
  cart: <path d="M3 4h3l2.4 11.4a1.5 1.5 0 001.5 1.1h7.6a1.5 1.5 0 001.5-1.2L20.5 8H7m2 13a1 1 0 100-2m9 2a1 1 0 100-2" />,
  heart: <path d="M12 20.5S3.5 15 3.5 9.3A4.55 4.55 0 018 4.7c1.7 0 3.2.9 4 2.2a4.9 4.9 0 014-2.2 4.55 4.55 0 014.5 4.6c0 5.7-8.5 11.2-8.5 11.2z" />,
  graduation: <path d="M12 4L2 9l10 5 10-5-10-5zM6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5M22 9v6" />,
  bank: <path d="M3 9.5L12 4l9 5.5M4 10v9m5-9v9m6-9v9m5-9v9M3 21h18M3 19h18" />,
  truck: <path d="M2 6h11v11H2zM13 10h5l3.5 3.5V17H13zM6 20a1.8 1.8 0 100-3.6A1.8 1.8 0 006 20zm11.5 0a1.8 1.8 0 100-3.6 1.8 1.8 0 000 3.6z" />,
  home: <path d="M4 11.5L12 4l8 7.5M6 10v10h12V10m-8 4h4" />,
  phone: <path d="M5 4h4l1.5 4-2.3 1.7a12.6 12.6 0 005.6 5.6L15.5 13l4 1.5v4a1.5 1.5 0 01-1.6 1.5C10.4 19.5 4.5 13.6 4 6.1A1.5 1.5 0 015 4z" />,
  mail: <path d="M3 6.5A1.5 1.5 0 014.5 5h15A1.5 1.5 0 0121 6.5v11a1.5 1.5 0 01-1.5 1.5h-15A1.5 1.5 0 013 17.5v-11zM3.5 7l8.5 6 8.5-6" />,
  pin: <path d="M12 21s-7-6.1-7-11a7 7 0 1114 0c0 4.9-7 11-7 11zm0-8.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z" />,
  clock: <path d="M12 21a9 9 0 100-18 9 9 0 000 18zm0-13v5l3.5 2" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  spark: <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3zM19 15l.9 2.6L22.5 18.5l-2.6.9L19 22l-.9-2.6-2.6-.9 2.6-.9L19 15z" />,
  target: (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r="1.2" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M15.5 8.5l-2.2 4.8-4.8 2.2 2.2-4.8 4.8-2.2z" />
    </>
  ),
  handshake: <path d="M8.5 12.5l3.5 3.5 4.5-4.5-4-4-2.5 2.5M3 7.5l4.5-2L12 8l4.5-2.5L21 7.5v7l-6.5 6.5a2 2 0 01-2.8 0L3 14.5v-7z" />,
  rocket: <path d="M12 21c-1-3-1-5 0-8m0 8s-4-.5-6-2.5C7.5 12 10 8 14.5 5.5 17 4 20 3.5 21 3.5c0 1-.5 4-1.5 6.5C17 14.5 13.5 17 12 21zM9 15l-4 1 2.5-5.5M15 9.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />,
  clipboard: <path d="M9 4h6m-6 0a2 2 0 00-2 2v13a2 2 0 002 2h6a2 2 0 002-2V6a2 2 0 00-2-2M9 4a2 2 0 012-2h2a2 2 0 012 2M8 11h8M8 15h5" />,
  search: <path d="M11 19a8 8 0 100-16 8 8 0 000 16zm10 2l-5-5" />,
  "home-2": <path d="M4 11.5L12 4l8 7.5M6.5 10v9.5h11V10" />,
  "chevron-down": <path d="M6 9l6 6 6-6" />,
  chat: <path d="M4 6a2 2 0 012-2h12a2 2 0 012 2v9a2 2 0 01-2 2H9l-5 3.5V6z" />,
  bell: <path d="M6 9a6 6 0 1112 0c0 5 2 6 2 6H4s2-1 2-6zm4 9.5a2.2 2.2 0 004 0" />,
  bolt: <path d="M13 2L4.5 13.5H11L10 22l8.5-11.5H12L13 2z" />,
  "check-circle": <path d="M12 21a9 9 0 100-18 9 9 0 000 18zm-3.5-9.5l2.5 2.5 5-5" />,
  "check-square": <path d="M4 5.5A1.5 1.5 0 015.5 4h13A1.5 1.5 0 0120 5.5v13a1.5 1.5 0 01-1.5 1.5h-13A1.5 1.5 0 014 18.5v-13zM8 12l2.5 2.5L16 9" />,
  folder: <path d="M3 7a2 2 0 012-2h4l2 2.5h8a2 2 0 012 2V17a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" />,
  inbox: <path d="M4 4h16v12h-5a3 3 0 01-6 0H4V4zM4 12l3-8h10l3 8" />,
  pen: <path d="M14 5l5 5L8.5 20.5 3 21l.5-5.5L14 5zM12.5 6.5l5 5" />,
  plane: <path d="M21 3l-9.5 9.5M21 3l-6.5 18-3-7.5L4 10.5 21 3z" />,
  gauge: <path d="M4 14a8 8 0 1116 0M12 14l4.5-4.5M4 14h2m12 0h2" />,
  linkedin: <path d="M4 4h16a1 1 0 011 1v14a1 1 0 01-1 1H4a1 1 0 01-1-1V5a1 1 0 011-1zm4 6.5V16m0-8v.1M12 16v-3.5a2 2 0 014 0V16m0-5.5V10" />,
  "x-social": <path d="M4.5 4l15 16M19.5 4l-15 16" />,
  youtube: <path d="M3 8a3 3 0 013-3h12a3 3 0 013 3v8a3 3 0 01-3 3H6a3 3 0 01-3-3V8zm7 1.8v4.4L14.5 12 10 9.8z" />,
};

export function Icon({
  name,
  className = "h-5 w-5",
  strokeWidth = 1.7,
}: {
  name: IconName;
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

export function CheckItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="check-item">
      <span className="check-dot">
        <Icon name="check" className="h-3 w-3" strokeWidth={3} />
      </span>
      <span>{children}</span>
    </li>
  );
}
