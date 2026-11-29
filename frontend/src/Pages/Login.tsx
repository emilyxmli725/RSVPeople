import { useState } from "react"
import type { FormEvent } from "react"
import { useNavigate } from "react-router-dom"
import Navbar from "./Navbar"

function Login() {
    const navigate = useNavigate()
    const [role, setRole] = useState("")


    function handleSubmit(e: FormEvent<HTMLFormElement>){
        //preventDeault --> stops the page form reloading

        //TODO: send the form data to backend

        navigate(role === "organizer" ? "/organizer" : "/attendee")

    }
    
    
    const inputStyle =
    "w-full p-2 rounded bg-[#9BD4CB] text-slate-900 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-white"    
    
    return (
    <div className="min-h-screen flex flex-col bg-[#fbf5dc] text-slate-900">

      <Navbar />

      <main className="flex-1 flex flex-col items-center justify-center px-48 py-10">
        <h1 className="text-4xl font-bold mb-8 text-[#6154A0]">
          Welcome back
        </h1>

        <div className="w-full max-w-xl px-10 py-12 bg-[#7D7ABC] text-white rounded-lg shadow-md">
            <form onSubmit={handleSubmit} className="flex flex-col gap-5 w-full">
                <div className="flex flex-col sm:flex-row gap-5">

                <input
                    type="text"
                    name="firstName"
                    placeholder="First name"
                    required
                    className={inputStyle}
                />
                <input
                    type="text"
                    name="lastName"
                    placeholder="Last name"
                    required
                    className={inputStyle}
                />
                </div>

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    required
                    className={inputStyle}
                />

            <div className="w-full rounded bg-[#9BD4CB] px-2 focus-within:ring-2 focus-within:ring-white">

                <select name="role" required value={role} onChange={(e) => setRole(e.target.value)} className="w-full bg-transparent py-2 text-slate-900 focus:outline-none">
                    <option value="" disabled>Select your role</option>
                    <option value="attendee">Attendee</option>
                    <option value="organizer">Organizer</option>
                </select>
            </div>

            <button
              type="submit"
              className="bg-[#EB9486] text-slate-900 font-semibold hover:brightness-95 p-2 rounded transition">
                Login
            </button>                

            </form>

          </div>

      </main>

    </div>
    )
}

export default Login