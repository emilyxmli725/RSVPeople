{/*
  Authors: Aurelia and Evelyn
  Aurelia: Implemented dynamic rsvp display
  Evelyn (261222673): Implemented search bar, date filter and location filter.
*/}

import { useMemo, useState, type SubmitEvent } from "react"
import { Navigate, Link } from "react-router-dom"
import Navbar from "./AttendeeNavbar"
import Footer from "./Footer"
import { useCurrentUser } from "../hooks/AuthContext"
import { useMyRsvps, updateRsvp, deleteRsvp, type MyRsvp } from "../hooks/useRsvps"
import ConfirmDialog from "../components/ConfirmDialog"
import UrgencyBadge from "../components/UrgencyBadge"
import { BrandedSearchBar } from "../components/BrandedSearchBar"
import { FiChevronDown } from "react-icons/fi"

const field = "w-full p-2 rounded bg-[#9BD4CB] text-slate-900 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-white"
const btn = "rounded px-4 py-2 font-semibold text-slate-900 hover:brightness-95"

function RsvpRow({ r, onChanged }: { r: MyRsvp; onChanged: () => void }) {
  const [editing, setEditing] = useState(false)
  const [confirmingCancel, setConfirmingCancel] = useState(false)
  const [error, setError] = useState("")
  const [form, setForm] = useState({
    attendeeName: r.attendeeName,
    contactInfo: r.contactInfo,
    dietaryRestrictions: r.dietaryRestrictions ?? "",
  })

  const run = async (action: () => Promise<void>) => {
    try {
      setError("")
      await action()
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong")
    }
  }

  const save = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    run(async () => {
      await updateRsvp(r.rsvpId, form)
      setEditing(false)
      onChanged()
    })
  }

  const cancel = () => {
    setConfirmingCancel(false)
    run(async () => {
      await deleteRsvp(r.rsvpId)
      onChanged()
    })
  }

  return (
    <li className="rounded-xl bg-[#6154A0] p-6 text-white shadow-md">
      <div className="flex flex-wrap items-center gap-2">
        <h2 className="text-2xl font-semibold">{r.eventName}</h2> 
        <UrgencyBadge date={r.eventDate} /> 
      </div>
      <p className="mb-3 text-sm">{new Date(r.eventDate).toLocaleString()} · {r.eventLocation}</p>

      {editing ? (
        <form onSubmit={save} className="flex flex-col gap-3">
          <input className={field} placeholder="Name" required value={form.attendeeName}
            onChange={(e) => setForm({ ...form, attendeeName: e.target.value })} />
          <input className={field} placeholder="Contact" required value={form.contactInfo}
            onChange={(e) => setForm({ ...form, contactInfo: e.target.value })} />
          <input className={field} placeholder="Dietary restrictions" value={form.dietaryRestrictions}
            onChange={(e) => setForm({ ...form, dietaryRestrictions: e.target.value })} />
          <div className="flex gap-3">
            <button type="submit" className={`${btn} bg-[#EB9486]`}>Save</button>
            <button type="button" onClick={() => setEditing(false)} className="rounded bg-white/20 px-4 py-2">
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="text-sm">
            <p><span className="font-semibold">Name:</span> {r.attendeeName}</p>
            <p><span className="font-semibold">Contact:</span> {r.contactInfo}</p>
            <p><span className="font-semibold">Dietary:</span> {r.dietaryRestrictions || "—"}</p>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setEditing(true)} className={`${btn} bg-[#9BD4CB]`}>Edit</button>
            <button onClick={() => setConfirmingCancel(true)} className={`${btn} bg-[#EB9486]`}>Cancel RSVP</button>
          </div>
        </div>
      )}
      {error && <p className="mt-3 text-sm">{error}</p>}
      <ConfirmDialog
        open={confirmingCancel}
        title="Cancel RSVP"
        message={`Cancel your RSVP to "${r.eventName}"?`}
        confirmLabel="Cancel RSVP"
        cancelLabel="Keep RSVP"
        onConfirm={cancel}
        onCancel={() => setConfirmingCancel(false)}
      />
    </li>
  )
}

function ManageRsvps() {
  const { user } = useCurrentUser()
  const { rsvps, loading, fetchRsvps } = useMyRsvps(user?.id)
  const [search, setSearch] = useState("")
  const [dateFilter, setDateFilter] = useState("")
  const [locationFilter, setLocationFilter] = useState("All")

  const processedRsvps = useMemo(() => {
    let result = [...(rsvps || [])]

    if (dateFilter !== "") {
      result = result.filter(r =>
        new Date(r.eventDate).toLocaleDateString("en-CA") === dateFilter
      )
    }

    if (locationFilter !== "All") {
      result = result.filter(r =>
        r.eventLocation === locationFilter
      )
    }

    if (search.trim() !== "") {
      const lowerSearch = search.trim().toLowerCase()

      result = result.filter(r =>
        (r.eventName || "").toLowerCase().includes(lowerSearch)
      )
    }

    return result
  }, [rsvps, dateFilter, locationFilter, search])

  const locations = [...new Set(rsvps.map(r => r.eventLocation))]

  const PAGE_SIZE = 6
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  const shownRsvps = rsvps.slice(0, visibleCount)
  const remaining = rsvps.length - shownRsvps.length

  if (!user) return <Navigate to="/login" replace />

  return (
    <div className="min-h-screen flex flex-col bg-[#fbf5dc] text-slate-900">
      <Navbar />
      <main className="flex-1 flex flex-col items-center px-6 py-10">
        <h1 className="text-5xl font-bold mb-10 text-[#6154A0]">My RSVPs</h1>
        <div className="flex flex-col md:flex-row gap-3 mb-6">

          <BrandedSearchBar
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by event name"
            className="bg-white w-full md:w-96"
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
              className="appearance-none pl-4 pr-10 py-2 rounded-xl bg-[#9BD4CB]"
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
          {loading && rsvps.length === 0 ? <p>Loading…</p>
            : rsvps.length === 0 ? (
              <p className="text-lg">
                No RSVPs yet. <Link to="/attendee" className="font-semibold underline">RSVP with a code!</Link>
              </p>
            ) : (
              <>
                <ul className="flex flex-col gap-6">
                  {shownRsvps.map((r) => <RsvpRow key={r.rsvpId} r={r} onChanged={fetchRsvps} />)}
                </ul>

                {remaining > 0 && (
                  <button
                    onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                    className="mx-auto mt-6 block rounded-xl bg-[#EB9486] px-6 py-3 font-semibold text-slate-900 transition hover:brightness-95">
                    Load more ({remaining} remaining)
                  </button>
                )}
              </>
            )}
          {loading && rsvps.length === 0 ? (
            <p>Loading…</p>

          ) : rsvps.length === 0 ? (
            <p className="text-lg">
              No RSVPs yet.{" "}
              <Link to="/attendee" className="font-semibold underline">
                RSVP with a code!
              </Link>
            </p>

          ) : processedRsvps.length === 0 ? (
            <p className="text-lg">
              No RSVPs match your search.
            </p>

          ) : (
            <ul className="flex flex-col gap-6">
              {processedRsvps.map((r) => (
                <RsvpRow
                  key={r.rsvpId}
                  r={r}
                  onChanged={fetchRsvps}
                />
              ))}
            </ul>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default ManageRsvps