import { useState, type FormEvent } from "react";
import { ArrowRight, Check, Eye, EyeOff, ShieldAlert, X } from "lucide-react";
import type { Player } from "../../types/game";
import { roleLabel } from "../../lib/gameLogic";

interface EliminationRevealViewProps {
  eliminatedPlayer: Player;
  civilianWord: string;
  mrWhiteGuessPending: boolean;
  onMrWhiteGuessResult: (guessedCorrectly: boolean) => void;
  onContinue: () => void;
}

function normalizeWord(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ");
}

export function EliminationRevealView({
  eliminatedPlayer,
  civilianWord,
  mrWhiteGuessPending,
  onMrWhiteGuessResult,
  onContinue,
}: EliminationRevealViewProps) {
  const [guess, setGuess] = useState("");
  const [showGuess, setShowGuess] = useState(false);
  const [wrongFeedback, setWrongFeedback] = useState(false);

  const role = eliminatedPlayer.role ?? "civilian";
  const badgeClass =
    role === "civilian"
      ? "card-role-badge--civilian"
      : role === "undercover"
        ? "card-role-badge--undercover"
        : "card-role-badge--mr_white";

  const handleSubmitGuess = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = normalizeWord(guess);
    if (!cleaned) return;
    const isCorrect = cleaned === normalizeWord(civilianWord);
    setGuess("");
    if (isCorrect) {
      onMrWhiteGuessResult(true);
    } else {
      setWrongFeedback(true);
      onMrWhiteGuessResult(false);
    }
  };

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
          wrongFeedback ? (
            <p className="card-instruction" style={{ maxWidth: "34ch", color: "#b91c1c", fontWeight: 700 }}>
              Parola errata! Il tentativo resta segreto e il round continua.
            </p>
          ) : (
            <p className="card-instruction" style={{ maxWidth: "34ch" }}>
              Ultima occasione! <strong>{eliminatedPlayer.name}</strong> può scrivere in segreto la parola dei Civili senza dirla ad alta voce.
            </p>
          )
        ) : (
          <p className="card-instruction">
            {role === "undercover"
              ? "Ottimo colpo! Avete smascherato un Undercover."
              : "Peccato, era un Civile innocente."}
          </p>
        )}

        {mrWhiteGuessPending ? (
          <form
            onSubmit={handleSubmitGuess}
            style={{ width: "100%", maxWidth: "320px", display: "flex", flexDirection: "column", gap: "0.65rem", marginTop: "0.4rem" }}
          >
            <label
              htmlFor="mr-white-guess-input"
              style={{ fontSize: "0.86rem", fontWeight: 700, color: "var(--ink-dark)", textAlign: "left" }}
            >
              Scrivi la parola dei Civili (in segreto)
            </label>
            <div style={{ display: "flex", gap: "0.4rem", alignItems: "stretch" }}>
              <input
                id="mr-white-guess-input"
                type={showGuess ? "text" : "password"}
                className="input"
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                placeholder="Digita la parola..."
                value={guess}
                onChange={(e) => setGuess(e.target.value)}
                style={{
                  background: "#ffffff",
                  color: "#16191f",
                  borderColor: "rgba(22, 25, 31, 0.25)",
                }}
              />
              <button
                type="button"
                className="btn"
                aria-label={showGuess ? "Nascondi parola digitata" : "Mostra parola digitata"}
                onClick={() => setShowGuess((v) => !v)}
                style={{
                  background: "#efe8da",
                  color: "#16191f",
                  borderColor: "rgba(22, 25, 31, 0.2)",
                  minInlineSize: "44px",
                  paddingInline: "0.65rem",
                }}
              >
                {showGuess ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
              </button>
            </div>
            <div className="cta-row">
              <button
                type="submit"
                className="btn btn-brass"
                disabled={!guess.trim()}
              >
                <Check size={18} aria-hidden="true" />
                Verifica
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  setGuess("");
                  setWrongFeedback(true);
                  onMrWhiteGuessResult(false);
                }}
              >
                <X size={18} aria-hidden="true" />
                Salta
              </button>
            </div>
          </form>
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
