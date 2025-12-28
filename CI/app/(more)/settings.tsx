import { View, Text } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function SettingsScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#0B0B0F' }}>
      <View style={{ padding: 20 }}>
        <Text style={{ color: '#fff', fontSize: 18 }}>Новости</Text>
      </View>
    </SafeAreaView>
  )
}
