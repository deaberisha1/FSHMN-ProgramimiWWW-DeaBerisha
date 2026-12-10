# Java XI — Katalogu i pare me React

## Cka u realizua

Katalogu i aktiviteteve me tri komponente React:

- **App** — importon te dhenat nga `data.js`, mban state per kerkimin (`useState`), filtron listen me `.filter()` dhe shfaq rezultatet ose gjendjen bosh.
- **ActivityCard** — merr nje objekt `activity` si prop dhe shfaq titullin, kategorine, cmimin dhe vendet.
- **FilterBar** — input i kontrolluar qe merr `search` dhe `onSearchChange` si props.

Nuk eshte perdorur `querySelector`, `innerHTML` ose ndryshim manual i DOM.

## Hapat e hapjes

```sh
cd JavaXI
npm install
npm run dev
```

Hape linkun qe shfaqet ne terminal (zakonisht http://localhost:5173).

## Testet

### Testi 1 — Tete aktivitete ne nisje

Hyrje: Hape faqen pa shkruar asgje ne input.
Rezultat i pritur: Shfaqen 8 karta dhe shkruan "8 rezultate".
Rezultat i marre: 8 karta shfaqen, shkruan "8 rezultate".

### Testi 2 — Kerkimi "POSTER"

Hyrje: Shkruaj "POSTER" ne fushen e kerkimit.
Rezultat i pritur: Nje karte e vetme ("Poster me tipografi"), shkruan "1 rezultate".
Rezultat i marre: 1 karte shfaqet, shkruan "1 rezultate".

### Testi 3 — Kerkimi "zzzz"

Hyrje: Shkruaj "zzzz" ne fushen e kerkimit.
Rezultat i pritur: Asnje karte, mesazhi "Asnje aktivitet nuk u gjet.", shkruan "0 rezultate".
Rezultat i marre: 0 karta, mesazhi shfaqet, shkruan "0 rezultate".

### Testi 4 — Ndryshimi ne data.js

Hyrje: Ndrysho titullin e objektit me id 1 ne data.js (psh. "Riparo biçikletën" → "Test i ri").
Rezultat i pritur: Karta ndryshon ne "Test i ri" pa ndryshuar asnje komponent.
Rezultat i marre: Karta shfaq titullin e ri direkt.

## Reflektimi

Kemi kalu tek pjesa se si funksionojne komponentet funksionale ne React, si kalohen te dhenat me props, dhe si perdoret `useState` per input te kontrolluar. Filtrimi behet gjate renderimit me `.filter()` ne vend te manipulimit manual te DOM. `key={activity.id}` i ndihmon React te identifikoje cilen karte te ri-renderoje kur lista ndryshon.

