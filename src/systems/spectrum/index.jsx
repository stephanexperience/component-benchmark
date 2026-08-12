import { useState, useRef, useEffect } from "react";
import "./spectrum.css";
import * as Ic from "../../components/Icons.jsx";

function Body({ tone = "#E1E1E1", n = 3 }) {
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
    {label && <label className="sp-label">{label}</label>}
    <div className="sp-field">{children}</div>
    {help && <div className="sp-help">{help}</div>}
  </div>
);

/* ============================ 01 button ============================ */
function Button() {
  const [n, setN] = useState(0);
  return (
    <div className="demo-col" style={{ gap: 12 }}>
      <div className="demo-row">
        <button className="sp-btn" onClick={() => setN(n + 1)}>Accent button</button>
        <span style={{ fontFamily: "IBM Plex Mono, monospace", fontSize: 10, color: n ? "#0265DC" : "#6E6E78" }}>
          {n ? `×${n}` : "—"}
        </span>
      </div>
      <div className="demo-row" style={{ gap: 8 }}>
        <button className="sp-btn sp-btn--outline">Secondary</button>
        <button className="sp-btn sp-btn--negative">Negative</button>
      </div>
    </div>
  );
}

/* ============================ 02 text input ============================ */
function TextInput() {
  const [v, setV] = useState("");
  return (
    <Field label="Email" help={<span>Informe um endereço válido</span>}>
      <input value={v} placeholder="nome@empresa.com" onChange={(e) => setV(e.target.value)} />
    </Field>
  );
}

function Textarea() {
  const [v, setV] = useState("");
  return (
    <Field
      label="Descrição"
      help={<><span>Markdown suportado</span><span>{v.length}/240</span></>}
    >
      <textarea value={v} placeholder="Escreva aqui…" onChange={(e) => setV(e.target.value)} />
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
      <label className="sp-cb-row" onClick={() => { const t = !(a && b); setA(t); setB(t); }}>
        <span className="sp-box" data-on={a && b} data-mixed={mixed}>
          {a && b ? <Ic.Check size={10} w={3.4} /> : mixed ? <Ic.Minus size={10} w={3.4} /> : null}
        </span>
        Selecionar todos
      </label>
      {[["Notificações", a, setA], ["Newsletter", b, setB]].map(([l, val, set]) => (
        <label key={l} className="sp-cb-row" style={{ paddingLeft: 22 }} onClick={() => set(!val)}>
          <span className="sp-box" data-on={val}>{val ? <Ic.Check size={10} w={3.4} /> : null}</span>
          {l}
        </label>
      ))}
    </div>
  );
}

/* ============================ 04 radio ============================ */
function Radio() {
  const [v, setV] = useState("b");
  return (
    <div className="demo-col" style={{ gap: 0 }}>
      <label className="sp-label" style={{ marginBottom: 2 }}>Densidade</label>
      {[["a", "Padrão"], ["b", "Compacto"], ["c", "Confortável"]].map(([k, l]) => (
        <label key={k} className="sp-cb-row" onClick={() => setV(k)}>
          <span className="sp-dot" data-on={v === k} />
          {l}
        </label>
      ))}
    </div>
  );
}

/* ============================ 05 select (Picker) ============================ */
function Select() {
  const [open, setOpen] = useState(false);
  const [v, setV] = useState("Média");
  const opts = ["Baixa", "Média", "Alta", "Urgente"];
  return (
    <div style={{ width: "100%", position: "relative" }}>
      <label className="sp-label">Prioridade</label>
      <button
        className="sp-ab"
        style={{ width: "100%", justifyContent: "space-between", height: 32, borderColor: open ? "#0265DC" : undefined }}
        onClick={() => setOpen(!open)}
      >
        {v}
        <Ic.ChevronDown size={14} w={2.2} />
      </button>
      {open && (
        <>
          <div style={{ position: "fixed", inset: 0, zIndex: 20 }} onClick={() => setOpen(false)} />
          <div className="sp-pop" style={{ top: 56, left: 0, right: 0, padding: "4px 0" }}>
            {opts.map((o) => (
              <div key={o} className="sp-mi" onClick={() => { setV(o); setOpen(false); }}>
                <span>{o}</span>
                {o === v && <Ic.Check size={14} w={2.4} />}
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
  const [a, setA] = useState(true);
  const [b, setB] = useState(false);
  return (
    <div className="demo-col" style={{ gap: 4 }}>
      {[[a, setA, "Sincronizar automaticamente"], [b, setB, "Modo offline"]].map(([v, set, l], i) => (
        <label key={i} className="sp-cb-row" onClick={() => set(!v)}>
          <button className="sp-sw" data-on={v}><i /></button>
          {l}
        </label>
      ))}
    </div>
  );
}

/* ============================ 07 slider ============================ */
function Slider() {
  const [v, setV] = useState(40);
  return (
    <div style={{ width: "100%" }}>
      <div className="sp-prog-head">
        <span>Opacidade</span>
        <span>{v}%</span>
      </div>
      <div className="sp-slider">
        <div className="sp-fill" style={{ width: `calc(${v}% - ${(v / 100) * 16}px + 8px)` }} />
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
  const items = ["Arquivos", "Compartilhados", "Lixeira"];
  useEffect(() => {
    const el = refs.current[sel];
    if (el) setInd({ left: el.offsetLeft, width: el.offsetWidth });
  }, [sel]);
  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <div className="sp-tabs">
        {items.map((t, i) => (
          <button key={t} ref={(el) => (refs.current[i] = el)} className="sp-tab" data-sel={sel === i} onClick={() => setSel(i)}>
            {t}
          </button>
        ))}
        <span className="sp-tab-ind" style={{ left: ind.left, width: ind.width }} />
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
      <button className="sp-btn sp-btn--outline" onClick={() => setOpen(true)}>Abrir diálogo</button>
      {open && (
        <div className="sp-scrim" onClick={() => setOpen(false)}>
          <div className="sp-dialog" onClick={(e) => e.stopPropagation()}>
            <h3>Descartar alterações?</h3>
            <p>As edições feitas desde o último salvamento serão perdidas.</p>
            <div className="sp-dialog-actions">
              <button className="sp-btn sp-btn--outline" onClick={() => setOpen(false)}>Cancelar</button>
              <button className="sp-btn" onClick={() => setOpen(false)}>Descartar</button>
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
    <div className="demo-row" style={{ justifyContent: "center", gap: 6 }}>
      {[["Mover", Ic.Folder], ["Excluir", Ic.Trash], ["Editar", Ic.Edit]].map(([label, Icon]) => (
        <div key={label} className="sp-tip-wrap">
          <button className="sp-ab" style={{ width: 32, padding: 0 }}><Icon size={18} w={2} /></button>
          <span className="sp-tip">{label}</span>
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
    <div className="demo-col" style={{ gap: 20, alignItems: "center" }}>
      <div style={{ width: "100%" }}>
        <div className="sp-prog-head"><span>Exportando</span><span>{v}%</span></div>
        <div className="sp-prog-track"><i style={{ width: `${v}%` }} /></div>
      </div>
      <Spinner />
    </div>
  );
}

function Spinner() {
  return (
    <div style={{ display: "grid", placeItems: "center", width: "100%" }}>
      <svg className="sp-circle" viewBox="0 0 32 32">
        <circle cx="16" cy="16" r="14" />
      </svg>
    </div>
  );
}

/* ============================ 12 menu ============================ */
function Menu() {
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState("Renomear");
  return (
    <div style={{ height: "100%", position: "relative", padding: 20 }}>
      <button className="sp-ab" onClick={() => setOpen(!open)}>
        Ações <Ic.ChevronDown size={14} w={2.2} />
      </button>
      {open && (
        <>
          <div style={{ position: "absolute", inset: 0, zIndex: 20 }} onClick={() => setOpen(false)} />
          <div className="sp-pop" style={{ top: 56, left: 20, minWidth: 160, padding: "4px 0" }}>
            {["Renomear", "Duplicar", "Mover para…", "Excluir"].map((t) => (
              <div key={t} className="sp-mi" onClick={() => { setSel(t); setOpen(false); }}>
                <span>{t}</span>
                {sel === t && <Ic.Check size={14} w={2.4} />}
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
  const [sel, setSel] = useState(1);
  const data = [
    ["Campanha Q3.psd", "2,4 MB"],
    ["Logo final.ai", "820 KB"],
    ["Mockup home.xd", "5,1 MB"],
    ["Guia de marca.pdf", "1,2 MB"],
  ];
  return (
    <div className="sp-list">
      {data.map(([n, s], i) => (
        <div key={n} className="sp-li" data-sel={sel === i} onClick={() => setSel(i)}>
          <Ic.FileIcon size={16} w={1.8} />
          <span className="sp-li-txt">{n}</span>
          <span className="sp-li-meta">{s}</span>
        </div>
      ))}
    </div>
  );
}

/* ============================ 14 search ============================ */
function Search() {
  const [v, setV] = useState("");
  return (
    <div style={{ width: "100%" }}>
      <label className="sp-label">Buscar</label>
      <div className="sp-field" style={{ position: "relative" }}>
        <input value={v} placeholder="Buscar arquivos" onChange={(e) => setV(e.target.value)} style={{ paddingLeft: 32, paddingRight: 30 }} />
        <span style={{ position: "absolute", left: 10, top: 8, color: "var(--sp-gray-600)" }}>
          <Ic.Search size={16} w={2} />
        </span>
        {v && (
          <button
            onClick={() => setV("")}
            style={{ position: "absolute", right: 6, top: 6, width: 20, height: 20, border: "none", background: "transparent", cursor: "pointer", color: "var(--sp-gray-700)", display: "grid", placeItems: "center", borderRadius: 4 }}
          >
            <Ic.Close size={12} w={2.2} />
          </button>
        )}
      </div>
    </div>
  );
}

/* ============================ 15 date picker ============================ */
function DatePicker() {
  const [sel, setSel] = useState(12);
  const pad = (new Date(2026, 7, 1).getDay() + 6) % 7;
  const days = new Date(2026, 8, 0).getDate();
  return (
    <div className="sp-cal">
      <div className="sp-cal-head">
        <button className="sp-ibtn"><Ic.ChevronLeft size={16} w={2.2} /></button>
        <span>Agosto 2026</span>
        <button className="sp-ibtn"><Ic.ChevronRight size={16} w={2.2} /></button>
      </div>
      <div className="sp-cal-grid">
        {["S", "T", "Q", "Q", "S", "S", "D"].map((d, i) => <div key={i} className="sp-cal-dow">{d}</div>)}
        {Array.from({ length: pad }).map((_, i) => <button key={`p${i}`} className="sp-cal-day" disabled />)}
        {Array.from({ length: days }).map((_, i) => (
          <button key={i} className="sp-cal-day" data-sel={sel === i + 1} onClick={() => setSel(i + 1)}>{i + 1}</button>
        ))}
      </div>
    </div>
  );
}

/* ============================ 17 top bar ============================ */
function TopBar() {
  const [sel, setSel] = useState(0);
  const refs = useRef([]);
  const [ind, setInd] = useState({ left: 0, width: 0 });
  const tabs = ["Arquivos", "Compartilhados", "Lixeira"];
  useEffect(() => {
    const el = refs.current[sel];
    if (el) setInd({ left: el.offsetLeft, width: el.offsetWidth });
  }, [sel]);
  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <div className="sp-bar">
        <span className="sp-brand">Assets</span>
        <div style={{ display: "flex", gap: 20, position: "relative", height: "100%", alignItems: "center" }}>
          {tabs.map((t, i) => (
            <button key={t} ref={(el) => (refs.current[i] = el)} className="sp-tab" data-sel={sel === i} onClick={() => setSel(i)}>
              {t}
            </button>
          ))}
          <span className="sp-tab-ind" style={{ left: ind.left, width: ind.width, bottom: 0 }} />
        </div>
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 4 }}>
          <button className="sp-ibtn"><Ic.Help size={18} w={1.8} /></button>
          <button className="sp-ibtn"><Ic.Settings size={18} w={1.8} /></button>
          <div className="sp-avatar">AD</div>
        </div>
      </div>
      <Body />
    </div>
  );
}

/* ============================ 18 segmented ============================ */
function Segmented() {
  const [sel, setSel] = useState(0);
  const items = ["Dia", "Semana", "Mês"];
  return (
    <div className="sp-seg">
      <div className="sp-seg-knob" style={{ left: `calc(${(sel * 100) / 3}% + 2px)`, width: `calc(${100 / 3}% - 4px)` }} />
      {items.map((t, i) => (
        <button key={t} data-sel={sel === i} onClick={() => setSel(i)}>{t}</button>
      ))}
    </div>
  );
}

/* ============================ 19 divider ============================ */
function Divider() {
  return (
    <div className="demo-col" style={{ gap: 12, width: "100%", fontSize: 14 }}>
      <span style={{ fontWeight: 700 }}>Seção large</span>
      <hr className="sp-div sp-div--l" />
      <span>Conteúdo</span>
      <hr className="sp-div" />
      <span style={{ color: "var(--sp-gray-700)" }}>Divider medium / small</span>
    </div>
  );
}

/* ============================ 20 icon ============================ */
const spIcon = (d) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="2" strokeLinecap="butt" strokeLinejoin="miter">
    {d}
  </svg>
);

function Icon() {
  return (
    <div className="demo-col" style={{ gap: 14, alignItems: "center" }}>
      <div className="demo-row" style={{ gap: 22, justifyContent: "center" }}>
        {spIcon(<><path d="M3 11.5 12 4l9 7.5" /><path d="M5.5 10.5V20h13v-9.5" /></>)}
        {spIcon(<><circle cx="10.8" cy="10.8" r="6.4" /><path d="m20 20-4.6-4.6" /></>)}
        {spIcon(<><circle cx="12" cy="12" r="2.8" /><path d="M12 3.4v2.8M12 17.8v2.8M20.6 12h-2.8M6.2 12H3.4M18.1 5.9l-2 2M7.9 16.1l-2 2M18.1 18.1l-2-2M7.9 7.9l-2-2" /></>)}
        {spIcon(<><path d="M4.5 6.5h15" /><path d="M9.5 6.5V4h5v2.5" /><path d="M6.8 6.5 7.7 20h8.6l.9-13.5" /></>)}
      </div>
      <div style={{ fontSize: 12, color: "var(--sp-gray-700)", textAlign: "center" }}>
        Workflow icons · traço 2px · terminações retas
      </div>
    </div>
  );
}

/* ============================ 21 card ============================ */
function Card() {
  return (
    <div className="sp-card">
      <div className="sp-card-media" />
      <div className="sp-card-body">
        <h4>Campanha Q3</h4>
        <p>Editado há 2 horas · 14 assets</p>
        <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
          <button className="sp-btn sp-btn--outline" style={{ height: 28, fontSize: 13 }}>Abrir</button>
          <button className="sp-btn sp-btn--quiet" style={{ height: 28, fontSize: 13 }}>Compartilhar</button>
        </div>
      </div>
    </div>
  );
}

/* ============================ 22 badge ============================ */
function Badge() {
  const [tags, setTags] = useState(["Design", "Código", "Docs"]);
  return (
    <div className="demo-col" style={{ gap: 14 }}>
      <div className="demo-row" style={{ gap: 6 }}>
        <span className="sp-badge" style={{ background: "var(--sp-green)" }}>Aprovado</span>
        <span className="sp-badge" style={{ background: "var(--sp-orange)" }}>Revisão</span>
        <span className="sp-badge" style={{ background: "var(--sp-red)" }}>Bloqueado</span>
      </div>
      <div className="demo-row" style={{ gap: 6 }}>
        {tags.map((t) => (
          <span key={t} className="sp-tag">
            {t}
            <button onClick={() => setTags(tags.filter((x) => x !== t))}><Ic.Close size={11} w={2.2} /></button>
          </span>
        ))}
        {tags.length === 0 && (
          <button className="sp-btn sp-btn--quiet" style={{ height: 24, fontSize: 13 }} onClick={() => setTags(["Design", "Código", "Docs"])}>
            Restaurar
          </button>
        )}
      </div>
      <div className="sp-statuslight"><i style={{ background: "var(--sp-green)" }} /> Ativo</div>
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
      <button className="sp-btn sp-btn--outline" onClick={() => setShow(true)}>Publicar</button>
      {show && (
        <div style={{ position: "absolute", left: 12, right: 12, bottom: 12 }}>
          <div className="sp-toast" style={{ background: "var(--sp-green)" }}>
            <Ic.Success size={18} w={2} />
            <span style={{ flex: 1 }}>Publicado com sucesso</span>
            <button onClick={() => setShow(false)}>Ver</button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================ 24 alert ============================ */
function Alert() {
  return (
    <div className="sp-alert" style={{ borderColor: "var(--sp-orange)" }}>
      <span style={{ color: "var(--sp-orange)", flexShrink: 0 }}><Ic.Warning size={18} w={2} /></span>
      <div>
        <h5>Espaço quase cheio</h5>
        <p>Restam 1,2 GB de 20 GB. Libere espaço para continuar sincronizando.</p>
      </div>
    </div>
  );
}

/* ============================ 25 popover ============================ */
function Popover() {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ height: "100%", position: "relative", padding: 20 }}>
      <button className="sp-ab" onClick={() => setOpen(!open)}>
        <Ic.Info size={16} w={2} /> Detalhes
      </button>
      {open && (
        <>
          <div style={{ position: "absolute", inset: 0, zIndex: 20 }} onClick={() => setOpen(false)} />
          <div className="sp-pop" style={{ top: 58, left: 20, width: 210, padding: 14 }}>
            <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 6 }}>Campanha Q3.psd</div>
            <div style={{ fontSize: 13, color: "var(--sp-gray-700)", lineHeight: 1.5 }}>
              2,4 MB · 1920 × 1080 px<br />Modificado em 12 ago 2026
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
    ["Exportação", "PNG, JPG, SVG e PDF com presets salvos."],
    ["Metadados", "IPTC, EXIF e campos personalizados."],
    ["Permissões", "Controle por grupo e por link público."],
  ];
  return (
    <div style={{ width: "100%" }}>
      {items.map(([t, d], i) => (
        <div key={t} className="sp-acc-item">
          <div className="sp-acc-head" onClick={() => toggle(i)}>
            <span style={{ display: "flex", transform: open.includes(i) ? "rotate(90deg)" : "none", transition: "transform .13s", color: "var(--sp-gray-700)" }}>
              <Ic.ChevronRight size={14} w={2.2} />
            </span>
            {t}
          </div>
          {open.includes(i) && <div className="sp-acc-body">{d}</div>}
        </div>
      ))}
    </div>
  );
}

/* ============================ 27 drawer (tray) ============================ */
function Drawer() {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ height: "100%", position: "relative", overflow: "hidden", display: "flex", flexDirection: "column" }}>
      <div className="sp-bar" style={{ height: 44 }}>
        <span className="sp-brand">Assets</span>
      </div>
      <Body n={3} />
      <div style={{ padding: 12 }}>
        <button className="sp-btn" style={{ width: "100%", justifyContent: "center" }} onClick={() => setOpen(true)}>
          Abrir tray
        </button>
      </div>
      {open && (
        <>
          <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,.4)", zIndex: 30 }} onClick={() => setOpen(false)} />
          <div className="sp-tray">
            <div style={{ padding: "14px 16px", borderBottom: "1px solid var(--sp-gray-300)", fontWeight: 700, fontSize: 15 }}>
              Compartilhar
            </div>
            {["Copiar link", "Convidar por email", "Publicar na web"].map((t) => (
              <div key={t} className="sp-mi" style={{ height: 40 }} onClick={() => setOpen(false)}>
                <span>{t}</span>
                <Ic.ChevronRight size={14} w={2.2} />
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
      <label className="sp-label">País</label>
      <div className="sp-field" style={{ position: "relative" }}>
        <input
          value={v}
          placeholder="Digite para filtrar"
          onChange={(e) => { setV(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          style={{ paddingRight: 30 }}
        />
        <button
          onClick={() => setOpen(!open)}
          style={{ position: "absolute", right: 4, top: 4, width: 24, height: 24, border: "none", background: "transparent", cursor: "pointer", color: "var(--sp-gray-800)", display: "grid", placeItems: "center", borderRadius: 4 }}
        >
          <Ic.ChevronDown size={14} w={2.2} />
        </button>
      </div>
      {open && list.length > 0 && (
        <>
          <div style={{ position: "absolute", inset: 0, zIndex: 20 }} onClick={() => setOpen(false)} />
          <div className="sp-pop" style={{ top: 78, left: 20, right: 20, padding: "4px 0", maxHeight: 116, overflowY: "auto" }}>
            {list.map((o) => (
              <div key={o} className="sp-mi" onClick={() => { setV(o); setOpen(false); }}>{o}</div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

/* ============================ 29 stepper (NumberField) ============================ */
function Stepper() {
  const [n, setN] = useState(2);
  return (
    <div>
      <label className="sp-label">Quantidade</label>
      <div className="sp-num">
        <input value={n} onChange={(e) => setN(Number(e.target.value) || 0)} />
        <div className="sp-num-btns">
          <button onClick={() => setN(n + 1)}><Ic.ChevronUp size={11} w={2.6} /></button>
          <button onClick={() => setN(Math.max(0, n - 1))}><Ic.ChevronDown size={11} w={2.6} /></button>
        </div>
      </div>
    </div>
  );
}

/* ============================ 30 table ============================ */
function Table() {
  const [sort, setSort] = useState({ k: 0, dir: 1 });
  const [sel, setSel] = useState(null);
  const rows = [
    ["Campanha Q3.psd", "Marina", "2,4 MB"],
    ["Logo final.ai", "Tiago", "820 KB"],
    ["Mockup home.xd", "Ana", "5,1 MB"],
  ];
  const sorted = [...rows].sort((a, b) => a[sort.k].localeCompare(b[sort.k]) * sort.dir);
  const th = (label, k) => (
    <th onClick={() => setSort({ k, dir: sort.k === k ? -sort.dir : 1 })}>
      <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
        {label}
        {sort.k === k && <Ic.ChevronDown size={12} w={2.4} style={{ transform: sort.dir < 0 ? "rotate(180deg)" : "none" }} />}
      </span>
    </th>
  );
  return (
    <table className="sp-table">
      <thead>
        <tr>{th("Nome", 0)}{th("Autor", 1)}{th("Tamanho", 2)}</tr>
      </thead>
      <tbody>
        {sorted.map((r, i) => (
          <tr key={r[0]} data-sel={sel === i} onClick={() => setSel(i)}>
            <td>{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/* ============================ 31 breadcrumbs ============================ */
function Breadcrumbs() {
  return (
    <div className="sp-crumbs">
      <a>Projetos</a>
      <i><Ic.ChevronRight size={13} w={2.2} /></i>
      <a>2026</a>
      <i><Ic.ChevronRight size={13} w={2.2} /></i>
      <a>Campanha Q3</a>
      <i><Ic.ChevronRight size={13} w={2.2} /></i>
      <span data-current="true">Assets</span>
    </div>
  );
}

/* ============================ 32 pagination ============================ */
function Pagination() {
  const [p, setP] = useState(3);
  return (
    <div className="sp-pag">
      <button className="sp-ab" style={{ width: 32, padding: 0 }} onClick={() => setP(Math.max(1, p - 1))}>
        <Ic.ChevronLeft size={14} w={2.2} />
      </button>
      <input value={p} onChange={(e) => setP(Number(e.target.value) || 1)} />
      <span>de 24</span>
      <button className="sp-ab" style={{ width: 32, padding: 0 }} onClick={() => setP(Math.min(24, p + 1))}>
        <Ic.ChevronRight size={14} w={2.2} />
      </button>
    </div>
  );
}

/* ============================ 35 avatar ============================ */
function Avatar() {
  const sizes = [20, 26, 32, 40];
  return (
    <div className="demo-col" style={{ gap: 16, alignItems: "center" }}>
      <div className="demo-row" style={{ gap: 10, justifyContent: "center", alignItems: "center" }}>
        {sizes.map((s) => (
          <div key={s} className="sp-avatar" style={{ width: s, height: s, fontSize: s * 0.42 }}>AD</div>
        ))}
      </div>
      <div className="demo-row" style={{ gap: 0, justifyContent: "center" }}>
        {["MR", "TL", "AC", "+4"].map((t, i) => (
          <div
            key={t}
            className="sp-avatar"
            style={{
              width: 30, height: 30, fontSize: 12, marginLeft: i ? -8 : 0,
              border: "2px solid #fff", background: i === 3 ? "var(--sp-gray-500)" : ["#0265DC", "#7326D3", "#007A4D"][i],
            }}
          >
            {t}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================ 36 file upload ============================ */
function FileUpload() {
  const [over, setOver] = useState(false);
  const [files, setFiles] = useState([]);
  return (
    <div style={{ padding: 16, width: "100%" }}>
      <div
        className="sp-drop"
        data-over={over}
        onDragOver={(e) => { e.preventDefault(); setOver(true); }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); setFiles([...files, `arquivo-${files.length + 1}.png`]); }}
      >
        <div style={{ color: "var(--sp-gray-600)", display: "flex", justifyContent: "center", marginBottom: 6 }}>
          <Ic.Upload size={26} w={1.8} />
        </div>
        <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 2 }}>Arraste arquivos aqui</div>
        <button className="sp-btn sp-btn--quiet" style={{ height: 26, fontSize: 13 }} onClick={() => setFiles([...files, `arquivo-${files.length + 1}.png`])}>
          Selecionar do computador
        </button>
      </div>
      {files.map((f) => (
        <div key={f} className="sp-li" style={{ borderBottom: "none", height: 32 }}>
          <Ic.FileIcon size={15} w={1.8} />
          <span className="sp-li-txt">{f}</span>
          <button className="sp-ibtn" style={{ width: 22, height: 22 }} onClick={() => setFiles(files.filter((x) => x !== f))}>
            <Ic.Close size={12} w={2.2} />
          </button>
        </div>
      ))}
    </div>
  );
}

/* ============================ 37 tree view ============================ */
const TREE = [
  { id: 1, label: "Projetos", depth: 0, kids: [
    { id: 2, label: "Campanha Q3", depth: 1, kids: [
      { id: 3, label: "Assets", depth: 2 },
      { id: 4, label: "Exports", depth: 2 },
    ] },
    { id: 5, label: "Arquivo 2025", depth: 1 },
  ] },
];

function TreeRows({ nodes, open, setOpen, sel, setSel }) {
  return nodes.map((n) => (
    <div key={n.id}>
      <div
        className="sp-tree-row"
        data-sel={sel === n.id}
        style={{ paddingLeft: 12 + n.depth * 16 }}
        onClick={() => { setSel(n.id); if (n.kids) setOpen((p) => (p.includes(n.id) ? p.filter((x) => x !== n.id) : [...p, n.id])); }}
      >
        <span className="sp-tree-chev" style={{ transform: open.includes(n.id) ? "rotate(90deg)" : "none", opacity: n.kids ? 1 : 0 }}>
          <Ic.ChevronRight size={12} w={2.4} />
        </span>
        <Ic.Folder size={15} w={1.8} />
        {n.label}
      </div>
      {n.kids && open.includes(n.id) && (
        <TreeRows nodes={n.kids} open={open} setOpen={setOpen} sel={sel} setSel={setSel} />
      )}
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

/* ============================ 39 empty state ============================ */
function EmptyState() {
  return (
    <div className="sp-illus">
      <svg width="72" height="58" viewBox="0 0 72 58" fill="none" stroke="var(--sp-gray-500)" strokeWidth="2">
        <path d="M4 14a2 2 0 0 1 2-2h18l6 7h36a2 2 0 0 1 2 2v33a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
        <path d="M24 34h24M36 26v16" strokeLinecap="round" />
      </svg>
      <h4>Nenhum asset aqui</h4>
      <p>Arraste arquivos para esta pasta ou crie um novo projeto para começar.</p>
      <button className="sp-btn" style={{ marginTop: 10 }}>Criar projeto</button>
    </div>
  );
}

/* ============================ 40 rating ============================ */
function Rating() {
  const [v, setV] = useState(3);
  const [hover, setHover] = useState(0);
  return (
    <div className="demo-col" style={{ gap: 8, alignItems: "center" }}>
      <label className="sp-label" style={{ margin: 0 }}>Avaliação</label>
      <div className="demo-row" style={{ gap: 2, justifyContent: "center" }} onMouseLeave={() => setHover(0)}>
        {[1, 2, 3, 4, 5].map((i) => (
          <button
            key={i}
            onClick={() => setV(i)}
            onMouseEnter={() => setHover(i)}
            style={{ background: "none", border: "none", cursor: "pointer", padding: 2, color: (hover || v) >= i ? "var(--sp-gray-900)" : "var(--sp-gray-400)" }}
          >
            <Ic.Star size={20} w={2} fill={(hover || v) >= i ? "currentColor" : "none"} />
          </button>
        ))}
      </div>
    </div>
  );
}

/* ============================ 42 color picker ============================ */
function ColorPicker() {
  const [hue, setHue] = useState(210);
  const [pos, setPos] = useState({ x: 72, y: 30 });
  const areaRef = useRef(null);
  const pick = (e) => {
    const r = areaRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - r.left) / r.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - r.top) / r.height) * 100));
    setPos({ x, y });
  };
  return (
    <div style={{ padding: 16, width: "100%", display: "flex", flexDirection: "column", gap: 12 }}>
      <div
        ref={areaRef}
        className="sp-colorarea"
        onClick={pick}
        style={{ background: `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, hsl(${hue} 100% 50%))` }}
      >
        <div className="sp-colorhandle" style={{ left: `${pos.x}%`, top: `${pos.y}%` }} />
      </div>
      <input className="sp-hue" type="range" min="0" max="360" value={hue} onChange={(e) => setHue(+e.target.value)} />
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <div style={{ width: 26, height: 26, borderRadius: 4, border: "1px solid var(--sp-gray-300)", background: `hsl(${hue} ${pos.x}% ${100 - pos.y / 1.6}%)` }} />
        <div className="sp-field" style={{ flex: 1 }}>
          <input readOnly value={`hsl(${Math.round(hue)}, ${Math.round(pos.x)}%, ${Math.round(100 - pos.y / 1.6)}%)`} />
        </div>
      </div>
    </div>
  );
}

/* ============================ 43 time picker ============================ */
function TimePicker() {
  const [h, setH] = useState(10);
  const [m, setM] = useState(30);
  const [pm, setPm] = useState(false);
  const seg = (val, set, max, min = 0) => (
    <div className="sp-num" style={{ borderRadius: 4 }}>
      <input value={String(val).padStart(2, "0")} onChange={(e) => set(Math.min(max, Math.max(min, Number(e.target.value) || min)))} style={{ width: 44, textAlign: "center" }} />
      <div className="sp-num-btns">
        <button onClick={() => set(val >= max ? min : val + 1)}><Ic.ChevronUp size={11} w={2.6} /></button>
        <button onClick={() => set(val <= min ? max : val - 1)}><Ic.ChevronDown size={11} w={2.6} /></button>
      </div>
    </div>
  );
  return (
    <div style={{ padding: 16 }}>
      <label className="sp-label">Horário</label>
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        {seg(h, setH, 12, 1)}
        <span style={{ fontSize: 16 }}>:</span>
        {seg(m, setM, 59)}
        <div className="sp-seg" style={{ width: 96, marginLeft: 4 }}>
          <div className="sp-seg-knob" style={{ left: pm ? "50%" : 2, width: "calc(50% - 2px)" }} />
          {["AM", "PM"].map((t, i) => (
            <button key={t} data-sel={pm === (i === 1)} onClick={() => setPm(i === 1)}>{t}</button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================ 44 meter ============================ */
function Meter() {
  const [v, setV] = useState(68);
  const color = v > 85 ? "var(--sp-red)" : v > 65 ? "var(--sp-orange)" : "var(--sp-green)";
  return (
    <div className="demo-col" style={{ gap: 14 }}>
      <div style={{ width: "100%" }}>
        <div className="sp-prog-head"><span>Armazenamento</span><span>{v}%</span></div>
        <div className="sp-prog-track"><i style={{ width: `${v}%`, background: color }} /></div>
      </div>
      <input type="range" min="0" max="100" value={v} onChange={(e) => setV(+e.target.value)} style={{ width: "100%" }} />
      <div className="sp-statuslight">
        <i style={{ background: color }} />
        {v > 85 ? "Crítico" : v > 65 ? "Atenção" : "Saudável"}
      </div>
    </div>
  );
}

/* ============================ 45 link ============================ */
function Link() {
  return (
    <div style={{ fontSize: 14, lineHeight: 1.6 }}>
      Consulte a <span className="sp-link">documentação do Spectrum</span> ou fale com o{" "}
      <span className="sp-link sp-link--secondary">time de suporte</span> se precisar de ajuda.
    </div>
  );
}

/* ============================ export ============================ */
export default {
  id: "sp",
  cls: "sp",
  name: "Adobe Spectrum",
  meta: "Spectrum · light",
  accent: "#0265DC",
  canvas: "#FFFFFF",
  docs: "https://spectrum.adobe.com",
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
    avatar: Avatar,
    fileUpload: FileUpload,
    treeView: TreeView,
    emptyState: EmptyState,
    rating: Rating,
    colorPicker: ColorPicker,
    timePicker: TimePicker,
    meter: Meter,
    link: Link,
  },
};
