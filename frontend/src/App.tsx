import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./Pages/Home"
import Attendee from "./Pages/Attendee"
import Organizer from "./Pages/Organizer"
import CreateEvent from "./Pages/CreateEvent"
import RSVP from "./Pages/RSVP"
import ConfirmationRSVP from "./Pages/ConfirmationRSVP"
import ConfirmationEventCreated from "./Pages/ConfirmationEventCreated"
import Event from "./Pages/Event"
import Login from "./Pages/Login"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/attendee" element={<Attendee />} />
        <Route path="/organizer" element={<Organizer/>} />
        <Route path="/createevent" element={<CreateEvent/>} />
        <Route path="/rsvp" element={<RSVP />} />
        <Route path="/confirmationrsvp" element={<ConfirmationRSVP />}/>
        <Route path="/confirmationeventcreated" element={<ConfirmationEventCreated />}/>
        <Route path="/event" element={<Event />}/>
        <Route path="/login" element={<Login />}/>

      </Routes>
    </BrowserRouter>
  )
}

export default App