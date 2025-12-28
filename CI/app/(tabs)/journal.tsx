import { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { apiFetch } from '@/lib/api';
import { Ionicons } from '@expo/vector-icons';

interface WeeklyScore {
  week_no: number;
  score: number;
}

interface Grade {
  offering_id: number;
  course_name: string;
  rk1: number;
  rk2: number;
  final_exam: number;
  total_score: number;
  weekly?: WeeklyScore[];
}

export default function JournalScreen() {
  const [grades, setGrades] = useState<Grade[]>([]);
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      // Загружаем основные оценки и недельные баллы параллельно
      const [mainGrades, weeklyData] = await Promise.all([
        apiFetch("/me/grades"),
        apiFetch("/me/grades/weekly")
      ]);

      // Группируем недельные баллы по курсам
      const combined = mainGrades.map((g: Grade) => ({
        ...g,
        weekly: weeklyData.filter((w: any) => w.offering_id === g.offering_id)
      }));

      setGrades(combined);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const toggleExpand = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  if (loading) return <ActivityIndicator style={styles.loader} color="#4DA3FF" />;

  return (
    <SafeAreaView style={styles.safe}>
      <Text style={styles.title}>Мой Журнал</Text>
      <FlatList
        data={grades}
        keyExtractor={(item) => item.offering_id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <TouchableOpacity 
              style={styles.cardHeader} 
              onPress={() => toggleExpand(item.offering_id)}
            >
              <View style={{ flex: 1 }}>
                <Text style={styles.courseName}>{item.course_name}</Text>
                <Text style={styles.tapHint}>Нажми, чтобы увидеть недели</Text>
              </View>
              <Ionicons 
                name={expandedId === item.offering_id ? "chevron-up" : "chevron-down"} 
                size={20} color="#888" 
              />
            </TouchableOpacity>

            <View style={styles.mainScores}>
               <View style={styles.scoreItem}><Text style={styles.label}>РК1</Text><Text style={styles.val}>{item.rk1}</Text></View>
               <View style={styles.scoreItem}><Text style={styles.label}>РК2</Text><Text style={styles.val}>{item.rk2}</Text></View>
               <View style={styles.scoreItem}><Text style={styles.label}>Финал</Text><Text style={styles.val}>{item.final_exam}</Text></View>
               <View style={[styles.scoreItem, styles.totalItem]}><Text style={styles.label}>Итог</Text><Text style={styles.totalVal}>{item.total_score.toFixed(1)}</Text></View>
            </View>

            {expandedId === item.offering_id && (
              <View style={styles.weeklyList}>
                <View style={styles.weeklyHeader}>
                  <Text style={styles.weeklyTitle}>Баллы по неделям</Text>
                </View>
                {item.weekly?.map((w) => (
                  <View key={w.week_no} style={styles.weekRow}>
                    <Text style={styles.weekText}>Неделя {w.week_no}</Text>
                    <View style={styles.weekBadge}>
                       <Text style={styles.weekScore}>{w.score}</Text>
                    </View>
                  </View>
                ))}
              </View>
            )}
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0B0B0F', padding: 16 },
  loader: { flex: 1, backgroundColor: '#0B0B0F', justifyContent: 'center' },
  title: { color: '#fff', fontSize: 24, fontWeight: '800', marginBottom: 20 },
  card: { backgroundColor: '#16161E', borderRadius: 16, marginBottom: 12, overflow: 'hidden', borderWidth: 1, borderColor: '#222' },
  cardHeader: { padding: 16, flexDirection: 'row', alignItems: 'center' },
  courseName: { color: '#fff', fontSize: 16, fontWeight: '700' },
  tapHint: { color: '#555', fontSize: 11, marginTop: 2 },
  mainScores: { flexDirection: 'row', justifyContent: 'space-around', paddingBottom: 16, borderBottomWidth: 1, borderBottomColor: '#222' },
  scoreItem: { alignItems: 'center' },
  label: { color: '#888', fontSize: 10, marginBottom: 4 },
  val: { color: '#fff', fontSize: 15, fontWeight: '600' },
  totalItem: { borderLeftWidth: 1, borderLeftColor: '#333', paddingLeft: 12 },
  totalVal: { color: '#4DA3FF', fontSize: 16, fontWeight: '800' },
  weeklyList: { backgroundColor: '#0F0F16', padding: 16 },
  weeklyHeader: { marginBottom: 12 },
  weeklyTitle: { color: '#888', fontSize: 12, fontWeight: '600', textTransform: 'uppercase' },
  weekRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  weekText: { color: '#aaa', fontSize: 14 },
  weekBadge: { backgroundColor: '#222', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  weekScore: { color: '#fff', fontSize: 13, fontWeight: '700' }
});