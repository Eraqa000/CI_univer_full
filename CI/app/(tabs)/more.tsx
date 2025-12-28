import { View, Text, Pressable, StyleSheet } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { useRouter } from "expo-router"
import { useRole } from "@/providers/RoleProvider"

export default function MoreScreen() {
  const router = useRouter()
  const role = useRole()

  if (role.loading) return null

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.title}>Ещё</Text>

        <Pressable style={styles.item} onPress={() => router.push("/(more)/profile")}>
          <Text style={styles.itemText}>Анкета</Text>
        </Pressable>

        {role.isStudent && (
          <>
            <Pressable style={styles.item}>
              <Text style={styles.itemText}>E-услуги</Text>
            </Pressable>

            <Pressable
              style={styles.item}
              onPress={() => router.push("/(protected)/student")}
            >
              <Text style={styles.itemText}>Кабинет студента</Text>
            </Pressable>
          </>
        )}

        {(role.isTeacher || role.isDean) && (
          <Pressable
            style={styles.item}
            onPress={() => router.push("/(protected)/teacher")}
          >
            <Text style={styles.itemText}>Кабинет преподавателя</Text>
          </Pressable>
        )}

        {(role.isAdmin || role.isDeveloper) && (
          <Pressable
            style={styles.item}
            onPress={() => router.push("/(protected)/admin")}
          >
            <Text style={styles.itemText}>Админ-панель</Text>
          </Pressable>
        )}

          <Pressable 
            style={styles.item} 
            onPress={() => router.push("/(more)/analysis")}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <Text style={styles.itemText}>Умный анализ</Text>
            </View>
          </Pressable>

      </View>
    </SafeAreaView>
  )
}


const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#0B0B0F" },
  container: { padding: 20 },
  title: { fontSize: 22, fontWeight: "800", color: "#fff", marginBottom: 20 },
  item: {
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.12)",
  },
  itemText: { color: "#fff", fontSize: 16 },
})
