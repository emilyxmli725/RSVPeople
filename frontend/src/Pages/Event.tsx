import confetti from "canvas-confetti"
import OrganizerNavbar from "./OrganizerNavbar"
import Footer from "./Footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

import { useState, type SubmitEvent } from "react"
import { useNavigate, Navigate } from "react-router-dom"
import { useCurrentUser } from "../hooks/AuthContext"
import { createEvent } from "../hooks/useEvents"
import InstructionsPopup from "./InstructionsPopup"


function Event() {
  const navigate = useNavigate()
  const { user } = useCurrentUser()
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [location, setLocation] = useState("")
  const [eventDate, setEventDate] = useState("")
  const [eventTime, setEventTime] = useState("18:00")
  const [status, setStatus] = useState("")

  if (!user) return <Navigate to="/login" replace /> 

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    try {
      const created = await createEvent({
        organizerId: user.id,
        eventName: name,
        eventDesc: description,
        eventLocation: location,
        eventDate: new Date(`${eventDate}T${eventTime || "00:00"}`).toISOString(),
      })
      confetti({ particleCount: 120, spread: 80, origin: { y: 0.7 } })
      navigate("/confirmationeventcreated", { state: { code: created.eventCode, name: created.eventName } })
    } catch (err) {
      setStatus(err instanceof Error ? err.message : "Could not create event")
    }
  }

  const fieldStyle =
    "rounded-sm border-0 bg-[#9BD4CB] text-slate-900 placeholder:text-slate-600 focus-visible:ring-2 focus-visible:ring-white"
  return (
    <div className="min-h-screen flex flex-col bg-[#fbf5dc] text-slate-900">
      <OrganizerNavbar />

      <main className="flex-1 flex flex-col items-center justify-center px-6 py-10">
        <h1 className="text-4xl font-bold mb-8 text-[#6154A0]">Create Event</h1>

        <Card className="w-full max-w-xl border-0 bg-[#7D7ABC] text-white shadow-md">
          <CardHeader>
            <CardTitle className="text-3xl font-semibold">Event Details</CardTitle>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <Label htmlFor="name">Event name</Label>
                <Input id="name" placeholder="Name your event" required className={fieldStyle} value={name} onChange={(e) => setName(e.target.value)}/>
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Tell people what the event is about"
                  rows={4}
                  className={fieldStyle}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="location">Location</Label>
                <Input id="location" placeholder="Where is your event happening?" required className={fieldStyle} value={location} onChange={(e) => setLocation(e.target.value)}/>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2 min-w-0">
                  <Label htmlFor="event-date">Date</Label>
                  <Input
                    id="event-date"
                    type="date"
                    required
                    className={`${fieldStyle} w-full min-w-0 max-w-full appearance-none text-base`}
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                  />
                </div>
                <div className="flex flex-col gap-2 min-w-0">
                  <Label htmlFor="event-time">Time</Label>
                  <Input
                    id="event-time"
                    type="time"
                    required
                    className={`${fieldStyle} w-full min-w-0 max-w-full appearance-none text-base`}
                    value={eventTime}
                    onChange={(e) => setEventTime(e.target.value)}
                  />
                </div>
              </div>

              <Button
                type="submit"
                className="w-full bg-[#EB9486] font-semibold text-slate-900 hover:bg-[#EB9486]/90"
              >
                Create Event
              </Button>

              {status && <p className="text-sm">{status}</p>}

            </form>
          </CardContent>
        </Card>
      </main>
      <InstructionsPopup />
      <Footer />
    </div>
  )
}

export default Event