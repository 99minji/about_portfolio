import type { CSSProperties } from "react";

const paths = {
  mail: "M4 5h16v14H4z M4 6l8 6 8-6",
  code: "M8 8l-4 4 4 4 M16 8l4 4-4 4 M14 4l-4 16",
  phone: "M7 2h10v20H7z M10 18h4",
  layers: "M12 3L2 8l10 5 10-5-10-5z M2 12l10 5 10-5 M2 16l10 5 10-5",
  spark: "M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3 3-7z",
  case: "M8 7V4h8v3 M3 7h18v13H3z M3 12l9 3 9-3 M11 11h2v4h-2z",
  arrow: "M7 17L17 7 M7 7h10v10",
  chevron: "M6 9l6 6 6-6",
  github: "M9 19c-4 1-4-2-6-2 M15 22v-4c0-1-.4-2-1-2.5 4-.5 7-2 7-6.5 0-2-.7-3-2-4 .4-1 .3-2-.1-3-2 0-3 1-4 1.5a12 12 0 00-6 0C8 2 7 1 5 1c-.4 1-.5 2-.1 3-1.3 1-2 2-2 4 0 4.5 3 6 7 6.5-.6.5-1 1.5-1 2.5v5",
} as const;

export function Icon({ name, className, style }: { name: keyof typeof paths; className?: string; style?: CSSProperties }) {
  return <svg className={className} style={style} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>;
}
