import { Ionicons } from "@expo/vector-icons"
import { router, Stack } from "expo-router"
import { useState } from "react"
import '../../constants/theme'
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native"
import { COLORS } from "../../constants/theme"
import { signUpSchema } from "@/utils/schemas"
import { z } from "zod"
import { register } from "@/services/auth.service"

export default function Signup() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const [focusedField, setFocusedField] = useState<
  "email" | "password" | "confirm" | null>(null)

  
  return (
    <KeyboardAvoidingView
      style={styles.keyboardView}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <Stack.Screen options={{ headerShown: false }} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Pressable style={styles.page} onPress={Keyboard.dismiss}>
          {/* Top Back Button */}
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back"
            style={styles.backButton}
            onPress={() => (router.canGoBack() ? router.back() : router.replace("/"))}
          >
            <Ionicons name="chevron-back" size={42} color={COLORS.title} />
          </Pressable>

          {/* Header */}
          <Text style={styles.title}>{"Create\naccount"}</Text>
          <Text style={styles.subtitle}>Your items stay private to you.</Text>

          {/* Email Field */}
          <Text style={styles.label}>Email</Text>
          <View
            style={[
              styles.inputWrapper,
              focusedField === "email" && styles.inputWrapperFocused,
            ]}
          >
            <Ionicons name="mail-outline" size={20} color="#2F352B" />
            <TextInput
              style={styles.input}
              placeholder="you@example.com"
              placeholderTextColor="#7A7E74"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
              onFocus={() => setFocusedField("email")}
              onBlur={() => setFocusedField(null)}
            />
          </View>

     
          {/* Password Field */}
          <Text style={[styles.label, styles.fieldSpacing]}>Password</Text>
          <View
            style={[
              styles.inputWrapper,
              focusedField === "password" && styles.inputWrapperFocused,
            ]}
          >
            <Ionicons name="lock-closed-outline" size={20} color="#2F352B" />
            <TextInput
              style={styles.input}
              placeholder="6 or more characters"
              placeholderTextColor="#7A7E74"
              secureTextEntry={!showPassword}  // This does the hiding part through the UI
              value={password}
              onChangeText={setPassword}
              onFocus={() => setFocusedField("password")}
              onBlur={() => setFocusedField(null)}
            />
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={showPassword ? "Hide password" : "Show password"}
              
              onPress={() => setShowPassword((status) => !status)}
            >
              <Ionicons
                name={showPassword ? "eye-off-outline" : "eye-outline"}
                size={20}
                color="#6B7065"
              />
            </Pressable>
          </View>

          
          {/* Confirm Password Field */}
          <Text style={[styles.label, styles.fieldSpacing]}>Confirm password</Text>
          <View
            style={[
              styles.inputWrapper,
              focusedField === "confirm" && styles.inputWrapperFocused,
            ]}
          >
            <Ionicons name="lock-closed-outline" size={20} color="#2F352B" />
            <TextInput
              style={styles.input}
              placeholder="Repeat password"
              placeholderTextColor="#7A7E74"
              secureTextEntry={!showConfirmPassword}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              onFocus={() => setFocusedField("confirm")}
              onBlur={() => setFocusedField(null)}
            />
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
              
              onPress={() => setShowConfirmPassword((prev) => !prev)}
            >
              <Ionicons
                name={showConfirmPassword ? "eye-off-outline" : "eye-outline"}
                size={20}
                color="#6B7065"
              />
            </Pressable>
          </View>
        

          {/* Primary Action Button */}
          <Pressable
            accessibilityRole="button"
            style={styles.createButton}
          >
            <Text style={styles.createButtonText}>
              Create account
            </Text>
          </Pressable>

          {/* Footer Login Link */}
          <Pressable
            accessibilityRole="button"
            style={styles.loginLink}
            onPress={() => (router.canGoBack() ? router.back() : router.replace("/"))}
          >
            <Text style={styles.loginLinkText}>Have an account? Log in</Text>
          </Pressable>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  keyboardView: {
    flex: 1,
    backgroundColor: "#FAF8F0",
  },
  scrollContent: {
    flexGrow: 1,
  },
  page: {
    flex: 1,
    paddingTop: 64,
    paddingBottom: 40,
    paddingHorizontal: 24,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  title: {
    marginTop: 24,
    fontSize: 36,
    lineHeight: 40,
    fontWeight: "800",
    color: COLORS.title,
    letterSpacing: -0.8,
  },
  subtitle: {
    marginTop: 8,
    marginBottom: 24,
    fontSize: 15,
    color: "#6B7065",
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: "#555B50",
    marginBottom: 8,
  },
  fieldSpacing: {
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
    color: COLORS.title,
  },
  createButton: {
    marginTop: 26,
    height: 54,
    borderRadius: 16,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  createButtonText: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.title
  },
  loginLink: {
    marginTop: 22,
    alignItems: "center",
  },
  loginLinkText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#2F4A2B",
  }
})