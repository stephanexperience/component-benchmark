import { useState, useRef } from "react";
import "./carbon.css";
import * as Ic from "../../components/Icons.jsx";
import { useEffect } from "react";

/* Carbon icons: grade 32, sólidos, sem traço */
const cdsIcon = (d, size = 16) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="currentColor">{d}</svg>
);
const ArrowRight = () => cdsIcon(<path d="m18 6-1.4 1.4 7.6 7.6H4v2h20.2l-7.6 7.6L18 26l10-10z" />);
const MenuIcon = () => cdsIcon(<path d="M4 6h24v2H4zM4 15h24v2H4zM4 24h24v2H4z" />, 20);
const CloseIcon = ({ size = 20 }) => cdsIcon(<path d="M17.4 16 24 9.4 22.6 8 16 14.6 9.4 8 8 9.4l6.6 6.6L8 22.6 9.4 24l6.6-6.6 6.6 6.6 1.4-1.4z" />, size);
const BellIcon = () => cdsIcon(<path d="M28 21.5V19a11.9 11.9 0 0 0-10-11.8V4h-4v3.2A11.9 11.9 0 0 0 4 19v2.5L2 23.5V27h28v-3.5zM12 29a4 4 0 0 0 8 0z" />, 20);
const SearchIcon = ({ size = 20 }) => cdsIcon(<path d="M29 27.6 22.4 21a10 10 0 1 0-1.4 1.4l6.6 6.6zM5 14a9 9 0 1 1 9 9 9 9 0 0 1-9-9z" />, size);
const CaretDown = ({ size = 16 }) => cdsIcon(<path d="M16 22 6 12l1.4-1.4 8.6 8.6 8.6-8.6L26 12z" />, size);
const CaretUp = ({ size = 16 }) => cdsIcon(<path d="m16 10 10 10-1.4 1.4L16 12.8l-8.6 8.6L6 20z" />, size);
const CaretRight = ({ size = 16 }) => cdsIcon(<path d="M12 26 10.6 24.6 19.2 16 10.6 7.4 12 6l10 10z" />, size);
const CaretLeft = ({ size = 16 }) => cdsIcon(<path d="m20 26-10-10L20 6l1.4 1.4-8.6 8.6 8.6 8.6z" />, size);
const CheckIcon = ({ size = 12 }) => cdsIcon(<path d="M13 24 4 15l1.4-1.4 7.6 7.6L26.6 8 28 9.4z" />, size);

function Body({ tone = "#e0e0e0", n = 3 }) {
  const w = ["72%", "88%", "54%", "66%"];
  return (
    <div className="demo-body">
      {Array.from({ length: n }).map((_, i) => (
        <div key={i} className="demo-fauxline" style={{ background: tone, width: w[i % 4] }} />
      ))}
    </div>
  );
}

const Field = ({ label, help, children }) => (
  <div style={{ width: "100%" }}>
    {label && <label className="cds-label">{label}</label>}
    <div className="cds-field">{children}</div>
    {help && <div className="cds-help">{help}</div>}
  </div>
);

/* ============================ 01 button ============================ */
function Button() {
  const [n, setN] = useState(0);
  return (
    <div className="demo-col" style={{ gap: 12 }}>
      <div className="demo-row">
        <button className="cds-btn" onClick={() => setN(n + 1)}>Primary<ArrowRight /></button>
        <span style={{ fontFamily: "IBM Plex Mono, monospace", fontSize: 10, color: n ? "#0f62fe" : "#6E6E78" }}>
          {n ? `×${n}` : "—"}
        </span>
      </div>
      <div className="demo-row" style={{ gap: 0 }}>
        <button className="cds-btn cds-btn--secondary cds-btn--sm" style={{ minWidth: 0, padding: "6px 15px" }}>Secondary</button>
        <button className="cds-btn cds-btn--tertiary cds-btn--sm" style={{ minWidth: 0, padding: "6px 15px" }}>Tertiary</button>
        <button className="cds-btn cds-btn--ghost cds-btn--sm">Ghost</button>
      </div>
    </div>
  );
}

/* ============================ 02 text input ============================ */
function TextInput() {
  const [v, setV] = useState("");
  return (
    <Field label="Email" help={<span>Texto de apoio opcional</span>}>
      <input value={v} placeholder="Placeholder text" onChange={(e) => setV(e.target.value)} />
    </Field>
  );
}

function Textarea() {
  const [v, setV] = useState("");
  return (
    <Field label="Descrição" help={<><span>Máx. 240 caracteres</span><span>{v.length}/240</span></>}>
      <textarea value={v} placeholder="Placeholder text" onChange={(e) => setV(e.target.value)} />
    </Field>
  );
}

/* ============================ 03 checkbox ============================ */
function Checkbox() {
  const [a, setA] = useState(true);
  const [b, setB] = useState(false);
  const mixed = a !== b;
  return (
    <div className="demo-col" style={{ gap: 0 }}>
      <label className="cds-label" style={{ marginBottom: 6 }}>Preferências</label>
      <div className="cds-cb-row" onClick={() => { const t = !(a && b); setA(t); setB(t); }}>
        <span className="cds-box" data-on={a && b} data-mixed={mixed}>
          {a && b ? <CheckIcon /> : mixed ? cdsIcon(<path d="M8 15h16v2H8z" />, 12) : null}
        </span>
        Selecionar todos
      </div>
      {[["Notificações", a, setA], ["Newsletter", b, setB]].map(([l, val, set]) => (
        <div key={l} className="cds-cb-row" style={{ paddingLeft: 24 }} onClick={() => set(!val)}>
          <span className="cds-box" data-on={val}>{val ? <CheckIcon /> : null}</span>
          {l}
        </div>
      ))}
    </div>
  );
}

/* ============================ 04 radio ============================ */
function Radio() {
  const [v, setV] = useState("b");
  return (
    <div className="demo-col" style={{ gap: 0 }}>
      <label className="cds-label" style={{ marginBottom: 6 }}>Densidade</label>
      {[["a", "Padrão"], ["b", "Compacto"], ["c", "Confortável"]].map(([k, l]) => (
        <div key={k} className="cds-cb-row" onClick={() => setV(k)}>
          <span className="cds-dot" data-on={v === k} />
          {l}
        </div>
      ))}
    </div>
  );
}

/* ============================ 05 select ============================ */
function Select() {
  const [open, setOpen] = useState(false);
  const [v, setV] = useState("Média");
  const opts = ["Baixa", "Média", "Alta", "Urgente"];
  return (
    <div style={{ width: "100%", position: "relative" }}>
      <label className="cds-label">Prioridade</label>
      <button className="cds-dropdown" data-open={open} onClick={() => setOpen(!open)}>
        <span style={{ flex: 1, textAlign: "left" }}>{v}</span>
        <span style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform 70ms", display: "flex" }}>
          <CaretDown />
        </span>
      </button>
      {open && (
        <>
          <div style={{ position: "fixed", inset: 0, zIndex: 20 }} onClick={() => setOpen(false)} />
          <div className="cds-pop" style={{ top: 64, left: 0, right: 0 }}>
            {opts.map((o) => (
              <div key={o} className="cds-mi" data-sel={o === v} onClick={() => { setV(o); setOpen(false); }}>
                <span>{o}</span>
                {o === v && <CheckIcon size={14} />}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

/* ============================ 06 switch (toggle) ============================ */
function Switch() {
  const [a, setA] = useState(true);
  const [b, setB] = useState(false);
  return (
    <div className="demo-col" style={{ gap: 16 }}>
      {[[a, setA, "Sincronização"], [b, setB, "Modo offline"]].map(([v, set, l], i) => (
        <div key={i}>
          <label className="cds-label" style={{ marginBottom: 6 }}>{l}</label>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <button className="cds-toggle" data-on={v} onClick={() => set(!v)}>
              <i>{v ? <CheckIcon size={10} /> : null}</i>
            </button>
            <span style={{ font: "400 14px 'IBM Plex Sans', sans-serif", letterSpacing: ".16px" }}>
              {v ? "Ligado" : "Desligado"}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ============================ 07 slider ============================ */
function Slider() {
  const [v, setV] = useState(40);
  return (
    <div style={{ width: "100%" }}>
      <label className="cds-label">Opacidade</label>
      <div className="cds-slider">
        <span style={{ font: "400 12px 'IBM Plex Sans'", color: "var(--cds-g70)" }}>0</span>
        <div className="cds-slider-track">
          <div className="cds-slider-fill" style={{ width: `calc(${v}% - ${(v / 100) * 14}px + 7px)` }} />
          <input type="range" min="0" max="100" value={v} onChange={(e) => setV(+e.target.value)} />
        </div>
        <span style={{ font: "400 12px 'IBM Plex Sans'", color: "var(--cds-g70)" }}>100</span>
        <input type="number" value={v} onChange={(e) => setV(Math.min(100, Math.max(0, +e.target.value || 0)))} />
      </div>
    </div>
  );
}

/* ============================ 08 tabs ============================ */
function Tabs() {
  const [sel, setSel] = useState(0);
  const items = ["Visão geral", "Recursos", "Atividade"];
  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <div className="cds-tabs">
        {items.map((t, i) => (
          <button key={t} className="cds-tab" data-sel={sel === i} onClick={() => setSel(i)}>{t}</button>
        ))}
      </div>
      <Body />
    </div>
  );
}

/* ============================ 09 modal ============================ */
function Modal() {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ height: "100%", position: "relative", display: "grid", placeItems: "center", padding: 16 }}>
      <button className="cds-btn cds-btn--tertiary cds-btn--sm" onClick={() => setOpen(true)}>Abrir modal</button>
      {open && (
        <div className="cds-scrim" onClick={() => setOpen(false)}>
          <div className="cds-modal" onClick={(e) => e.stopPropagation()}>
            <div className="cds-modal-head">
              <h3>Descartar alterações?</h3>
              <button className="cds-ibtn cds-modal-close" onClick={() => setOpen(false)}><CloseIcon /></button>
            </div>
            <div className="cds-modal-body">
              As edições não salvas serão perdidas permanentemente.
            </div>
            <div className="cds-modal-foot">
              <button className="cds-btn cds-btn--secondary" onClick={() => setOpen(false)}>Cancelar</button>
              <button className="cds-btn cds-btn--danger" onClick={() => setOpen(false)}>Descartar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================ 10 tooltip ============================ */
function Tooltip() {
  return (
    <div className="demo-row" style={{ justifyContent: "center", gap: 4 }}>
      {[["Filtrar", Ic.Filter], ["Excluir", Ic.Trash], ["Editar", Ic.Edit]].map(([label, Icon]) => (
        <div key={label} className="cds-tip-wrap">
          <button className="cds-ibtn"><Icon size={18} w={1.8} /></button>
          <span className="cds-tip">{label}</span>
        </div>
      ))}
    </div>
  );
}

/* ============================ 11 progress ============================ */
function Progress() {
  const [v, setV] = useState(35);
  useEffect(() => {
    const t = setInterval(() => setV((p) => (p >= 100 ? 10 : p + 5)), 700);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="demo-col" style={{ gap: 22, alignItems: "center" }}>
      <div style={{ width: "100%" }}>
        <div className="cds-prog-label"><span>Enviando</span><span>{v}%</span></div>
        <div className="cds-prog-track"><i style={{ width: `${v}%` }} /></div>
      </div>
      <Spinner />
    </div>
  );
}

function Spinner() {
  return (
    <div style={{ display: "grid", placeItems: "center", width: "100%" }}>
      <svg className="cds-loading" viewBox="-25 -25 50 50">
        <circle className="bg" cx="0" cy="0" r="20" />
        <circle className="fg" cx="0" cy="0" r="20" />
      </svg>
    </div>
  );
}

/* ============================ 12 menu ============================ */
function Menu() {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ height: "100%", position: "relative", padding: 20 }}>
      <button className="cds-btn cds-btn--tertiary cds-btn--sm" onClick={() => setOpen(!open)}>
        Ações
      </button>
      {open && (
        <>
          <div style={{ position: "absolute", inset: 0, zIndex: 20 }} onClick={() => setOpen(false)} />
          <div className="cds-pop" style={{ top: 54, left: 20, minWidth: 168 }}>
            {["Renomear", "Duplicar", "Mover", "Excluir"].map((t) => (
              <div key={t} className="cds-mi" onClick={() => setOpen(false)}>
                <span style={{ color: t === "Excluir" ? "var(--cds-red)" : undefined }}>{t}</span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

/* ============================ 13 list ============================ */
function List() {
  const data = [
    ["Cluster de produção", "Ativo"],
    ["Pipeline de dados", "Executando"],
    ["Backup noturno", "Agendado"],
  ];
  return (
    <div className="cds-list">
      <div className="cds-list-head">Serviços</div>
      {data.map(([n, s]) => (
        <div key={n} className="cds-li">
          <span className="cds-li-txt">{n}</span>
          <span className="cds-li-meta">{s}</span>
          <CaretRight size={14} />
        </div>
      ))}
    </div>
  );
}

/* ============================ 14 search ============================ */
function Search() {
  const [v, setV] = useState("");
  return (
    <div style={{ width: "100%", position: "relative" }}>
      <div className="cds-field">
        <input value={v} placeholder="Buscar" onChange={(e) => setV(e.target.value)} style={{ paddingLeft: 44, paddingRight: 44 }} />
      </div>
      <span style={{ position: "absolute", left: 14, top: 11, color: "var(--cds-g100)", pointerEvents: "none" }}>
        <SearchIcon size={16} />
      </span>
      {v && (
        <button className="cds-ibtn" style={{ position: "absolute", right: 0, top: 0, width: 40, height: 40 }} onClick={() => setV("")}>
          <CloseIcon size={16} />
        </button>
      )}
    </div>
  );
}

/* ============================ 15 date picker ============================ */
function DatePicker() {
  const [sel, setSel] = useState(12);
  const pad = (new Date(2026, 7, 1).getDay() + 6) % 7;
  const days = new Date(2026, 8, 0).getDate();
  return (
    <div className="cds-cal">
      <div className="cds-cal-head">
        <button className="cds-ibtn" style={{ width: 32, height: 32 }}><CaretLeft /></button>
        <span>Agosto 2026</span>
        <button className="cds-ibtn" style={{ width: 32, height: 32 }}><CaretRight /></button>
      </div>
      <div className="cds-cal-grid">
        {["S", "T", "Q", "Q", "S", "S", "D"].map((d, i) => <div key={i} className="cds-cal-dow">{d}</div>)}
        {Array.from({ length: pad }).map((_, i) => <button key={`p${i}`} className="cds-cal-day" disabled />)}
        {Array.from({ length: days }).map((_, i) => (
          <button key={i} className="cds-cal-day" data-sel={sel === i + 1} data-today={i + 1 === 12 && sel !== 12} onClick={() => setSel(i + 1)}>
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ============================ 17 top bar ============================ */
function TopBar() {
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState(0);
  const items = ["Dashboard", "Catálogo", "Configurações"];
  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", position: "relative", overflow: "hidden" }}>
      <div className="cds-header">
        <button className="cds-hbtn" onClick={() => setOpen(!open)}>{open ? <CloseIcon /> : <MenuIcon />}</button>
        <span className="cds-brand">IBM <b>Carbon</b></span>
        <button className="cds-hbtn"><BellIcon /></button>
        <button className="cds-hbtn"><SearchIcon /></button>
      </div>
      {open && (
        <div className="cds-sidenav">
          {items.map((t, i) => (
            <div key={t} className="cds-ni" data-sel={sel === i} onClick={() => setSel(i)}>{t}</div>
          ))}
        </div>
      )}
      <Body />
    </div>
  );
}

/* ============================ 18 segmented (content switcher) ============================ */
function Segmented() {
  const [sel, setSel] = useState(0);
  return (
    <div className="cds-switcher">
      {["Dia", "Semana", "Mês"].map((t, i) => (
        <button key={t} data-sel={sel === i} onClick={() => setSel(i)}>{t}</button>
      ))}
    </div>
  );
}

/* ============================ 19 divider ============================ */
function Divider() {
  return (
    <div className="demo-col" style={{ gap: 0, width: "100%" }}>
      {["Primeiro item", "Segundo item", "Terceiro item"].map((t, i) => (
        <div key={t}>
          <div style={{ padding: "12px 0", font: "400 14px 'IBM Plex Sans'", letterSpacing: ".16px" }}>{t}</div>
          {i < 2 && <hr className="cds-div" />}
        </div>
      ))}
    </div>
  );
}

/* ============================ 20 icon ============================ */
function Icon() {
  return (
    <div className="demo-col" style={{ gap: 14, alignItems: "center" }}>
      <div className="demo-row" style={{ gap: 22, justifyContent: "center", color: "#161616" }}>
        {cdsIcon(<path d="M16.6 3.4a1 1 0 0 0-1.2 0L3 13.1l1.2 1.6L6 13.3V27a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1V13.3l1.8 1.4 1.2-1.6zM18 26h-4v-8h4zm2 0v-8a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v8H8V11.8l8-6.2 8 6.2V26z" />, 26)}
        {cdsIcon(<path d="M29 27.6 22.4 21a10 10 0 1 0-1.4 1.4l6.6 6.6zM5 14a9 9 0 1 1 9 9 9 9 0 0 1-9-9z" />, 26)}
        {cdsIcon(<path d="M27 16.8v-1.6l-2.2-.5a8.8 8.8 0 0 0-.9-2.2l1.2-1.9-1.1-1.1-1.9 1.2a8.8 8.8 0 0 0-2.2-.9L19.4 8h-1.6l-.5 2.2q-.6.2-1.1.4l-1.6 1.6a4 4 0 1 1 0 5.6l1.6 1.6q.5.2 1.1.4l.5 2.2h1.6l.5-2.2a8.8 8.8 0 0 0 2.2-.9l1.9 1.2 1.1-1.1-1.2-1.9a8.8 8.8 0 0 0 .9-2.2zM16 20a4 4 0 1 1 4-4 4 4 0 0 1-4 4z" />, 26)}
        {cdsIcon(<path d="M12 12h2v12h-2zM18 12h2v12h-2z" />, 26)}
        {cdsIcon(<path d="M4 6v2h2v20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8h2V6zm4 22V8h16v20zM12 2h8v2h-8z" />, 26)}
      </div>
      <div style={{ font: "400 12px 'IBM Plex Sans'", color: "var(--cds-g70)", textAlign: "center", letterSpacing: ".32px" }}>
        Carbon icons · grade 32 · formas sólidas
      </div>
    </div>
  );
}

/* ============================ 21 card (tile) ============================ */
function Card() {
  const [sel, setSel] = useState(false);
  return (
    <div className="cds-tile" data-sel={sel} onClick={() => setSel(!sel)}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
        <span className="cds-tag" style={{ background: "#d0e2ff", color: "#0043ce" }}>Produção</span>
        {sel && <span style={{ color: "var(--cds-blue)" }}><CheckIcon size={16} /></span>}
      </div>
      <h4>Cluster us-south-1</h4>
      <p>18 nós ativos · 4,2 TB alocados</p>
      <div style={{ marginTop: 16, paddingTop: 12, borderTop: "1px solid var(--cds-g20)", font: "400 12px 'IBM Plex Sans'", color: "var(--cds-g60)", letterSpacing: ".32px" }}>
        Atualizado há 3 min
      </div>
    </div>
  );
}

/* ============================ 22 badge (tag) ============================ */
function Badge() {
  const [tags, setTags] = useState(["Design", "Código", "Docs"]);
  const colors = { Design: ["#d0e2ff", "#0043ce"], "Código": ["#d9fbfb", "#005d5d"], Docs: ["#e8daff", "#6929c4"] };
  return (
    <div className="demo-col" style={{ gap: 14 }}>
      <div className="demo-row" style={{ gap: 6 }}>
        <span className="cds-tag" style={{ background: "#defbe6", color: "#0e6027" }}>Estável</span>
        <span className="cds-tag" style={{ background: "#fcf4d6", color: "#684e00" }}>Beta</span>
        <span className="cds-tag" style={{ background: "#fff1f1", color: "#a2191f" }}>Depreciado</span>
      </div>
      <div className="demo-row" style={{ gap: 6 }}>
        {tags.map((t) => (
          <span key={t} className="cds-tag" style={{ background: colors[t][0], color: colors[t][1] }}>
            {t}
            <button onClick={() => setTags(tags.filter((x) => x !== t))}><CloseIcon size={11} /></button>
          </span>
        ))}
        {tags.length === 0 && (
          <button className="cds-btn cds-btn--ghost cds-btn--sm" onClick={() => setTags(["Design", "Código", "Docs"])}>
            Restaurar
          </button>
        )}
      </div>
    </div>
  );
}

/* ============================ 23 toast ============================ */
function Toast() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (!show) return;
    const t = setTimeout(() => setShow(false), 4500);
    return () => clearTimeout(t);
  }, [show]);
  return (
    <div style={{ height: "100%", position: "relative", display: "grid", placeItems: "center", padding: 16 }}>
      <button className="cds-btn cds-btn--tertiary cds-btn--sm" onClick={() => setShow(true)}>Implantar</button>
      {show && (
        <div style={{ position: "absolute", left: 12, right: 12, bottom: 12 }}>
          <div className="cds-notif" style={{ borderLeftColor: "var(--cds-green)", background: "#defbe6" }}>
            <span style={{ color: "var(--cds-green)", flexShrink: 0 }}><Ic.Success size={18} w={2} /></span>
            <div style={{ flex: 1 }}>
              <h5>Implantação concluída</h5>
              <p style={{ fontSize: 12 }}>Versão 4.2.1 no ar</p>
            </div>
            <button className="cds-ibtn" style={{ width: 24, height: 24 }} onClick={() => setShow(false)}>
              <CloseIcon size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================ 24 alert ============================ */
function Alert() {
  return (
    <div className="cds-notif" style={{ borderLeftColor: "var(--cds-yellow)", background: "#fcf4d6", boxShadow: "none" }}>
      <span style={{ color: "#8e6a00", flexShrink: 0 }}><Ic.Warning size={18} w={2} /></span>
      <div>
        <h5>Certificado expira em 7 dias</h5>
        <p>Renove antes de 19 ago 2026 para evitar interrupção do serviço.</p>
      </div>
    </div>
  );
}

/* ============================ 25 popover ============================ */
function Popover() {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ height: "100%", position: "relative", padding: 20 }}>
      <button className="cds-btn cds-btn--tertiary cds-btn--sm" onClick={() => setOpen(!open)}>
        Detalhes
      </button>
      {open && (
        <>
          <div style={{ position: "absolute", inset: 0, zIndex: 20 }} onClick={() => setOpen(false)} />
          <div className="cds-popover" style={{ top: 60, left: 20 }}>
            <div style={{ font: "600 14px 'IBM Plex Sans'", letterSpacing: ".16px", marginBottom: 6 }}>us-south-1</div>
            <div style={{ font: "400 14px/18px 'IBM Plex Sans'", letterSpacing: ".16px", color: "var(--cds-g70)" }}>
              18 nós · 4,2 TB<br />Região: Dallas
            </div>
          </div>
        </>
      )}
    </div>
  );
}

/* ============================ 26 accordion ============================ */
function Accordion() {
  const [open, setOpen] = useState([0]);
  const toggle = (i) => setOpen((p) => (p.includes(i) ? p.filter((x) => x !== i) : [...p, i]));
  const items = [
    ["Configuração", "Variáveis de ambiente, secrets e limites de recurso."],
    ["Rede", "Regras de entrada, balanceador e certificados TLS."],
    ["Faturamento", "Consumo do ciclo atual e histórico de 12 meses."],
  ];
  return (
    <div style={{ width: "100%" }}>
      {items.map(([t, d], i) => (
        <div key={t} className="cds-acc-item">
          <div className="cds-acc-head" onClick={() => toggle(i)}>
            <span style={{ display: "flex", transform: open.includes(i) ? "rotate(90deg)" : "none", transition: "transform 70ms" }}>
              <CaretRight size={14} />
            </span>
            {t}
          </div>
          {open.includes(i) && <div className="cds-acc-body">{d}</div>}
        </div>
      ))}
    </div>
  );
}

/* ============================ 27 drawer (side panel) ============================ */
function Drawer() {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ height: "100%", position: "relative", overflow: "hidden", display: "flex", flexDirection: "column" }}>
      <div className="cds-header">
        <span className="cds-brand" style={{ paddingLeft: 16 }}>IBM <b>Cloud</b></span>
      </div>
      <Body n={3} />
      <div style={{ padding: 12 }}>
        <button className="cds-btn cds-btn--tertiary cds-btn--sm" onClick={() => setOpen(true)}>Abrir painel</button>
      </div>
      {open && (
        <>
          <div style={{ position: "absolute", inset: 0, background: "rgba(22,22,22,.5)", zIndex: 30 }} onClick={() => setOpen(false)} />
          <div className="cds-panel">
            <div className="cds-panel-head">
              <h4>Detalhes</h4>
              <button className="cds-ibtn" onClick={() => setOpen(false)}><CloseIcon /></button>
            </div>
            <div style={{ padding: 16, flex: 1 }}>
              <Field label="Nome do recurso"><input defaultValue="us-south-1" /></Field>
            </div>
            <div style={{ display: "flex" }}>
              <button className="cds-btn cds-btn--secondary" style={{ flex: 1, minWidth: 0 }} onClick={() => setOpen(false)}>Cancelar</button>
              <button className="cds-btn" style={{ flex: 1, minWidth: 0, padding: "14px 16px" }} onClick={() => setOpen(false)}>Salvar</button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

/* ============================ 28 combobox ============================ */
function Combobox() {
  const [v, setV] = useState("");
  const [open, setOpen] = useState(false);
  const all = ["Brasil", "Bolívia", "Bélgica", "Canadá", "Chile", "Dinamarca", "Espanha"];
  const list = all.filter((o) => o.toLowerCase().includes(v.toLowerCase()));
  return (
    <div style={{ padding: 20, position: "relative", height: "100%" }}>
      <label className="cds-label">País</label>
      <div className="cds-field" style={{ position: "relative" }}>
        <input
          value={v}
          placeholder="Filtrar…"
          onChange={(e) => { setV(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          style={{ paddingRight: 76 }}
        />
        {v && (
          <button className="cds-ibtn" style={{ position: "absolute", right: 40, top: 0 }} onClick={() => setV("")}>
            <CloseIcon size={14} />
          </button>
        )}
        <button className="cds-ibtn" style={{ position: "absolute", right: 0, top: 0 }} onClick={() => setOpen(!open)}>
          <CaretDown size={14} />
        </button>
      </div>
      {open && list.length > 0 && (
        <>
          <div style={{ position: "absolute", inset: 0, zIndex: 20 }} onClick={() => setOpen(false)} />
          <div className="cds-pop" style={{ top: 84, left: 20, right: 20, maxHeight: 120, overflowY: "auto" }}>
            {list.map((o) => (
              <div key={o} className="cds-mi" onClick={() => { setV(o); setOpen(false); }}>{o}</div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

/* ============================ 29 stepper (number input) ============================ */
function Stepper() {
  const [n, setN] = useState(2);
  return (
    <div style={{ width: "100%" }}>
      <label className="cds-label">Quantidade de nós</label>
      <div className="cds-num">
        <input value={n} onChange={(e) => setN(Math.max(0, Number(e.target.value) || 0))} />
        <button onClick={() => setN(Math.max(0, n - 1))}>{cdsIcon(<path d="M8 15h16v2H8z" />, 14)}</button>
        <button onClick={() => setN(n + 1)}>{cdsIcon(<path d="M17 15V8h-2v7H8v2h7v7h2v-7h7v-2z" />, 14)}</button>
      </div>
    </div>
  );
}

/* ============================ 30 table ============================ */
function Table() {
  const [sort, setSort] = useState({ k: 0, dir: 1 });
  const [sel, setSel] = useState(null);
  const rows = [
    ["us-south-1", "Ativo", "18 nós"],
    ["eu-de-2", "Provisionando", "6 nós"],
    ["ap-north-1", "Ativo", "12 nós"],
  ];
  const sorted = [...rows].sort((a, b) => a[sort.k].localeCompare(b[sort.k]) * sort.dir);
  const th = (label, k) => (
    <th onClick={() => setSort({ k, dir: sort.k === k ? -sort.dir : 1 })}>
      <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
        {label}
        {sort.k === k && (sort.dir > 0 ? <CaretDown size={12} /> : <CaretUp size={12} />)}
      </span>
    </th>
  );
  return (
    <table className="cds-table">
      <thead><tr>{th("Recurso", 0)}{th("Status", 1)}{th("Capacidade", 2)}</tr></thead>
      <tbody>
        {sorted.map((r, i) => (
          <tr key={r[0]} data-sel={sel === i} onClick={() => setSel(i)}>
            <td>{r[0]}</td>
            <td>
              <span className="cds-tag" style={r[1] === "Ativo" ? { background: "#defbe6", color: "#0e6027" } : { background: "#fcf4d6", color: "#684e00" }}>
                {r[1]}
              </span>
            </td>
            <td>{r[2]}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/* ============================ 31 breadcrumbs ============================ */
function Breadcrumbs() {
  return (
    <div className="cds-crumbs">
      <a>Recursos</a><i>/</i>
      <a>Clusters</a><i>/</i>
      <a>us-south-1</a><i>/</i>
      <span data-current="true">Nós</span>
    </div>
  );
}

/* ============================ 32 pagination ============================ */
function Pagination() {
  const [page, setPage] = useState(1);
  const [per, setPer] = useState(10);
  const total = 240;
  const last = Math.ceil(total / per);
  return (
    <div className="cds-pag">
      <div className="cds-pag-sec" style={{ borderRight: "1px solid var(--cds-g20)" }}>
        Itens
        <select value={per} onChange={(e) => { setPer(+e.target.value); setPage(1); }}>
          {[10, 20, 50].map((n) => <option key={n} value={n}>{n}</option>)}
        </select>
      </div>
      <div className="cds-pag-sec" style={{ flex: 1 }}>
        {(page - 1) * per + 1}–{Math.min(page * per, total)} de {total}
      </div>
      <button className="cds-pag-btn" onClick={() => setPage(Math.max(1, page - 1))}><CaretLeft size={14} /></button>
      <button className="cds-pag-btn" onClick={() => setPage(Math.min(last, page + 1))}><CaretRight size={14} /></button>
    </div>
  );
}

/* ============================ 34 navigation (side nav) ============================ */
function Navigation() {
  const [sel, setSel] = useState(0);
  const items = ["Dashboard", "Clusters", "Armazenamento", "Faturamento"];
  return (
    <div style={{ height: "100%", display: "flex" }}>
      <div className="cds-sidenav cds-sidenav--light">
        {items.map((t, i) => (
          <div key={t} className="cds-ni" data-sel={sel === i} onClick={() => setSel(i)}>{t}</div>
        ))}
      </div>
      <Body n={3} />
    </div>
  );
}

/* ============================ 36 file upload ============================ */
function FileUpload() {
  const [files, setFiles] = useState([{ name: "config.yaml", done: true }]);
  const add = () => setFiles([...files, { name: `arquivo-${files.length + 1}.json`, done: false }]);
  useEffect(() => {
    const pending = files.find((f) => !f.done);
    if (!pending) return;
    const t = setTimeout(() => setFiles((p) => p.map((f) => (f.name === pending.name ? { ...f, done: true } : f))), 1400);
    return () => clearTimeout(t);
  }, [files]);
  return (
    <div style={{ padding: 16, width: "100%" }}>
      <label className="cds-label">Enviar arquivos</label>
      <div style={{ font: "400 12px 'IBM Plex Sans'", color: "var(--cds-g60)", letterSpacing: ".32px", marginBottom: 12 }}>
        Máx. 5 arquivos de 500 KB
      </div>
      <button className="cds-btn cds-btn--tertiary cds-btn--sm" onClick={add}>Adicionar arquivo</button>
      {files.map((f) => (
        <div key={f.name} className="cds-file-item">
          <span style={{ flex: 1 }}>{f.name}</span>
          {f.done ? (
            <>
              <span style={{ color: "var(--cds-green)" }}><CheckIcon size={14} /></span>
              <button className="cds-ibtn" style={{ width: 24, height: 24 }} onClick={() => setFiles(files.filter((x) => x.name !== f.name))}>
                <CloseIcon size={14} />
              </button>
            </>
          ) : (
            <svg className="cds-loading" style={{ width: 16, height: 16 }} viewBox="-25 -25 50 50">
              <circle className="bg" cx="0" cy="0" r="20" />
              <circle className="fg" cx="0" cy="0" r="20" />
            </svg>
          )}
        </div>
      ))}
    </div>
  );
}

/* ============================ 37 tree view ============================ */
const TREE = [
  { id: 1, label: "Recursos", depth: 0, kids: [
    { id: 2, label: "Clusters", depth: 1, kids: [
      { id: 3, label: "us-south-1", depth: 2 },
      { id: 4, label: "eu-de-2", depth: 2 },
    ] },
    { id: 5, label: "Armazenamento", depth: 1 },
  ] },
];

function TreeRows({ nodes, open, setOpen, sel, setSel }) {
  return nodes.map((n) => (
    <div key={n.id}>
      <div
        className="cds-tree-row"
        data-sel={sel === n.id}
        style={{ paddingLeft: 16 + n.depth * 24 }}
        onClick={() => { setSel(n.id); if (n.kids) setOpen((p) => (p.includes(n.id) ? p.filter((x) => x !== n.id) : [...p, n.id])); }}
      >
        <span className="cds-tree-chev" style={{ transform: open.includes(n.id) ? "rotate(90deg)" : "none", opacity: n.kids ? 1 : 0 }}>
          <CaretRight size={14} />
        </span>
        {n.label}
      </div>
      {n.kids && open.includes(n.id) && <TreeRows nodes={n.kids} open={open} setOpen={setOpen} sel={sel} setSel={setSel} />}
    </div>
  ));
}

function TreeView() {
  const [open, setOpen] = useState([1, 2]);
  const [sel, setSel] = useState(3);
  return (
    <div style={{ width: "100%", padding: "8px 0" }}>
      <TreeRows nodes={TREE} open={open} setOpen={setOpen} sel={sel} setSel={setSel} />
    </div>
  );
}

/* ============================ 38 skeleton ============================ */
function Skeleton() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setInterval(() => setLoading((p) => !p), 3200);
    return () => clearInterval(t);
  }, []);
  return (
    <div style={{ padding: 16, width: "100%" }}>
      {loading ? (
        <div className="demo-col" style={{ gap: 10 }}>
          <div className="cds-skel" style={{ height: 24, width: "60%" }} />
          <div className="cds-skel" style={{ height: 12, width: "100%" }} />
          <div className="cds-skel" style={{ height: 12, width: "88%" }} />
          <div className="cds-skel" style={{ height: 12, width: "54%" }} />
        </div>
      ) : (
        <div className="demo-col" style={{ gap: 8 }}>
          <div style={{ font: "400 20px 'IBM Plex Sans'" }}>Cluster us-south-1</div>
          <div style={{ font: "400 14px/20px 'IBM Plex Sans'", letterSpacing: ".16px", color: "var(--cds-g70)" }}>
            18 nós ativos distribuídos em três zonas de disponibilidade.
          </div>
        </div>
      )}
      <div style={{ font: "400 12px 'IBM Plex Mono', monospace", color: "var(--cds-g60)", marginTop: 14 }}>
        {loading ? "loading…" : "loaded"}
      </div>
    </div>
  );
}

/* ============================ 43 time picker ============================ */
function TimePicker() {
  const [t, setT] = useState("10:30");
  const [ampm, setAmpm] = useState("AM");
  const [tz, setTz] = useState("GMT-3");
  return (
    <div style={{ padding: 16, width: "100%" }}>
      <label className="cds-label">Horário</label>
      <div style={{ display: "flex" }}>
        <div className="cds-field" style={{ width: 92 }}>
          <input value={t} onChange={(e) => setT(e.target.value)} style={{ padding: "0 12px" }} />
        </div>
        <select
          value={ampm}
          onChange={(e) => setAmpm(e.target.value)}
          style={{ height: 40, border: "none", borderBottom: "1px solid var(--cds-g50)", background: "var(--cds-g10)", marginLeft: 1, padding: "0 8px", font: "400 14px 'IBM Plex Sans'", cursor: "pointer", outline: "none" }}
        >
          <option>AM</option><option>PM</option>
        </select>
        <select
          value={tz}
          onChange={(e) => setTz(e.target.value)}
          style={{ height: 40, border: "none", borderBottom: "1px solid var(--cds-g50)", background: "var(--cds-g10)", marginLeft: 1, padding: "0 8px", font: "400 14px 'IBM Plex Sans'", cursor: "pointer", outline: "none" }}
        >
          <option>GMT-3</option><option>GMT-5</option><option>UTC</option>
        </select>
      </div>
      <div className="cds-help" style={{ marginTop: 4 }}><span>Formato 12 horas</span></div>
    </div>
  );
}

/* ============================ 45 link ============================ */
function Link() {
  return (
    <div style={{ font: "400 14px/22px 'IBM Plex Sans', sans-serif", letterSpacing: ".16px" }}>
      Consulte a <span className="cds-link">documentação do Carbon</span>, veja o{" "}
      <span className="cds-link cds-link--visited">guia de migração</span> ou abra um chamado.
    </div>
  );
}

/* ============================ export ============================ */
export default {
  id: "cds",
  cls: "cds",
  name: "IBM Carbon",
  meta: "Carbon v11 · white",
  accent: "#0f62fe",
  canvas: "#f4f4f4",
  docs: "https://carbondesignsystem.com",
  components: {
    button: Button,
    textInput: TextInput,
    checkbox: Checkbox,
    radio: Radio,
    select: Select,
    switch: Switch,
    slider: Slider,
    tabs: Tabs,
    modal: Modal,
    tooltip: Tooltip,
    progress: Progress,
    menu: Menu,
    list: List,
    search: Search,
    datePicker: DatePicker,
    textarea: Textarea,
    topBar: TopBar,
    segmented: Segmented,
    divider: Divider,
    icon: Icon,
    card: Card,
    badge: Badge,
    toast: Toast,
    alert: Alert,
    popover: Popover,
    accordion: Accordion,
    drawer: Drawer,
    combobox: Combobox,
    stepper: Stepper,
    table: Table,
    breadcrumbs: Breadcrumbs,
    pagination: Pagination,
    spinner: Spinner,
    navigation: Navigation,
    fileUpload: FileUpload,
    treeView: TreeView,
    skeleton: Skeleton,
    timePicker: TimePicker,
    link: Link,
  },
};
