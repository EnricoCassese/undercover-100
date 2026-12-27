import { Eye, EyeOff, ArrowRight, ShieldAlert } from "lucide-react";
import type { Player } from "../../types/game";
import { roleLabel } from "../../lib/gameLogic";

interface PassAndRevealViewProps {
  players: Player[];
  currentIndex: number;
  isCardRevealed: boolean;
  revealRoleLabelOnCard: boolean;
  onReveal: () => void;
  onNext: () => void;
  onAbortRound: () => void;
}

export function PassAndRevealView({
  players,
  currentIndex,
  isCardRevealed,
  revealRoleLabelOnCard,
  onReveal,
  onNext,
  onAbortRound,
}: PassAndRevealViewProps) {
  const player = players[currentIndex];
  const nextPlayer = players[currentIndex + 1];
  const progress = Math.round(((currentIndex + (isCardRevealed ? 1 : 0)) / Math.max(1, players.length)) * 100);

  if (!player) return null;

  const isMrWhite = player.role === "mr_white";

  return (
    <div className="reveal-stage">
      <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "0.82rem", color: "var(--text-secondary)" }}>
          <span>
            Giocatore <strong style={{ color: "var(--text-primary)" }}>{currentIndex + 1}</strong> di{" "}
            <strong style={{ color: "var(--text-primary)" }}>{players.length}</strong>
          </span>
          <button type="button" className="btn btn-ghost btn-sm" onClick={onAbortRound}>
            Annulla round
          </button>
        </div>
        <div className="progress-track" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100} aria-label="Avanzamento distribuzione carte">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {!isCardRevealed ? (
        <section className="playing-card playing-card--hidden" aria-live="polite">
          <span className="card-eyebrow">Passa il dispositivo</span>
          <h1 className="card-player-name">{player.name}</h1>
          <p className="card-instruction">
            Assicurati che nessuno stia guardando lo schermo, poi tocca per scoprire la tua parola segreta.
          </p>
          <button
            type="button"
            className="btn btn-paper btn-lg"
            style={{ marginTop: "0.6rem", minInlineSize: "220px" }}
            onClick={onReveal}
          >
            <Eye size={20} aria-hidden="true" />
            Scopri la mia parola
          </button>
        </section>
      ) : (
        <section
          className={`playing-card playing-card--revealed ${isMrWhite ? "playing-card--white" : ""}`}
          aria-live="polite"
        >
          <span className="card-eyebrow">{player.name}</span>

          {isMrWhite ? (
            <>
              <span className="card-role-badge card-role-badge--mr_white">
                <ShieldAlert size={14} aria-hidden="true" />
                Mr. White
              </span>
              <h1 className="secret-word" style={{ fontSize: "clamp(1.75rem, 6vw, 2.2rem)" }}>
                Nessuna parola
              </h1>
              <p className="card-instruction">
                Sei Mr. White: ascolta gli indizi degli altri e prova a capire la parola dei Civili senza farti scoprire!
              </p>
            </>
          ) : (
            <>
              <h1 className="secret-word">{player.assignedWord}</h1>
              {revealRoleLabelOnCard && player.role && (
                <span className={`card-role-badge card-role-badge--${player.role}`}>
                  {roleLabel(player.role)}
                </span>
              )}
              <p className="card-instruction">
                Memorizza la tua parola. Non dirla ad alta voce e non farla leggere agli altri.
              </p>
            </>
          )}

          <button
            type="button"
            className="btn btn-primary btn-lg"
            style={{ marginTop: "0.6rem", inlineSize: "100%", maxInlineSize: "300px" }}
            onClick={onNext}
          >
            <EyeOff size={18} aria-hidden="true" />
            {nextPlayer ? `Nascondi e passa a ${nextPlayer.name}` : "Nascondi e inizia il giro"}
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </section>
      )}
    </div>
  );
}
