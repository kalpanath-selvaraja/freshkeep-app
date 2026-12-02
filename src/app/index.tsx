import { Ionicons } from "@expo/vector-icons"
import { Stack, router } from "expo-router"
import { useState } from "react"
import {  Pressable, StyleSheet,  Text,  TextInput,  View,} from "react-native"

export default function Index() {

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  
  
  return (
    <View style={styles.page}>
      <Stack.Screen options={{ headerShown: false }} />

      {/* rings in top right */}
      <View style={styles.outerRing} pointerEvents="none">
        <View  style={styles.innerRing}/>
      </View>

      {/* Top section */}
      <View style={styles.topSection}>
        <View style={styles.iconBox}>
          <Ionicons name="leaf-outline" size={26} color="#4e8664" />
        </View>

        <Text style={styles.heroTitle}>KeepFresh</Text>
        <Text style={styles.heroSubtitle}>
          {"Know what is expiring\nbefore it does."}
        </Text>
      </View>


      {/* Login Card */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Welcome Come Back</Text>
        <Text style={styles.cardSubtitle}>Log in to see Your items.</Text>

        <Text style={styles.label}> Email</Text>

        <View style={[styles.inputWrapper]}>
          <Ionicons name="mail-outline" size={20} color="#2F352B" />
          <TextInput
            style={styles.input}
            placeholder="you@example.com"
            placeholderTextColor="#7A7E74"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />
        </View>

        <Text style={[styles.label, styles.passwordLabel]}>Password</Text>

        <View style={[styles.inputWrapper]}>

          <Ionicons name="lock-closed-outline" size={20} color="#2F352B" />
          <TextInput
            style={styles.input}
            placeholder="Your password"
            placeholderTextColor="#7A7E74"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
        </View>

        <Pressable
          accessibilityRole="button"
          style={styles.loginButton}
          onPress={() => router.push("/home")}
        >
          <Text style={styles.loginButtonText}>Log in</Text>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          style={styles.signupLink}
          onPress={() => router.push("/signup")}
        >
          <Text style={styles.signupLinkText}>
            New here? Create an account
          </Text>
        </Pressable>
      </View>

    </View>
  )
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: "#2F4A2B",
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
    color: "#FFFFFF",
  },

  // Login Card

  card: {
    flex: 1,
    backgroundColor: "#FAF8F0",
    borderTopLeftRadius:32,
    borderTopRightRadius:32,
    paddingHorizontal:24,
    paddingTop:32
  },

  cardTitle: {
    fontSize:28,
    fontWeight:"800",
    color: "#1B2118"
  },
  cardSubtitle: {
    marginTop:4,
    marginBottom:24,
    fontSize:18,
    color: "#6B7065"
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: "#555B50",
    marginBottom: 8,
  },
  passwordLabel: {
    marginTop: 16,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    height: 52,
    paddingHorizontal: 14,
    gap: 10,
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: "#E3E1D8",
  },
  inputWrapperFocused: {
    borderColor: "#2F4A2B",
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: "#1B2118",
  },
  loginButton: {
    marginTop: 24,
    height: 54,
    borderRadius: 16,
    backgroundColor: "#FDBA4D",
    alignItems: "center",
    justifyContent: "center",
  },
  loginButtonText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1B2118",
  },
  signupLink: {
    marginTop: 20,
    alignItems: "center",
  },
  signupLinkText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#2F4A2B",
  },


  
})