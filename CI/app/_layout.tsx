import { DarkTheme, DefaultTheme, ThemeProvider } from "@react-navigation/native"
import { Stack } from "expo-router"
import { StatusBar } from "expo-status-bar"
import "react-native-reanimated"
import { useColorScheme } from "@/hooks/use-color-scheme"

import { AuthProvider } from "../providers/AuthProvider"
import { RoleProvider } from "../providers/RoleProvider"

export const unstable_settings = {
  anchor: "(tabs)",
}

export default function RootLayout() {
  const colorScheme = useColorScheme()

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <AuthProvider>
        <RoleProvider>
          {/* ✅ Stack — ТОЛЬКО Screen */}
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" />
            <Stack.Screen name="login" />
            <Stack.Screen name="modal" />
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="(protected)" />
            <Stack.Screen name="(more)" />
          </Stack>

          {/* ✅ ВНЕ Stack */}
          <StatusBar style="auto" />
        </RoleProvider>
      </AuthProvider>
    </ThemeProvider>
  )
}
