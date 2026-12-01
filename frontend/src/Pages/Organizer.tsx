import Navbar from "./Navbar"
import Footer from "./Footer"
import TodoPopup from "./ToDoPopup"
import { Link } from "react-router-dom"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

function Organizer() {
  return (
    <div className="min-h-screen flex flex-col bg-[#fbf5dc] text-slate-900">
      <Navbar />

      <main className="flex-1 flex flex-col items-center justify-center px-6 py-10">
        <h1 className="text-4xl font-bold mb-8 text-[#6154A0]">My Events</h1>

        <div className="flex flex-col md:flex-row gap-6">
          <Card className="min-w-64 border-0 bg-[#6154A0] text-white shadow-md">
            <CardHeader>
              <CardTitle className="text-xl font-semibold">Manage Events</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc list-inside space-y-1">
                <li>Event 1</li>
                <li>Event 2</li>
                <li>Event 3</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="min-w-64 border-0 bg-[#7D7ABC] text-white shadow-md">
            <CardHeader>
              <CardTitle className="text-xl font-semibold">Create Event!</CardTitle>
            </CardHeader>
            <CardFooter>
              <Link
                to="/event"
                className="rounded bg-[#EB9486] p-2 font-semibold text-slate-900 transition hover:brightness-95"
              >
                Let's go!
              </Link>
            </CardFooter>
          </Card>
        </div>
      </main>

      <TodoPopup />
      <Footer />
    </div>
  )
}

export default Organizer