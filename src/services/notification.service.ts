
import * as Notifications from 'expo-notifications';
import { Item } from '@/types/item';
import { getStatus } from '../utils/itemStatus';
import { fromYMD } from '../utils/date';




export async function ensureNotificationPermission() {
  

  // Already allowed  ? ->   Then there is nothing to ask.
  const existing = await Notifications.getPermissionsAsync();
  if (existing.granted) {
    return true;
  }

  // Otherwise show the permission prompt
  const requested = await Notifications.requestPermissionsAsync();
  return requested.granted;
}


export async function syncReminders(items : Item[]) {
    const isAllowed = await ensureNotificationPermission();

    if(!isAllowed){
        return
    }

    await Notifications.cancelAllScheduledNotificationsAsync();

    const now = new Date();


    for(const item of items){

        if (getStatus(item) !== 'active'){
            continue;
        }

        const reminderDate = fromYMD(item.expiryDate);

        reminderDate.setDate(reminderDate.getDate() - 1)
        reminderDate.setHours(9, 0,0,0)

        // const tempTime = new Date( Date.now() + 1* 60 *1000);
        // reminderDate.setHours(tempTime.getHours(), tempTime.getMinutes() , 0 , 0)

        if (reminderDate <= now) {
            continue;
        }

        await Notifications.scheduleNotificationAsync({
            identifier: item.id,
            content: {
                title : 'Expiring tomorrow',
                body: `${item.name} expires tomorrow`,
                data : {itemId : item.id},
            },

            trigger : {
                type : Notifications.SchedulableTriggerInputTypes.DATE,
                date: reminderDate,
                
            }
        })

            


    }
}