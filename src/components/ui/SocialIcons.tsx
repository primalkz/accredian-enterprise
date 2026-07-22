/**
 * Minimal inline brand glyphs for the footer — lucide-react no longer ships
 * brand icons, so these are hand-rolled 24px paths.
 */

type SocialIconProps = { className?: string };

export function FacebookIcon({ className }: SocialIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M13.5 21v-7h2.4l.36-2.8H13.5V9.4c0-.81.22-1.36 1.38-1.36h1.48V5.55A19.6 19.6 0 0 0 14.2 5.4c-2.14 0-3.6 1.3-3.6 3.7v2.1H8.2V14h2.4v7h2.9z" />
    </svg>
  );
}

export function LinkedinIcon({ className }: SocialIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M6.94 8.5H4.06V20h2.88V8.5zM5.5 7.19a1.69 1.69 0 1 0 0-3.38 1.69 1.69 0 0 0 0 3.38zM20 13.06c0-2.87-1.53-4.2-3.57-4.2-1.65 0-2.39.9-2.8 1.54V8.5H10.7c.04.86 0 11.5 0 11.5h2.93v-6.42c0-.34.02-.69.12-.93.28-.69.9-1.4 1.96-1.4 1.38 0 1.93 1.05 1.93 2.6V20H20v-6.94z" />
    </svg>
  );
}

export function TwitterIcon({ className }: SocialIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.75 4h2.86l-6.25 7.14L21.7 20h-5.76l-4.5-5.9L6.28 20H3.4l6.68-7.64L3 4h5.9l4.07 5.38L17.75 4zm-1 14.29h1.58L8.03 5.62H6.33l10.42 12.67z" />
    </svg>
  );
}

export function InstagramIcon({ className }: SocialIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={className}
      aria-hidden
    >
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
      <circle cx="12" cy="12" r="3.8" />
      <circle cx="17" cy="7" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function YoutubeIcon({ className }: SocialIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.28 5 12 5 12 5s-6.28 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2 26.2 26.2 0 0 0 2 12c0 1.61.13 3.22.4 4.8a2.5 2.5 0 0 0 1.76 1.77C5.72 19 12 19 12 19s6.28 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77c.27-1.58.4-3.19.4-4.8s-.13-3.22-.4-4.8zM10 15.13V8.87L15.25 12 10 15.13z" />
    </svg>
  );
}
