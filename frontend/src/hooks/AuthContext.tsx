import { createContext, useContext, useState, type ReactNode } from "react"
import type { User } from "./useUsers"

type AuthCtx = { user: User | null; setUser: (u: User | null) => void }

const Ctx = createContext<AuthCtx>({ user: null, setUser: () => {} })

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  return <Ctx.Provider value={{ user, setUser }}>{children}</Ctx.Provider>
}

export const useCurrentUser = () => useContext(Ctx)