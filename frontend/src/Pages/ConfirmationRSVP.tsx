{/*
  Authors: Aurelia and Evelyn
  Aurelia: All elements on page aside from Evelyn's accessibility comments
  Evelyn (261222673): Added comments for website accessibility
*/}

import { Link } from "react-router-dom"

function ConfirmationRSVP() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-[#fbf5dc] text-slate-900">
      <h1 className="text-4xl font-bold text-[#6154A0]">Registration confirmed!</h1>
      <p className="text-l">Tip: You can change your RSVP information or cancel later under 'Manage RSVPs'</p>
      <Link to="/attendee" className="rounded bg-[#EB9486] px-6 py-3 font-semibold">
        Back to my events
      </Link>
    </div>
  )
}

export default ConfirmationRSVP