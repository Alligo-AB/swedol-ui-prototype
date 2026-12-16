# PRD: On-Site Delivery (OSD), webb, mockupfokus

Version: arbetsversion 2026-12-10. Källor: `docs/on-site-delivery-sammanfattning.md` (fullständig sammanfattning, läses bara vid behov) och `docs/on-site-delivery-mockup-underlag.md`.

**Så används filerna:** en session per feature. Läs denna fil och sedan EN featurefil i `docs/osd/features/`. När featuren är klar: uppdatera statuskolumnen i kravindexet nedan och sidanteckningen i `docs/pages/`.

## 1. Bakgrund och mål

On-Site Delivery gör det möjligt att handla mot byggarbetsplatser, projekt och tillfälliga leveransplatser där vanliga kund- och adressstrukturer inte räcker. Projekt och littera (LP) blir centrala objekt som styr sortiment, priser, behörigheter, leveranssätt, leveranslöften, fraktregler och uppföljning.

Mål för webben: presentera resultatet av reglerna tydligt och se till att kunden får rätt priser, sortiment, leveransalternativ och leveranslöften utifrån vald handelskontext.

## 2. Omfattning

**Mockupfokus.** Detta PRD beskriver det som behövs för att bygga prototypens skärmar. Det är ingen komplett kravspecifikation för hela OSD-programmet.

| Ingår | Ingår inte (hanteras i Jeeves) |
|---|---|
| Val av handelskontext, aktivt littera, kontextbyte | Fakturering per projekt och littera |
| Startsida och dashboard på My Pages | Bonushantering, ekonomisk uppföljning |
| Användaradministration, orderhistorik | Fraktmatris och grundläggande fraktberäkning |
| Produktsida, varukorg, checkout, leveranssätt | Hubbleverans, sampackning, etikettering |
| Kända gap (som tillstånd) | Leveransberäkningar och bryttider |

Steg 2 (ritas senare): dashboard per littera, kostnads- och budgetuppföljning, pågående leveranser. Se feature 08.

## 3. Roller

| Roll | Gör |
|---|---|
| Användare | Handlar i ordinarie handel eller mot ett tillgängligt littera. Ser egna order. |
| Kundadministratör | Hanterar användare, roller och littera-kopplingar. Ser alla företagets order. |
| OSD-teamet (Alligo) | Sätter initialt upp roller, sortiment och littera i Jeeves. Ingen webbvy. |

## 4. Begrepp

| Begrepp | Betydelse |
|---|---|
| Kund | Som idag. |
| Projekt | Grupperar ett eller flera littera. Används för administration, uppföljning och rapportering. |
| Littera (LP) | Leveransplats. Operativ nivå som styr villkor och köpresa. En leveransadress med fler egenskaper. |
| Sortimentsroll | Styr visningsläge och ordinarie webbsortiment vid ordinarie handel. |
| Visningsläge | Öppet (hela sortimentet), Begränsat (bara rollens webbsortiment), Favorit (hela sortimentet, valda sortiment lyfts fram). |
| Ordinarie handel | Sortimentsrollen gäller. |
| Handel mot littera | Sortimentsrollen sätts ur spel. Littera styr sortiment, prislista, leveransregler, leveranssätt, adress och leveranslöften. |

Ett littera har: projekttillhörighet och märkning, en prislista, ett eller flera webbsortiment, leveransregler/leveranssätt/leveranslöften, kontakt- och aviseringsinfo, fler adressfält än en vanlig adress, tillfälliga leveransinstruktioner.

## 5. Regler som gäller alla features

1. Ordinarie handel styrs av sortimentsrollen. När ett littera väljs sätts rollen ur spel och littera styr hela köpresan.
2. Byte av kontext med full varukorg kräver att varukorgen töms, med varning och bekräftelse.
3. Ett sortiment kan innehålla Jeeves-hierarkier, artikelmammor och enskilda artiklar. En vald hierarki inkluderar alla underliggande artiklar. Negativa urval stöds inte i första versionen.
4. Jeeves styr leveransdatum, bryttider och tillgänglighet. Webben visar resultatet.
5. Datakedja: Jeeves (masterdata) till Occtoo (mellanlager) till Magento (kundupplevelse).
6. Märkning, sortimentsstyrning, prissättning och fakturering följer littera som valdes vid inloggning.

## 6. Mockupens regler (projektet)

ECO-designsystemet gäller (se `CLAUDE.md`): tokens, breakpoints (md = 769px), komponenter. Börja nya sidor från rätt mall. Mobbin används för struktur och flöde, aldrig stil. Mockdata är påhittad och ska markeras som prototyp. Fråga innan ett värde eller mönster uppfinns.

## 7. Kravindex

Status: `Ej påbörjad`, `Påbörjad`, `Klar (mock)`. Uppdateras av sessionen som gör featuren.

| Feature | Fil | Krav | Status |
|---|---|---|---|
| 01 Startsida och dashboard med val av littera | `features/01-startsida-dashboard.md` | OSD-01-01 till 06 | Klar (mock): A1, B1–B4 byggda i `mypages/startsida.html`; A2 och B5 medvetet utanför |
| 02 Aktivt littera och kontextbyte | `features/02-aktivt-littera-kontextbyte.md` | OSD-02-01 till 05 | Påbörjad (bar finns, modal saknas) |
| 03 Användaradministration | `features/03-anvandaradmin.md` | OSD-03-01 till 06 | Påbörjad (`users.html`) |
| 04 Orderhistorik | `features/04-orderhistorik.md` | OSD-04-01 till 04 | Ej påbörjad |
| 05 Produktsida | `features/05-produktsida.md` | OSD-05-01 till 06 | Påbörjad (`pdp.html`) |
| 06 Varukorg | `features/06-varukorg.md` | OSD-06-01 till 06 | Påbörjad (`cart.html`, littera-läge 2026-12-16) |
| 07 Checkout | `features/07-checkout.md` | OSD-07-01 till 06 | Ej påbörjad för OSD (`checkout.html` finns) |
| 08 Gap, PunchOut, steg 2 | `features/08-gap-steg2.md` | OSD-08-01 till 08 | Ej påbörjad (senare) |

## 8. Öppna frågor (samlade)

| # | Fråga | Berör |
|---|---|---|
| Q1 | Får kundadmin uppdatera litteraadresser? | 03 |
| Q2 | Får kundadmin stänga av littera? | 03 |
| Q3 | Får kundadmin skapa nya littera eller bara administrera befintliga? | 03 |
| Q4 | Kommer kundadministrationen i steg 2 efter piloter? | 03 |
| Q5 | Primär lagerkälla: levererande butik (om angiven på littera) eller Logistikcenter? Beror den på leveranssätt? | 05, 06, 07 |
| Q6 | Blir nya artiklar i en Jeeves-hierarki automatiskt tillgängliga i befintliga sortiment? | 03, 05 |
| Q7 | Slår framtida ändringar i Jeeves-hierarkin igenom i etablerade sortiment? | 03, 05 |
| Q8 | nShift-regelverket i detalj (vilka artiklar blockerar vilket leveranssätt) | 06, 07 |
| Q9 | Orderradslogik och önskat leveransdatum: med i första mockupen eller senare? | 06, 07, 08 |
| Q10 | Hur identifieras kund och kontext i EDI (kund, webbplats eller littera)? | 08 |
| Q11 | ~~Startsidans innehåll steg 1~~ Beslutat 2026-12-10: hälsning + aktiv kontext, genvägar, senaste order. Se feature 01. | 01 |
