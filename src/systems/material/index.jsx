import { useState, useRef, useEffect } from "react";
import "./material.css";
import * as Ic from "../../components/Icons.jsx";

/* ---------- helpers ---------- */
function useRipple() {
  const [rips, setRips] = useState([]);
  const fire = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const size = Math.max(r.width, r.height) * 2.2;
    const id = Math.random();
    setRips((p) => [...p, { id, x: e.clientX - r.left, y: e.clientY - r.top, size }]);
    setTimeout(() => setRips((p) => p.filter((k) => k.id !== id)), 560);
  };
  const nodes = rips.map((r) => (
    <span key={r.id} className="md-ripple" style={{ left: r.x, top: r.y, width: r.size, height: r.size }} />
  ));
  return [nodes, fire];
}

function MdButton({ variant = "filled", children, onClick }) {
  const [rips, fire] = useRipple();
  const cls = variant === "filled" ? "md-btn" : `md-btn md-btn--${variant}`;
  return (
    <button className={cls} onPointerDown={fire} onClick={onClick}>
      <span>{children}</span>
      {rips}
    </button>
  );
}

function Body({ tone = "#E7E0EC", n = 3 }) {
  const w = ["72%", "88%", "54%", "66%"];
  return (
    <div className="demo-body">
      {Array.from({ length: n }).map((_, i) => (
        <div key={i} className="demo-fauxline" style={{ background: tone, width: w[i % 4] }} />
      ))}
    </div>
  );
}

/* ============================ 01 button ============================ */
function Button() {
  const [n, setN] = useState(0);
  return (
    <div className="demo-col" style={{ gap: 14 }}>
      <div className="demo-row">
        <MdButton onClick={() => setN(n + 1)}>Filled button</MdButton>
        <span style={{ fontFamily: "IBM Plex Mono, monospace", fontSize: 10, color: n ? "#6750A4" : "#6E6E78" }}>
          {n ? `×${n}` : "—"}
        </span>
      </div>
      <div className="demo-row">
        <MdButton variant="outlined">Outlined</MdButton>
        <MdButton variant="text">Text</MdButton>
      </div>
    </div>
  );
}

/* ============================ 02 text input ============================ */
function TextField({ label = "Email", area = false, value, setValue }) {
  const [f, setF] = useState(false);
  const up = f || (value || "").length > 0;
  return (
    <div className={`md-tf ${f ? "on" : ""} ${up ? "up" : ""}`}>
      {area ? (
        <textarea
          className="md-tf-area"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setF(true)}
          onBlur={() => setF(false)}
        />
      ) : (
        <input
          className="md-tf-input"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setF(true)}
          onBlur={() => setF(false)}
        />
      )}
      <fieldset className="md-tf-outline">
        <legend className="md-tf-legend">
          <span>{label}</span>
        </legend>
      </fieldset>
      <label className="md-tf-label" style={area ? { top: up ? -1 : 26, transform: "none" } : undefined}>
        {label}
      </label>
    </div>
  );
}

function TextInput() {
  const [v, setV] = useState("");
  return (
    <div style={{ width: "100%" }}>
      <TextField value={v} setValue={setV} />
      <div className="md-help">
        <span>Supporting text</span>
      </div>
    </div>
  );
}

function Textarea() {
  const [v, setV] = useState("");
  return (
    <div style={{ width: "100%" }}>
      <TextField label="Descrição" area value={v} setValue={setV} />
      <div className="md-help">
        <span>Supporting text</span>
        <span>{v.length}/240</span>
      </div>
    </div>
  );
}

/* ============================ 03 checkbox ============================ */
function Checkbox() {
  const [a, setA] = useState(true);
  const [b, setB] = useState(false);
  const mixed = a !== b;
  return (
    <div className="demo-col" style={{ gap: 0 }}>
      <div className="md-cb-row" onClick={() => { const t = !(a && b); setA(t); setB(t); }}>
        <div className="md-cb" data-on={a && b} data-mixed={mixed}>
          <i>{a && b ? <Ic.Check size={14} w={3} /> : mixed ? <Ic.Minus size={14} w={3} /> : null}</i>
        </div>
        <span className="md-cb-label">Selecionar todos</span>
      </div>
      {[["Notificações", a, setA], ["Newsletter", b, setB]].map(([l, val, set]) => (
        <div key={l} className="md-cb-row" style={{ paddingLeft: 20 }} onClick={() => set(!val)}>
          <div className="md-cb" data-on={val}>
            <i>{val ? <Ic.Check size={14} w={3} /> : null}</i>
          </div>
          <span className="md-cb-label">{l}</span>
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
      {[["a", "Padrão"], ["b", "Compacto"], ["c", "Confortável"]].map(([k, l]) => (
        <div key={k} className="md-cb-row" onClick={() => setV(k)}>
          <div className="md-rd" data-on={v === k}>
            <i />
          </div>
          <span className="md-cb-label">{l}</span>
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
      <div className={`md-tf up ${open ? "on" : ""}`} onClick={() => setOpen(!open)} style={{ cursor: "pointer" }}>
        <div className="md-tf-input" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span>{v}</span>
          <span style={{ color: "#49454F", transform: open ? "rotate(180deg)" : "none", transition: "transform .15s", display: "flex" }}>
            <Ic.ChevronDown size={20} />
          </span>
        </div>
        <fieldset className="md-tf-outline">
          <legend className="md-tf-legend"><span>Prioridade</span></legend>
        </fieldset>
        <label className="md-tf-label">Prioridade</label>
      </div>
      {open && (
        <>
          <div style={{ position: "fixed", inset: 0, zIndex: 20 }} onClick={() => setOpen(false)} />
          <div className="md-menu" style={{ top: 60, left: 0, right: 0, minWidth: 0 }}>
            {opts.map((o) => (
              <div key={o} className="md-mi" onClick={() => { setV(o); setOpen(false); }}>
                {o === v && <Ic.Check size={18} />}
                <span style={{ marginLeft: o === v ? 0 : 30 }}>{o}</span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

/* ============================ 06 switch ============================ */
function Switch() {
  const [on, setOn] = useState(true);
  const [off, setOff] = useState(false);
  return (
    <div className="demo-col" style={{ gap: 16 }}>
      {[[on, setOn, "Wi-Fi"], [off, setOff, "Modo avião"]].map(([v, set, l], i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span className="md-cb-label">{l}</span>
          <button className="md-sw" data-on={v} onClick={() => set(!v)}>
            <i>{v ? <Ic.Check size={16} w={3} /> : null}</i>
          </button>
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
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
        <span className="md-cb-label">Volume</span>
        <span className="md-cb-label">{v}</span>
      </div>
      <div className="md-slider">
        <div className="md-fill" style={{ width: `calc(${v}% - ${(v / 100) * 8}px)` }} />
        <input type="range" min="0" max="100" value={v} onChange={(e) => setV(+e.target.value)} />
      </div>
    </div>
  );
}

/* ============================ 08 tabs ============================ */
function Tabs() {
  const [sel, setSel] = useState(0);
  const refs = useRef([]);
  const [ind, setInd] = useState({ left: 0, width: 0 });
  const items = ["Recentes", "Favoritos", "Arquivo"];
  useEffect(() => {
    const el = refs.current[sel];
    if (el) setInd({ left: el.offsetLeft, width: el.offsetWidth });
  }, [sel]);
  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <div className="md-tabs">
        {items.map((t, i) => (
          <button key={t} ref={(el) => (refs.current[i] = el)} className="md-tab" data-sel={sel === i} onClick={() => setSel(i)}>
            {t}
          </button>
        ))}
        <span className="md-tab-ind" style={{ left: ind.left, width: ind.width }} />
      </div>
      <Body tone="#E7E0EC" />
    </div>
  );
}

/* ============================ 09 modal ============================ */
function Modal() {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ height: "100%", position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <MdButton variant="outlined" onClick={() => setOpen(true)}>Abrir diálogo</MdButton>
      {open && (
        <div className="md-scrim" onClick={() => setOpen(false)}>
          <div className="md-dialog" onClick={(e) => e.stopPropagation()}>
            <h3>Descartar rascunho?</h3>
            <p>As alterações feitas nesta sessão não poderão ser recuperadas.</p>
            <div className="md-dialog-actions">
              <MdButton variant="text" onClick={() => setOpen(false)}>Cancelar</MdButton>
              <MdButton variant="text" onClick={() => setOpen(false)}>Descartar</MdButton>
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
    <div className="demo-row" style={{ justifyContent: "center", gap: 8 }}>
      {[["Arquivar", Ic.Folder], ["Excluir", Ic.Trash], ["Editar", Ic.Edit]].map(([label, Icon]) => (
        <div key={label} className="md-tip-wrap">
          <button className="md-ibtn"><Icon size={22} /></button>
          <span className="md-tip">{label}</span>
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
      <div className="md-prog">
        <div className="md-prog-fill" style={{ width: `${v}%` }} />
        <div className="md-prog-track" />
        <div className="md-prog-stop" />
      </div>
      <svg className="md-spinner" viewBox="0 0 48 48">
        <circle cx="24" cy="24" r="20" />
      </svg>
    </div>
  );
}

function Spinner() {
  return (
    <div style={{ display: "grid", placeItems: "center", width: "100%" }}>
      <svg className="md-spinner" viewBox="0 0 48 48">
        <circle cx="24" cy="24" r="20" />
      </svg>
    </div>
  );
}

/* ============================ 12 menu ============================ */
function Menu() {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ height: "100%", position: "relative", padding: 20 }}>
      <MdButton variant="outlined" onClick={() => setOpen(!open)}>Ações</MdButton>
      {open && (
        <>
          <div style={{ position: "absolute", inset: 0, zIndex: 20 }} onClick={() => setOpen(false)} />
          <div className="md-menu" style={{ top: 62, left: 20 }}>
            {[["Renomear", Ic.Edit], ["Duplicar", Ic.Folder], ["Excluir", Ic.Trash]].map(([l, Icon]) => (
              <div key={l} className="md-mi" onClick={() => setOpen(false)}>
                <Icon size={20} /> {l}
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
    ["MR", "Marina Rocha", "Reenviei o arquivo revisado ontem"],
    ["TL", "Tiago Lima", "Podemos adiar para sexta?"],
    ["AC", "Ana Costa", "Aprovado do meu lado"],
  ];
  return (
    <div className="md-list">
      {data.map(([ini, name, sub], i) => (
        <div key={name}>
          <div className="md-li">
            <div className="md-li-avatar">{ini}</div>
            <div className="md-li-txt">
              <div className="md-li-h">{name}</div>
              <div className="md-li-s">{sub}</div>
            </div>
            <Ic.ChevronRight size={20} />
          </div>
          {i < data.length - 1 && <hr className="md-div" style={{ marginLeft: 72 }} />}
        </div>
      ))}
    </div>
  );
}

/* ============================ 14 search ============================ */
function Search() {
  const [v, setV] = useState("");
  return (
    <div className="md-searchbar">
      <button className="md-ibtn"><Ic.Search size={22} /></button>
      <input value={v} onChange={(e) => setV(e.target.value)} placeholder="Buscar" />
      {v ? (
        <button className="md-ibtn" onClick={() => setV("")}><Ic.Close size={20} /></button>
      ) : (
        <div className="md-li-avatar" style={{ width: 30, height: 30, fontSize: 12, marginRight: 8 }}>AC</div>
      )}
    </div>
  );
}

/* ============================ 15 date picker ============================ */
function useMonth() {
  const first = new Date(2026, 7, 1);
  const pad = (first.getDay() + 6) % 7;
  const days = new Date(2026, 8, 0).getDate();
  return { pad, days };
}

function DatePicker() {
  const [sel, setSel] = useState(12);
  const { pad, days } = useMonth();
  return (
    <div className="md-cal">
      <div className="md-cal-head">
        <span style={{ fontSize: 16 }}>Agosto 2026</span>
        <span style={{ display: "flex" }}>
          <button className="md-ibtn" style={{ width: 40, height: 40 }}><Ic.ChevronLeft size={20} /></button>
          <button className="md-ibtn" style={{ width: 40, height: 40 }}><Ic.ChevronRight size={20} /></button>
        </span>
      </div>
      <div className="md-cal-grid">
        {["S", "T", "Q", "Q", "S", "S", "D"].map((d, i) => (
          <div key={i} className="md-cal-dow">{d}</div>
        ))}
        {Array.from({ length: pad }).map((_, i) => <button key={`p${i}`} className="md-cal-day" disabled />)}
        {Array.from({ length: days }).map((_, i) => (
          <button
            key={i}
            className="md-cal-day"
            data-sel={sel === i + 1}
            data-today={i + 1 === 12 && sel !== 12}
            onClick={() => setSel(i + 1)}
          >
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
  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", position: "relative" }}>
      <div className="md-bar">
        <button className="md-ibtn"><Ic.Menu size={24} /></button>
        <span className="md-bar-title">Inbox</span>
        <button className="md-ibtn"><Ic.Search size={24} /></button>
        <button className="md-ibtn" onClick={() => setOpen(!open)}><Ic.Dots size={24} /></button>
      </div>
      {open && (
        <>
          <div style={{ position: "absolute", inset: 0, zIndex: 20 }} onClick={() => setOpen(false)} />
          <div className="md-menu" style={{ top: 56, right: 8 }}>
            {["Configurações", "Marcar como lido", "Ajuda"].map((t) => (
              <div key={t} className="md-mi" onClick={() => setOpen(false)}>{t}</div>
            ))}
          </div>
        </>
      )}
      <Body />
    </div>
  );
}

/* ============================ 18 segmented ============================ */
function Segmented() {
  const [sel, setSel] = useState(0);
  return (
    <div className="md-seg">
      {["Dia", "Semana", "Mês"].map((t, i) => (
        <button key={t} data-sel={sel === i} onClick={() => setSel(i)}>
          {sel === i && <Ic.Check size={18} />}
          {t}
        </button>
      ))}
    </div>
  );
}

/* ============================ 19 divider ============================ */
function Divider() {
  return (
    <div className="demo-col" style={{ gap: 0, width: "100%" }}>
      <div className="md-li" style={{ minHeight: 48, padding: "8px 16px" }}>
        <span className="md-li-h">Item completo</span>
      </div>
      <hr className="md-div" />
      <div className="md-li" style={{ minHeight: 48, padding: "8px 16px" }}>
        <span className="md-li-h">Item com inset</span>
      </div>
      <hr className="md-div" style={{ marginLeft: 16 }} />
      <div className="md-li" style={{ minHeight: 48, padding: "8px 16px" }}>
        <span className="md-li-h">Terceiro item</span>
      </div>
    </div>
  );
}

/* ============================ 20 icon ============================ */
const mdIcon = (d) => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#1D1B20" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    {d}
  </svg>
);

function Icon() {
  return (
    <div className="demo-col" style={{ gap: 14, alignItems: "center" }}>
      <div className="demo-row" style={{ gap: 22, justifyContent: "center" }}>
        {mdIcon(<><path d="M3.5 11.2 12 4l8.5 7.2" /><path d="M5.5 10v9a1 1 0 0 0 1 1H10v-5.5h4V20h3.5a1 1 0 0 0 1-1v-9" /></>)}
        {mdIcon(<><circle cx="11" cy="11" r="6.6" /><path d="m20 20-4.2-4.2" /></>)}
        {mdIcon(<><circle cx="12" cy="12" r="3" /><path d="M12 3.2v2.4M12 18.4v2.4M20.8 12h-2.4M5.6 12H3.2M18.2 5.8 16.5 7.5M7.5 16.5l-1.7 1.7M18.2 18.2 16.5 16.5M7.5 7.5 5.8 5.8" /></>)}
        {mdIcon(<><path d="M5 6.5h14" /><path d="M9.5 6.5V4.5h5v2" /><path d="M7 6.5 7.9 20h8.2L17 6.5" /></>)}
      </div>
      <div style={{ fontFamily: "Roboto, sans-serif", fontSize: 11, color: "#49454F", textAlign: "center", letterSpacing: ".4px" }}>
        Material Symbols · grade 24 · eixos fill / weight / grade
      </div>
    </div>
  );
}

/* ============================ 21 card ============================ */
function Card() {
  return (
    <div className="md-card">
      <div className="md-card-media" />
      <div className="md-card-body">
        <h4>Relatório trimestral</h4>
        <p>Atualizado há 2 horas por Marina Rocha.</p>
        <div className="demo-row" style={{ marginTop: 14, justifyContent: "flex-end", gap: 4 }}>
          <MdButton variant="text">Abrir</MdButton>
        </div>
      </div>
    </div>
  );
}

/* ============================ 22 badge ============================ */
function Badge() {
  const [sel, setSel] = useState(["b"]);
  const toggle = (k) => setSel((p) => (p.includes(k) ? p.filter((x) => x !== k) : [...p, k]));
  return (
    <div className="demo-col" style={{ gap: 16 }}>
      <div className="demo-row" style={{ gap: 8 }}>
        {[["a", "Design"], ["b", "Código"], ["c", "Docs"]].map(([k, l]) => (
          <button key={k} className="md-chip" data-sel={sel.includes(k)} onClick={() => toggle(k)}>
            {sel.includes(k) && <Ic.Check size={18} />}
            {l}
          </button>
        ))}
      </div>
      <div className="demo-row" style={{ gap: 22 }}>
        <span style={{ position: "relative", display: "inline-flex", color: "#49454F" }}>
          <Ic.Bell size={24} />
          <span className="md-badge" style={{ position: "absolute", top: -4, right: -8 }}>3</span>
        </span>
        <span style={{ position: "relative", display: "inline-flex", color: "#49454F" }}>
          <Ic.Home size={24} />
          <span className="md-badge" style={{ position: "absolute", top: -2, right: -4, width: 6, height: 6, minWidth: 6, padding: 0 }} />
        </span>
      </div>
    </div>
  );
}

/* ============================ 23 toast ============================ */
function Toast() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (!show) return;
    const t = setTimeout(() => setShow(false), 4000);
    return () => clearTimeout(t);
  }, [show]);
  return (
    <div style={{ height: "100%", position: "relative", display: "grid", placeItems: "center", padding: 16 }}>
      <MdButton variant="outlined" onClick={() => setShow(true)}>Arquivar</MdButton>
      {show && (
        <div style={{ position: "absolute", left: 12, right: 12, bottom: 12 }}>
          <div className="md-snack">
            <span>Mensagem arquivada</span>
            <button onClick={() => setShow(false)}>Desfazer</button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================ 27 drawer ============================ */
function Drawer() {
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState(0);
  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", position: "relative", overflow: "hidden" }}>
      <div className="md-bar">
        <button className="md-ibtn" onClick={() => setOpen(true)}><Ic.Menu size={24} /></button>
        <span className="md-bar-title">Arquivos</span>
      </div>
      <Body />
      {open && (
        <>
          <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,.32)", zIndex: 25 }} onClick={() => setOpen(false)} />
          <div className="md-drawer">
            {[["Início", Ic.Home], ["Arquivos", Ic.Folder], ["Config.", Ic.Settings]].map(([l, Icon], i) => (
              <div key={l} className="md-drawer-i" data-sel={sel === i} onClick={() => { setSel(i); setOpen(false); }}>
                <Icon size={22} /> {l}
              </div>
            ))}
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
      <div className={`md-tf ${open ? "on" : ""} ${v || open ? "up" : ""}`}>
        <input
          className="md-tf-input"
          value={v}
          onChange={(e) => { setV(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
        />
        <fieldset className="md-tf-outline">
          <legend className="md-tf-legend"><span>País</span></legend>
        </fieldset>
        <label className="md-tf-label">País</label>
      </div>
      {open && list.length > 0 && (
        <>
          <div style={{ position: "absolute", inset: 0, zIndex: 20 }} onClick={() => setOpen(false)} />
          <div className="md-menu" style={{ top: 78, left: 20, right: 20, maxHeight: 120, overflowY: "auto" }}>
            {list.map((o) => (
              <div key={o} className="md-mi" style={{ height: 40 }} onClick={() => { setV(o); setOpen(false); }}>
                {o}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

/* ============================ 34 navigation ============================ */
function Navigation() {
  const [sel, setSel] = useState(0);
  const items = [["Início", Ic.Home], ["Busca", Ic.Search], ["Perfil", Ic.User]];
  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <Body n={2} />
      <div className="md-navbar">
        {items.map(([l, Icon], i) => (
          <button key={l} data-sel={sel === i} onClick={() => setSel(i)}>
            <i><Icon size={24} /></i>
            <span>{l}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ============================ 41 carousel ============================ */
function Carousel() {
  const colors = ["#6750A4", "#7D5260", "#625B71", "#4F378B", "#8B5000"];
  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "center" }}>
      <div className="md-carousel">
        {colors.map((c, i) => (
          <div key={i} className="md-carousel-item" style={{ background: c }}>
            Item {i + 1}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================ 43 time picker ============================ */
function TimePicker() {
  const [h, setH] = useState(10);
  const [pm, setPm] = useState(false);
  return (
    <div style={{ padding: 16 }}>
      <div className="md-time-fields">
        <div className="md-time-field" data-sel="true">{String(h).padStart(2, "0")}</div>
        <span style={{ fontSize: 28, color: "#1D1B20" }}>:</span>
        <div className="md-time-field">30</div>
        <div style={{ display: "flex", flexDirection: "column", border: "1px solid #79747E", borderRadius: 8, overflow: "hidden", marginLeft: 4 }}>
          {["AM", "PM"].map((t, i) => (
            <button
              key={t}
              onClick={() => setPm(i === 1)}
              style={{
                width: 44, height: 30, border: "none", cursor: "pointer",
                background: pm === (i === 1) ? "#EADDFF" : "transparent",
                color: pm === (i === 1) ? "#21005D" : "#49454F",
                font: "500 12px Roboto, sans-serif",
              }}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
      <div className="md-dial">
        <div className="md-dial-hand" style={{ height: 62, transform: `rotate(${h * 30}deg)` }} />
        {Array.from({ length: 12 }).map((_, i) => {
          const n = i + 1;
          const a = ((n * 30 - 90) * Math.PI) / 180;
          return (
            <button
              key={n}
              data-sel={h === n}
              onClick={() => setH(n)}
              style={{ left: 90 + Math.cos(a) * 68, top: 90 + Math.sin(a) * 68 }}
            >
              {n}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ============================ export ============================ */
export default {
  id: "md",
  cls: "md",
  name: "Material Design 3",
  meta: "Google · M3",
  accent: "#6750A4",
  canvas: "#FEF7FF",
  docs: "https://m3.material.io",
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
    drawer: Drawer,
    combobox: Combobox,
    spinner: Spinner,
    navigation: Navigation,
    carousel: Carousel,
    timePicker: TimePicker,
  },
};
