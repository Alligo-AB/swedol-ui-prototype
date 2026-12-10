# 02 Aktivt littera i headern och kontextbyte

**Läs först:** `docs/osd/prd.md`. Läs `docs/pages/menu-minicart.md` (mini cart) och `docs/pages/cart.md` vid behov.

## Syfte

Användaren ska alltid se vilket projekt och littera som gäller, kunna byta, och aldrig råka blanda två kontexter i samma varukorg.

## Krav

| ID | Krav | Källa |
|---|---|---|
| OSD-02-01 | Projekt och littera visas tydligt i headern på alla sidor under hela köpresan. Exempel: Projekt "Förbifart Stockholm", Littera "Betong 123". | §3 |
| OSD-02-02 | Användaren kan byta littera, lämna litteraläget eller återgå till ordinarie handel. | §3 |
| OSD-02-03 | Om varukorgen innehåller artiklar får kontexten inte bytas utan att varukorgen töms. En tydlig varning visas och användaren måste bekräfta. | §3 |
| OSD-02-04 | Efter bytet uppdateras sortiment, priser, leveransregler och leveransalternativ enligt den nya kontexten. | §3 |
| OSD-02-05 | Är varukorgen tom sker bytet direkt, utan modal. | förslag |

## Skärmar och tillstånd

1. Bar/header med aktivt littera (finns).
2. Byt-val (lista med projekt och littera, ordinarie handel).
3. **Modal: byte med full varukorg** (saknas). Rubrik som fråga med `?`, Avbryt (Blank) och bekräftelse med verb + substantiv (till exempel "Töm och byt"). Destruktiv, eftersom varukorgen går förlorad och inte kan ångras. Se `eco-modal-ecom`. Fokus på Avbryt vid öppning.
4. Bekräftelse efter byte: E-Com toast (Informational) som säger vilken kontext som nu gäller.
5. Mini cart och `cart.html` när varukorgen töms.

## Finns redan i repot

- `mypages/partials/littera.html` (bar, "Byt", tillstånd).
- `mypages/partials/minicart.html` med `window.ECO_MINICART` (`clear()`, `items()`, `count()`).

## Öppet

- Modalens text (förslag behövs).
- Ska varukorgen kunna sparas som lista i stället för att tömmas? Dokumentet säger tömning, inget annat.
- Beter sig sidor som PDP och cart annorlunda direkt efter bytet (till exempel omladdning av priser)?

## Klart när

- Modalen öppnas bara när varukorgen har artiklar, och tömmer den först efter bekräftelse.
- Ett byte uppdaterar baren och mini cart (antal och summa) utan sidladdning, eller med en förklarad omladdning.
- Kontrollerat vid cirka 375, 700 och 1024+ px, mus och tangentbord (Esc stänger, Tab stannar i modalen).
- Statusen i `prd.md` är uppdaterad.

## Startprompt

> Läs docs/osd/prd.md och docs/osd/features/02-aktivt-littera-kontextbyte.md. Bygg modalen för kontextbyte med full varukorg enligt eco-modal-ecom och koppla den till littera-baren. Föreslå modalens text först och vänta på mitt val. Följ CLAUDE.md och ECO.
