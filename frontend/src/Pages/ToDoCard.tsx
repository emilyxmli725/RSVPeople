{/* Author: Evelyn (261222673) */}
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

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

function TodoCard() {
  const { user } = useCurrentUser()
  const { events } = useEvents(user?.id)

  const [text, setText] = useState("")
  const [actionError, setActionError] = useState("")
  const [busy, setBusy] = useState(false)

  const [selectedEventId, setSelectedEventId] =
    useState<number | undefined>(undefined)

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
    <Card className="min-h-80 min-w-0 flex flex-col border-0 bg-[#fb9e8e] text-white shadow-md rounded-xl p-4">

      <CardHeader>
        <CardTitle className="text-2xl font-semibold">
          To-Do List
        </CardTitle>
      </CardHeader>

      <CardContent className="flex-1 min-w-0">

        {/* Event dropdown */}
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
            disabled={busy || loading}
            className="w-full appearance-none rounded bg-[#f9e58e] pl-3 pr-10 py-2 text-slate-900"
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

        {/* Add task form */}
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
            className="min-w-0 flex-1 rounded bg-white px-3 py-2 text-slate-900 disabled:opacity-50"
          />

          <button
            type="submit"
            disabled={
              selectedEventId === undefined ||
              busy ||
              loading ||
              !!error
            }
            className="rounded bg-[#f57b67] px-3 py-2 font-semibold text-slate-900 hover:brightness-95 disabled:opacity-50"
          >
            Add
          </button>
        </form>

        {/* Action errors */}
        {actionError && (
          <p className="mb-3 text-sm text-[#f9e58e]">
            {actionError}
          </p>
        )}

        {/* Task list */}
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
          <ul className="max-h-48 space-y-2 overflow-y-auto">
            {tasks.map((task) => (
              <li
                key={task.todoId}
                className="flex items-center justify-between gap-2 rounded bg-[#f57b67] px-3 py-2"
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
      </CardContent>

      {/* Footer button */}
      <CardFooter>
        <button
          onClick={clearAll}
          disabled={
            selectedEventId === undefined ||
            busy ||
            loading ||
            !!error ||
            tasks.length === 0
          }
          className="w-full rounded bg-[#F3DE8A] py-3 text-center text-lg font-semibold text-slate-900 transition hover:brightness-95 disabled:opacity-50"
        >
          Clear all
        </button>
      </CardFooter>

    </Card>
  )
}

export default TodoCard
