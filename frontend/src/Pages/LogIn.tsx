import { type SubmitEvent, useState } from "react"
import { useAuth } from "../hooks/useUsers"
import { useNavigate, Link } from "react-router-dom"
import Navbar from "./Navbar"
import Footer from "./Footer"


function LogIn() {
  const { login } = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState("");
  const [loggedInRole, setLoggedInRole] = useState("")
  const [loginFailed, setLoginFailed] = useState(false)

    const handleLogin = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
        //send user info to backend
      const user = await login({ email, password });
      setStatus(`Logged in as ${user.email}`);
      setLoggedInRole(user.role)
      setLoginFailed(false)
    } catch (err) {
    setLoggedInRole("") // hide the button if a later attempt fails 
    setLoginFailed(true)
    setStatus(err instanceof Error ? err.message : "Error");

    }
  };

  const inputStyle =
    "w-full p-2 rounded bg-[#9BD4CB] text-slate-900 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-white"

    return (
    <div className="min-h-screen flex flex-col bg-[#fbf5dc] text-slate-900">
      <Navbar />

      <main className="flex-1 flex flex-col items-center justify-center px-6 py-10">
        <h1 className="text-4xl font-bold mb-8 text-[#6154A0]">Welcome back</h1>

        <div className="w-full max-w-xl px-10 py-12 bg-[#7D7ABC] text-white rounded-lg shadow-md">
          <form onSubmit={handleLogin} className="flex flex-col gap-5 w-full">

            <input
              type="email"
              name="email"
              placeholder="Email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputStyle}
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={inputStyle}
            />

            <button
              type="submit"
              className="bg-[#EB9486] text-slate-900 font-semibold hover:brightness-95 p-2 rounded transition"
            >
              Log In
            </button>

            {/* show login status */}
            {status && <p className="text-sm">{status}</p>}

            {/* offer sign up if login failed */}
            {loginFailed && (
            <p className="text-sm">
                No account?{" "}
                <Link to="/signup" className="underline font-semibold hover:text-[#EB9486]">
                Sign up here
                </Link>
            </p>
            )}

            {/*show a button to go back to home page for respective role*/}
            {loggedInRole && (
            <button
                type="button"
                onClick={() => navigate(loggedInRole === "organizer" ? "/organizer" : "/attendee")}
                className="bg-[#EB9486] text-slate-900 font-semibold hover:brightness-95 p-2 rounded transition"
            >
                Go to my home page
            </button>
            )}


          </form>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default LogIn