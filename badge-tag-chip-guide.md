# Badge, Tag eller Chip? Förhållningslista med scenarion

Utkast 2026-12-01, skrivet utifrån de scenarion som togs upp under AE-3742. Det är ett arbetsdokument, inte en regel i designsystemet: inget i `.claude/skills/` eller `CLAUDE.md` är ändrat. Reglerna kommer från `eco-badge`, `eco-tag`, `eco-chip` och `selection-guide`.

## Grundfråga: vad gör det på sidan?

| Frågan | Svar | Komponent |
|---|---|---|
| Visar det ett läge: status, antal eller markering? | Ja | **Badge** |
| Visar det vad något tillhör: kategori, grupp, sortiment? | Ja | **Tag** (utan ×) |
| Är det ett filter som användaren redan har valt, och som kan tas bort med ×? | Ja | **Tag** (Remove tag) |
| Väljer eller avväljer användaren det, ett av flera korta alternativ? | Ja | **Chip** (filter-Chip, `aria-pressed`) |
| Tar det bort ett värde ur en lista som användaren har byggt? | Ja | **Chip** med × (borttagbart chip) |

Kort: **Tag = tillhör, Badge = läge, Chip = väljer.** Definitionen av Tag kommer från Figma-ramen `17345:28457` (beslut 2026-12-02): en etikett som kategoriserar eller grupperar innehåll, oftast inte interaktiv.

## Scenarion

| # | Scenario | Rätt komponent | Varför |
|---|---|---|---|
| 1 | Aktiva avtalssortiment under filterraden på produktlistan ("Elhandverktyg ×", "Handskar ×") | **Tag**, Grey, Medium | Valda filter som tas bort med ×. |
| 2 | De gröna sortimentsknapparna ovanför filterraden på Mitt sortiment | **Chip** (filter-Chip) | De väljs och avväljs. *Antagande: jag har bara sett skärmbilden, inte komponenten.* |
| 3 | Drawern "Avtalssortiment": vilka sortiment en produktvariant ingår i | **Tag**, utan × | Vad produktvarianten tillhör. Förutsätter att de inte är klickbara. |
| 4 | "Sortiment i rollen (4)" i drawern Lägg till ny användare | **Tag**, Grey, utan × | Samma som 3: vad rollen innehåller. |
| 5 | "Inte i ditt sortiment" på ersättningsprodukten (PDP, AE-3742) | **Badge Basic**, neutral grå, Weaker | Passiv status. Grå, inte gul: kunden har inte gjort fel. Kortet är också nedtonat (bild 40 %, pris dolt). |
| 6 | Välja vilka företag en lista ska delas med ("Dela lista") | **Chip** (filter-Chip), högst några få, sedan checkboxar | Flera korta val med markerat och omarkerat läge. Se flaggorna nedan. |

## Regler att hålla fast vid

1. **Aldrig × på ett filter-Chip.** × hör bara till ett borttagbart chip. Ett valt filter-Chip visas med svart ram och grå yta.
2. **× bara på ett aktivt filter.** En kategori- eller grupp-Tag har aldrig ×.
3. **Tag för tillhörighet**, Badge för läge. Sortimenten en produkt ingår i är Tag, "Inte i ditt sortiment" är Badge.
4. **Tag, Chip och Badge får inte se likadana ut i samma vy.** En grå ruta med × ska alltid betyda "aktivt filter".
5. **Status utan fel i grått.** Gult eller rött är för det som kunden behöver åtgärda.
6. **Många eller långa alternativ:** Checkboxlista med sök, inte Chips. Företagsnamn som "Toyota Material Handling Sweden AB" blir snabbt för bredda.

## Öppna punkter (kräver ditt beslut, inget är ändrat i Figma)

| Punkt | Läge |
|---|---|
| Figma-texten om Tag (`17345:28457`) nämnde inte aktiva filter med ×. | Löst 2026-12-02: meningen är tillagd i texten. Drawern Avtalssortiment (`13862:287895`) är rätt som Tag. |
| "Dela lista" (`2648:35589`): valda chips hade ×. | Löst 2026-12-01: valda chips har nu svart ram och grå yta utan ×. Kvar: ett chip heter fortfarande "Chip label". |
| "Dela lista": hur många företag kan en kund dela med? | Avgör om Chips räcker (några få) eller om en checkboxlista med sök behövs. |
| Är sortimenten i Avtalssortiment-drawern klickbara? | Om ja (klick filtrerar listan) gäller scenario 2, inte 3. |
