// Demonstracijski odgovori backenda, u istom obliku kao GET /tournaments/{id}/schedule i /standings.
// Ključ je id događaja iz events.js (u bazi: tournaments). Koriste se dok VITE_API_URL nije postavljen.
export const demoSchedule = {
  1: [
    {id:1, status:'finished', group:'A', home_team:'Gripe', away_team:'Spinut', home_score:4, away_score:1, start_time:'2027-01-16T09:00'},
    {id:2, status:'finished', group:'A', home_team:'Bačvice', away_team:'Lovret', home_score:2, away_score:2, start_time:'2027-01-16T10:00'},
    {id:3, status:'in_progress', group:'A', home_team:'Gripe', away_team:'Bačvice', home_score:3, away_score:2, start_time:'2027-01-16T11:30'},
    {id:4, status:'scheduled', group:'B', home_team:'Sirena', away_team:'Poljud', home_score:null, away_score:null, start_time:'2027-01-16T13:00'},
    {id:5, status:'scheduled', group:'B', home_team:'Kman', away_team:'Mertojak', home_score:null, away_score:null, start_time:'2027-01-16T14:00'},
  ],
  2: [],
  3: [],
};
// Utakmica u tijeku (Gripe – Bačvice) nije uračunata, kao što će je računati i backend.
export const demoStandings = {
  1: {
    A: [
      {team:'Gripe', played:1, goal_difference:3, points:3},
      {team:'Bačvice', played:1, goal_difference:0, points:1},
      {team:'Lovret', played:1, goal_difference:0, points:1},
      {team:'Spinut', played:1, goal_difference:-3, points:0},
    ],
    B: [
      {team:'Sirena', played:0, goal_difference:0, points:0},
      {team:'Poljud', played:0, goal_difference:0, points:0},
      {team:'Kman', played:0, goal_difference:0, points:0},
      {team:'Mertojak', played:0, goal_difference:0, points:0},
    ],
  },
  2: {},
  3: {},
};
// Razdoblja u filtru; utakmica pripada razdoblju po datumu iz start_time.
export const periods = [
  {label:'8.–15. siječnja', from:'2027-01-08', to:'2027-01-15'},
  {label:'16.–23. siječnja', from:'2027-01-16', to:'2027-01-23'},
  {label:'24.–31. siječnja', from:'2027-01-24', to:'2027-01-31'},
];
