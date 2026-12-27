import { useMemo, useState } from "react";
import { RotateCcw, Search, Upload } from "lucide-react";
import { ModalDialog } from "./ModalDialog";
import { ALL_CATEGORIES, type WordCategory, type WordPair } from "../types/game";

interface ArchiveModalProps {
  open: boolean;
  onClose: () => void;
  pairs: WordPair[];
  usedPairIds: number[];
  disabledPairIds: number[];
  onTogglePair: (pairId: number) => void;
  onToggleCategoryPairs: (category: WordCategory, enable: boolean) => void;
  onResetUsedDeck: () => void;
  onImportPairs: (pairs: WordPair[]) => void;
  onRestoreDefaultPairs: () => void;
  isUsingCustomPairs: boolean;
}

export function ArchiveModal({
  open,
  onClose,
  pairs,
  usedPairIds,
  disabledPairIds,
  onTogglePair,
  onToggleCategoryPairs,
  onResetUsedDeck,
  onImportPairs,
  onRestoreDefaultPairs,
  isUsingCustomPairs,
}: ArchiveModalProps) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<WordCategory | "ALL">("ALL");
  const [showImport, setShowImport] = useState(false);
  const [importText, setImportText] = useState("");
  const [importError, setImportError] = useState<string | null>(null);

  const usedSet = useMemo(() => new Set(usedPairIds), [usedPairIds]);
  const disabledSet = useMemo(() => new Set(disabledPairIds), [disabledPairIds]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return pairs.filter((p) => {
      if (activeCategory !== "ALL" && p.category !== activeCategory) return false;
      if (!q) return true;
      return (
        p.civilianWord.toLowerCase().includes(q) ||
        p.undercoverWord.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        String(p.id).includes(q)
      );
    });
  }, [pairs, query, activeCategory]);

  const enabledCount = pairs.length - pairs.filter((p) => disabledSet.has(p.id)).length;

  const handleImportSubmit = () => {
    setImportError(null);
    try {
      const parsed = JSON.parse(importText);
      if (!Array.isArray(parsed) || parsed.length === 0) {
        setImportError("Inserisci un array JSON valido di coppie.");
        return;
      }
      const normalized: WordPair[] = parsed.map((item, idx) => {
        const category = ALL_CATEGORIES.includes(item.category)
          ? (item.category as WordCategory)
          : ALL_CATEGORIES[idx % ALL_CATEGORIES.length];
        if (!item.civilianWord || !item.undercoverWord) {
          throw new Error(`Coppia #${idx + 1} incompleta (manca civilianWord o undercoverWord).`);
        }
        return {
          id: typeof item.id === "number" ? item.id : idx + 1,
          category,
          civilianWord: String(item.civilianWord).trim(),
          undercoverWord: String(item.undercoverWord).trim(),
          enabled: item.enabled !== false,
        };
      });
      onImportPairs(normalized);
      setImportText("");
      setShowImport(false);
    } catch (err) {
      setImportError(err instanceof Error ? err.message : "JSON non valido.");
    }
  };

  return (
    <ModalDialog open={open} onClose={onClose} title={`Archivio (${pairs.length} coppie)`}>
      <div className="status-banner" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.5rem", flexWrap: "wrap" }}>
        <span>
          Attive: <strong>{enabledCount}/{pairs.length}</strong> · Usate: <strong>{usedPairIds.length}</strong>
        </span>
        <div style={{ display: "flex", gap: "0.4rem" }}>
          <button type="button" className="btn btn-sm" onClick={onResetUsedDeck}>
            <RotateCcw size={14} aria-hidden="true" />
            Reset mazzo
          </button>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => setShowImport((v) => !v)}
          >
            <Upload size={14} aria-hidden="true" />
            Importa JSON
          </button>
        </div>
      </div>

      {showImport && (
        <div className="panel" style={{ padding: "0.85rem", boxShadow: "none", display: "flex", flexDirection: "column", gap: "0.55rem" }}>
          <label htmlFor="json-import-area" className="field-label">
            Incolla un array JSON con <code>id</code>, <code>category</code>, <code>civilianWord</code>, <code>undercoverWord</code>
          </label>
          <textarea
            id="json-import-area"
            className="input"
            rows={4}
            value={importText}
            onChange={(e) => setImportText(e.target.value)}
            placeholder='[{"id": 1, "category": "Cibo, Drink & Serate", "civilianWord": "Spritz", "undercoverWord": "Negroni"}]'
          />
          {importError && <div className="status-banner status-banner--error">{importError}</div>}
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
            <button type="button" className="btn btn-primary btn-sm" onClick={handleImportSubmit}>
              Applica dataset
            </button>
            {isUsingCustomPairs && (
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => {
                  onRestoreDefaultPairs();
                  setShowImport(false);
                }}
              >
                Ripristina dataset predefinito
              </button>
            )}
          </div>
        </div>
      )}

      <div style={{ position: "relative" }}>
        <label htmlFor="archive-search" className="visually-hidden">
          Cerca coppia o categoria
        </label>
        <Search
          size={16}
          aria-hidden="true"
          style={{ position: "absolute", left: "0.85rem", top: "50%", transform: "translateY(-50%)", color: "var(--text-tertiary)", pointerEvents: "none" }}
        />
        <input
          id="archive-search"
          type="search"
          className="input"
          style={{ paddingLeft: "2.4rem" }}
          placeholder="Cerca parola, numero o categoria..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="archive-category-filter" className="field-label">
          Filtra per categoria
        </label>
        <select
          id="archive-category-filter"
          className="input"
          value={activeCategory}
          onChange={(e) => setActiveCategory(e.target.value as WordCategory | "ALL")}
        >
          <option value="ALL">Tutte le 10 categorie ({pairs.length})</option>
          {ALL_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat} ({pairs.filter((p) => p.category === cat).length})
            </option>
          ))}
        </select>
      </div>

      {activeCategory !== "ALL" && (
        <div style={{ display: "flex", gap: "0.5rem" }}>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => onToggleCategoryPairs(activeCategory, true)}
          >
            Abilita tutte in questa categoria
          </button>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => onToggleCategoryPairs(activeCategory, false)}
          >
            Disabilita tutte
          </button>
        </div>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem" }}>
        {filtered.length === 0 ? (
          <p className="helper-note" style={{ textAlign: "center", padding: "1.2rem 0" }}>
            Nessuna coppia trovata per questa ricerca.
          </p>
        ) : (
          filtered.map((pair) => {
            const isDisabled = disabledSet.has(pair.id);
            const isUsed = usedSet.has(pair.id);
            return (
              <div key={pair.id} className={`archive-pair ${isDisabled ? "archive-pair--disabled" : ""}`}>
                <div style={{ minInlineSize: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.45rem", flexWrap: "wrap" }}>
                    <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--text-tertiary)", fontVariantNumeric: "tabular-nums" }}>
                      #{pair.id}
                    </span>
                    <strong style={{ fontSize: "0.92rem" }}>
                      {pair.civilianWord} <span style={{ color: "var(--text-tertiary)", fontWeight: 500 }}>vs</span> {pair.undercoverWord}
                    </strong>
                    {isUsed && <span className="chip">Giocata</span>}
                  </div>
                  <div style={{ fontSize: "0.74rem", color: "var(--text-tertiary)", marginTop: "0.15rem" }}>
                    {pair.category}
                  </div>
                </div>
                <label style={{ display: "inline-flex", alignItems: "center", flexShrink: 0, cursor: "pointer" }}>
                  <span className="visually-hidden">
                    {isDisabled ? "Abilita" : "Disabilita"} coppia {pair.civilianWord} e {pair.undercoverWord}
                  </span>
                  <input
                    type="checkbox"
                    className="switch-input"
                    checked={!isDisabled}
                    onChange={() => onTogglePair(pair.id)}
                  />
                </label>
              </div>
            );
          })
        )}
      </div>
    </ModalDialog>
  );
}
