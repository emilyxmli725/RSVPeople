{/*
  Authors: Aurelia
*/}
import { useCallback, useEffect, useState } from "react"
import axios from "axios"
import { getErrorMessage, type EventItem } from "./useEvents"
import { sortBySoonest } from "../utils/eventTiming"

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
      const { data } = await axios.get<RsvpItem[]>(`/api/rsvp/my-events/${attendeeId}`)
      const rsvps = Array.isArray(data) ? data : []
      const byId = await fetchEventsById(rsvps.map((r) => r.eventId))
      setEvents(sortBySoonest([...byId.values()], (e) => e.eventDate))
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

export interface MyRsvp {
  rsvpId: number
  eventId: number
  eventName: string
  eventLocation: string
  eventDate: string
  attendeeName: string
  contactInfo: string
  dietaryRestrictions?: string | null
}

export function useMyRsvps(attendeeId?: number) {
  const [rsvps, setRsvps] = useState<MyRsvp[]>([])
  const [loading, setLoading] = useState(false)

  const fetchRsvps = useCallback(async () => {
    if (attendeeId === undefined) return
    setLoading(true)
    try {
      const { data } = await axios.get<RsvpItem[]>(`/api/rsvp/my-events/${attendeeId}`)
      const list = Array.isArray(data) ? data : []
      const byId = await fetchEventsById(list.map((r) => r.eventId))
      setRsvps(
        sortBySoonest(
          list.map((r) => {
            const ev = byId.get(r.eventId)
            return {
              rsvpId: r.rsvpId,
              eventId: r.eventId,
              eventName: ev?.eventName ?? "Event unavailable",
              eventLocation: ev?.eventLocation ?? "",
              eventDate: ev?.eventDate ?? "",
              attendeeName: r.attendeeName,
              contactInfo: r.contactInfo,
              dietaryRestrictions: r.dietaryRestrictions,
            }
          }),
          (r) => r.eventDate
        )
      )
    } catch {
      setRsvps([])
    } finally {
      setLoading(false)
    }
  }, [attendeeId])

  useEffect(() => { fetchRsvps() }, [fetchRsvps])
  return { rsvps, loading, fetchRsvps }
}

export async function updateRsvp(
  rsvpId: number,
  input: { attendeeName: string; contactInfo: string; dietaryRestrictions: string }
) {
  try {
    await axios.put(`/api/rsvp/${rsvpId}`, input)
  } catch (err) {
    throw new Error(getErrorMessage(err, "Could not update RSVP"))
  }
}

export async function deleteRsvp(rsvpId: number) {
  try {
    await axios.delete(`/api/rsvp/${rsvpId}`)
  } catch (err) {
    throw new Error(getErrorMessage(err, "Could not cancel RSVP"))
  }
}

async function fetchEventsById(ids: number[]): Promise<Map<number, EventItem>> {
  const unique = [...new Set(ids)]
  const results = await Promise.all(
    unique.map((id) =>
      axios.get<EventItem>(`/api/event/${id}`).then((r) => r.data).catch(() => null)
    )
  )
  const map = new Map<number, EventItem>()
  results.forEach((ev) => { if (ev) map.set(ev.eventId, ev) })
  return map
}