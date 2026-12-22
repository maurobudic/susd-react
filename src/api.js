import {demoSchedule, demoStandings} from './schedule.js';

// Adresa backenda, npr. VITE_API_URL=http://localhost:8000/api u datoteci .env.local.
// Bez nje stranica koristi demonstracijske podatke iz schedule.js.
// Pojmovi: "događaj" u frontendu je tournament u bazi; id je isti.
const API_URL = import.meta.env.VITE_API_URL?.replace(/\/$/, '');

async function get(path, demo) {
  if (!API_URL) return structuredClone(demo);
  const response = await fetch(API_URL + path);
  if (!response.ok) throw new Error(`${response.status} ${path}`);
  return response.json();
}

// [{id, status, group, home_team, away_team, home_score, away_score, start_time}]
export const getSchedule = id => get(`/tournaments/${id}/schedule`, demoSchedule[id] ?? []);
// {"A": [{team, played, goal_difference, points}], "B": [...]}
export const getStandings = id => get(`/tournaments/${id}/standings`, demoStandings[id] ?? {});
