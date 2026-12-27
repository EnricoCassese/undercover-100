import type { WordPair } from "../types/game";

/**
 * Dataset ufficiale integrato: 100 coppie di parole suddivise nelle 10 categorie.
 */
export const WORD_PAIRS: WordPair[] = [
  // 1. Cibo, Drink & Serate (1–10)
  { id: 1, category: "Cibo, Drink & Serate", civilianWord: "Aperitivo", undercoverWord: "Brunch", enabled: true },
  { id: 2, category: "Cibo, Drink & Serate", civilianWord: "Pizza", undercoverWord: "Focaccia", enabled: true },
  { id: 3, category: "Cibo, Drink & Serate", civilianWord: "Gelato", undercoverWord: "Sorbetto", enabled: true },
  { id: 4, category: "Cibo, Drink & Serate", civilianWord: "Cappuccino", undercoverWord: "Latte macchiato", enabled: true },
  { id: 5, category: "Cibo, Drink & Serate", civilianWord: "Spritz", undercoverWord: "Negroni", enabled: true },
  { id: 6, category: "Cibo, Drink & Serate", civilianWord: "Birra artigianale", undercoverWord: "Sidro", enabled: true },
  { id: 7, category: "Cibo, Drink & Serate", civilianWord: "Ramen", undercoverWord: "Pho", enabled: true },
  { id: 8, category: "Cibo, Drink & Serate", civilianWord: "Tacos", undercoverWord: "Burrito", enabled: true },
  { id: 9, category: "Cibo, Drink & Serate", civilianWord: "Cioccolato fondente", undercoverWord: "Cioccolato al latte", enabled: true },
  { id: 10, category: "Cibo, Drink & Serate", civilianWord: "Cornetto", undercoverWord: "Pain au chocolat", enabled: true },

  // 2. Musica, Cinema, Arte & Cultura Pop (11–20)
  { id: 11, category: "Musica, Cinema, Arte & Cultura Pop", civilianWord: "Vinile", undercoverWord: "Audiocassetta", enabled: true },
  { id: 12, category: "Musica, Cinema, Arte & Cultura Pop", civilianWord: "DJ set", undercoverWord: "Concerto live", enabled: true },
  { id: 13, category: "Musica, Cinema, Arte & Cultura Pop", civilianWord: "Cinema", undercoverWord: "Teatro", enabled: true },
  { id: 14, category: "Musica, Cinema, Arte & Cultura Pop", civilianWord: "Serie TV", undercoverWord: "Film", enabled: true },
  { id: 15, category: "Musica, Cinema, Arte & Cultura Pop", civilianWord: "Podcast", undercoverWord: "Audiolibro", enabled: true },
  { id: 16, category: "Musica, Cinema, Arte & Cultura Pop", civilianWord: "Fumetto", undercoverWord: "Graphic novel", enabled: true },
  { id: 17, category: "Musica, Cinema, Arte & Cultura Pop", civilianWord: "Festival", undercoverWord: "Fiera", enabled: true },
  { id: 18, category: "Musica, Cinema, Arte & Cultura Pop", civilianWord: "Documentario", undercoverWord: "Inchiesta giornalistica", enabled: true },
  { id: 19, category: "Musica, Cinema, Arte & Cultura Pop", civilianWord: "Ritornello", undercoverWord: "Strofa", enabled: true },
  { id: 20, category: "Musica, Cinema, Arte & Cultura Pop", civilianWord: "Galleria d'arte", undercoverWord: "Museo", enabled: true },

  // 3. Viaggi, Luoghi & Outdoor (21–30)
  { id: 21, category: "Viaggi, Luoghi & Outdoor", civilianWord: "Albergo", undercoverWord: "Airbnb", enabled: true },
  { id: 22, category: "Viaggi, Luoghi & Outdoor", civilianWord: "Ostello", undercoverWord: "B&B", enabled: true },
  { id: 23, category: "Viaggi, Luoghi & Outdoor", civilianWord: "Sci", undercoverWord: "Snowboard", enabled: true },
  { id: 24, category: "Viaggi, Luoghi & Outdoor", civilianWord: "Surf", undercoverWord: "Windsurf", enabled: true },
  { id: 25, category: "Viaggi, Luoghi & Outdoor", civilianWord: "Zaino", undercoverWord: "Valigia", enabled: true },
  { id: 26, category: "Viaggi, Luoghi & Outdoor", civilianWord: "Treno", undercoverWord: "Autobus", enabled: true },
  { id: 27, category: "Viaggi, Luoghi & Outdoor", civilianWord: "Spiaggia", undercoverWord: "Scogliera", enabled: true },
  { id: 28, category: "Viaggi, Luoghi & Outdoor", civilianWord: "Baita", undercoverWord: "Rifugio", enabled: true },
  { id: 29, category: "Viaggi, Luoghi & Outdoor", civilianWord: "Campeggio", undercoverWord: "Glamping", enabled: true },
  { id: 30, category: "Viaggi, Luoghi & Outdoor", civilianWord: "Centro storico", undercoverWord: "Quartiere periferico", enabled: true },

  // 4. Vita Quotidiana, Oggetti & Abitudini (31–40)
  { id: 31, category: "Vita Quotidiana, Oggetti & Abitudini", civilianWord: "Sveglia", undercoverWord: "Timer", enabled: true },
  { id: 32, category: "Vita Quotidiana, Oggetti & Abitudini", civilianWord: "Cuffie", undercoverWord: "Auricolari", enabled: true },
  { id: 33, category: "Vita Quotidiana, Oggetti & Abitudini", civilianWord: "Felpa", undercoverWord: "Maglione", enabled: true },
  { id: 34, category: "Vita Quotidiana, Oggetti & Abitudini", civilianWord: "Sneakers", undercoverWord: "Scarponcini", enabled: true },
  { id: 35, category: "Vita Quotidiana, Oggetti & Abitudini", civilianWord: "Profumo", undercoverWord: "Deodorante", enabled: true },
  { id: 36, category: "Vita Quotidiana, Oggetti & Abitudini", civilianWord: "Specchio", undercoverWord: "Vetrina", enabled: true },
  { id: 37, category: "Vita Quotidiana, Oggetti & Abitudini", civilianWord: "Agenda", undercoverWord: "Calendario", enabled: true },
  { id: 38, category: "Vita Quotidiana, Oggetti & Abitudini", civilianWord: "Accendino", undercoverWord: "Fiammifero", enabled: true },
  { id: 39, category: "Vita Quotidiana, Oggetti & Abitudini", civilianWord: "Divano", undercoverWord: "Poltrona", enabled: true },
  { id: 40, category: "Vita Quotidiana, Oggetti & Abitudini", civilianWord: "Taccuino", undercoverWord: "Blocco note", enabled: true },

  // 5. Sport, Allenamento & Concetti Astratti (41–50)
  { id: 41, category: "Sport, Allenamento & Concetti Astratti", civilianWord: "Palestra", undercoverWord: "CrossFit", enabled: true },
  { id: 42, category: "Sport, Allenamento & Concetti Astratti", civilianWord: "Corsa", undercoverWord: "Camminata veloce", enabled: true },
  { id: 43, category: "Sport, Allenamento & Concetti Astratti", civilianWord: "Arbitro", undercoverWord: "Guardalinee", enabled: true },
  { id: 44, category: "Sport, Allenamento & Concetti Astratti", civilianWord: "Derby", undercoverWord: "Finale", enabled: true },
  { id: 45, category: "Sport, Allenamento & Concetti Astratti", civilianWord: "Allenamento", undercoverWord: "Riscaldamento", enabled: true },
  { id: 46, category: "Sport, Allenamento & Concetti Astratti", civilianWord: "Rivalità", undercoverWord: "Competizione", enabled: true },
  { id: 47, category: "Sport, Allenamento & Concetti Astratti", civilianWord: "Improvvisazione", undercoverWord: "Pianificazione", enabled: true },
  { id: 48, category: "Sport, Allenamento & Concetti Astratti", civilianWord: "Abitudine", undercoverWord: "Routine", enabled: true },
  { id: 49, category: "Sport, Allenamento & Concetti Astratti", civilianWord: "Nostalgia", undercoverWord: "Malinconia", enabled: true },
  { id: 50, category: "Sport, Allenamento & Concetti Astratti", civilianWord: "Segreto", undercoverWord: "Pettegolezzo", enabled: true },

  // 6. Cibo, Cucina & Dettagli Golosi (51–60)
  { id: 51, category: "Cibo, Cucina & Dettagli Golosi", civilianWord: "Tiramisù", undercoverWord: "Panna cotta", enabled: true },
  { id: 52, category: "Cibo, Cucina & Dettagli Golosi", civilianWord: "Espresso", undercoverWord: "Moka", enabled: true },
  { id: 53, category: "Cibo, Cucina & Dettagli Golosi", civilianWord: "Focaccia genovese", undercoverWord: "Puccia", enabled: true },
  { id: 54, category: "Cibo, Cucina & Dettagli Golosi", civilianWord: "Gnocchi", undercoverWord: "Ravioli", enabled: true },
  { id: 55, category: "Cibo, Cucina & Dettagli Golosi", civilianWord: "Olio extravergine", undercoverWord: "Aceto balsamico", enabled: true },
  { id: 56, category: "Cibo, Cucina & Dettagli Golosi", civilianWord: "Formaggio stagionato", undercoverWord: "Formaggio fresco", enabled: true },
  { id: 57, category: "Cibo, Cucina & Dettagli Golosi", civilianWord: "Panino", undercoverWord: "Piadina", enabled: true },
  { id: 58, category: "Cibo, Cucina & Dettagli Golosi", civilianWord: "Tè verde", undercoverWord: "Tisana", enabled: true },
  { id: 59, category: "Cibo, Cucina & Dettagli Golosi", civilianWord: "Croissant", undercoverWord: "Brioche", enabled: true },
  { id: 60, category: "Cibo, Cucina & Dettagli Golosi", civilianWord: "Gelato artigianale", undercoverWord: "Granita", enabled: true },

  // 7. Suono, Immagine & Cultura Digitale (61–70)
  { id: 61, category: "Suono, Immagine & Cultura Digitale", civilianWord: "Bassline", undercoverWord: "Kick", enabled: true },
  { id: 62, category: "Suono, Immagine & Cultura Digitale", civilianWord: "Playlist", undercoverWord: "Album", enabled: true },
  { id: 63, category: "Suono, Immagine & Cultura Digitale", civilianWord: "Fotografia", undercoverWord: "Illustrazione", enabled: true },
  { id: 64, category: "Suono, Immagine & Cultura Digitale", civilianWord: "Locandina", undercoverWord: "Copertina", enabled: true },
  { id: 65, category: "Suono, Immagine & Cultura Digitale", civilianWord: "Trailer", undercoverWord: "Teaser", enabled: true },
  { id: 66, category: "Suono, Immagine & Cultura Digitale", civilianWord: "Colonna sonora", undercoverWord: "Sigla", enabled: true },
  { id: 67, category: "Suono, Immagine & Cultura Digitale", civilianWord: "Cortometraggio", undercoverWord: "Episodio pilota", enabled: true },
  { id: 68, category: "Suono, Immagine & Cultura Digitale", civilianWord: "Notifica", undercoverWord: "Messaggio", enabled: true },
  { id: 69, category: "Suono, Immagine & Cultura Digitale", civilianWord: "Hashtag", undercoverWord: "Tag", enabled: true },
  { id: 70, category: "Suono, Immagine & Cultura Digitale", civilianWord: "Recensione", undercoverWord: "Cronaca", enabled: true },

  // 8. Viaggi, Città & Atmosfere (71–80)
  { id: 71, category: "Viaggi, Città & Atmosfere", civilianWord: "Metro", undercoverWord: "Tram", enabled: true },
  { id: 72, category: "Viaggi, Città & Atmosfere", civilianWord: "Aeroporto", undercoverWord: "Stazione", enabled: true },
  { id: 73, category: "Viaggi, Città & Atmosfere", civilianWord: "Passaporto", undercoverWord: "Carta d'identità", enabled: true },
  { id: 74, category: "Viaggi, Città & Atmosfere", civilianWord: "Piazza", undercoverWord: "Vicolo", enabled: true },
  { id: 75, category: "Viaggi, Città & Atmosfere", civilianWord: "Traghetto", undercoverWord: "Aliscafo", enabled: true },
  { id: 76, category: "Viaggi, Città & Atmosfere", civilianWord: "Ostello della gioventù", undercoverWord: "Campeggio libero", enabled: true },
  { id: 77, category: "Viaggi, Città & Atmosfere", civilianWord: "Souvenir", undercoverWord: "Cartolina", enabled: true },
  { id: 78, category: "Viaggi, Città & Atmosfere", civilianWord: "Mercato rionale", undercoverWord: "Bottega", enabled: true },
  { id: 79, category: "Viaggi, Città & Atmosfere", civilianWord: "Alba", undercoverWord: "Tramonto", enabled: true },
  { id: 80, category: "Viaggi, Città & Atmosfere", civilianWord: "Vento", undercoverWord: "Brezza", enabled: true },

  // 9. Casa, Stile & Oggetti di Tutti i Giorni (81–90)
  { id: 81, category: "Casa, Stile & Oggetti di Tutti i Giorni", civilianWord: "Chiave", undercoverWord: "Badge", enabled: true },
  { id: 82, category: "Casa, Stile & Oggetti di Tutti i Giorni", civilianWord: "Lampada", undercoverWord: "Candela", enabled: true },
  { id: 83, category: "Casa, Stile & Oggetti di Tutti i Giorni", civilianWord: "Cuscino", undercoverWord: "Piumone", enabled: true },
  { id: 84, category: "Casa, Stile & Oggetti di Tutti i Giorni", civilianWord: "Ombrello", undercoverWord: "Impermeabile", enabled: true },
  { id: 85, category: "Casa, Stile & Oggetti di Tutti i Giorni", civilianWord: "Portafoglio", undercoverWord: "Porta carte", enabled: true },
  { id: 86, category: "Casa, Stile & Oggetti di Tutti i Giorni", civilianWord: "Specchietto", undercoverWord: "Binocolo", enabled: true },
  { id: 87, category: "Casa, Stile & Oggetti di Tutti i Giorni", civilianWord: "Orologio da polso", undercoverWord: "Smartwatch", enabled: true },
  { id: 88, category: "Casa, Stile & Oggetti di Tutti i Giorni", civilianWord: "Rasoio", undercoverWord: "Regolabarba", enabled: true },
  { id: 89, category: "Casa, Stile & Oggetti di Tutti i Giorni", civilianWord: "Cassetto", undercoverWord: "Scaffale", enabled: true },
  { id: 90, category: "Casa, Stile & Oggetti di Tutti i Giorni", civilianWord: "Tappeto", undercoverWord: "Zerbino", enabled: true },

  // 10. Dinamiche Sociali, Mente & Gioco (91–100)
  { id: 91, category: "Dinamiche Sociali, Mente & Gioco", civilianWord: "Bluff", undercoverWord: "Ironia", enabled: true },
  { id: 92, category: "Dinamiche Sociali, Mente & Gioco", civilianWord: "Sospetto", undercoverWord: "Intuizione", enabled: true },
  { id: 93, category: "Dinamiche Sociali, Mente & Gioco", civilianWord: "Alleanza", undercoverWord: "Accordo", enabled: true },
  { id: 94, category: "Dinamiche Sociali, Mente & Gioco", civilianWord: "Scusa", undercoverWord: "Giustificazione", enabled: true },
  { id: 95, category: "Dinamiche Sociali, Mente & Gioco", civilianWord: "Sorpresa", undercoverWord: "Colpo di scena", enabled: true },
  { id: 96, category: "Dinamiche Sociali, Mente & Gioco", civilianWord: "Amicizia", undercoverWord: "Complicità", enabled: true },
  { id: 97, category: "Dinamiche Sociali, Mente & Gioco", civilianWord: "Silenzio", undercoverWord: "Pausa", enabled: true },
  { id: 98, category: "Dinamiche Sociali, Mente & Gioco", civilianWord: "Curiosità", undercoverWord: "Impulsività", enabled: true },
  { id: 99, category: "Dinamiche Sociali, Mente & Gioco", civilianWord: "Iniziativa", undercoverWord: "Coraggio", enabled: true },
  { id: 100, category: "Dinamiche Sociali, Mente & Gioco", civilianWord: "Tradizione", undercoverWord: "Moda", enabled: true },
];
