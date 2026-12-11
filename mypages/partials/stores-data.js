/* Mock data (prototype): 13 Swedol stores, opening hours profiles and store services. Used by partials/store-picker.html
   (the "Välj butik" drawers in the main menu). pdp.html still carries its own copy for the stock drawer; keep names and hours equal.
   Names, addresses and hours are made up from public store names; the real ones come from the store API. */
(function () {
  var HRS = { A: { wk: '06:30 - 17:00', sat: '09:00 - 13:00', sun: 'Stängt' }, B: { wk: '07:00 - 18:00', sat: 'Stängt', sun: 'Stängt' }, C: { wk: '06:30 - 17:00', sat: 'Stängt', sun: 'Stängt' }, D: { wk: '07:00 - 17:00', sat: '09:00 - 14:00', sun: '10:00 - 14:00' } };
  var HRS_OF = { 'Arlandastad': 'D', 'Arninge': 'D', 'Bromma': 'D', 'Solna': 'D', 'Uppsala': 'A', 'Borås': 'A', 'Göteborg Backa': 'A', 'Jönköping': 'B', 'Linköping': 'B', 'Örebro': 'B', 'Malmö Fosie': 'C', 'Eskilstuna': 'C', 'Borlänge': 'C' };
  var SVC_OF = ['sfkt', 'sf', 'skt', 'sfkt', 'st', 'sfkt', 'sk', 'sfkt', 'sf', 'sfkt', 'st', 'sfkt', 'skt'];
  var LIST = [['Arlandastad', 'Voltgatan 9, Arlandastad, 195 60, Stockholms län', 59.65, 17.93], ['Arninge', 'Leverantörsvägen 17, Täby, 187 66, Stockholms län', 59.46, 18.13],
    ['Borås', 'Göteborgsvägen 185, Borås, 504 63, Västra Götalands län', 57.72, 12.94], ['Borlänge', 'Mästargatan 7, Borlänge, 781 71, Dalarna', 60.48, 15.43],
    ['Bromma', 'Ranhammarsvägen 12, Bromma, 168 67, Stockholms län', 59.34, 17.94], ['Eskilstuna', 'Kungsgatan 42, Eskilstuna, 632 20, Södermanlands län', 59.37, 16.51],
    ['Göteborg Backa', 'Exportgatan 22, Göteborg, 422 46, Västra Götalands län', 57.75, 11.95], ['Jönköping', 'Elmiavägen 3, Jönköping, 553 10, Jönköpings län', 57.78, 14.16],
    ['Linköping', 'Västra Svedengatan 2, Linköping, 582 73, Östergötlands län', 58.41, 15.62], ['Malmö Fosie', 'Jägershillsgatan 18, Malmö, 213 75, Skåne län', 55.56, 13.04],
    ['Solna', 'Hemvärnsgatan 18, Solna, 171 54, Stockholms län', 59.37, 18.0], ['Uppsala', 'Boländerna 14, Uppsala, 754 50, Uppsala län', 59.86, 17.64], ['Örebro', 'Bergsmansvägen 4, Örebro, 703 61, Örebro län', 59.27, 15.21]]
    .map(function (a, i) { return { id: i, name: a[0], addr: a[1], lat: a[2], lon: a[3], hrs: HRS[HRS_OF[a[0]] || 'A'], svc: SVC_OF[i] }; });
  /* services: key -> [icon file in /images/svc-<icon>.svg, title, paragraphs, link word] (texts for the first from Figma 4580:20285, the rest placeholders) */
  var SVC = {
    s: ['hose-crimping', 'Slangpressning i butik', ['Swedol hjälper dig med slangpressning i butik. Vi åtgärdar slitna eller trasiga slangar för att minska säkerhetsrisker. Med en avancerad maskinpark pressar vi slangar i olika material och mått.', 'Du hittar även kopplingar, ventiler och tillbehör hos oss – snabbt, säkert och professionellt!'], 'slangpressning'],
    f: ['foot-scan', 'Fotskanning i butik', ['Vi mäter dina fötter i butiken så att du hittar skyddsskor som passar just dig.'], 'fotskanning'],
    t: ['clothing-print', 'Klädtryck i butik', ['Vi trycker företagets logotyp på arbetskläder direkt i butiken.'], 'klädtryck'],
    k: ['chain-workshop', 'Kättingverkstad i butik', ['Vi tillverkar och reparerar kättingar och lyftslingor i butiken.'], 'kättingverkstad']
  };
  window.ECO_STORES = {
    list: LIST,
    services: SVC,
    me: { lat: 58.0, lon: 13.5 },   /* mock position for the geolocator */
    byName: function (n) { return LIST.filter(function (s) { return s.name === n; })[0] || null; },
    km: function (a, b) { var r = Math.PI / 180, d = Math.pow(Math.sin((b.lat - a.lat) * r / 2), 2) + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.pow(Math.sin((b.lon - a.lon) * r / 2), 2); return 2 * 6371 * Math.asin(Math.sqrt(d)) * 1.2; },
    hoursToday: function (s) { var d = (new Date().getDay() + 6) % 7; return d < 5 ? s.hrs.wk : d === 5 ? s.hrs.sat : s.hrs.sun; }
  };
})();
