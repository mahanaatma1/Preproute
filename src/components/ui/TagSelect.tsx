import { ChevronDown, X } from 'lucide-react'

interface TagSelectProps {
  label: string
  /** Currently selected values (names). */
  value: string[]
  /** Options available to pick from (names). */
  options: string[]
  onChange: (next: string[]) => void
  placeholder?: string
  disabled?: boolean
  error?: string
}

/**
 * Single dropdown (matching Figma) that accumulates multiple selections,
 * shown as removable pills below. Backs an array field (topics / sub_topics).
 */
export function TagSelect({
  label,
  value,
  options,
  onChange,
  placeholder = 'Choose from Drop-down',
  disabled,
  error,
}: TagSelectProps) {
  const available = options.filter((o) => !value.includes(o))

  return (
    <div className="w-full">
      <label className="field-label">{label}</label>
      <div className="relative">
        <select
          value=""
          disabled={disabled}
          onChange={(e) => {
            if (e.target.value) onChange([...value, e.target.value])
          }}
          className="field-input appearance-none pr-10 text-gray-400"
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {available.map((o) => (
            <option key={o} value={o} className="text-ink">
              {o}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
      </div>

      {value.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {value.map((v) => (
            <span
              key={v}
              className="inline-flex items-center gap-1 rounded-md border border-amber-300 bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-600"
            >
              {v}
              <button
                type="button"
                onClick={() => onChange(value.filter((x) => x !== v))}
                aria-label={`Remove ${v}`}
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}
        </div>
      )}
      {error && <p className="field-error">{error}</p>}
    </div>
  )
}
