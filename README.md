# Copenaghen 2026 — tre programmi

Webapp per scegliere insieme a Ilenia uno dei tre programmi per il viaggio di nozze
a Copenaghen (26–29 settembre 2026): itinerari giorno per giorno, mappe con i
percorsi a piedi, cene, informazioni pratiche.

**Online:** https://stefanoserafin.github.io/copenaghen-2026/

## Com'è fatta

- Sito statico multi-file, nessun backend. `index.html` + `css/` + `js/` + `data/` + `img/`.
- Dati in `data/*.js` come `const`, caricati con `<script src>`: funziona anche aperto
  a doppio click (`file://`), senza server.
- Routing hash-based (`#/programma/A`, `#/mappa/B`, …) in `js/app.js`.
- Mappa: Leaflet (da unpkg) + tile OpenStreetMap. `js/mappa.js`.
- "Preferito" salvato in `localStorage`, solo sul dispositivo — nessuna sincronizzazione.
- Nessun dato di prenotazione (PIN, numeri, telefoni): quelli restano nel dossier privato
  `../` (fuori da questo repo).

## Aggiornare i contenuti

| Cosa | File |
| --- | --- |
| Testi dei 3 programmi, confronto | `data/programmi.js` |
| Schede dei luoghi (orari, prezzi, link) | `data/tappe.js` |
| Informazioni pratiche | `data/pratica.js` |
| Cene e checklist | `data/cene.js` |

## Rigenerare foto e percorsi

```bash
python3 tools/scarica_foto.py       # ri-scarica img/*.jpg da Wikimedia Commons + data/crediti.js
python3 tools/genera_percorsi.py    # ricalcola i tracciati a piedi -> data/percorsi.js
```

`tools/genera_percorsi.py` legge le coordinate da `data/tappe.js` e le catene di tappe
(`ROUTE_ORDER`) definite nello script: se cambi le tappe di una giornata, aggiorna anche lì.

## Deploy

Repo pubblico su GitHub, GitHub Pages da branch `main` (cartella root). `.nojekyll`
presente. Dopo `git push` il sito si aggiorna in 1–2 minuti.

## Crediti

Foto: Wikimedia Commons, licenze libere (vedi la pagina Crediti nel sito e `data/crediti.js`).
Mappa: © OpenStreetMap. Routing pedonale: Valhalla (OpenStreetMap).
