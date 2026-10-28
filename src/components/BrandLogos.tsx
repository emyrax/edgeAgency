type BrandProps = {
  size?: number
  className?: string
}

const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

/* Simplified monogram marks — rendered grayscale and read alongside brand wordmarks */
export const brandMarks: Record<string, (p?: BrandProps) => JSX.Element> = {
  OpenAI: ({ size = 20, className }: BrandProps = {}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M12 3.2 19.4 7.4v9.2L12 20.8 4.6 16.6V7.4Z" {...base} />
      <path d="M12 8a4 4 0 1 1-4 4" {...base} />
      <path d="M12 16V8" {...base} />
    </svg>
  ),
  Anthropic: ({ size = 20, className }: BrandProps = {}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M6 19 13.5 5h2L8 19Z" fill="currentColor" stroke="none" />
      <path d="M18 19 14.9 13.2l-1 1.9 2 3.9Z" fill="currentColor" stroke="none" />
      <path d="M10.6 15.1H6.2l1 1.9h3.4Z" fill="currentColor" stroke="none" opacity=".55" />
    </svg>
  ),
  Gemini: ({ size = 20, className }: BrandProps = {}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12 2c.6 5.4 4.6 9.4 10 10-5.4.6-9.4 4.6-10 10-.6-5.4-4.6-9.4-10-10 5.4-.6 9.4-4.6 10-10Z" />
    </svg>
  ),
  AWS: ({ size = 20, className }: BrandProps = {}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M7 4h10M4 8h16M6 12h12M9 16h6M11 20h2" {...base} />
    </svg>
  ),
  WhatsApp: ({ size = 20, className }: BrandProps = {}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M12 3.5a8.4 8.4 0 0 1 7.3 12.6L20.5 21l-4.9-1.3A8.5 8.5 0 1 1 12 3.5Z" {...base} />
      <path d="M9.2 8.6c-.3.1-.9.6-.9 1.6 0 1.1.8 2.4 2.1 3.5 1.2 1 2.6 1.7 3.6 1.6.9 0 1.4-.6 1.5-1l-1.6-.9-1 .7c-.8-.3-2-1.3-2.5-2.3l.8-.9Z" fill="currentColor" stroke="none" />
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
  Supabase: ({ size = 20, className }: BrandProps = {}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M13 2 5 13.2h5.4L10 22l8.6-11.8h-5.6L13 2Z" />
    </svg>
  ),
  HubSpot: ({ size = 20, className }: BrandProps = {}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <circle cx="14.5" cy="13.5" r="4.5" {...base} />
      <path d="M14.5 9V5.5M14.5 5.5h.01" {...base} />
      <circle cx="14.5" cy="4.5" r="1.4" {...base} />
      <path d="M11.3 10.6 6.5 6.5M6.5 6.5h.01" {...base} />
      <circle cx="5.5" cy="5.5" r="1.4" {...base} />
      <path d="M11 16.5l-3.5 3" {...base} />
    </svg>
  ),
  n8n: ({ size = 20, className }: BrandProps = {}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <circle cx="5" cy="12" r="2" {...base} />
      <circle cx="12" cy="7" r="2" {...base} />
      <circle cx="12" cy="17" r="2" {...base} />
      <circle cx="19" cy="12" r="2" {...base} />
      <path d="M6.8 10.9 10.2 8.1M6.8 13.1l3.4 2.8M13.8 8.1l3.4 2.8M13.8 15.9l3.4-2.8" {...base} />
    </svg>
  ),
  Zapier: ({ size = 20, className }: BrandProps = {}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M12 4v16M4 12h16M6.3 6.3l11.4 11.4M17.7 6.3 6.3 17.7" {...base} strokeWidth={1.6} />
      <circle cx="12" cy="12" r="2.4" fill="#ffffff" stroke="currentColor" strokeWidth={1.6} />
    </svg>
  ),
  Salesforce: ({ size = 20, className }: BrandProps = {}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M7 15.5a3.5 3.5 0 0 1-.4-7A4.6 4.6 0 0 1 11 6a4.7 4.7 0 0 1 4.2 2.6A3.4 3.4 0 0 1 19 15.5Z" {...base} />
    </svg>
  ),
  Shopify: ({ size = 20, className }: BrandProps = {}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M6 8h12l1 12H5L6 8Z" {...base} />
      <path d="M9 10V6.5a3 3 0 0 1 6 0V10" {...base} />
    </svg>
  ),
  Make: ({ size = 20, className }: BrandProps = {}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M4 7h16M4 12h16M4 17h16" {...base} />
      <circle cx="9" cy="7" r="1.8" fill="currentColor" stroke="none" />
      <circle cx="15" cy="12" r="1.8" fill="currentColor" stroke="none" />
      <circle cx="8" cy="17" r="1.8" fill="currentColor" stroke="none" />
    </svg>
  ),
  Docker: ({ size = 20, className }: BrandProps = {}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <rect x="4" y="10" width="16" height="7" rx="1.5" {...base} />
      <path d="M7 10V7h3v3M12 10V7h3v3M8.5 7V4.5" {...base} />
    </svg>
  ),
  'Google Workspace': ({ size = 20, className }: BrandProps = {}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M20 12a8 8 0 1 1-2.34-5.66" {...base} />
      <path d="M12 12h8" {...base} />
    </svg>
  ),
  Notion: ({ size = 20, className }: BrandProps = {}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M5 3.5 4 4.3v16.4l1.3.8H20l1-1V3l-1-.7L18.5 3.5ZM6.4 5v14.2l11.3.1V4.6L6.4 5Zm2.8 2.2 6.8.4.5 1.4-6.5-.5a.5.5 0 0 0-.6.5v7.1a.7.7 0 0 1-.6.7l-2.4-.2V8.8a1.5 1.5 0 0 1 .8-1.5l-1.5 0Zm8.1.1c.9 0 1.5.4 1.5 1v6.9c0 .9-.6 1.4-2.1 1.5l-1.3-.1V16c.8-.2 1.3-.3 1.3-.6V9l-4.1-.3.7-1.3 4 .1Z" />
    </svg>
  ),
  GitHub: ({ size = 20, className }: BrandProps = {}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.1.39-2 .98-2.72.35-.45.16-1.1-.23-2-.03-.78.28-1.6 1.06-1.97l3.18.24c.9.32 1.65.1 2.26.15a6.8 6.8 0 0 1 2.26-.15l3.18-.24c.78.37 1.09 1.19 1.06 1.97.59.71.98 1.62.98 2.72 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85V21c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  ),
  Vercel: ({ size = 20, className }: BrandProps = {}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12 4 21 19H3Z" />
    </svg>
  ),
  'Microsoft 365': ({ size = 20, className }: BrandProps = {}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <rect x="3.5" y="3.5" width="7.5" height="7.5" {...base} />
      <rect x="13" y="3.5" width="7.5" height="7.5" {...base} />
      <rect x="3.5" y="13" width="7.5" height="7.5" {...base} />
      <rect x="13" y="13" width="7.5" height="7.5" {...base} />
    </svg>
  ),
  Okta: ({ size = 20, className }: BrandProps = {}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <circle cx="12" cy="12" r="8.5" {...base} />
      <circle cx="12" cy="12" r="3.2" fill="currentColor" stroke="none" />
    </svg>
  ),
  Jira: ({ size = 20, className }: BrandProps = {}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M12 3 5 10l7 7 7-7Z" {...base} />
      <path d="m8.2 13.8 3.8 3.8 3.8-3.8" {...base} />
    </svg>
  ),
  ServiceNow: ({ size = 20, className }: BrandProps = {}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M4 15.5a3.5 3.5 0 0 1 2.2-5.5A4.8 4.8 0 0 1 15 7.8a3.8 3.8 0 0 1 5 3.6 3.6 3.6 0 0 1-2.2 4.1" {...base} />
      <path d="M5.5 15.5h13" {...base} />
    </svg>
  ),
}

const Fallback: (p?: BrandProps) => JSX.Element = ({ size = 20, className }: BrandProps = {}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
    <path d="M12 3c.5 4.4 3.6 7.5 8 8-4.4.5-7.5 3.6-8 8-.5-4.4-3.6-7.5-8-8 4.4-.5 7.5-3.6 8-8Z" />
  </svg>
)

export function BrandMark({ name, size, className }: BrandProps & { name: string }) {
  const Mark = brandMarks[name] ?? Fallback
  return <Mark size={size} className={className} />
}
