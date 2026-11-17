import { CalendarEvent } from '../types/roadmap';

export function generateIcsFile(events: CalendarEvent[]): string {
  const pad = (n: number) => (n < 10 ? `0${n}` : `${n}`);
  
  const formatDateToIcs = (dateStr: string) => {
    const d = new Date(dateStr);
    const year = d.getUTCFullYear();
    const month = pad(d.getUTCMonth() + 1);
    const day = pad(d.getUTCDate());
    return `${year}${month}${day}T090000Z`;
  };

  let icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//LEVELUP//Career Roadmap OS//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-CALNAME:LEVELUP Career Roadmap'
  ];

  events.forEach((evt) => {
    const dtStamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    const dtStart = formatDateToIcs(evt.date);
    const dtEnd = evt.endDate ? formatDateToIcs(evt.endDate) : dtStart;

    icsContent.push('BEGIN:VEVENT');
    icsContent.push(`UID:${evt.id}-${evt.date}@levelup.local`);
    icsContent.push(`DTSTAMP:${dtStamp}`);
    icsContent.push(`DTSTART:${dtStart}`);
    icsContent.push(`DTEND:${dtEnd}`);
    icsContent.push(`SUMMARY:${evt.title.replace(/[,;]/g, '')}`);
    icsContent.push(`DESCRIPTION:${(evt.description || '').replace(/\n/g, '\\n')}`);
    icsContent.push(`CATEGORIES:${evt.category.toUpperCase()}`);
    icsContent.push('STATUS:CONFIRMED');
    icsContent.push('END:VEVENT');
  });

  icsContent.push('END:VCALENDAR');
  return icsContent.join('\r\n');
}

export function downloadIcsCalendar(events: CalendarEvent[]) {
  const content = generateIcsFile(events);
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
  const link = document.createElement('a');
  link.href = window.URL.createObjectURL(blob);
  link.setAttribute('download', 'levelup_career_roadmap.ics');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function createGoogleCalendarUrl(event: CalendarEvent): string {
  const pad = (n: number) => (n < 10 ? `0${n}` : `${n}`);
  const d = new Date(event.date);
  const start = `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T090000Z`;
  const end = `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T100000Z`;
  
  const title = encodeURIComponent(event.title);
  const details = encodeURIComponent(event.description || 'LEVELUP Career Roadmap Milestone');
  
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${start}/${end}&details=${details}`;
}
