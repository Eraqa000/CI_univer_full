import { useEffect, useState } from 'react';
import { View, Text, SectionList, StyleSheet, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { apiFetch } from '@/lib/api';

interface ScheduleItem {
  meeting_id: number;
  day_of_week: number;
  start_time: string;
  end_time: string;
  course_name: string;
  instructor_name: string;
  room_code: string;
  building: string;
}

const DAYS = ["", "Понедельник", "Вторник", "Среда", "Четверг", "Пятница", "Суббота", "Воскресенье"];

export default function ScheduleScreen() {
  const [sections, setSections] = useState<{ title: string; data: ScheduleItem[] }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch("/me/schedule")
      .then((data: ScheduleItem[]) => {
        // Группировка данных по дням недели
        const grouped = data.reduce((acc, item) => {
          const dayName = DAYS[item.day_of_week];
          const section = acc.find(s => s.title === dayName);
          if (section) {
            section.data.push(item);
          } else {
            acc.push({ title: dayName, data: [item] });
          }
          return acc;
        }, [] as { title: string; data: ScheduleItem[] }[]);
        
        setSections(grouped);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <ActivityIndicator style={styles.loader} color="#4DA3FF" />;

  return (
    <SafeAreaView style={styles.safe}>
      <Text style={styles.header}>Расписание</Text>
      <SectionList
        sections={sections}
        keyExtractor={(item) => item.meeting_id.toString()}
        stickySectionHeadersEnabled={false}
        renderSectionHeader={({ section: { title } }) => (
          <Text style={styles.dayTitle}>{title}</Text>
        )}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.timeColumn}>
              <Text style={styles.timeText}>{item.start_time.slice(0, 5)}</Text>
              <View style={styles.timeDivider} />
              <Text style={styles.timeText}>{item.end_time.slice(0, 5)}</Text>
            </View>
            
            <View style={styles.infoColumn}>
              <Text style={styles.courseName}>{item.course_name}</Text>
              <Text style={styles.instructor}>{item.instructor_name}</Text>
              <View style={styles.locationTag}>
                <Text style={styles.locationText}>
                  📍 {item.building}, каб. {item.room_code}
                </Text>
              </View>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0B0B0F', paddingHorizontal: 16 },
  loader: { flex: 1, backgroundColor: '#0B0B0F', justifyContent: 'center' },
  header: { color: '#fff', fontSize: 26, fontWeight: '800', marginVertical: 20 },
  dayTitle: { color: '#4DA3FF', fontSize: 18, fontWeight: '700', marginTop: 20, marginBottom: 10 },
  card: { 
    flexDirection: 'row', 
    backgroundColor: '#16161E', 
    borderRadius: 14, 
    padding: 14, 
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#4DA3FF'
  },
  timeColumn: { justifyContent: 'center', alignItems: 'center', width: 60, marginRight: 15 },
  timeText: { color: '#fff', fontSize: 14, fontWeight: '600' },
  timeDivider: { height: 10, width: 1, backgroundColor: '#333', marginVertical: 2 },
  infoColumn: { flex: 1, gap: 4 },
  courseName: { color: '#fff', fontSize: 16, fontWeight: '700' },
  instructor: { color: '#888', fontSize: 13 },
  locationTag: { alignSelf: 'flex-start', marginTop: 4 },
  locationText: { color: '#aaa', fontSize: 12 },
});