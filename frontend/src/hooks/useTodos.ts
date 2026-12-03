{/* Author: Evelyn (261222673) */}

import { useState, useEffect, useCallback } from "react"
import axios from "axios"
import { getErrorMessage } from "./useEvents"

export type TodoItem = {
  todoId: number
  eventId: number
  taskDescription: string
  isCompleted: boolean
  dueDate: string | null
  createdAt: string
}

// GET: retrieve tasks for an event
export async function fetchTodosForEvent(
  eventId: number
): Promise<TodoItem[]> {
  try {
    console.log("Event ID:", eventId)
    console.log("Request URL:", `/api/events/${eventId}/todos`)

    const { data } = await axios.get<TodoItem[]>(
      `/api/events/${eventId}/todos`
    )

    return Array.isArray(data) ? data : []

  } catch (err) {
    if (axios.isAxiosError(err)) {
      console.log("Status:", err.response?.status)
      console.log("Response:", err.response?.data)
      console.log("Request:", err.config?.url)
    }

    throw new Error(getErrorMessage(err, "Could not load tasks"))
  }
}

// POST: create a task
export async function createTodo(
  eventId: number,
  taskDescription: string,
  dueDate: string | null = null
): Promise<TodoItem> {
  try {
    const { data } = await axios.post<TodoItem>(
      `/api/events/${eventId}/todos`,
      { taskDescription, dueDate }
    )
    return data
  } catch (err) {
    throw new Error(getErrorMessage(err, "Could not create task"))
  }
}

// PUT: toggle task completion
export async function toggleTodo(todoId: number): Promise<boolean> {
  try {
    const { data } = await axios.put<boolean>(
      `/api/todos/${todoId}/toggleComplete`
    )
    return data
  } catch (err) {
    throw new Error(getErrorMessage(err, "Could not update task"))
  }
}

// DELETE: delete a task
export async function deleteTodo(todoId: number): Promise<void> {
  try {
    await axios.delete(`/api/todos/${todoId}`)
  } catch (err) {
    throw new Error(getErrorMessage(err, "Could not delete task"))
  }
}

// Custom hook
export function useTodos(eventId?: number) {
  const [todos, setTodos] = useState<TodoItem[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const fetchTodos = useCallback(async () => {
    setTodos([])
    setError("")

    if (eventId === undefined) {
      setLoading(false)
      return
    }

    setLoading(true)

    try {
      const data = await fetchTodosForEvent(eventId)
      setTodos(data)
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not load tasks"
      )
    } finally {
      setLoading(false)
    }
  }, [eventId])

  useEffect(() => {
    fetchTodos()
  }, [fetchTodos])

  return { todos, loading, error, fetchTodos }
}
