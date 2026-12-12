import { useEffect, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';

import { useAuth } from '../../hooks/useAuth';
import { useSettings } from '../../hooks/useSettings';
import { COLORS } from '../../constants/theme';
import { formatTime, timeToDate, toHHMM } from '../../utils/date';

const REMINDER_DAY_CHOICES = [1, 2, 3, 7];

export default function SettingsScreen() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const { settings, save } = useSettings();

  // Temporary values 
  const [selectedTime, setSelectedTime] = useState(timeToDate(settings.reminderTime));
  const [selectedDaysBefore, setSelectedDaysBefore] = useState(settings.remindDaysBefore);

  // UI states 
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [isSavingSettings, setIsSavingSettings] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    setSelectedTime(timeToDate(settings.reminderTime));
    setSelectedDaysBefore(settings.remindDaysBefore);
  }, [settings]);

  const hasUnsavedChanges =
    toHHMM(selectedTime) !== settings.reminderTime ||
    selectedDaysBefore !== settings.remindDaysBefore;

  // Runs when the user chooses a time 
  const onPickTime = (event: { type: string }, pickedTime?: Date) => {
    setShowTimePicker(false);

    if (event.type === 'set' && pickedTime) {
      setSelectedTime(pickedTime);
    }
  };

  // Saves the new reminder settings to the database
  const onSaveSettings = async () => {
    setErrorMessage(null);
    setIsSavingSettings(true);

    try {
      await save({
        reminderTime: toHHMM(selectedTime),
        remindDaysBefore: selectedDaysBefore,
      });
      Alert.alert('Saved', 'Your reminder settings were updated.');
    } catch {
      setErrorMessage('Could not save. Check your connection and try again.');
    } finally {
      setIsSavingSettings(false);
    }
  };

  const logoutUser = async () => {
    setIsLoggingOut(true);

    try {
      await logout();
      router.replace('/');
    } catch {
      Alert.alert('Could not log out', 'Check your connection and try again.');
      setIsLoggingOut(false);
    }
  };

  //  Logout confirmation
  const onPressLogout = () => {
    Alert.alert('Log out of FreshKeep?', 'You will need to sign in again.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log out', style: 'destructive', onPress: logoutUser },
    ]);
  };

  const dayButtons = [];
  for (const days of REMINDER_DAY_CHOICES) {
    const isSelected = selectedDaysBefore === days;
    const buttonText = days === 1 ? '1 day' : `${days} days`;

    dayButtons.push(
      <Pressable
        key={days}
        style={[styles.dayButton, isSelected && styles.dayButtonSelected]}
        onPress={() => setSelectedDaysBefore(days)}
      >
        <Text style={[styles.dayButtonText, isSelected && styles.dayButtonTextSelected]}>
          {buttonText}
        </Text>
      </Pressable>
    );
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <Text style={styles.pageTitle}>Settings</Text>

      <View style={styles.body}>
        {/* Account Card */}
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

        {/* Reminder Settings Card */}
        <View style={styles.reminderCard}>
          <Text style={styles.cardTitle}>Reminders</Text>

          <Text style={styles.label}>Remind me at</Text>
          <Pressable
            style={styles.timeButton}
            onPress={() => setShowTimePicker(true)}
          >
            <Ionicons name="time-outline" size={22} color={COLORS.title} />
            <Text style={styles.timeText}>{formatTime(selectedTime)}</Text>
          </Pressable>

          {showTimePicker && (
            <DateTimePicker
              value={selectedTime}
              mode="time"
              onChange={onPickTime}
            />
          )}

          <Text style={styles.label}>How many days before it expires</Text>
          <View style={styles.dayButtonsRow}>{dayButtons}</View>

          {errorMessage && <Text style={styles.errorText}>{errorMessage}</Text>}

          <Pressable
            style={[
              styles.saveButton,
              (!hasUnsavedChanges || isSavingSettings) && styles.disabled,
            ]}
            onPress={onSaveSettings}
            disabled={!hasUnsavedChanges || isSavingSettings}
          >
            <Text style={styles.saveButtonText}>
              {isSavingSettings ? 'Saving...' : 'Save reminders'}
            </Text>
          </Pressable>
        </View>

        <View style={styles.spacer} />

        {/* Log Out Button */}
        <Pressable
          style={[styles.logoutButton, isLoggingOut && styles.disabled]}
          onPress={onPressLogout}
          disabled={isLoggingOut}
        >
          <Ionicons name="log-out-outline" size={22} color={COLORS.danger} />
          <Text style={styles.logoutButtonText}>
            {isLoggingOut ? 'Logging out...' : 'Log out'}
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

  reminderCard: {
    marginTop: 16,
    padding: 16,
    borderRadius: 28,
    backgroundColor: COLORS.surface,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.title,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textMuted,
    marginTop: 16,
    marginBottom: 6,
  },
  timeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    height: 56,
    borderRadius: 20,
    paddingHorizontal: 18,
    backgroundColor: COLORS.background,
    borderWidth: 1.5,
    borderColor: COLORS.border,
  },
  timeText: {
    fontSize: 17,
    color: COLORS.title,
  },
  dayButtonsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  dayButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: COLORS.background,
    borderWidth: 1.5,
    borderColor: COLORS.border,
  },
  dayButtonSelected: {
    backgroundColor: COLORS.brandGreen,
    borderColor: COLORS.brandGreen,
  },
  dayButtonText: {
    fontSize: 15,
    color: COLORS.title,
  },
  dayButtonTextSelected: {
    color: COLORS.surface,
    fontWeight: '600',
  },
  errorText: {
    color: COLORS.danger,
    fontSize: 13,
    marginTop: 12,
    textAlign: 'center',
  },
  saveButton: {
    height: 52,
    borderRadius: 24,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  saveButtonText: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.title,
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