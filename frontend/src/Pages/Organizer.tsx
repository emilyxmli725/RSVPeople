{/*
  Authors: Aurelia and Evelyn
  Aurelia: General UI, create events box, view events box
  Evelyn (261222673): Helped with general UI design, color scheme and to-do list
*/}

import Navbar from "./OrganizerNavbar"
import Footer from "./Footer"
import { Link } from "react-router-dom"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import { Navigate } from "react-router-dom"
import { useCurrentUser } from "../hooks/AuthContext"
import { useEvents } from "../hooks/useEvents"
import CopyCodeButton from "../components/CopyCodeButton"
import UrgencyBadge from "../components/UrgencyBadge"
import ToDoCard from "./ToDoCard"

function Organizer() {
  const { user } = useCurrentUser()
  const { events, loading } = useEvents(user?.id)
  if (!user) return <Navigate to="/login" replace />
  return (
    <div className="min-h-screen flex flex-col bg-[#fbf5dc] text-slate-900">
      <Navbar />

      <main className="flex-1 flex flex-col items-center justify-center px-6 py-10">
        <h1 className="text-5xl font-bold mb-10 text-[#f57b67]">Organizer Home</h1>

        <div className="grid w-full max-w-7xl gap-8 md:grid-cols-2 lg:grid-cols-3 items-stretch">
          <Card className="min-h-80 border-0 bg-[#ed7865] text-white shadow-md rounded-xl p-4">
            <CardHeader>
              <CardTitle className="text-2xl font-semibold">Create Event!</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 text-lg">
              Set up a new event and share its code with attendees.
            </CardContent>
            <CardFooter>
              <Link
                to="/event"
                className="w-full rounded bg-[#F3DE8A] py-3 text-center text-lg font-semibold text-slate-900 transition hover:brightness-95">
                Let's go!
              </Link>
            </CardFooter>
          </Card>
          <Card className="min-h-80 border-0 bg-[#f3998a] text-white shadow-md rounded-xl p-4">
            <CardHeader>
              <CardTitle className="text-2xl font-semibold">Manage Events</CardTitle>
            </CardHeader>
            <CardContent className="flex-1">
              {loading ? (
                <p>Loading…</p>
              ) : events.length === 0 ? (
                <p>No events yet. Create your first one!</p>
              ) : (
                <ul className="max-h-64 space-y-3 overflow-y-auto">
                  {events.map((ev) => (
                    <li key={ev.eventId} className="rounded bg-[#f77c69] p-3">
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-semibold">{ev.eventName}</span>
                        <UrgencyBadge date={ev.eventDate} />
                      </div>
                      <div className="text-sm">
                        {new Date(ev.eventDate).toLocaleString()} · {ev.eventLocation}
                      </div>
                      <div className="text-sm flex items-center">
                        Code: <span className="font-mono ml-1">{ev.eventCode}</span>
                        <CopyCodeButton code={ev.eventCode} />
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
            <CardFooter>
              <Link
                to="/manage"
                className="w-full rounded bg-[#F3DE8A] py-3 text-center text-lg font-semibold text-slate-900 transition hover:brightness-95">
                View & Edit Events
              </Link>
            </CardFooter>
          </Card>

          <ToDoCard />

        </div>

      </main>
      <Footer />
    </div>
  )
}

export default Organizer