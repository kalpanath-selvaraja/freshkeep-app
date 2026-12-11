const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const DAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];


export const toYMD = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export const fromYMD = (s: string) => {
  const [year, month, date] = s.split('-').map(Number);
  return new Date(year, month - 1, date);
};

// "2 Jan 2027"
export const formatDisplay = (d: Date) =>
  `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;

// "2 Dec", or "2 Jan 2027" if it's not this year
export const formatShort = (d: Date) =>
  `${d.getDate()} ${MONTHS[d.getMonth()]}` +
  (d.getFullYear() !== new Date().getFullYear() ? ` ${d.getFullYear()}` : '');

// "Tue, 1 Dec"
export const formatToday = () => {
  const d = new Date();
  return `${DAYS[d.getDay()]}, ${d.getDate()} ${MONTHS[d.getMonth()]}`;
};

// "Wed, 2 Dec 2026"
export const formatFull = (d: Date) =>
  `${DAYS[d.getDay()]}, ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;