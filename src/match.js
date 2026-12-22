// Prikaz podataka iz backenda: tekstovi, vremena, brojevi i oznake timova slažu se ovdje.
export const statusLabels = {scheduled:'Najavljeno', in_progress:'Uživo', finished:'Završeno'};
export const hasScore = match => match.status !== 'scheduled' && match.home_score != null && match.away_score != null;

// start_time stiže kao "2027-01-16T13:00"; čita se kao lokalno vrijeme turnira, bez pretvaranja zona.
export const matchDate = match => match.start_time.slice(0, 10);
export const matchTime = match => match.start_time.slice(11, 16);
export const groupLabel = group => `Skupina ${group}`;

export function dayLabel(date) {
  const text = new Intl.DateTimeFormat('hr-HR', {weekday:'long', day:'numeric', month:'long', timeZone:'UTC'}).format(new Date(date + 'T12:00:00Z'));
  return text.charAt(0).toUpperCase() + text.slice(1);
}
export const todayISO = () => new Date().toLocaleDateString('sv');
export const clock = date => new Intl.DateTimeFormat('hr-HR', {hour:'2-digit', minute:'2-digit'}).format(date);

// Gol-razlika stiže kao broj: 3 → "+3", -3 → "−3".
export const formatGoalDifference = n => n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '0';

export function liveLabel(count) {
  const last = count % 10, lastTwo = count % 100;
  const word = last >= 2 && last <= 4 && (lastTwo < 12 || lastTwo > 14) ? 'utakmice' : 'utakmica';
  return `Uživo · ${count} ${word} u tijeku`;
}

// Kratica i boja tima nisu u bazi, pa se slažu iz imena; isti tim uvijek dobije istu boju.
const badgeColors = ['#3d6b4f', '#34548c', '#a9683a', '#4f7a87', '#6f5596', '#963f4b', '#5d6f2f', '#10251f'];
export function teamBadge(name) {
  const words = name.trim().split(/\s+/);
  const short = (words.length > 1 ? words[0][0] + words[1][0] : name.slice(0, 2)).toLocaleUpperCase('hr');
  let hash = 0;
  for (const ch of name) hash = (hash * 31 + ch.codePointAt(0)) >>> 0;
  return {short, color: badgeColors[hash % badgeColors.length]};
}
