import { Ionicons } from "@expo/vector-icons"
import { Stack } from "expo-router"
import {  StyleSheet,  Text,  View,} from "react-native"

export default function Index() {
  return (
    <View style={styles.page}>
      <Stack.Screen options={{ headerShown: false }} />

      {/* rings in top right */}
      <View style={styles.outerRing} pointerEvents="none">
        <View  style={styles.innerRing}/>
      </View>

      <View style={styles.topSection}>
        <View style={styles.iconBox}>
          <Ionicons name="leaf-outline" size={26} color="#4e8664" />
        </View>

        <Text style={styles.heroTitle}>KeepFresh</Text>
      </View>

    </View>
  )
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: "#c02f2f",
  },
  outerRing:{
    position: "absolute",
    width :160,
    height:160,
    borderWidth: 1.5,
    borderColor:"#FDBA4D",
    borderRadius:80,
    alignItems:"center",
    justifyContent: "center",
    top: -36,
    right: -36
  },
  innerRing: {
    width: 112,
    height: 112 ,
    borderRadius:56,
    borderWidth:1.5,
    borderColor:"#FDBA4D"
  },
  iconBox:{
    // position: "absolute"
    width:56,
    height:56,
    backgroundColor: "#FDBA4D",
    borderRadius: 18,
    alignItems: "center",
    justifyContent:"center"
  },
  topSection:{
    paddingTop:76,
    paddingBottom:36,
    paddingHorizontal: 28
  },
  heroTitle: {
    fontSize: 38,
    fontWeight: "800",
    color: "#FFFFFF",
    letterSpacing: -0.8,
   
    marginTop:22
  },
  heroSubtitle:{
    fontSize:16,
    fontWeight:"600",
  }
  
})