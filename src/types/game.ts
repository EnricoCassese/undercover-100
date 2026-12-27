export type WordCategory =
  | "Cibo, Drink & Serate"
  | "Musica, Cinema, Arte & Cultura Pop"
  | "Viaggi, Luoghi & Outdoor"
  | "Vita Quotidiana, Oggetti & Abitudini"
  | "Sport, Allenamento & Concetti Astratti"
  | "Cibo, Cucina & Dettagli Golosi"
  | "Suono, Immagine & Cultura Digitale"
  | "Viaggi, Città & Atmosfere"
  | "Casa, Stile & Oggetti di Tutti i Giorni"
  | "Dinamiche Sociali, Mente & Gioco";

export const ALL_CATEGORIES: WordCategory[] = [
  "Cibo, Drink & Serate",
  "Musica, Cinema, Arte & Cultura Pop",
  "Viaggi, Luoghi & Outdoor",
  "Vita Quotidiana, Oggetti & Abitudini",
  "Sport, Allenamento & Concetti Astratti",
  "Cibo, Cucina & Dettagli Golosi",
  "Suono, Immagine & Cultura Digitale",
  "Viaggi, Città & Atmosfere",
  "Casa, Stile & Oggetti di Tutti i Giorni",
  "Dinamiche Sociali, Mente & Gioco",
];

export interface WordPair {
  id: number; // da 1 a 100
  category: WordCategory;
  civilianWord: string;
  undercoverWord: string;
  enabled?: boolean;
}

export type Role = "civilian" | "undercover" | "mr_white";

export interface Player {
  id: string;
  name: string;
  score: number;
  isEliminated: boolean;
  role?: Role;
  assignedWord?: string | null;
  hasSeenCard?: boolean;
}

export type GamePhase =
  | "setup"
  | "pass_and_reveal"
  | "clues_and_discussion"
  | "voting"
  | "elimination_reveal"
  | "round_summary"
  | "leaderboard";

export interface ScoringConfig {
  civilianWinPoints: number;
  undercoverWinPoints: number;
  mrWhiteGuessPoints: number;
  mrWhiteSurvivePoints: number;
}

export interface GameConfig {
  undercoverCount: number;
  mrWhiteEnabled: boolean;
  mrWhiteCount: number;
  selectedCategories: WordCategory[];
  randomizePairDirection: boolean;
  revealRoleLabelOnCard: boolean;
  timerSeconds: number | null;
  scoring: ScoringConfig;
  hapticsEnabled: boolean;
}

export type WinnerTeam = "civilians" | "infiltrators" | "mr_white";

export interface RoundHistoryEntry {
  id: string;
  roundNumber: number;
  timestamp: number;
  winner: WinnerTeam;
  pairId: number;
  category: WordCategory;
  civilianWord: string;
  undercoverWord: string;
  pointsAwarded: Record<string, number>;
  playersSnapshot: Array<{
    id: string;
    name: string;
    role: Role;
    assignedWord: string | null;
    isEliminated: boolean;
    pointsEarned: number;
  }>;
  mrWhiteGuessedCorrectly?: boolean;
}

export interface ActiveRoundState {
  roundNumber: number;
  pairId: number;
  category: WordCategory;
  civilianWord: string;
  undercoverWord: string;
  wasFlipped: boolean;
  revealIndex: number;
  clueOrder: string[]; // player IDs
  startingPlayerId: string;
  clueRoundNumber: number;
  lastEliminatedId: string | null;
  mrWhiteGuessPending: boolean;
  mrWhiteGuessedCorrectly: boolean;
  winner: WinnerTeam | null;
  pointsAwarded: Record<string, number>;
}
