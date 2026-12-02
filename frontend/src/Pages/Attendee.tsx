import { useState, type SubmitEvent } from "react"
import { useNavigate, Link, Navigate } from "react-router-dom"
import AttendeeNavbar from "./AttendeeNavbar"
import Footer from "./Footer"
import { useCurrentUser } from "../hooks/AuthContext"
import { useMyRsvpEvents } from "../hooks/useRsvps"

function Attendee() {
  const navigate = useNavigate()
  const [code, setCode] = useState("")
  const { user } = useCurrentUser()
  const { events, loading } = useMyRsvpEvents(user?.id)

  if (!user) return <Navigate to="/login" replace />

  function handleRsvp(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    navigate(`/rsvp?code=${encodeURIComponent(code)}`)
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#fbf5dc] text-slate-900">
      <AttendeeNavbar />

      <main className="flex-1 flex flex-col items-center justify-center px-6 py-10">
        <h1 className="text-5xl font-bold mb-10 text-[#6154A0]">Attendee Home</h1>

        <div className="grid w-full max-w-5xl gap-8 md:grid-cols-[4fr_6fr]">

          <div className="flex min-h-80 flex-col rounded-xl bg-[#6154A0] p-10 text-white shadow-md">
            <h2 className="mb-4 text-2xl font-semibold">Registered Events</h2>
            <div className="flex-1">
              {loading && events.length === 0 ? (
                <p>Loading…</p>
              ) : events.length === 0 ? (
                <p>No events yet. RSVP with a code!</p>
              ) : (
                <ul className="max-h-64 space-y-3 overflow-y-auto">
                  {events.map((ev) => (
                    <li key={ev.eventId} className="rounded bg-white/10 p-3">
                      <div className="font-semibold">{ev.eventName}</div>
                      <div className="text-sm">
                        {new Date(ev.eventDate).toLocaleString()} · {ev.eventLocation}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <Link
              to="/managersvps"
              className="mt-4 w-full rounded bg-[#EB9486] py-3 text-center text-lg font-semibold text-slate-900 transition hover:brightness-95">
              View & Edit RSVPs
            </Link>
          </div>

          <div className="flex min-h-80 flex-col rounded-xl bg-[#7D7ABC] p-10 text-white shadow-md">
            <h2 className="mb-4 text-2xl font-semibold">Events in your community</h2>






            <h2 className="mb-4 text-2xl font-semibold">RSVP Now!</h2>
            <form onSubmit={handleRsvp} className="flex flex-1 flex-col gap-4">
              <div className="flex gap-3">
                <input
                  type="text"
                  placeholder="Event Code"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  required
                  className="min-w-0 flex-1 rounded bg-[#9BD4CB] p-3 text-lg text-slate-900 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-white"
                />
                <button
                  type="submit"
                  className="rounded bg-[#EB9486] px-6 py-3 text-lg font-semibold text-slate-900 transition hover:brightness-95">
                  RSVP
                </button>
              </div>
            </form>
          </div>

        </div>
      </main>
      <Footer />
    </div>
  )
}
export default Attendee