{/*
  Authors: Aurelia and Evelyn
  Aurelia: Color scheme, general UI, rsvp to event feature, view current rsvps box
  Evelyn: implemented display for public events and general UI
*/}

import { useState, type SubmitEvent } from "react"
import { useNavigate, Link, Navigate } from "react-router-dom"
import AttendeeNavbar from "./AttendeeNavbar"
import Footer from "./Footer"
import { useCurrentUser } from "../hooks/AuthContext"
import { useMyRsvpEvents } from "../hooks/useRsvps"
import { usePublicEvents } from "../hooks/useEvents"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import UrgencyBadge from "../components/UrgencyBadge"

function Attendee() {
  const navigate = useNavigate()
  const [code, setCode] = useState("")
  const { user } = useCurrentUser()
  const { events, loading } = useMyRsvpEvents(user?.id)
  const { events: publicEvents, loading: loadingPublic } = usePublicEvents()

  if (!user) return <Navigate to="/login" replace />

  function handleRsvp(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    navigate(`/rsvp?code=${encodeURIComponent(code)}`)
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#fbf5dc] text-slate-900">
      <AttendeeNavbar />

      <main className="flex-1 flex flex-col items-center justify-center px-6 py-6">
        <h1 className="text-4xl font-bold mb-6 text-[#6154A0]">Attendee Home</h1>

        <div className="grid w-full max-w-5xl gap-6 md:grid-cols-[3fr_7fr]">
          <div className="flex flex-col gap-6">

            {/* top left card */}
            <div className="flex flex-col rounded-xl bg-[#6154A0] p-6 text-white shadow-md">
              <h2 className="mb-3 text-xl font-semibold">Registered Events</h2>
              <div className="flex-1">
                {loading && events.length === 0 ? (
                  <p>Loading…</p>
                ) : events.length === 0 ? (
                  <p>No events yet. RSVP with a code!</p>
                ) : (
                  <ul className="max-h-40 space-y-2 overflow-y-auto">
                    {events.map((ev) => (
                      <li key={ev.eventId} className="rounded bg-white/10 p-2">
                        <div className="flex items-start justify-between gap-2">
                          <span className="font-semibold">{ev.eventName}</span>
                          <UrgencyBadge date={ev.eventDate} />
                        </div>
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
                className="mt-3 w-full rounded bg-[#EB9486] py-2 text-center text-lg font-semibold text-slate-900 transition hover:brightness-95">
                View & Edit RSVPs
              </Link>
            </div>

            {/* bottom left card */}
            <div className="flex flex-1 flex-col rounded-xl bg-[#6154A0] p-6 text-white shadow-md">
              <h2 className="mb-3 text-xl font-semibold">RSVP Now!</h2>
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

          {/* right card*/}
          <div className="flex min-h-80 flex-col rounded-xl bg-[#7D7ABC] p-6 text-white shadow-md">
            <h2 className="mb-3 text-xl font-semibold">Events in your community</h2>

            <div className="relative min-h-80 flex-1">
              <div className="absolute inset-0 overflow-y-auto">
                {loadingPublic ? (
                  <p>Loading…</p>
                ) : publicEvents.length === 0 ? (
                  <p>No public events right now.</p>
                ) : (
                  <div className="grid content-start gap-4 sm:grid-cols-2">
                    {publicEvents.map((ev) => (
                      <Card
                        key={ev.eventId}
                        className="h-45 gap-2 border-0 bg-[#F3DE8A] py-4 text-slate-900 shadow-md"
                      >
                        <CardHeader>
                          <CardTitle className="line-clamp-2 text-lg font-semibold leading-tight">
                            {ev.eventName}
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="flex-1 text-sm">
                          <p>
                            {new Date(ev.eventDate).toLocaleString([], {
                              dateStyle: "medium",
                              timeStyle: "short",
                            })}
                          </p>
                          <p className="truncate">{ev.eventLocation}</p>
                        </CardContent>
                        <CardFooter>
                          <Link
                            to={`/viewevent?code=${encodeURIComponent(ev.eventCode)}`}
                            className="w-full rounded bg-[#EB9486] py-2 text-center font-semibold text-slate-900 transition hover:brightness-95">
                            View Event
                          </Link>
                        </CardFooter>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

      </main>
      <Footer />
    </div>
  )
}
export default Attendee