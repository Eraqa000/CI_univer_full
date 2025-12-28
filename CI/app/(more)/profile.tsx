import { useState } from 'react'
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Switch,
  Button,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter } from 'expo-router'
import { useAuth } from '../../providers/AuthProvider'

export default function ProfileScreen() {
  const { token, signOut } = useAuth()
  const router = useRouter()

  const [notifications, setNotifications] = useState(true)
  const [darkMode, setDarkMode] = useState(false)

  // временные данные пользователя (позже придут с backend)
  const userEmail = token ? 'user@example.com' : 'Пользователь'

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {userEmail[0]?.toUpperCase()}
            </Text>
          </View>

          <View style={{ gap: 4 }}>
            <Text style={styles.name}>{userEmail}</Text>
            <Text style={styles.subtitle}>Анкета</Text>
          </View>
        </View>

        {/* Info */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Информация</Text>
          <Text style={styles.row}>Email: {userEmail}</Text>
          <Text style={styles.row}>Город: Алматы</Text>
          <Text style={styles.row}>Статус: Учусь</Text>
        </View>

        {/* Settings */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Настройки</Text>

          <View style={styles.settingRow}>
            <Text style={styles.row}>Уведомления</Text>
            <Switch value={notifications} onValueChange={setNotifications} />
          </View>

          <View style={styles.settingRow}>
            <Text style={styles.row}>Тёмная тема (демо)</Text>
            <Switch value={darkMode} onValueChange={setDarkMode} />
          </View>
        </View>

        {/* Actions */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Аккаунт</Text>

          <Button
            title="Выйти из аккаунта"
            color="#ff6b6b"
            onPress={async () => {
              await signOut()
              router.replace('/login')
            }}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { padding: 20, gap: 14 },
  header: { flexDirection: "row", alignItems: "center", gap: 14 },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.06)",
  },
  avatarText: { fontSize: 26, fontWeight: "800", color: "#fff" },
  name: { fontSize: 24, fontWeight: "800", color: "#fff" },
  subtitle: { opacity: 0.8, color: "#fff" },
  card: {
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.14)",
    borderRadius: 16,
    padding: 16,
    gap: 10,
    backgroundColor: "rgba(255,255,255,0.05)",
  },
  cardTitle: { fontSize: 16, fontWeight: "700", color: "#fff" },
  row: { fontSize: 14, color: "#fff" },
  settingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  button: {
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.16)",
  },
  buttonText: { fontSize: 15, fontWeight: "600", color: "#fff" },
  dangerButton: { borderColor: "rgba(255,0,0,0.35)" },
  dangerText: { color: "rgba(255,120,120,1)" },
  safe: { flex: 1, backgroundColor: "#0B0B0F" },
});
