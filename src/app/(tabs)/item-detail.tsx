import { COLORS } from "@/constants/theme"
import { Ionicons } from "@expo/vector-icons"
import { router, Stack } from "expo-router"
import { Pressable, StyleSheet, Text, View } from "react-native"

export default function ItemDetailScreen() {
  return (
    <View style={styles.page}>
      <Stack.Screen options={{ headerShown: false }} />

      {/* Top Header */}
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go back"
          style={styles.backButton}
          onPress={() => (router.canGoBack() ? router.back() : router.replace("/home"))}
        >
          <Ionicons name="chevron-back" size={22} color="#1B2118" />
        </Pressable>
        <Text style={styles.headerTitle}>Item details</Text>
      </View>

      {/* Item Summary Card */}
      <View style={styles.itemCard}>
        <View style={styles.itemIconBox}>
          <Ionicons name="pint-outline" size={28} color={COLORS.expire} />
        </View>
        <View>
          <Text style={styles.itemName}>Yoghurt cup</Text>
          <Text style={styles.itemBrand}>Brand</Text>
        </View>
      </View>

      {/* Expiry Countdown Card */}
      <View style={styles.expiryCard}>
        <Text style={styles.expiryKicker}>EXPIRES IN</Text>
        <Text style={styles.expiryValue}>1 day</Text>
        <Text style={styles.expiryDate}>Wed, 2 Dec 2026</Text>
      </View>

      {/* Metadata Card */}
      <View style={styles.metaCard}>
        <View style={styles.metaRow}>
          <Text style={styles.metaLabel}>Barcode</Text>
          <Text style={styles.metaValue}>4791234567890</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.metaRow}>
          <Text style={styles.metaLabel}>Status</Text>
          <View style={styles.activeBadge}>
            <Text style={styles.activeBadgeText}>Active</Text>
          </View>
        </View>
      </View>

      {/* Bottom Action Buttons */}
      <View style={styles.actions}>
        <Pressable
          accessibilityRole="button"
          style={styles.consumedButton}
          onPress={() => router.replace("/home")}
        >
          <Ionicons name="checkmark" size={20} color="#1B2118" />
          <Text style={styles.consumedButtonText}>Mark as consumed</Text>
        </Pressable>

        <View style={styles.secondaryRow}>
          <Pressable
            accessibilityRole="button"
            style={styles.secondaryButton}
            onPress={() => router.push("/new-item")}
          >
            <Ionicons name="pencil-outline" size={18} color="#1B2118" />
            <Text style={styles.editText}>Edit</Text>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            style={styles.secondaryButton}
            onPress={() => router.replace("/home")}
          >
            <Ionicons name="trash-outline" size={18} color="#B82921" />
            <Text style={styles.deleteText}>Delete</Text>
          </Pressable>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: "#FAF8F0",
    paddingTop: 62,
    paddingHorizontal: 20,
    paddingBottom: 28,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    marginBottom: 20,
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
  headerTitle: {
    fontSize: 24,
    fontWeight: "800",
    color: "#1B2118",
  },
  itemCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 16,
    gap: 16,
    shadowColor: "#1B2118",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  itemIconBox: {
    width: 60,
    height: 60,
    borderRadius: 18,
    backgroundColor: "#FCE8BC",
    alignItems: "center",
    justifyContent: "center",
  },
  itemName: {
    fontSize: 20,
    fontWeight: "800",
    color: "#1B2118",
  },
  itemBrand: {
    marginTop: 2,
    fontSize: 14,
    color: "#6B7065",
  },
  expiryCard: {
    marginTop: 14,
    backgroundColor: "#FCE8BC",
    borderRadius: 22,
    padding: 22,
  },
  expiryKicker: {
    fontSize: 11,
    fontWeight: "700",
    color: COLORS.expire,
    letterSpacing: 0.8,
  },
  expiryValue: {
    marginTop: 6,
    marginBottom: 4,
    fontSize: 42,
    lineHeight: 46,
    fontWeight: "800",
    color: COLORS.expire,
  },
  expiryDate: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.expire,
  },
  metaCard: {
    marginTop: 14,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    overflow: "hidden",
    shadowColor: "#1B2118",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18,
    paddingVertical: 16,
  },
  divider: {
    height: 1,
    backgroundColor: "#F0EFE8",
  },
  metaLabel: {
    fontSize: 14,
    color: "#6B7065",
  },
  metaValue: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1B2118",
  },
  activeBadge: {
    backgroundColor: "#E4EDE0",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  activeBadgeText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#2F4A2B",
  },
  actions: {
    marginTop: "auto",
  },
  consumedButton: {
    height: 54,
    borderRadius: 16,
    backgroundColor: "#FDBA4D",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  consumedButtonText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1B2118",
  },
  secondaryRow: {
    flexDirection: "row",
    gap: 12,
    marginTop: 12,
  },
  secondaryButton: {
    flex: 1,
    height: 50,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E3E1D8",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  editText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1B2118",
  },
  deleteText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#B82921",
  },
})