import { ModalDialog } from "./ModalDialog";
import type { ScoringConfig } from "../types/game";

interface RulesModalProps {
  open: boolean;
  onClose: () => void;
  scoring: ScoringConfig;
}

export function RulesModal({ open, onClose, scoring }: RulesModalProps) {
  return (
    <ModalDialog open={open} onClose={onClose} title="Regolamento">
      <p className="helper-note">
        <strong>Undercover 100</strong> si gioca dal vivo attorno a un tavolo usando un solo telefono.
        Ogni giocatore riceve in segreto una parola: la maggioranza ha la stessa parola, ma qualcuno
        ha una parola simile... o nessuna parola!
      </p>

      <section>
        <h2 style={{ fontSize: "0.95rem", marginBottom: "0.45rem" }}>I Ruoli</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          <div className="summary-row" style={{ flexDirection: "column", alignItems: "flex-start", gap: "0.25rem" }}>
            <span className="chip chip-teal">Civili</span>
            <p className="helper-note">
              Sono la maggioranza e conoscono tutti la stessa parola. Devono smascherare ed eliminare
              tutti gli Undercover e gli eventuali Mr. White.
            </p>
          </div>
          <div className="summary-row" style={{ flexDirection: "column", alignItems: "flex-start", gap: "0.25rem" }}>
            <span className="chip chip-terracotta">Undercover</span>
            <p className="helper-note">
              Ricevono una parola diversa ma simile a quella dei Civili. Devono mimetizzarsi, capire
              chi ha l'altra parola e sopravvivere fino alla fine.
            </p>
          </div>
          <div className="summary-row" style={{ flexDirection: "column", alignItems: "flex-start", gap: "0.25rem" }}>
            <span className="chip chip-brass">Mr. White</span>
            <p className="helper-note">
              Non riceve alcuna parola. Ascolta gli indizi altrui, improvvisa e se viene eliminato ha
              un'ultima chance: provare a indovinare la parola esatta dei Civili per rubare la vittoria.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h2 style={{ fontSize: "0.95rem", marginBottom: "0.45rem" }}>Come si gioca un round</h2>
        <ol className="helper-note" style={{ paddingLeft: "1.2rem", display: "flex", flexDirection: "column", gap: "0.35rem" }}>
          <li>Passa il dispositivo a turno per leggere la propria parola in segreto.</li>
          <li>A partire dal giocatore estratto, ognuno dice a voce un indizio (una parola o breve frase).</li>
          <li><strong>Vietato:</strong> pronunciare la parola stessa, sue parti o traduzioni evidenti.</li>
          <li>Discutete liberamente e poi votate chi eliminare dal round.</li>
          <li>Si continua finché una fazione raggiunge la condizione di vittoria.</li>
        </ol>
      </section>

      <section>
        <h2 style={{ fontSize: "0.95rem", marginBottom: "0.45rem" }}>Condizioni di vittoria &amp; punti</h2>
        <ul className="helper-note" style={{ paddingLeft: "1.2rem", display: "flex", flexDirection: "column", gap: "0.3rem" }}>
          <li><strong>Civili:</strong> vincono quando tutti gli infiltrati sono eliminati (<strong>+{scoring.civilianWinPoints} pt</strong>).</li>
          <li><strong>Undercover:</strong> vincono quando gli infiltrati rimasti eguagliano o superano i Civili (<strong>+{scoring.undercoverWinPoints} pt</strong>).</li>
          <li><strong>Mr. White:</strong> vince subito se indovina la parola dei Civili all'eliminazione (<strong>+{scoring.mrWhiteGuessPoints} pt</strong>) o se sopravvive con gli infiltrati (<strong>+{scoring.mrWhiteSurvivePoints} pt</strong>).</li>
        </ul>
      </section>
    </ModalDialog>
  );
}
