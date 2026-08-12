import { useState, useRef, useEffect } from "react";
import "./apple.css";
import * as Ic from "../../components/Icons.jsx";

const ChevL = () => (
  <svg width="12" height="20" viewBox="0 0 12 20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10 2 2.5 10 10 18" />
  </svg>
);
const ChevR = (p) => (
  <svg width={p.size || 12} height={(p.size || 12) * 1.6} viewBox="0 0 12 20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m2.5 2 7.5 8-7.5 8" />
  </svg>
);
const UpDown = () => (
  <svg width="12" height="18" viewBox="0 0 12 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m2.5 7 3.5-4 3.5 4M2.5 11l3.5 4 3.5-4" />
  </svg>
);

function Body({ tone = "rgba(60,60,67,.14)", n = 3 }) {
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
    <div className="demo-col" style={{ gap: 10 }}>
      <button className="ios-btn" onClick={() => setN(n + 1)}>Continue</button>
      <div className="demo-row" style={{ gap: 8 }}>
        <button className="ios-btn ios-btn--tinted" style={{ height: 44, flex: 1 }}>Tinted</button>
        <button className="ios-btn ios-btn--gray" style={{ height: 44, flex: 1 }}>Gray</button>
      </div>
      <div style={{ textAlign: "center", fontFamily: "IBM Plex Mono, monospace", fontSize: 10, color: n ? "#007AFF" : "#6E6E78", letterSpacing: ".08em" }}>
        {n ? `×${n}` : "—"}
      </div>
    </div>
  );
}

/* ============================ 02 text input ============================ */
function TextInput() {
  const [v, setV] = useState("");
  const ref = useRef(null);
  return (
    <div style={{ width: "100%" }}>
      <div className="ios-tf">
        <input ref={ref} value={v} placeholder="Email" onChange={(e) => setV(e.target.value)} />
        {v && (
          <button className="ios-clear" onClick={() => { setV(""); ref.current?.focus(); }}>
            <Ic.Close size={10} w={2.4} />
          </button>
        )}
      </div>
      <div className="ios-help"><span>Nunca compartilhamos seu endereço.</span></div>
    </div>
  );
}

function Textarea() {
  const [v, setV] = useState("");
  return (
    <div style={{ width: "100%" }}>
      <div className="ios-tf">
        <textarea value={v} placeholder="Escreva uma nota…" onChange={(e) => setV(e.target.value)} />
      </div>
      <div className="ios-help">
        <span>Suporta redimensionamento</span>
        <span>{v.length}/240</span>
      </div>
    </div>
  );
}

/* ============================ 03 checkbox ============================ */
function Checkbox() {
  const [sel, setSel] = useState(["a"]);
  const toggle = (k) => setSel((p) => (p.includes(k) ? p.filter((x) => x !== k) : [...p, k]));
  return (
    <div className="ios-group">
      {[["a", "Notificações"], ["b", "Newsletter"], ["c", "Novidades"]].map(([k, l]) => (
        <div key={k} className="ios-row" onClick={() => toggle(k)}>
          <span className="ios-row-txt">{l}</span>
          <span className="ios-check" data-on={sel.includes(k)}>
            <Ic.Check size={20} w={2.6} />
          </span>
        </div>
      ))}
    </div>
  );
}

/* ============================ 04 radio ============================ */
function Radio() {
  const [v, setV] = useState("b");
  return (
    <div className="ios-group">
      {[["a", "Padrão"], ["b", "Compacto"], ["c", "Confortável"]].map(([k, l]) => (
        <div key={k} className="ios-row" onClick={() => setV(k)}>
          <span className="ios-row-txt">{l}</span>
          <span className="ios-check" data-on={v === k}>
            <Ic.Check size={20} w={2.6} />
          </span>
        </div>
      ))}
    </div>
  );
}

/* ============================ 05 select (pop-up button) ============================ */
function Select() {
  const [open, setOpen] = useState(false);
  const [v, setV] = useState("Média");
  const opts = ["Baixa", "Média", "Alta", "Urgente"];
  return (
    <div style={{ width: "100%", position: "relative" }}>
      <div className="ios-group">
        <div className="ios-row" onClick={() => setOpen(!open)}>
          <span className="ios-row-txt">Prioridade</span>
          <span style={{ color: "var(--ios-label-2)" }}>{v}</span>
          <span style={{ color: "var(--ios-label-3)", display: "flex" }}><UpDown /></span>
        </div>
      </div>
      {open && (
        <>
          <div style={{ position: "fixed", inset: 0, zIndex: 20 }} onClick={() => setOpen(false)} />
          <div className="ios-menu" style={{ top: 48, left: 0, right: 0 }}>
            {opts.map((o) => (
              <div key={o} className="ios-mi" onClick={() => { setV(o); setOpen(false); }}>
                <span>{o}</span>
                {o === v && <span style={{ color: "var(--ios-blue)", display: "flex" }}><Ic.Check size={18} w={2.6} /></span>}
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
    <div className="ios-group">
      {[[a, setA, "Wi-Fi"], [b, setB, "Modo avião"]].map(([v, set, l], i) => (
        <div key={i} className="ios-row">
          <span className="ios-row-txt">{l}</span>
          <button className="ios-sw" data-on={v} onClick={() => set(!v)}><i /></button>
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
      <div className="ios-slider">
        <div className="ios-fill" style={{ width: `calc(${v}% - ${(v / 100) * 28}px + 14px)` }} />
        <input type="range" min="0" max="100" value={v} onChange={(e) => setV(+e.target.value)} />
      </div>
      <div style={{ textAlign: "center", fontSize: 13, color: "var(--ios-label-2)", marginTop: 6 }}>{v}%</div>
    </div>
  );
}

/* ============================ 08 tabs ============================ */
function Tabs() {
  const [sel, setSel] = useState(0);
  const items = ["Recentes", "Favoritos", "Arquivo"];
  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <div style={{ padding: "10px 12px", background: "rgba(249,249,249,.9)", boxShadow: "inset 0 -0.33px 0 var(--ios-sep)" }}>
        <div className="ios-seg">
          <div className="ios-seg-knob" style={{ left: `calc(${(sel * 100) / 3}% + 2px)`, width: `calc(${100 / 3}% - 4px)` }} />
          {items.map((t, i) => (
            <button key={t} onClick={() => setSel(i)} style={{ fontWeight: sel === i ? 600 : 500 }}>{t}</button>
          ))}
        </div>
      </div>
      <Body />
    </div>
  );
}

/* ============================ 09 modal (alert) ============================ */
function Modal() {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ height: "100%", position: "relative", display: "grid", placeItems: "center", padding: 16 }}>
      <button className="ios-btn ios-btn--tinted" style={{ height: 44 }} onClick={() => setOpen(true)}>Abrir alerta</button>
      {open && (
        <div className="ios-scrim" onClick={() => setOpen(false)}>
          <div className="ios-alert" onClick={(e) => e.stopPropagation()}>
            <div className="ios-alert-body">
              <h3>Descartar rascunho?</h3>
              <p>Esta ação não pode ser desfeita.</p>
            </div>
            <div className="ios-alert-actions">
              <button onClick={() => setOpen(false)}>Cancelar</button>
              <button onClick={() => setOpen(false)}>Descartar</button>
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
    <div className="demo-row" style={{ justifyContent: "center", gap: 18 }}>
      {[["Arquivar", Ic.Folder], ["Apagar", Ic.Trash], ["Editar", Ic.Edit]].map(([label, Icon]) => (
        <div key={label} className="ios-tip-wrap">
          <button className="ios-btn ios-btn--plain" style={{ width: 44, display: "grid", placeItems: "center", padding: 0 }}>
            <Icon size={22} w={1.7} />
          </button>
          <span className="ios-tip">{label}</span>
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
      <div className="ios-prog"><i style={{ width: `${v}%` }} /></div>
      <Spinner />
    </div>
  );
}

function Spinner() {
  return (
    <div style={{ display: "grid", placeItems: "center", width: "100%" }}>
      <div className="ios-spinner">
        {Array.from({ length: 8 }).map((_, i) => (
          <span key={i} style={{ transform: `rotate(${i * 45}deg)`, animationDelay: `${(i * 0.9) / 8 - 0.9}s` }} />
        ))}
      </div>
    </div>
  );
}

/* ============================ 12 menu (context menu) ============================ */
function Menu() {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ height: "100%", position: "relative", padding: 20 }}>
      <button className="ios-btn ios-btn--tinted" style={{ height: 44 }} onClick={() => setOpen(!open)}>Ações</button>
      {open && (
        <>
          <div style={{ position: "absolute", inset: 0, zIndex: 20 }} onClick={() => setOpen(false)} />
          <div className="ios-menu" style={{ top: 70, left: 20 }}>
            <div className="ios-mi" onClick={() => setOpen(false)}><span>Renomear</span><Ic.Edit size={19} w={1.7} /></div>
            <div className="ios-mi" onClick={() => setOpen(false)}><span>Duplicar</span><Ic.Folder size={19} w={1.7} /></div>
            <div className="ios-mi" data-destructive="true" onClick={() => setOpen(false)}><span>Apagar</span><Ic.Trash size={19} w={1.7} /></div>
          </div>
        </>
      )}
    </div>
  );
}

/* ============================ 13 list ============================ */
function List() {
  const data = [
    ["MR", "Marina Rocha", "Reenviei o arquivo revisado"],
    ["TL", "Tiago Lima", "Podemos adiar para sexta?"],
    ["AC", "Ana Costa", "Aprovado do meu lado"],
  ];
  return (
    <div style={{ padding: 12, width: "100%" }}>
      <div className="ios-header">Mensagens</div>
      <div className="ios-group">
        {data.map(([ini, name, sub]) => (
          <div key={name} className="ios-row ios-row--inset">
            <div className="ios-avatar">{ini}</div>
            <div className="ios-row-txt">
              <div>{name}</div>
              <div className="ios-row-sub">{sub}</div>
            </div>
            <span className="ios-chev"><ChevR /></span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================ 14 search ============================ */
function Search() {
  const [v, setV] = useState("");
  return (
    <div className="ios-search">
      <Ic.Search size={17} w={2.4} />
      <input value={v} onChange={(e) => setV(e.target.value)} placeholder="Buscar" />
      {v && (
        <button className="ios-clear" style={{ position: "static", transform: "none" }} onClick={() => setV("")}>
          <Ic.Close size={10} w={2.4} />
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
    <div className="ios-cal">
      <div className="ios-cal-head">
        <span>Agosto 2026</span>
        <span style={{ display: "flex", gap: 18, color: "var(--ios-blue)" }}>
          <button style={{ background: "none", border: "none", cursor: "pointer", color: "inherit", padding: 0 }}><ChevL /></button>
          <button style={{ background: "none", border: "none", cursor: "pointer", color: "inherit", padding: 0 }}><ChevR size={12} /></button>
        </span>
      </div>
      <div className="ios-cal-grid">
        {["S", "T", "Q", "Q", "S", "S", "D"].map((d, i) => <div key={i} className="ios-cal-dow">{d}</div>)}
        {Array.from({ length: pad }).map((_, i) => <button key={`p${i}`} className="ios-cal-day" disabled />)}
        {Array.from({ length: days }).map((_, i) => (
          <button key={i} className="ios-cal-day" data-sel={sel === i + 1} data-today={i + 1 === 12 && sel !== 12} onClick={() => setSel(i + 1)}>
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ============================ 17 top bar ============================ */
function TopBar() {
  const [edit, setEdit] = useState(false);
  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <div className="ios-bar">
        <button className="ios-back"><ChevL /><span>Mailboxes</span></button>
        <span className="ios-navtitle">Inbox</span>
        <button className="ios-action" data-done={edit} onClick={() => setEdit(!edit)}>{edit ? "Done" : "Edit"}</button>
      </div>
      <Body tone={edit ? "rgba(0,122,255,.22)" : "rgba(60,60,67,.14)"} />
    </div>
  );
}

/* ============================ 18 segmented ============================ */
function Segmented() {
  const [sel, setSel] = useState(0);
  const items = ["Dia", "Semana", "Mês"];
  return (
    <div className="ios-seg">
      <div className="ios-seg-knob" style={{ left: `calc(${(sel * 100) / 3}% + 2px)`, width: `calc(${100 / 3}% - 4px)` }} />
      {items.map((t, i) => (
        <button key={t} onClick={() => setSel(i)} style={{ fontWeight: sel === i ? 600 : 500 }}>{t}</button>
      ))}
    </div>
  );
}

/* ============================ 19 divider ============================ */
function Divider() {
  return (
    <div className="ios-group">
      {["Item completo", "Item com inset", "Terceiro item"].map((t) => (
        <div key={t} className="ios-row"><span className="ios-row-txt">{t}</span></div>
      ))}
    </div>
  );
}

/* ============================ 20 icon ============================ */
const sfIcon = (d) => (
  <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="#000" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    {d}
  </svg>
);

function Icon() {
  return (
    <div className="demo-col" style={{ gap: 14, alignItems: "center" }}>
      <div className="demo-row" style={{ gap: 22, justifyContent: "center" }}>
        {sfIcon(<><path d="M3 12.4 13 4.2l10 8.2" /><path d="M5.6 11v9.4a1.2 1.2 0 0 0 1.2 1.2h12.4a1.2 1.2 0 0 0 1.2-1.2V11" /></>)}
        {sfIcon(<><circle cx="11.6" cy="11.6" r="7.1" /><path d="m21.5 21.5-4.6-4.6" /></>)}
        {sfIcon(<><circle cx="13" cy="13" r="3.1" /><path d="M13 3.5v3M13 19.5v3M22.5 13h-3M6.5 13h-3M19.7 6.3l-2.1 2.1M8.4 17.6l-2.1 2.1M19.7 19.7l-2.1-2.1M8.4 8.4 6.3 6.3" /></>)}
        {sfIcon(<><path d="M4.5 7h17" /><path d="M10.2 7V4.8h5.6V7" /><path d="M6.6 7 7.7 21.5h10.6L19.4 7" /><path d="M11 11v6.5M15 11v6.5" /></>)}
      </div>
      <div style={{ fontSize: 12, color: "var(--ios-label-2)", textAlign: "center", letterSpacing: "-.08px" }}>
        SF Symbols · alinhado à linha de base · 9 pesos
      </div>
    </div>
  );
}

/* ============================ 22 badge ============================ */
function Badge() {
  return (
    <div className="demo-col" style={{ gap: 20, alignItems: "center" }}>
      <div className="demo-row" style={{ gap: 26, justifyContent: "center" }}>
        <span style={{ position: "relative", display: "inline-flex" }}>
          <Ic.Bell size={26} w={1.6} />
          <span className="ios-badge" style={{ position: "absolute", top: -6, right: -10 }}>3</span>
        </span>
        <span style={{ position: "relative", display: "inline-flex" }}>
          <Ic.Folder size={26} w={1.6} />
          <span className="ios-badge" style={{ position: "absolute", top: -6, right: -14 }}>128</span>
        </span>
      </div>
      <div className="demo-row" style={{ gap: 8, justifyContent: "center" }}>
        <span className="ios-pill" style={{ background: "rgba(52,199,89,.16)", color: "#248A3D" }}>Ativo</span>
        <span className="ios-pill" style={{ background: "rgba(255,149,0,.16)", color: "#C93400" }}>Pendente</span>
      </div>
    </div>
  );
}

/* ============================ 24 alert ============================ */
function Alert() {
  const [open, setOpen] = useState(true);
  return (
    <div style={{ height: "100%", position: "relative", display: "grid", placeItems: "center" }}>
      {open ? (
        <div className="ios-alert" style={{ animation: "none", boxShadow: "0 8px 30px rgba(0,0,0,.12)" }}>
          <div className="ios-alert-body">
            <h3>Sem conexão</h3>
            <p>Verifique sua rede e tente novamente.</p>
          </div>
          <div className="ios-alert-actions">
            <button onClick={() => setOpen(false)}>OK</button>
          </div>
        </div>
      ) : (
        <button className="ios-btn ios-btn--tinted" style={{ height: 44, width: "auto", padding: "0 20px" }} onClick={() => setOpen(true)}>
          Mostrar de novo
        </button>
      )}
    </div>
  );
}

/* ============================ 25 popover ============================ */
function Popover() {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ height: "100%", position: "relative", display: "grid", placeItems: "center", padding: 16 }}>
      {open && (
        <div className="ios-popover" style={{ bottom: "calc(50% + 34px)", left: "50%", transform: "translateX(-50%)" }}>
          <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 4 }}>Sincronização</div>
          <div style={{ fontSize: 13, color: "var(--ios-label-2)", lineHeight: 1.4 }}>
            Última sincronização há 4 minutos. Os arquivos locais estão atualizados.
          </div>
        </div>
      )}
      <button className="ios-btn ios-btn--tinted" style={{ height: 44, width: "auto", padding: "0 20px" }} onClick={() => setOpen(!open)}>
        {open ? "Fechar" : "Detalhes"}
      </button>
    </div>
  );
}

/* ============================ 26 accordion ============================ */
function Accordion() {
  const [open, setOpen] = useState([0]);
  const toggle = (i) => setOpen((p) => (p.includes(i) ? p.filter((x) => x !== i) : [...p, i]));
  const items = [
    ["Geral", "Idioma, região e formato de data."],
    ["Privacidade", "Controle de rastreamento e permissões."],
    ["Armazenamento", "34,2 GB de 128 GB utilizados."],
  ];
  return (
    <div style={{ padding: 12, width: "100%" }}>
      <div className="ios-group">
        {items.map(([t, d], i) => (
          <div key={t}>
            <div className="ios-row" onClick={() => toggle(i)}>
              <span
                style={{
                  color: "var(--ios-label-2)", display: "flex",
                  transform: open.includes(i) ? "rotate(90deg)" : "none", transition: "transform .2s",
                }}
              >
                <ChevR size={11} />
              </span>
              <span className="ios-row-txt">{t}</span>
            </div>
            {open.includes(i) && (
              <div style={{ padding: "0 12px 12px 36px", fontSize: 15, color: "var(--ios-label-2)", letterSpacing: "-.24px" }}>{d}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================ 27 drawer (sheet) ============================ */
function Drawer() {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ height: "100%", position: "relative", overflow: "hidden", display: "flex", flexDirection: "column" }}>
      <div className="ios-bar"><span className="ios-navtitle">Biblioteca</span></div>
      <Body n={3} />
      <div style={{ padding: 12 }}>
        <button className="ios-btn" style={{ height: 44 }} onClick={() => setOpen(true)}>Abrir sheet</button>
      </div>
      {open && (
        <>
          <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,.28)", zIndex: 30 }} onClick={() => setOpen(false)} />
          <div className="ios-sheet">
            <div className="ios-grabber" />
            <div style={{ padding: "14px 16px 6px", font: "600 20px inherit", letterSpacing: "-.45px" }}>Compartilhar</div>
            <div style={{ padding: "0 12px" }}>
              <div className="ios-group">
                {["Copiar link", "Enviar por mensagem", "Salvar em Arquivos"].map((t) => (
                  <div key={t} className="ios-row" onClick={() => setOpen(false)}>
                    <span className="ios-row-txt">{t}</span>
                    <span className="ios-chev"><ChevR /></span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

/* ============================ 29 stepper ============================ */
function Stepper() {
  const [n, setN] = useState(2);
  return (
    <div className="ios-group">
      <div className="ios-row">
        <span className="ios-row-txt">Quantidade</span>
        <span style={{ color: "var(--ios-label-2)", minWidth: 20, textAlign: "right" }}>{n}</span>
        <div className="ios-stepper">
          <button onClick={() => setN(Math.max(0, n - 1))}><Ic.Minus size={18} w={2.4} /></button>
          <span />
          <button onClick={() => setN(n + 1)}><Ic.Plus size={18} w={2.4} /></button>
        </div>
      </div>
    </div>
  );
}

/* ============================ 32 pagination (page control) ============================ */
function Pagination() {
  const [p, setP] = useState(1);
  return (
    <div className="demo-col" style={{ gap: 16, alignItems: "center" }}>
      <div style={{ width: "100%", height: 70, borderRadius: 10, background: "var(--ios-fill)", display: "grid", placeItems: "center", font: "600 17px inherit", letterSpacing: "-.43px" }}>
        Página {p + 1}
      </div>
      <div className="ios-dots">
        {[0, 1, 2, 3, 4].map((i) => <button key={i} data-sel={p === i} onClick={() => setP(i)} />)}
      </div>
    </div>
  );
}

/* ============================ 34 navigation (tab bar) ============================ */
function Navigation() {
  const [sel, setSel] = useState(0);
  const items = [["Hoje", Ic.Home], ["Buscar", Ic.Search], ["Perfil", Ic.User]];
  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <Body n={2} />
      <div className="ios-tabbar">
        {items.map(([l, Icon], i) => (
          <button key={l} data-sel={sel === i} onClick={() => setSel(i)}>
            <Icon size={25} w={1.7} />
            <span>{l}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ============================ 40 rating ============================ */
function Rating() {
  const [v, setV] = useState(3);
  const [hover, setHover] = useState(0);
  return (
    <div className="demo-col" style={{ gap: 10, alignItems: "center" }}>
      <div className="demo-row" style={{ gap: 6, justifyContent: "center" }} onMouseLeave={() => setHover(0)}>
        {[1, 2, 3, 4, 5].map((i) => (
          <button
            key={i}
            onClick={() => setV(i)}
            onMouseEnter={() => setHover(i)}
            style={{ background: "none", border: "none", cursor: "pointer", padding: 0, color: (hover || v) >= i ? "#FF9500" : "rgba(60,60,67,.3)" }}
          >
            <Ic.Star size={26} w={1.6} fill={(hover || v) >= i ? "currentColor" : "none"} />
          </button>
        ))}
      </div>
      <div style={{ fontSize: 13, color: "var(--ios-label-2)" }}>{v} de 5</div>
    </div>
  );
}

/* ============================ 41 carousel ============================ */
function Carousel() {
  const [p, setP] = useState(0);
  const ref = useRef(null);
  const colors = ["#007AFF", "#5856D6", "#FF2D55", "#FF9500"];
  const onScroll = () => {
    const el = ref.current;
    if (el) setP(Math.round(el.scrollLeft / el.clientWidth));
  };
  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", gap: 12, padding: "12px 0" }}>
      <div
        ref={ref}
        onScroll={onScroll}
        style={{ display: "flex", overflowX: "auto", scrollSnapType: "x mandatory", scrollbarWidth: "none" }}
      >
        {colors.map((c, i) => (
          <div key={i} style={{ minWidth: "100%", scrollSnapAlign: "center", padding: "0 12px", boxSizing: "border-box" }}>
            <div style={{ height: 96, borderRadius: 12, background: c, display: "grid", placeItems: "center", color: "#fff", font: "600 17px inherit", letterSpacing: "-.43px" }}>
              Slide {i + 1}
            </div>
          </div>
        ))}
      </div>
      <div className="ios-dots">
        {colors.map((_, i) => <button key={i} data-sel={p === i} onClick={() => ref.current?.scrollTo({ left: i * ref.current.clientWidth, behavior: "smooth" })} />)}
      </div>
    </div>
  );
}

/* ============================ 42 color picker (color well) ============================ */
function ColorPicker() {
  const [c, setC] = useState("#007AFF");
  const [open, setOpen] = useState(false);
  const swatches = ["#FF3B30", "#FF9500", "#FFCC00", "#34C759", "#007AFF", "#5856D6", "#AF52DE", "#000000"];
  return (
    <div style={{ padding: 16, height: "100%", display: "flex", flexDirection: "column", gap: 14 }}>
      <div className="ios-group">
        <div className="ios-row" onClick={() => setOpen(!open)}>
          <span className="ios-row-txt">Cor de destaque</span>
          <button className="ios-well" style={{ background: c }} />
        </div>
      </div>
      {open && (
        <div style={{ background: "#fff", borderRadius: 12, padding: 14, boxShadow: "0 6px 24px rgba(0,0,0,.1)" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, justifyItems: "center" }}>
            {swatches.map((s) => (
              <button key={s} className="ios-swatch" data-sel={c === s} style={{ background: s }} onClick={() => setC(s)} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================ 43 time picker (wheel) ============================ */
function TimePicker() {
  const hours = Array.from({ length: 12 }, (_, i) => i + 1);
  const mins = ["00", "15", "30", "45"];
  return (
    <div style={{ padding: 12 }}>
      <div className="ios-wheel">
        <div className="ios-wheel-bar" />
        <div className="ios-wheel-col">{hours.map((h) => <div key={h}>{h}</div>)}</div>
        <div className="ios-wheel-col">{mins.map((m) => <div key={m}>{m}</div>)}</div>
        <div className="ios-wheel-col">{["AM", "PM"].map((m) => <div key={m}>{m}</div>)}</div>
      </div>
      <div style={{ textAlign: "center", fontSize: 13, color: "var(--ios-label-2)", marginTop: 6 }}>Role cada coluna</div>
    </div>
  );
}

/* ============================ 44 meter (gauge) ============================ */
function Meter() {
  const [v, setV] = useState(68);
  const R = 42;
  const C = 2 * Math.PI * R;
  const arc = 0.75;
  return (
    <div className="demo-col" style={{ alignItems: "center", gap: 10 }}>
      <div className="ios-gauge">
        <svg width="120" height="100" viewBox="0 0 110 110" style={{ transform: "rotate(135deg)" }}>
          <circle cx="55" cy="55" r={R} fill="none" stroke="rgba(120,120,128,.16)" strokeWidth="8" strokeLinecap="round"
            strokeDasharray={`${C * arc} ${C}`} />
          <circle cx="55" cy="55" r={R} fill="none" stroke={v > 80 ? "#FF3B30" : "#34C759"} strokeWidth="8" strokeLinecap="round"
            strokeDasharray={`${C * arc * (v / 100)} ${C}`} style={{ transition: "stroke-dasharray .3s" }} />
        </svg>
        <span className="ios-gauge-val">{v}</span>
      </div>
      <input type="range" min="0" max="100" value={v} onChange={(e) => setV(+e.target.value)} style={{ width: 130 }} />
    </div>
  );
}

/* ============================ 45 link ============================ */
function Link() {
  return (
    <div style={{ fontSize: 17, lineHeight: 1.45, letterSpacing: "-.43px" }}>
      Ao continuar você concorda com os{" "}
      <span className="ios-link">Termos de Serviço</span> e a{" "}
      <span className="ios-link">Política de Privacidade</span> da Apple.
    </div>
  );
}

/* ============================ export ============================ */
export default {
  id: "ios",
  cls: "ios",
  name: "Apple HIG",
  meta: "iOS 17",
  accent: "#007AFF",
  canvas: "#F2F2F7",
  docs: "https://developer.apple.com/design/human-interface-guidelines",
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
    badge: Badge,
    alert: Alert,
    popover: Popover,
    accordion: Accordion,
    drawer: Drawer,
    stepper: Stepper,
    pagination: Pagination,
    spinner: Spinner,
    navigation: Navigation,
    rating: Rating,
    carousel: Carousel,
    colorPicker: ColorPicker,
    timePicker: TimePicker,
    meter: Meter,
    link: Link,
  },
};
