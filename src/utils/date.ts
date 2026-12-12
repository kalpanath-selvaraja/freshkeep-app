const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

//  turns single digits like 5 into "05"
function addLeadingZero(value: number): string {
  return String(value).padStart(2, '0');
}

// Date object -> "2026-12-25" (used for saving dates cleanly in Firestore)
export function toYMD(date: Date): string {
  const year = date.getFullYear();
  const month = addLeadingZero(date.getMonth() + 1);
  const day = addLeadingZero(date.getDate());

  return `${year}-${month}-${day}`;
}

// "2026-12-25" -> Date object used when we need to do date math
export function fromYMD(dateText: string): Date {
  const parts = dateText.split('-');
  const year = Number(parts[0]);
  const month = Number(parts[1]);
  const day = Number(parts[2]);

  return new Date(year, month - 1, day);
}

// Date object -> "2 Jan 2027"
export function formatDisplay(date: Date): string {
  const day = date.getDate();
  const monthName = MONTHS[date.getMonth()];
  const year = date.getFullYear();

  return `${day} ${monthName} ${year}`;
}

// Date object -> "2 Dec" (or "2 Jan 2027" if it's in a different year)
export function formatShort(date: Date): string {
  const day = date.getDate();
  const monthName = MONTHS[date.getMonth()];
  const currentYear = new Date().getFullYear();

  if (date.getFullYear() !== currentYear) {
    return `${day} ${monthName} ${date.getFullYear()}`;
  }

  return `${day} ${monthName}`;
}

// Today's date -> "Tue, 1 Dec"
export function formatToday(): string {
  const today = new Date();
  const dayName = DAYS[today.getDay()];
  const dayNumber = today.getDate();
  const monthName = MONTHS[today.getMonth()];

  return `${dayName}, ${dayNumber} ${monthName}`;
}

// Date object -> "Wed, 2 Dec 2026"
export function formatFull(date: Date): string {
  const dayName = DAYS[date.getDay()];
  const dayNumber = date.getDate();
  const monthName = MONTHS[date.getMonth()];
  const year = date.getFullYear();

  return `${dayName}, ${dayNumber} ${monthName} ${year}`;
}

// "09:00" -> Date object for today at 9:00 AM (needed by DateTimePicker)
export function timeToDate(timeText: string): Date {
  const parts = timeText.split(':');
  const hours = Number(parts[0]);
  const minutes = Number(parts[1]);

  const date = new Date();
  date.setHours(hours, minutes, 0, 0);
  return date;
}

// Date object -> "09:00" (24-hour text stored in Firestore)
export function toHHMM(date: Date): string {
  const hours = addLeadingZero(date.getHours());
  const minutes = addLeadingZero(date.getMinutes());

  return `${hours}:${minutes}`;
}

// Date object -> "9:00 AM" (12-hour text shown to the user)
export function formatTime(date: Date): string {
  const rawHours = date.getHours();
  const minutes = addLeadingZero(date.getMinutes());
  const amOrPm = rawHours < 12 ? 'AM' : 'PM';

  // Convert 24-hour clock (0–23) into 12-hour clock (1–12)
  let displayHour = rawHours % 12;
  if (displayHour === 0) {
    displayHour = 12;
  }

  return `${displayHour}:${minutes} ${amOrPm}`;
}