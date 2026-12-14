# SUSD – React frontend

Prototip početne stranice prema zelenom Figma dizajnu. React + Vite + obični CSS, bez dodatnih UI biblioteka.

## Pokretanje (VS Code)

1. Raspakiraj ZIP i otvori mapu `susd-react` u VS Codeu.
2. Otvori Terminal > New Terminal.
3. Pokreni `npm install`, zatim `npm run dev`.
4. Otvori adresu koju Vite ispiše (obično http://localhost:5173).

Preporučeni Node.js 22 LTS ili kompatibilna verzija. Za produkcijski build: `npm run build`.

## Datoteke
- `src/App.jsx`: prikaz stranica, filtriranje, sortiranje i demonstracijske prijave.
- `src/index.css`: boje, raspored i responsive dizajn.
- `src/events.js`: demonstracijski podaci.
- `src/components/`: Header, Hero, EventCard, Modal, Icon.
- `public/art/`: originalne vektorske ilustracije sportova.

## Napomena
Ovo je isključivo frontend prototip. Prijave na događaje čuvaju se lokalno u pregledniku (localStorage) i mijenjaju prikaz kapaciteta samo u tom pregledniku. Login i registracija su demonstracijski obrasci koji ne provjeravaju identitet; nemoj unositi stvarne lozinke. Lozinke se ne spremaju niti šalju. Prijave nisu povezane s računima. Nema backenda, baze, organizatorskog sučelja ni ocjenjivanja. Za produkciju treba povezati Django API, implementirati autentikaciju, autorizaciju i serversku kontrolu kapaciteta. Sortiranje je prema datumu ili dostupnosti; početni redoslijed odgovara dizajnu.
