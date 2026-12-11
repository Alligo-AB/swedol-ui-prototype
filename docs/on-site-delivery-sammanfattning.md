On-Site Delivery

Påverkan på e-handel, användare och leveransflöden

|  |
| --- |
| **Dokumentets syfte** Sammanfatta målbild, beslutade principer, identifierade gap och frågor att verifiera för On-Site Delivery ur ett webb- och kundperspektiv. |

*Arbetsversion för fortsatt genomgång*

# Innehåll

1. 1. Bakgrund och målbild
2. 2. Kund-, projekt- och litterastruktur
3. 3. Inloggning och val av littera
4. 4. Användare, roller och behörigheter
5. 5. Administration och masterdata
6. 6. Orderhistorik och rapportering
7. 7. Sortiment och sortimentsstyrning
8. 8. Produktsidor
9. 9. Lagerstatus och leveransinformation
10. 10. Leveranslöften och bryttider
11. 11. Varukorg
12. 12. Checkout
13. 13. Leveranssätt och nShift
14. 14. GAP: Orderradslogik
15. 15. GAP: Önskat leveransdatum
16. 16. PunchOut och EDI
17. 17. Steg 2: möjliga framtida funktioner
18. 18. Områden som främst hanteras i Jeeves

# 1. Bakgrund och målbild

On-Site Delivery syftar till att möjliggöra handel mot byggarbetsplatser, projekt och tillfälliga leveransplatser där traditionella kund- och adressstrukturer inte räcker till.

Lösningen bygger på att projekt och littera (LP) införs som centrala objekt som styr:

* Sortiment
* Priser
* Behörigheter
* Leveranssätt
* Leveranslöften
* Fraktregler
* Uppföljning

Fakturering, bonushantering och ekonomisk uppföljning hanteras fortsatt i Jeeves.

# 2. Kund-, projekt- och litterastruktur

## Övergripande struktur

|  |  |  |
| --- | --- | --- |
| **Kund** | **Projekt** | **Littera (LP)** |
| Fungerar enligt dagens kundmodell. | Grupperar ett eller flera littera och används för administration, uppföljning och rapportering. | Den operativa nivån som styr villkor och köpresa. |

## Littera = Leveransplats

Littera motsvarar Leveransplats (LP) i Jeeves. På webben motsvarar det i grunden en leveransadress, men med fler egenskaper och styrande regler än en vanlig adress.

Ett littera kan innehålla:

* Projekttillhörighet och särskild märkning
* En prislista
* Ett eller flera webbsortiment (samt roller kopplade till kontaktpersoner)
* Leveransregler, leveranssätt och leveranslöften
* Kontakt- och aviseringsinformation
* Fler adressfält än en vanlig adress
* Tillfälliga leveransinstruktioner och kommentarer från webben

# 3. Inloggning och val av littera

## Val vid inloggning

Vid inloggning väljer användaren vilken handelskontext som ska gälla för sessionen:

* Ordinarie handel
* Handel mot ett tillgängligt littera

Tillgängliga littera baseras på användarens behörigheter. Om användaren saknar tillgång till littera visas endast ordinarie handel.

## Ordinarie handel

Vid ordinarie handel gäller användarens normala sortimentsroll med ordinarie webbsortiment, prislistor, leveransregler och leveransalternativ.

## Handel mot littera

När ett littera väljs sätts den ordinarie sortimentsrollen ur spel. Litterat styr då sortiment, prislista, leveransregler, leveranssätt, leveransadress och leveranslöften för hela köpresan.

## Tydlig visning av aktivt littera

När användaren handlar mot ett littera ska projekt och littera visas tydligt i sidans header under hela köpresan.

|  |
| --- |
| **Exempel** Projekt: Förbifart Stockholm Littera: Betong 123 |

## Byte av kontext och varukorgsregel

Användaren ska kunna byta littera, lämna litteraläget eller återgå till ordinarie handel. Vid byte ska sortiment, priser, leveransregler och leveransalternativ uppdateras enligt den nya kontexten.

Om varukorgen innehåller artiklar får användaren inte byta kontext utan att varukorgen töms. Systemet ska visa en tydlig varning och kräva bekräftelse innan bytet genomförs.

# 4. Användare, roller och behörigheter

## Behörighetsmodell

Användarens åtkomst styrs av två separata modeller: sortimentsroll för ordinarie handel och behörighet till projekt/littera för On-Site Delivery.

## Sortimentsroll

Sortimentsrollen styr vilket visningsläge användaren har och vilka ordinarie webbsortiment användaren får tillgång till. Varje sortimentsroll innehåller ett visningsläge och ett eller flera webbsortiment.

|  |  |
| --- | --- |
| **Visningsläge** | **Innebörd** |
| Öppet | Användaren ser hela webbplatsens sortiment. |
| Begränsat | Användaren ser endast webbsortimenten som är kopplade till rollen. |
| Favorit | Användaren ser hela sortimentet och utvalda webbsortiment lyfts fram som prioriterade. |

**Exempel:** En chef kan ha Favorit och se hela sortimentet samt alla prioriterade webbsortiment. En begränsad användare kan exempelvis endast se Pilotkläder och Bagagefixarkläder.

## Litterabehörighet

Behörigheten styr vilka projekt användaren har tillgång till och vilka littera användaren får välja vid inloggning. När ett littera väljs styr litterats inställningar hela köpresan.

**Uppsättning**Initialt sker uppsättning av OSD teamet i Jeeve och kringsystem

## Kundadministration

En kundadministratör bör kunna:

* Skapa samt aktivera eller inaktivera användare
* Koppla användare till littera
* Tilldela en sortimentsroll
* Hantera användare som byter projekt eller lämnar företaget

Administrationsvyn bör visa användare, sortimentsroll, tillgängliga littera och vilka projekt dessa littera tillhör.

## Öppna frågor

* Ska kundadministratören kunna uppdatera litteraadresser?
* Ska kundadministratören kunna stänga av littera?
* Ska kundadministratören kunna skapa nya littera eller endast administrera befintliga?
* Kan vi utveckla Kundadministrationen i ett steg 2 efter ett par piloter?

# 5. Administration och masterdata

I ett första skede bör nya roller, sortiment och litterainställningar sättas upp i Jeeves och distribueras till Magento, eventuellt via Occtoo som mellanlager.

|  |  |  |
| --- | --- | --- |
| **System** | **Huvudansvar** | **Kommentar** |
| Jeeves | Masterdata | Projekt, littera, behörigheter, prislistor, sortimentsroller och leveransregler. |
| Occtoo | Mellanlager | Kan användas för distribution och tillgängliggörande av data. |
| Magento | Kundupplevelse | Konsumerar informationen och tillämpar den på webbplatsen. |

# 6. Orderhistorik och rapportering

Nuvarande behörighetsprincip ska bibehållas: en administratör ser alla order inom företaget medan en vanlig användare endast ser sina egna order.

Orderhistoriken bör kompletteras med sökning och filtrering på:

* Projekt
* Littera
* Leveransplats
* Beställare

Nuvarande Excel-export ska finnas kvar och kompletteras med projekt och littera.

# 7. Sortiment och sortimentsstyrning

Dagens webbsortiment byggs främst med enskilda artiklar och artikelmammor. Framåt ska samma metoder kunna kombineras med Jeeves artikelhierarkier.

## Beslutade principer

* Ett sortiment kan innehålla Jeeves-hierarkier, artikelmammor och enskilda artiklar samtidigt.
* När en Jeeves-hierarki väljs inkluderas samtliga underliggande artiklar.
* Negativa urval och exkluderingar stöds inte i första versionen.
* Sortiment kopplas till litterats uppsättning och sortimentsroller sätts upp i Jeeves.

## Viktiga frågor att verifiera

* Ska nya artiklar som läggs till i en hierarki automatiskt bli tillgängliga i befintliga kundsortiment?
* Ska framtida förändringar i Jeeves artikelhierarki automatiskt påverka etablerade sortiment?

# 8. Produktsidor

Valt littera påverkar pris, sortiment, lagerstatus, leveranslöfte och leveransalternativ på produktsidan.

## Lagerkälla

* Ska levererande butik vara primär lagerkälla när butik är angiven på litterat?
* Ska Logistikcenter (LC) vara primär lagerkälla?
* Ska lagerkälla och beräkning bero på valt leveranssätt?

## Förädling

Jeeves behöver signalera om ett plagg ingår i en förädlingsgrupp och om förädling ska genomföras. Förädlingsgrupper behöver sättas upp för kunder som erbjuds litterahandel. Magento ska informera kunden om att tid för tryck eller märkning tillkommer utöver ordinarie leveranstid.

# 9. Lagerstatus och leveransinformation

Kunden behöver få tydlig information per artikel och önskat antal. Relevanta statusar omfattar:

* I lager i butik eller på LC
* Leverantörslager
* Dropship
* Beställningsvara
* Ej i lager eller utgående vara
* Farligt gods
* Skrymmande gods
* Pall- eller emballagekrav

Statusen påverkar leveransdatum, leveransmöjligheter, leveranslöfte och eventuella extra fraktkostnader.

# 10. Leveranslöften och bryttider

Jeeves ska vara styrande för leveransdatum, bryttider och tillgänglighet. Logiken behöver återspeglas i Magento och nShift för att webbplatsen ska visa rätt leveranslöfte.

För ett önskat antal bör kunden kunna se hur många enheter som finns tillgängliga vid olika tidpunkter. Beräkningen kan behöva ta hänsyn till butikssaldo, LC-saldo, inkommande beställningar och ledtid till LC och vidare till butik eller leveransplats.

# 11. Varukorg

Varukorgen är alltid kopplad till ordinarie handel eller ett aktivt littera. Alla artiklar ska vara tillåtna enligt vald kontext, ha korrekt pris och följa gällande leveransregler.

Varukorgens innehåll måste valideras mot tillgängliga leveranssätt. Artiklar som är slut, beställningsvaror eller dropship kan exempelvis blockera expressleverans.

# 12. Checkout

## Adress och kompletterande information

Litterats adress används som förvald leveransadress. Användaren ska kunna ange en tillfällig leveransadress för den aktuella ordern utan att ändra litterats grunduppgifter.

* Tillfällig leveransadress
* Leveransanvisningar
* Aviseringskommentarer
* Kontaktperson och telefonnummer
* Referenser och eventuella valideringsfält

All märkning, sortimentsstyrning, prissättning och fakturering ska fortsatt följa det littera som valdes vid inloggning.

# 13. Leveranssätt och nShift

Fraktmatris och fraktkostnadsmodell styrs i Jeeves och nShift per littera. Webbplatsen hämtar och visar tillgängliga leveranssätt, priser och leveranslöften.

## Regelverk och varukorgsvalidering

nShift-regelverket behöver tas fram i detalj. För att hålla litterats leveranslöfte måste leveranssätten valideras mot varukorgens faktiska innehåll.

* Express kan kräva att samtliga artiklar finns i rätt lager och inte är dropship eller beställningsvaror.
* Blockerande artiklar ska identifieras och förklaras för kunden.
* Kunden kan behöva ta bort blockerande artiklar för att ett lagerberoende leveranssätt ska bli tillgängligt.
* Skrymmande varor, farligt gods, pall och andra avgifter ska kommuniceras om de påverkar pris eller leveranslöfte.

## Hämta i butik

* Reservera i butik: artikeln finns i butiken för upphämtning.
* Beställ till butik: artikeln levereras till butiken enligt Jeeves leveransberäkningar.

## Hubbleverans och sampackning

Logiken och etiketteringen hanteras i Jeeves. Webben behöver kunna informera om att ordern går via hubb eller sampackning och vid behov visa både hubbadress och slutlig leveransadress.

# 14. GAP: Orderradslogik

Jeeves kan hantera separata orderrader och olika leveranslöften per rad, medan webben idag normalt grupperar samma artikel och kvantitet på en rad. Detta skapar ett gap vid delleveranser och olika leveransdatum.

* Delleveranser och delkvantiteter
* Leveranslöfte per orderrad
* Leveransdatum per orderrad
* Möjlig ordersplit beroende på lager och leveranssätt

# 15. GAP: Önskat leveransdatum

Önskat leveransdatum finns i UAT på ordernivå men är inte aktiverat. Ett framtida önskemål är stöd på orderradsnivå, exempelvis en hammare imorgon och en hammare om två veckor.

# 16. PunchOut och EDI

## PunchOut

Vid handel mot littera via PunchOut behöver användaren kopplas till rätt roll och littera. När kundvagnen skickas tillbaka behöver information om littera (LP), projekt och leveransplats följa med till kundens inköpssystem och därefter tillbaka i ordern till Alligo.

## EDI

Det behöver utredas hur kunden och handelskontexten ska identifieras i EDI-flödet: på kundnivå, för hela webbplatsen eller på litteranivå. Litterainformationen behöver kunna följa med i EDI-order, e-postflöden och andra relevanta orderkanaler.

# 17. Steg 2: möjliga framtida funktioner

## Mina sidor och dashboard

Som ett framtida steg kan Mina sidor kompletteras med en tydligare projekt- och litteraöversikt.

* Dashboard per littera
* Kostnadsuppföljning per projekt och littera
* Pågående leveranser och leveranshistorik
* Budgetuppföljning och avvikelser

# 18. Områden som främst hanteras i Jeeves

Följande områden hanteras primärt i Jeeves och påverkar webbplatsen indirekt:

* Fakturering per projekt och littera
* Bonushantering och ekonomisk uppföljning
* Fraktmatris och grundläggande fraktberäkning
* Hubbleveranser, sampackning och etikettering
* Leveransberäkningar och bryttider

Webbplatsens ansvar är främst att presentera resultatet av reglerna tydligt och säkerställa att kunden får rätt priser, sortiment, leveransalternativ och leveranslöften utifrån vald handelskontext.

|  |
| --- |
| **Samlad princip** Ordinarie handel styrs av användarens sortimentsroll. När ett littera väljs sätts sortimentsrollen ur spel och litterats sortiment, prislista, adress och leveransregler styr hela köpresan. Byte av kontext kräver att en påbörjad varukorg töms. |