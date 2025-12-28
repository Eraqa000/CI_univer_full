import { Text, Pressable, StyleSheet } from 'react-native'
import { ProtectedLayout } from '../../components/ProtectedLayout'
import { RoleGuard } from "../../components/RoleGuard";


export default function AdminScreen() {
  return (
    <RoleGuard allow={["admin", "developer"]}>

    <ProtectedLayout
      title="Admin panel"
      subtitle="Управление системой"
    >
      <Pressable style={styles.card}>
        <Text style={styles.cardTitle}>👤 Пользователи</Text>
        <Text style={styles.cardText}>Студенты и преподаватели</Text>
      </Pressable>

      <Pressable style={styles.card}>
        <Text style={styles.cardTitle}>🔐 Роли и доступы</Text>
        <Text style={styles.cardText}>Настройка прав</Text>
      </Pressable>

      <Pressable style={styles.card}>
        <Text style={styles.cardTitle}>⚙️ Система</Text>
        <Text style={styles.cardText}>Логи, настройки, ИИ</Text>
      </Pressable>
    </ProtectedLayout>
    </RoleGuard>
  )
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
    borderRadius: 14,
    padding: 16,
  },
  cardTitle: { color: '#fff', fontSize: 16, fontWeight: '700' },
  cardText: { color: '#aaa', marginTop: 4 },
})
