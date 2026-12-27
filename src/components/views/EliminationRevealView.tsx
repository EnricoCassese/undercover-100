import { ArrowRight, Check, ShieldAlert, X } from "lucide-react";
import type { Player } from "../../types/game";
import { roleLabel } from "../../lib/gameLogic";

interface EliminationRevealViewProps {
  eliminatedPlayer: Player;
  mrWhiteGuessPending: boolean;
  onMrWhiteGuessResult: (guessedCorrectly: boolean) => void;
  onContinue: () => void;
}

export function EliminationRevealView({
  eliminatedPlayer,
  mrWhiteGuessPending,
  onMrWhiteGuessResult,
  onContinue,
}: EliminationRevealViewProps) {
  const role = eliminatedPlayer.role ?? "civilian";
  const badgeClass =
    role === "civilian"
      ? "card-role-badge--civilian"
      : role === "undercover"
        ? "card-role-badge--undercover"
        : "card-role-badge--mr_white";

  return (
    <div className="reveal-stage">
      <section className={`playing-card playing-card--revealed ${role === "mr_white" ? "playing-card--white" : ""}`} aria-live="polite">
        <span className="card-eyebrow">Giocatore eliminato</span>
        <h1 className="card-player-name">{eliminatedPlayer.name}</h1>

        <span className={`card-role-badge ${badgeClass}`} style={{ fontSize: "0.95rem", padding: "0.45rem 1.05rem" }}>
          {role === "mr_white" && <ShieldAlert size={16} aria-hidden="true" />}
          {roleLabel(role)}
        </span>

        {role === "mr_white" ? (
          <p className="card-instruction" style={{ maxWidth: "34ch" }}>
            Ultima occasione! <strong>{eliminatedPlayer.name}</strong> può provare a indovinare ad alta voce la parola dei Civili.
          </p>
        ) : (
          <p className="card-instruction">
            {role === "undercover"
              ? "Ottimo colpo! Avete smascherato un Undercover."
              : "Peccato, era un Civile innocente."}
          </p>
        )}

        {mrWhiteGuessPending ? (
          <div style={{ width: "100%", maxWidth: "320px", display: "flex", flexDirection: "column", gap: "0.55rem", marginTop: "0.4rem" }}>
            <p style={{ fontSize: "0.88rem", fontWeight: 700, color: "var(--ink-dark)" }}>
              Ha indovinato la parola dei Civili?
            </p>
            <div className="cta-row">
              <button type="button" className="btn btn-brass" onClick={() => onMrWhiteGuessResult(true)}>
                <Check size={18} aria-hidden="true" />
                Sì, vince!
              </button>
              <button type="button" className="btn btn-primary" onClick={() => onMrWhiteGuessResult(false)}>
                <X size={18} aria-hidden="true" />
                No, sbagliato
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            className="btn btn-primary btn-lg"
            style={{ marginTop: "0.6rem", minInlineSize: "230px" }}
            onClick={onContinue}
          >
            Continua
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        )}
      </section>
    </div>
  );
}
