// data/pratica.js — informazioni pratiche (adattato da ../informazioni-pratiche.md).
// Nessun dato di prenotazione: quelli restano nel dossier privato.

const PRATICA = {
  intro: 'Prezzi e orari raccolti ad agosto 2026 da fonti pubbliche. Ricontrollare i siti ufficiali prima della partenza.',

  sezioni: [
    {
      id: 'arrivo', icona: '🛬', titolo: 'Arrivo (sab 26)',
      punti: [
        'Atterraggio a Copenaghen alle 11:10. Volo interno UE: nessun controllo passaporti, con solo bagaglio a mano l’uscita è rapida.',
        'Transfer privato già prenotato e gratuito: l’autista segue il volo e aspetta fino a 45 minuti dopo l’atterraggio. Cartello con il nome all’uscita arrivi.',
        'Se il transfer saltasse: metro M2 da “Lufthavnen” (dentro il terminal) → “Kongens Nytorv” in ~14 min, poi 10 min a piedi fino all’hotel. Oppure taxi (~DKK 300–350).',
        'Camera disponibile dalle 15:00. Prima di quell’ora si lasciano i bagagli alla reception e si esce.',
      ],
    },
    {
      id: 'ritorno', icona: '🧳', titolo: 'Ritorno all’aeroporto (mar 29)',
      punti: [
        'Volo alle 19:40. Con Fast Track, essere all’aeroporto verso le 17:30 è comodo.',
        'Percorso: a piedi ~10 min fino a Kongens Nytorv, poi metro M2 direzione “Lufthavnen” (~13 min, ogni 3–6 min). In alternativa M3 da “Marmorkirken” (3 min da casa) con cambio a Kongens Nytorv.',
        'Uscire dall’hotel entro le ~16:30. Il check-out è già stato fatto alle 12:00: la giornata va organizzata senza tornare in hotel se non per i bagagli.',
        'Biglietto: coperto dal City Pass se ancora valido, altrimenti singolo zone 1–3 ~DKK 24 sull’app DOT Mobilbilletter o DSB.',
      ],
    },
    {
      id: 'trasporti', icona: '🚇', titolo: 'Biglietti dei trasporti',
      punti: [
        'Copenaghen è compattissima: il centro si gira a piedi. La metro serve per aeroporto, CopenHill e comodità con la pioggia. Louisiana è treno (fuori città).',
        'Consigliato: Copenhagen City Pass Small (zone 1–4, aeroporto incluso), 96 ore, ~DKK 280–300 a testa. Copre metro, treni S-tog, autobus e battelli-bus del porto. Si compra all’arrivo nell’app DOT Mobilbilletter.',
        'Per Louisiana (domenica): Humlebæk è fuori dal City Pass Small. Comprare un biglietto singolo andata/ritorno sull’app DSB (~DKK 120 a testa, 4 zone) solo per quel giorno.',
        'Alternativa low-cost: se pensate di camminare quasi sempre, niente pass — biglietti singoli sull’app (2 zone ~DKK 24) al bisogno.',
        'La tessera fisica Rejsekort è in dismissione nel 2026: usare le app (DOT Mobilbilletter per la città, DSB per i treni regionali).',
      ],
    },
    {
      id: 'meteo', icona: '🌦️', titolo: 'Meteo e valigia (fine settembre)',
      punti: [
        'Giorno 14–16 °C, notte 9–12 °C. Circa 14 giorni di pioggia nel mese: mettete in conto acqua e vento.',
        'Luce: alba verso le 07:10, tramonto verso le 18:45 (cala in fretta).',
        'Portare: giacca impermeabile con cappuccio, strati (maglione + t-shirt), scarpe comode e impermeabili (si cammina tanto, spesso su pavé), ombrello pieghevole, una mise più curata per la cena importante.',
      ],
    },
    {
      id: 'soldi', icona: '💳', titolo: 'Soldi e varie',
      punti: [
        'Valuta: corona danese (DKK), non euro. Cambio indicativo 1 EUR ≈ 7,45 DKK.',
        'Carta contactless / Apple Pay ovunque, anche per pochi spiccioli. Contante quasi inutile.',
        'Mancia non attesa (inclusa nel conto); si può arrotondare se ci si è trovati bene.',
        'Prese elettriche tipo E/F: spina europea standard, nessun adattatore per le spine italiane a due poli.',
        'Emergenze: 112. Tutti parlano inglese correntemente.',
      ],
    },
  ],

  // I 6 luoghi di Ilenia + Louisiana: schede da TAPPE
  luoghiFissi: ['nyhavn', 'operaen', 'rundetaarn', 'copenhill', 'torvehallerne', 'louisiana'],

  fonti: [
    { t: 'Louisiana — orari e biglietti', u: 'https://louisiana.dk/en/plan-your-visit/opening-hours/' },
    { t: 'CopenHill — orari', u: 'https://www.copenhill.dk/en/planl%C3%A6g%20dit%20bes%C3%B8g/opening%20hours' },
    { t: 'Rundetårn', u: 'https://www.rundetaarn.dk/en/' },
    { t: 'Operaen — visite guidate', u: 'https://www.kglteater.dk/en/guided-tours/2627/guided-tours-the-opera-house/' },
    { t: 'Ny Carlsberg Glyptotek — orari', u: 'https://glyptoteket.com/visit/opening-hours' },
    { t: 'Designmuseum Danmark — orari', u: 'https://designmuseum.dk/en/besog-os/opening-hours-admission-2/' },
    { t: 'Copenhagen City Pass', u: 'https://www.publictransport.dk/tickets/citypass' },
    { t: 'Battelli-bus del porto', u: 'https://www.visitcopenhagen.com/copenhagen/planning/harbour-buses-gdk447302' },
    { t: 'Meteo Copenaghen a settembre', u: 'https://weatherspark.com/m/74001/9/Average-Weather-in-September-in-Copenhagen-Denmark' },
  ],
};
