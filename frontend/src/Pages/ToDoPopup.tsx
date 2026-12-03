import { useState } from "react"
import type { SubmitEvent } from "react"
import { useCurrentUser } from "../hooks/AuthContext"
import { useEvents } from "../hooks/useEvents"
import { FiChevronDown } from "react-icons/fi"
import {
  useTodos,
  createTodo,
  deleteTodo,
  toggleTodo
} from "../hooks/useTodos"

function TodoPopup() {
  // Retrieve the organizer's events
  const { user } = useCurrentUser()
  const { events } = useEvents(user?.id)

  // Popup state
  const [open, setOpen] = useState(false)
  const [text, setText] = useState("")
  const [actionError, setActionError] = useState("")
  const [busy, setBusy] = useState(false)

  // Currently selected event
  const [selectedEventId, setSelectedEventId] =
    useState<number | undefined>(undefined)

  // Retrieve tasks for the selected event
  const {
    todos: tasks,
    loading,
    error,
    fetchTodos
  } = useTodos(selectedEventId)

  async function run(action: () => Promise<void>) {
    setActionError("")
    setBusy(true)

    try {
      await action()
    } catch (e) {
      setActionError(
        e instanceof Error ? e.message : "Something went wrong"
      )
    } finally {
      await fetchTodos()
      setBusy(false)
    }
  }

  async function addTask(e: SubmitEvent) {
    e.preventDefault()

    if (selectedEventId === undefined) {
      setActionError("Please select an event first.")
      return
    }

    const trimmed = text.trim()
    if (!trimmed) return

    await run(async () => {
      await createTodo(selectedEventId, trimmed)
      setText("")
    })
  }

  async function removeTask(id: number) {
    await run(async () => {
      await deleteTodo(id)
    })
  }

  async function completeTask(id: number) {
    await run(async () => {
      await toggleTodo(id)
    })
  }

  async function clearAll() {
    await run(async () => {
      const results = await Promise.allSettled(
        tasks.map(task => deleteTodo(task.todoId))
      )

      if (results.some(result => result.status === "rejected")) {
        throw new Error("Some tasks could not be deleted")
      }
    })
  }

  return (
    <>
      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-72 rounded-lg bg-[#6154A0] p-4 text-white shadow-xl">

          <h2 className="mb-3 text-lg font-semibold">
            To-Do List
          </h2>

          <div className="relative mb-3">
            <select
              aria-label="Select event"
              value={selectedEventId ?? ""}
              onChange={(e) => {
                setSelectedEventId(
                  e.target.value === ""
                    ? undefined
                    : Number(e.target.value)
                )
                setActionError("")
                setText("")
              }}
              disabled={busy}
              className="w-full appearance-none rounded bg-[#9BD4CB] pl-3 pr-10 py-2 text-slate-900"
            >
              <option value="">Select an event</option>

              {events.map((event) => (
                <option
                  key={event.eventId}
                  value={event.eventId}
                >
                  {event.eventName}
                </option>
              ))}
            </select>

            <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-900">
              <FiChevronDown />
            </span>
          </div>

          <form onSubmit={addTask} className="mb-3 flex gap-2">
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Add a task..."
              maxLength={255}
              disabled={
                selectedEventId === undefined || busy || loading
              }
              className="min-w-0 flex-1 rounded bg-white px-2 py-1 text-slate-900 disabled:opacity-50"
            />

            <button
              type="submit"
              disabled={
                selectedEventId === undefined ||
                busy ||
                loading ||
                !!error
              }
              className="rounded bg-[#EB9486] px-3 py-1 font-semibold text-slate-900 hover:brightness-95 disabled:opacity-50"
            >
              Add
            </button>
          </form>

          {actionError && (
            <p className="mb-3 text-sm text-[#f9e58e]">
              {actionError}
            </p>
          )}

          {selectedEventId === undefined ? (
            <p className="text-sm opacity-80">
              Select an event to view its tasks.
            </p>

          ) : loading ? (
            <p className="text-sm opacity-80">Loading...</p>

          ) : error ? (
            <p className="text-sm text-[#f9e58e]">{error}</p>

          ) : tasks.length === 0 ? (
            <p className="text-sm opacity-80">No tasks yet.</p>

          ) : (
            <ul className="max-h-48 space-y-1 overflow-y-auto">
              {tasks.map((task) => (
                <li
                  key={task.todoId}
                  className="flex items-center justify-between gap-2 rounded bg-[#7D7ABC] px-2 py-1"
                >
                  <input
                    type="checkbox"
                    checked={task.isCompleted}
                    disabled={busy}
                    onChange={() => completeTask(task.todoId)}
                    aria-label={`Complete ${task.taskDescription}`}
                    className="h-4 w-4 shrink-0 accent-[#9BD4CB]"
                  />

                  <span
                    className={`min-w-0 flex-1 break-words ${
                      task.isCompleted
                        ? "line-through opacity-60"
                        : ""
                    }`}
                  >
                    {task.taskDescription}
                  </span>

                  <button
                    onClick={() => removeTask(task.todoId)}
                    disabled={busy}
                    aria-label={`Remove ${task.taskDescription}`}
                    className="font-bold hover:text-[#EB9486]"
                  >
                    ✕
                  </button>
                </li>
              ))}
            </ul>
          )}

          {selectedEventId !== undefined &&
            !loading &&
            !error &&
            tasks.length > 0 && (
              <button
                onClick={clearAll}
                disabled={busy}
                className="mt-3 text-sm underline hover:text-[#EB9486]"
              >
                Clear all
              </button>
          )}
        </div>
      )}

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
