/* Mock data (prototype): projects, their littera and each littera's web assortments. One source for
   mypages/users.html (littera in the user drawer and table) and partials/littera.html (context dialog, start page).
   Names are made up; the real ones are set up with the customer. Littera is the choice, the project is metadata. */
window.ECO_PROJEKT = {
  'Bygga bro':      { 'Brofäste A': ['Skor', 'Varselkläder'], 'Brofäste D': ['Skyddsutrustning', 'Handskar', 'Varselkläder'] },
  'Tunnel Syd':     { 'Schakt 1': [], 'Schakt 2': ['Verktyg', 'Belysning'] },
  'Kvarteret Eken': { 'Port 3': [], 'Lastkaj B': ['Förbrukning'] }
};
/* The logged-in mock user (Stina, administrator). Same person as the first row of users.html; her littera are the ones the start page dialog offers. */
window.ECO_INLOGGAD = { namn: 'Stina Carlström', roll: 'Administratör', email: 'stina.carlstrom@bolagsnamn.se', littera: ['Brofäste A', 'Brofäste D', 'Schakt 2'] };
/* Role of the logged-in mock user (prototype scenario): 'admin' (default) | 'anvandare'. */
window.ECO_ROLL = function () { var r = localStorage.getItem('eco-role'); return r === 'anvandare' ? r : 'admin'; };
window.ECO_ROLL_NAMN = { admin: 'Administratör', anvandare: 'Användare' };
/* Users per littera, matching the seed in users.html (Stina included). */
window.ECO_ANTAL = { 'Brofäste A': 7, 'Brofäste D': 13, 'Schakt 2': 7 };
/* Scenario "många littera" (startsida.html): extra projects so the picker needs a search. Not part of users.html. */
window.ECO_FLER = {
  'Hamnkajen':       { 'Ponton 1': ['Verktyg'], 'Ponton 2': [], 'Kran 4': ['Skyddsutrustning'] },
  'Norra Station':   { 'Hus A': ['Varselkläder', 'Skor'], 'Hus B': [], 'Garage': ['Belysning'] },
  'Skola Björken':   { 'Gymnastiksal': ['Förbrukning'], 'Kök': [], 'Tak': ['Skyddsutrustning'] },
  'Väg 73':          { 'Etapp 1': ['Varselkläder'], 'Etapp 2': ['Varselkläder', 'Handskar'], 'Bro 7': [] }
};
/* Where each littera is supplied from (prototype mock): a store name (stock = that store's stock) or 'central' (logistics centre, the web stock). Used by pdp.html. */
window.ECO_LITTERA_LAGER = { 'Brofäste A': 'Borås', 'Brofäste D': 'central', 'Schakt 1': 'Göteborg Backa', 'Schakt 2': 'Göteborg Backa', 'Port 3': 'central', 'Lastkaj B': 'Borås' };
