import { ALL_CATEGORIES, type GameConfig, type Player, type RoundHistoryEntry, type WordPair } from "../types/game";
import { WORD_PAIRS } from "../data/wordPairs";
import { DEFAULT_CONFIG, DEFAULT_PLAYERS } from "./gameLogic";

const STORAGE_KEY = "undercover_100_state_v1";

export interface PersistedData {
  players: Player[];
  config: GameConfig;
  usedPairIds: number[];
  disabledPairIds: number[];
  roundHistory: RoundHistoryEntry[];
  roundCount: number;
  customPairs: WordPair[] | null;
}

export function loadPersistedData(): PersistedData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        players: DEFAULT_PLAYERS,
        config: DEFAULT_CONFIG,
        usedPairIds: [],
        disabledPairIds: [],
        roundHistory: [],
        roundCount: 0,
        customPairs: null,
      };
    }

    const parsed = JSON.parse(raw) as Partial<PersistedData>;
    const validCategories = (parsed.config?.selectedCategories ?? ALL_CATEGORIES).filter((c) =>
      ALL_CATEGORIES.includes(c)
    );

    return {
      players:
        Array.isArray(parsed.players) && parsed.players.length > 0
          ? parsed.players.map((p) => ({
              id: String(p.id),
              name: String(p.name),
              score: Number.isFinite(p.score) ? p.score : 0,
              isEliminated: false,
            }))
          : DEFAULT_PLAYERS,
      config: {
        ...DEFAULT_CONFIG,
        ...(parsed.config ?? {}),
        selectedCategories: validCategories.length > 0 ? validCategories : [...ALL_CATEGORIES],
        scoring: {
          ...DEFAULT_CONFIG.scoring,
          ...(parsed.config?.scoring ?? {}),
        },
      },
      usedPairIds: Array.isArray(parsed.usedPairIds) ? parsed.usedPairIds : [],
      disabledPairIds: Array.isArray(parsed.disabledPairIds) ? parsed.disabledPairIds : [],
      roundHistory: Array.isArray(parsed.roundHistory) ? parsed.roundHistory : [],
      roundCount: Number.isFinite(parsed.roundCount) ? Number(parsed.roundCount) : 0,
      customPairs: Array.isArray(parsed.customPairs) && parsed.customPairs.length > 0 ? parsed.customPairs : null,
    };
  } catch {
    return {
      players: DEFAULT_PLAYERS,
      config: DEFAULT_CONFIG,
      usedPairIds: [],
      disabledPairIds: [],
      roundHistory: [],
      roundCount: 0,
      customPairs: null,
    };
  }
}

export function savePersistedData(data: PersistedData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // ignore storage quota errors gracefully
  }
}

export function getActiveWordPairs(customPairs: WordPair[] | null): WordPair[] {
  return customPairs && customPairs.length > 0 ? customPairs : WORD_PAIRS;
}
