{/*
  Authors: 
  Evelyn (261222673): Copied mostly from Aurelia's RSVP.tsx content but changed UI and added go back button
*/}

import { useEffect, useState, type SubmitEvent } from "react"
import { useSearchParams, useNavigate, Link } from "react-router-dom"
import AttendeeNavbar from "./OrganizerNavbar"
import Footer from "./Footer"
import { useCurrentUser } from "../hooks/AuthContext"
import { fetchEventByCode, createRsvp } from "../hooks/useRsvps"
import type { EventItem } from "../hooks/useEvents"
import confetti from "canvas-confetti"

function ViewEvent() {
  const [params] = useSearchParams()
  const code = params.get("code") ?? ""
  const navigate = useNavigate()
  const { user } = useCurrentUser()

  const [event, setEvent] = useState<EventItem | null>(null)
  const [loadError, setLoadError] = useState("")
  const [name, setName] = useState(user ? `${user.firstName} ${user.lastName}` : "")
  const [contact, setContact] = useState(user?.email ?? "")
  const [dietary, setDietary] = useState("")
  const [status, setStatus] = useState("")

  useEffect(() => {
    fetchEventByCode(code)
      .then(setEvent)
      .catch((err) => setLoadError(err instanceof Error ? err.message : "Event not found"))
  }, [code])

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!event) return
    try {
      await createRsvp({
        eventId: event.eventId,
        attendeeId: user?.id,
        attendeeName: name,
        contactInfo: contact,
        dietaryRestrictions: dietary,
      })
      confetti({ particleCount: 120, spread: 80, origin: { y: 0.7 } })
      navigate("/confirmationrsvp")
    } catch (err) {
      setStatus(err instanceof Error ? err.message : "Could not RSVP")
    }
  }

  const inputStyle =
    "p-2 rounded bg-[#9BD4CB] text-slate-900 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-white"

  return (
    <div className="min-h-screen flex flex-col bg-[#fbf5dc] text-slate-900">
      <AttendeeNavbar />

      <main className="flex-1 flex flex-col items-center justify-center px-6 py-10">
        <h1 className="text-4xl font-bold mb-8 text-[#6154A0]">
          {event ? `Details for ${event.eventName}` : "RSVP"}
        </h1>

        {loadError ? (
          <p className="text-lg">{loadError} (code: {code})</p>
        ) : !event ? (
          <p>Loading…</p>
        ) : (
          <div className="flex flex-col md:flex-row md:items-stretch gap-6 w-full max-w-6xl">
            <div className="flex-1 p-6 bg-[#6154A0] text-white rounded-lg shadow-md">
              <h2 className="text-xl font-semibold mb-3">About the Event:</h2>
              <p className="mb-2"><span className="font-semibold">When:</span> {new Date(event.eventDate).toLocaleString()}</p>
              <p className="mb-2"><span className="font-semibold">Where:</span> {event.eventLocation}</p>
              {event.eventDesc && <p className="whitespace-pre-wrap">{event.eventDesc}</p>}
            </div>

            <div className="p-6 bg-[#7D7ABC] text-white rounded-lg shadow-md md:w-80 md:shrink-0">
              <h2 className="text-xl font-semibold mb-3">Register</h2>
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <input type="text" placeholder="Name" required value={name}
                  onChange={(e) => setName(e.target.value)} className={inputStyle} />
                <input type="text" placeholder="Contact (as preferred)" required value={contact}
                  onChange={(e) => setContact(e.target.value)} className={inputStyle} />
                <input type="text" placeholder="Dietary Restrictions" value={dietary}
                  onChange={(e) => setDietary(e.target.value)} className={inputStyle} />
                <button type="submit"
                  className="bg-[#EB9486] text-slate-900 font-semibold hover:brightness-95 p-2 rounded transition">
                  RSVP
                </button>
                {status && <p className="text-sm">{status}</p>}
              </form>
            </div>
          </div>
        )}
        <br></br>
        <Link to="/attendee"
              className="bg-[#EB9486] text-slate-900 font-semibold hover:brightness-95 p-2 rounded transition">
              Go Back
        </Link>
        
      </main>
      <Footer />
    </div>
  )
}

export default ViewEvent