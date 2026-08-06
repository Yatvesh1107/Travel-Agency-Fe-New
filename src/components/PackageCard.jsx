import { Link } from 'react-router-dom'

/**
 * Package card shown in the price-range results.
 * @param {object} props
 * @param {object} props.pkg      the package object
 * @param {string} props.rangeLabel
 * @param {string} props.detailPath  full route, e.g. /domestic/maharashtra/mh-001
 * @param {string} props.image     optional image url or hex for placeholder
 */
export default function PackageCard({ pkg, rangeLabel, detailPath, image }) {
  const durations = Object.values(pkg.durations || {}).map((d) => d.label).join(' · ')

  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div
        className="flex h-44 items-center justify-center bg-gradient-to-br from-brand-light to-brand-dark text-5xl"
        style={image ? { backgroundImage: `linear-gradient(rgba(15,118,110,.35), rgba(15,118,110,.35)), url(${image})`, backgroundSize: 'cover', backgroundPosition: 'center' } : undefined}
      >
        <span className="text-white drop-shadow">🏝</span>
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-lg font-bold text-slate-900">{pkg.name}</h3>
          <span className="shrink-0 rounded-full bg-brand-tint px-2.5 py-1 text-xs font-semibold text-brand">
            {rangeLabel}
          </span>
        </div>
        <p className="mt-2 text-sm text-slate-600">{pkg.summary}</p>
        <p className="mt-3 text-xs font-medium text-slate-400">Durations: {durations}</p>
<Link to={detailPath} className="btn-secondary mt-4 w-full justify-center">
          View Details →
        </Link>
      </div>
    </article>
  )
}