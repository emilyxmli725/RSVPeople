import { Link } from "react-router-dom"

function CreateEvent(){
    return(
        <div className="min-h-screen bg-slate-950 text-slate-100">
            <div className="container mx-auto max-w-5xl px-8 py-16 grid grid-cols-2 gap-8 ">
                
                <div className="bg-slate-800 text-slate-100 px-4 py-10">
                        <p className="text-center">New Event Name</p><br></br>
                        <textarea placeholder="Description" className="bg-slate-600 w-full p-3"></textarea>
                </div>
                
                <div className="flex flex-col gap-4">
                    <div className="grid grid-cols-2 gap-4">

                    <input
                        type="text"
                        placeholder="Date"
                        className="bg-slate-700 rounded-lg p-3 w-full min-w-0"
                    />

                    <input
                        type="text"
                        placeholder="Time"
                        className="bg-slate-700 rounded-lg p-3 w-full min-w-0"
                    />
                </div>
                <input
                    type="text"
                    placeholder="Location"
                    className="col-span-2 bg-slate-700 rounded-lg p-3"
                />

                <textarea placeholder="Description" className="bg-slate-600 w-full rounded-lg p-3"></textarea>


                        <Link to="/submitEvent" className="w-full flex justify-center bg-blue-500 text-white rounded-lg py-2 m-2 text-center">
                            Create Event
                        </Link>
                    </div>

            </div>
        </div>
    )
}

export default CreateEvent
