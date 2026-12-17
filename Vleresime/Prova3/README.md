# Programimi në WWW · Prova 3 · Grupi-2-B

**Kalkulatori i zbritjeve** · Individualisht · 40 minuta · 6 pikë

Nxirr ZIP-in dhe hap folderin me package.json në VS Code. Para matjes së kohës ekzekuto npm ci dhe npm run dev. Hap adresën që shfaq Vite. Puno te src/logic.js dhe src/App.jsx. Mos ndrysho src/data.js. HTML dhe CSS janë gati.

## Detyra

Klienti krahason pesë oferta. Ai zgjedh të njëjtën sasi për secilin produkt. Çdo kartelë është ofertë më vete. Mos i mblidh produktet në një shportë.

1. Te isValid(raw) kontrollo vlerën e input-it. Prano vetëm numra të plotë nga 1 deri në 10, përfshirë kufijtë. Kthe true ose false. Bosh, 0, vlerat negative, dhjetore jo të plota dhe mbi 10 janë të pavlefshme.
2. Te finalPrice(item, quantity) shumëzo çmimin për njësi item.amount me sasinë. Për një nëntotal prej të paktën 50 € apliko zbritje 10% mbi të gjithë nëntotalin e atij produkti. Përndryshe paguhet nëntotali i plotë. Kthe numër.
3. Në App kontrollo input-in me useState, value dhe onChange. Fillo me tekstin "1". Lejo fshirjen e plotë. Kur vlera nuk pranohet, shfaq vetëm mesazhin “Sasi e pavlefshme” poshtë fushës, pa kartela. Kur korrigjohet, largo mesazhin dhe rikthe kartelat.
4. Përdor map dhe key={item.id}. Kalo item dhe sasinë numerike te Card. Shfaq emrin, çmimin për njësi dhe çmimin përfundimtar në euro për sasinë e zgjedhur. Përdor finalPrice. Ruaj rendin origjinal.

Ndihmë për sintaksën. Number(raw) e kthen tekstin në numër. Number.isInteger(n) kontrollon nëse numri është i plotë. Për paraqitje mund të përdorësh n.toFixed(2).

## Vetëkontroll

| Sasia | Rezultati i pritur |
|---|---|
| 1 | Pesë oferta me çmime 5, 10, 25, 4 dhe 2 € |
| 2 | Çanta kushton 45 €, libri 20 € |
| 5 | Libri kushton 45 €, çanta 112.50 € |
| 10 | Fletorja kushton 45 €, dosja 40 € |
| Bosh, 0, −1, 1.5 ose 11 | Mesazhi i gabimit dhe zero kartela |
| Rikthe 1 | Pesë kartela pa gabim |

## Pikët

Çdo kriter vlen 0 ose 0.5 pikë.

### JavaScript (4 pikë)

1. Refuzon fushën bosh.
2. Refuzon sasitë jo të plota.
3. Zbaton kufirin e poshtëm (0 dhe 1).
4. Zbaton kufirin e sipërm (10 dhe 11).
5. Llogarit nëntotalin nga çmimi dhe sasia.
6. Nuk zbritet asgjë nën 50 €.
7. Në 50 € rezultati është 45 €.
8. Mbi prag kthen numrin e saktë pas zbritjes 10% për çdo produkt.

### React (2 pikë)

1. Input i kontrolluar me vlerë fillestare 1.
2. Card merr të dy props dhe shfaq tri vlerat.
3. map dhe key sipas id për pesë ofertat.
4. Gabimi fsheh kartelat dhe korrigjimi i rikthen.

## Dorëzimi

Bëj commit dhe push të projektit te Vleresime/Prova3/ pa node_modules dhe dist. Dorëzo në Classroom lidhjet e folderit dhe të commit-it përfundimtar.

