import { useCallback, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  SectionList,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { useItems } from '../../hooks/useItems';
import { Item } from '../../types/item';
import { daysLeft, getStatus } from '../../utils/itemStatus';
import { formatToday } from '../../utils/date';
import ItemCard from '../../components/ItemCard';
import HeroCard from '../../components/HeroCard';

const ItemSeparator = () => <View style={styles.itemSeparator} />;

export default function HomeScreen() {
  const router = useRouter();
  const { items, loading, error, loadItems } = useItems();
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Group unused items into "Use soon" and "Later" sections and calculate summary counts

  const { sections, dueSoonCount, activeCount, expiredCount } = useMemo(() => {
  // Sort a copy of the items by expiry date (soonest first)
    const sortedItems = [...items].sort((a, b) =>
      a.expiryDate.localeCompare(b.expiryDate)
    );

    const useSoonItems: Item[] = [];
    const laterItems: Item[] = [];
    let unusedCount = 0;
    let expired = 0;

    for (const item of sortedItems) {
      // Skip items that have already been used
      if (item.status === 'used') {
        continue;
      }

      unusedCount++;

      if (daysLeft(item.expiryDate) <= 3) {
        useSoonItems.push(item);

        if (getStatus(item) === 'expired') {
          expired++;
        }
      } else {
        laterItems.push(item);
      }
    }

    const sections = [];

    if (useSoonItems.length > 0) {
      sections.push({ title: 'Use soon', data: useSoonItems });
    }

    if (laterItems.length > 0) {
      sections.push({ title: 'Later', data: laterItems });
    }

    return {
      sections,
      dueSoonCount: useSoonItems.length - expired,
      activeCount: unusedCount - expired,
      expiredCount: expired,
    };
  }, [items]);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      await loadItems();
    } finally {
      setIsRefreshing(false);
    }
  };

  const handleAddItem = () => {
    router.push('/newitem');
  };

  const renderItem = useCallback(({ item }: { item: Item }) => {
    return <ItemCard item={item} />;
  }, []);

  const renderSectionHeader = ({
    section,
  }: {
    section: { title: string; data: Item[] };
  }) => {
    const itemLabel = section.data.length === 1 ? 'ITEM' : 'ITEMS';

    return (
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{section.title}</Text>
        <Text style={styles.sectionCount}>
          {section.data.length} {itemLabel}
        </Text>
      </View>
    );
  };

  // Show loading spinner on initial fetch
  if (loading && items.length === 0) {
    return (
      <View style={styles.centeredContainer}>
        <ActivityIndicator size="large" color="#31502D" />
      </View>
    );
  }

  // Show retry screen if initial fetch failed
  if (error && items.length === 0) {
    return (
      <View style={styles.centeredContainer}>
        <Text style={styles.errorMessage}>Couldn't load your items.</Text>
        <Pressable style={styles.retryButton} onPress={handleRefresh}>
          <Text style={styles.retryButtonText}>Try again</Text>
        </Pressable>
      </View>
    );
  }

  const listHeader = (
    <View>
      <View style={styles.headerTopRow}>
        <View style={styles.brandContainer}>
          <View style={styles.logoBadge}>
            <Ionicons name="leaf-outline" size={22} color="#fff" />
          </View>
          <Text style={styles.brandName}>FreshKeep</Text>
        </View>
        <Text style={styles.dateText}>{formatToday()}</Text>
      </View>

      <Text style={styles.pageTitle}>Your items</Text>

      <HeroCard
        dueSoon={dueSoonCount}
        active={activeCount}
        expired={expiredCount}
      />
    </View>
  );

  const emptyState = (
    <Text style={styles.emptyMessage}>
      Nothing here yet. Tap Add item to track your first one.
    </Text>
  );

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        ItemSeparatorComponent={ItemSeparator}
        stickySectionHeadersEnabled={false}
        refreshing={isRefreshing}
        onRefresh={handleRefresh}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={listHeader}
        ListEmptyComponent={emptyState}
      />

      <Pressable style={styles.addButton} onPress={handleAddItem}>
        <Ionicons name="add" size={26} color="#25271B" />
        <Text style={styles.addButtonText}>Add item</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // Screen & state containers
  screen: {
    flex: 1,
    backgroundColor: '#FAF6EA',
  },
  centeredContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FAF6EA',
    gap: 14,
  },
  errorMessage: {
    fontSize: 17,
    color: '#25271B',
  },
  retryButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 999,
    backgroundColor: '#FDB94E',
  },
  retryButtonText: {
    fontWeight: '700',
    color: '#25271B',
  },

  // List layout & top header
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 110,
  },
  headerTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  brandContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  logoBadge: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#3A5A2E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#25271B',
  },
  dateText: {
    fontSize: 16,
    color: '#6B6B57',
  },
  pageTitle: {
    fontSize: 40,
    fontWeight: '800',
    color: '#25271B',
    marginVertical: 16,
  },

  // Section headers & list items
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginTop: 28,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#25271B',
  },
  sectionCount: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B6B57',
    letterSpacing: 0.5,
  },
  itemSeparator: {
    height: 12,
  },
  emptyMessage: {
    textAlign: 'center',
    color: '#6B6B57',
    fontSize: 16,
    marginTop: 40,
  },

  // Floating add button
  addButton: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    height: 56,
    paddingHorizontal: 22,
    borderRadius: 28,
    backgroundColor: '#FDB94E',
    elevation: 4,
  },
  addButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#25271B',
  },
});