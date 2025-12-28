import { useEffect } from "react"
import { View, ActivityIndicator } from "react-native"
import { useRouter } from "expo-router"
import { useAuth } from "@/providers/AuthProvider"
import { useRole } from "@/providers/RoleProvider"

export default function ProtectedIndex() {
  const router = useRouter()
  const { token, loading } = useAuth()
  const role = useRole()

  useEffect(() => {
    if (loading) return

    if (!token) {
      router.replace("/login")
      return
    }

    if (role.loading) return

    if (role.isAdmin || role.isDeveloper) {
      router.replace("/(protected)/admin")
    } else if (role.isTeacher || role.isDean) {
      router.replace("/(protected)/teacher")
    } else if (role.isStudent) {
      router.replace("/(protected)/student")
    } else {
      router.replace("/(tabs)/news")
    }
  }, [
    token,
    loading,
    role.loading,
    role.isAdmin,
    role.isDeveloper,
    role.isTeacher,
    role.isDean,
    role.isStudent,
  ])

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#0B0B0F" }}>
      <ActivityIndicator size="large" />
    </View>
  )
}
