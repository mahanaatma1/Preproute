import { forwardRef, type TextareaHTMLAttributes } from 'react'
import clsx from 'clsx'

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { label, error, className, id, ...props },
  ref,
) {
  const taId = id ?? props.name
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={taId} className="field-label">
          {label}
        </label>
      )}
      <textarea
        ref={ref}
        id={taId}
        className={clsx('field-input min-h-[96px] resize-y', error && 'border-red-400', className)}
        {...props}
      />
      {error && <p className="field-error">{error}</p>}
    </div>
  )
})
