import { useState, type FormEvent } from "react";
import {
  ArrowDown,
  ArrowUp,
  Layers,
  Minus,
  Play,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
  Trophy,
  Users,
} from "lucide-react";
import { ALL_CATEGORIES, type GameConfig, type Player, type WordCategory } from "../../types/game";

interface SetupViewProps {
  players: Player[];
  config: GameConfig;
  eligibleCount: number;
  usedInEligibleCount: number;
  roundCount: number;
  validationError: string | null;
  onAddPlayer: (name: string) => void;
  onRenamePlayer: (id: string, name: string) => void;
  onMovePlayer: (index: number, direction: -1 | 1) => void;
  onRemovePlayer: (id: string) => void;
  onChangeConfig: (next: GameConfig) => void;
  onApplyRecommendedRoles: () => void;
  onResetUsedDeck: () => void;
  onStartRound: () => void;
  onResetMatch: () => void;
  onOpenLeaderboard: () => void;
  onOpenArchive: () => void;
}

export function SetupView({
  players,
  config,
  eligibleCount,
  usedInEligibleCount,
  roundCount,
  validationError,
  onAddPlayer,
  onRenamePlayer,
  onMovePlayer,
  onRemovePlayer,
  onChangeConfig,
  onApplyRecommendedRoles,
  onResetUsedDeck,
  onStartRound,
  onResetMatch,
  onOpenLeaderboard,
  onOpenArchive,
}: SetupViewProps) {
  const [newName, setNewName] = useState("");

  const civilianCount = Math.max(
    0,
    players.length - config.undercoverCount - (config.mrWhiteEnabled ? config.mrWhiteCount : 0)
  );
  const remainingInDeck = Math.max(0, eligibleCount - usedInEligibleCount);
  const hasAnyScore = players.some((p) => p.score > 0) || roundCount > 0;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = newName.trim();
    if (!trimmed) return;
    onAddPlayer(trimmed);
    setNewName("");
  };

  const toggleCategory = (cat: WordCategory) => {
    const exists = config.selectedCategories.includes(cat);
    let next: WordCategory[];
    if (exists) {
      if (config.selectedCategories.length === 1) return; // keep at least 1 category selected
      next = config.selectedCategories.filter((c) => c !== cat);
    } else {
      next = [...config.selectedCategories, cat];
    }
    onChangeConfig({ ...config, selectedCategories: next });
  };

  const adjustUndercover = (delta: number) => {
    const mw = config.mrWhiteEnabled ? config.mrWhiteCount : 0;
    const maxUc = Math.max(1, players.length - 1 - mw);
    const minUc = mw > 0 ? 0 : 1;
    const next = Math.max(minUc, Math.min(maxUc, config.undercoverCount + delta));
    onChangeConfig({ ...config, undercoverCount: next });
  };

  const adjustMrWhite = (delta: number) => {
    const maxMw = Math.max(0, players.length - 1 - config.undercoverCount);
    const next = Math.max(0, Math.min(maxMw, config.mrWhiteCount + delta));
    onChangeConfig({
      ...config,
      mrWhiteEnabled: next > 0,
      mrWhiteCount: next,
    });
  };

  return (
    <>
      <div className="hero-block">
        <h1 className="hero-title">Pronti per un nuovo round?</h1>
        <p className="hero-subtitle">
          Aggiungi i giocatori al tavolo, scegli i ruoli e passa il telefono per distribuire le parole in segreto.
        </p>
      </div>

      {/* Players */}
      <section className="panel" aria-labelledby="setup-players-title">
        <div className="panel-header">
          <h2 id="setup-players-title" className="panel-title">
            <Users size={15} aria-hidden="true" />
            Giocatori ({players.length})
          </h2>
          {hasAnyScore && (
            <button type="button" className="btn btn-ghost btn-sm" onClick={onOpenLeaderboard}>
              <Trophy size={14} aria-hidden="true" />
              Classifica
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="input-row" style={{ marginBottom: "0.75rem" }}>
          <label htmlFor="new-player-input" className="visually-hidden">
            Nome nuovo giocatore
          </label>
          <input
            id="new-player-input"
            type="text"
            className="input"
            placeholder="Es. Elena, Davide..."
            value={newName}
            maxLength={24}
            onChange={(e) => setNewName(e.target.value)}
          />
          <button type="submit" className="btn btn-primary" disabled={!newName.trim()} aria-label="Aggiungi giocatore">
            <Plus size={18} aria-hidden="true" />
            Aggiungi
          </button>
        </form>

        <ul className="player-list">
          {players.map((player, index) => (
            <li key={player.id} className="player-item">
              <span className="player-avatar" aria-hidden="true">
                {player.name.slice(0, 1).toUpperCase() || "?"}
              </span>
              <label htmlFor={`player-name-${player.id}`} className="visually-hidden">
                Nome giocatore {index + 1}
              </label>
              <input
                id={`player-name-${player.id}`}
                type="text"
                className="player-name-input"
                value={player.name}
                maxLength={24}
                onChange={(e) => onRenamePlayer(player.id, e.target.value)}
              />
              {hasAnyScore && (
                <span className="player-score-pill" title="Punteggio totale">
                  {player.score} pt
                </span>
              )}
              <div className="player-controls">
                <button
                  type="button"
                  className="player-ctrl-btn"
                  aria-label={`Sposta ${player.name} in alto`}
                  disabled={index === 0}
                  onClick={() => onMovePlayer(index, -1)}
                >
                  <ArrowUp size={15} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="player-ctrl-btn"
                  aria-label={`Sposta ${player.name} in basso`}
                  disabled={index === players.length - 1}
                  onClick={() => onMovePlayer(index, 1)}
                >
                  <ArrowDown size={15} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="player-ctrl-btn danger"
                  aria-label={`Rimuovi ${player.name}`}
                  disabled={players.length <= 1}
                  onClick={() => onRemovePlayer(player.id)}
                >
                  <Trash2 size={15} aria-hidden="true" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Role Config */}
      <section className="panel" aria-labelledby="setup-roles-title">
        <div className="panel-header">
          <h2 id="setup-roles-title" className="panel-title">
            Distribuzione ruoli
          </h2>
          <button type="button" className="btn btn-ghost btn-sm" onClick={onApplyRecommendedRoles}>
            <Sparkles size={14} aria-hidden="true" />
            Consigliati
          </button>
        </div>

        <div className="role-grid">
          <div className="role-box">
            <span className="role-box-label" style={{ color: "#5eead4" }}>
              Civili
            </span>
            <span className="role-box-count">{civilianCount}</span>
            <span style={{ fontSize: "0.72rem", color: "var(--text-tertiary)" }}>Parola A</span>
          </div>

          <div className="role-box">
            <span className="role-box-label" style={{ color: "#fdba74" }}>
              Undercover
            </span>
            <span className="role-box-count">{config.undercoverCount}</span>
            <div className="stepper">
              <button
                type="button"
                className="stepper-btn"
                aria-label="Riduci Undercover"
                disabled={config.undercoverCount <= (config.mrWhiteEnabled && config.mrWhiteCount > 0 ? 0 : 1)}
                onClick={() => adjustUndercover(-1)}
              >
                <Minus size={14} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="stepper-btn"
                aria-label="Aumenta Undercover"
                disabled={config.undercoverCount + (config.mrWhiteEnabled ? config.mrWhiteCount : 0) >= players.length - 1}
                onClick={() => adjustUndercover(1)}
              >
                <Plus size={14} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="role-box">
            <span className="role-box-label" style={{ color: "#fcd34d" }}>
              Mr. White
            </span>
            <span className="role-box-count">{config.mrWhiteEnabled ? config.mrWhiteCount : 0}</span>
            <div className="stepper">
              <button
                type="button"
                className="stepper-btn"
                aria-label="Riduci Mr. White"
                disabled={!config.mrWhiteEnabled || config.mrWhiteCount <= 0}
                onClick={() => adjustMrWhite(-1)}
              >
                <Minus size={14} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="stepper-btn"
                aria-label="Aumenta Mr. White"
                disabled={config.undercoverCount + (config.mrWhiteEnabled ? config.mrWhiteCount : 0) >= players.length - 1}
                onClick={() => adjustMrWhite(1)}
              >
                <Plus size={14} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Categories & Deck */}
      <section className="panel" aria-labelledby="setup-cats-title">
        <div className="panel-header">
          <h2 id="setup-cats-title" className="panel-title">
            <Layers size={15} aria-hidden="true" />
            Categorie ({config.selectedCategories.length}/10)
          </h2>
          <div style={{ display: "flex", gap: "0.35rem" }}>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => onChangeConfig({ ...config, selectedCategories: [...ALL_CATEGORIES] })}
            >
              Tutte
            </button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={onOpenArchive}>
              Archivio
            </button>
          </div>
        </div>

        <div className="category-grid" role="group" aria-label="Selezione categorie di parole">
          {ALL_CATEGORIES.map((cat) => {
            const active = config.selectedCategories.includes(cat);
            return (
              <button
                key={cat}
                type="button"
                className="cat-toggle"
                aria-pressed={active}
                onClick={() => toggleCategory(cat)}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="deck-meta">
          <span>
            Disponibili nel mazzo: <strong>{remainingInDeck}/{eligibleCount}</strong>
            {config.randomizePairDirection ? " · Inversione 50/50 attiva" : ""}
          </span>
          {usedInEligibleCount > 0 && (
            <button type="button" className="btn btn-ghost btn-sm" onClick={onResetUsedDeck}>
              <RotateCcw size={13} aria-hidden="true" />
              Reset mazzo
            </button>
          )}
        </div>
      </section>

      {validationError && (
        <div role="alert" className="status-banner status-banner--error">
          {validationError}
        </div>
      )}

      <div className="cta-bar">
        <button type="button" className="btn btn-primary btn-lg btn-block" onClick={onStartRound}>
          <Play size={20} aria-hidden="true" />
          {hasAnyScore ? `Inizia Round ${roundCount + 1}` : "Inizia Partita"}
        </button>

        {hasAnyScore && (
          <div className="cta-row">
            <button type="button" className="btn btn-sm" onClick={onOpenLeaderboard}>
              <Trophy size={15} aria-hidden="true" />
              Vedi classifica
            </button>
            <button type="button" className="btn btn-sm" onClick={onResetMatch}>
              <RotateCcw size={15} aria-hidden="true" />
              Nuova partita (azzera)
            </button>
          </div>
        )}
      </div>
    </>
  );
}
