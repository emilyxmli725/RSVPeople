import { Link, useLocation } from "react-router-dom"

function ConfirmationEventCreated() {
  const { state } = useLocation() as { state?: { code: string; name: string } }
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-[#fbf5dc] text-slate-900">
      <h1 className="text-4xl font-bold text-[#6154A0]">Event created!</h1>
      {state && (
        <>
          <p className="text-xl">{state.name}</p>
          <p>Share this code with your attendees:</p>
          <p className="font-mono text-5xl tracking-widest">{state.code}</p>
        </>
      )}
      <Link to="/organizer" className="rounded bg-[#EB9486] px-6 py-3 font-semibold">
        Back to my events
      </Link>
    </div>
  )
}
export default ConfirmationEventCreated