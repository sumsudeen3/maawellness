import type { SVGProps } from "react";

export type IconName =
  | "leaf"
  | "trophy"
  | "globe"
  | "certified"
  | "heart"
  | "handshake"
  | "care"
  | "sparkle"
  | "respect"
  | "bolt"
  | "muscle"
  | "flame"
  | "lock"
  | "package"
  | "card"
  | "chat"
  | "play"
  | "whatsapp"
  | "users"
  | "arrow";

/** Line-art icon set replacing the raw emoji in the source copy. Single stroke
 *  weight throughout so mixed rows read as one system. */
const paths: Record<IconName, React.ReactNode> = {
  leaf: (
    <>
      <path d="M4 20c0-8 5-14 16-15 0 11-5 16-13 16H4Z" />
      <path d="M4 20c3-5 7-8 12-10" />
    </>
  ),
  trophy: (
    <>
      <path d="M7 4h10v5a5 5 0 0 1-10 0V4Z" />
      <path d="M17 5h3v2a4 4 0 0 1-4 4M7 5H4v2a4 4 0 0 0 4 4" />
      <path d="M12 14v4M8 20h8" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.5 2.6 2.5 14.4 0 17M12 3.5c-2.5 2.6-2.5 14.4 0 17" />
    </>
  ),
  certified: (
    <>
      <circle cx="12" cy="9" r="5.5" />
      <path d="m9.7 9 1.7 1.7 3-3.2" />
      <path d="m8 13.6-1 6.9 5-2.4 5 2.4-1-6.9" />
    </>
  ),
  heart: (
    <path d="M12 20s-7.5-4.6-7.5-9.4A4.1 4.1 0 0 1 12 8a4.1 4.1 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20Z" />
  ),
  handshake: (
    <>
      <path d="m3 11 3-3 3.5 1L12 7l2.5 2L18 8l3 3" />
      <path d="m9 13 2.5 2.5M11 11l3 3M13 9.5l3.5 3.5" />
      <path d="M3 11v3l3.5 3.5M21 11v3l-3.5 3.5" />
    </>
  ),
  care: (
    <>
      <path d="M12 20s-7-4.3-7-9a3.8 3.8 0 0 1 7-2.1A3.8 3.8 0 0 1 19 11c0 4.7-7 9-7 9Z" />
      <path d="M5.5 12h3l1.5-2.5 2 5 1.5-2.5h3" />
    </>
  ),
  sparkle: (
    <>
      <path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" />
      <path d="m18.5 16 .8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z" />
    </>
  ),
  respect: (
    <>
      <path d="M8.5 20v-4l-2-1.5a2 2 0 0 1-.8-1.6V8a1.5 1.5 0 0 1 3 0v3" />
      <path d="M9.7 11V6.5a1.5 1.5 0 0 1 3 0V11" />
      <path d="M12.7 11V7.5a1.5 1.5 0 0 1 3 0V11" />
      <path d="M15.7 11V9a1.5 1.5 0 0 1 3 0v4a7 7 0 0 1-2.4 5.3l-.8.7V20" />
    </>
  ),
  bolt: <path d="M13.5 3 5 13.5h5.5L10 21l8.5-10.5H13L13.5 3Z" />,
  muscle: (
    <>
      <path d="M4 20v-4a5 5 0 0 1 5-5c2 0 3-1 3-3V5l3 1.5c2.5 1.2 4 3.8 4 6.6V20" />
      <path d="M9 15.5c1.6-.8 3.4-.8 5 0" />
    </>
  ),
  flame: (
    <>
      <path d="M12 21c3.6 0 6-2.4 6-5.7 0-4.3-4-6.3-4-9.3 0 0-2 1.3-2 3.6C12 6.4 9 4 9 4s.6 3.3-1.4 5.6C6.5 11 6 12.9 6 15.3 6 18.6 8.4 21 12 21Z" />
    </>
  ),
  lock: (
    <>
      <rect x="4.5" y="10" width="15" height="10" rx="2.5" />
      <path d="M8 10V7.5a4 4 0 0 1 8 0V10" />
    </>
  ),
  package: (
    <>
      <path d="m12 3 8 4.2v9.6L12 21l-8-4.2V7.2L12 3Z" />
      <path d="m4 7.2 8 4.3 8-4.3M12 11.5V21" />
    </>
  ),
  card: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
      <path d="M3 10h18M6.5 14.5h4" />
    </>
  ),
  chat: (
    <>
      <path d="M20.5 11.5c0 4.1-3.8 7.4-8.5 7.4-1 0-2-.15-2.9-.43L4 20l1.3-3.6a7 7 0 0 1-1.8-4.9C3.5 7.4 7.3 4 12 4s8.5 3.4 8.5 7.5Z" />
      <path d="M9 11.5h.01M12 11.5h.01M15 11.5h.01" />
    </>
  ),
  play: <path d="M8 5.5v13l11-6.5-11-6.5Z" />,
  whatsapp: (
    <path
      d="M12.04 2c-5.46 0-9.9 4.44-9.9 9.9 0 1.75.46 3.45 1.32 4.95L2 22l5.3-1.39a9.87 9.87 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.44 9.9-9.9 0-2.64-1.03-5.13-2.9-7A9.82 9.82 0 0 0 12.04 2Zm5.8 14.06c-.25.69-1.45 1.32-1.99 1.37-.53.05-1.03.24-3.47-.72-2.92-1.15-4.77-4.13-4.92-4.32-.14-.2-1.17-1.56-1.17-2.97 0-1.41.74-2.11 1-2.4.25-.29.55-.36.74-.36h.53c.17 0 .4-.06.63.48.24.58.8 2 .87 2.14.07.15.12.32.02.51-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.3-.13.6.17.29.76 1.25 1.63 2.03 1.12 1 2.06 1.3 2.35 1.45.29.15.46.12.63-.07.17-.2.73-.85.93-1.14.19-.29.39-.24.65-.15.27.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.68-.18 1.37Z"
      strokeWidth="0"
      fill="currentColor"
    />
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
      <path d="M16 5.2a3.5 3.5 0 0 1 0 5.6M17.5 14.4A6.5 6.5 0 0 1 21.5 20" />
    </>
  ),
  arrow: <path d="M4 12h15m0 0-5.5-5.5M19 12l-5.5 5.5" />,
};

type IconProps = SVGProps<SVGSVGElement> & { name: IconName };

export function Icon({ name, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {paths[name]}
    </svg>
  );
}
