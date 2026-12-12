import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';
import { Item } from '@/types/item';
import { ReminderSettings } from '@/types/settings';
import { getStatus } from '../utils/itemStatus';
import { fromYMD } from '../utils/date';

// Show the reminder even when the app is open
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

const CHANNEL_ID = 'expiry-reminders';

// when it will expire
const reminderMessage = (itemName: string, daysBefore: number) => {

    if(daysBefore === 1 ) {
        return `${itemName} expires tomorrow`
    }else{
        return  `${itemName} expires in ${daysBefore} days`;
    }
}



export async function ensureNotificationPermission() {
  // Android needs a channel to exist before it will show the permission prompt  "like asking Allow Notification"

    if (Platform.OS === 'android') {
    try {
      await Notifications.setNotificationChannelAsync(CHANNEL_ID, {
        name: 'Expiry reminders',
        importance: Notifications.AndroidImportance.HIGH,
      });
    } catch (error) {
      console.warn('Could not create notification channel:', error);
    }
  }

  // Already allowed  Then there is nothing to ask
  const existing = await Notifications.getPermissionsAsync();
  if (existing.granted) {
    return true;
  }

  // Otherwise show the permission prompt
  const requested = await Notifications.requestPermissionsAsync();
  return requested.granted;
}

export async function syncReminders(items: Item[], settings: ReminderSettings) {

  const isAllowed = await ensureNotificationPermission();
  if (!isAllowed) {
    return;
  }

  // Start clean, then schedule again from the current items and settings
  await Notifications.cancelAllScheduledNotificationsAsync();  // This removes all the preset schedule notifications

  const now = new Date();
  const [reminderHour, reminderMinute] = settings.reminderTime.split(':').map(Number);

  for (const item of items) {
    if (getStatus(item) !== 'active') {
      continue;
    }

    // Expiry date, minus the chosen number of days, at the chosen time
    const reminderDate = fromYMD(item.expiryDate);
    reminderDate.setDate(reminderDate.getDate() - settings.remindDaysBefore);
    reminderDate.setHours(reminderHour, reminderMinute, 0, 0);

    // That moment is already in the past, so skip it
    if (reminderDate <= now) {
      continue;
    }

    await Notifications.scheduleNotificationAsync({
      identifier: item.id,
      content: {
        title: 'Expiring soon',
        body: reminderMessage(item.name, settings.remindDaysBefore),
        data: { itemId: item.id },
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: reminderDate,
        channelId: CHANNEL_ID,
      },
    });
  }
}