import { useState } from "react"

function InstructionsPopup() {
  const [open, setOpen] = useState(false) //whether the popup panel is visible

  return (
    <>
      {/* The popup panel */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-lg bg-[#6154A0] p-6 text-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="mb-3 text-lg font-semibold">How to use RSVPeople</h2>
            <h3>Getting started</h3>
            <p>Sign up or log in as one of two account types: Organizer or Attendee.</p>
            <br></br>
            <h3>Organizers can:</h3>
            <ul className="list-disc pl-5">
              <li>Create events and get a unique code for each one</li>
              <li>Copy that code to share with their community</li>
              <li>View their events under <i>Manage Events</i>, where they can edit an event's name, description, date, or location, or delete it entirely</li>
              <li>See who has RSVPed to each event</li>
            </ul>
            <br></br>
            <h3>Attendees can:</h3>
            <ul className="list-disc pl-5">
              <li>RSVP to an event by entering the code from the organizer, which lets the organizer know they're coming</li>
              <li>Share their contact information and any dietary restrictions</li>
              <li>View their RSVPs under My RSVPs, where they can update their contact info or dietary restrictions, or cancel an RSVP entirely</li>
            </ul>
            <button onClick={() => setOpen(false)} className="mt-4 underline">
              Close
            </button>
          </div>
        </div>
      )}

      {/* The toggle button */}
      <button
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close instructions popup" : "Open instructions popup"}
        className="fixed bottom-6 left-6 z-50 flex h-14 h-14 px-5 rounded-full items-center justify-center rounded-full bg-[#EB9486] text-2xl shadow-lg hover:brightness-95"
      >
        {open ? "✕" : "Help"}
      </button>
    </>
  )
}

export default InstructionsPopup