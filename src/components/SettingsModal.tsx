import { ModalDialog } from "./ModalDialog";
import type { GameConfig } from "../types/game";
import { DEFAULT_CONFIG } from "../lib/gameLogic";

interface SettingsModalProps {
  open: boolean;
  onClose: () => void;
  config: GameConfig;
  onChangeConfig: (next: GameConfig) => void;
  onResetUsedDeck: () => void;
  usedCount: number;
}

const TIMER_OPTIONS: Array<{ label: string; value: number | null }> = [
  { label: "Off", value: null },
  { label: "30s", value: 30 },
  { label: "45s", value: 45 },
  { label: "60s", value: 60 },
  { label: "90s", value: 90 },
];

export function SettingsModal({
  open,
  onClose,
  config,
  onChangeConfig,
  onResetUsedDeck,
  usedCount,
}: SettingsModalProps) {
  const updateScoring = (key: keyof GameConfig["scoring"], raw: string) => {
    const val = Math.max(0, Math.min(20, Number.parseInt(raw, 10) || 0));
    onChangeConfig({
      ...config,
      scoring: {
        ...config.scoring,
        [key]: val,
      },
    });
  };

  return (
    <ModalDialog open={open} onClose={onClose} title="Impostazioni">
      <section>
        <div className="setting-row">
          <div>
            <label htmlFor="opt-flip-pair" className="setting-title">
              Inverti coppia (50/50)
            </label>
            <p className="setting-desc">
              Scambia casualmente quale parola va ai Civili e quale all'Undercover.
            </p>
          </div>
          <input
            id="opt-flip-pair"
            type="checkbox"
            className="switch-input"
            checked={config.randomizePairDirection}
            onChange={(e) => onChangeConfig({ ...config, randomizePairDirection: e.target.checked })}
          />
        </div>

        <div className="setting-row">
          <div>
            <label htmlFor="opt-show-role" className="setting-title">
              Mostra ruolo sulla carta
            </label>
            <p className="setting-desc">
              Se attivo, indica "Civile" o "Undercover" sotto la parola. Disattivalo per la variante classica ambigua.
            </p>
          </div>
          <input
            id="opt-show-role"
            type="checkbox"
            className="switch-input"
            checked={config.revealRoleLabelOnCard}
            onChange={(e) => onChangeConfig({ ...config, revealRoleLabelOnCard: e.target.checked })}
          />
        </div>

        <div className="setting-row">
          <div>
            <label htmlFor="opt-haptics" className="setting-title">
              Vibrazione tattile
            </label>
            <p className="setting-desc">
              Feedback leggero su smartphone quando riveli la carta o elimini un giocatore.
            </p>
          </div>
          <input
            id="opt-haptics"
            type="checkbox"
            className="switch-input"
            checked={config.hapticsEnabled}
            onChange={(e) => onChangeConfig({ ...config, hapticsEnabled: e.target.checked })}
          />
        </div>
      </section>

      <section>
        <h2 style={{ fontSize: "0.92rem", marginBottom: "0.5rem" }}>Timer indizi / discussione</h2>
        <div className="segmented" role="group" aria-label="Durata timer">
          {TIMER_OPTIONS.map((opt) => (
            <button
              key={opt.label}
              type="button"
              className="seg-btn"
              aria-pressed={config.timerSeconds === opt.value}
              onClick={() => onChangeConfig({ ...config, timerSeconds: opt.value })}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </section>

      <section>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.55rem" }}>
          <h2 style={{ fontSize: "0.92rem" }}>Sistema punteggi</h2>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => onChangeConfig({ ...config, scoring: DEFAULT_CONFIG.scoring })}
          >
            Default
          </button>
        </div>
        <div className="scoring-grid">
          <div>
            <label htmlFor="pts-civilian" className="field-label">
              Civili (vittoria)
            </label>
            <input
              id="pts-civilian"
              type="number"
              min={0}
              max={20}
              className="input"
              value={config.scoring.civilianWinPoints}
              onChange={(e) => updateScoring("civilianWinPoints", e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="pts-undercover" className="field-label">
              Undercover (vittoria)
            </label>
            <input
              id="pts-undercover"
              type="number"
              min={0}
              max={20}
              className="input"
              value={config.scoring.undercoverWinPoints}
              onChange={(e) => updateScoring("undercoverWinPoints", e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="pts-mw-guess" className="field-label">
              Mr. White (indovina)
            </label>
            <input
              id="pts-mw-guess"
              type="number"
              min={0}
              max={20}
              className="input"
              value={config.scoring.mrWhiteGuessPoints}
              onChange={(e) => updateScoring("mrWhiteGuessPoints", e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="pts-mw-survive" className="field-label">
              Mr. White (sopravvive)
            </label>
            <input
              id="pts-mw-survive"
              type="number"
              min={0}
              max={20}
              className="input"
              value={config.scoring.mrWhiteSurvivePoints}
              onChange={(e) => updateScoring("mrWhiteSurvivePoints", e.target.value)}
            />
          </div>
        </div>
      </section>

      <section style={{ borderTop: "1px solid var(--border)", paddingTop: "0.9rem" }}>
        <button type="button" className="btn btn-block" onClick={onResetUsedDeck}>
          Azzera storico coppie usate ({usedCount} giocate)
        </button>
      </section>
    </ModalDialog>
  );
}
