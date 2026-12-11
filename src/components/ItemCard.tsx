import { memo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { Item } from '../types/item';
import { daysLeft } from '../utils/itemStatus';
import { formatShort, fromYMD } from '../utils/date';
import { CATEGORY_ICONS } from '../constants/categoryIcons';
import { toneFor } from '../constants/tone';
import { COLORS } from '../constants/theme';


function getBadgeContent(daysRemaining: number) {
  if (daysRemaining < 0) {
    return { number: null, label: 'Expired' };
  }

  if (daysRemaining === 0) {
    return { number: null, label: 'Today' };
  }

  return {
    number: daysRemaining,
    label: daysRemaining === 1 ? 'day' : 'days',
  };
}

// Helper to build the grey line under the item name.

function getSubtitle(item: Item) {
  const expiryText = `exp ${formatShort(fromYMD(item.expiryDate))}`;

  if (item.brand) {
    return `${item.brand} - ${expiryText}`;
  }

  return expiryText;
}

function ItemCard({ item }: { item: Item }) {
  const router = useRouter();

  // Work out the colors and badge text for this item
  const daysRemaining = daysLeft(item.expiryDate);
  const tone = toneFor(daysRemaining);
  const badge = getBadgeContent(daysRemaining);
  const subtitle = getSubtitle(item);

  // Open the details screen for this item
  const handlePress = () => {
    router.push({ pathname: '/[id]', params: { id: item.id } });
  };

  return (
    <Pressable
      onPress={handlePress}
      // "pressed" is true while the finger is down, so the card dims slightly
      style={
        ({ pressed }) => [
          styles.card, 
          pressed && styles.cardPressed]
      }
    >
      {/* Left: category icon */}
      <View style={[styles.iconTile, { backgroundColor: tone.bg }]}>
        <Ionicons name={CATEGORY_ICONS[item.category]} size={28} color={tone.fg} />
      </View>

      {/* Middle: name and subtitle */}
      <View style={styles.textBlock}>
        <Text style={styles.itemName} numberOfLines={1}>
          {item.name}
        </Text>
        <Text style={styles.itemSubtitle} numberOfLines={1}>
          {subtitle}
        </Text>
      </View>

      {/* Right: days-left badge */}
      <View style={[styles.badge, { backgroundColor: tone.bg }]}>
        {badge.number !== null && (
          <Text style={[styles.badgeNumber, { color: tone.fg }]}>{badge.number}</Text>
        )}
        <Text style={[styles.badgeLabel, { color: tone.fg }]}>{badge.label}</Text>
      </View>
    </Pressable>
  );
}

// memo() makes React skip redrawing this card when its "item" has not changed.
// This keeps long lists smooth.
export default memo(ItemCard);

const styles = StyleSheet.create({
  // Card
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 14,
    borderRadius: 28,
    backgroundColor: COLORS.surface,
    elevation: 1,
  },
  cardPressed: {
    // opacity: 0.95,
    backgroundColor: COLORS.overlay
  },

  // Category icon
  iconTile: {
    width: 56,
    height: 56,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Name and subtitle
  textBlock: {
    flex: 1,
  },
  itemName: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.title,
  },
  itemSubtitle: {
    fontSize: 14,
    color: COLORS.textMuted,
    marginTop: 2,
  },

  // Days-left badge
  badge: {
    minWidth: 64,
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeNumber: {
    fontSize: 24,
    fontWeight: '800',
    lineHeight: 26,
  },
  badgeLabel: {
    fontSize: 14,
    fontWeight: '700',
  },
});