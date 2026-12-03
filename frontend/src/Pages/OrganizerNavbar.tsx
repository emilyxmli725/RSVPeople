{/*
  Authors: Aurelia and Evelyn
  Aurelia: Wrote navbar code w/ all links
  Evelyn (261222673): Split navbar into organizer and attendee files, helped with general UI design
*/}

import { Link, useNavigate } from "react-router-dom"
import { useCurrentUser } from "../hooks/AuthContext"
import logo from "../Images/logo_trimmed.png"

function OrganizerNavbar() {
  const { user, setUser } = useCurrentUser()
  const navigate = useNavigate()

  const homePath = !user ? "/" : user.role === "organizer" ? "/organizer" : "/attendee"
  const managePath = !user ? "/" : user.role === "organizer" ? "/manage" : "/managersvps"

  const handleLogout = () => {
    setUser(null)
    navigate("/login")
  }

  return (
    <nav className="bg-[#6154A0] text-white shadow-md">
      <div className="max-w-screen-2xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to={'/'} className="flex items-center">
          <img src={logo} alt="RSVPlease" className="h-11 w-auto" />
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
                Manage Events
              </Link>
            </li>
          )}

          <li>
            {user ? (
              <button
                type="button"
                onClick={handleLogout}
                className="font-heading bg-[#F3DE8A] text-slate-900 px-4 py-2 m-1 rounded-lg hover:brightness-95 transition cursor-pointer">
                Log out
              </button>
            ) : (
              <Link
                to="/login"
                className="font-heading bg-[#F3DE8A] text-slate-900 px-4 py-2 m-1 rounded-lg hover:brightness-95 transition inline-block">
                Log in
              </Link>
            )}
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default OrganizerNavbar
