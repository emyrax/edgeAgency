import type { ChangeEvent, ReactNode } from 'react'
import { Check } from 'lucide-react'

type FieldProps = {
  id: string
  label: string
  error?: string
  hint?: string
  children: ReactNode
  optional?: boolean
  className?: string
}

export function Field({ id, label, error, hint, children, optional, className = '' }: FieldProps) {
  return (
    <div className={className}>
      <div className="mb-1.5 flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-[12px] font-medium text-ink">
          {label}
        </label>
        {optional ? <span className="text-[10px] text-muted">Optional</span> : null}
      </div>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-[11px] text-[#b42318]">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-[10.5px] leading-relaxed text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  )
}

type TextFieldProps = {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  error?: string
  hint?: string
  type?: 'text' | 'email' | 'tel' | 'url'
  placeholder?: string
  autoComplete?: string
  optional?: boolean
  className?: string
}

export function TextField({
  id,
  label,
  value,
  onChange,
  error,
  hint,
  type = 'text',
  placeholder,
  autoComplete,
  optional,
  className,
}: TextFieldProps) {
  return (
    <Field id={id} label={label} error={error} hint={hint} optional={optional} className={className}>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(event: ChangeEvent<HTMLInputElement>) => onChange(event.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        className={`input-base ${error ? 'input-error' : ''}`}
      />
    </Field>
  )
}

export type Choice = { value: string; label: string; note?: string }

type ChoiceGroupProps = {
  label: string
  options: Choice[]
  value: string
  onChange: (value: string) => void
  error?: string
  columns?: 2 | 3 | 4
  className?: string
}

export function ChoiceGroup({
  label,
  options,
  value,
  onChange,
  error,
  columns = 2,
  className = '',
}: ChoiceGroupProps) {
  const groupId = `choice-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
  const grid = columns === 4 ? 'sm:grid-cols-4' : columns === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'

  return (
    <div className={className} role="group" aria-labelledby={groupId}>
      <div className="mb-1.5 flex items-baseline justify-between gap-3">
        <span id={groupId} className="text-[12px] font-medium text-ink">
          {label}
        </span>
      </div>
      <div className={`grid grid-cols-1 gap-2 ${grid}`}>
        {options.map((option) => {
          const selected = value === option.value
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onChange(option.value)}
              aria-pressed={selected}
              className={`flex min-h-[54px] items-center gap-3 rounded-xl border px-3.5 py-3 text-left transition-all duration-200 ${
                selected
                  ? 'border-[#2f62a1] bg-[#f3f8fd] shadow-[0_0_0_3px_rgba(47,98,161,0.08)]'
                  : 'border-black/[0.1] bg-white hover:border-black/20 hover:bg-[#fbfbfc]'
              }`}
            >
              <span
                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                  selected ? 'border-[#2f62a1] bg-[#2f62a1]' : 'border-black/20 bg-white'
                }`}
                aria-hidden
              >
                {selected ? <span className="h-1.5 w-1.5 rounded-full bg-white" /> : null}
              </span>
              <span className="min-w-0">
                <span className="block text-[12px] font-medium text-ink">{option.label}</span>
                {option.note ? <span className="mt-0.5 block text-[10.5px] text-muted">{option.note}</span> : null}
              </span>
            </button>
          )
        })}
      </div>
      {error ? (
        <p role="alert" className="mt-1.5 text-[11px] text-[#b42318]">
          {error}
        </p>
      ) : null}
    </div>
  )
}

export type ChipOption = string | { value: string; label: string }

type ChipGroupProps = {
  label: string
  options: ChipOption[]
  values: string[]
  onToggle: (value: string) => void
  error?: string
  hint?: string
  className?: string
}

export function ChipGroup({ label, options, values, onToggle, error, hint, className = '' }: ChipGroupProps) {
  return (
    <div className={className}>
      <div className="mb-1.5 flex items-baseline justify-between gap-3">
        <span className="text-[12px] font-medium text-ink">{label}</span>
        <span className="text-[10px] text-muted">{values.length} selected</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const normalized = typeof option === 'string' ? { value: option, label: option } : option
          const selected = values.includes(normalized.value)
          return (
            <button
              key={normalized.value}
              type="button"
              onClick={() => onToggle(normalized.value)}
              aria-pressed={selected}
              className={`inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-[11.5px] font-medium transition-all duration-200 ${
                selected
                  ? 'border-[#2f62a1] bg-[#2f62a1] text-white'
                  : 'border-black/[0.1] bg-white text-ink hover:border-black/20 hover:bg-[#fbfbfc]'
              }`}
            >
              {selected ? <Check size={12} strokeWidth={2.4} /> : null}
              {normalized.label}
            </button>
          )
        })}
      </div>
      {error ? (
        <p role="alert" className="mt-1.5 text-[11px] text-[#b42318]">
          {error}
        </p>
      ) : hint ? (
        <p className="mt-1.5 text-[10.5px] text-muted">{hint}</p>
      ) : null}
    </div>
  )
}

type TextAreaProps = {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  error?: string
  hint?: string
  placeholder?: string
  optional?: boolean
  rows?: number
}

export function TextArea({
  id,
  label,
  value,
  onChange,
  error,
  hint,
  placeholder,
  optional,
  rows = 4,
}: TextAreaProps) {
  return (
    <Field id={id} label={label} error={error} hint={hint} optional={optional}>
      <textarea
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        rows={rows}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        className={`input-base resize-y leading-relaxed ${error ? 'input-error' : ''}`}
      />
    </Field>
  )
}

type ConsentProps = {
  checked: boolean
  onChange: (checked: boolean) => void
  error?: string
}

export function ConsentCheckbox({ checked, onChange, error }: ConsentProps) {
  return (
    <div>
      <label className="flex cursor-pointer items-start gap-3">
        <input
          type="checkbox"
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 rounded border-black/20 accent-[#2f62a1]"
        />
        <span className="text-[11.5px] leading-relaxed text-muted">
          I agree that The Edge Agent may use these details to prepare and follow up on my project brief. We do not
          sell or share your data.
        </span>
      </label>
      {error ? (
        <p role="alert" className="mt-1.5 text-[11px] text-[#b42318]">
          {error}
        </p>
      ) : null}
    </div>
  )
}
