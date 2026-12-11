import { Pressable, SectionList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { useItems } from '../../hooks/useItems';
import { daysLeft, getStatus } from '../../utils/itemStatus';
import { formatFull, fromYMD } from '../../utils/date';
import { CATEGORY_ICONS } from '../../constants/categoryIcons';
import { TONES } from '../../constants/tone';
import { COLORS } from '../../constants/theme';
import { Item } from '../../types/item';

// Helper to format "1 day" vs "2 days"
function formatDays(count: number) {
  if (count === 1) {
    return '1 day';
  }
  return `${count} days`;
}

// One row in the history list
function HistoryRow({ item, onPress }: { item: Item; onPress: () => void }) {
  const isUsed = getStatus(item) === 'used';

  // Consumed items use the green tone & expired items use the red tone
  const tone = isUsed ? TONES.later : TONES.expired;

  // Second line of text under the item name
  let subtitle = '';
  if (isUsed) {
    subtitle = `Expiry date: ${formatFull(fromYMD(item.expiryDate))}`;
  } else {
    const daysPast = Math.abs(daysLeft(item.expiryDate));
    subtitle = `Expired ${formatDays(daysPast)} ago`;
  }

  return (
    <Pressable style={styles.row} onPress={onPress}>
      <View style={[styles.iconTile, { backgroundColor: tone.bg }]}>
        <Ionicons name={CATEGORY_ICONS[item.category]} size={26} color={tone.fg} />
      </View>

      <View style={styles.rowText}>
        <Text style={styles.itemName} numberOfLines={1}>
          {item.name}
        </Text>
        <Text style={styles.itemSubtitle} numberOfLines={1}>
          {subtitle}
        </Text>
      </View>

      <Ionicons name="chevron-forward" size={20} color={COLORS.textMuted} />
    </Pressable>
  );
}

export default function HistoryScreen() {
  const router = useRouter();
  const { items } = useItems();

  // Split the items into two lists: consumed and expired.

  const consumedItems: Item[] = [];
  const expiredItems: Item[] = [];

  for (let index = items.length - 1; index >= 0; index--) {
    const item = items[index];
    const status = getStatus(item);

    if (status === 'used') {
      consumedItems.push(item);
    } else if (status === 'expired') {
      expiredItems.push(item);
    }
    // "active" items do not belong in Histor so they are skipped
  }

  // Build the sections and a  section is only added when it has items if not no
  const sections = [];

  if (consumedItems.length > 0) {
    sections.push({ 
      title: 'Consumed', 
      data: consumedItems });
  }

  if (expiredItems.length > 0) {
    sections.push({ 
      title: 'Expired',
      data: expiredItems });
  }

  // Opens the details screen for the tapped item
  const openItem = (itemId: string) => {
    router.push({
       pathname: '/[id]', 
       params: { id: itemId } 
      }
    );
  };

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <Text style={styles.pageTitle}>History</Text>

      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        
        ListHeaderComponent={
          sections.length > 0 ? (
            <Text style={styles.summaryText}>
              {consumedItems.length} eaten, {expiredItems.length} wasted
            </Text>
          ) : undefined
        }
        renderSectionHeader={({ section }) => (
          <Text style={styles.sectionTitle}>{section.title}</Text>
        )}
        // this is what render and gives each item
        renderItem={({ item }) => (
          <HistoryRow item={item} onPress={() => openItem(item.id)} />
        )}
        // Shown when there is nothing in history yet
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="time-outline" size={58} color={COLORS.textMuted} />
            <Text style={styles.emptyText}>Nothing in your history yet</Text>
            <Text style={styles.emptyHint}>
              Items you consume or that expire will show up here.
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
 
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  pageTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.title,
    paddingHorizontal: 20,
    paddingTop: 8,
  },

  listContent: {
    padding: 20,
    paddingBottom: 40,
    gap: 10,
  },
  summaryText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textMuted,
    marginBottom: 4,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textMuted,
    marginTop: 12,
    marginBottom: 4,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 14,
    borderRadius: 24,
    backgroundColor: COLORS.surface,
  },
  iconTile: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowText: {
    flex: 1,
  },
  itemName: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.title,
  },
  itemSubtitle: {
    fontSize: 14,
    color: COLORS.textMuted,
    marginTop: 2,
  },


  emptyContainer: {
    alignItems: 'center',
    gap: 8,
    paddingTop: 80,
  },
  emptyText: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.title,
  },
  emptyHint: {
    fontSize: 14,
    color: COLORS.textMuted,
    textAlign: 'center',
  },
});