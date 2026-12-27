import { format, isValid } from 'date-fns';

export function isUpcoming(date: string | null, time: string) {
  if (!date || !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) return false;
  const day = new Date(date);
  if (!isValid(day)) return false;
  const local = format(day, 'yyyy-MM-dd') + 'T' + time;
  const meeting = new Date(local);
  return meeting.getTime() > Date.now() && format(meeting, "yyyy-MM-dd'T'HH:mm") === local;
}
