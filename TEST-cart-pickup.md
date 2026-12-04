# Test: Köp & Hämta på PDP och i varukorgen

Gäller `pdp.html` och `cart.html`. Öppna `<adress>/pdp` i ett privat fönster, så att inget ligger kvar i sessionen. `<adress>` är Vercel-adressen (lokalt: `http://localhost:3055`).

Lagret i andra butiker än Borås är genererade mockvärden, så testet gäller just de här tre varianterna.

## 1. Välj Jönköping

1. Klicka "Tillgänglig i N butiker" under lagerraden.
2. Stäng av reglaget "Visar varuhus med produkt i lager", annars kan butiker utan lager vara dolda.
3. Klicka på kortet för Jönköping och stäng draweren. Rubriken i lagerblocket står nu Jönköping, med Jönköpings öppettider.

## 2. Lägg tre varianter i varukorgen, en gång var

Välj variant i storleksraden eller variantlistan längre ned och klicka "Lägg i varukorgen" varje gång.

| Variant | Borås | Jönköping | Vad du ska se |
|---|---|---|---|
| C52 | 0 | 10 | Köp-knappen är på |
| C44 | 100 | 14 | Köp-knappen är på |
| C62 | slut, utgående | 12 | Köp-knappen är på. Bara med Jönköping valt, annars står där "Utgått". |

## 3. Gå till varukorgen

Klicka "Till varukorgen" i toasten eller gå till `<adress>/cart`. Alla tre rader har "Hämta i butik (Jönköping)" förvalt. På C62 är Hemleverans avstängd ("Finns bara att hämta i butik").

## 4. Byt hämtbutik till Borås

Ändra Hämtbutik i sammanfattningen från Jönköping till Borås.

Förväntat resultat:

- C44 är kvar på hämtning (Borås har 100).
- C52 går till hemleverans, eftersom Borås har 0 och du inte valt hämtning själv. Raden får en varningsnotis.
- C62 går inte att köpa: båda valen är avstängda och raden har en stark varningsnotis ("Utgått och slut i Borås …") och en blek gul bakgrund.
- En toast räknar raderna som flyttats och de som inte går att köpa.
- Kassaknappen är grå. En gul notis med länkarna "Byt hämtbutik" och "Gå till raden" visas ovanför den. Under cirka 1281px bredd visas också den fasta baren "Åtgärda 1 vara".
- Raderna som ändrats tonas in (animation 2).

## 5. Testa blockeringen

1. Klicka "Gå till raden". Raden får en stark gul markering och ram i 4 sekunder.
2. Klicka "Byt hämtbutik" och välj Jönköping. Blockeringen, den gula bakgrunden och notisen försvinner, och den fasta baren byter till "Fortsätt till kassan".
3. Byt till Borås igen och klicka på papperskorgen på C62. Räknaren i fasta baren rullar (animation 1) och knappen blir "Fortsätt till kassan".

## Förval eller aktivt val

- Klicka själv på "Hämta i butik" på C52 innan du byter butik. Då blir raden kvar på hämtning med "Tillgänglig i butik inom 1–2 arbetsdagar", och ingen notis visas.
- Byter du tillbaka till Jönköping flyttar C52 tillbaka till hämtning, om du inte valt hemleverans själv.

## Genväg: fyll varukorgen direkt

Hoppa över steg 1–3. Öppna `<adress>/cart`, öppna konsolen (F12) och klistra in:

```js
sessionStorage.clear(); ['A','B','C'].forEach((x,k)=>ECO_MINICART.add({id:'t'+x,name:'Byxa '+x,desc:'',img:'/images/pdp-gallery-1.jpg',price:600,old:600,qty:1,size:'C6'+k,pick:{map:{'Borås':0,'Jönköping':12},webN:0,drop:false,gone:true,storeOnly:false}}))
```

Det ger tre varor som inte går att köpa i Borås men finns i Jönköping. Starta med Borås som hämtbutik för att se blockeringen.

## Kända begränsningar

- PDP kommer inte ihåg vald butik efter omladdning. Rubriken blir Borås igen.
- Mini carten visar inget leveranssätt per rad.
- Kassasteget finns inte. "Fortsätt till kassan" leder till `/checkout.html`.
- Fasta baren och mobilvyn är mest mätta, inte genomklickade.
