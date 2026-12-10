# On-Site Delivery: underlag för mockup

Utdrag ur `docs/on-site-delivery-sammanfattning.md`. Bara det som behövs för att rita och bygga skärmar. Avsnittsnummer (§) hänvisar till källdokumentet. Det som saknas i dokumentet är markerat **Öppet** och ska avgöras innan det ritas.

## 1. Begrepp (ska synas rätt i UI)

| Begrepp | Betydelse |
|---|---|
| Kund | Som idag. |
| Projekt | Grupperar ett eller flera littera. Används för administration, uppföljning och rapportering. |
| Littera (LP) | Leveransplats. Den operativa nivån som styr villkor och köpresa. Motsvarar en leveransadress med fler egenskaper. |
| Sortimentsroll | Styr visningsläge och ordinarie webbsortiment vid ordinarie handel. |
| Visningsläge | Öppet (hela sortimentet), Begränsat (bara rollens webbsortiment), Favorit (hela sortimentet, valda sortiment lyfts fram). |
| Ordinarie handel | Sortimentsrollen gäller. |
| Handel mot littera | Sortimentsrollen sätts ur spel. Littera styr sortiment, prislista, leveransregler, leveranssätt, adress och leveranslöften. |

Ett littera innehåller: projekttillhörighet och märkning, en prislista, ett eller flera webbsortiment (och roller för kontaktpersoner), leveransregler/leveranssätt/leveranslöften, kontakt- och aviseringsinfo, fler adressfält än en vanlig adress, tillfälliga leveransinstruktioner (§2).

## 2. Skärmar och komponenter som mockupen behöver

### A. Val av handelskontext vid inloggning (§3)
- Val: **Ordinarie handel** eller ett **tillgängligt littera**.
- Tillgängliga littera följer användarens behörighet. Utan littera-behörighet visas bara ordinarie handel (valet visas inte).
- Varje littera visas med projekt och littera-namn.
- **Finns redan:** `mypages/partials/littera.html` (dialog, bar, "Handla som vanligt"), scenario på `mypages/dashboard_test.html`.

### B. Aktivt littera i headern, hela köpresan (§3)
- Projekt och littera visas tydligt i headern på alla sidor. Exempel: Projekt "Förbifart Stockholm", Littera "Betong 123".
- Åtgärder: byta littera, lämna litteraläget, återgå till ordinarie handel.
- **Finns redan:** baren under headern med "Byt".

### C. Byte av kontext med full varukorg (§3)
- Varukorg med artiklar: byte kräver att varukorgen töms.
- Tydlig varning + bekräftelse innan bytet (modal, destruktiv bekräftelse enligt `eco-modal-ecom`).
- Efter byte uppdateras sortiment, priser, leveransregler och leveransalternativ.
- **Saknas:** modalen. Texten är **Öppet** (förslag behövs).

### D. Användaradministration för kundadministratör (§4)
- Vy som visar: användare, sortimentsroll, tillgängliga littera, vilka projekt littera tillhör.
- Åtgärder: skapa, aktivera/inaktivera användare, koppla användare till littera, tilldela sortimentsroll, hantera användare som byter projekt eller lämnar företaget.
- Sortimentsroll: visningsläge + ett eller flera webbsortiment. Exempel: Chef = Favorit; begränsad användare ser bara Pilotkläder och Bagagefixarkläder.
- **Finns redan:** `mypages/users.html` med sortimentsroller, Projekt/Littera, drawer, tabell och scenarioväljare.
- **Öppet:**
  - Får kundadmin uppdatera litteraadresser?
  - Får kundadmin stänga av littera?
  - Får kundadmin skapa nya littera eller bara administrera befintliga?
  - Kommer administrationen i steg 2 efter piloter?
- Uppsättning av roller, sortiment och littera görs initialt av OSD-teamet i Jeeves, inte i webben (§4, §5).

### E. Orderhistorik (§6)
- Samma behörighet som idag: administratör ser alla företagets order, vanlig användare bara egna.
- Ny sökning och filtrering på: Projekt, Littera, Leveransplats, Beställare.
- Excel-exporten finns kvar och får kolumnerna projekt och littera.
- **Saknas:** filter och kolumner i orderhistoriken (kolla vilken sida som finns i repot).

### F. Produktsida (§8, §9)
- Valt littera påverkar pris, sortiment, lagerstatus, leveranslöfte och leveransalternativ.
- Lagerstatus per artikel och önskat antal. Statusar att visa:
  - I lager i butik eller på LC
  - Leverantörslager
  - Dropship
  - Beställningsvara
  - Ej i lager / utgående
  - Farligt gods
  - Skrymmande gods
  - Pall- eller emballagekrav
- Statusen påverkar leveransdatum, leveransmöjligheter, leveranslöfte och extra fraktkostnad.
- För önskat antal: visa hur många enheter som finns vid olika tidpunkter (butikssaldo, LC-saldo, inkommande, ledtid) (§10).
- Förädling (tryck/märkning): Magento informerar att tid för tryck eller märkning tillkommer utöver ordinarie leveranstid (§8).
- Artikel som inte ingår i littera-sortimentet: finns sedan tidigare ersättnings-/"inte i ditt sortiment"-läge på PDP.
- **Finns redan:** `pdp.html` med stockscenarier, utgående, dropship, skrymmande, farligt gods, butik/webb-lager.
- **Öppet:**
  - Vilken lagerkälla är primär: levererande butik (om butik anges på littera) eller Logistikcenter?
  - Beror lagerkällan på valt leveranssätt?
  - Hur visas förädlingstid, exakt text och placering?
  - Hur visas pall-/emballagekrav?

### G. Varukorg (§11, §13)
- Varukorgen hör alltid till ordinarie handel eller ett aktivt littera.
- Alla artiklar ska vara tillåtna i vald kontext, ha rätt pris och följa leveransreglerna.
- Innehållet valideras mot tillgängliga leveranssätt. Artiklar som är slut, beställningsvaror eller dropship kan blockera t.ex. expressleverans.
- Blockerande artiklar ska identifieras och förklaras. Kunden kan behöva ta bort dem för att ett lagerberoende leveranssätt ska bli tillgängligt.
- Avgifter för skrymmande varor, farligt gods, pall med mera ska kommuniceras om de påverkar pris eller leveranslöfte.
- **Finns redan:** `cart.html` med leveranssätt, blockerare (utgående/slut i butik), varningar. Express-spärr och per-rad-förklaring saknas.

### H. Checkout (§12)
- Littera-adressen är förvald leveransadress.
- Tillfällig leveransadress för just den ordern, utan att ändra littera-uppgifterna.
- Fält: tillfällig leveransadress, leveransanvisningar, aviseringskommentarer, kontaktperson och telefonnummer, referenser och eventuella valideringsfält.
- Märkning, sortiment, prissättning och fakturering följer littera som valdes vid inloggning (visa att de är låsta).
- **Saknas:** checkout-sidan. Kolla om `checkout.html` finns i repot (nämns i CLAUDE.md som referens).

### I. Leveranssätt (§13)
- Fraktmatris och fraktkostnad styrs i Jeeves och nShift per littera. Webben hämtar och visar leveranssätt, priser och leveranslöften.
- **Hämta i butik:** Reservera i butik (finns i butiken) eller Beställ till butik (levereras till butiken enligt Jeeves).
- **Hubbleverans och sampackning:** webben ska kunna informera att ordern går via hubb eller sampackning och vid behov visa både hubbadress och slutlig leveransadress.
- Express kan kräva att alla artiklar finns i rätt lager och inte är dropship/beställningsvara.
- **Öppet:** nShift-regelverket behöver tas fram i detalj. Mockup kan bara visa exempel.

### J. Gap att visa som tillstånd (§14, §15)
- **Orderradslogik:** Jeeves hanterar separata rader med olika leveranslöfte. Webben grupperar idag samma artikel och kvantitet på en rad. Behövs vid delleveranser: delkvantiteter, leveranslöfte per rad, leveransdatum per rad, möjlig ordersplit.
- **Önskat leveransdatum:** finns i UAT på ordernivå men är inte aktiverat. Framtida önskemål på radnivå (en hammare imorgon, en om två veckor).
- **Öppet:** ska mockupen visa dessa som del av leveransen eller markeras som senare steg?

### K. PunchOut och EDI (§16)
- Ingen egen skärm. Krav: littera (LP), projekt och leveransplats ska följa med kundvagnen till kundens inköpssystem och tillbaka i ordern. Rätt roll och littera ska kopplas vid inloggning via PunchOut.
- EDI: hur kund och kontext identifieras är under utredning (kundnivå, hela webbplatsen eller litteranivå). Littera ska följa med i EDI-order och e-postflöden.
- Relevant för mockup: orderbekräftelse och e-post bör visa projekt och littera.

### L. Steg 2 (§17), ritas senare
- Mina sidor-dashboard per littera.
- Kostnadsuppföljning per projekt och littera.
- Pågående leveranser och leveranshistorik.
- Budgetuppföljning och avvikelser.

## 3. Regler som mockupen måste följa

1. Ordinarie handel styrs av sortimentsrollen. När ett littera väljs sätts rollen ur spel och littera styr allt.
2. Byte av kontext med full varukorg kräver att varukorgen töms, med varning och bekräftelse.
3. Sortiment innehåller Jeeves-hierarkier, artikelmammor och enskilda artiklar samtidigt. Vald hierarki inkluderar alla underliggande artiklar. Negativa urval och exkluderingar stöds inte i första versionen (§7).
4. Jeeves styr leveransdatum, bryttider och tillgänglighet. Webben visar resultatet (§10, §18).
5. Fakturering, bonus, fraktmatris, hubb-etikettering och leveransberäkning hanteras i Jeeves (§18). Bygg inga skärmar för dem.
6. Datakedja: Jeeves (masterdata) till Occtoo (mellanlager) till Magento (kundupplevelse) (§5).

## 4. Frågor som blockerar vissa skärmar

| Fråga | Påverkar |
|---|---|
| Kundadmin: uppdatera litteraadress, stänga av littera, skapa littera? | D |
| Lagerkälla: butik eller LC? Beror den på leveranssätt? | F, G, I |
| Nya artiklar i en hierarki: blir de automatiskt tillgängliga i befintliga sortiment? | D (visning av sortiment) |
| Ändringar i Jeeves hierarki: slår de igenom i etablerade sortiment? | D |
| nShift-regelverket i detalj | G, I |
| Gap radlogik och önskat leveransdatum: i eller utanför första mockupen? | G, H, J |

## 5. Förslag: byggordning

1. **C** modal för kontextbyte med full varukorg (liten, saknas helt).
2. **H** checkout med littera-adress, tillfällig adress och låsta fält.
3. **G/I** varukorg: express-spärr, förklaring per blockerande artikel, hubb-/sampackningsinfo.
4. **E** orderhistorik med filter för projekt, littera, leveransplats, beställare.
5. **F** produktsida: förädlingstid och pall-/emballagekrav som ny rad.
6. **J** radlogik och önskat leveransdatum, efter beslut.
