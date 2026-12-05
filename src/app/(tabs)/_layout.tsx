import { Tabs } from "expo-router"

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="home" options={{ title: "Home" }} />
      <Tabs.Screen name="item-detail" options={{ title: "Item Deatil" }} />
      <Tabs.Screen name="newitem" options={{ title: "Home" }} />
      <Tabs.Screen name="scan" options={{ title: "Home" }} />
      {/* <Tabs.Screen name="" options={{ title: "Home" }} /> */}
      {/* <Tabs.Screen name="" options={{ title: "Home" }} /> */}
    </Tabs>
  )
}