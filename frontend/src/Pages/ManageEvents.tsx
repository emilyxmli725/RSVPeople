{/*
  Authors: Aurelia and Evelyn
  Aurelia: Implemented dynamic event display as well as viewing rsvps for each event
  Evelyn (261222673): Implemented search bar, date filter and location filter.
*/}

import { useMemo, useState, useEffect, type ChangeEvent, type SubmitEvent } from "react"
import { Navigate, Link } from "react-router-dom"
import Navbar from "./OrganizerNavbar"
import Footer from "./Footer"
import { useCurrentUser } from "../hooks/AuthContext"
import { useEvents, updateEvent, deleteEvent, type EventItem } from "../hooks/useEvents"
import { fetchRsvpsForEvent, type RsvpItem } from "../hooks/useRsvps"
import ConfirmDialog from "../components/ConfirmDialog"
import CopyCodeButton from "../components/CopyCodeButton"
import { BrandedSearchBar } from "../components/BrandedSearchBar"
import { FiChevronDown } from "react-icons/fi"
import UrgencyBadge from "../components/UrgencyBadge"

const field = "w-full min-w-0 max-w-full appearance-none text-base p-2 rounded bg-[#9BD4CB] text-slate-900 focus:outline-none focus:ring-2 focus:ring-white"
const btn = "rounded px-4 py-2 font-semibold text-slate-900 hover:brightness-95"

const toLocalInput = (iso: string) => {
  const d = new Date(iso)
  const p = (n: number) => String(n).padStart(2, "0")
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`
}

function EventRow({ ev, onChanged }: { ev: EventItem; onChanged: () => void }) {
  const [editing, setEditing] = useState(false)
  const [confirmingDelete, setConfirmingDelete] = useState(false)
  const [rsvps, setRsvps] = useState<RsvpItem[] | null>(null)
  const [showRsvps, setShowRsvps] = useState(false)
  const [error, setError] = useState("")
  const [form, setForm] = useState({
    eventName: ev.eventName,
    eventDesc: ev.eventDesc ?? "",
    eventLocation: ev.eventLocation,
    eventDate: toLocalInput(ev.eventDate),
    isPublic: ev.isPublic,
  })

  // only the text fields go through bind; isPublic is a boolean and uses its own checkbox
  const bind = (k: "eventName" | "eventDesc" | "eventLocation" | "eventDate") => ({
    className: field,
    value: form[k],
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm({ ...form, [k]: e.target.value }),
  })

  const run = async (action: () => Promise<void>) => {
    try {
      setError("")
      await action()
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong")
    }
  }

  const toggleRsvps = () =>
    run(async () => {
      setShowRsvps(!showRsvps)
      if (!showRsvps && rsvps === null) setRsvps(await fetchRsvpsForEvent(ev.eventId))
    })

  const save = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    run(async () => {
      await updateEvent(ev.eventId, { ...form, eventDate: new Date(form.eventDate).toISOString() })
      setEditing(false)
      onChanged()
    })
  }

  const remove = () => {
    setConfirmingDelete(false)
    run(async () => {
      await deleteEvent(ev.eventId)
      onChanged()
    })
  }

  return (
    <li className="rounded-xl bg-[#fc7f6a] p-6 text-white shadow-md">
      {editing ? (
        <form onSubmit={save} className="flex flex-col gap-3">
          <input {...bind("eventName")} required />
          <textarea {...bind("eventDesc")} rows={3} />
          <input {...bind("eventLocation")} required />
          <input {...bind("eventDate")} type="datetime-local" required />

          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={form.isPublic}
              onChange={(e) => setForm({ ...form, isPublic: e.target.checked })}
              className="h-4 w-4 accent-[#6154A0]"
            />
            Publicly visible
          </label>

          <div className="flex gap-3">
            <button type="submit" className={`${btn} bg-[#EB9486]`}>Save</button>
            <button type="button" onClick={() => setEditing(false)} className="rounded bg-white/20 px-4 py-2">
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <>
          <div className="flex flex-wrap items-start justify-between gap-3 ">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-2xl font-semibold">{ev.eventName}</h2>
                <UrgencyBadge date={ev.eventDate} />
              </div>
              <p className="text-sm">{new Date(ev.eventDate).toLocaleString()} · {ev.eventLocation}</p>
              <p className="text-sm flex items-center">
                Code: <span className="font-mono text-lg tracking-widest ml-1">{ev.eventCode}</span>
                <CopyCodeButton code={ev.eventCode} />
              </p>
              {ev.eventDesc && <p className="mt-2 whitespace-pre-wrap">{ev.eventDesc}</p>}
            </div>
            <div className="flex gap-2">
              <button onClick={() => setEditing(true)} className={`${btn} bg-[#9BD4CB]`}>Edit</button>
              <button onClick={() => setConfirmingDelete(true)} className={`${btn} bg-[#f9e58e]`}>Delete</button>
            </div>
          </div>

          <button onClick={toggleRsvps} className="mt-4 text-sm font-semibold underline">
            {showRsvps ? "Hide" : "View"} RSVPs{rsvps && ` (${rsvps.length})`}
          </button>

          {showRsvps && (
            <ul className="mt-3 space-y-1 rounded bg-white/10 p-3 text-sm">
              {rsvps === null ? <li>Loading…</li>
                : rsvps.length === 0 ? <li>No RSVPs yet.</li>
                  : rsvps.map((r) => (
                    <li key={r.rsvpId}>
                      <span className="font-semibold">{r.attendeeName}</span> · {r.contactInfo}
                      {r.dietaryRestrictions && ` · ${r.dietaryRestrictions}`}
                    </li>
                  ))}
            </ul>
          )}
        </>
      )}
      {error && <p className="mt-3 text-sm">{error}</p>}
      <ConfirmDialog
        open={confirmingDelete}
        title="Delete Event"
        message={`Delete "${ev.eventName}" and all of its RSVPs?`}
        confirmLabel="Delete"
        onConfirm={remove}
        onCancel={() => setConfirmingDelete(false)}
      />
    </li>
  )
}

function ManageEvents() {
  const { user } = useCurrentUser()
  const { events, loading, fetchEvents } = useEvents(user?.id)
  const [search, setSearch] = useState("")
  const [dateFilter, setDateFilter] = useState("")
  const [locationFilter, setLocationFilter] = useState("All")
  const PAGE_SIZE = 6
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  // go back to the first 6 whenever the filters change
  useEffect(() => {
    setVisibleCount(PAGE_SIZE)
  }, [search, dateFilter, locationFilter])

  const processedEvents = useMemo(() => {
    let result = [...(events || [])]

    if (dateFilter !== "") {
      result = result.filter(ev =>
        new Date(ev.eventDate).toLocaleDateString("en-CA") === dateFilter
      )
    }

    if (locationFilter !== "All") {
      result = result.filter(ev =>
        ev.eventLocation === locationFilter
      )
    }

    if (search.trim() !== "") {
      const lowerSearch = search.trim().toLowerCase()

      result = result.filter(ev =>
        (ev.eventName || "").toLowerCase().includes(lowerSearch)
      )
    }

    return result
  }, [events, dateFilter, locationFilter, search])
  const shownEvents = processedEvents.slice(0, visibleCount)
  const remaining = processedEvents.length - shownEvents.length

  const locations = [...new Set(events.map(ev => ev.eventLocation))]

  if (!user) return <Navigate to="/login" replace />

  return (
    <div className="min-h-screen flex flex-col bg-[#fbf5dc] text-slate-900">
      <Navbar />
      <main className="flex-1 flex flex-col items-center px-6 py-10">
        <h1 className="text-5xl font-bold mb-10 text-[#f57b67]">Manage Events</h1>

        <div className="flex flex-col md:flex-row gap-3 mb-6">

          <BrandedSearchBar
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by event name"
            className="bg-white"
          />

          <input
            type="date"
            aria-label="Filter by date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="px-4 rounded-xl bg-[#9BD4CB]"
          />

        <div className="relative">
          <select
            aria-label="Filter by location"
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            className="appearance-none px-4 py-2 rounded-xl bg-[#9BD4CB]"
          >
            <option value="All">All locations</option>

            {locations.map(location => (
              <option key={location} value={location}>
                {location}
              </option>
            ))}
          </select>

          <span className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
            <FiChevronDown />
          </span>
        </div>
        </div>

        <div className="w-full max-w-4xl">
          {loading && events.length === 0 ? (
            <p>Loading…</p>

          ) : events.length === 0 ? (
            <p className="text-lg">
              No events yet.{" "}
              <Link to="/event" className="font-semibold underline">
                Create your first one!
              </Link>
            </p>

          ) : processedEvents.length === 0 ? (
            <p className="text-lg">
              No events match your search.
            </p>

          ) : (
            <>
              <ul className="flex flex-col gap-6">
                {shownEvents.map((ev) => (
                  <EventRow key={ev.eventId} ev={ev} onChanged={fetchEvents} />
                ))}
              </ul>

              {remaining > 0 && (
                <button
                  onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                  className="mx-auto mt-6 block rounded-xl bg-[#F3DE8A] px-6 py-3 font-semibold text-slate-900 transition hover:brightness-95">
                  Load more ({remaining} remaining)
                </button>
              )}
            </>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default ManageEvents