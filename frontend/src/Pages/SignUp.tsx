{/*
  Author: Evelyn (261222673)
*/}

import { type SubmitEvent, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../hooks/useUsers"
import { useCurrentUser } from "../hooks/AuthContext"
import OrganizerNavbar from "./OrganizerNavbar"
import Footer from "./Footer"


function SignUp() {
  const navigate = useNavigate()
  const { signup } = useAuth()
  const { setUser } = useCurrentUser()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [role, setRole] = useState("")
  const [status, setStatus] = useState("")

  const handleSignup = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault() // stops the page from reloading
    try {
      //send user info to backend
      const user = await signup({ email, password, firstName, lastName, role })
      setUser(user)
      setFirstName("")
      setLastName("")
      setEmail("")
      setPassword("")
      setRole("")
      setStatus("")
      //navigate to organizer or attendee page based on role
      navigate(user.role === "organizer" ? "/organizer" : "/attendee")
    } catch (err) {
      setStatus(err instanceof Error ? err.message : "Error")
    }
  }

  const inputStyle =
    "w-full p-2 rounded bg-[#9BD4CB] text-slate-900 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-white"

  return (
    <div className="min-h-screen flex flex-col bg-[#fbf5dc] text-slate-900">
      <OrganizerNavbar />

      <main className="flex-1 flex flex-col items-center justify-center px-6 py-10">
        <h1 className="text-4xl font-bold mb-8 text-[#6154A0]">Sign Up</h1>

        <div className="w-full max-w-xl px-10 py-12 bg-[#7D7ABC] text-white rounded-lg shadow-md">
          <form onSubmit={handleSignup} autoComplete="off" className="flex flex-col gap-5 w-full">
            <div className="flex flex-col sm:flex-row gap-5">
              <input
                type="text"
                name="signup_first_name"
                autoComplete="off"
                placeholder="First name"
                required
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className={inputStyle}
              />
              <input
                type="text"
                name="signup_last_name"
                autoComplete="off"
                placeholder="Last name"
                required
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className={inputStyle}
              />
            </div>

            <input
              type="email"
              name="signup_email"
              autoComplete="off"
              placeholder="Email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputStyle}
            />

            <input
              type="password"
              name="signup_password"
              autoComplete="new-password"
              placeholder="Password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={inputStyle}
            />

            <div className="w-full rounded bg-[#9BD4CB] px-2 focus-within:ring-2 focus-within:ring-white">
              <select
                name="role"
                required
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full bg-transparent py-2 text-slate-900 focus:outline-none"
              >
                <option value="" disabled>Select your role</option>
                <option value="attendee">Attendee</option>
                <option value="organizer">Organizer</option>
              </select>
            </div>

            <button
              type="submit"
              className="bg-[#EB9486] text-slate-900 font-semibold hover:brightness-95 p-2 rounded transition"
            >
              Sign Up
            </button>

            {/* show login status */}
            {status && <p className="text-sm">{status}</p>}

            <p className="text-sm">
              Already have an account?{" "}
              <Link to="/login" className="underline font-semibold hover:text-[#EB9486]">
                Log in here
              </Link>
            </p>
            
          </form>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default SignUp
