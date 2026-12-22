# SUSD – React frontend

Prototip početne stranice prema zelenom Figma dizajnu. React + Vite + obični CSS, bez dodatnih UI biblioteka.

## Pokretanje (VS Code)

1. Raspakiraj ZIP i otvori mapu `susd-react` u VS Codeu.
2. Otvori Terminal > New Terminal.
3. Pokreni `npm install`, zatim `npm run dev`.
4. Otvori adresu koju Vite ispiše (obično http://localhost:5173).

Preporučeni Node.js 22 LTS ili kompatibilna verzija. Za produkcijski build: `npm run build`.

## Datoteke
- `src/App.jsx`: spaja stranice, zaglavlje, podnožje i prozore; čuva demonstracijske prijave.
- `src/pages/`: stranice po tabovima – Home, Events, Schedule, MyEvents, Help.
- `src/components/`: zajednički dijelovi – Header, Hero, EventList, EventCard, Modal, Icon.
- `src/components/schedule/`: dijelovi koje koristi samo stranica Schedule.
- `src/index.css`: boje, raspored i responsive dizajn.
- `src/events.js`, `src/schedule.js`: demonstracijski podaci; `schedule.js` je u istom obliku kao odgovori backenda.
- `src/api.js`: pozivi prema backendu za raspored i tablicu.
- `src/match.js`: prikaz podataka iz backenda – statusi, vremena, gol-razlika, kratice i boje timova.
- `src/text.js`: pomoćna funkcija za pretragu.
- `public/art/`: originalne vektorske ilustracije sportova.

## Povezivanje s backendom (raspored i tablica)
U korijenu projekta napravi `.env.local` s adresom API-ja, pa ponovno pokreni `npm run dev`:

```
VITE_API_URL=http://localhost:8000/api
```

Bez te datoteke stranica koristi demonstracijske podatke. Za svaki događaj iz `events.js` (u bazi: tournament, isti id) frontend poziva:

- `GET /tournaments/{id}/schedule` → `[{"id", "status", "group", "home_team", "away_team", "home_score", "away_score", "start_time"}]`
  - `status`: `scheduled`, `in_progress` ili `finished`; tekst („Uživo“, „Završeno“) slaže frontend.
  - `start_time`: `"2027-01-16T13:00"`, lokalno vrijeme turnira; utakmice se po datumu slažu u dane.
  - `home_score` i `away_score` su `null` dok utakmica ne počne.
- `GET /tournaments/{id}/standings` → `{"A": [{"team", "played", "goal_difference", "points"}], "B": [...]}`
  - redovi već poredani; `goal_difference` je broj (3, -3), predznak dodaje frontend.
  - utakmice `in_progress` se ne računaju.

Kratica i boja tima slažu se iz imena, pa ih baza ne treba. „Ažurirano u“ je vrijeme kad je frontend dohvatio tablicu. Ako je backend na drugoj adresi od frontenda, Django mora dopustiti CORS za adresu frontenda.

## Napomena
Ovo je isključivo frontend prototip. Prijave na događaje čuvaju se lokalno u pregledniku (localStorage) i mijenjaju prikaz kapaciteta samo u tom pregledniku. Login i registracija su demonstracijski obrasci koji ne provjeravaju identitet; nemoj unositi stvarne lozinke. Lozinke se ne spremaju niti šalju. Prijave nisu povezane s računima. Nema backenda, baze, organizatorskog sučelja ni ocjenjivanja. Za produkciju treba povezati Django API, implementirati autentikaciju, autorizaciju i serversku kontrolu kapaciteta. Sortiranje je prema datumu ili dostupnosti; početni redoslijed odgovara dizajnu.
