import { Link } from "react-router-dom"

function Organizer() {
    return(

        <div className="min-h-screen bg-slate-950 text-slate-100">
            <div className="container mx-auto max-w-5xl px-8 py-16 grid grid-cols-2 gap-8">
                
                {/* left column */}
                <div className="bg-slate-800 text-slate-100 px-4 py-10">
                        <p className="text-center"> Manage Events</p>
                </div>
                
                {/* right column */}
                <div className="flex flex-col gap-4">
                    {/* top right box */}
                    <div className="bg-slate-800 text-slate-100 px-10 py-10">
                        <input
                            type="text"
                            placeholder="Event Name"
                            className="w-full min-w-0 bg-slate-700 text-white rounded-lg py-2 m-2 text-center"
                        />
                        
                        <Link to="/createEvent" className="w-full flex justify-center bg-blue-500 text-white rounded-lg py-2 m-2 text-center">
                            Create Event
                        </Link>
                    </div>
                    {/* bottom right box */}
                    <div className="bg-slate-800 text-slate-100 px-4 py-10">
                        <p className="text-center"> To-Do List for Events</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Organizer

