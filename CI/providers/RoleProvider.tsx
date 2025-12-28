import { createContext, useContext, useEffect, useState } from "react"
import { useAuth } from "./AuthProvider"
import { apiFetch } from "@/lib/api"

type RoleContextType = {
  roles: string[]
  loading: boolean
  isStudent: boolean
  isTeacher: boolean
  isAdmin: boolean
  isDean: boolean
  isDeveloper: boolean
}

const RoleContext = createContext<RoleContextType | null>(null)

export function RoleProvider({ children }: { children: React.ReactNode }) {
  const { token } = useAuth()

  const [roles, setRoles] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!token) {
      // 🔥 КЛЮЧЕВОЕ МЕСТО
      setRoles([])
      setLoading(false)
      return
    }

    setLoading(true)
    apiFetch("/me/roles")
      .then(r => setRoles(r.roles ?? []))
      .finally(() => setLoading(false))
  }, [token])
 // 👈 ВАЖНО: зависимость от token

  const value: RoleContextType = {
    roles,
    loading,
    isStudent: roles.includes("student"),
    isTeacher: roles.includes("teacher"),
    isAdmin: roles.includes("admin"),
    isDean: roles.includes("dean"),
    isDeveloper: roles.includes("developer"),
  }

  return <RoleContext.Provider value={value}>{children}</RoleContext.Provider>
}

export function useRole() {
  const ctx = useContext(RoleContext)
  if (!ctx) throw new Error("useRole must be used within RoleProvider")
  return ctx
}
