import { Text, Pressable, StyleSheet } from 'react-native'
import { ProtectedLayout } from '../../components/ProtectedLayout'
import { RoleGuard } from "../../components/RoleGuard";


export default function TeacherScreen() {
  return (
    <RoleGuard allow={["teacher", "dean"]}>
    <ProtectedLayout
      title="Teacher dashboard"
      subtitle="Управление курсами"
    >
      <Pressable style={styles.card}>
        <Text style={styles.cardTitle}>📖 Мои курсы</Text>
        <Text style={styles.cardText}>Создание и управление курсами</Text>
      </Pressable>

      <Pressable style={styles.card}>
        <Text style={styles.cardTitle}>👥 Студенты</Text>
        <Text style={styles.cardText}>Группы и списки студентов</Text>
      </Pressable>

      <Pressable style={styles.card}>
        <Text style={styles.cardTitle}>🤖 ИИ-ассистент</Text>
        <Text style={styles.cardText}>
          Проверка работ и ответы на вопросы
        </Text>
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
