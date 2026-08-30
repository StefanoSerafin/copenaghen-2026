// data/cene.js — cena di luna di miele, alternative, checklist prenotazioni.
// Adattato da ../cene-e-prenotazioni.md. Prezzi indicativi 2026 a persona,
// menù senza vini: VERIFICARE sul sito del ristorante per le date del viaggio.

const CENE = {
  introLuna: 'Budget “medio”, ma con via libera a una cena da ricordare. Tre livelli, scegline uno. Le tavole di fine settembre 2026 sono già prenotabili adesso.',

  luna: [
    {
      nome: 'Kong Hans Kælder',
      livello: 'Il colpo grosso',
      stelle: '★★ Michelin',
      prezzo: '~DKK 2.600 a testa (menù, vini a parte)',
      quando: 'Solo venerdì e sabato sera → per voi sabato 26',
      testo: 'Cucina francese in una cantina a volte del Cinquecento (l’edificio più antico di Copenaghen), a Kongens Nytorv, 5 min dall’hotel. Candele, pietra, romanticissima. È la spesa più alta della lista.',
      link: 'https://www.konghans.dk/',
    },
    {
      nome: 'Alouette',
      livello: 'L’equilibrio ideale',
      stelle: '★ Michelin',
      prezzo: '~DKK 1.700–2.000 a testa',
      quando: 'Aperto anche altri giorni: sabato o lunedì',
      testo: 'New nordic in un ex stabile industriale a Islands Brygge, sala luminosa, servizio caldo, menù a sorpresa su ingredienti selezionati. “Impressive but approachable”.',
      link: 'https://www.exploretock.com/restaurantalouette',
    },
    {
      nome: 'Kokkeriet · oppure Høst',
      livello: 'Memorabile senza svenarsi',
      stelle: 'Kokkeriet ★ Michelin · Høst non stellato',
      prezzo: 'Kokkeriet ~DKK 700–1.200 (3/5/7 portate) · Høst ~DKK 550–650',
      quando: 'Sabato o lunedì',
      testo: 'Kokkeriet: cucina nordica moderna, si sceglie il numero di portate. Høst (gruppo Cofoco): non stellato ma premiato come ristorante meglio disegnato al mondo, interni fienile-scandi a lume di candela, il più facile da prenotare.',
      link: 'https://kokkeriet.dk/',
      link2: 'https://cofoco.dk/en/restaurant/hoest',
    },
  ],

  consiglioLuna: 'Se volete una serata da ricordare senza che il conto diventi il ricordo principale: Alouette, oppure Kokkeriet con il menù da 5 portate. Kong Hans solo se avete deciso di regalarvelo davvero.',

  alternative: [
    { nome: 'Barr', cosa: 'Brasserie nordica sul porto, cucina del Nord (schnitzel storico, birra, burro)', dove: 'Christianshavn', nota: 'Bella sala in legno, non ingessata. Ex sede del Noma. Prenotare.', link: 'https://www.restaurantbarr.com/' },
    { nome: 'Apollo Bar', cosa: 'Piattini e vini naturali nel cortile della Kunsthal Charlottenborg', dove: 'Nyhavn', nota: 'Perfetto per una cena leggera vicino all’hotel.', link: 'https://apollobar.dk/' },
    { nome: 'Aamanns 1921', cosa: 'Smørrebrød “gastronomico” servito a tavola', dove: 'Centro', nota: 'La versione fine del piatto danese. Prenotare.', link: 'https://aamanns.dk/' },
    { nome: 'Restaurant Kronborg / Told & Snaps', cosa: 'Smørrebrød classico + aquavite, a pranzo', dove: 'Centro', nota: 'Da mettere a pranzo, non a cena: chiudono presto.', link: 'https://restaurantkronborg.dk/' },
    { nome: 'Pompette', cosa: 'Wine bar di quartiere, vini naturali, piccoli piatti, 7/7', dove: 'Nørrebro', nota: 'Informale, per un dopo-cena o una cena leggerissima.', link: 'https://pompette.dk/' },
    { nome: 'Broens Gadekøkken', cosa: 'Cucina di strada all’aperto accanto al ponte', dove: 'Tra Nyhavn e Christianshavn', nota: 'Ripiego veloce e con vista, senza prenotare.', link: 'https://broensgadekoekken.dk/' },
    { nome: 'Reffen', cosa: 'Street food nei container a Refshaleøen', dove: 'Porto est', nota: 'Nel Programma B, domenica sera.', link: 'https://reffen.dk/' },
  ],

  checklist: [
    {
      quando: 'Adesso / appena possibile',
      voci: [
        'Cena importante di luna di miele — scegliere il ristorante e prenotare per sabato 26 (o lunedì 28). Kong Hans e le stelle vanno via presto.',
        'Check-in online Ryanair e carte d’imbarco sull’app (niente cartaceo).',
        'Visita guidata dell’Operaen (Programma B, o comunque se volete farla) — prenotare su kglteater.dk appena esce il calendario di fine settembre.',
      ],
    },
    {
      quando: 'Pochi giorni prima',
      voci: [
        'Giro in barca dei canali da Nyhavn (Programmi A “se bel tempo” e C) — Stromma si prende anche sul posto; Hey Captain (barchette da 12) va prenotato 2–3 giorni prima.',
        'Ristoranti delle alternative che volete fare (Barr, Aamanns) — 3–7 giorni prima.',
        'CopenHill: tetto e Rooftop Bar senza prenotazione. Solo sci / go-kart / arrampicata vanno prenotati su copenhill.dk.',
      ],
    },
    {
      quando: 'All’arrivo (sabato)',
      voci: [
        'Copenhagen City Pass Small 96h (~DKK 280 a testa) nell’app DOT Mobilbilletter, oppure decidere per i biglietti singoli.',
        'Biglietto treno per Louisiana (domenica): singolo A/R sull’app DSB, ~DKK 120 a testa.',
      ],
    },
    {
      quando: 'Non serve prenotare',
      voci: [
        'Louisiana (biglietto online lo stesso giorno), Rundetårn, Rosenborg, Glyptotek, Nationalmuseet, Torvehallerne, Nyhavn, battelli-bus del porto.',
      ],
    },
  ],
};
