{/*
  Authors: Aurelia and Evelyn (261222673)
  Both: Helped with general UI design
  Aurelia: Confetti (see confettibg file), drew logo using Procreate
*/}

import { Link } from "react-router-dom"
import { ConfettiBackground } from "./ConfettiBg"
import logo from "../Images/logo_trimmed.png"
import { useEffect } from "react"
import { useCurrentUser } from "../hooks/AuthContext"


function Home() {
  //clear any existing user from before
  const { setUser } = useCurrentUser()
  useEffect(() => { setUser(null) }, [setUser])

  return (
    <div className="isolate min-h-screen flex flex-col items-center justify-center bg-[#6154A0] text-slate-100">
      <ConfettiBackground />
      <img src={logo} className="w-164 max-w-full h-auto"/>

      <h2 className="text-3xl mt-10 mb-10">Your hub for campus events</h2>

      <h2 className="text-xl mb-10">Create events and share the codes with your friends and club members, 
        or join as an attendee and enter your organizer's RSVP code - or search public events!
      </h2>

      <div className="flex gap-4">

        <Link to="/signup" className="bg-[#9BD4CB] text-2xl text-slate-600 px-18 py-5 rounded-lg">
          Sign Up
        </Link>

        <Link to="/login" className="bg-[#9BD4CB] text-2xl text-slate-600 px-18 py-5 rounded-lg">
          Log In
        </Link>

      </div>
    </div>
  )
}

export default Home