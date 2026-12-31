import type { ReactNode } from "react";

export type IconName =
  | "cloud"
  | "pin"
  | "chevron"
  | "arrow"
  | "megaphone"
  | "search"
  | "calendar"
  | "building"
  | "shield"
  | "people"
  | "send"
  | "video"
  | "trophy"
  | "user"
  | "globe"
  | "instagram"
  | "youtube"
  | "phone"
  | "mail";

const shapes: Record<IconName, ReactNode> = {
  cloud: (
    <>
      <path d="M7.5 18h10a4.5 4.5 0 0 0 .35-8.99A6.5 6.5 0 0 0 5.2 10.3 4 4 0 0 0 7.5 18Z" />
    </>
  ),
  pin: (
    <>
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  chevron: <path d="m6 9 6 6 6-6" />,
  arrow: (
    <>
      <path d="M4 12h15" />
      <path d="m13 5 7 7-7 7" />
    </>
  ),
  megaphone: (
    <>
      <path d="m3 11 14-6v14L3 13v-2Z" />
      <path d="m7 14 2 6h4l-2-8" />
      <path d="M21 9v6" />
    </>
  ),
  search: (
    <>
      <circle cx="10.8" cy="10.8" r="7.3" />
      <path d="m16.2 16.2 5 5" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18" />
    </>
  ),
  building: (
    <>
      <path d="M3 21h18M5 21V8l7-5 7 5v13M9 21v-8h6v8M3 8h18" />
      <path d="M8 10h.01M12 10h.01M16 10h.01" />
    </>
  ),
  shield: (
    <>
      <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
      <rect x="9" y="10" width="6" height="6" rx="1" />
      <path d="M10 10V8a2 2 0 0 1 4 0v2" />
    </>
  ),
  people: (
    <>
      <circle cx="9" cy="8" r="4" />
      <path d="M2 21v-2a7 7 0 0 1 14 0v2M17 4a4 4 0 0 1 0 8M18 14a6 6 0 0 1 4 5v2" />
    </>
  ),
  send: (
    <>
      <path d="m22 2-7 20-4-9-9-4 20-7Z" />
      <path d="M22 2 11 13" />
    </>
  ),
  video: (
    <>
      <rect x="3" y="6" width="18" height="12" rx="3" />
      <path d="m10 9 5 3-5 3V9Z" />
    </>
  ),
  trophy: (
    <>
      <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4ZM7 6H4v2a4 4 0 0 0 4 4m9-6h3v2a4 4 0 0 1-4 4" />
      <path d="M9 2h6" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
    </>
  ),
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.6" cy="6.6" r=".75" fill="currentColor" stroke="none" />
    </>
  ),
  youtube: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="3.5" />
      <path d="m10 9 5 3.1-5 2.9V9Z" />
    </>
  ),
  phone: (
    <path d="M7.2 3.4h2.5l1.5 4.1-1.8 1.6a14.5 14.5 0 0 0 5.5 5.5l1.6-1.8 4.1 1.5v2.5a2 2 0 0 1-2.1 2C10.7 18.3 5.7 13.3 5.2 5.5a2 2 0 0 1 2-2.1Z" />
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
};

export function Icon({
  name,
  size = 24,
  className,
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {shapes[name]}
    </svg>
  );
}
