// data/programmi.js
// I 3 programmi alternativi per Copenaghen 26–29 settembre 2026.
// Contenuto adattato dal dossier ../programmi.md.
//
// Struttura di ogni programma:
//   id, nome, sottotitolo, tagline, hero (slug foto), consigliato (bool),
//   meta: { ritmo, km, anima, meteo, perChi }
//   giorni: [ { n, data, titolo, sintesi, tipo?, treno?, voci: [ { ora, titolo, testo, tappa?, spostamento? } ] } ]
//   mappa: [ { s: slug, g: giorno } ]   -> pin da mostrare sulla mappa del programma
//
// I tracciati a piedi tra le tappe sono in data/percorsi.js (generato da
// tools/genera_percorsi.py). Le tappe raggiunte in bus/metro/treno restano
// pin isolati: il testo della giornata spiega come arrivarci.

const VINCOLI = [
  { g: 'Sab 26', t: 'Atterraggio 11:10, transfer privato → hotel ~12:15. Camera dalle 15:00.', libero: 'Pomeriggio + sera. Da tenere leggero: è il giorno dopo il matrimonio.' },
  { g: 'Dom 27', t: 'Louisiana si può fare solo oggi (lunedì è chiuso, martedì c’è il volo serale). La domenica chiude alle 18:00.', libero: 'Sera in città.' },
  { g: 'Lun 28', t: 'Chiusi il lunedì: Glyptotek, SMK, Designmuseum. Giornata all’aperto: architettura, castelli, mercati.', libero: 'Tutto il giorno.' },
  { g: 'Mar 29', t: 'Check-out entro le 12:00 (bagagli in deposito). Uscita dall’hotel ~16:30, metro M2 per l’aeroporto, volo 19:40.', libero: 'Mattina + primo pomeriggio, senza rientrare in hotel salvo bagagli.' },
];

const PROGRAMMI = [
  // ============================================================ A
  {
    id: 'A',
    nome: 'Il meglio, con calma',
    sottotitolo: 'Programma A',
    tagline: 'Ritmo umano: una cosa importante la mattina, una il pomeriggio, sere senza fretta. Tiene insieme design, cibo e arte senza sbilanciarsi.',
    hero: 'hero-a',
    consigliato: true,
    meta: {
      ritmo: 'Medio · ~7–9 km al giorno',
      km: 8,
      anima: 'Equilibrata, un po’ di tutto',
      meteo: 'Buona tenuta con la pioggia (Rundetårn, Rosenborg, Glyptotek al coperto)',
      perChi: 'Volete vedere il meglio senza correre',
    },
    giorni: [
      {
        n: 1, data: 'Sabato 26 settembre', titolo: 'Arrivo e centro storico',
        sintesi: 'Transfer, pranzo al mercato, passeggiata leggera fino a Nyhavn e vista sull’Opera al tramonto. Sera: la cena di nozze.',
        voci: [
          { ora: '12:15', titolo: 'Arrivo a Babette', testo: 'Il transfer privato vi porta in hotel. Deposito bagagli (camera dalle 15:00).' },
          { ora: '12:45', titolo: 'Pranzo a Torvehallerne', tappa: 'torvehallerne', testo: 'Smørrebrød, ostriche, un cardamom bun. 12 min a piedi.' },
          { ora: '14:00', titolo: 'Kongens Have e Bredgade', tappa: 'kongens-have', testo: 'Passeggiata leggera tra i tigli, poi giù per Bredgade verso l’hotel. Check-in 15:00, doccia, riposo.' },
          { ora: '16:30', titolo: 'Nyhavn e Kongens Nytorv', tappa: 'nyhavn', testo: 'Un bicchiere al canale mentre cambia la luce.' },
          { ora: '17:30', titolo: 'Lungo il porto fino all’Opera', tappa: 'operaen', testo: 'Fino a Inderhavnsbroen e Ofelia Plads: l’Operaen si vede dall’altra sponda mentre cala il sole.', spostamento: '15 min a piedi' },
          { ora: '19:30', titolo: 'Cena di luna di miele', testo: 'Vedi la sezione Cene. Se è Kong Hans Kælder, è a Kongens Nytorv, 5 min.' },
        ],
      },
      {
        n: 2, data: 'Domenica 27 settembre', titolo: 'Gita a Louisiana', tipo: 'gita',
        treno: 'Treno Kystbanen da Østerport (~10:20) → Humlebæk (~11:00), poi 15 min a piedi. Ritorno nel tardo pomeriggio. Biglietto DSB ~DKK 120 A/R a testa (fuori dal City Pass Small).',
        sintesi: 'Museo, parco di sculture sul mare, pranzo alla caffetteria con vista. Rientro per cena rilassata in città.',
        voci: [
          { ora: '09:00', titolo: 'Colazione in hotel' },
          { ora: '10:00', titolo: 'A Østerport, poi treno', testo: '12 min a piedi fino alla stazione, Kystbanen verso nord.' },
          { ora: '11:30', titolo: 'Louisiana Museum of Modern Art', tappa: 'louisiana', testo: 'Collezione permanente, ala Giacometti, mostre temporanee, parco di sculture sull’Øresund. Pranzo alla caffetteria affacciata sul mare.' },
          { ora: '16:45', titolo: 'Treno di ritorno', testo: 'A Østerport verso le 17:30, rientro in hotel e riposo.' },
          { ora: '19:30', titolo: 'Cena rilassata', testo: 'In Indre By, o taglieri e vino in un wine bar (Pompette, Ancestrale).' },
        ],
      },
      {
        n: 3, data: 'Lunedì 28 settembre', titolo: 'Quartiere latino, castello, CopenHill',
        sintesi: 'Torre a spirale, gioielli della corona, poi il tetto di CopenHill con un drink alla fine.',
        voci: [
          { ora: '10:00', titolo: 'Rundetårn', tappa: 'rundetaarn', testo: 'La rampa a spirale fino alla terrazza panoramica. 12 min a piedi.' },
          { ora: '10:45', titolo: 'Quartiere latino', testo: 'Købmagergade, la piazzetta di Gråbrødretorv, le librerie.' },
          { ora: '11:30', titolo: 'Castello di Rosenborg', tappa: 'rosenborg', testo: 'Appartamenti reali e gioielli della corona nel seminterrato. ~1h15.' },
          { ora: '13:00', titolo: 'Pranzo veloce', tappa: 'torvehallerne', testo: 'A Torvehallerne o a Nørreport.' },
          { ora: '14:15', titolo: 'In bus verso Amager', testo: 'Bus 2A fino a CopenHill, ~30 min.', spostamento: 'bus 2A' },
          { ora: '15:00', titolo: 'CopenHill', tappa: 'copenhill', testo: 'Camminata sul sentiero del tetto fino a 85 m, poi drink al Rooftop Bar con vista su porto e Øresund.' },
          { ora: '17:00', titolo: 'Rientro in centro' },
          { ora: '19:30', titolo: 'Cena', testo: 'Sul porto a Christianshavn (Barr, se non avete già cenato lì) o in centro.' },
        ],
      },
      {
        n: 4, data: 'Martedì 29 settembre', titolo: 'Ultimo mattino',
        sintesi: 'Un museo o un giro in barca, ultimo shopping di design, poi metro per l’aeroporto.',
        voci: [
          { ora: '09:00', titolo: 'Colazione e check-out', testo: 'Check-out entro le 12:00, bagagli in deposito.' },
          { ora: '09:45', titolo: 'Ny Carlsberg Glyptotek', tappa: 'glyptotek', testo: 'Antichità egizie e romane, impressionisti, il giardino d’inverno con la palma. In alternativa, se il tempo è bello, giro in barca dei canali da Nyhavn.' },
          { ora: '12:15', titolo: 'Pranzo in centro', testo: 'O ultimo giro a Torvehallerne.' },
          { ora: '14:00', titolo: 'Strøget e Illums Bolighus', testo: 'Design danese, un caffè.' },
          { ora: '16:00', titolo: 'Ritiro bagagli' },
          { ora: '16:30', titolo: 'Metro per l’aeroporto', testo: 'A piedi a Kongens Nytorv, poi M2 “Lufthavnen”. A CPH verso le 17:15. Volo FR2989 alle 19:40.', spostamento: 'metro M2' },
        ],
      },
    ],
    mappa: [
      { s: 'torvehallerne', g: 1 }, { s: 'kongens-have', g: 1 }, { s: 'nyhavn', g: 1 }, { s: 'amalienborg', g: 1 }, { s: 'operaen', g: 1 },
      { s: 'rundetaarn', g: 3 }, { s: 'rosenborg', g: 3 }, { s: 'copenhill', g: 3 },
      { s: 'glyptotek', g: 4 },
    ],
  },

  // ============================================================ B
  {
    id: 'B',
    nome: 'Architettura & Design',
    sottotitolo: 'Programma B',
    tagline: 'Edifici-icona, il quartiere-manifesto di BIG a Ørestad, la visita guidata dell’Opera, lo street food post-industriale, le botteghe di Nørrebro. Passo sostenuto e molto all’aperto.',
    hero: 'orestad',
    consigliato: false,
    meta: {
      ritmo: 'Sostenuto · ~9–12 km al giorno',
      km: 11,
      anima: 'Edifici-icona, progetto contemporaneo',
      meteo: 'Il più esposto: Ørestad, Superkilen e CopenHill rendono poco sotto la pioggia',
      perChi: 'Il design batte gli altri due interessi e camminare tanto non pesa',
    },
    giorni: [
      {
        n: 1, data: 'Sabato 26 settembre', titolo: 'Arrivo, design sotto casa, lungomare',
        sintesi: 'Il Designmuseum è a due portoni dall’hotel: si fa oggi perché è chiuso il lunedì. Poi Nyhavn e il Black Diamond sul porto.',
        voci: [
          { ora: '12:15', titolo: 'Arrivo a Babette', testo: 'Deposito bagagli.' },
          { ora: '12:45', titolo: 'Pranzo a Torvehallerne', tappa: 'torvehallerne' },
          { ora: '14:00', titolo: 'Designmuseum Danmark', tappa: 'designmuseum', testo: 'La galleria delle sedie, arti applicate, storia del design danese. ~1h30. Chiuso il lunedì, quindi si fa ora.' },
          { ora: '15:45', titolo: 'Check-in, pausa' },
          { ora: '16:30', titolo: 'Nyhavn all’ora d’oro', tappa: 'nyhavn' },
          { ora: '17:15', titolo: 'Black Diamond', tappa: 'black-diamond', testo: 'La facciata nera inclinata sull’acqua, l’atrio interno. 18 min a piedi lungo il porto.', spostamento: '18 min a piedi' },
          { ora: '19:30', titolo: 'Cena di luna di miele', testo: 'Vedi la sezione Cene.' },
        ],
      },
      {
        n: 2, data: 'Domenica 27 settembre', titolo: 'Louisiana + Reffen', tipo: 'gita',
        treno: 'Treno Kystbanen da Østerport → Humlebæk (~40 min). Louisiana è essa stessa un capolavoro di architettura museale: il dialogo edificio–parco–mare è il modello del museo danese.',
        sintesi: 'Il museo di giorno, lo street food nei container di Refshaleøen la sera.',
        voci: [
          { ora: '10:20', titolo: 'Treno per Humlebæk' },
          { ora: '11:30', titolo: 'Louisiana Museum of Modern Art', tappa: 'louisiana', testo: 'Guardalo anche come architettura: percorso, luce, rapporto col paesaggio. Pranzo alla caffetteria con vista.' },
          { ora: '17:30', titolo: 'Rientro in città' },
          { ora: '19:30', titolo: 'Reffen', tappa: 'reffen', testo: 'Street food nei container su un’ex area di cantieri navali, tramonto sul porto. Bus 2A o battello dal centro.', spostamento: 'bus 2A / battello' },
        ],
      },
      {
        n: 3, data: 'Lunedì 28 settembre', titolo: 'CopenHill, Ørestad, Opera',
        sintesi: 'Giornata di edifici: il tetto di CopenHill, i palazzi di BIG a Ørestad, il backstage dell’Opera, la torre a spirale al tramonto. Molti spostamenti in metro/bus.',
        voci: [
          { ora: '10:00', titolo: 'CopenHill', tappa: 'copenhill', testo: 'Bus 2A. Camminata sul tetto e caffè presto, quando c’è poca gente.', spostamento: 'bus 2A' },
          { ora: '11:30', titolo: 'Ørestad — i palazzi di BIG', tappa: 'orestad', testo: '8-Tallet, Bjerget/Mountain Dwellings, VM Houses. Si girano da fuori, i cortili e le rampe sono accessibili. ~1h.', spostamento: 'metro M1' },
          { ora: '13:30', titolo: 'Pranzo', testo: 'A Ørestad o rientro in centro.' },
          { ora: '15:00', titolo: 'Visita guidata dell’Operaen', tappa: 'operaen', testo: 'Da prenotare su kglteater.dk (verificare l’orario di fine settembre): foyer, sculture di luce di Eliasson, sale, backstage. Battello-bus 991 da Nyhavn.', spostamento: 'battello-bus 991' },
          { ora: '17:00', titolo: 'Rundetårn al tramonto', tappa: 'rundetaarn', testo: 'La spirale e la terrazza mentre si accendono le luci della città. 12 min a piedi dal centro.' },
          { ora: '19:30', titolo: 'Cena in Indre By' },
        ],
      },
      {
        n: 4, data: 'Martedì 29 settembre', titolo: 'Nørrebro e partenza',
        sintesi: 'Il parco urbano di BIG, le botteghe di Jægersborggade, il cimitero-parco. Poi metro per l’aeroporto.',
        voci: [
          { ora: '09:15', titolo: 'Colazione e check-out', testo: 'Bagagli in deposito.' },
          { ora: '09:45', titolo: 'Superkilen', tappa: 'superkilen', testo: 'Il parco rosso-nero-verde di BIG + Superflex. Metro fino a Nørrebro.', spostamento: 'metro' },
          { ora: '10:45', titolo: 'Jægersborggade e Assistens', tappa: 'assistens', testo: 'Via di ceramisti e concept store, poi il cimitero-parco di Kierkegaard e H.C. Andersen. A piedi da Superkilen.', spostamento: '10 min a piedi' },
          { ora: '12:30', titolo: 'Pranzo', tappa: 'torvehallerne', testo: 'A Nørrebro o a Torvehallerne sulla via del ritorno.' },
          { ora: '14:30', titolo: 'Ultimo caffè in centro' },
          { ora: '16:00', titolo: 'Ritiro bagagli' },
          { ora: '16:30', titolo: 'Metro per l’aeroporto', testo: 'Kongens Nytorv → M2 “Lufthavnen”. Volo FR2989 alle 19:40.', spostamento: 'metro M2' },
        ],
      },
    ],
    mappa: [
      { s: 'torvehallerne', g: 1 }, { s: 'designmuseum', g: 1 }, { s: 'nyhavn', g: 1 }, { s: 'black-diamond', g: 1 },
      { s: 'copenhill', g: 3 }, { s: 'orestad', g: 3 }, { s: 'operaen', g: 3 }, { s: 'rundetaarn', g: 3 },
      { s: 'superkilen', g: 4 }, { s: 'assistens', g: 4 }, { s: 'torvehallerne', g: 4 },
    ],
  },

  // ============================================================ C
  {
    id: 'C',
    nome: 'Arte, storia & sapori',
    sottotitolo: 'Programma C',
    tagline: 'Castelli, musei di storia e d’arte, cucina danese classica, meno chilometri e più pause. Quasi tutto al chiuso o in barca: il più resistente alla pioggia.',
    hero: 'hero-c',
    consigliato: false,
    meta: {
      ritmo: 'Lento · ~5–7 km al giorno',
      km: 6,
      anima: 'Musei, palazzi, cucina danese',
      meteo: 'Ottima: quasi tutto al coperto o in barca',
      perChi: 'Volete che il viaggio di nozze sia riposante, vi piace la cucina tradizionale',
    },
    giorni: [
      {
        n: 1, data: 'Sabato 26 settembre', titolo: 'Arrivo, smørrebrød, canali dall’acqua',
        sintesi: 'Pranzo danese classico, poi il giro in barca da Nyhavn per vedere la città senza camminare. Sera: la cena di nozze.',
        voci: [
          { ora: '12:15', titolo: 'Arrivo a Babette', testo: 'Deposito bagagli.' },
          { ora: '13:00', titolo: 'Pranzo di smørrebrød', testo: 'Restaurant Kronborg o Told & Snaps: pane di segale, aringa marinata, gamberetti, un bicchierino di aquavite. 5–10 min a piedi.' },
          { ora: '14:30', titolo: 'Nyhavn e giro in barca', tappa: 'nyhavn', testo: 'Giro dei canali da Nyhavn (Stromma Grand Tour, ~1h, DKK 129): Operaen, Amalienborg dal mare, Christianshavn, la Sirenetta.' },
          { ora: '16:00', titolo: 'Check-in, riposo' },
          { ora: '18:00', titolo: 'Marmorkirken e Amalienborg', tappa: 'marmorkirken', testo: 'La cupola sotto casa, due passi nella piazza reale.' },
          { ora: '19:30', titolo: 'Cena di luna di miele', testo: 'Vedi la sezione Cene. In alternativa la si sposta a lunedì e stasera cena semplice vicino all’hotel.' },
        ],
      },
      {
        n: 2, data: 'Domenica 27 settembre', titolo: 'Louisiana, con calma', tipo: 'gita',
        treno: 'Treno Kystbanen da Østerport verso le 11:00 → Humlebæk. Rientro verso le 17:30.',
        sintesi: 'Museo e parco senza fretta, pranzo con vista. Sera: cena danese di livello.',
        voci: [
          { ora: '09:30', titolo: 'Colazione senza fretta' },
          { ora: '11:45', titolo: 'Louisiana Museum of Modern Art', tappa: 'louisiana', testo: 'Museo, parco di sculture, pranzo alla caffetteria con vista sull’Øresund.' },
          { ora: '17:30', titolo: 'Rientro in città' },
          { ora: '19:30', titolo: 'Cena', testo: 'Aamanns 1921: smørrebrød “gastronomico” servito a tavola (da prenotare).' },
        ],
      },
      {
        n: 3, data: 'Lunedì 28 settembre', titolo: 'Castello, torre, CopenHill',
        sintesi: 'Rundetårn, Rosenborg e i gioielli della corona, il parco del re. Nel pomeriggio l’unica tappa “attiva”: il tetto di CopenHill.',
        voci: [
          { ora: '10:00', titolo: 'Rundetårn', tappa: 'rundetaarn', testo: 'La terrazza panoramica. 12 min a piedi.' },
          { ora: '10:45', titolo: 'Castello di Rosenborg', tappa: 'rosenborg', testo: 'Appartamenti e gioielli della corona. ~1h30.' },
          { ora: '12:15', titolo: 'Kongens Have', tappa: 'kongens-have', testo: 'Passeggiata nel parco.' },
          { ora: '12:45', titolo: 'Pranzo a Torvehallerne', tappa: 'torvehallerne', testo: '7 min a piedi.' },
          { ora: '14:00', titolo: 'CopenHill', tappa: 'copenhill', testo: 'Bus 2A. Camminata sul tetto e Rooftop Bar: l’unica tappa attiva del viaggio, ma vale la vista.', spostamento: 'bus 2A' },
          { ora: '16:30', titolo: 'Rientro' },
          { ora: '19:30', titolo: 'Cena', testo: 'O la cena di luna di miele, se spostata da sabato.' },
        ],
      },
      {
        n: 4, data: 'Martedì 29 settembre', titolo: 'Un ultimo museo e partenza',
        sintesi: 'Glyptotek o SMK, un ultimo giro lento, pranzo d’addio al mercato, poi metro per l’aeroporto.',
        voci: [
          { ora: '09:00', titolo: 'Colazione e check-out', testo: 'Bagagli in deposito.' },
          { ora: '09:30', titolo: 'Ny Carlsberg Glyptotek', tappa: 'glyptotek', testo: 'O SMK (entrambi aperti il martedì). La Glyptotek è più vicina e ha il giardino d’inverno. In alternativa il Nationalmuseet, se avanza voglia.' },
          { ora: '11:30', titolo: 'Ultimo giro lento', tappa: 'nyhavn', testo: 'Caffè lungo un canale, un’ultima passeggiata a Nyhavn, piccolo shopping di design.' },
          { ora: '12:30', titolo: 'Pranzo d’addio', tappa: 'torvehallerne', testo: 'A Torvehallerne o da Aamanns.' },
          { ora: '14:30', titolo: 'Relax' },
          { ora: '16:00', titolo: 'Ritiro bagagli' },
          { ora: '16:30', titolo: 'Metro per l’aeroporto', testo: 'Kongens Nytorv → M2 “Lufthavnen”. Volo FR2989 alle 19:40.', spostamento: 'metro M2' },
        ],
      },
    ],
    mappa: [
      { s: 'nyhavn', g: 1 }, { s: 'amalienborg', g: 1 }, { s: 'marmorkirken', g: 1 }, { s: 'christianshavn', g: 1 },
      { s: 'rundetaarn', g: 3 }, { s: 'rosenborg', g: 3 }, { s: 'kongens-have', g: 3 }, { s: 'torvehallerne', g: 3 }, { s: 'copenhill', g: 3 },
      { s: 'glyptotek', g: 4 }, { s: 'nationalmuseet', g: 4 }, { s: 'nyhavn', g: 4 },
    ],
  },
];

// Confronto sintetico (sezione "Programmi")
const CONFRONTO = {
  righe: [
    { k: 'Ritmo', A: 'Medio (~7–9 km/g)', B: 'Sostenuto (~9–12 km/g)', C: 'Lento (~5–7 km/g)' },
    { k: 'Anima', A: 'Equilibrata, un po’ di tutto', B: 'Edifici-icona, progetto contemporaneo', C: 'Musei, palazzi, cucina danese' },
    { k: 'All’aperto', A: 'Medio', B: 'Alto', C: 'Basso' },
    { k: 'Fuori dal centro', A: 'Louisiana, CopenHill', B: 'Louisiana, CopenHill, Ørestad, Refshaleøen, Nørrebro', C: 'Louisiana, CopenHill' },
    { k: 'Con la pioggia', A: 'Media tenuta', B: 'Bassa tenuta', C: 'Ottima tenuta' },
    { k: 'A chi si adatta', A: 'Vedere il meglio senza correre', B: 'Il design vince sugli altri interessi', C: 'Rallentare, musei e tavola' },
  ],
  raccomandazione: 'Programma A. Incastra i sei luoghi di Ilenia, tiene i tre interessi in equilibrio e lascia respiro ogni giorno — giusto per un viaggio che segue di un giorno il matrimonio. Scegli B solo se il design è nettamente il motivo del viaggio e non vi spaventa camminare molto (mettendo in conto che fine settembre a Copenaghen è piovoso). Scegli C se preferite rallentare: meno tappe, più musei e tavola, quasi tutto al coperto.',
};
