import { useId } from 'react'

/**
 * Generic cascading dropdown for States / Countries / Regions.
 * @param {object} props
 * @param {string} props.label          visible label, e.g. "Select State"
 * @param {string} props.placeholder    shown when nothing selected
 * @param {Array<{id:string,name:string}>} props.options
 * @param {string} props.value          selected option id
 * @param {(id:string)=>void} props.onChange
 * @param {boolean} props.disabled      true until its prerequisite is chosen
 * @param {boolean} props.loading       show while catalog loads
 */
export default function RegionDropdown({ label, placeholder, options, value, onChange, disabled, loading }) {
  const id = useId()

  return (
    <div className="w-full">
      <label htmlFor={id} className="label">{label}</label>
      <select
        id={id}
        className="select-field"
        value={value || ''}
        disabled={disabled || loading}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="" disabled>
          {loading ? 'Loading…' : placeholder}
        </option>
        {options.map((o) => (
          <option key={o.id} value={o.id}>{o.name}</option>
        ))}
      </select>
      {disabled && !loading && (
        <p className="mt-1 text-xs text-slate-400">Select the previous option to enable this.</p>
      )}
    </div>
  )
}
