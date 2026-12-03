{/*
  Authors: 
  Aurelia
*/}

import { getUrgency } from "../utils/eventTiming"

export default function UrgencyBadge({ date }: { date: string }) {
  const { label, dot } = getUrgency(date)
  return (
    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/90 px-2 py-0.5 text-xs font-semibold text-slate-800">
      <span className={`h-2 w-2 rounded-full ${dot}`} />
      {label}
    </span>
  )
}