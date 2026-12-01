import { Link } from "react-router-dom"
import { useCurrentUser } from "../hooks/AuthContext"

function Navbar() {
  const { user } = useCurrentUser()

  const homePath = !user ? "/" : user.role === "organizer" ? "/organizer" : "/attendee"
  const managePath = !user ? "/" : user.role === "organizer" ? "/manage" : "/managersvps"


  return (
    <nav className="bg-[#6154A0] text-white shadow-md">
      <div className="max-w-screen-2xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to={"/"} className="font-heading text-xl font-bold tracking-tight">
          RSVPlease
        </Link>

        <ul className="flex items-center gap-6 text-sm font-medium">
          {user && (
            <li>
              <Link
                to={homePath}
                className="font-heading px-4 py-2 rounded-lg hover:bg-white/10 transition">
                My Home
              </Link>
            </li>
          )}

          {user && (
            <li>
              <Link
                to={managePath}
                className="font-heading px-4 py-2 rounded-lg hover:bg-white/10 transition">
                My Events
              </Link>
            </li>
          )}

          <li>
            <button
              type="button"
              className="font-heading bg-[#EB9486] text-slate-900 px-4 py-2 m-1 rounded-lg hover:brightness-95 transition">
              Log out
            </button>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar