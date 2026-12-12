import { MaterialIcons } from "@expo/vector-icons"
import { Tabs } from "expo-router"
import { Pressable } from "react-native"

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ 
      headerShown: false,
      tabBarButton: ({ref, ...props}) => (
        <Pressable
            {...props}
            android_ripple={undefined}
            style={({ pressed }) => [
              props.style,
              { opacity: pressed ? 0.7 : 1 },
            ]}
          />
        )


    }}>
      <Tabs.Screen 
      name="home"
      options={{
         title: "Home",
         tabBarIcon: ({color, focused , size}) => (
          <MaterialIcons 
            name={focused? "home" : "home"}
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