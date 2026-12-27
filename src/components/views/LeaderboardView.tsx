import { Crown, History, Play, RotateCcw, Settings2 } from "lucide-react";
import type { Player, RoundHistoryEntry } from "../../types/game";

interface LeaderboardViewProps {
  players: Player[];
  history: RoundHistoryEntry[];
  onNewRoundKeepPoints: () => void;
  onResetMatch: () => void;
  onBackToSetup: () => void;
}

export function LeaderboardView({
  players,
  history,
  onNewRoundKeepPoints,
  onResetMatch,
  onBackToSetup,
}: LeaderboardViewProps) {
  const sorted = [...players].sort((a, b) => b.score - a.score || a.name.localeCompare(b.name, "it"));
  const topScore = sorted[0]?.score ?? 0;

  return (
    <>
      <div className="hero-block">
        <h1 className="hero-title">Classifica generale</h1>
        <p className="hero-subtitle">
          {history.length === 0
            ? "Nessun round completato finora."
            : `${history.length} ${history.length === 1 ? "round giocato" : "round giocati"} in questa sessione.`}
        </p>
      </div>

      <section className="panel" aria-labelledby="lb-standings-title">
        <div className="panel-header" style={{ marginBottom: "0.7rem" }}>
          <h2 id="lb-standings-title" className="panel-title">
            Punteggi cumulativi
          </h2>
        </div>

        <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.45rem" }}>
          {sorted.map((p, idx) => {
            const isLeader = topScore > 0 && p.score === topScore;
            return (
              <li key={p.id} className={`leaderboard-row ${isLeader ? "leaderboard-row--leader" : ""}`}>
                <span className="rank-num" aria-hidden="true">
                  {idx + 1}
                </span>
                <span style={{ flex: 1, fontWeight: 700, display: "inline-flex", alignItems: "center", gap: "0.4rem" }}>
                  {p.name}
                  {isLeader && <Crown size={16} color="#fcd34d" aria-label="Leader" />}
                </span>
                <span className="score-big">
                  {p.score} <span style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--text-secondary)" }}>pt</span>
                </span>
              </li>
            );
          })}
        </ol>
      </section>

      {history.length > 0 && (
        <section className="panel" aria-labelledby="lb-history-title">
          <div className="panel-header" style={{ marginBottom: "0.7rem" }}>
            <h2 id="lb-history-title" className="panel-title">
              <History size={15} aria-hidden="true" />
              Storico round recenti
            </h2>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem" }}>
            {[...history].reverse().slice(0, 10).map((entry) => {
              const chipClass =
                entry.winner === "civilians"
                  ? "chip-teal"
                  : entry.winner === "mr_white"
                    ? "chip-brass"
                    : "chip-terracotta";
              const winnerShort =
                entry.winner === "civilians"
                  ? "Civili"
                  : entry.winner === "mr_white"
                    ? "Mr. White"
                    : "Infiltrati";
              return (
                <div key={entry.id} className="summary-row">
                  <div style={{ minInlineSize: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.45rem", flexWrap: "wrap" }}>
                      <span style={{ fontSize: "0.76rem", fontWeight: 700, color: "var(--text-tertiary)" }}>
                        R{entry.roundNumber}
                      </span>
                      <strong style={{ fontSize: "0.9rem" }}>
                        {entry.civilianWord} <span style={{ color: "var(--text-tertiary)", fontWeight: 500 }}>vs</span> {entry.undercoverWord}
                      </strong>
                    </div>
                    <div style={{ fontSize: "0.74rem", color: "var(--text-tertiary)", marginTop: "0.1rem" }}>
                      {entry.category}
                    </div>
                  </div>
                  <span className={`chip ${chipClass}`}>{winnerShort}</span>
                </div>
              );
            })}
          </div>
        </section>
      )}

      <div className="cta-bar">
        <button type="button" className="btn btn-primary btn-lg btn-block" onClick={onNewRoundKeepPoints}>
          <Play size={20} aria-hidden="true" />
          Nuovo round (mantieni punti)
        </button>
        <div className="cta-row">
          <button type="button" className="btn" onClick={onBackToSetup}>
            <Settings2 size={16} aria-hidden="true" />
            Setup
          </button>
          <button type="button" className="btn" onClick={onResetMatch}>
            <RotateCcw size={16} aria-hidden="true" />
            Nuova partita (azzera)
          </button>
        </div>
      </div>
    </>
  );
}
