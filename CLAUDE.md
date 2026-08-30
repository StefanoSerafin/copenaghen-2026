# copenaghen-2026 (sito) — istruzioni per Claude Code

## Cos'è
Webapp pubblica per far scegliere a Stefano e Ilenia uno dei tre programmi del
viaggio di nozze a Copenaghen (26–29 set 2026). Repo git **annidato** dentro il
Claude Workspace (`Personali/Copenaghen/sito/`), ignorato dal `.gitignore` della
root, con remote e storia propri → `github.com/stefanoserafin/copenaghen-2026`,
servito da GitHub Pages.

Il **dossier privato** con i dati di prenotazione è nella cartella sopra
(`Personali/Copenaghen/*.md`): NON va in questo repo.

## Architettura (stesso pattern di islanda-2026)
- Multi-file: `index.html` + `css/` + `js/` + `data/` + `img/`. Niente build.
- Dati in `data/*.js` come `const`, caricati con `<script src>` — funziona anche da `file://`.
- Routing hash-based in `js/app.js`. Viste: Home, Programmi (confronto), Programma A/B/C,
  Mappa (con switch A/B/C), Cene, Info, Crediti.
- Mappa `js/mappa.js` (`CopMap`), adattata da `islanda-2026/js/map-module.js`: pin
  numerati per giorno, tracciati a piedi da `data/percorsi.js`, tile OpenStreetMap
  (keyless), Leaflet da unpkg (unica eccezione no-CDN, come islanda e mak-crm).
- `js/gallery.js` = lightbox foto, nessuna libreria.
- "Preferito" in `localStorage` (`cph_preferito`), per-dispositivo, nessun backend.

## Regole
- **Mai** mettere nel repo: PIN hotel, numeri di prenotazione, codice Ryanair,
  telefoni, importo cauzione. Solo itinerari, info pratiche, link pubblici.
- Foto **solo** con licenza libera (CC0 / PD / CC BY / CC BY-SA), scaricate da
  `tools/scarica_foto.py`, creditate in `data/crediti.js` e nella pagina Crediti.
- Target iPhone Safari: `addEventListener` dentro `DOMContentLoaded`, niente feature
  che richiedano permessi, layout mobile-first.

## Tool offline (mai a runtime)
- `tools/scarica_foto.py` — `img/*.jpg` + `data/crediti.js` da Wikimedia Commons.
  Il dict `FOTO` mappa slug → articolo Wikipedia o File: esplicito.
- `tools/genera_percorsi.py` — `data/percorsi.js`: routing pedonale Valhalla
  (`valhalla1.openstreetmap.de`, keyless) sulle catene di tappe in `ROUTE_ORDER`.
  Legge le coordinate da `data/tappe.js`. Se cambi le tappe di un giorno,
  aggiorna `ROUTE_ORDER` e rilancia.

## Stato
Prima versione completa (agosto 2026), non ancora pushata. In attesa che Stefano
scelga un programma; poi si può evidenziare la scelta o togliere gli altri due.

## Deploy
`git add . && git commit && git push`. GitHub Pages: Settings → Pages → branch `main`,
cartella `/ (root)`. `.nojekyll` già presente.
