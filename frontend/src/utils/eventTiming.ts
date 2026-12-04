{/*
  Authors: 
  Aurelia, Claude AI (sortbysoonest)
*/}

const DAY = 86_400_000 //length of day in milliseconds
const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime()

// Upcoming items first (soonest to latest), then past items (most recent first).
export function sortBySoonest<T>(items: T[], getDate: (item: T) => string): T[] {
  const now = Date.now()
  const time = (i: T) => {
  const t = new Date(getDate(i)).getTime()
    return Number.isNaN(t) ? Infinity : t   // undated items go last
  }
  return [...items].sort((a, b) => {
    const ta = time(a), tb = time(b)
    if (ta === tb) return 0
    const pastA = ta < now, pastB = tb < now
    if (pastA !== pastB) return pastA ? 1 : -1
    return pastA ? tb - ta : ta - tb
  })
}

export function getUrgency(dateStr: string): { label: string; dot: string } {
  if (Number.isNaN(new Date(dateStr).getTime())) return { label: "Unknown", dot: "bg-slate-400" }
  const date = new Date(dateStr)
  if (date.getTime() < Date.now()) return { label: "Past", dot: "bg-slate-400" }

  const days = Math.round((startOfDay(date) - startOfDay(new Date())) / DAY)
  if (days === 0) return { label: "Today", dot: "bg-red-500" }
  if (days === 1) return { label: "Tomorrow", dot: "bg-red-500" }
  if (days <= 7) return { label: `In ${days} days`, dot: "bg-amber-400" }
  return { label: `In ${days} days`, dot: "bg-emerald-500" }
}
