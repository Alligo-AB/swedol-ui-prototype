# 04 Orderhistorik

**Läs först:** `docs/osd/prd.md`. Beroende: feature 01 (ingång från startsidan).

## Syfte

Användaren hittar sina order. Administratören ser alla företagets order och kan följa upp per projekt och littera.

## Krav

| ID | Krav | Källa |
|---|---|---|
| OSD-04-01 | Behörighet som idag: administratör ser alla order inom företaget, vanlig användare bara sina egna. | §6 |
| OSD-04-02 | Sökning och filtrering på Projekt, Littera, Leveransplats och Beställare. | §6 |
| OSD-04-03 | Excel-exporten finns kvar och får kolumnerna Projekt och Littera. | §6 |
| OSD-04-04 | Startsidan har en ingång till orderhistoriken (feature 01). | användaren |

## Skärmar och tillstånd

1. Orderlista med sökfält och filter. Filter öppnas som drawer enligt Drawers-regeln i `CLAUDE.md`. Aktiva filter visas som Remove tags (`eco-tag`).
2. Tabell från 769px (`eco-docs-table` är bara för docs, bygg som `users.html`-tabellen), kort under 769px.
3. Administratör: kolumnen Beställare syns. Vanlig användare: kolumnen och filtret Beställare döljs.
4. Tomt tillstånd: inga order, och inga träffar på filter.
5. Exportknapp (Excel) med projekt och littera i fil.
6. Förval: i litteraläge är filtret Littera förvalt till aktivt littera (förslag, behöver godkännas).

Kolumner att föreslå: Ordernummer, Datum, Projekt, Littera, Leveransplats, Beställare, Status, Summa. Bekräfta innan bygge.

## Finns redan i repot

Ingen orderhistorik-sida. Tabellmönster och filterdrawer finns på `mypages/users.html` och `eco-design-system/filter-drawer.js`. Mallen är `mypages/mypages-template.html`.

## Öppet

- Vilka kolumner och statusar finns i dagens orderhistorik på swedol.se? Kontrollera med användaren eller UAT.
- Är förvalt filter på aktivt littera önskat?
- Vad är skillnaden mellan Leveransplats och Littera i listan (dokumentet säger att littera motsvarar leveransplats)?

## Klart när

- Sidan följer mypages-mallen och nås från startsidan.
- Filtren fungerar mot mockdata och rensas med "Rensa filter".
- Kontrollerat vid cirka 375, 700 och 1024+ px.
- Index (`index.html`) har ett kort för sidan (fråga först enligt projektregeln).
- Statusen i `prd.md` är uppdaterad.

## Startprompt

> Läs docs/osd/prd.md och docs/osd/features/04-orderhistorik.md. Skapa mypages/orders.html från mypages/mypages-template.html. Föreslå först kolumner och filterlayout som numrerad lista och vänta på mitt val. Följ CLAUDE.md och ECO. Fråga innan jag lägger ett kort i index.html.
