import { View, Text, StyleSheet, Button } from 'react-native'
import { useRouter } from 'expo-router'
import { useAuth } from '../providers/AuthProvider'

export function ProtectedLayout({
  title,
  subtitle,
  children,
}: {
  title: string
  subtitle?: string
  children?: React.ReactNode
}) {
  const router = useRouter()
  const { signOut, user } = useAuth()

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
        {user?.email && <Text style={styles.email}>{user.email}</Text>}
      </View>

      <View style={styles.content}>{children}</View>

      <Button
        title="Logout"
        onPress={async () => {
          await signOut()
          router.replace('/login')
        }}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#0B0B0F' },
  header: { marginBottom: 20 },
  title: { fontSize: 24, fontWeight: '800', color: '#fff' },
  subtitle: { color: '#aaa', marginTop: 4 },
  email: { color: '#666', marginTop: 6 },
  content: { flex: 1, gap: 12 },
})
