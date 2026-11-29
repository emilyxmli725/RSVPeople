import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./Pages/Home"
import Organizer from "./Pages/Organizer"
import CreateEvent from "./Pages/CreateEvent"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/organizer" element={<Organizer/>} />
        <Route path="/CreateEvent" element={<CreateEvent/>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App