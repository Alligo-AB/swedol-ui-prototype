# 07 Checkout

**Läs först:** `docs/osd/prd.md`. Läs `docs/pages/cart.md` (leveranssätt och pickup). Beroende: feature 06.

## Syfte

Slutföra ordern mot littera: förvald adress, möjlighet till tillfällig adress utan att ändra littera, och tydligt vad som är låst.

## Krav

| ID | Krav | Källa |
|---|---|---|
| OSD-07-01 | Littera-adressen är förvald leveransadress. | §12 |
| OSD-07-02 | Användaren kan ange en tillfällig leveransadress för just den ordern utan att ändra littera-uppgifterna. | §12 |
| OSD-07-03 | Fält: tillfällig leveransadress, leveransanvisningar, aviseringskommentarer, kontaktperson och telefonnummer, referenser och eventuella valideringsfält. | §12 |
| OSD-07-04 | Märkning, sortimentsstyrning, prissättning och fakturering följer littera som valdes vid inloggning och visas som låsta. | §12 |
| OSD-07-05 | Leveranssätt visas med pris och leveranslöfte. Hämta i butik: Reservera i butik (finns i butiken) eller Beställ till butik (levereras enligt Jeeves). | §13 |
| OSD-07-06 | Hubbleverans eller sampackning: visa både hubbadress och slutlig leveransadress. | §13 |

## Skärmar och tillstånd

1. Checkout i litteraläge: projekt och littera överst, adress förvald, "Använd tillfällig adress".
2. Tillfällig adress: fält öppnas (Collapsible eller drawer). Texten ska säga att littera inte ändras.
3. Leveranssätt (lista med pris och leveranslöfte), Express spärrad enligt feature 06.
4. Hämta i butik: två varianter, Reservera och Beställ.
5. Hubbleverans: två adresser.
6. Låsta uppgifter med förklaring (ikon + text eller Tooltip).
7. Ordinarie handel: som dagens checkout, utan litterafält.

## Finns redan i repot

`checkout.html`, `checkout-delivery.html` och `checkout-delivery-proposals.html` (förslag på leveransval). Kontrollera vad de innehåller innan något byggs och återanvänd.

## Öppet

- Q5, Q8, Q9 (leveransdatum per rad och önskat leveransdatum, se feature 08).
- Vilka referens- och valideringsfält behövs? Dokumentet säger "eventuella". Fråga användaren.
- Vilken checkoutsida är den gällande (`checkout.html` eller `checkout-delivery.html`)?

## Klart när

- Alla sju tillstånd går att nå, helst med en scenarioväljare som på användarsidan.
- Tillfällig adress ändrar inte littera-uppgifterna i mockdata.
- Kontrollerat vid cirka 375, 700 och 1024+ px.
- Statusen i `prd.md` är uppdaterad och en `docs/pages/checkout.md` är skapad om sidan får egna beslut.

## Startprompt

> Läs docs/osd/prd.md och docs/osd/features/07-checkout.md. Läs checkout.html och checkout-delivery.html och berätta vad som redan finns, vilken som gäller och vad som fattas för OSD-07-01 till 06. Bygg inget förrän jag valt. Följ CLAUDE.md och ECO.
