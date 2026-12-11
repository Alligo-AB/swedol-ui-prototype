# 03 Användaradministration

**Läs först:** `docs/osd/prd.md`. Läs `docs/pages/mypages.md` (sortimentsroller, Projekt/Littera på `users.html`).

## Syfte

En kundadministratör hanterar sina användare: roller, vilka littera de når och vilka sortiment de ser.

## Krav

| ID | Krav | Källa |
|---|---|---|
| OSD-03-01 | Vyn visar användare, sortimentsroll, tillgängliga littera och vilka projekt littera tillhör. | §4 |
| OSD-03-02 | Administratören kan skapa användare samt aktivera eller inaktivera dem. | §4 |
| OSD-03-03 | Administratören kan koppla en användare till ett eller flera littera. | §4 |
| OSD-03-04 | Administratören kan tilldela en sortimentsroll. Rollen har ett visningsläge (Öppet, Begränsat, Favorit) och ett eller flera webbsortiment. | §4 |
| OSD-03-05 | Administratören kan hantera användare som byter projekt eller lämnar företaget. | §4 |
| OSD-03-06 | Uppsättning av roller, sortiment och littera görs initialt av OSD-teamet i Jeeves. Webben har ingen sådan vy. | §4, §5 |

## Skärmar och tillstånd

1. Användartabell och mobilkort med kolumnerna Sortimentsroll, Sortiment, Littera, Projekt.
2. Drawer: skapa och redigera användare (roll, sortiment, littera grupperade under projekt som kryssrutor).
3. Användare som byter projekt: byt littera-kopplingar.
4. Användare som lämnar: inaktivera.
5. Scenarioväljare på sidan: `roll-littera` (standard), `roll`, `littera`, `bas`, så att delar som företaget saknar döljs.

## Finns redan i repot

Allt ovan finns i stort sett i `mypages/users.html`: scenarioväljare, drawer, tabell, kolumninställningar, mobilkort, CSV-export, BankID-signering för känsliga åtgärder. Sortimentslistor visas som Tags, Begränsad/Ej begränsad som Badge. Vänd inte tillbaka listorna till badges.

## Öppet

Q1 (uppdatera litteraadress), Q2 (stänga av littera), Q3 (skapa littera) och Q4 (steg 2). Q6 och Q7 gäller hur sortimentsvisningen ska beskriva hierarkier. Visa inga knappar för Q1–Q3 innan de är beslutade, eller markera dem som "ej beslutat".

## Klart när

- Gapet mellan kraven och `users.html` är genomgånget, rad för rad, och rapporterat som lista (vad som redan stämmer och vad som fattas).
- Det som fattas är byggt, eller uppskjutet på grund av Q1–Q4.
- Kontrollerat vid cirka 375, 700 och 1024+ px.
- Statusen i `prd.md` och `docs/pages/mypages.md` är uppdaterade.

## Startprompt

> Läs docs/osd/prd.md, docs/osd/features/03-anvandaradmin.md och docs/pages/mypages.md. Jämför kraven OSD-03-01 till 06 mot mypages/users.html och ge mig en lista över vad som redan stämmer och vad som fattas. Bygg inget förrän jag valt. Följ CLAUDE.md och ECO.
