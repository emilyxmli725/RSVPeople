{/*
  Authors: Evelyn
*/}

import { useState } from "react"
import type { FormEvent } from "react"

type Task = { id: number; text: string }

function TodoPopup() {
  const [open, setOpen] = useState(false) //whether the popup panel is visible
  const [tasks, setTasks] = useState<Task[]>([]) //tasks array
  const [text, setText] = useState("") //what's in the input box

  function addTask(e: FormEvent) {
    e.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return
    setTasks([...tasks, { id: Date.now(), text: trimmed }]) //new array = old array + new task
    setText("")
  }

  function removeTask(id: number) {
    setTasks(tasks.filter((t) => t.id !== id))
  }

  function clearAll() {
    setTasks([])
  }

  return (
    <>
      {/* The popup panel */}
      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-72 rounded-lg bg-[#6154A0] p-4 text-white shadow-xl">
          <h2 className="mb-3 text-lg font-semibold">To-Do List</h2>

          <form onSubmit={addTask} className="mb-3 flex gap-2">
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Add a task..."
              className="min-w-0 flex-1 rounded bg-white px-2 py-1 text-slate-900"
            />
            <button
              type="submit"
              className="rounded bg-[#EB9486] px-3 py-1 font-semibold text-slate-900 hover:brightness-95"
            >
              Add
            </button>
          </form>

          {tasks.length === 0 ? (
            <p className="text-sm opacity-80">No tasks yet.</p>
          ) : (
            <ul className="max-h-48 space-y-1 overflow-y-auto">
              {/* map turns each task into an <li> */}
              {tasks.map((task) => (
                <li
                  key={task.id}
                  className="flex items-center justify-between gap-2 rounded bg-[#7D7ABC] px-2 py-1"
                >
                  <span className="break-words">{task.text}</span>
                  <button
                    onClick={() => removeTask(task.id)}
                    aria-label={`Remove ${task.text}`}
                    className="font-bold hover:text-[#EB9486]"
                  >
                    ✕
                  </button>
                </li>
              ))}
            </ul>
          )}

          {/* if there's at least one task show the clear all button */}
          {tasks.length > 0 && (
            <button
              onClick={clearAll}
              className="mt-3 text-sm underline hover:text-[#EB9486]"
            >
              Clear all
            </button>
          )}
        </div>
      )}

      {/* The toggle button */}
      <button
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close to-do list" : "Open to-do list"}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#EB9486] text-2xl shadow-lg hover:brightness-95"
      >
        {open ? "✕" : "📝"}
      </button>
    </>
  )
}

export default TodoPopup