import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function AnalysisScreen() {
  const router = useRouter();

  const handleAnalysis = (type: string) => {
    if (type === 'grades') {
      // Переходим в чат и передаем начальное сообщение для ИИ
      router.push({
        pathname: '/(tabs)/ai',
        params: { initialMessage: 'Проведи подробный анализ моих оценок: какая у меня динамика и на что стоит обратить внимание?' }
      });
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Умный анализ</Text>
        <Text style={styles.subtitle}>Выберите категорию для глубокого разбора вашей успеваемости ассистентом</Text>

        <Pressable style={styles.card} onPress={() => handleAnalysis('grades')}>
          <View style={[styles.iconBox, { backgroundColor: '#4DA3FF' }]}>
            <Ionicons name="stats-chart" size={24} color="white" />
          </View>
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>Анализ успеваемости</Text>
            <Text style={styles.cardDesc}>Разбор РК1, РК2 и прогноз итоговой оценки</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#555" />
        </Pressable>

        <Pressable style={[styles.card, styles.disabledCard]}>
          <View style={[styles.iconBox, { backgroundColor: '#FF6B6B' }]}>
            <Ionicons name="time" size={24} color="white" />
          </View>
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>Анализ посещаемости</Text>
            <Text style={styles.cardDesc}>Скоро: связь пропусков с баллами</Text>
          </View>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0B0B0F' },
  container: { padding: 20 },
  title: { fontSize: 28, fontWeight: '800', color: '#fff', marginBottom: 8 },
  subtitle: { fontSize: 14, color: '#888', marginBottom: 24 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#16161E',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)'
  },
  disabledCard: { opacity: 0.5 },
  iconBox: { width: 48, height: 48, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  cardContent: { flex: 1 },
  cardTitle: { color: '#fff', fontSize: 16, fontWeight: '700', marginBottom: 4 },
  cardDesc: { color: '#888', fontSize: 12 },
});