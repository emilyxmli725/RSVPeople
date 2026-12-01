import { useState, type SubmitEvent } from "react"
import { useNavigate } from "react-router-dom"
import Navbar from "./Navbar"
import Footer from "./Footer"
import { Navigate } from "react-router-dom"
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

      <Navbar />

      <main className="flex-1 flex flex-col items-center justify-center px-6 py-10">
        <h1 className="text-4xl font-bold mb-8 text-[#6154A0]">My Events</h1>

        <div className="flex flex-col md:flex-row gap-6">

          <div className="p-6 bg-[#6154A0] text-white rounded-lg shadow-md min-w-64">
            <h2 className="text-xl font-semibold mb-3">Registered Events</h2>
            {loading ? (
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

          <div className="p-6 bg-[#7D7ABC] text-white rounded-lg shadow-md min-w-64">
            <h2 className="text-xl font-semibold mb-3">RSVP Now!</h2>

            <form onSubmit={handleRsvp} className="flex flex-col gap-4">
              <input
                type="text"
                placeholder="Event Code"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                required
                className="p-2 rounded bg-[#9BD4CB] text-slate-900 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button
                type="submit"
                className="bg-[#EB9486] text-slate-900 font-semibold hover:brightness-95 p-2 rounded transition"
              >
                RSVP
              </button>
            </form>
          </div>

        </div>
      </main>
      <Footer />


    </div>
  )
}

export default Attendee