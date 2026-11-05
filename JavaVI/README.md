# JavaVI — Planifiko nje pasdite me 20 euro

Logjika e nje kalkulatori qe tregon a futen aktivitetet e nje grupi ne buxhet. Funksioni `llogarit(cmimi, persona, buxheti)` e kontrollon hyrjen, e llogarit totalin ne cent dhe kthen nje objekt sipas kontrates. UI s'kerkohej kete jave, prandaj `index.html` vetem i shfaq rezultatet e testeve ne tabele.

## Analiza para kodimit

Hyrjet: `cmimi` per person ne euro, `persona` ne grup dhe `buxheti` ne euro.

Daljet: per hyrje valide `{ok:true, total, mbetja, brenda}`, ku `total = cmimi * persona`, `mbetja = buxheti - total` dhe `brenda` osht `true` kur `total <= buxheti`. Per hyrje te pavlefshme `{ok:false, error}`, ku `error` e tregon cila vlere s'osht ne rregull.

Rast normal: `llogarit(3, 2, 20)` jep total 6, mbetja 14, brenda true.

Rast kufitar 1: totali sakt sa buxheti, `llogarit(4, 5, 20)` jep mbetja 0 dhe brenda true, se kufiri osht `<=` e jo `<`.

Rast kufitar 2: numrat dhjetore. Ne JavaScript `0.1 * 3` jep `0.30000000000000004`, e jo `0.3`. Prandaj eurot kthehen ne cent me `Math.round` para shumezimit, dhe `llogarit(0.1, 3, 0.3)` jep sakt total 0.3 dhe mbetja 0.

## Qka kam realizu

Ne `logjika.js` funksioni `llogarit` nuk perdor DOM, pra punon edhe ne browser edhe ne Node. Fillimisht i validon hyrjet: `cmimi` dhe `buxheti` duhet me qene `number` i fundem (`Number.isFinite`) dhe `>= 0`; `persona` duhet me qene numer i plote (`Number.isInteger`) nga 1 deri ne 5. Kontrolli `typeof === "number"` i refuzon edhe stringjet si `"4"`, `null` dhe `undefined`, e `Number.isFinite` i refuzon `NaN` dhe `Infinity`. Ne gabim kthehet `{ok:false, error}` me mesazh per vleren e gabuar.

Per hyrje valide, `cmimi` dhe `buxheti` kthehen ne cent me `Math.round(vlera * 100)`. Shumezimi dhe krahasimi bohen me numra te plote, e vetem ne fund `total` dhe `mbetja` ndahen me 100. `toFixed` nuk perdoret, se kthen string e jo numer. Nje kontroll me `Number.isSafeInteger` e ndal llogaritjen kur vlerat jane aq te medha sa centet s'jane ma te sakta.

Ne `teste.js` jane 25 raste te ndame ne grupe: normal, kufi, tejkalim, hyrje negative, NaN dhe te tjera te pavlefshme. Secili rast e krahason rezultatin me `===` dhe kontrollon qe objekti i ka vetem fushat e kontrates. Kur ekzekutohet, `teste.js` e shkruan secilin rezultat ne console. `index.html` e importon dhe i shfaq rezultatet ne nje tabele me `caption` dhe `th scope="col"`.

## Si hapet

Me Live Server: ne VS Code hape `JavaVI/index.html` dhe kliko "Go Live". Faqja i shfaq te 25 testet dhe permbledhjen "25/25 teste kalojne". Me `file://` (dy klik ne fajll) Chrome i bllokon modulet JavaScript, prandaj faqja e shfaq mesazhin qe duhet hapur me Live Server.

Me Node (versioni 22 ose ma i ri): ne terminal, ne folderin `JavaVI`, ekzekuto `node teste.js`.

## Testet

| Grupi | Hyrja | Rezultati i pritur | Rezultati i marre |
|-------|-------|--------------------|-------------------|
| Normal | `llogarit(3, 2, 20)` | total 6, mbetja 14, brenda true | total 6, mbetja 14, brenda true |
| Normal | `llogarit(2.5, 4, 20)` | total 10, mbetja 10, brenda true | total 10, mbetja 10, brenda true |
| Kufi | `llogarit(4, 5, 20)` | total 20, mbetja 0, brenda true | total 20, mbetja 0, brenda true |
| Kufi | `llogarit(0.1, 3, 0.3)` | total 0.3, mbetja 0, brenda true | total 0.3, mbetja 0, brenda true |
| Kufi | `llogarit(19.99, 1, 20)` | total 19.99, mbetja 0.01, brenda true | total 19.99, mbetja 0.01, brenda true |
| Kufi | `llogarit(0, 1, 0)` | total 0, mbetja 0, brenda true | total 0, mbetja 0, brenda true |
| Kufi | `llogarit(2, 1, 20)` | persona 1 pranohet: total 2, mbetja 18 | total 2, mbetja 18, brenda true |
| Kufi | `llogarit(2, 5, 20)` | persona 5 pranohet: total 10, mbetja 10 | total 10, mbetja 10, brenda true |
| Kufi | `llogarit(4, 0, 20)` | ok false | ok false, gabim te persona |
| Kufi | `llogarit(4, 6, 20)` | ok false | ok false, gabim te persona |
| Tejkalim | `llogarit(4.5, 5, 20)` | total 22.5, mbetja -2.5, brenda false | total 22.5, mbetja -2.5, brenda false |
| Tejkalim | `llogarit(20.01, 1, 20)` | total 20.01, mbetja -0.01, brenda false | total 20.01, mbetja -0.01, brenda false |
| Tejkalim | `llogarit(5, 5, 0)` | total 25, mbetja -25, brenda false | total 25, mbetja -25, brenda false |
| Negative | `llogarit(-1, 2, 20)` | ok false | ok false, gabim te cmimi |
| Negative | `llogarit(4, -1, 20)` | ok false | ok false, gabim te persona |
| Negative | `llogarit(4, 2, -5)` | ok false | ok false, gabim te buxheti |
| NaN | `llogarit(4, NaN, 20)` | ok false | ok false, gabim te persona |
| NaN | `llogarit(NaN, 2, 20)` | ok false | ok false, gabim te cmimi |
| NaN | `llogarit(4, 2, NaN)` | ok false | ok false, gabim te buxheti |
| Tjeter | `llogarit(Infinity, 1, 20)` | ok false | ok false, gabim te cmimi |
| Tjeter | `llogarit(4, 2.5, 20)` | ok false | ok false, gabim te persona |
| Tjeter | `llogarit("4", 2, 20)` | ok false | ok false, gabim te cmimi |
| Tjeter | `llogarit(4, "2", 20)` | ok false | ok false, gabim te persona |
| Tjeter | `llogarit(null, 2, 20)` | ok false | ok false, gabim te cmimi |
| Tjeter | `llogarit(undefined, 2, 20)` | ok false | ok false, gabim te cmimi |

Rezultati: 25/25 teste kalojne, edhe ne Node edhe ne browser.

## Rastet e pranimit

- [x] llogarit(4,5,20) → total 20, mbetja 0, brenda true.
- [x] llogarit(4.5,5,20) → total 22.5, mbetja -2.5, brenda false.
- [x] llogarit(0.1,3,0.3) → total 0.3, mbetja 0; persona=0 ose NaN → ok false.

## Reflektim individual: Çfarë dallimi ka mes 0, "0", null dhe NaN?

`0` osht numer, `typeof 0` jep `"number"`. Osht vlere valide dhe e fundme, prandaj `llogarit(0, 1, 0)` pranohet. Ne kusht (`if`) vlen si `false` (falsy).

`"0"` osht string me nje karakter, `typeof "0"` jep `"string"`. Ne kusht vlen si `true`, se cdo string jo-bosh osht truthy. Me `==` duket i barabarte me `0` (`0 == "0"` jep `true`, se JavaScript e kthen stringun ne numer), por me `===` jo (`0 === "0"` jep `false`), se tipet ndryshojne. Prandaj `llogarit("4", 2, 20)` refuzohet: funksioni pranon vetem `number`.

`null` do me thane "qellimisht pa vlere". `typeof null` jep `"object"`, qe osht gabim historik i JavaScript-it. `Number(null)` jep `0`, e kjo osht e rrezikshme: nese nje funksion do ta kthente hyrjen me `Number()`, `null` do te kalonte si 0. Me `typeof === "number"`, `null` refuzohet.

`NaN` ("Not a Number") osht rezultati i nje operacioni numerik te pavlefshem, p.sh. `Number("abc")` ose `0 / 0`. Cuditerisht `typeof NaN` jep `"number"`, prandaj kontrolli i tipit vetem s'mjafton. `NaN` s'osht i barabarte as me veten (`NaN === NaN` jep `false`), dhe cdo krahasim me te (`NaN < 0`, `NaN >= 0`) jep `false`. Prandaj nje validim si `if (cmimi < 0)` vetem do ta linte `NaN` me kalu, se `NaN < 0` jep `false`. Kontrollohet me `Number.isNaN` ose `Number.isFinite`; ne kod perdoret `Number.isFinite`, qe i refuzon njekohesisht `NaN` dhe `Infinity`.

## Deklarimi i burimeve

Si burim e kam perdor README-ne e detyres, kap.  8i librit dhe file-in e uplad-um ne classroom. 