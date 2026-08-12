/**
 * Shared outline icon set for chrome and demos.
 * The dedicated "Icon" row (#20) draws each system's own icon style by hand —
 * these generic ones are only scaffolding for the other 44 rows.
 */

const s = (p) => ({
  width: p.size || 24,
  height: p.size || 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: p.w || 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
});

export const Menu = (p) => (<svg {...s(p)}><path d="M3 6h18M3 12h18M3 18h18" /></svg>);
export const Search = (p) => (<svg {...s(p)}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.6-3.6" /></svg>);
export const Dots = (p) => (<svg {...s(p)} fill="currentColor" stroke="none"><circle cx="12" cy="5" r="2" /><circle cx="12" cy="12" r="2" /><circle cx="12" cy="19" r="2" /></svg>);
export const ChevronDown = (p) => (<svg {...s(p)}><path d="m6 9 6 6 6-6" /></svg>);
export const ChevronUp = (p) => (<svg {...s(p)}><path d="m6 15 6-6 6 6" /></svg>);
export const ChevronRight = (p) => (<svg {...s(p)}><path d="m9 6 6 6-6 6" /></svg>);
export const ChevronLeft = (p) => (<svg {...s(p)}><path d="m15 6-6 6 6 6" /></svg>);
export const Check = (p) => (<svg {...s(p)}><path d="m4 12 5.5 5.5L20 7" /></svg>);
export const Close = (p) => (<svg {...s(p)}><path d="M5 5l14 14M19 5L5 19" /></svg>);
export const Plus = (p) => (<svg {...s(p)}><path d="M12 5v14M5 12h14" /></svg>);
export const Minus = (p) => (<svg {...s(p)}><path d="M5 12h14" /></svg>);
export const Star = (p) => (<svg {...s(p)} fill={p.fill || "none"}><path d="m12 3.5 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 10l6.1-.9z" /></svg>);
export const Home = (p) => (<svg {...s(p)}><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" /></svg>);
export const Folder = (p) => (<svg {...s(p)}><path d="M3 7a1 1 0 0 1 1-1h5l2 2.5h9a1 1 0 0 1 1 1V19a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" /></svg>);
export const FileIcon = (p) => (<svg {...s(p)}><path d="M14 3H7a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V7z" /><path d="M14 3v4h4" /></svg>);
export const Bell = (p) => (<svg {...s(p)}><path d="M18 9a6 6 0 0 0-12 0c0 6-2 7-2 7h16s-2-1-2-7" /><path d="M13.7 20a2 2 0 0 1-3.4 0" /></svg>);
export const Settings = (p) => (<svg {...s(p)}><circle cx="12" cy="12" r="3.2" /><path d="M19.2 14.4a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.8 1.2v.2a2 2 0 1 1-4 0v-.1a1.6 1.6 0 0 0-2.8-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.6 1.6 0 0 0 3.4 13H3.2a2 2 0 1 1 0-4h.1a1.6 1.6 0 0 0 1.2-2.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.6 1.6 0 0 0 10 2.2V2a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 2.8 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.6 1.6 0 0 0 20.6 9h.2a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z" /></svg>);
export const Help = (p) => (<svg {...s(p)}><circle cx="12" cy="12" r="9" /><path d="M9.3 9a2.8 2.8 0 1 1 3.7 2.7c-.6.2-1 .8-1 1.5v.3" /><circle cx="12" cy="17" r="1" fill="currentColor" stroke="none" /></svg>);
export const Info = (p) => (<svg {...s(p)}><circle cx="12" cy="12" r="9" /><path d="M12 11v5" /><circle cx="12" cy="7.8" r="1" fill="currentColor" stroke="none" /></svg>);
export const Warning = (p) => (<svg {...s(p)}><path d="M12 3.5 22 20H2z" /><path d="M12 10v4.5" /><circle cx="12" cy="17.4" r="1" fill="currentColor" stroke="none" /></svg>);
export const Error = (p) => (<svg {...s(p)}><circle cx="12" cy="12" r="9" /><path d="M12 7.5v5.5" /><circle cx="12" cy="16.4" r="1" fill="currentColor" stroke="none" /></svg>);
export const Success = (p) => (<svg {...s(p)}><circle cx="12" cy="12" r="9" /><path d="m8 12.2 2.8 2.8L16 9.5" /></svg>);
export const Upload = (p) => (<svg {...s(p)}><path d="M12 16V4" /><path d="m7.5 8.5 4.5-4.5 4.5 4.5" /><path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" /></svg>);
export const Trash = (p) => (<svg {...s(p)}><path d="M4 6.5h16M9.5 6.5V4h5v2.5" /><path d="M6.5 6.5 7.5 20h9l1-13.5" /></svg>);
export const Edit = (p) => (<svg {...s(p)}><path d="M4 20h4L20 8l-4-4L4 16z" /></svg>);
export const Calendar = (p) => (<svg {...s(p)}><rect x="3.5" y="5" width="17" height="15.5" rx="1.5" /><path d="M3.5 9.5h17M8 3v4M16 3v4" /></svg>);
export const Clock = (p) => (<svg {...s(p)}><circle cx="12" cy="12" r="9" /><path d="M12 7v5.3l3.2 2" /></svg>);
export const User = (p) => (<svg {...s(p)}><circle cx="12" cy="8.5" r="3.8" /><path d="M4.5 20a7.5 7.5 0 0 1 15 0" /></svg>);
export const Grid = (p) => (<svg {...s(p)}><rect x="4" y="4" width="7" height="7" rx="1" /><rect x="13" y="4" width="7" height="7" rx="1" /><rect x="4" y="13" width="7" height="7" rx="1" /><rect x="13" y="13" width="7" height="7" rx="1" /></svg>);
export const Sort = (p) => (<svg {...s(p)}><path d="m8 9 4-4 4 4M8 15l4 4 4-4" /></svg>);
export const Image = (p) => (<svg {...s(p)}><rect x="3.5" y="5" width="17" height="14" rx="1.5" /><circle cx="9" cy="10" r="1.6" /><path d="m5 17 4.5-4.5L14 17l3-3 2 2" /></svg>);
export const Play = (p) => (<svg {...s(p)} fill="currentColor" stroke="none"><path d="M8 5.5v13l11-6.5z" /></svg>);
export const Filter = (p) => (<svg {...s(p)}><path d="M4 5.5h16l-6.2 7.3V19l-3.6-2v-4.2z" /></svg>);
