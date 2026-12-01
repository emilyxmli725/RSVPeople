import confetti from "canvas-confetti"
import {type SubmitEvent } from "react"
import Navbar from "./Navbar"
import Footer from "./Footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

function Event() {

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.7 },
    })
  }
const fieldStyle =
  "rounded-sm border-0 bg-[#9BD4CB] text-slate-900 placeholder:text-slate-600 focus-visible:ring-2 focus-visible:ring-white"
return (
  <div className="min-h-screen flex flex-col bg-[#fbf5dc] text-slate-900">
    <Navbar />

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
              <Input id="name" placeholder="Name" required className={fieldStyle} />
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Tell people what the event is about"
                rows={4}
                required
                className={fieldStyle}
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="location">Location</Label>
              <Input id="location" placeholder="Location" required className={fieldStyle} />
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="date">Date and time</Label>
              <Input id="date" type="datetime-local" required className={fieldStyle} />
            </div>

            <Button
              type="submit"
              className="w-full bg-[#EB9486] font-semibold text-slate-900 hover:bg-[#EB9486]/90"
            >
              Create Event
            </Button>
          </form>
        </CardContent>
      </Card>
    </main>
    <Footer />
  </div>
)
}

export default Event