import { useEffect, useState } from "react";
import { Pause, Play, RotateCcw, Shuffle, Vote, MessageCircle } from "lucide-react";
import type { Player } from "../../types/game";

interface CluesViewProps {
  players: Player[];
  clueOrderIds: string[];
  clueRoundNumber: number;
  timerDefaultSeconds: number | null;
  onShuffleOrder: () => void;
  onSelectStarter: (playerId: string) => void;
  onGoToVoting: () => void;
  onAbortRound: () => void;
}

const TIMER_CHOICES = [30, 45, 60, 90];

export function CluesView({
  players,
  clueOrderIds,
  clueRoundNumber,
  timerDefaultSeconds,
  onShuffleOrder,
  onSelectStarter,
  onGoToVoting,
  onAbortRound,
}: CluesViewProps) {
  const [duration, setDuration] = useState<number>(timerDefaultSeconds ?? 45);
  const [remaining, setRemaining] = useState<number>(timerDefaultSeconds ?? 45);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          setRunning(false);
          if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
            try {
              navigator.vibrate([120, 80, 120]);
            } catch {
              // ignore
            }
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const playerMap = new Map(players.map((p) => [p.id, p]));
  const orderedAlive = clueOrderIds
    .map((id) => playerMap.get(id))
    .filter((p): p is Player => Boolean(p && !p.isEliminated));

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${String(s).padStart(2, "0")}`;
  };

  const handleSetPreset = (sec: number) => {
    setRunning(false);
    setDuration(sec);
    setRemaining(sec);
  };

  return (
    <>
      <div className="hero-block">
        <span className="chip chip-teal" style={{ marginBottom: "0.45rem" }}>
          <MessageCircle size={13} aria-hidden="true" />
          Giro indizi #{clueRoundNumber}
        </span>
        <h1 className="hero-title">Parlate a turno</h1>
        <p className="hero-subtitle">
          Ognuno dice ad alta voce un indizio sulla propria parola senza pronunciarla. Poi discutete e votate!
        </p>
      </div>

      {/* Clue Order */}
      <section className="panel" aria-labelledby="clue-order-title">
        <div className="panel-header">
          <h2 id="clue-order-title" className="panel-title">
            Ordine di parola ({orderedAlive.length} in gioco)
          </h2>
          <button type="button" className="btn btn-ghost btn-sm" onClick={onShuffleOrder}>
            <Shuffle size={14} aria-hidden="true" />
            Rimescola
          </button>
        </div>

        <ol className="order-list">
          {orderedAlive.map((p, idx) => (
            <li key={p.id} className={`order-item ${idx === 0 ? "order-item--starter" : ""}`}>
              <span className="order-index" aria-hidden="true">
                {idx + 1}
              </span>
              <span style={{ flex: 1, fontWeight: 700 }}>{p.name}</span>
              {idx === 0 ? (
                <span className="chip chip-teal">Inizia</span>
              ) : (
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  style={{ minBlockSize: "30px", fontSize: "0.74rem", padding: "0.2rem 0.5rem" }}
                  onClick={() => onSelectStarter(p.id)}
                >
                  Fai iniziare
                </button>
              )}
            </li>
          ))}
        </ol>
      </section>

      {/* Optional Timer */}
      <section className="panel" aria-labelledby="clue-timer-title">
        <div className="panel-header" style={{ marginBottom: "0.5rem" }}>
          <h2 id="clue-timer-title" className="panel-title">
            Timer discussione (opzionale)
          </h2>
          <span style={{ fontSize: "0.76rem", color: "var(--text-tertiary)" }}>
            {remaining === 0 ? "Tempo scaduto!" : running ? "In corso" : "In pausa"}
          </span>
        </div>

        <div className="timer-box">
          <div
            className={`timer-display ${remaining <= 10 ? "timer-display--warning" : ""}`}
            aria-live="off"
          >
            {formatTime(remaining)}
          </div>

          <div className="timer-presets" role="group" aria-label="Preset timer">
            {TIMER_CHOICES.map((sec) => (
              <button
                key={sec}
                type="button"
                className="seg-btn"
                aria-pressed={duration === sec}
                onClick={() => handleSetPreset(sec)}
              >
                {sec}s
              </button>
            ))}
          </div>

          <div style={{ display: "flex", gap: "0.5rem", width: "100%" }}>
            <button
              type="button"
              className="btn btn-block"
              onClick={() => {
                if (remaining === 0) setRemaining(duration);
                setRunning((r) => !r);
              }}
            >
              {running ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}
              {running ? "Pausa" : remaining === 0 ? "Riavvia" : "Avvia"}
            </button>
            <button
              type="button"
              className="btn"
              aria-label="Azzera timer"
              onClick={() => {
                setRunning(false);
                setRemaining(duration);
              }}
            >
              <RotateCcw size={17} aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      <div className="cta-bar">
        <button type="button" className="btn btn-danger btn-lg btn-block" onClick={onGoToVoting}>
          <Vote size={20} aria-hidden="true" />
          Vai alla votazione
        </button>
        <button type="button" className="btn btn-ghost btn-sm" onClick={onAbortRound}>
          Annulla e torna al setup
        </button>
      </div>
    </>
  );
}
