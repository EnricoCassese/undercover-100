import {
  ALL_CATEGORIES,
  type GameConfig,
  type Player,
  type Role,
  type WinnerTeam,
  type WordPair,
} from "../types/game";

export const DEFAULT_CONFIG: GameConfig = {
  undercoverCount: 1,
  mrWhiteEnabled: true,
  mrWhiteCount: 1,
  selectedCategories: [...ALL_CATEGORIES],
  randomizePairDirection: true,
  revealRoleLabelOnCard: false,
  timerSeconds: 45,
  scoring: {
    civilianWinPoints: 2,
    undercoverWinPoints: 4,
    mrWhiteGuessPoints: 4,
    mrWhiteSurvivePoints: 4,
  },
  hapticsEnabled: true,
};

export const DEFAULT_PLAYERS: Player[] = [
  { id: "p1", name: "Giulia", score: 0, isEliminated: false },
  { id: "p2", name: "Marco", score: 0, isEliminated: false },
  { id: "p3", name: "Sofia", score: 0, isEliminated: false },
  { id: "p4", name: "Lorenzo", score: 0, isEliminated: false },
];

export function shuffle<T>(array: T[]): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function getRecommendedRoles(playerCount: number, mrWhiteEnabled: boolean): {
  undercoverCount: number;
  mrWhiteCount: number;
} {
  if (playerCount <= 4) {
    return {
      undercoverCount: 1,
      mrWhiteCount: mrWhiteEnabled && playerCount >= 4 ? 1 : 0,
    };
  }
  if (playerCount <= 6) {
    return {
      undercoverCount: mrWhiteEnabled ? 1 : 2,
      mrWhiteCount: mrWhiteEnabled ? 1 : 0,
    };
  }
  if (playerCount <= 8) {
    return {
      undercoverCount: 2,
      mrWhiteCount: mrWhiteEnabled ? 1 : 0,
    };
  }
  return {
    undercoverCount: 3,
    mrWhiteCount: mrWhiteEnabled ? 1 : 0,
  };
}

export function clampRoles(
  playerCount: number,
  undercoverCount: number,
  mrWhiteEnabled: boolean,
  mrWhiteCount: number
): { undercoverCount: number; mrWhiteCount: number } {
  const maxInfiltrators = Math.max(1, playerCount - 1);
  let mw = mrWhiteEnabled ? Math.max(0, Math.min(mrWhiteCount, Math.max(0, maxInfiltrators - 1))) : 0;
  let uc = Math.max(0, Math.min(undercoverCount, maxInfiltrators - mw));
  if (uc === 0 && mw === 0) {
    uc = 1;
  }
  // Ensure civilians are always at least 1
  if (uc + mw >= playerCount) {
    if (uc > 1) uc -= 1;
    else if (mw > 0) mw -= 1;
  }
  return { undercoverCount: uc, mrWhiteCount: mw };
}

export function drawNextPair(
  allPairs: WordPair[],
  config: GameConfig,
  usedPairIds: number[],
  disabledPairIds: number[]
): {
  pair: WordPair;
  civilianWord: string;
  undercoverWord: string;
  wasFlipped: boolean;
  nextUsedIds: number[];
  didResetDeck: boolean;
} | null {
  const eligible = allPairs.filter(
    (p) =>
      config.selectedCategories.includes(p.category) &&
      p.enabled !== false &&
      !disabledPairIds.includes(p.id)
  );

  if (eligible.length === 0) return null;

  let pool = eligible.filter((p) => !usedPairIds.includes(p.id));
  let nextUsedIds = [...usedPairIds];
  let didResetDeck = false;

  if (pool.length === 0) {
    pool = eligible;
    // Only clear used IDs belonging to eligible pool so other categories keep tracking
    const eligibleSet = new Set(eligible.map((p) => p.id));
    nextUsedIds = usedPairIds.filter((id) => !eligibleSet.has(id));
    didResetDeck = true;
  }

  const chosen = pool[Math.floor(Math.random() * pool.length)];
  const wasFlipped = config.randomizePairDirection ? Math.random() < 0.5 : false;
  const civilianWord = wasFlipped ? chosen.undercoverWord : chosen.civilianWord;
  const undercoverWord = wasFlipped ? chosen.civilianWord : chosen.undercoverWord;

  return {
    pair: chosen,
    civilianWord,
    undercoverWord,
    wasFlipped,
    nextUsedIds: [...nextUsedIds, chosen.id],
    didResetDeck,
  };
}

export function assignRolesToPlayers(
  players: Player[],
  undercoverCount: number,
  mrWhiteCount: number,
  civilianWord: string,
  undercoverWord: string
): Player[] {
  const shuffledIds = shuffle(players.map((p) => p.id));
  const roleMap = new Map<string, Role>();

  let cursor = 0;
  for (let i = 0; i < mrWhiteCount && cursor < shuffledIds.length; i++) {
    roleMap.set(shuffledIds[cursor++], "mr_white");
  }
  for (let i = 0; i < undercoverCount && cursor < shuffledIds.length; i++) {
    roleMap.set(shuffledIds[cursor++], "undercover");
  }
  while (cursor < shuffledIds.length) {
    roleMap.set(shuffledIds[cursor++], "civilian");
  }

  return players.map((p) => {
    const role = roleMap.get(p.id) ?? "civilian";
    return {
      ...p,
      role,
      assignedWord:
        role === "mr_white" ? null : role === "undercover" ? undercoverWord : civilianWord,
      isEliminated: false,
      hasSeenCard: false,
    };
  });
}

export function buildClueOrder(players: Player[], startingPlayerId?: string): string[] {
  const alive = players.filter((p) => !p.isEliminated);
  if (alive.length === 0) return [];

  let startIndex = alive.findIndex((p) => p.id === startingPlayerId);
  if (startIndex === -1) {
    // Avoid starting with Mr. White on round 1 if possible (classic Undercover fairness rule)
    const nonMrWhite = alive.filter((p) => p.role !== "mr_white");
    const candidatePool = nonMrWhite.length > 0 ? nonMrWhite : alive;
    const starter = candidatePool[Math.floor(Math.random() * candidatePool.length)];
    startIndex = alive.findIndex((p) => p.id === starter.id);
  }

  return [...alive.slice(startIndex), ...alive.slice(0, startIndex)].map((p) => p.id);
}

export function checkWinCondition(
  players: Player[],
  mrWhiteGuessedCorrectly: boolean
): WinnerTeam | null {
  if (mrWhiteGuessedCorrectly) return "mr_white";

  const alive = players.filter((p) => !p.isEliminated);
  const aliveCivilians = alive.filter((p) => p.role === "civilian").length;
  const aliveUndercovers = alive.filter((p) => p.role === "undercover").length;
  const aliveMrWhites = alive.filter((p) => p.role === "mr_white").length;

  if (aliveUndercovers === 0 && aliveMrWhites === 0) {
    return "civilians";
  }

  if (aliveUndercovers + aliveMrWhites >= aliveCivilians && aliveUndercovers + aliveMrWhites > 0) {
    return "infiltrators";
  }

  return null;
}

export function calculateRoundPoints(
  players: Player[],
  winner: WinnerTeam,
  config: GameConfig
): Record<string, number> {
  const awarded: Record<string, number> = {};
  const { scoring } = config;

  for (const p of players) {
    if (winner === "civilians") {
      awarded[p.id] = p.role === "civilian" ? scoring.civilianWinPoints : 0;
    } else if (winner === "mr_white") {
      awarded[p.id] = p.role === "mr_white" ? scoring.mrWhiteGuessPoints : 0;
    } else {
      // infiltrators win (surviving undercover & mr_white score)
      if (p.role === "undercover") {
        awarded[p.id] = scoring.undercoverWinPoints;
      } else if (p.role === "mr_white") {
        awarded[p.id] = scoring.mrWhiteSurvivePoints;
      } else {
        awarded[p.id] = 0;
      }
    }
  }
  return awarded;
}

export function roleLabel(role?: Role): string {
  switch (role) {
    case "civilian":
      return "Civile";
    case "undercover":
      return "Undercover";
    case "mr_white":
      return "Mr. White";
    default:
      return "—";
  }
}

export function triggerHaptic(enabled: boolean, pattern: number | number[] = 18): void {
  if (!enabled) return;
  if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
    try {
      navigator.vibrate(pattern);
    } catch {
      // ignore unsupported or blocked haptics
    }
  }
}

export function generateId(prefix = "id"): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}
