import { useId } from 'react'

/**
 * Price range dropdown, filled from the keys of a loaded state/country file.
 */
export default function PriceRangeDropdown({ options, value, onChange, disabled, loading }) {
  const id = useId()

  const entries = Array.isArray(options)
    ? options
    : Object.entries(options || {}).map(([value, { label }]) => ({ value, label }))

  return (
    <div className="w-full">
      <label htmlFor={id} className="label">Price Range</label>
      <select
        id={id}
        className="select-field"
        value={value || ''}
        disabled={disabled || loading}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="" disabled>
          {loading ? 'Loading…' : 'Select a price range'}
        </option>
        {entries.map((e) => (
          <option key={e.value} value={e.value}>{e.label}</option>
        ))}
      </select>
      {disabled && !loading && (
        <p className="mt-1 text-xs text-slate-400">Select a region above to enable this.</p>
      )}
    </div>
  )
}