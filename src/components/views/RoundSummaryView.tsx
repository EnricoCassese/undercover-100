import { Play, RotateCcw, Settings2, Trophy } from "lucide-react";
import type { ActiveRoundState, Player } from "../../types/game";
import { roleLabel } from "../../lib/gameLogic";

interface RoundSummaryViewProps {
  round: ActiveRoundState;
  players: Player[];
  onNextRoundKeepPoints: () => void;
  onOpenLeaderboard: () => void;
  onBackToSetup: () => void;
  onResetMatch: () => void;
}

export function RoundSummaryView({
  round,
  players,
  onNextRoundKeepPoints,
  onOpenLeaderboard,
  onBackToSetup,
  onResetMatch,
}: RoundSummaryViewProps) {
  const winnerLabel =
    round.winner === "civilians"
      ? "Vincono i Civili!"
      : round.winner === "mr_white"
        ? "Vince Mr. White!"
        : "Vincono gli Infiltrati!";

  const winnerChip =
    round.winner === "civilians"
      ? "chip-teal"
      : round.winner === "mr_white"
        ? "chip-brass"
        : "chip-terracotta";

  const winnerDesc =
    round.winner === "civilians"
      ? "Tutti gli Undercover e i Mr. White sono stati smascherati."
      : round.winner === "mr_white"
        ? "Mr. White ha indovinato la parola segreta dei Civili dopo l'eliminazione!"
        : "Gli infiltrati sono riusciti a raggiungere o superare i Civili rimasti.";

  const sortedByEarned = [...players].sort(
    (a, b) => (round.pointsAwarded[b.id] ?? 0) - (round.pointsAwarded[a.id] ?? 0)
  );

  return (
    <>
      <div className="hero-block" style={{ textAlign: "center" }}>
        <span className={`chip ${winnerChip}`} style={{ marginBottom: "0.55rem" }}>
          <Trophy size={13} aria-hidden="true" />
          Fine Round #{round.roundNumber}
        </span>
        <h1 className="hero-title">{winnerLabel}</h1>
        <p className="hero-subtitle" style={{ marginInline: "auto", maxWidth: "36ch" }}>
          {winnerDesc}
        </p>
      </div>

      <section className="panel" aria-labelledby="summary-words-title">
        <div className="panel-header" style={{ marginBottom: "0.7rem" }}>
          <h2 id="summary-words-title" className="panel-title">
            Coppia del round (#{round.pairId})
          </h2>
          <span style={{ fontSize: "0.74rem", color: "var(--text-tertiary)" }}>{round.category}</span>
        </div>

        <div className="words-reveal-grid">
          <div className="word-pill-card">
            <span className="word-pill-label" style={{ color: "#0f766e" }}>
              Parola Civili
            </span>
            <span className="word-pill-value">{round.civilianWord}</span>
          </div>
          <div className="word-pill-card">
            <span className="word-pill-label" style={{ color: "#c2410c" }}>
              Parola Undercover
            </span>
            <span className="word-pill-value">{round.undercoverWord}</span>
          </div>
        </div>
      </section>

      <section className="panel" aria-labelledby="summary-players-title">
        <div className="panel-header" style={{ marginBottom: "0.7rem" }}>
          <h2 id="summary-players-title" className="panel-title">
            Ruoli e punti assegnati
          </h2>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem" }}>
          {sortedByEarned.map((p) => {
            const earned = round.pointsAwarded[p.id] ?? 0;
            const roleClass =
              p.role === "civilian"
                ? "chip-teal"
                : p.role === "undercover"
                  ? "chip-terracotta"
                  : "chip-brass";
            return (
              <div key={p.id} className="summary-row">
                <div style={{ minInlineSize: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.45rem", flexWrap: "wrap" }}>
                    <strong>{p.name}</strong>
                    <span className={`chip ${roleClass}`}>{roleLabel(p.role)}</span>
                  </div>
                  <div style={{ fontSize: "0.76rem", color: "var(--text-tertiary)", marginTop: "0.15rem" }}>
                    {p.role === "mr_white" ? "Nessuna parola" : `Parola: ${p.assignedWord}`} · Totale: {p.score} pt
                  </div>
                </div>
                <span
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.2rem",
                    fontWeight: 700,
                    color: earned > 0 ? "#5eead4" : "var(--text-tertiary)",
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  +{earned}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      <div className="cta-bar">
        <button type="button" className="btn btn-primary btn-lg btn-block" onClick={onNextRoundKeepPoints}>
          <Play size={20} aria-hidden="true" />
          Nuovo round (mantieni punti)
        </button>

        <div className="cta-row">
          <button type="button" className="btn" onClick={onOpenLeaderboard}>
            <Trophy size={16} aria-hidden="true" />
            Classifica
          </button>
          <button type="button" className="btn" onClick={onBackToSetup}>
            <Settings2 size={16} aria-hidden="true" />
            Modifica setup
          </button>
        </div>

        <button type="button" className="btn btn-ghost btn-sm" onClick={onResetMatch}>
          <RotateCcw size={14} aria-hidden="true" />
          Nuova partita (azzera punti)
        </button>
      </div>
    </>
  );
}
