import { Tabs } from 'expo-router'
import { View, Text } from 'react-native'

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#0B0B0F',
          borderTopColor: 'rgba(255,255,255,0.12)',
        },
        tabBarActiveTintColor: '#4DA3FF',
        tabBarInactiveTintColor: '#888',
      }}
    >
      <Tabs.Screen name="news" options={{ title: 'Новости' }} />
      <Tabs.Screen name="schedule" options={{ title: 'Расписание' }} />
      <Tabs.Screen name="journal" options={{ title: 'Журнал' }} />
      <Tabs.Screen name="ai" options={{ title: 'AI' }} />
      <Tabs.Screen name="more" options={{ title: 'Ещё' }} />
    </Tabs>
  )
}
