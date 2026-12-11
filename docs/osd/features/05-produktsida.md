# 05 Produktsida

**Läs först:** `docs/osd/prd.md`. Läs `docs/pages/pdp.md` och `docs/pages/pdp-stock-replacement.md` innan du rör `pdp.html`.

## Syfte

Produktsidan visar rätt pris, lagerstatus, leveranslöfte och leveransalternativ för vald handelskontext (ordinarie handel eller littera).

## Krav

| ID | Krav | Källa |
|---|---|---|
| OSD-05-01 | Valt littera påverkar pris, sortiment, lagerstatus, leveranslöfte och leveransalternativ. | §8 |
| OSD-05-02 | Lagerstatus visas per artikel och önskat antal: i lager i butik eller på LC, leverantörslager, dropship, beställningsvara, ej i lager eller utgående, farligt gods, skrymmande gods, pall- eller emballagekrav. | §9 |
| OSD-05-03 | Statusen påverkar leveransdatum, leveransmöjligheter, leveranslöfte och eventuell extra fraktkostnad. | §9 |
| OSD-05-04 | För önskat antal visas hur många enheter som finns vid olika tidpunkter (butikssaldo, LC-saldo, inkommande beställningar, ledtid). | §10 |
| OSD-05-05 | Förädling: när ett plagg ingår i en förädlingsgrupp visas att tid för tryck eller märkning tillkommer utöver ordinarie leveranstid. | §8 |
| OSD-05-06 | En artikel som inte ingår i littera-sortimentet visas eller döljs enligt beslut (se Öppet). | §7 |

## Skärmar och tillstånd

Alla scenarier styrs med `?scenario=` och `?store=` (se `docs/pages/pdp-stock-replacement.md`). Nytt för OSD:

1. Littera-läge: en rad som visar att priset och leveransen gäller aktivt littera (förslag).
2. Förädlingstid: ny rad under tillgänglighet, påverkar leveranslöftet. Text behövs.
3. Pall- och emballagekrav: ny rad med förklaring.
4. Leveranslöfte per antal: till exempel "10 st i morgon, resten 12 dec".
5. Artikel utanför littera-sortimentet.

## Finns redan i repot

`pdp.html` har scenarier för lager 100/4/slut, bekräftad inleverans, leverantörslager, dropship, butiksartikel, utgående, säsong, skrymmande och farligt gods, butikslager per butik, Köp & Hämta, ersättningsprodukt och "Inte i ditt sortiment" (läge `assortment` för ersättare).

## Öppet

- Q5 (lagerkälla). Q6 och Q7 (hierarkier).
- Hur visas förädlingstiden? Exakt text och placering.
- OSD-05-06: visas artikeln inte alls, eller visas den som "inte i ditt sortiment"? Dokumentet säger att sortimentet styr. Fråga användaren.

## Klart när

- Varje nytt tillstånd går att nå via URL-parameter eller scenarioväljaren.
- Ingen av de äldre scenarierna har ändrats i beteende (kontrollera minst tre).
- Kontrollerat vid cirka 375, 700 och 1024+ px, sticky-baren inkluderad.
- Statusen i `prd.md` och `docs/pages/pdp*.md` är uppdaterade.

## Startprompt

> Läs docs/osd/prd.md, docs/osd/features/05-produktsida.md och docs/pages/pdp-stock-replacement.md. Lägg till förädlingstid, pall-/emballagekrav och littera-markering i pdp.html utan att ändra befintliga scenarier. Föreslå texter och placering som numrerad lista först. Följ CLAUDE.md och ECO.
