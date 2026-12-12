// Notification reminder

export type ReminderSettings = {
  
  reminderTime: string // "09:00" tine
  
  remindDaysBefore: number // How many days before does the user want to get their reminders? 
}

export const DEFAULT_SETTINGS: ReminderSettings = {
  reminderTime: '09:00',
  
  remindDaysBefore: 1,
}