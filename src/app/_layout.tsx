import { Stack } from "expo-router"
import { AuthProvider } from "../context/AuthContext"
import { SettingsProvider } from "@/context/SettingsContext"
import { ItemProvider } from "@/context/ItemContext"

export default function RootLayout() {
  return (
    <AuthProvider>
      <SettingsProvider>
        <ItemProvider>
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" />
            <Stack.Screen name="(tabs)" />
          </Stack>
        </ItemProvider>
      </SettingsProvider>
    </AuthProvider>
  )
}