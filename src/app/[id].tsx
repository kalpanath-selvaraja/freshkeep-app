import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { useItems } from '../hooks/useItems';
import { daysLeft, getStatus } from '../utils/itemStatus';
import { formatFull, fromYMD } from '../utils/date';
import { CATEGORY_ICONS } from '../constants/categoryIcons';
import { TONES, toneFor } from '../constants/tone';
import { COLORS } from '../constants/theme';

// decide the text and colors for the status badge
function getStatusBadge(status: string) {
  if (status === 'expired') {
    return {
      label: 'Expired',
      backgroundColor: COLORS.expiredBg,
      textColor: COLORS.danger,
    };
  }

  if (status === 'used') {
    return {
      label: 'Consumed',
      backgroundColor: COLORS.locked,
      textColor: COLORS.textMuted,
    };
  }

  // Default when status is 'active'
  return {
    label: 'Active',
    backgroundColor: COLORS.laterBg,
    textColor: COLORS.brandGreen,
  };
}

// format "1 day" vs "2 days"
function formatDays(count: number) {
  if (count === 1) {
    return '1 day';
  }
  return `${count} days`;
}

// decide what text appears inside the big countdown card
function getCountdownText(isUsed: boolean, daysRemaining: number) {
  if (isUsed) {
    return {
      label: 'STATUS',
      value: 'Consumed',
    };
  }

  if (daysRemaining < 0) {
    // Convert negative days  into a positive number 
    const daysPast = Math.abs(daysRemaining);
    return {
      label: 'EXPIRED',
      value: `${formatDays(daysPast)} ago`,
    };
  }

  if (daysRemaining === 0) {
    return {
      label: 'EXPIRES IN',
      value: 'Today',
    };
  }

  return {
    label: 'EXPIRES IN',
    value: formatDays(daysRemaining),
  };
}

export default function ItemDetailsScreen() {
  const router = useRouter();

  // Read the item ID from the URL
  const { id } = useLocalSearchParams<{ id: string }>();

  const { items, remove, markItemUsed } = useItems();
  const [isBusy, setIsBusy] = useState(false);

  // Find the item whose id matches the id in the URL
  const item = items.find((currentItem) => currentItem.id === id);

  if (!item) {
    if (isBusy) {
      return null;
    }

    return (
      <SafeAreaView style={styles.screen}>
        <View style={styles.centeredContainer}>
          <Text style={styles.messageText}>Item not found.</Text>

          <Pressable style={styles.secondaryButton} onPress={() => router.back()}>
            <Text style={styles.secondaryButtonText}>Go back</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  // Calculate status, colors, and countdown text for this item
  const daysRemaining = daysLeft(item.expiryDate);
  const status = getStatus(item);
  const isUsed = status === 'used';

  const cardTone = isUsed ? TONES.later : toneFor(daysRemaining);
  const statusBadge = getStatusBadge(status);
  const countdown = getCountdownText(isUsed, daysRemaining);
  const formattedExpiryDate = formatFull(fromYMD(item.expiryDate));

  // Navigation and button handlers
  const handleGoBack = () => {
    router.back();
  };

  const handleEdit = () => {
    router.push({
      pathname: '/newitem',
      params: { id: item.id },
    });
  };

  const handleMarkAsConsumed = async () => {
    setIsBusy(true);

    try {
      await markItemUsed(item.id);
      router.back();
    } catch {
      Alert.alert('Could not update', 'Check your connection and try again.');
      setIsBusy(false);
    }
  };

  const handleDelete = () => {
    // Ask the user to confirm before permanently deleting
    Alert.alert(
      'Delete this item?',
      `"${item.name}" will be removed permanently.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            setIsBusy(true);

            try {
              await remove(item.id);
              router.back();
            } catch {
              Alert.alert('Could not delete', 'Check your connection and try again.');
              setIsBusy(false);
            }
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.screen}>
      {/* Top Navigation Header */}
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={handleGoBack}>
          <Ionicons name="chevron-back" size={22} color={COLORS.title} />
        </Pressable>

        <Text style={styles.pageTitle}>Item details</Text>
      </View>

      <View style={styles.body}>
        {/* Item Name & Category Icon Card */}
        <View style={styles.card}>
          <View style={[styles.iconTile, { backgroundColor: cardTone.bg }]}>
            <Ionicons
              name={CATEGORY_ICONS[item.category]}
              size={34}
              color={cardTone.fg}
            />
          </View>

          <View style={styles.nameBlock}>
            <Text style={styles.itemName} numberOfLines={2}>
              {item.name}
            </Text>

            {item.brand ? (
              <Text style={styles.itemBrand}>{item.brand}</Text>
            ) : null}
          </View>
        </View>

        {/* Big Expiry Countdown Card */}
        <View style={[styles.countdownCard, { backgroundColor: cardTone.bg }]}>
          <Text style={[styles.countdownLabel, { color: cardTone.fg }]}>
            {countdown.label}
          </Text>

          <Text style={[styles.countdownValue, { color: cardTone.fg }]}>
            {countdown.value}
          </Text>

          <Text style={[styles.countdownDate, { color: cardTone.fg }]}>
            {formattedExpiryDate}
          </Text>
        </View>

        {/* Barcode & Current Status Card */}
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Barcode</Text>
            <Text style={styles.infoValue}>{item.barcode ?? '—'}</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Status</Text>
            <View style={[styles.statusPill, { backgroundColor: statusBadge.backgroundColor }]}>
              <Text style={[styles.statusPillText, { color: statusBadge.textColor }]}>
                {statusBadge.label}
              </Text>
            </View>
          </View>
        </View>


        <View style={styles.spacer} />

        
        {!isUsed && (
          <Pressable
            style={[styles.primaryButton, isBusy && styles.disabled]}
            onPress={handleMarkAsConsumed}
            disabled={isBusy}
          >
            <Ionicons name="checkmark" size={24} color={COLORS.title} />
            <Text style={styles.primaryButtonText}>Mark as consumed</Text>
          </Pressable>
        )}

        {/* Edit & Delete Buttons */}
        <View style={styles.buttonRow}>
          <Pressable
            style={[styles.secondaryButton, styles.flexOne, isBusy && styles.disabled]}
            onPress={handleEdit}
            disabled={isBusy}
          >
            <Ionicons name="pencil-outline" size={20} color={COLORS.title} />
            <Text style={styles.secondaryButtonText}>Edit</Text>
          </Pressable>

          <Pressable
            style={[styles.secondaryButton, styles.flexOne, isBusy && styles.disabled]}
            onPress={handleDelete}
            disabled={isBusy}
          >
            <Ionicons name="trash-outline" size={20} color={COLORS.danger} />
            <Text style={[styles.secondaryButtonText, { color: COLORS.danger }]}>
              Delete
            </Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  centeredContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
  },
  messageText: {
    fontSize: 17,
    color: COLORS.title,
  },


  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
  },
  pageTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.title,
  },


  body: {
    flex: 1,
    padding: 20,
    gap: 14,
  },
  spacer: {
    flex: 1,
  },

  // Item header card
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    padding: 16,
    borderRadius: 28,
    backgroundColor: COLORS.surface,
  },
  iconTile: {
    width: 72,
    height: 72,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nameBlock: {
    flex: 1,
  },
  itemName: {
    fontSize: 26,
    fontWeight: '800',
    color: COLORS.title,
  },
  itemBrand: {
    fontSize: 16,
    color: COLORS.textMuted,
    marginTop: 2,
  },


  countdownCard: {
    padding: 24,
    borderRadius: 28,
  },
  countdownLabel: {
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  countdownValue: {
    fontSize: 48,
    fontWeight: '800',
    marginTop: 4,
  },
  countdownDate: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 4,
  },

  
  infoCard: {
    padding: 16,
    borderRadius: 28,
    backgroundColor: COLORS.surface,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  infoLabel: {
    fontSize: 16,
    color: COLORS.textMuted,
  },
  infoValue: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.title,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
  },
  statusPill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 999,
  },
  statusPillText: {
    fontSize: 15,
    fontWeight: '700',
  },

  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    height: 56,
    borderRadius: 24,
    backgroundColor: COLORS.primary,
  },
  primaryButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.title,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
  },
  flexOne: {
    flex: 1,
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 56,
    paddingHorizontal: 24,
    borderRadius: 24,
    backgroundColor: COLORS.surface,
    borderWidth: 1.5,
    borderColor: COLORS.border,
  },
  secondaryButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.title,
  },
  disabled: {
    opacity: 0.5,
  },
});