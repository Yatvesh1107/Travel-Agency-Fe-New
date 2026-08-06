/**
 * Tabs for switching between package durations.
 * @param {object} props
 * @param {Array<{key:string,label:string}>} props.tabs
 * @param {string} props.active
 * @param {(key:string)=>void} props.onChange
 */
export default function DurationTabs({ tabs, active, onChange }) {
  return (
    <div className="inline-flex flex-wrap gap-2 rounded-xl bg-white p-1 shadow-sm ring-1 ring-slate-200">
      {tabs.map((t) => (
        <button
          key={t.key}
          onClick={() => onChange(t.key)}
          className={`rounded-lg px-5 py-2 text-sm font-semibold transition ${
            t.key === active
              ? 'bg-brand text-white shadow'
              : 'text-slate-600 hover:bg-brand-tint hover:text-brand'
          }`}
        >
          {t.label}
        </button>
      ))}
    </div>
  )
}