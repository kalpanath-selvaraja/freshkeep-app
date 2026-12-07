import { MaterialIcons } from "@expo/vector-icons"
import {  Tabs } from "expo-router"

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen 
      name="home"
      options={{
         title: "Home",
         tabBarIcon: ({color, focused , size}) => (
          <MaterialIcons 
            name={focused? "home-work" : "home"}
            // color={color}
            size={size}
          
          />
         )
        }} 
      />


      <Tabs.Screen name="history" options={{ title: "History",tabBarIcon: ({color, focused , size}) => (
          <MaterialIcons 
            name={focused? "history" : "history"}
            // color={color}
            size={size}
          
          />
         ) }} />
      <Tabs.Screen name="settings" options={{ title: "Settings",tabBarIcon: ({color, focused , size}) => (
          <MaterialIcons 
            name={focused? "settings" : "settings"}
            // color={color}
            size={size}
          
          />
         ) }} />

    </Tabs>
  )
}