# 08 Kända gap, PunchOut och steg 2

**Läs först:** `docs/osd/prd.md`. Görs sist. Starta inte här förrän feature 01–07 är klara eller användaren säger det.

## Syfte

Samla det som är känt men inte beslutat eller inte med i första mockupen, så att det inte glöms.

## Krav

| ID | Krav | Källa |
|---|---|---|
| OSD-08-01 | Orderradslogik: separata rader med olika leveranslöfte, delkvantiteter, leveransdatum per rad och möjlig ordersplit. Webben grupperar idag samma artikel och kvantitet på en rad. | §14 |
| OSD-08-02 | Önskat leveransdatum: finns i UAT på ordernivå men är inte aktiverat. Framtida önskemål på radnivå (en hammare imorgon, en om två veckor). | §15 |
| OSD-08-03 | PunchOut: användaren kopplas till rätt roll och littera. Littera (LP), projekt och leveransplats följer med kundvagnen till kundens inköpssystem och tillbaka i ordern. | §16 |
| OSD-08-04 | EDI: littera ska kunna följa med i EDI-order, e-postflöden och andra orderkanaler. Hur kund och kontext identifieras är under utredning (Q10). | §16 |
| OSD-08-05 | Steg 2: dashboard per littera. | §17 |
| OSD-08-06 | Steg 2: kostnadsuppföljning per projekt och littera. | §17 |
| OSD-08-07 | Steg 2: pågående leveranser och leveranshistorik. | §17 |
| OSD-08-08 | Steg 2: budgetuppföljning och avvikelser. | §17 |

## Hur varje krav hanteras i mockupen (förslag)

- 01 och 02 (radlogik, önskat datum): inget beslut. Fråga användaren om det ska med som tillstånd i varukorg och checkout (Q9).
- 03 och 04 (PunchOut, EDI): ingen egen skärm. Visa projekt och littera i orderbekräftelse och e-post (mock).
- 05–08 (steg 2): ritas inte nu. Dashboarden i feature 01 ska lämna plats så att dessa kan läggas till senare.

## Öppet

Q9 och Q10.

## Klart när

Användaren har beslutat för varje krav om det ritas, skjuts upp eller utgår, och beslutet är skrivet här.

## Startprompt

> Läs docs/osd/prd.md och docs/osd/features/08-gap-steg2.md. Gå igenom OSD-08-01 till 08 med mig ett i taget och fråga om det ska ritas, skjutas upp eller utgå. Skriv beslutet i filen. Bygg inget utan mitt ja.
