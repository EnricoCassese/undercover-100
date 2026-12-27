import { useCallback, useEffect, useMemo, useState } from "react";
import { BookOpen, Database, Settings, Trophy } from "lucide-react";
import {
  type ActiveRoundState,
  type GameConfig,
  type GamePhase,
  type Player,
  type RoundHistoryEntry,
  type WinnerTeam,
  type WordCategory,
  type WordPair,
} from "./types/game";
import {
  assignRolesToPlayers,
  buildClueOrder,
  calculateRoundPoints,
  checkWinCondition,
  clampRoles,
  drawNextPair,
  generateId,
  getRecommendedRoles,
  shuffle,
  triggerHaptic,
} from "./lib/gameLogic";
import { getActiveWordPairs, loadPersistedData, savePersistedData } from "./lib/storage";
import { SetupView } from "./components/views/SetupView";
import { PassAndRevealView } from "./components/views/PassAndRevealView";
import { CluesView } from "./components/views/CluesView";
import { VotingView } from "./components/views/VotingView";
import { EliminationRevealView } from "./components/views/EliminationRevealView";
import { RoundSummaryView } from "./components/views/RoundSummaryView";
import { LeaderboardView } from "./components/views/LeaderboardView";
import { RulesModal } from "./components/RulesModal";
import { ArchiveModal } from "./components/ArchiveModal";
import { SettingsModal } from "./components/SettingsModal";

const PHASE_TITLES: Record<GamePhase, string> = {
  setup: "Setup | Undercover 100",
  pass_and_reveal: "Passa e Rivela | Undercover 100",
  clues_and_discussion: "Giro Indizi | Undercover 100",
  voting: "Votazione | Undercover 100",
  elimination_reveal: "Eliminazione | Undercover 100",
  round_summary: "Riepilogo Round | Undercover 100",
  leaderboard: "Classifica | Undercover 100",
};

export default function App() {
  const initial = useMemo(() => loadPersistedData(), []);

  const [players, setPlayers] = useState<Player[]>(initial.players);
  const [config, setConfig] = useState<GameConfig>(initial.config);
  const [usedPairIds, setUsedPairIds] = useState<number[]>(initial.usedPairIds);
  const [disabledPairIds, setDisabledPairIds] = useState<number[]>(initial.disabledPairIds);
  const [roundHistory, setRoundHistory] = useState<RoundHistoryEntry[]>(initial.roundHistory);
  const [roundCount, setRoundCount] = useState<number>(initial.roundCount);
  const [customPairs, setCustomPairs] = useState<WordPair[] | null>(initial.customPairs);

  const [phase, setPhase] = useState<GamePhase>("setup");
  const [activeRound, setActiveRound] = useState<ActiveRoundState | null>(null);
  const [isCardRevealed, setIsCardRevealed] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const [rulesOpen, setRulesOpen] = useState(false);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const activeWordPairs = useMemo(() => getActiveWordPairs(customPairs), [customPairs]);

  // Persist state changes to localStorage
  useEffect(() => {
    savePersistedData({
      players: players.map((p) => ({
        id: p.id,
        name: p.name,
        score: p.score,
        isEliminated: false,
      })),
      config,
      usedPairIds,
      disabledPairIds,
      roundHistory,
      roundCount,
      customPairs,
    });
  }, [players, config, usedPairIds, disabledPairIds, roundHistory, roundCount, customPairs]);

  // Update SPA document title on phase change
  useEffect(() => {
    document.title = PHASE_TITLES[phase];
  }, [phase]);

  // Transient polite toast banner
  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 3200);
  }, []);

  const disabledSet = useMemo(() => new Set(disabledPairIds), [disabledPairIds]);

  const eligiblePairs = useMemo(
    () =>
      activeWordPairs.filter(
        (p) => config.selectedCategories.includes(p.category) && p.enabled !== false && !disabledSet.has(p.id)
      ),
    [activeWordPairs, config.selectedCategories, disabledSet]
  );

  const usedInEligibleCount = useMemo(() => {
    const eligibleIds = new Set(eligiblePairs.map((p) => p.id));
    return usedPairIds.filter((id) => eligibleIds.has(id)).length;
  }, [eligiblePairs, usedPairIds]);

  // Keep role counts valid whenever player count changes
  useEffect(() => {
    setConfig((prev) => {
      const clamped = clampRoles(players.length, prev.undercoverCount, prev.mrWhiteEnabled, prev.mrWhiteCount);
      if (clamped.undercoverCount === prev.undercoverCount && clamped.mrWhiteCount === prev.mrWhiteCount) {
        return prev;
      }
      return {
        ...prev,
        undercoverCount: clamped.undercoverCount,
        mrWhiteCount: clamped.mrWhiteCount,
        mrWhiteEnabled: clamped.mrWhiteCount > 0,
      };
    });
  }, [players.length]);

  const handleAddPlayer = (name: string) => {
    setValidationError(null);
    setPlayers((prev) => [
      ...prev,
      { id: generateId("p"), name: name.trim(), score: 0, isEliminated: false },
    ]);
  };

  const handleRenamePlayer = (id: string, name: string) => {
    setPlayers((prev) => prev.map((p) => (p.id === id ? { ...p, name } : p)));
  };

  const handleMovePlayer = (index: number, direction: -1 | 1) => {
    setPlayers((prev) => {
      const target = index + direction;
      if (target < 0 || target >= prev.length) return prev;
      const copy = [...prev];
      [copy[index], copy[target]] = [copy[target], copy[index]];
      return copy;
    });
  };

  const handleRemovePlayer = (id: string) => {
    setPlayers((prev) => prev.filter((p) => p.id !== id));
  };

  const handleApplyRecommendedRoles = () => {
    const rec = getRecommendedRoles(players.length, config.mrWhiteEnabled || players.length >= 4);
    setConfig((prev) => ({
      ...prev,
      undercoverCount: rec.undercoverCount,
      mrWhiteCount: rec.mrWhiteCount,
      mrWhiteEnabled: rec.mrWhiteCount > 0,
    }));
    showToast("Ruoli consigliati applicati.");
  };

  const handleResetUsedDeck = () => {
    setUsedPairIds([]);
    showToast("Mazzo ripristinato: tutte le coppie sono di nuovo disponibili.");
  };

  const handleTogglePair = (pairId: number) => {
    setDisabledPairIds((prev) =>
      prev.includes(pairId) ? prev.filter((id) => id !== pairId) : [...prev, pairId]
    );
  };

  const handleToggleCategoryPairs = (category: WordCategory, enable: boolean) => {
    const idsInCat = activeWordPairs.filter((p) => p.category === category).map((p) => p.id);
    const idSet = new Set(idsInCat);
    setDisabledPairIds((prev) => {
      if (enable) return prev.filter((id) => !idSet.has(id));
      const merged = new Set([...prev, ...idsInCat]);
      return [...merged];
    });
  };

  const handleImportPairs = (imported: WordPair[]) => {
    setCustomPairs(imported);
    setUsedPairIds([]);
    setDisabledPairIds([]);
    showToast(`Importate ${imported.length} coppie personalizzate.`);
  };

  const handleRestoreDefaultPairs = () => {
    setCustomPairs(null);
    setUsedPairIds([]);
    setDisabledPairIds([]);
    showToast("Dataset predefinito da 100 coppie ripristinato.");
  };

  const startNewRound = () => {
    setValidationError(null);

    if (players.length < 3) {
      setValidationError("Servono almeno 3 giocatori per iniziare un round.");
      return;
    }

    const cleanPlayers = players.map((p, idx) => ({
      ...p,
      name: p.name.trim() || `Giocatore ${idx + 1}`,
    }));

    const mwCount = config.mrWhiteEnabled ? config.mrWhiteCount : 0;
    if (config.undercoverCount + mwCount >= cleanPlayers.length) {
      setValidationError("Il numero di infiltrati deve essere inferiore al totale dei giocatori.");
      return;
    }

    const drawn = drawNextPair(activeWordPairs, config, usedPairIds, disabledPairIds);
    if (!drawn) {
      setValidationError("Nessuna coppia disponibile nelle categorie selezionate. Abilitane almeno una.");
      return;
    }

    const assigned = assignRolesToPlayers(
      cleanPlayers,
      config.undercoverCount,
      mwCount,
      drawn.civilianWord,
      drawn.undercoverWord
    );

    const clueOrder = buildClueOrder(assigned);
    const nextRoundNumber = roundCount + 1;

    setPlayers(assigned);
    setUsedPairIds(drawn.nextUsedIds);
    setActiveRound({
      roundNumber: nextRoundNumber,
      pairId: drawn.pair.id,
      category: drawn.pair.category,
      civilianWord: drawn.civilianWord,
      undercoverWord: drawn.undercoverWord,
      wasFlipped: drawn.wasFlipped,
      revealIndex: 0,
      clueOrder,
      startingPlayerId: clueOrder[0] ?? assigned[0].id,
      clueRoundNumber: 1,
      lastEliminatedId: null,
      mrWhiteGuessPending: false,
      mrWhiteGuessedCorrectly: false,
      winner: null,
      pointsAwarded: {},
    });
    setIsCardRevealed(false);
    setPhase("pass_and_reveal");
    if (drawn.didResetDeck) {
      showToast("Pool esaurito: il mazzo è stato rimescolato automaticamente.");
    }
  };

  const handleResetMatch = () => {
    setPlayers((prev) => prev.map((p) => ({ ...p, score: 0, isEliminated: false, role: undefined, assignedWord: undefined, hasSeenCard: false })));
    setRoundHistory([]);
    setRoundCount(0);
    setActiveRound(null);
    setPhase("setup");
    showToast("Partita azzerata. Punteggi riportati a 0.");
  };

  const handleRevealCard = () => {
    triggerHaptic(config.hapticsEnabled, 16);
    setIsCardRevealed(true);
  };

  const handleNextReveal = () => {
    if (!activeRound) return;
    const currentPlayer = players[activeRound.revealIndex];
    const updatedPlayers = players.map((p) =>
      p.id === currentPlayer?.id ? { ...p, hasSeenCard: true } : p
    );
    setPlayers(updatedPlayers);
    setIsCardRevealed(false);

    if (activeRound.revealIndex + 1 < updatedPlayers.length) {
      setActiveRound({ ...activeRound, revealIndex: activeRound.revealIndex + 1 });
    } else {
      setPhase("clues_and_discussion");
    }
  };

  const handleShuffleOrder = () => {
    if (!activeRound) return;
    const aliveIds = shuffle(players.filter((p) => !p.isEliminated).map((p) => p.id));
    setActiveRound({
      ...activeRound,
      clueOrder: aliveIds,
      startingPlayerId: aliveIds[0] ?? "",
    });
  };

  const handleSelectStarter = (playerId: string) => {
    if (!activeRound) return;
    const nextOrder = buildClueOrder(players, playerId);
    setActiveRound({
      ...activeRound,
      clueOrder: nextOrder,
      startingPlayerId: playerId,
    });
  };

  const finalizeRound = (winner: WinnerTeam, updatedPlayers: Player[], mrWhiteGuessed: boolean) => {
    if (!activeRound) return;
    const pointsAwarded = calculateRoundPoints(updatedPlayers, winner, config);
    const playersWithScores = updatedPlayers.map((p) => ({
      ...p,
      score: p.score + (pointsAwarded[p.id] ?? 0),
    }));

    const historyEntry: RoundHistoryEntry = {
      id: generateId("r"),
      roundNumber: activeRound.roundNumber,
      timestamp: Date.now(),
      winner,
      pairId: activeRound.pairId,
      category: activeRound.category,
      civilianWord: activeRound.civilianWord,
      undercoverWord: activeRound.undercoverWord,
      pointsAwarded,
      mrWhiteGuessedCorrectly: mrWhiteGuessed || undefined,
      playersSnapshot: playersWithScores.map((p) => ({
        id: p.id,
        name: p.name,
        role: p.role ?? "civilian",
        assignedWord: p.assignedWord ?? null,
        isEliminated: p.isEliminated,
        pointsEarned: pointsAwarded[p.id] ?? 0,
      })),
    };

    setPlayers(playersWithScores);
    setRoundHistory((prev) => [...prev, historyEntry]);
    setRoundCount(activeRound.roundNumber);
    setActiveRound({
      ...activeRound,
      winner,
      pointsAwarded,
      mrWhiteGuessPending: false,
      mrWhiteGuessedCorrectly: mrWhiteGuessed,
    });
    setPhase("round_summary");
  };

  const handleEliminate = (playerId: string) => {
    if (!activeRound) return;
    triggerHaptic(config.hapticsEnabled, [25, 35, 25]);

    const updatedPlayers = players.map((p) =>
      p.id === playerId ? { ...p, isEliminated: true } : p
    );
    const eliminated = updatedPlayers.find((p) => p.id === playerId);
    setPlayers(updatedPlayers);

    setActiveRound({
      ...activeRound,
      lastEliminatedId: playerId,
      mrWhiteGuessPending: eliminated?.role === "mr_white",
      mrWhiteGuessedCorrectly: false,
    });
    setPhase("elimination_reveal");
  };

  const handleMrWhiteGuessResult = (guessedCorrectly: boolean) => {
    if (!activeRound) return;
    if (guessedCorrectly) {
      finalizeRound("mr_white", players, true);
      return;
    }
    const winner = checkWinCondition(players, false);
    if (winner) {
      finalizeRound(winner, players, false);
      return;
    }
    setActiveRound({ ...activeRound, mrWhiteGuessPending: false, mrWhiteGuessedCorrectly: false });
  };

  const handleContinueAfterReveal = () => {
    if (!activeRound) return;
    const winner = checkWinCondition(players, activeRound.mrWhiteGuessedCorrectly);
    if (winner) {
      finalizeRound(winner, players, activeRound.mrWhiteGuessedCorrectly);
      return;
    }
    const nextOrder = buildClueOrder(players);
    setActiveRound({
      ...activeRound,
      clueOrder: nextOrder,
      startingPlayerId: nextOrder[0] ?? "",
      clueRoundNumber: activeRound.clueRoundNumber + 1,
      lastEliminatedId: null,
    });
    setPhase("clues_and_discussion");
  };

  const eliminatedPlayer =
    activeRound?.lastEliminatedId
      ? players.find((p) => p.id === activeRound.lastEliminatedId) ?? null
      : null;

  const isSensitivePhase = phase === "pass_and_reveal";

  return (
    <div className="app-shell">
      <header className="app-header">
        <button
          type="button"
          className="brand-btn"
          onClick={() => {
            if (!isSensitivePhase) setPhase("setup");
          }}
          aria-label="Torna al setup di Undercover 100"
        >
          <span className="brand-mark" aria-hidden="true">
            U
          </span>
          <span>
            <span className="brand-name">Undercover 100</span>
            <span className="brand-sub">Pass &amp; Play</span>
          </span>
        </button>

        {!isSensitivePhase && (
          <nav className="header-actions" aria-label="Azioni rapide">
            <button
              type="button"
              className="icon-btn"
              aria-label="Classifica generale"
              onClick={() => setPhase("leaderboard")}
            >
              <Trophy size={19} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="icon-btn"
              aria-label="Archivio 100 coppie"
              onClick={() => setArchiveOpen(true)}
            >
              <Database size={19} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="icon-btn"
              aria-label="Regolamento"
              onClick={() => setRulesOpen(true)}
            >
              <BookOpen size={19} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="icon-btn"
              aria-label="Impostazioni"
              onClick={() => setSettingsOpen(true)}
            >
              <Settings size={19} aria-hidden="true" />
            </button>
          </nav>
        )}
      </header>

      <main className="app-main">
        {toastMsg && (
          <div role="status" aria-live="polite" className="status-banner status-banner--info">
            {toastMsg}
          </div>
        )}

        {phase === "setup" && (
          <SetupView
            players={players}
            config={config}
            eligibleCount={eligiblePairs.length}
            usedInEligibleCount={usedInEligibleCount}
            roundCount={roundCount}
            validationError={validationError}
            onAddPlayer={handleAddPlayer}
            onRenamePlayer={handleRenamePlayer}
            onMovePlayer={handleMovePlayer}
            onRemovePlayer={handleRemovePlayer}
            onChangeConfig={setConfig}
            onApplyRecommendedRoles={handleApplyRecommendedRoles}
            onResetUsedDeck={handleResetUsedDeck}
            onStartRound={startNewRound}
            onResetMatch={handleResetMatch}
            onOpenLeaderboard={() => setPhase("leaderboard")}
            onOpenArchive={() => setArchiveOpen(true)}
          />
        )}

        {phase === "pass_and_reveal" && activeRound && (
          <PassAndRevealView
            players={players}
            currentIndex={activeRound.revealIndex}
            isCardRevealed={isCardRevealed}
            revealRoleLabelOnCard={config.revealRoleLabelOnCard}
            onReveal={handleRevealCard}
            onNext={handleNextReveal}
            onAbortRound={() => setPhase("setup")}
          />
        )}

        {phase === "clues_and_discussion" && activeRound && (
          <CluesView
            players={players}
            clueOrderIds={activeRound.clueOrder}
            clueRoundNumber={activeRound.clueRoundNumber}
            timerDefaultSeconds={config.timerSeconds}
            onShuffleOrder={handleShuffleOrder}
            onSelectStarter={handleSelectStarter}
            onGoToVoting={() => setPhase("voting")}
            onAbortRound={() => setPhase("setup")}
          />
        )}

        {phase === "voting" && (
          <VotingView
            players={players}
            onEliminate={handleEliminate}
            onCancelVote={() => setPhase("clues_and_discussion")}
          />
        )}

        {phase === "elimination_reveal" && activeRound && eliminatedPlayer && (
          <EliminationRevealView
            eliminatedPlayer={eliminatedPlayer}
            civilianWord={activeRound.civilianWord}
            mrWhiteGuessPending={activeRound.mrWhiteGuessPending}
            onMrWhiteGuessResult={handleMrWhiteGuessResult}
            onContinue={handleContinueAfterReveal}
          />
        )}

        {phase === "round_summary" && activeRound && (
          <RoundSummaryView
            round={activeRound}
            players={players}
            onNextRoundKeepPoints={startNewRound}
            onOpenLeaderboard={() => setPhase("leaderboard")}
            onBackToSetup={() => setPhase("setup")}
            onResetMatch={handleResetMatch}
          />
        )}

        {phase === "leaderboard" && (
          <LeaderboardView
            players={players}
            history={roundHistory}
            onNewRoundKeepPoints={startNewRound}
            onResetMatch={handleResetMatch}
            onBackToSetup={() => setPhase("setup")}
          />
        )}
      </main>

      <RulesModal open={rulesOpen} onClose={() => setRulesOpen(false)} scoring={config.scoring} />

      <ArchiveModal
        open={archiveOpen}
        onClose={() => setArchiveOpen(false)}
        pairs={activeWordPairs}
        usedPairIds={usedPairIds}
        disabledPairIds={disabledPairIds}
        onTogglePair={handleTogglePair}
        onToggleCategoryPairs={handleToggleCategoryPairs}
        onResetUsedDeck={handleResetUsedDeck}
        onImportPairs={handleImportPairs}
        onRestoreDefaultPairs={handleRestoreDefaultPairs}
        isUsingCustomPairs={Boolean(customPairs)}
      />

      <SettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        config={config}
        onChangeConfig={setConfig}
        onResetUsedDeck={handleResetUsedDeck}
        usedCount={usedPairIds.length}
      />
    </div>
  );
}
