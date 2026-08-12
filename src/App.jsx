import { useState, useMemo } from "react";
import "./styles/chrome.css";
import { ROWS, GROUPS } from "./data/rows.js";
import { SYSTEMS } from "./systems/index.js";

/* Cell shown when a system has no formal component for a row. */
function GapCell({ note }) {
  return (
    <div className="dsx-gap">
      <span className="dsx-gap-tag">Sem componente</span>
      <p className="dsx-gap-note">{note}</p>
    </div>
  );
}

function Cell({ sys, row }) {
  const C = sys.components[row.id];
  const gapNote = row.gap?.[sys.id];

  return (
    <div className="dsx-canvas" style={{ background: gapNote ? "transparent" : sys.canvas, minHeight: row.minH }}>
      {gapNote || !C ? (
        <GapCell note={gapNote || "Não implementado nesta reconstrução."} />
      ) : (
        <div className={sys.cls} style={{ flex: 1, display: "flex", flexDirection: "column", minHeight: 0 }}>
          {row.layout === "flush" ? <C /> : <div className="dsx-pad"><C /></div>}
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [specs, setSpecs] = useState(true);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all"); // all | universal | gaps

  const coverage = useMemo(
    () =>
      Object.fromEntries(
        SYSTEMS.map((s) => [s.id, ROWS.filter((r) => !r.gap?.[s.id] && s.components[r.id]).length])
      ),
    []
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ROWS.filter((r) => {
      if (q && !`${r.name} ${r.note}`.toLowerCase().includes(q)) return false;
      const gaps = SYSTEMS.filter((s) => r.gap?.[s.id]).length;
      if (filter === "universal" && gaps > 0) return false;
      if (filter === "gaps" && gaps === 0) return false;
      return true;
    });
  }, [query, filter]);

  // group rows in render order, emitting a header when the group changes
  const items = [];
  let lastGroup = null;
  visible.forEach((row) => {
    if (row.group !== lastGroup) {
      items.push({ type: "group", key: `g-${row.group}`, group: row.group });
      lastGroup = row.group;
    }
    items.push({ type: "row", key: row.id, row });
  });

  return (
    <div className="dsx">
      <div className="dsx-top">
        <div style={{ maxWidth: 620 }}>
          <div className="dsx-eyebrow">Design system cross-reference</div>
          <h1 className="dsx-title">
            O mesmo componente,
            <br />
            quatro opiniões.
          </h1>
          <p className="dsx-sub">
            45 componentes × 4 design systems. Cada célula é código real — passe o mouse, navegue
            pelo teclado, digite, pressione, abra os menus. Onde um sistema não tem o componente, a
            célula explica o que ele faz no lugar.
          </p>
        </div>
      </div>

      <div className="dsx-rule" />

      <div className="dsx-controls">
        <input
          className="dsx-search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filtrar componentes…"
          aria-label="Filtrar componentes"
        />
        <button className="dsx-btn" data-on={filter === "all"} onClick={() => setFilter("all")}>
          Todos
        </button>
        <button className="dsx-btn" data-on={filter === "universal"} onClick={() => setFilter("universal")}>
          Universais
        </button>
        <button className="dsx-btn" data-on={filter === "gaps"} onClick={() => setFilter("gaps")}>
          Com lacunas
        </button>
        <button className="dsx-btn" data-on={specs} onClick={() => setSpecs(!specs)}>
          {specs ? "Specs on" : "Specs off"}
        </button>
        <span className="dsx-count">
          {visible.length} de {ROWS.length} componentes
        </span>
      </div>

      <div className="dsx-rule" style={{ margin: "24px 0 0" }} />

      <div className="dsx-scroll">
        <div className="dsx-grid">
          {/* column headers */}
          <div className="dsx-colhead" />
          {SYSTEMS.map((s) => (
            <div key={s.id} className="dsx-colhead">
              <div className="dsx-chip" style={{ background: s.accent }} />
              <div className="dsx-colname">{s.name}</div>
              <div className="dsx-colmeta">{s.meta}</div>
              <div className="dsx-cov">
                {coverage[s.id]}/{ROWS.length} componentes
              </div>
              <div className="dsx-covbar">
                <span style={{ width: `${(coverage[s.id] / ROWS.length) * 100}%`, background: s.accent }} />
              </div>
            </div>
          ))}

          {/* rows */}
          {items.map((item) =>
            item.type === "group" ? (
              <div key={item.key} className="dsx-group">
                <h2>{GROUPS[item.group].label}</h2>
                <span>{GROUPS[item.group].note}</span>
              </div>
            ) : (
              <div key={item.key} style={{ display: "contents" }}>
                <div className="dsx-rowhead">
                  <div className="dsx-rowidx">{String(item.row.n).padStart(2, "0")}</div>
                  <div className="dsx-rowname">{item.row.name}</div>
                  <div className="dsx-rownote">{item.row.note}</div>
                </div>

                {SYSTEMS.map((s) => (
                  <div key={s.id + item.row.id} className="dsx-cellwrap">
                    <Cell sys={s} row={item.row} />
                    {specs && item.row.specs?.[s.id] && (
                      <div className="dsx-specs">
                        {item.row.specs[s.id].map((line, i) => (
                          <div key={i}>{i === 0 ? <b>{line}</b> : line}</div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )
          )}
        </div>
      </div>

      {visible.length === 0 && <div className="dsx-empty">Nenhum componente corresponde ao filtro.</div>}

      <div className="dsx-rule" style={{ marginTop: 44 }} />
      <div className="dsx-foot">
        <div>
          Reconstruções fiéis aos tokens públicos de cada sistema — não são as bibliotecas oficiais.
          Consulte{" "}
          {SYSTEMS.map((s, i) => (
            <span key={s.id}>
              <a href={s.docs} target="_blank" rel="noreferrer">
                {s.name}
              </a>
              {i < SYSTEMS.length - 1 ? " · " : ""}
            </span>
          ))}
          .
        </div>
        <div>
          SF Pro resolve nativamente em macOS/iOS; Source Sans 3 substitui Adobe Clean (licença fechada).
        </div>
        <div>
          Uma célula “sem componente” não é uma falha do sistema — é uma decisão de escopo, e costuma
          ser o dado mais interessante da comparação.
        </div>
      </div>
    </div>
  );
}
