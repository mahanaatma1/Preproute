import { ChevronUp, ChevronDown } from 'lucide-react'
import clsx from 'clsx'

interface StepperProps {
  label: string
  value: number
  onChange: (value: number) => void
  step?: number
  min?: number
  max?: number
  prefixSign?: boolean
  className?: string
}

/** Compact number input with up/down steppers — used for the marking scheme. */
export function Stepper({
  label,
  value,
  onChange,
  step = 1,
  min,
  max,
  prefixSign = false,
  className,
}: StepperProps) {
  const display = prefixSign && value > 0 ? `+${value}` : String(value)

  const clamp = (n: number) => {
    if (min !== undefined && n < min) return min
    if (max !== undefined && n > max) return max
    return n
  }

  return (
    <div className={className}>
      <label className="field-label">{label}</label>
      <div className="flex items-center rounded-lg border border-line bg-white focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/20">
        <input
          type="text"
          inputMode="numeric"
          value={display}
          onChange={(e) => {
            const raw = e.target.value.replace(/[^0-9-]/g, '')
            const n = raw === '' || raw === '-' ? 0 : Number(raw)
            if (!Number.isNaN(n)) onChange(clamp(n))
          }}
          className="w-full bg-transparent px-3 py-2.5 text-sm outline-none"
        />
        <div className="flex flex-col border-l border-line">
          <button
            type="button"
            onClick={() => onChange(clamp(value + step))}
            className="px-1.5 py-0.5 text-gray-400 hover:text-brand"
            aria-label={`Increase ${label}`}
          >
            <ChevronUp className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onChange(clamp(value - step))}
            className={clsx('px-1.5 py-0.5 text-gray-400 hover:text-brand')}
            aria-label={`Decrease ${label}`}
          >
            <ChevronDown className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  )
}
