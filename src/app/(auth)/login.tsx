import { Ionicons } from "@expo/vector-icons"
import { router } from "expo-router"
import { useState } from "react"
import {
  Alert,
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
import { z } from "zod"
import { login, resetPassword } from "../../services/auth.service"
import { loginSchema } from "../../utils/schemas"


export default function LoginScreen() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [errors, setErrors] = useState<{    email?: string , password?: string , form?: string}>({})
  const [submitting, setSubmitting] = useState(false)

  const handleLogin = async () => {
    const result = loginSchema.safeParse({ email: email.trim(), password })

    if (!result.success) {
      const { fieldErrors } = z.flattenError(result.error)
      setErrors({
        email: fieldErrors.email?.[0],
        password: fieldErrors.password?.[0],
      })
      return
    }

    setErrors({})
    setSubmitting(true)
    try {
      await login(email.trim(), password)
      router.replace("/home")
    } catch (error: any) {

      console.log("LOGIN ERROR:", error?.code, error?.message)

      if (error?.code === "auth/invalid-credential") {
        setErrors({ form: "Wrong email or password." })
      } else if (error?.code === "auth/network-request-failed") {
        setErrors({ form: "No internet connection." })
      } else {
        setErrors({ form: "Something went wrong. Try again." })
      }
    } finally {
      setSubmitting(false)
    }
  }




  // Add this handler inside your Login screen component:
  const handleForgotPassword = async () => {

    if (!email.trim()) {
      Alert.alert(
        "Email Required",
        "Please enter your email address in the box above first, then tap Forgot Password."
      );
      return;
    }

    try {
      await resetPassword(email);
      
      Alert.alert(
        "Check Your Email",
        `If an account exists for ${email.trim()}, a password reset link has been sent. Check your inbox and spam folder.`
      );
    } catch (error: any) {
      let message = "Failed to send reset email. Please try again.";
      
      if (error?.code === "auth/invalid-email") {
        
        message = "Please enter a valid email address.";
    
      } else if (error?.code === "auth/too-many-requests") {
    
        message = "Too many requests. Please wait a few minutes and try again.";
    
      }
      Alert.alert("Password Reset Error", message);
    }
  };

  return (
    <KeyboardAvoidingView 
      style={styles.page}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>

        <Pressable style={styles.content} onPress={Keyboard.dismiss}>

          {/* rings in top right */}
          <View style={styles.outerRing} pointerEvents="none">
            <View style={styles.innerRing} />
          </View>

          {/* Top section */}
          <View style={styles.topSection}>
            <View style={styles.iconBox}>
              <Ionicons name="leaf-outline" size={26} color="#4e8664" />
            </View>

            <Text style={styles.heroTitle}>FreshKeep</Text>
            <Text style={styles.heroSubtitle}>
              {"Know what is expiring\nbefore it does."}
            </Text>
          </View>

          {/* Login Card */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Welcome back</Text>
            <Text style={styles.cardSubtitle}>Log in to see your items.</Text>

            <Text style={styles.label}>Email</Text>
            <View style={styles.inputWrapper}>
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
            {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}

            <Text style={[styles.label, styles.passwordLabel]}>Password</Text>
            <View style={styles.inputWrapper}>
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

            {errors.password && (
              <Text style={styles.errorText}>{errors.password}</Text>
            )}

            <Pressable
              accessibilityRole="button"
              style={styles.forgotLink}
              onPress={handleForgotPassword}
            >
              <Text style={styles.forgotLinkText}>Forgot Password?</Text>
            </Pressable>


            {errors.form && (
              <Text style={[styles.errorText, { marginTop: 16 }]}>
                {errors.form}
              </Text>
            )}

            

            <Pressable
              accessibilityRole="button"
              style={[styles.loginButton, submitting && styles.loginButtonDisabled]}
              onPress={handleLogin}
              disabled={submitting}
            >
              <Text style={styles.loginButtonText}>
                {submitting ? "Logging in..." : "Log in"}
              </Text>
            </Pressable>

            <Pressable
              accessibilityRole="button"
              style={styles.signupLink}
              onPress={() => router.push("/signup")}
            >
              <Text style={styles.signupLinkText}>New here? Create an account</Text>
            </Pressable>
          </View>

        </Pressable>

      </ScrollView>
      
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: "#2F4A2B",
  },
  outerRing: {
    position: "absolute",
    width: 160,
    height: 160,
    borderWidth: 1.5,
    borderColor: "#FDBA4D",
    borderRadius: 80,
    alignItems: "center",
    justifyContent: "center",
    top: -36,
    right: -36,
  },
  innerRing: {
    width: 112,
    height: 112,
    borderRadius: 56,
    borderWidth: 1.5,
    borderColor: "#FDBA4D",
  },
  iconBox: {
    width: 56,
    height: 56,
    backgroundColor: "#FDBA4D",
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  topSection: {
    paddingTop: 76,
    paddingBottom: 36,
    paddingHorizontal: 28,
  },
  heroTitle: {
    fontSize: 38,
    fontWeight: "800",
    color: "#FFFFFF",
    letterSpacing: -0.8,
    marginTop: 22,
  },
  heroSubtitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  card: {
    flex: 1,
    backgroundColor: "#FAF8F0",
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingHorizontal: 24,
    paddingTop: 32,
  },
  cardTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: "#1B2118",
  },
  cardSubtitle: {
    marginTop: 4,
    marginBottom: 24,
    fontSize: 18,
    color: "#6B7065",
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
  input: {
    flex: 1,
    fontSize: 15,
    color: "#1B2118",
  },
  errorText: {
    color: "#B3261E",
    fontSize: 12,
    marginTop: 6,
  },
  loginButton: {
    marginTop: 24,
    height: 54,
    borderRadius: 16,
    backgroundColor: "#FDBA4D",
    alignItems: "center",
    justifyContent: "center",
  },
  loginButtonDisabled: {
    opacity: 0.6,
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
  scrollContent: {
  flexGrow: 1,
  },
  content: {
    flex: 1,
  },

  forgotLink: {
    alignSelf: "flex-end",
    marginTop: 10,
  },
  forgotLinkText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#2F4A2B",
  },


})