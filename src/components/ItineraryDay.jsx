/**
 * One day in the itinerary, rendered as a vertical timeline step.
 * @param {object} props
 * @param {object} props.day   { day, title, details }
 * @param {boolean} props.last is the last item (to hide the connector)
 */
export default function ItineraryDay({ day, last }) {
  return (
    <li className="relative flex gap-4 pb-8 last:pb-0">
      <div className="flex flex-col items-center">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-white shadow">
          {day.day}
        </span>
        {!last && <span className="mt-2 w-0.5 flex-1 bg-brand/30" />}
      </div>
      <div className="pb-1">
        <h4 className="font-display text-base font-bold text-slate-900">Day {day.day} — {day.title}</h4>
        <p className="mt-1 text-sm text-slate-600">{day.details}</p>
      </div>
    </li>
  )
}