{/*
  Authors: Aurelia and Evelyn
  Aurelia: All elements on page aside from Evelyn's accessibility comments
  Evelyn (261222673): Added comments for website accessibility
*/}

import { Link, useLocation } from "react-router-dom"
import CopyCodeButton from "../components/CopyCodeButton"

function ConfirmationEventCreated() {
  const { state } = useLocation() as { state?: { code: string; name: string } }
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-[#fbf5dc] text-slate-900">
      <h1 className="text-4xl font-bold text-[#6154A0]">Event created!</h1>
      {state && (
        <>
          <div className="flex flex-col items-center text-center">
            <p className="text-xl font-bold">{state.name}</p>
            <p>Share this code with your community! Using an Attendee account they can RSVP to your event.</p>
            <p>Tip: You can change your event information or cancel it entirely under 'Manage Events'</p>
          </div>

          <div className="flex items-center gap-2">
            <p className="font-mono text-5xl tracking-widest">{state.code}</p>
            <CopyCodeButton code={state.code} />
          </div>
        </>
      )}
      <Link to="/organizer" className="rounded bg-[#EB9486] px-6 py-3 font-semibold">
        Back to my events
      </Link>
    </div>
  )
}
export default ConfirmationEventCreated