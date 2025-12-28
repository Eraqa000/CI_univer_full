import { Text, View, Pressable, StyleSheet } from 'react-native'
import { ProtectedLayout } from '../../components/ProtectedLayout'
import { RoleGuard } from "../../components/RoleGuard";


export default function StudentScreen() {
  return (
    <RoleGuard allow={["student"]}>
    <ProtectedLayout
      title="Student dashboard"
      subtitle="Ваше обучение"
    >
      <Pressable style={styles.card}>
        <Text style={styles.cardTitle}>📚 Мои курсы</Text>
        <Text style={styles.cardText}>Список предметов и прогресс</Text>
      </Pressable>

      <Pressable style={styles.card}>
        <Text style={styles.cardTitle}>📝 Задания</Text>
        <Text style={styles.cardText}>Домашние задания и дедлайны</Text>
      </Pressable>

      <Pressable style={styles.card}>
        <Text style={styles.cardTitle}>🤖 ИИ-помощник</Text>
        <Text style={styles.cardText}>Задать вопрос по предмету</Text>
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
