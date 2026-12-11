import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';


import { useAuth } from '../../hooks/useAuth';
import { COLORS } from '../../constants/theme';

export default function SettingsScreen() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const [isBusy, setIsBusy] = useState(false);

  // Runs after the user confirms in the dialog
  const confirmLogout = async () => {
    setIsBusy(true);

    try {
      // Signs out of Firebase The auth listener then sets user to null
      await logout();

      router.replace('/');
    } catch {
      Alert.alert('Could not log out', 'Check your connection and try again.');
      setIsBusy(false);
    }
  };

  // Ask the user to confirm before logging out
  const handleLogout = () => {
    Alert.alert('Log out of FreshKeep?', 'You will need to sign in again.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log out', style: 'destructive', onPress: confirmLogout },
    ]);
  };

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <Text style={styles.pageTitle}>Settings</Text>

      <View style={styles.body}>
        {/* Account card shows who is logged in */}
        <View style={styles.accountCard}>
          <View style={styles.accountIconTile}>
            <Ionicons name="person-outline" size={26} color={COLORS.brandGreen} />
          </View>

          <View style={styles.accountText}>
            <Text style={styles.accountLabel}>Signed in as</Text>
            <Text style={styles.accountEmail} numberOfLines={1}>
              {user?.email ?? 'Unknown'}
            </Text>
          </View>
        </View>


        <View style={styles.spacer} />

        {/* Log out button */}
        <Pressable
          style={[styles.logoutButton, isBusy && styles.disabled]}
          onPress={handleLogout}
          disabled={isBusy}
        >
          <Ionicons name="log-out-outline" size={22} color={COLORS.danger} />
          <Text style={styles.logoutButtonText}>
            {isBusy ? 'Logging out...' : 'Log out'}
          </Text>
        </Pressable>


        
      </View>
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
  body: {
    flex: 1,
    padding: 20,
    paddingBottom: 28,
  },
  spacer: {
    flex: 1,
  },

  
  accountCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 16,
    borderRadius: 28,
    backgroundColor: COLORS.surface,
  },
  accountIconTile: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: COLORS.laterBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  accountText: {
    flex: 1,
  },
  accountLabel: {
    fontSize: 14,
    color: COLORS.textMuted,
  },
  accountEmail: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.title,
    marginTop: 2,
  },

  
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 56,
    borderRadius: 24,
    backgroundColor: COLORS.surface,
    borderWidth: 1.5,
    borderColor: COLORS.danger,
  },
  logoutButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.danger,
  },
  disabled: {
    opacity: 0.5,
  },
});