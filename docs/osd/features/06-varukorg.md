# 06 Varukorg

**Läs först:** `docs/osd/prd.md`. Läs `docs/pages/cart.md` innan du rör `cart.html`.

## Syfte

Varukorgen visar bara det som är tillåtet i vald kontext och förklarar tydligt när innehållet hindrar ett leveranssätt.

## Krav

| ID | Krav | Källa |
|---|---|---|
| OSD-06-01 | Varukorgen hör alltid till ordinarie handel eller ett aktivt littera. | §11 |
| OSD-06-02 | Alla artiklar är tillåtna i vald kontext, har rätt pris och följer gällande leveransregler. | §11 |
| OSD-06-03 | Innehållet valideras mot tillgängliga leveranssätt. Slut, beställningsvaror och dropship kan blockera till exempel expressleverans. | §11, §13 |
| OSD-06-04 | Blockerande artiklar identifieras och förklaras för kunden. Kunden kan behöva ta bort dem för att ett lagerberoende leveranssätt ska bli tillgängligt. | §13 |
| OSD-06-05 | Skrymmande varor, farligt gods, pall och andra avgifter kommuniceras när de påverkar pris eller leveranslöfte. | §13 |
| OSD-06-06 | Om ordern går via hubb eller sampackning informeras kunden. Vid behov visas både hubbadress och slutlig leveransadress. | §13 |

## Skärmar och tillstånd

1. Leveranssätt med Express: spärrad när något blockerar. Förklaring och en åtgärd ("Gå till raden", "Ta bort artikeln") enligt blockermönstret.
2. Rad som blockerar: tydlig markering och orsak (beställningsvara, dropship, slut).
3. Avgiftsrader: skrymmande, farligt gods, pall.
4. Hubb-/sampackningsinformation med två adresser.
5. Kontext: littera-bar syns, priser enligt littera.

## Finns redan i repot

`cart.html`: ett leveranssätt per order (Företagsleverans / Hämta i butik), blockerare med notis, "Byt hämtbutik", "Gå till raden", markering av blockerad rad, skrymmande/farligt-notiser per rad, leveranstext per rad, split-/limit-notiser. Se `docs/pages/cart.md` och `docs/pages/pdp-stock-replacement.md`.

## Öppet

- Q5 och Q8 (vilka artiklar blockerar vilket leveranssätt, exakta nShift-regler). Mockup kan visa exempel, märkta som exempel.
- Q9 (leveranslöfte per rad och ordersplit): hör till feature 08.
- Vilka leveranssätt finns utöver de två som är byggda (Express, Standard)? Fråga innan nya uppfinns.

## Klart när

- Express-spärren och orsaken syns för minst tre blockerande orsaker.
- Befintliga blockerare (utgående/slut i butik) beter sig som förut.
- Kontrollerat vid cirka 375, 700, 900, 1150 och 1440 px.
- Statusen i `prd.md` och `docs/pages/cart.md` är uppdaterade.

## Startprompt

> Läs docs/osd/prd.md, docs/osd/features/06-varukorg.md och docs/pages/cart.md. Bygg Express-spärr och förklaring per blockerande artikel i cart.html och återanvänd det befintliga blockermönstret. Fråga vilka leveranssätt som ska finnas innan du lägger till nya. Följ CLAUDE.md och ECO.
