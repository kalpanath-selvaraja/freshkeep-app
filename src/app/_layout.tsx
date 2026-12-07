import { Stack } from "expo-router"
import { AuthProvider } from "../context/AuthContext"
import { ItemProvider } from "@/context/ItemContext"


export default function RootLayout() {
  return (
    <AuthProvider>
      <ItemProvider>
        <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(tabs)" />
      </Stack>
      </ItemProvider>
      
    </AuthProvider>
  )
}