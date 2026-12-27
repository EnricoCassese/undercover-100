import { useState } from "react";
import { ArrowLeft, UserX, Vote } from "lucide-react";
import type { Player } from "../../types/game";

interface VotingViewProps {
  players: Player[];
  onEliminate: (playerId: string) => void;
  onCancelVote: () => void;
}

export function VotingView({ players, onEliminate, onCancelVote }: VotingViewProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const alive = players.filter((p) => !p.isEliminated);
  const selectedPlayer = alive.find((p) => p.id === selectedId);

  return (
    <>
      <div className="hero-block">
        <span className="chip chip-terracotta" style={{ marginBottom: "0.45rem" }}>
          <Vote size={13} aria-hidden="true" />
          Votazione
        </span>
        <h1 className="hero-title">Chi volete eliminare?</h1>
        <p className="hero-subtitle">
          Selezionate il giocatore più votato. In caso di parità potete discutere ancora o annullare il voto.
        </p>
      </div>

      <section className="panel" aria-label="Elenco giocatori da votare">
        <div className="vote-grid">
          {alive.map((player) => {
            const isSelected = selectedId === player.id;
            return (
              <button
                key={player.id}
                type="button"
                className="vote-card"
                aria-pressed={isSelected}
                onClick={() => setSelectedId(isSelected ? null : player.id)}
              >
                <span style={{ display: "inline-flex", alignItems: "center", gap: "0.65rem" }}>
                  <span className="player-avatar" aria-hidden="true">
                    {player.name.slice(0, 1).toUpperCase() || "?"}
                  </span>
                  <span>{player.name}</span>
                </span>
                {isSelected && <span className="chip chip-terracotta">Selezionato</span>}
              </button>
            );
          })}
        </div>
      </section>

      <div className="cta-bar">
        <button
          type="button"
          className="btn btn-danger btn-lg btn-block"
          disabled={!selectedPlayer}
          onClick={() => selectedPlayer && onEliminate(selectedPlayer.id)}
        >
          <UserX size={20} aria-hidden="true" />
          {selectedPlayer ? `Elimina ${selectedPlayer.name}` : "Seleziona un giocatore"}
        </button>

        <button type="button" className="btn btn-block" onClick={onCancelVote}>
          <ArrowLeft size={16} aria-hidden="true" />
          Annulla voto / Parità — torna alla discussione
        </button>
      </div>
    </>
  );
}
