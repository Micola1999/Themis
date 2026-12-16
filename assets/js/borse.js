/* ==========================================================================
   CATALOGO: BORSE E COSTUMI
   --------------------------------------------------------------------------
   Questo è l'unico file da modificare per aggiungere, togliere o cambiare
   una creazione (borsa o costume). Per aggiungerne una:
     1. metti le foto in assets/img/borse/ o assets/img/costumi/ (meglio verticali 4:5, circa 1000 px di larghezza);
     2. copia uno dei blocchi { ... } qui sotto e cambia i valori;
     3. "id" deve essere unico, minuscolo e senza spazi: diventa l'indirizzo
        della pagina (borsa.html?b=id).
   Per i costumi usa tipo: 'costume' e, in dettagli, "taglia" al posto di "manico".
   "tipo" e "colore" devono essere una delle chiavi di TIPI e COLORI.
   Stesso modello in più colori: un solo blocco con "varianti", una per
   colore (colore, foto, alt). La prima è la foto di copertina.
   Se le versioni differiscono per altro (es. iniziali), ogni variante ha
   anche una "etichetta", mostrata sul pulsante di scelta.
   I testi tra [parentesi quadre] sono da completare.
   ========================================================================== */

window.THEMIS = window.THEMIS || {};

window.THEMIS.TIPI = {
  mano: 'Borsa a mano',
  spalla: 'A spalla',
  pochette: 'Pochette',
  shopper: 'Shopper',
  mini: 'Mini',
  juta: 'Juta personalizzata',
  costume: 'Costumi'
};

window.THEMIS.COLORI = {
  crema: { nome: 'Crema', campione: '#EDE3D1' },
  bianco: { nome: 'Bianco', campione: '#FAF8F4' },
  naturale: { nome: 'Juta naturale', campione: '#C4A57A' },
  sabbia: { nome: 'Beige', campione: '#D2B07E' },
  tortora: { nome: 'Tortora', campione: '#A39383' },
  grigio: { nome: 'Grigio', campione: '#6E6A68' },
  marrone: { nome: 'Marrone', campione: '#7A4E30' },
  nero: { nome: 'Nero', campione: '#1F1C1B' },
  lilla: { nome: 'Lilla', campione: '#8E6BC0' },
  rosa: { nome: 'Rosa', campione: '#E3A3C4' },
  fucsia: { nome: 'Fucsia', campione: '#D6247A' },
  rosso: { nome: 'Rosso', campione: '#C8262C' },
  arancione: { nome: 'Arancione', campione: '#EB5A1E' },
  giallo: { nome: 'Giallo', campione: '#F2C230' },
  verde: { nome: 'Verde acqua', campione: '#6FB8A0' },
  verdebosco: { nome: 'Verde bosco', campione: '#1F3D30' },
  azzurro: { nome: 'Azzurro', campione: '#4F92D6' },
  blu: { nome: 'Blu', campione: '#3A2FC4' },
  multicolor: { nome: 'Multicolor', campione: 'conic-gradient(#D6247A, #E8A33A, #3A8FC4, #6B8E4E, #7A4E30, #D6247A)' }
};

window.THEMIS.BORSE = [
  { id:'stella', nome:'Stella', tipo:'spalla',
    varianti:[
      { colore:'arancione', foto:['assets/img/borse/catena-arancione.jpg'], alt:'Borsa all’uncinetto arancione con catena intrecciata, tra i fiori', manico:'Catena argentata', vecchioId:'catena-arancione' },
      { colore:'azzurro', foto:['assets/img/borse/catena-azzurra.jpg'], alt:'Borsa all’uncinetto azzurra con catena argentata', manico:'Catena argentata', vecchioId:'catena-azzurra' },
      { colore:'lilla', foto:['assets/img/borse/stella-lilla.jpg'], alt:'Borsa Stella all’uncinetto lilla con catena argentata, tenuta in mano', manico:'Catena argentata' },
      { colore:'sabbia', foto:['assets/img/borse/stella-beige.jpg'], alt:'Borsa Stella all’uncinetto beige con catena dorata e nastro, tenuta in mano', manico:'Catena dorata' },
      { colore:'verdebosco', foto:['assets/img/borse/catena-verde.jpg'], alt:'Borsa all’uncinetto verde bosco con catena dorata', manico:'Catena dorata' }
    ],
    descrizione:'Borsa all’uncinetto con la catena intrecciata lungo i bordi, da portare a mano o a spalla.',
    dettagli:{ materiale:'[Filato]', misure:'[L × A × P cm]', manico:'Catena', tempi:'[X settimane]', cura:'[Istruzioni di lavaggio]' } },
  { id:'katy', nome:'Katy', tipo:'pochette', colore:'bianco', foto:['assets/img/borse/katy.jpg','assets/img/borse/pochette-bianca.jpg','assets/img/borse/katy-2.jpg'], alt:'Borsa Katy bianca all’uncinetto con patta e catena dorata',
    descrizione:'Borsa all’uncinetto bianca con patta e catena dorata.',
    dettagli:{ materiale:'[Filato]', misure:'[L × A × P cm]', manico:'Catena dorata', tempi:'[X settimane]', cura:'[Istruzioni di lavaggio]' } },
  { id:'catena', nome:'Catena', tipo:'spalla', colore:'tortora', foto:['assets/img/borse/catena-tortora-45.jpg'], alt:'Borsa all’uncinetto color tortora con catena dorata',
    descrizione:'Borsa a punto grosso color tortora, da portare a spalla con la catena dorata.',
    dettagli:{ materiale:'[Filato]', misure:'[L × A × P cm]', manico:'Catena dorata', tempi:'[X settimane]', cura:'[Istruzioni di lavaggio]' } },
  { id:'frange', nome:'Frange', tipo:'mano', colore:'marrone', foto:['assets/img/borse/frange-1.jpg','assets/img/borse/frange-2.jpg','assets/img/borse/frange-3.jpg','assets/img/borse/frange-4.jpg'], alt:'Borsa a mano marrone con frange e manico tondo',
    descrizione:'Borsa a mano color cuoio con frange lunghe e manico tondo.',
    dettagli:{ materiale:'[Filato]', misure:'[L × A × P cm]', manico:'Tondo', tempi:'[X settimane]', cura:'[Istruzioni di lavaggio]' } },
  { id:'bambu', nome:'Bamboo', tipo:'mano', colore:'crema', foto:['assets/img/borse/crema-bambu.jpg','assets/img/borse/bamboo-mano.jpg','assets/img/borse/bamboo-2.jpg'], alt:'Borsa all’uncinetto color crema con manico in bambù, sul banco di lavoro',
    descrizione:'Borsa a mano all’uncinetto a punto grosso, color crema, con manico in bambù.',
    dettagli:{ materiale:'[Filato]', misure:'[L × A × P cm]', manico:'Bambù', tempi:'[X settimane]', cura:'[Istruzioni di lavaggio]' } },
  { id:'anello', nome:'Ava', tipo:'mano',
    varianti:[
      { colore:'grigio', foto:['assets/img/borse/anello-grigia.jpg'], alt:'Borsa Ava a rete grigia all’uncinetto con manico ad anello dorato, appesa a un ramo' },
      { colore:'nero', foto:['assets/img/borse/ava-nera.jpg'], alt:'Borsa Ava a rete nera all’uncinetto con manico ad anello dorato, tenuta in mano' }
    ],
    descrizione:'Borsa a mano a punto rete con manico ad anello dorato.',
    dettagli:{ materiale:'[Filato]', misure:'[L × A × P cm]', manico:'Anello dorato', tempi:'[X settimane]', cura:'[Istruzioni di lavaggio]' } },
  { id:'spalla-nera', nome:'Nyx', tipo:'spalla', colore:'nero', foto:['assets/img/borse/nyx-1.jpg','assets/img/borse/nyx-2.jpg','assets/img/borse/nyx-3.jpg'], alt:'Borsa Nyx a spalla nera all’uncinetto con catena dorata',
    descrizione:'Borsa a spalla nera all’uncinetto con catena dorata.',
    dettagli:{ materiale:'[Filato]', misure:'[L × A × P cm]', manico:'Catena dorata', tempi:'[X settimane]', cura:'[Istruzioni di lavaggio]' } },
  { id:'secchiello', nome:'Ispirazione', tipo:'spalla', colore:'multicolor', foto:['assets/img/borse/secchiello-45.jpg'], alt:'Borsa a secchiello a riccioli multicolor con tracolla scura',
    descrizione:'Secchiello a riccioli multicolor con chiusura a coulisse e tracolla.',
    dettagli:{ materiale:'[Filato]', misure:'[L × A × P cm]', manico:'Tracolla', tempi:'[X settimane]', cura:'[Istruzioni di lavaggio]' } },
  { id:'pochette', nome:'Hailey', tipo:'pochette', colore:'rosa', foto:['assets/img/borse/pochette-rosa.jpg','assets/img/borse/hailey-2.jpg'], alt:'Pochette rosa all’uncinetto con catenella dorata, appesa a una porta colorata',
    descrizione:'Pochette all’uncinetto con patta e catenella dorata.',
    dettagli:{ materiale:'[Filato]', misure:'[L × A × P cm]', manico:'Catenella dorata', tempi:'[X settimane]', cura:'[Istruzioni di lavaggio]' } },
  { id:'pochette-frange', nome:'Khloe', tipo:'pochette', colore:'bianco', foto:['assets/img/borse/pochette-frange-bianca.jpg'], alt:'Pochette bianca intrecciata con frange, tenuta in mano',
    descrizione:'Pochette bianca intrecciata con frange.',
    dettagli:{ materiale:'[Filato]', misure:'[L × A × P cm]', manico:'Senza manico', tempi:'[X settimane]', cura:'[Istruzioni di lavaggio]' } },
  { id:'intreccio', nome:'Dafne', tipo:'shopper',
    varianti:[
      { colore:'azzurro', foto:['assets/img/borse/dafne-azzurra.jpg'], alt:'Borsa Dafne azzurra a punto intrecciato con manici a treccia, al mare', manico:'Manici a treccia' },
      { colore:'fucsia', foto:['assets/img/borse/shopper-fucsia.jpg'], alt:'Borsa Dafne fucsia all’uncinetto con due manici', manico:'Doppio manico', vecchioId:'shopper' }
    ],
    descrizione:'Shopper all’uncinetto, capiente e colorata.',
    dettagli:{ materiale:'[Filato]', misure:'[L × A × P cm]', manico:'Doppio manico', tempi:'[X settimane]', cura:'[Istruzioni di lavaggio]' } },
  { id:'mini', nome:'Mini', tipo:'mini', colore:'blu', foto:['assets/img/borse/mini-mare.jpg','assets/img/borse/mini-blu-2.jpg'], alt:'Mini borsa blu elettrico all’uncinetto, tenuta in mano',
    descrizione:'Mini borsa blu elettrico all’uncinetto.',
    dettagli:{ materiale:'[Filato]', misure:'[L × A × P cm]', manico:'[Tipo di manico]', tempi:'[X settimane]', cura:'[Istruzioni di lavaggio]' } },
  { id:'juta-personalizzabile', nome:'Juta personalizzabile', tipo:'juta', scelta:'Versione',
    varianti:[
      { etichetta:'Trio', colore:'naturale', foto:['assets/img/borse/juta-insieme.jpg'], alt:'Tre borse in juta con le scritte Sun, Beach e Summer su uno scoglio sul mare' },
      { etichetta:'Beach', colore:'naturale', foto:['assets/img/borse/juta-beach.jpg'], alt:'Borsa in juta con scritta Beach, nastro azzurro e pizzo, sugli scogli', vecchioId:'juta-beach' },
      { etichetta:'Summer', colore:'naturale', foto:['assets/img/borse/juta-summer.jpg'], alt:'Borsa in juta con scritta Summer tenuta in mano al mare', vecchioId:'juta-summer' },
      { etichetta:'Cate', colore:'naturale', foto:['assets/img/borse/juta-cate.jpg'], alt:'Borsa in juta con il nome Cate ricamato, portata in un prato', vecchioId:'juta-cate' }
    ],
    descrizione:'Borsa in juta personalizzabile con la scritta, il nome o le iniziali che preferisci, con nastri e passamanerie a scelta.',
    dettagli:{ materiale:'Juta con passamaneria', misure:'[L × A × P cm]', manico:'Manici in corda', tempi:'[X settimane]', cura:'[Istruzioni di lavaggio]' } },
  { id:'juta-iniziali', nome:'Juta con iniziali', tipo:'juta', scelta:'Versione',
    varianti:[
      { etichetta:'CL', colore:'naturale', foto:['assets/img/borse/juta-cl.jpg'], alt:'Borsa in juta con iniziali CL e pizzo bianco, nell’erba', vecchioId:'juta-iniziali-cl' },
      { etichetta:'CM', colore:'naturale', foto:['assets/img/borse/juta-cm.jpg'], alt:'Borsa in juta con iniziali CM e nastro bianco, su un tavolino', vecchioId:'juta-iniziali-cm' },
      { etichetta:'CG', colore:'naturale', foto:['assets/img/borse/juta-cg.jpg'], alt:'Borsa in juta con iniziali CG, nastro azzurro e pompon', vecchioId:'juta-iniziali-cg' }
    ],
    descrizione:'Borsa in juta personalizzata con le iniziali ricamate, rifinita con frange o pompon. Anche con le tue iniziali.',
    dettagli:{ materiale:'Juta con passamaneria', misure:'[L × A × P cm]', manico:'Manici in corda', tempi:'[X settimane]', cura:'[Istruzioni di lavaggio]' } },
  { id:'bikini-stella', nome:'Bikini Stella', tipo:'costume', colore:'verde', foto:['assets/img/costumi/stella-acqua.jpg','assets/img/costumi/stella-2.jpg'], alt:'Bikini all’uncinetto verde acqua con stella marina sul top',
    descrizione:'Bikini all’uncinetto verde acqua con il top a forma di stella marina.',
    dettagli:{ materiale:'[Filato]', taglia:'[Taglie disponibili]', tempi:'[X settimane]', cura:'[Istruzioni di lavaggio]' } },
  { id:'bikini-rosso', nome:'Bikini rosso', tipo:'costume', colore:'rosso', foto:['assets/img/costumi/rosso.jpg','assets/img/costumi/rosso-2.jpg'], alt:'Bikini rosso all’uncinetto indossato in acqua, con una stella marina',
    descrizione:'Bikini rosso all’uncinetto.',
    dettagli:{ materiale:'[Filato]', taglia:'[Taglie disponibili]', tempi:'[X settimane]', cura:'[Istruzioni di lavaggio]' } },
  { id:'bikini-fuoco', nome:'Bikini Fuoco', tipo:'costume', colore:'rosso', foto:['assets/img/costumi/fuoco-1.jpg','assets/img/costumi/fuoco-3.jpg'], alt:'Top di bikini all’uncinetto a triangoli rossi e arancioni accanto alla piscina',
    descrizione:'Bikini all’uncinetto a triangoli, nei toni del rosso e dell’arancio.',
    dettagli:{ materiale:'[Filato]', taglia:'[Taglie disponibili]', tempi:'[X settimane]', cura:'[Istruzioni di lavaggio]' } },
  { id:'bikini-giallo', nome:'Bikini giallo', tipo:'costume', colore:'giallo', foto:['assets/img/costumi/giallo.jpg'], alt:'Bikini giallo all’uncinetto indossato su una barca',
    descrizione:'Bikini giallo all’uncinetto.',
    dettagli:{ materiale:'[Filato]', taglia:'[Taglie disponibili]', tempi:'[X settimane]', cura:'[Istruzioni di lavaggio]' } }
];

/* Contatti usati in tutto il sito. */
window.THEMIS.CONTATTI = {
  instagram: 'https://www.instagram.com/themis.creations/',
  messaggio: 'https://ig.me/m/themis.creations',
  email: '' // es. 'ciao@themis.it' — se vuoto, il bottone email resta nascosto
};
