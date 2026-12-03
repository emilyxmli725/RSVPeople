{/*
  Authors: 
  Aurelia, Claude AI (no_tz format, axios help)
*/}
import axios from "axios"

const DATE_KEYS = ["eventDate", "eventCreateTime", "registeredAt"]
const NO_TZ = /^\d{4}-\d{2}-\d{2}T[\d:.]+$/ // ISO date-time with no Z or offset

function fix(data: unknown): void {
  if (Array.isArray(data)) return data.forEach(fix)
  if (data && typeof data === "object") {
    const obj = data as Record<string, unknown>
    for (const k of DATE_KEYS) {
      if (typeof obj[k] === "string" && NO_TZ.test(obj[k] as string)) obj[k] = obj[k] + "Z"
    }
  }
}

axios.interceptors.response.use((res) => {
  fix(res.data)
  return res
})