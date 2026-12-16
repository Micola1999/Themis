# Themis · crocheting and more

Sito vetrina delle borse all’uncinetto Themis. È un sito statico in HTML, CSS e JavaScript, senza build: si pubblica così com’è su Netlify.

## Struttura

| File | Cosa contiene |
| --- | --- |
| `index.html` | Home: apertura, collezione con filtri, chi sono, su misura, Instagram, contatti |
| `borsa.html` | Pagina della singola borsa (`borsa.html?b=bambu`) |
| `404.html` | Pagina per gli indirizzi che non esistono |
| `assets/js/borse.js` | **Catalogo**: borse, tipologie, colori, contatti |
| `assets/js/main.js` | Menu da telefono, filtri, pagina borsa |
| `assets/css/style.css` | Stile (colori in cima al file) |
| `assets/img/` | Foto delle borse, logo, favicon |
| `netlify.toml` | Impostazioni per Netlify |

## Aggiungere o modificare una borsa

Si modifica solo `assets/js/borse.js`:

1. Metti le foto in `assets/img/borse/`: meglio verticali (4:5), circa 1000 px di larghezza, in JPG.
2. Copia un blocco `{ ... }` della lista `BORSE` e cambia i valori.
   - `id`: unico, minuscolo, senza spazi (diventa `borsa.html?b=id`).
   - `tipo`: una delle chiavi di `TIPI` (`mano`, `spalla`, `shopper`, `mini`).
   - `colore`: una delle chiavi di `COLORI`.
   - `foto`: una o più foto. Con più foto la pagina mostra anche le miniature.
3. Per un nuovo colore o una nuova tipologia aggiungili in `COLORI` o `TIPI`. Nei filtri compaiono solo quelli usati da almeno una borsa.

## Da completare

- Email in `CONTATTI.email` (in `borse.js`): finché è vuota, il bottone email non si vede.
- I testi tra `[parentesi quadre]`:
  - in `index.html`: due righe su di te e i tempi di realizzazione;
  - in `borse.js`: filato, misure, tempi e cura di ogni borsa.
- Nomi veri dei modelli: ora ci sono nomi descrittivi (Bambù, Frange, Catena, …).
- Foto in alta risoluzione: quelle attuali vengono da Instagram (circa 640 px).

## Provarlo sul computer

Dalla cartella del progetto:

```bash
python3 -m http.server 8080
```

Poi apri http://localhost:8080.

## Pubblicare su Netlify

1. Su Netlify scegli **Add new site → Import an existing project** e collega il repository GitHub `Themis`.
2. Lascia vuoto il *build command* e metti `.` come *publish directory*. Li legge comunque da `netlify.toml`.
3. Ogni push sul branch `main` aggiorna il sito.

In alternativa trascina la cartella su https://app.netlify.com/drop.

Dopo aver collegato il dominio, metti l’indirizzo completo nel tag `og:image` di `index.html` (per esempio `https://tuodominio.it/assets/img/og-image.jpg`). Così l’anteprima appare quando condividi il link.
