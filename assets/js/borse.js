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
  tortora: { nome: 'Tortora', campione: '#A39383' },
  grigio: { nome: 'Grigio', campione: '#6E6A68' },
  marrone: { nome: 'Marrone', campione: '#7A4E30' },
  nero: { nome: 'Nero', campione: '#1F1C1B' },
  rosa: { nome: 'Rosa', campione: '#E3A3C4' },
  fucsia: { nome: 'Fucsia', campione: '#D6247A' },
  rosso: { nome: 'Rosso', campione: '#C8262C' },
  arancione: { nome: 'Arancione', campione: '#EB5A1E' },
  giallo: { nome: 'Giallo', campione: '#F2C230' },
  verde: { nome: 'Verde acqua', campione: '#6FB8A0' },
  azzurro: { nome: 'Azzurro', campione: '#4F92D6' },
  blu: { nome: 'Blu', campione: '#3A2FC4' },
  multicolor: { nome: 'Multicolor', campione: 'conic-gradient(#D6247A, #E8A33A, #3A8FC4, #6B8E4E, #7A4E30, #D6247A)' }
};

window.THEMIS.BORSE = [
  { id:'bambu', nome:'Bambù', tipo:'mano', colore:'crema', foto:['assets/img/borse/crema-bambu.jpg'], alt:'Borsa all’uncinetto color crema con manico in bambù, sul banco di lavoro',
    descrizione:'Borsa a mano all’uncinetto a punto grosso, color crema, con manico in bambù. [Completa con filato e dettagli.]',
    dettagli:{ materiale:'[Filato]', misure:'[L × A × P cm]', manico:'Bambù', tempi:'[X settimane]', cura:'[Istruzioni di lavaggio]' } },
  { id:'frange', nome:'Frange', tipo:'mano', colore:'marrone', foto:['assets/img/borse/frange-marrone.jpg'], alt:'Borsa a mano marrone con frange e manico tondo',
    descrizione:'Borsa a mano color cuoio con frange lunghe e manico tondo. [Completa con filato e dettagli.]',
    dettagli:{ materiale:'[Filato]', misure:'[L × A × P cm]', manico:'Tondo', tempi:'[X settimane]', cura:'[Istruzioni di lavaggio]' } },
  { id:'anello', nome:'Anello', tipo:'mano', colore:'grigio', foto:['assets/img/borse/anello-grigia.jpg'], alt:'Borsa a rete grigia all’uncinetto con manico ad anello dorato, appesa a un ramo',
    descrizione:'Borsa a mano a punto rete, grigia, con manico ad anello dorato. [Completa con filato e dettagli.]',
    dettagli:{ materiale:'[Filato]', misure:'[L × A × P cm]', manico:'Anello dorato', tempi:'[X settimane]', cura:'[Istruzioni di lavaggio]' } },
  { id:'catena', nome:'Catena', tipo:'spalla', colore:'tortora', foto:['assets/img/borse/catena-tortora.jpg'], alt:'Borsa all’uncinetto color tortora con catena dorata',
    descrizione:'Borsa a punto grosso color tortora, da portare a spalla con la catena dorata. [Completa con filato e dettagli.]',
    dettagli:{ materiale:'[Filato]', misure:'[L × A × P cm]', manico:'Catena dorata', tempi:'[X settimane]', cura:'[Istruzioni di lavaggio]' } },
  { id:'catena-azzurra', nome:'Catena azzurra', tipo:'spalla', colore:'azzurro', foto:['assets/img/borse/catena-azzurra.jpg'], alt:'Borsa all’uncinetto azzurra con catena argentata',
    descrizione:'Borsa all’uncinetto azzurra con catena argentata intrecciata. [Completa con filato e dettagli.]',
    dettagli:{ materiale:'[Filato]', misure:'[L × A × P cm]', manico:'Catena argentata', tempi:'[X settimane]', cura:'[Istruzioni di lavaggio]' } },
  { id:'catena-arancione', nome:'Catena arancione', tipo:'spalla', colore:'arancione', foto:['assets/img/borse/catena-arancione.jpg'], alt:'Borsa all’uncinetto arancione con catena dorata tra i fiori',
    descrizione:'Borsa all’uncinetto arancione con catena dorata intrecciata. [Completa con filato e dettagli.]',
    dettagli:{ materiale:'[Filato]', misure:'[L × A × P cm]', manico:'Catena dorata', tempi:'[X settimane]', cura:'[Istruzioni di lavaggio]' } },
  { id:'spalla-nera', nome:'Nera', tipo:'spalla', colore:'nero', foto:['assets/img/borse/spalla-nera.jpg'], alt:'Borsa a spalla nera all’uncinetto con catena dorata',
    descrizione:'Borsa a spalla nera all’uncinetto con catena dorata. [Completa con filato e dettagli.]',
    dettagli:{ materiale:'[Filato]', misure:'[L × A × P cm]', manico:'Catena dorata', tempi:'[X settimane]', cura:'[Istruzioni di lavaggio]' } },
  { id:'secchiello', nome:'Secchiello', tipo:'spalla', colore:'multicolor', foto:['assets/img/borse/secchiello-multicolor.jpg'], alt:'Borsa a secchiello a riccioli multicolor con tracolla scura',
    descrizione:'Secchiello a riccioli multicolor con chiusura a coulisse e tracolla. [Completa con filato e dettagli.]',
    dettagli:{ materiale:'[Filato]', misure:'[L × A × P cm]', manico:'Tracolla', tempi:'[X settimane]', cura:'[Istruzioni di lavaggio]' } },
  { id:'pochette-bianca', nome:'Pochette bianca', tipo:'pochette', colore:'bianco', foto:['assets/img/borse/pochette-bianca.jpg'], alt:'Pochette bianca all’uncinetto con catenella dorata, appesa a una porta viola',
    descrizione:'Pochette bianca all’uncinetto con catenella dorata. [Completa con filato e dettagli.]',
    dettagli:{ materiale:'[Filato]', misure:'[L × A × P cm]', manico:'Catenella dorata', tempi:'[X settimane]', cura:'[Istruzioni di lavaggio]' } },
  { id:'pochette-rosa', nome:'Pochette rosa', tipo:'pochette', colore:'rosa', foto:['assets/img/borse/pochette-rosa.jpg'], alt:'Pochette rosa all’uncinetto con catenella dorata, appesa a una porta colorata',
    descrizione:'Pochette rosa all’uncinetto con catenella dorata. [Completa con filato e dettagli.]',
    dettagli:{ materiale:'[Filato]', misure:'[L × A × P cm]', manico:'Catenella dorata', tempi:'[X settimane]', cura:'[Istruzioni di lavaggio]' } },
  { id:'pochette-tortora', nome:'Pochette tortora', tipo:'pochette', colore:'tortora', foto:['assets/img/borse/pochette-tortora.jpg'], alt:'Pochette color tortora all’uncinetto con catena dorata',
    descrizione:'Pochette color tortora all’uncinetto con catena dorata. [Completa con filato e dettagli.]',
    dettagli:{ materiale:'[Filato]', misure:'[L × A × P cm]', manico:'Catena dorata', tempi:'[X settimane]', cura:'[Istruzioni di lavaggio]' } },
  { id:'pochette-frange', nome:'Pochette frange', tipo:'pochette', colore:'bianco', foto:['assets/img/borse/pochette-frange-bianca.jpg'], alt:'Pochette bianca intrecciata con frange, tenuta in mano',
    descrizione:'Pochette bianca intrecciata con frange. [Completa con filato e dettagli.]',
    dettagli:{ materiale:'[Filato]', misure:'[L × A × P cm]', manico:'Senza manico', tempi:'[X settimane]', cura:'[Istruzioni di lavaggio]' } },
  { id:'shopper', nome:'Shopper', tipo:'shopper', colore:'fucsia', foto:['assets/img/borse/shopper-fucsia.jpg'], alt:'Shopper fucsia all’uncinetto con due manici',
    descrizione:'Shopper fucsia all’uncinetto con due manici. [Completa con filato e dettagli.]',
    dettagli:{ materiale:'[Filato]', misure:'[L × A × P cm]', manico:'Doppio manico', tempi:'[X settimane]', cura:'[Istruzioni di lavaggio]' } },
  { id:'intreccio', nome:'Intreccio', tipo:'shopper', colore:'azzurro', foto:['assets/img/borse/intreccio-azzurra.jpg'], alt:'Shopper azzurra a punto intrecciato con manici a treccia, al mare',
    descrizione:'Shopper azzurra a punto intrecciato con manici a treccia. [Completa con filato e dettagli.]',
    dettagli:{ materiale:'[Filato]', misure:'[L × A × P cm]', manico:'Manici a treccia', tempi:'[X settimane]', cura:'[Istruzioni di lavaggio]' } },
  { id:'mini', nome:'Mini', tipo:'mini', colore:'blu', foto:['assets/img/borse/mini-blu.jpg'], alt:'Mini borsa blu elettrico all’uncinetto, tenuta in mano',
    descrizione:'Mini borsa blu elettrico all’uncinetto. [Completa con filato e dettagli.]',
    dettagli:{ materiale:'[Filato]', misure:'[L × A × P cm]', manico:'[Tipo di manico]', tempi:'[X settimane]', cura:'[Istruzioni di lavaggio]' } },
  { id:'juta-beach', nome:'Juta «Beach»', tipo:'juta', colore:'naturale', foto:['assets/img/borse/juta-beach.jpg'], alt:'Borsa in juta con scritta Beach, nastro azzurro e pizzo, sugli scogli',
    descrizione:'Borsa in juta personalizzata con la scritta «Beach», nastro azzurro e pizzo. Anche con il tuo nome o le tue iniziali.',
    dettagli:{ materiale:'Juta con passamaneria', misure:'[L × A × P cm]', manico:'Manici in corda', tempi:'[X settimane]', cura:'[Istruzioni di lavaggio]' } },
  { id:'juta-summer', nome:'Juta «Summer»', tipo:'juta', colore:'naturale', foto:['assets/img/borse/juta-summer.jpg'], alt:'Borsa in juta con scritta Summer tenuta in mano al mare',
    descrizione:'Borsa in juta personalizzata con la scritta «Summer». Anche con il tuo nome o le tue iniziali.',
    dettagli:{ materiale:'Juta con passamaneria', misure:'[L × A × P cm]', manico:'Manici in corda', tempi:'[X settimane]', cura:'[Istruzioni di lavaggio]' } },
  { id:'juta-cate', nome:'Juta «Cate»', tipo:'juta', colore:'naturale', foto:['assets/img/borse/juta-cate.jpg'], alt:'Borsa in juta con il nome Cate ricamato, portata in un prato',
    descrizione:'Borsa in juta personalizzata con un nome ricamato. Anche con il tuo nome o le tue iniziali.',
    dettagli:{ materiale:'Juta con passamaneria', misure:'[L × A × P cm]', manico:'Manici in corda', tempi:'[X settimane]', cura:'[Istruzioni di lavaggio]' } },
  { id:'juta-iniziali-cg', nome:'Juta iniziali CG', tipo:'juta', colore:'naturale', foto:['assets/img/borse/juta-cg.jpg'], alt:'Borsa in juta con iniziali CG, nastro azzurro e pompon',
    descrizione:'Borsa in juta personalizzata con iniziali, nastro azzurro e pompon. Anche con le tue iniziali.',
    dettagli:{ materiale:'Juta con passamaneria', misure:'[L × A × P cm]', manico:'Manici in corda', tempi:'[X settimane]', cura:'[Istruzioni di lavaggio]' } },
  { id:'juta-iniziali-cl', nome:'Juta iniziali CL', tipo:'juta', colore:'naturale', foto:['assets/img/borse/juta-cl.jpg'], alt:'Borsa in juta con iniziali CL e pizzo bianco, nell’erba',
    descrizione:'Borsa in juta personalizzata con iniziali e pizzo bianco. Anche con le tue iniziali.',
    dettagli:{ materiale:'Juta con passamaneria', misure:'[L × A × P cm]', manico:'Manici in corda', tempi:'[X settimane]', cura:'[Istruzioni di lavaggio]' } },
  { id:'juta-iniziali-cm', nome:'Juta iniziali CM', tipo:'juta', colore:'naturale', foto:['assets/img/borse/juta-cm.jpg'], alt:'Borsa in juta con iniziali CM e nastro bianco, su un tavolino',
    descrizione:'Borsa in juta personalizzata con iniziali e nastro bianco. Anche con le tue iniziali.',
    dettagli:{ materiale:'Juta con passamaneria', misure:'[L × A × P cm]', manico:'Manici in corda', tempi:'[X settimane]', cura:'[Istruzioni di lavaggio]' } },
  { id:'bikini-stella', nome:'Bikini Stella', tipo:'costume', colore:'verde', foto:['assets/img/costumi/stella-acqua.jpg'], alt:'Bikini all’uncinetto verde acqua con stella marina sul top',
    descrizione:'Bikini all’uncinetto verde acqua con il top a forma di stella marina. [Completa con filato e dettagli.]',
    dettagli:{ materiale:'[Filato]', taglia:'[Taglie disponibili]', tempi:'[X settimane]', cura:'[Istruzioni di lavaggio]' } },
  { id:'bikini-rosso', nome:'Bikini rosso', tipo:'costume', colore:'rosso', foto:['assets/img/costumi/rosso.jpg'], alt:'Bikini rosso all’uncinetto indossato in acqua, con una stella marina',
    descrizione:'Bikini rosso all’uncinetto. [Completa con filato e dettagli.]',
    dettagli:{ materiale:'[Filato]', taglia:'[Taglie disponibili]', tempi:'[X settimane]', cura:'[Istruzioni di lavaggio]' } },
  { id:'bikini-fuoco', nome:'Bikini Fuoco', tipo:'costume', colore:'rosso', foto:['assets/img/costumi/rosso-arancio.jpg'], alt:'Top di bikini all’uncinetto a triangoli rossi e arancioni accanto alla piscina',
    descrizione:'Bikini all’uncinetto a triangoli, nei toni del rosso e dell’arancio. [Completa con filato e dettagli.]',
    dettagli:{ materiale:'[Filato]', taglia:'[Taglie disponibili]', tempi:'[X settimane]', cura:'[Istruzioni di lavaggio]' } },
  { id:'bikini-giallo', nome:'Bikini giallo', tipo:'costume', colore:'giallo', foto:['assets/img/costumi/giallo.jpg'], alt:'Bikini giallo all’uncinetto indossato su una barca',
    descrizione:'Bikini giallo all’uncinetto. [Completa con filato e dettagli.]',
    dettagli:{ materiale:'[Filato]', taglia:'[Taglie disponibili]', tempi:'[X settimane]', cura:'[Istruzioni di lavaggio]' } }
];

/* Contatti usati in tutto il sito. */
window.THEMIS.CONTATTI = {
  instagram: 'https://www.instagram.com/themis.creations/',
  messaggio: 'https://ig.me/m/themis.creations',
  email: '' // es. 'ciao@themis.it' — se vuoto, il bottone email resta nascosto
};
