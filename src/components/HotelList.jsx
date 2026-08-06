/**
 * Read-only hotel list for a selected duration.
 * @param {object} props
 * @param {Array<{name:string,location:string,contact:string}>} props.hotels
 */
export default function HotelList({ hotels }) {
  if (!hotels || hotels.length === 0) return null

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="border-b border-slate-200 bg-brand-tint px-4 py-3">
        <h3 className="font-display text-sm font-bold uppercase tracking-wide text-brand">Suggested Hotels</h3>
      </div>
      <ul className="divide-y divide-slate-100">
        {hotels.map((h, i) => (
          <li key={i} className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
            <div>
              <p className="text-sm font-semibold text-slate-800">{h.name}</p>
              <p className="text-xs text-slate-500">{h.location}</p>
            </div>
            <a href={`tel:${h.contact}`} className="text-xs font-semibold text-brand hover:underline">
              {h.contact}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}