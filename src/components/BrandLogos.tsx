type BrandProps = {
  size?: number
  className?: string
}

const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

/* Simplified monogram marks — rendered grayscale and read alongside brand wordmarks */
export const brandMarks: Record<string, (p?: BrandProps) => JSX.Element> = {
  GitHub: ({ size = 20, className }: BrandProps = {}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.1.39-2 .1.98-1.03-1.06-2.29-2.03-1.06-2.03l3.18.24c.9.32 1.65.1 2.26.15a6.8 6.8 0 0 1 2.26-.15l3.18-.24c1.23 0 .06 2.75-.4 2.75.09.6.43 1.6.43 2.6 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85V21c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  ),
  Notion: ({ size = 20, className }: BrandProps = {}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M5 3.5 4 4.3v16.4l1.3.8H20l1-1V3l-1-.7L18.5 3.5ZM6.4 5v14.2l11.3.1V4.6L6.4 5Zm2.8 2.2 6.8.4.5 1.4-6.5-.5a.5.5 0 0 0-.6.5v7.1a.7.7 0 0 1-.6.7l-2.4-.2V8.8a1.5 1.5 0 0 1 .8-1.5l-1.5 0Zm8.1.1c.9 0 1.5.4 1.5 1v6.9c0 .9-.6 1.4-2.1 1.5l-1.3-.1V16c.8-.2 1.3-.3 1.3-.6V9l-4.1-.3.7-1.3 4 .1Z" />
    </svg>
  ),
  AWS: ({ size = 20, className }: BrandProps = {}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M7 4h10M4 8h16M6 12h12M9 16h6M11 20h2" {...base} />
    </svg>
  ),
  Slack: ({ size = 20, className }: BrandProps = {}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M8.5 4.5a1.75 1.75 0 1 1 3.5 0V12a1.75 1.75 0 0 1-3.5 0Z" {...base} />
      <path d="M4.5 12a1.75 1.75 0 1 1 0-3.5h7.5a1.75 1.75 0 1 1 0 3.5Z" {...base} />
      <path d="M15.5 4.5a1.75 1.75 0 1 1 3.5 0V12a1.75 1.75 0 0 1-3.5 0Z" {...base} />
      <path d="M19.5 12a1.75 1.75 0 1 1 0 3.5H12a1.75 1.75 0 1 1 0-3.5Z" {...base} />
    </svg>
  ),
  Jira: ({ size = 20, className }: BrandProps = {}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M4 6l5-5h8l-5 5Z" {...base} />
      <path d="M4 12l5-5h8l-5 5Z" {...base} />
      <path d="M4 18l5-5h8l-5 5Z" {...base} />
    </svg>
  ),
  ServiceNow: ({ size = 20, className }: BrandProps = {}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <circle cx="12" cy="14" r="7.5" {...base} />
      <circle cx="12" cy="14" r="2.2" fill="currentColor" stroke="none" />
      <path d="M12 3V1.8" {...base} />
    </svg>
  ),
  Grafana: ({ size = 20, className }: BrandProps = {}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M4 17c3-1 4-6 5-8h2c0 4-1 9-7 8 1-1 2-1 3-1l5-1c2-2 4-1 6 1 1-2 0-4-2-6h1.5" {...base} />
      <path d="M3 21h18" {...base} />
    </svg>
  ),
  Okta: ({ size = 20, className }: BrandProps = {}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <rect x="4.5" y="4.5" width="15" height="15" rx="4" {...base} />
      <circle cx="12" cy="12" r="3.2" {...base} />
    </svg>
  ),
  Linear: ({ size = 20, className }: BrandProps = {}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M2.5 14.5A10 10 0 0 1 9.5 2.5a2 2 0 0 1 2.4 2.9A5 5 0 0 1 9 8h3a2 2 0 0 1 2 2v1a5 5 0 0 1-1 3 2 2 0 0 0 .2 2.8A10 10 0 0 1 4 10.3 2 2 0 0 1 2.5 14.5Z" {...base} />
    </svg>
  ),
  Vercel: ({ size = 20, className }: BrandProps = {}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12 4 21 19H3Z" />
    </svg>
  ),
}

export function BrandMark({ name, size, className }: BrandProps & { name: string }) {
  const Mark = brandMarks[name] ?? brandMarks.GitHub
  return <Mark size={size} className={className} />
}