{/*
  Authors: Evelyn and Aurelia
*/}

import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./Pages/Home"
import Attendee from "./Pages/Attendee"
import Organizer from "./Pages/Organizer"
import RSVP from "./Pages/RSVP"
import ConfirmationRSVP from "./Pages/ConfirmationRSVP"
import ConfirmationEventCreated from "./Pages/ConfirmationEventCreated"
import Event from "./Pages/Event"
import SignUp from "./Pages/SignUp"
import LogIn from "./Pages/LogIn"
import ManageEvents from "./Pages/ManageEvents"
import ManageRSVPs from "./Pages/ManageRSVPs"
import ViewEvent from "./Pages/ViewEvent"


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/attendee" element={<Attendee />} />
        <Route path="/organizer" element={<Organizer/>} />
        <Route path="/rsvp" element={<RSVP />} />
        <Route path="/confirmationrsvp" element={<ConfirmationRSVP />}/>
        <Route path="/confirmationeventcreated" element={<ConfirmationEventCreated />}/>
        <Route path="/event" element={<Event />}/>
        <Route path="/signup" element={<SignUp />}/>
        <Route path="/login" element={<LogIn />}/>
        <Route path="/manage" element={<ManageEvents />}/>
        <Route path="/managersvps" element={<ManageRSVPs />}/>
        <Route path="/viewevent" element={<ViewEvent />}/>

      </Routes>
    </BrowserRouter>
  )
}

export default App