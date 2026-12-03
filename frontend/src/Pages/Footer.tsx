{/*
  Author (261222673): Evelyn
*/}
import { useCurrentUser } from "../hooks/AuthContext"

function Footer() {
  const { user } = useCurrentUser()
  return (
    <footer className="bg-[#6154A0] text-white text-center py-4 px-6">

      {user?.role === "organizer" ? (
        <p className="text-sm font-semibold">Organizer Account</p>
      ) : (
        <p className="text-sm font-semibold">Attendee Account</p>
      )}

    </footer>
  )
}

export default Footer