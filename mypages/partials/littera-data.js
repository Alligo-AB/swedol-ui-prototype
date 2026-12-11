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
