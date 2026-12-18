# 01 Startsida och dashboard med val av littera

**Läs först:** `docs/osd/prd.md`. Läs `docs/pages/mypages.md` och `docs/pages/menu-minicart.md` vid behov.

## Syfte

En genomarbetad startsida för inloggade (My Pages) där rätt handelskontext väljs och där vanliga ingångar finns, bland annat orderhistorik. Valet av littera ska få en riktig plats i flödet.

## Krav

| ID | Krav | Källa |
|---|---|---|
| OSD-01-01 | Efter inloggning väljer användaren handelskontext: ordinarie handel eller ett tillgängligt littera. | §3 |
| OSD-01-02 | Tillgängliga littera följer användarens behörighet. Utan littera-behörighet visas valet inte, bara ordinarie handel. | §3 |
| OSD-01-03 | Varje littera visas med projekt och littera-namn. Littera grupperas under sitt projekt. | §3, prototypen |
| OSD-01-04 | "Handla som vanligt" (ordinarie handel) är förvalt. | prototypen |
| OSD-01-05 | Startsidan visar aktiv kontext och anpassar sina genvägar efter den. | förslag |
| OSD-01-06 | Startsidan har en ingång till orderhistorik (feature 04). | användaren |

## Förslag på startsidans innehåll (Q11, behöver godkännas)

- Hälsning och aktiv kontext (ordinarie handel eller projekt + littera, med "Byt").
- Genvägar: Orderhistorik, Användare (admin), Adressbok, Varukorg.
- Senaste order (3 rader) med länk till orderhistoriken.
- Steg 2, inte nu: kostnad per littera, pågående leveranser, budgetavvikelser.

## Skärmar och tillstånd

1. Val av kontext (dialog efter inloggning): ordinarie handel, lista med projekt och littera.
2. Startsida, ordinarie handel.
3. Startsida, handel mot littera (projekt och littera framträdande).
4. Användare utan littera-behörighet: inget val visas.
5. Tomt tillstånd: inga order än.
Kontrollera xs, sm, md och lg separat (sm ser ut som mobil).

## Behöver research

- Mobbin (struktur och flöde, aldrig stil): inloggade startsidor/dashboards för B2B, kontextväljare (workspace/organisation/projekt-växlare) och val efter inloggning. Redovisa fynd som numrerad lista med en rad varför, och låt användaren välja.
- Förslag på vad som visas först, innan något byggs (se Q11).

## Finns redan i repot

- `mypages/startsida.html` (ersatte `dashboard_test.html` 2026-12-10; scenarioväljare `?scenario=foretag|littera|bestallare|tom|full|manga`, enligt koden 2026-12-14).
- `mypages/partials/littera.html`: dialog, bar under headern, tillstånd i `localStorage` (`eco-login`, `eco-littera`, `eco-scenario`; delas mellan flikar, `storage`-event uppdaterar öppna flikar).
- `mypages/mypages-template.html` är mallen för inloggade sidor.

## Öppet

Beslutat 2026-12-10: startsidan ersätter `dashboard_test.html` (nu `startsida.html`). Byggt: A1, B1–B4. Ej byggt: A2 (sök i dialogen), B5 (steg 2). Orderhistorik (feature 04) finns inte än: "Visa alla order", orderrader och genvägen Orderhistorik har `href="#"`.

## Klart när

- Alla fem skärmar går att nå med scenarioväljaren.
- Valet av littera sparas och följer med till övriga sidor via headern.
- Kontrollerat vid cirka 375, 700 och 1024+ px, med mus och tangentbord.
- Statusen i `prd.md` och `docs/pages/mypages.md` är uppdaterade.

## Startprompt (klistra in i en ny session)

> Läs docs/osd/prd.md och docs/osd/features/01-startsida-dashboard.md. Börja med att söka inspiration i Mobbin för kontextväljare och startsidor för inloggade B2B-användare, och föreslå startsidans innehåll som numrerad lista. Bygg inget förrän jag valt. Följ CLAUDE.md och ECO. Fråga innan du uppfinner värden.

## Konceptsida (2026-12-14)

`mypages/startsida-koncept.html` är en kopia av startsidan för disposition och framtida förslag. Innehåll utanför PRD (attest, faktura, saldo, statistik) får visas där som påhittad mockdata (användarbeslut). "Ditt saldo" = den pott företaget tilldelat användaren att handla för. PRD ändras inte. Byggt: punkt 1 "Att göra" (max fem rader, viktigast först, döljs när tom, faktura och attest bara för administratör).

Layout (2026-12-14): bento-rutnät, skarpa hörn. Desktop 12 kolumner: Att göra (8, två rader) | Kontext (4) och Ditt saldo (4); "Vad vill du göra idag?" (12); Ordrar (8) | Fakturor (4, bara administratör); Sortiment (6) | Statistik (6). Under 769px en kolumn: kontext, att göra, genvägar, saldo, ordrar, fakturor, sortiment, statistik. Gula littera-baren under headern finns kvar (användarbeslut). Fakturor, Sortiment och Statistik är platshållare. "Ditt saldo" är byggt (mock): kvar av tilldelad pott + färgkodad stapel (grön över 50 %, gul 20–50 %, röd under 20 %, gränserna är antagna) med badge i ord. Stapeln är ett nytt mönster, ECO har ingen förloppsstapel.

Littera-kortet (konceptsidan) visar i littera-läge: nästa leverans och bryttid, leveransadress, webbsortiment och tillfällig instruktion (bara när den finns). Leverans, adress och instruktion är påhittad mockdata; i verkligheten från Jeeves/littera.

Layout ändrad 2026-12-14 (ersätter radspannet ovan): desktop har två fristående kolumner, huvud (8): Att göra, genvägar, ordrar; sida (4): kontext, saldo, fakturor. Under dem Sortiment | Statistik (6+6). Ingen ruta sträcks efter grannen. Mobilordningen är oförändrad.

Konceptsidan (2026-12-14): företag utan littera-behörighet ser inget kontextkort; saldot ligger då överst i sidokolumnen.

Konceptsidan (2026-12-14, på prov): genvägarna ”Vad vill du göra idag?” ligger som egen rad direkt under hälsningen, utan vit ruta, före kontext och Att göra.

Konceptsidan, genvägar (2026-12-14): samma genvägar som tidigare (Orderhistorik, Användare, Adressbok, Varukorg). Lång text från md (769px): ”Se dina beställningar”, ”Hantera dina användare”, ”Dina leveransadresser” och för varukorgen ”Slutför ditt köp (n artiklar)” eller, när den är tom, ”Börja handla” (länk till /). Saklig ton, inget spexigt; kort text under.

Konceptsidan (2026-12-14): varje rad i Senaste order har en knapp, Blank XSmall, bara ikon (kopiera, med tooltip), i radens slut,, som lägger orderns artiklar i varukorgen och öppnar minicarten. Mockdata: samma två artiklar för alla order.
