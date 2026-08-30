// data/tappe.js
// Anagrafica dei luoghi citati negli itinerari: coordinate, foto (img/<slug>.jpg),
// sito ufficiale, link a Google Maps (indicazioni a piedi), orari/prezzo 2026,
// tempo a piedi dall'hotel Babette (Bredgade 78) e una nota breve.
//
// Orari e prezzi raccolti ad agosto 2026 da fonti pubbliche: VERIFICARE sui siti
// ufficiali prima della partenza. Vedi anche ../CLAUDE.md del dossier.
//
// Caricato con <script src> in index.html: nessun fetch, funziona anche da file://.

const HOTEL = {
  nome: 'Babette Guldsmeden',
  indirizzo: 'Bredgade 78, 1260 København K',
  coord: [55.6866, 12.5923],
};

function gmaps(coord, nome) {
  return 'https://www.google.com/maps/dir/?api=1&destination=' +
    coord[0] + ',' + coord[1] +
    '&destination_place_id=' + encodeURIComponent(nome) +
    '&travelmode=walking';
}

const _TAPPE = [
  {
    slug: 'nyhavn', nome: 'Nyhavn', zona: 'Indre By', coord: [55.6796, 12.5910],
    sito: 'https://www.visitcopenhagen.com/copenhagen/planning/nyhavn-gdk416922',
    aPiedi: '8 min', orari: 'Sempre aperto', prezzo: 'Gratis', durata: '20–40 min',
    nota: 'Il canale con le case colorate del Seicento. Bello di prima mattina (vuoto) e all’ora d’oro, verso le 18. È anche il punto di partenza dei giri in barca. I ristoranti sul canale sono cari e turistici: meglio solo un bicchiere al sole.',
  },
  {
    slug: 'operaen', nome: 'Royal Opera House (Operaen)', zona: 'Holmen', coord: [55.6839, 12.6003],
    sito: 'https://www.kglteater.dk/en/guided-tours/2627/guided-tours-the-opera-house/',
    aPiedi: 'battello-bus 991/992 da Nyhavn, ~10 min', orari: 'Foyer negli orari di apertura; visite guidate su prenotazione', prezzo: 'Foyer gratis; visita guidata ~DKK 150', durata: '30–90 min',
    nota: 'Sull’isola di Holmen, di fronte ad Amalienborg. Accesso libero al foyer con le sculture di luce di Olafur Eliasson. La visita guidata (in inglese, tra i palchi e il backstage) va prenotata su kglteater.dk — verificare gli orari di fine settembre.',
  },
  {
    slug: 'rundetaarn', nome: 'Rundetårn (Torre Rotonda)', zona: 'Quartiere latino', coord: [55.6813, 12.5757],
    sito: 'https://www.rundetaarn.dk/en/',
    aPiedi: '12 min', orari: 'Tutti i giorni 10:00–20:00 (apr–set)', prezzo: '~DKK 40 (under 18 gratis)', durata: '30–45 min',
    nota: 'Torre-osservatorio del 1642: si sale per una rampa a spirale (niente scale) fino alla terrazza sul centro storico. Nel 2025–26 sono in corso restauri: l’osservatorio in cima potrebbe essere chiuso o limitato — controllare rundetaarn.dk.',
  },
  {
    slug: 'copenhill', nome: 'CopenHill (Amager Bakke)', zona: 'Amager', coord: [55.69139, 12.61306],
    sito: 'https://www.copenhill.dk/en',
    aPiedi: 'bus 2A dal centro, ~25 min', orari: 'Lun 11:00–19:00 · sab 10:00–19:00 · dom 10:00–17:00', prezzo: 'Tetto e Rooftop Bar gratis; sci/kart/arrampicata a pagamento su prenotazione', durata: '1,5–2 h col trasferimento',
    nota: 'Termovalorizzatore con pista da sci sul tetto e sentiero panoramico, firmato BIG. Si sale a piedi (o in ascensore fino al Rooftop Café) gratis. In cima, a 78 m, bar con vino, cocktail e tapas — nessuna prenotazione.',
  },
  {
    slug: 'torvehallerne', nome: 'Torvehallerne KBH', zona: 'Nørreport', coord: [55.6832, 12.5713],
    sito: 'https://torvehallernekbh.dk/',
    aPiedi: '12 min', orari: 'Lun–gio 10:00–19:00 · ven 10:00–20:00 · sab 10:00–18:00 · dom 11:00–17:00', prezzo: 'Ingresso gratis', durata: '45–60 min',
    nota: 'Mercato coperto in due padiglioni di vetro: smørrebrød, ostriche, formaggi, caffè (Coffee Collective), cinnamon e cardamom buns (Laura’s Bakery). Si mangia in piedi o ai tavoli comuni. Ottimo per pranzo o merenda.',
  },
  {
    slug: 'louisiana', nome: 'Louisiana Museum of Modern Art', zona: 'Humlebæk (gita)', coord: [55.9699, 12.5439],
    sito: 'https://louisiana.dk/en/',
    aPiedi: 'treno Kystbanen da Østerport a Humlebæk (~38 min), poi 15 min a piedi', orari: 'Mar–ven 11:00–22:00 · sab–dom 11:00–18:00 · lunedì chiuso', prezzo: '~DKK 145 (biglietto online lo stesso giorno; il City Pass Small NON copre Humlebæk, serve un biglietto DSB ~DKK 120 A/R)', durata: 'mezza giornata abbondante',
    nota: 'Arte moderna in un edificio che è esso stesso un capolavoro, con parco di sculture affacciato sull’Øresund e caffetteria con vista sul mare. La domenica chiude alle 18: puntare a essere lì entro le 12–12:30.',
  },
  {
    slug: 'rosenborg', nome: 'Castello di Rosenborg', zona: 'Centro', coord: [55.6857, 12.5773],
    sito: 'https://www.kongernessamling.dk/en/rosenborg/',
    aPiedi: '10 min', orari: 'Tutti i giorni 10:00–16:00 (set–ott)', prezzo: '~DKK 160', durata: '1h15–1h30',
    nota: 'Castello rinascimentale del 1606 nel Kongens Have. Appartamenti reali arredati e, nel seminterrato blindato, i gioielli della corona danese.',
  },
  {
    slug: 'glyptotek', nome: 'Ny Carlsberg Glyptotek', zona: 'Centro', coord: [55.6726, 12.5758],
    sito: 'https://glyptoteket.com/',
    aPiedi: '15 min (vicino alla stazione centrale)', orari: 'Mar–dom 10:00–17:00 (gio fino alle 21) · lunedì chiuso', prezzo: '~DKK 145 (under 18 gratis)', durata: '1h30–2h',
    nota: 'La collezione di Carl Jacobsen (Carlsberg): antichità egizie, greche e romane, scultura di Rodin, un intero piano di impressionisti francesi. Al centro il giardino d’inverno con la palma sotto la cupola.',
  },
  {
    slug: 'designmuseum', nome: 'Designmuseum Danmark', zona: 'Frederiksstaden', coord: [55.6870, 12.5920],
    sito: 'https://designmuseum.dk/en/',
    aPiedi: '2 min (Bredgade 68, accanto all’hotel)', orari: 'Mar–dom 10:00–18:00 · lunedì chiuso', prezzo: '~DKK 145', durata: '1h30',
    nota: 'La storia del design danese in un ex ospedale del Settecento: la galleria delle sedie (Wegner, Jacobsen, Panton), ceramiche, manifesti, arti applicate. È letteralmente a due portoni dall’hotel.',
  },
  {
    slug: 'nationalmuseet', nome: 'Nationalmuseet', zona: 'Centro', coord: [55.6741, 12.5757],
    sito: 'https://en.natmus.dk/',
    aPiedi: '15 min', orari: 'Tutti i giorni 10:00–17:00 (apr–ott)', prezzo: 'Gratis', durata: '1h30',
    nota: 'Il museo nazionale danese: preistoria, l’oro dei vichinghi, il Carro del Sole di Trundholm, la ragazza di Egtved. Ingresso gratuito. Aperto anche il lunedì.',
  },
  {
    slug: 'smk', nome: 'SMK – Statens Museum for Kunst', zona: 'Centro', coord: [55.6889, 12.5793],
    sito: 'https://www.smk.dk/en/',
    aPiedi: '14 min', orari: 'Mar–dom 10:00–18:00 (mer fino alle 20) · lunedì chiuso', prezzo: 'Collezione permanente gratis; mostre a pagamento', durata: '1h30–2h',
    nota: 'La galleria nazionale danese: maestri europei (Mantegna, Rubens, Rembrandt), l’età dell’oro danese, Hammershøi, Matisse. Affaccia sul parco di Østre Anlæg.',
  },
  {
    slug: 'reffen', nome: 'Reffen – Copenhagen Street Food', zona: 'Refshaleøen', coord: [55.69267, 12.61044],
    sito: 'https://reffen.dk/',
    aPiedi: 'bus 2A o battello dal centro, ~25 min', orari: 'Stagione apr–ott, in genere 12:00–21:00 (verificare)', prezzo: 'Piatti DKK 80–150', durata: '1–2 h',
    nota: 'Street food nei container su un’ex area di cantieri navali, con vista sul porto. Cucine da mezzo mondo, birrifici, tramonto sull’acqua. Informale.',
  },
  {
    slug: 'superkilen', nome: 'Superkilen', zona: 'Nørrebro', coord: [55.6996, 12.5417],
    sito: 'https://www.visitcopenhagen.com/copenhagen/planning/superkilen-gdk1091483',
    aPiedi: 'metro fino a Nørrebro, poi 5 min', orari: 'Sempre aperto', prezzo: 'Gratis', durata: '30–45 min',
    nota: 'Parco urbano di BIG + Superflex + Topotek1, diviso in tre zone (piazza rossa, mercato nero con la fontana, parco verde). Arredi urbani raccolti da 60 Paesi diversi, uno per ogni comunità del quartiere.',
  },
  {
    slug: 'orestad', nome: '8-Tallet e i palazzi di BIG (Ørestad)', zona: 'Ørestad', coord: [55.6178, 12.5760],
    sito: 'https://big.dk/projects/8-house-4890',
    aPiedi: 'metro M1 fino a Vestamager / DR Byen', orari: 'Esterni sempre visitabili; cortili e rampe accessibili', prezzo: 'Gratis', durata: '45–60 min',
    nota: 'Il quartiere-manifesto dell’architettura danese degli anni 2000: 8-Tallet (la casa a forma di 8 con la rampa ciclabile fino al tetto), Bjerget/Mountain Dwellings, VM Houses. Si girano da fuori.',
  },
  {
    slug: 'black-diamond', nome: 'Black Diamond (Biblioteca Reale)', zona: 'Porto', coord: [55.6725, 12.5824],
    sito: 'https://www.kb.dk/en/visit-libraries/black-diamond',
    aPiedi: '18 min lungo il porto', orari: 'Lun–ven ~8:00–20:00 · sab ~9:00–18:00 (atrio)', prezzo: 'Gratis', durata: '20–30 min',
    nota: 'L’ampliamento della Biblioteca Reale (1999): un parallelepipedo di granito nero lucido e vetro, inclinato sull’acqua. Atrio interno spettacolare, affacci sul porto.',
  },
  {
    slug: 'marmorkirken', nome: 'Marmorkirken (Chiesa di Federico)', zona: 'Frederiksstaden', coord: [55.6857, 12.5928],
    sito: 'https://www.marmorkirken.dk/',
    aPiedi: '3 min', orari: 'Chiesa: tutti i giorni; cupola: salite guidate in orari fissi', prezzo: 'Chiesa gratis; cupola ~DKK 60', durata: '15–40 min',
    nota: 'La cupola più grande della Scandinavia, in asse con Amalienborg. Sotto casa. Se il tempo è buono si sale sul tamburo esterno per il panorama.',
  },
  {
    slug: 'christianshavn', nome: 'Christianshavn', zona: 'Christianshavn', coord: [55.6725, 12.5919],
    sito: 'https://www.visitcopenhagen.com/copenhagen/planning/christianshavn-gdk416918',
    aPiedi: '20 min o 1 fermata di metro', orari: 'Quartiere, sempre', prezzo: 'Gratis', durata: '30–60 min',
    nota: 'L’isola dei canali del Seicento, olandese nell’impianto: barche di legno, caffè sull’acqua, la guglia a spirale della Vor Frelsers Kirke, il ponte verso Reffen e Broens Gadekøkken.',
  },
  {
    slug: 'amalienborg', nome: 'Amalienborg', zona: 'Frederiksstaden', coord: [55.6841, 12.5936],
    sito: 'https://www.kongernessamling.dk/en/amalienborg/',
    aPiedi: '5 min', orari: 'Piazza sempre; cambio della guardia ogni giorno a mezzogiorno; museo 10:00–16:00', prezzo: 'Piazza gratis; museo ~DKK 125', durata: '15–45 min',
    nota: 'La residenza reale: quattro palazzi rococò identici attorno a una piazza ottagonale, con la statua equestre al centro e l’asse verso Marmorkirken e l’Opera.',
  },
  {
    slug: 'assistens', nome: 'Cimitero di Assistens', zona: 'Nørrebro', coord: [55.6889, 12.5490],
    sito: 'https://assistens.dk/en/',
    aPiedi: 'metro fino a Nørrebro, poi 8 min', orari: 'Tutti i giorni ~7:00–19:00 (in autunno chiude prima)', prezzo: 'Gratis', durata: '30–45 min',
    nota: 'Non un cimitero cupo ma un parco alberato dove i danesi passeggiano e prendono il sole. Ci riposano Kierkegaard, H.C. Andersen e Niels Bohr.',
  },
  {
    slug: 'kongens-have', nome: 'Kongens Have (Giardini del Re)', zona: 'Centro', coord: [55.6845, 12.5800],
    sito: 'https://www.visitcopenhagen.com/copenhagen/planning/kongens-have-gdk416441',
    aPiedi: '10 min', orari: 'Tutti i giorni dall’alba al tramonto', prezzo: 'Gratis', durata: '20–40 min',
    nota: 'Il parco più antico della città (1606), attorno a Rosenborg: viali di tigli, roseto, il teatro delle marionette. In pausa pranzo si riempie di gente sull’erba.',
  },
];

const TAPPE = {};
_TAPPE.forEach(function (t) {
  t.foto = 'img/' + t.slug + '.jpg';
  t.gmaps = gmaps(t.coord, t.nome + ' Copenhagen');
  TAPPE[t.slug] = t;
});
