import { StyleSheet, Text, View } from 'react-native';

import { COLORS } from '../constants/theme';

type HeroCardProps = {
  dueSoon: number; // Number of active items expiring within 3 days
  active: number;  // Total number of active items
  expired: number; // Total number of expired items
};

// Decides the small heading text
function getHeadingText(dueSoon: number): string {
  if (dueSoon > 0) {
    return 'NEEDS ATTENTION';
  } else {
    return 'ALL CLEAR';
  }
}

// Decides whether to show item or "items"
function getDescriptionText(dueSoon: number): string {
  if (dueSoon === 1) {
    return 'item expires\nwithin 3 days';
  } else {
    return 'items expire\nwithin 3 days';
  }
}

export default function HeroCard({ dueSoon, active, expired }: HeroCardProps) {
  const headingText = getHeadingText(dueSoon);
  const descriptionText = getDescriptionText(dueSoon);

  return (
    <View style={styles.card}>
      {/* Decorative circles  */}
      <View style={styles.outerCircle} />
      <View style={styles.innerCircle} />

      {/* Top status heading */}
      <Text style={styles.smallHeading}>{headingText}</Text>

   
      <View style={styles.numberRow}>
        <Text style={styles.bigNumber}>{dueSoon}</Text>
        <Text style={styles.description}>{descriptionText}</Text>
      </View>

      {/*  badges showing active and expired totals */}
      <View style={styles.badgeRow}>
        <Text style={styles.badge}>{active} active</Text>
        <Text style={styles.badge}>{expired} expired</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.brandGreen,
    borderRadius: 32,
    padding: 24,
    overflow: 'hidden',
  },

  // Decorative circles
  outerCircle: {
    position: 'absolute',
    width: 200,
    height: 200,
    top: -60,
    right: -60,
    borderRadius: 999,
    borderWidth: 1.5,
    borderColor: COLORS.heroRing,
  },
  innerCircle: {
    position: 'absolute',
    width: 130,
    height: 130,
    top: -25,
    right: -25,
    borderRadius: 999,
    borderWidth: 1.5,
    borderColor: COLORS.heroRing,
  },


  smallHeading: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 1.5,
  },


  numberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginTop: 8,
  },
  bigNumber: {
    color: COLORS.primary,
    fontSize: 72,
    fontWeight: '800',
    lineHeight: 80,
  },
  description: {
    color: COLORS.surface,
    fontSize: 24,
    fontWeight: '700',
    lineHeight: 30,
  },

  //   badges
  badgeRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 14,
  },
  badge: {
    color: COLORS.surface,
    fontSize: 16,
    backgroundColor: COLORS.heroPill,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 999,
    overflow: 'hidden',
  },
});