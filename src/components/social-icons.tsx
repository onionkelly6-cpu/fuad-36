import type { SVGProps } from "react";

// Lucide no longer ships trademarked brand glyphs, so these small monochrome
// marks fill that gap for the footer's social links.

export function FacebookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M13.5 21v-7.5h2.5l.5-3H13.5V8.5c0-.87.24-1.46 1.49-1.46H16.6V4.35C16.34 4.31 15.44 4.24 14.4 4.24c-2.19 0-3.68 1.34-3.68 3.79V10.5H8.2v3h2.52V21h2.78Z" />
    </svg>
  );
}

export function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function LinkedinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M6.94 8.5H4.06V20h2.88V8.5ZM5.5 4C4.5 4 3.75 4.76 3.75 5.72c0 .94.73 1.72 1.72 1.72h.02c1.01 0 1.75-.78 1.75-1.72C7.24 4.76 6.5 4 5.5 4ZM20.25 20h-2.88v-6.13c0-1.46-.52-2.45-1.82-2.45-.99 0-1.58.67-1.84 1.31-.1.23-.12.55-.12.87V20H10.7s.04-10.65 0-11.5h2.89v1.63c.38-.6 1.07-1.44 2.6-1.44 1.9 0 3.32 1.24 3.32 3.9V20Z" />
    </svg>
  );
}

export function XIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M13.9 10.9 20.1 4h-1.5l-5.4 6-4.3-6H4l6.5 9.1L4 20.4h1.5l5.7-6.4 4.5 6.4H20l-6.1-9.5Zm-2 2.3-.7-1L6 5.2h2.3l4.2 5.9.7 1 5.5 7.7h-2.3l-4.5-6.5Z" />
    </svg>
  );
}
