{/*
  Authors: Aurelia
*/}
import { createContext, useContext, useState, type ReactNode } from "react"
import type { User } from "./useUsers"

const STORAGE_KEY = "rsvpeople_user"

function loadStoredUser(): User | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as User) : null
  } catch {
    return null
  }
}

type AuthCtx = { user: User | null; setUser: (u: User | null) => void }

const Ctx = createContext<AuthCtx>({ user: null, setUser: () => {} })

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUserState] = useState<User | null>(loadStoredUser)

  const setUser = (u: User | null) => {
    setUserState(u)
    try {
      if (u) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(u))
      } else {
        localStorage.removeItem(STORAGE_KEY)
      }
    } catch {
      // Ignore storage errors
    }
  }

  return <Ctx.Provider value={{ user, setUser }}>{children}</Ctx.Provider>
}

export const useCurrentUser = () => useContext(Ctx)
