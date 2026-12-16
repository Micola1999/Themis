/* ==========================================================================
   CATALOGO DELLE BORSE
   --------------------------------------------------------------------------
   Questo è l'unico file da modificare per aggiungere, togliere o cambiare
   una borsa. Per aggiungerne una:
     1. metti le foto in assets/img/borse/ (meglio verticali 4:5, circa 1000 px di larghezza);
     2. copia uno dei blocchi { ... } qui sotto e cambia i valori;
     3. "id" deve essere unico, minuscolo e senza spazi: diventa l'indirizzo
        della pagina (borsa.html?b=id).
   "tipo" e "colore" devono essere una delle chiavi di TIPI e COLORI.
   I testi tra [parentesi quadre] sono da completare.
   ========================================================================== */

window.THEMIS = window.THEMIS || {};

window.THEMIS.TIPI = {
  mano: 'Borsa a mano',
  spalla: 'A spalla',
  shopper: 'Shopper',
  mini: 'Mini'
};

window.THEMIS.COLORI = {
  crema: { nome: 'Crema', campione: '#EDE3D1' },
  tortora: { nome: 'Tortora', campione: '#A39383' },
  marrone: { nome: 'Marrone', campione: '#7A4E30' },
  fucsia: { nome: 'Fucsia', campione: '#D6247A' },
  blu: { nome: 'Blu', campione: '#3A2FC4' },
  multicolor: { nome: 'Multicolor', campione: 'conic-gradient(#D6247A, #E8A33A, #3A8FC4, #6B8E4E, #7A4E30, #D6247A)' }
};

window.THEMIS.BORSE = [
  {
    id: 'bambu',
    nome: 'Bambù',
    tipo: 'mano',
    colore: 'crema',
    foto: ['assets/img/borse/crema-bambu.jpg'],
    alt: 'Borsa all’uncinetto color crema con manico in bambù, sul banco di lavoro',
    descrizione: 'Borsa a mano all’uncinetto a punto grosso, color crema, con manico in bambù. [Completa con filato, occasioni d’uso e dettagli.]',
    dettagli: { materiale: '[Filato]', misure: '[L × A × P cm]', manico: 'Bambù', tempi: '[X settimane]', cura: '[Istruzioni di lavaggio]' }
  },
  {
    id: 'frange',
    nome: 'Frange',
    tipo: 'mano',
    colore: 'marrone',
    foto: ['assets/img/borse/frange-marrone.jpg'],
    alt: 'Borsa a mano marrone con frange e manico tondo',
    descrizione: 'Borsa a mano color cuoio con frange lunghe e manico tondo. [Completa con filato, occasioni d’uso e dettagli.]',
    dettagli: { materiale: '[Filato]', misure: '[L × A × P cm]', manico: 'Tondo', tempi: '[X settimane]', cura: '[Istruzioni di lavaggio]' }
  },
  {
    id: 'catena',
    nome: 'Catena',
    tipo: 'spalla',
    colore: 'tortora',
    foto: ['assets/img/borse/catena-tortora.jpg'],
    alt: 'Borsa all’uncinetto color tortora con catena dorata',
    descrizione: 'Borsa a punto grosso color tortora, da portare a spalla con la catena dorata. [Completa con filato, occasioni d’uso e dettagli.]',
    dettagli: { materiale: '[Filato]', misure: '[L × A × P cm]', manico: 'Catena dorata', tempi: '[X settimane]', cura: '[Istruzioni di lavaggio]' }
  },
  {
    id: 'secchiello',
    nome: 'Secchiello',
    tipo: 'spalla',
    colore: 'multicolor',
    foto: ['assets/img/borse/secchiello-multicolor.jpg'],
    alt: 'Borsa a secchiello a riccioli multicolor con tracolla scura',
    descrizione: 'Secchiello a riccioli multicolor con chiusura a coulisse e tracolla. [Completa con filato, occasioni d’uso e dettagli.]',
    dettagli: { materiale: '[Filato]', misure: '[L × A × P cm]', manico: 'Tracolla', tempi: '[X settimane]', cura: '[Istruzioni di lavaggio]' }
  },
  {
    id: 'shopper',
    nome: 'Shopper',
    tipo: 'shopper',
    colore: 'fucsia',
    foto: ['assets/img/borse/shopper-fucsia.jpg'],
    alt: 'Shopper fucsia all’uncinetto con due manici',
    descrizione: 'Shopper fucsia all’uncinetto con due manici. [Completa con filato, occasioni d’uso e dettagli.]',
    dettagli: { materiale: '[Filato]', misure: '[L × A × P cm]', manico: 'Doppio manico', tempi: '[X settimane]', cura: '[Istruzioni di lavaggio]' }
  },
  {
    id: 'mini',
    nome: 'Mini',
    tipo: 'mini',
    colore: 'blu',
    foto: ['assets/img/borse/mini-blu.jpg'],
    alt: 'Mini borsa blu elettrico all’uncinetto, tenuta in mano',
    descrizione: 'Mini borsa blu elettrico all’uncinetto. [Completa con filato, occasioni d’uso e dettagli.]',
    dettagli: { materiale: '[Filato]', misure: '[L × A × P cm]', manico: '[Tipo di manico]', tempi: '[X settimane]', cura: '[Istruzioni di lavaggio]' }
  }
];

/* Contatti usati in tutto il sito. */
window.THEMIS.CONTATTI = {
  instagram: 'https://www.instagram.com/themis.creations/',
  messaggio: 'https://ig.me/m/themis.creations',
  email: '' // es. 'ciao@themis.it' — se vuoto, il bottone email resta nascosto
};
