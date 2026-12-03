{/*
  Authors: 
  Aurelia: everything....
  Evelyn: a few lines for public events feature
*/}

import { useCallback, useEffect, useState } from "react"
import axios from "axios"
import { sortBySoonest } from "../utils/eventTiming"

export interface EventItem {
  eventId: number
  organizerId: number
  eventCode: string
  eventName: string
  eventDesc?: string
  eventLocation: string
  eventDate: string
  eventCreateTime: string
  isPublic: boolean
}

export interface CreateEventInput {
  organizerId: number
  eventName: string
  eventDesc: string
  eventLocation: string
  eventDate: string
  isPublic: boolean
}

export function getErrorMessage(err: unknown, fallback: string): string {
  if (axios.isAxiosError(err)) {
    const d = err.response?.data
    if (d?.message) return d.message
    if (d?.errors) return Object.values(d.errors).flat().join(" ")
    return err.message || fallback
  }
  return err instanceof Error ? err.message : fallback
}

export function useEvents(organizerId?: number) {
  const [events, setEvents] = useState<EventItem[]>([])
  const [loading, setLoading] = useState(false)

  const fetchEvents = useCallback(async () => {
    if (organizerId === undefined) return
    setLoading(true)
    try {
      const { data } = await axios.get<EventItem[]>(`/api/event/organizer/${organizerId}`)
      setEvents(Array.isArray(data) ? sortBySoonest(data, (e) => e.eventDate) : [])
    } catch {
      setEvents([])
    } finally {
      setLoading(false)
    }
  }, [organizerId])

  useEffect(() => { fetchEvents() }, [fetchEvents])

  return { events, loading, fetchEvents }
}

export async function createEvent(input: CreateEventInput): Promise<EventItem> {
  try {
    const { data } = await axios.post<EventItem>("/api/event", input)
    return data
  } catch (err) {
    throw new Error(getErrorMessage(err, "Could not create event"))
  }
}

export interface UpdateEventInput {
  eventName?: string
  eventDesc?: string
  eventLocation?: string
  eventDate?: string
  isPublic?: boolean
}

export async function updateEvent(eventId: number, input: UpdateEventInput): Promise<EventItem> {
  try {
    const { data } = await axios.put<EventItem>(`/api/event/${eventId}`, input)
    return data
  } catch (err) {
    throw new Error(getErrorMessage(err, "Could not update event"))
  }
}

export async function deleteEvent(eventId: number): Promise<void> {
  try {
    await axios.delete(`/api/event/${eventId}`)
  } catch (err) {
    throw new Error(getErrorMessage(err, "Could not delete event"))
  }
}

export function usePublicEvents() {
  const [events, setEvents] = useState<EventItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    axios
      .get<EventItem[]>("/api/event/public")
      .then(({ data }) => {
        const startOfToday = new Date().setHours(0, 0, 0, 0)
        setEvents(
          Array.isArray(data)
            ? sortBySoonest(
                data.filter((e) => new Date(e.eventDate).getTime() >= startOfToday),
                (e) => e.eventDate
              )
            : []
        )
      })
      .catch(() => setEvents([]))
      .finally(() => setLoading(false))
  }, [])

  return { events, loading }
}