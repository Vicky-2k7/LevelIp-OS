export const PROJECT_START_DDMMYYYY = '10-12-2026';
export const PROJECT_DEADLINE_DDMMYYYY = '10-06-2027';

export const parseDDMMYYYY = (str: string): Date | null => {
  const m = /^(\d{2})-(\d{2})-(\d{4})$/.exec(str.trim());
  if (!m) return null;
  const day = Number(m[1]);
  const month = Number(m[2]);
  const year = Number(m[3]);
  const d = new Date(year, month - 1, day);
  if (d.getFullYear() !== year || d.getMonth() !== month - 1 || d.getDate() !== day) {
    return null;
  }
  d.setHours(0, 0, 0, 0);
  return d;
};

export const isValidDDMMYYYY = (str: string): boolean => parseDDMMYYYY(str) !== null;

export const formatDateDDMMYYYY = (date: Date): string => {
  const dd = String(date.getDate()).padStart(2, '0');
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const yyyy = date.getFullYear();
  return `${dd}-${mm}-${yyyy}`;
};

export const isoToDDMMYYYY = (iso: string): string => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!m) return PROJECT_START_DDMMYYYY;
  return `${m[3]}-${m[2]}-${m[1]}`;
};

export const ddmmyyyyToISO = (ddmmyyyy: string): string => {
  const m = /^(\d{2})-(\d{2})-(\d{4})$/.exec(ddmmyyyy.trim());
  if (!m) return '';
  return `${m[3]}-${m[2]}-${m[1]}`;
};

export const getTodayDateIST = (): Date => {
  const istStr = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
  const [y, m, d] = istStr.split('-').map(Number);
  const dt = new Date(y, (m || 1) - 1, d || 1);
  dt.setHours(0, 0, 0, 0);
  return dt;
};

export const getTodayDDMMYYYY = (): string => formatDateDDMMYYYY(getTodayDateIST());

export const getTodayISOIST = (): string =>
  new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });

export const diffDaysDDMMYYYY = (fromStr: string, toStr: string): number => {
  const from = parseDDMMYYYY(fromStr);
  const to = parseDDMMYYYY(toStr);
  if (!from || !to) return 0;
  return Math.round((to.getTime() - from.getTime()) / 86400000);
};

export const addDaysDDMMYYYY = (str: string, days: number): string => {
  const d = parseDDMMYYYY(str);
  if (!d) return str;
  const next = new Date(d);
  next.setDate(next.getDate() + days);
  return formatDateDDMMYYYY(next);
};

export const isDateInRangeDDMMYYYY = (
  target: string,
  start: string,
  end: string
): boolean => {
  const t = parseDDMMYYYY(target);
  const s = parseDDMMYYYY(start);
  const e = parseDDMMYYYY(end);
  if (!t || !s || !e) return false;
  return t.getTime() >= s.getTime() && t.getTime() <= e.getTime();
};
