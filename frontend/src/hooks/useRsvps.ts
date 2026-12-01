import { useCallback, useEffect, useState } from "react"
import axios from "axios"
import { getErrorMessage, type EventItem } from "./useEvents"

export interface CreateRsvpInput {
  eventId: number
  attendeeId?: number
  attendeeName: string
  contactInfo: string
  dietaryRestrictions?: string
}

export async function fetchEventByCode(code: string): Promise<EventItem> {
  try {
    const { data } = await axios.get<EventItem>(
      `/api/event/code/${encodeURIComponent(code.trim().toUpperCase())}`
    )
    return data
  } catch (err) {
    throw new Error(getErrorMessage(err, "Event not found"))
  }
}

export async function createRsvp(input: CreateRsvpInput) {
  try {
    const { data } = await axios.post("/api/rsvp", input)
    return data
  } catch (err) {
    throw new Error(getErrorMessage(err, "Could not RSVP"))
  }
}

export function useMyRsvpEvents(attendeeId?: number) {
  const [events, setEvents] = useState<EventItem[]>([])
  const [loading, setLoading] = useState(false)

  const fetchEvents = useCallback(async () => {
    if (attendeeId === undefined) return
    setLoading(true)
    try {
      const { data } = await axios.get<EventItem[]>(`/api/rsvp/my-events/${attendeeId}`)
      setEvents(Array.isArray(data) ? data : [])
    } catch {
      setEvents([])
    } finally {
      setLoading(false)
    }
  }, [attendeeId])

  useEffect(() => { fetchEvents() }, [fetchEvents])
  return { events, loading }
}

export interface RsvpItem {
  rsvpId: number
  eventId: number
  attendeeId?: number | null
  attendeeName: string
  contactInfo: string
  dietaryRestrictions?: string | null
  registeredAt: string
}

export async function fetchRsvpsForEvent(eventId: number): Promise<RsvpItem[]> {
  try {
    const { data } = await axios.get<RsvpItem[]>(`/api/rsvp/event/${eventId}`)
    return Array.isArray(data) ? data : []
  } catch (err) {
    throw new Error(getErrorMessage(err, "Could not load RSVPs"))
  }
}