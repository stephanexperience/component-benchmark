/**
 * The 45 rows of the comparator.
 *
 *  id        key used to look up the implementation in each system module
 *  group     core | near | spec
 *  layout    "pad"   → component sits centred inside padded canvas
 *            "flush" → component runs edge-to-edge (bars, tables, lists)
 *  minH      minimum canvas height in px
 *  specs     one or two short lines per system, shown when "Specs" is on
 *  gap       note explaining what a system does *instead* when it has no
 *            formal component. A key present here = that cell is a known gap.
 */

export const GROUPS = {
  core: { label: "Núcleo universal", note: "Presentes nos quatro sistemas" },
  near: { label: "Quase universais", note: "Três de quatro, ou com divergência conceitual" },
  spec: { label: "Especializados", note: "Dependem do domínio de cada sistema" },
};

export const ROWS = [
  /* ─────────────────────────── CORE ─────────────────────────── */
  {
    id: "button", n: 1, name: "Button", note: "primary / filled · medium",
    group: "core", layout: "pad", minH: 128,
    specs: {
      md: ["h 40 · r 20 (pill) · pad 24", "state layer 8/10% + ripple"],
      ios: ["h 50 · r 12 · pad 20", "pressed = opacity .58"],
      sp: ["h 32 · r 16 (pill) · pad 16", "#0265DC → #0054B6 → #004491"],
      cds: ["h 48 · r 0 · label à esquerda", "#0f62fe → #0353e9 → #002d9c"],
    },
  },
  {
    id: "textInput", n: 2, name: "Text input", note: "linha única + helper text",
    group: "core", layout: "pad", minH: 158,
    specs: {
      md: ["outlined · h 56 · r 4", "label flutua para dentro do notch"],
      ios: ["filled · h 44 · r 10", "placeholder + botão limpar"],
      sp: ["h 32 · r 4 · label acima", "foco = borda 2px accent"],
      cds: ["h 40 · r 0 · label acima", "fill #f4f4f4 + régua inferior"],
    },
  },
  {
    id: "checkbox", n: 3, name: "Checkbox", note: "com estado indeterminado",
    group: "core", layout: "pad", minH: 150,
    specs: {
      md: ["18px · r 2 · state layer 40px", "check animado"],
      ios: ["não é checkbox: círculo ✓", "estilo de lista de edição"],
      sp: ["14px · r 2 · borda 2px", "gray-800 → accent"],
      cds: ["16px · r 1 · borda 1px", "#161616 sólido quando marcado"],
    },
  },
  {
    id: "radio", n: 4, name: "Radio button", note: "grupo de 3 opções",
    group: "core", layout: "pad", minH: 150,
    specs: {
      md: ["20px · dot 10px", "state layer circular 40px"],
      ios: ["checkmark azul à direita", "padrão de lista, não radio"],
      sp: ["14px · borda 2px · dot 6px", "gray-800 → accent"],
      cds: ["20px · borda 1px · dot 8px", "#161616"],
    },
  },
  {
    id: "select", n: 5, name: "Select", note: "dropdown de opção única",
    group: "core", layout: "pad", minH: 168,
    specs: {
      md: ["exposed dropdown menu", "campo outlined + chevron"],
      ios: ["pop-up button · r 8", "chevron duplo up/down"],
      sp: ["Picker · h 32 · r 4", "menu em popover"],
      cds: ["Dropdown · h 40 · r 0", "fill + régua inferior"],
    },
  },
  {
    id: "switch", n: 6, name: "Switch", note: "on / off",
    group: "core", layout: "pad", minH: 130,
    specs: {
      md: ["52×32 · handle 24 cresce p/ 28", "ícone de check quando on"],
      ios: ["51×31 · handle 27 · sombra", "#34C759 quando on"],
      sp: ["26×14 · handle 12", "gray-500 → accent"],
      cds: ["48×24 · r 0 do track", "handle quadrado 18px"],
    },
  },
  {
    id: "slider", n: 7, name: "Slider", note: "valor contínuo 0–100",
    group: "core", layout: "pad", minH: 140,
    specs: {
      md: ["track 16 · handle 4×44", "M3 expressive: barra vertical"],
      ios: ["track 4 · knob 28 circular", "sombra dupla no knob"],
      sp: ["track 4 · handle 16 borda 2", "label + valor acima"],
      cds: ["track 2 · handle 14 · r 0", "campo numérico ao lado"],
    },
  },
  {
    id: "tabs", n: 8, name: "Tabs", note: "3 abas, primeira ativa",
    group: "core", layout: "flush", minH: 150,
    specs: {
      md: ["primary tabs · indicador 3px r 3", "label 14/500 + ícone"],
      ios: ["segmented no topo · r 9", "não usa tabs sublinhadas"],
      sp: ["indicador 2px gray-900", "label ganha peso 600"],
      cds: ["h 48 · borda inferior 2px", "seleção = borda #0f62fe"],
    },
  },
  {
    id: "modal", n: 9, name: "Modal", note: "diálogo com 2 ações",
    group: "core", layout: "flush", minH: 210,
    specs: {
      md: ["r 28 · surface #ECE6F0", "ações text button à direita"],
      ios: ["alert 270w · r 14 · centrado", "botões divididos por hairline"],
      sp: ["r 8 · header 18px", "CTA accent à direita"],
      cds: ["r 0 · header + footer full-bleed", "botões 50/50 sem margem"],
    },
  },
  {
    id: "tooltip", n: 10, name: "Tooltip", note: "hover para revelar",
    group: "core", layout: "pad", minH: 140,
    specs: {
      md: ["plain tooltip · r 4 · #322F35", "label 12/400"],
      ios: ["r 8 · material escuro", "aparece em long-press / pointer"],
      sp: ["r 4 · gray-800 · 12px", "delay 400ms"],
      cds: ["r 0 · #393939 · seta 6px", "14px · pad 16"],
    },
  },
  {
    id: "progress", n: 11, name: "Progress", note: "determinado + indeterminado",
    group: "core", layout: "pad", minH: 150,
    specs: {
      md: ["h 4 · gap 4 · stop dot", "track #E6E0E9"],
      ios: ["h 4 · r 2 · #007AFF", "track rgba(120,120,128,.16)"],
      sp: ["h 6 · r 3 · label + %", "track gray-300"],
      cds: ["h 8 · r 0 · label + helper", "#0f62fe sobre #e0e0e0"],
    },
  },
  {
    id: "menu", n: 12, name: "Menu", note: "clique para abrir",
    group: "core", layout: "flush", minH: 210,
    specs: {
      md: ["itens h 48 · r 4 · #F3EDF7", "elevação 2"],
      ios: ["context menu · r 14 · blur", "separadores hairline"],
      sp: ["itens h 32 · r 4 · sombra", "checkmark à direita"],
      cds: ["itens h 40 · r 0 · #f4f4f4", "hover #e8e8e8"],
    },
  },
  {
    id: "list", n: 13, name: "List", note: "3 itens com leading/trailing",
    group: "core", layout: "flush", minH: 200,
    specs: {
      md: ["two-line list · h 72", "leading avatar + trailing icon"],
      ios: ["inset grouped · r 10", "chevron + separador recuado"],
      sp: ["ListView · h 40 · densidade média", "hover gray-100"],
      cds: ["contained list · h 48 · r 0", "divisores 1px #e0e0e0"],
    },
  },
  {
    id: "search", n: 14, name: "Search input", note: "com botão de limpar",
    group: "core", layout: "pad", minH: 140,
    specs: {
      md: ["search bar · h 56 · r 28", "ícone leading + avatar trailing"],
      ios: ["h 36 · r 10 · fill cinza", "ícone e placeholder centrados"],
      sp: ["h 32 · r 4 · ícone leading", "botão limpar quando há texto"],
      cds: ["h 40 · r 0 · ícone 16", "régua inferior + botão limpar"],
    },
  },
  {
    id: "datePicker", n: 15, name: "Date picker", note: "calendário de mês",
    group: "core", layout: "flush", minH: 300,
    specs: {
      md: ["célula 40px circular", "hoje = borda, selecionado = fill"],
      ios: ["célula circular · #007AFF", "cabeçalho com mês + setas"],
      sp: ["célula 32 · r 4", "selecionado = accent sólido"],
      cds: ["célula 40 · r 0", "flatpickr · hoje sublinhado"],
    },
  },
  {
    id: "textarea", n: 16, name: "Textarea", note: "multi-linha redimensionável",
    group: "core", layout: "pad", minH: 190,
    specs: {
      md: ["outlined · min-h 120 · r 4", "label flutuante"],
      ios: ["r 10 · fill · min-h 100", "sem label, só placeholder"],
      sp: ["r 4 · borda 1px · min-h 90", "label acima + contador"],
      cds: ["r 0 · fill + régua · min-h 100", "label + helper text"],
    },
  },
  {
    id: "topBar", n: 17, name: "Top bar", note: "cabeçalho de app / navegação",
    group: "core", layout: "flush", minH: 190,
    specs: {
      md: ["small top app bar · h 64", "título 22px + 3 ícones 48px"],
      ios: ["navigation bar · h 44", "título centrado + blur translúcido"],
      sp: ["composto de primitivas", "sem spec canônica publicada"],
      cds: ["UI Shell header · h 48 · #161616", "hit areas 48px"],
    },
  },
  {
    id: "segmented", n: 18, name: "Segmented control", note: "3 segmentos",
    group: "core", layout: "pad", minH: 140,
    specs: {
      md: ["segmented buttons · h 40", "borda 1px + check no ativo"],
      ios: ["h 32 · r 9 · knob deslizante", "fill rgba(118,118,128,.12)"],
      sp: ["h 32 · r 16 · knob branco", "track gray-100"],
      cds: ["content switcher · h 40 · r 0", "ativo = #161616 sólido"],
    },
  },
  {
    id: "divider", n: 19, name: "Divider", note: "full, inset e com label",
    group: "core", layout: "pad", minH: 150,
    specs: {
      md: ["1px #CAC4D0 · inset 16", "usado dentro de listas"],
      ios: ["0.33px hairline", "recuado até o texto"],
      sp: ["1px gray-300 · h/v", "variante com label"],
      cds: ["1px #e0e0e0", "token, não componente"],
    },
  },
  {
    id: "icon", n: 20, name: "Icon", note: "biblioteca própria de cada sistema",
    group: "core", layout: "pad", minH: 150,
    specs: {
      md: ["Material Symbols · 24px grid", "eixos variáveis: fill, weight"],
      ios: ["SF Symbols · alinhado à fonte", "9 pesos · escala S/M/L"],
      sp: ["Workflow icons · 18/24px", "traço 2px · cantos retos"],
      cds: ["Carbon icons · grid 32px", "sólidos · sem traço"],
    },
  },

  /* ──────────────────── NEAR-UNIVERSAL ──────────────────── */
  {
    id: "card", n: 21, name: "Card", note: "container de conteúdo",
    group: "near", layout: "pad", minH: 220,
    specs: {
      md: ["elevated card · r 12", "surface + sombra nível 1"],
      sp: ["r 8 · borda gray-300", "preview + corpo + footer"],
      cds: ["Tile · r 0 · #ffffff", "hover = borda azul"],
    },
    gap: {
      ios: "O HIG não define um componente de card. O agrupamento visual acontece via inset grouped lists e seções com background arredondado.",
    },
  },
  {
    id: "badge", n: 22, name: "Badge / Tag", note: "rótulo curto de status",
    group: "near", layout: "pad", minH: 150,
    specs: {
      md: ["Chip · h 32 · r 8 · borda 1px", "badge numérico 16px"],
      ios: ["badge numérico · #FF3B30", "pill r 50 · 13/600"],
      sp: ["Badge r 4 · TagGroup removível", "7 variantes semânticas"],
      cds: ["Tag · h 24 · r 12", "fill claro + texto escuro"],
    },
  },
  {
    id: "toast", n: 23, name: "Toast", note: "notificação transitória",
    group: "near", layout: "flush", minH: 190,
    specs: {
      md: ["Snackbar · r 4 · #322F35", "ação em inverse-primary"],
      sp: ["Toast · r 4 · variantes", "ícone + ação + fechar"],
      cds: ["Notification · r 0 · borda 3px", "título + subtítulo + fechar"],
    },
    gap: {
      ios: "Não existe toast no iOS. Mensagens transitórias usam notificações do sistema, HUDs ou banners nativos fora do controle do app.",
    },
  },
  {
    id: "alert", n: 24, name: "Alert inline", note: "mensagem persistente",
    group: "near", layout: "pad", minH: 175,
    specs: {
      ios: ["Alert é sempre modal · r 14", "não há variante inline"],
      sp: ["In-line alert · r 4 · borda 2px", "4 níveis semânticos"],
      cds: ["Inline notification · borda 3px", "fill claro + ícone"],
    },
    gap: {
      md: "O M3 aposentou o componente Banner do M2 e não trouxe substituto. Mensagens persistentes viram Cards ou Snackbars.",
    },
  },
  {
    id: "popover", n: 25, name: "Popover", note: "conteúdo rico ancorado",
    group: "near", layout: "flush", minH: 220,
    specs: {
      ios: ["r 13 · seta · blur", "usado sobretudo em iPad"],
      sp: ["r 4 · sombra · seta 8px", "base do Picker e Menu"],
      cds: ["r 0 · seta quadrada 12px", "alinhamento em 12 posições"],
    },
    gap: {
      md: "O M3 não tem Popover. O papel é dividido entre Menu, Tooltip rico e Bottom sheet, dependendo do tamanho de tela.",
    },
  },
  {
    id: "accordion", n: 26, name: "Accordion", note: "3 seções colapsáveis",
    group: "near", layout: "flush", minH: 210,
    specs: {
      ios: ["Disclosure · chevron 90°", "usado em listas e sidebars"],
      sp: ["h 32 · chevron leading", "borda inferior gray-300"],
      cds: ["h 40 · chevron leading", "borda superior + inferior"],
    },
    gap: {
      md: "Sem componente de accordion no M3. O comportamento existe dentro de List items expansíveis e do Bottom sheet.",
    },
  },
  {
    id: "drawer", n: 27, name: "Drawer / Sheet", note: "painel sobreposto",
    group: "near", layout: "flush", minH: 230,
    specs: {
      md: ["nav drawer · 360w · r 0 16 16 0", "itens pill h 56"],
      ios: ["sheet · r 10 topo · grabber", "detentos: medium / large"],
      sp: ["Tray (mobile) / Panel", "r 8 topo · handle"],
      cds: ["Side panel · r 0 · da direita", "header + footer de ações"],
    },
  },
  {
    id: "combobox", n: 28, name: "Combobox", note: "input + lista filtrável",
    group: "near", layout: "flush", minH: 230,
    specs: {
      md: ["exposed dropdown editável", "filtra ao digitar"],
      sp: ["ComboBox · botão chevron", "allowsCustomValue opcional"],
      cds: ["ComboBox · r 0 · filtro", "limpar + chevron"],
    },
    gap: {
      ios: "Combo box existe só no macOS. No iOS a combinação de busca + lista filtrada é montada à mão pelo desenvolvedor.",
    },
  },
  {
    id: "stepper", n: 29, name: "Stepper", note: "incremento numérico",
    group: "near", layout: "pad", minH: 140,
    specs: {
      ios: ["h 32 · r 8 · − | +", "divisor central hairline"],
      sp: ["NumberField · setas empilhadas", "borda 1px gray-500"],
      cds: ["Number input · h 40", "botões 40×40 com divisores"],
    },
    gap: {
      md: "O M3 não tem stepper. Quantidades usam Text field numérico ou Slider discreto.",
    },
  },
  {
    id: "table", n: 30, name: "Data table", note: "3 colunas ordenáveis",
    group: "near", layout: "flush", minH: 230,
    specs: {
      sp: ["TableView · linha 40", "header sortable + seleção"],
      cds: ["Data table · linha 48", "toolbar + sort + zebra opcional"],
    },
    gap: {
      md: "Data table existia no M2 e não foi portado para o M3 — o sistema assume que tabelas são território de web, não de mobile.",
      ios: "“Lists and tables” no HIG significa table view (lista). Tabela de dados com colunas é padrão de macOS/iPadOS.",
    },
  },
  {
    id: "breadcrumbs", n: 31, name: "Breadcrumbs", note: "hierarquia de navegação",
    group: "near", layout: "pad", minH: 130,
    specs: {
      sp: ["14px · separador chevron", "colapsa com menu no overflow"],
      cds: ["14px · separador /", "último item sem link"],
    },
    gap: {
      md: "Ausente: navegação hierárquica em mobile resolve-se com o back da Top app bar.",
      ios: "Ausente no iOS. O equivalente é o back label da navigation bar; Path control existe só no macOS.",
    },
  },
  {
    id: "pagination", n: 32, name: "Pagination", note: "navegação entre páginas",
    group: "near", layout: "pad", minH: 150,
    specs: {
      ios: ["Page control · dots 7px", "conceito diferente: posição, não página"],
      sp: ["campo de página + total", "setas prev/next"],
      cds: ["itens por página + intervalo", "select + setas"],
    },
    gap: {
      md: "Sem paginação no M3 — listas mobile usam scroll infinito ou carregamento incremental.",
    },
  },
  {
    id: "spinner", n: 33, name: "Spinner", note: "carregamento indeterminado",
    group: "near", layout: "pad", minH: 140,
    specs: {
      md: ["circular · 48px · gap 4", "arco cresce e encolhe"],
      ios: ["activity indicator · 8 hastes", "opacidade em cascata"],
      sp: ["ProgressCircle · 32px", "traço 3px"],
      cds: ["Loading · 88px · traço 10", "duas voltas sobrepostas"],
    },
  },
  {
    id: "navigation", n: 34, name: "Navigation", note: "navegação principal",
    group: "near", layout: "flush", minH: 210,
    specs: {
      md: ["navigation bar · h 80", "pill ativo 64×32 atrás do ícone"],
      ios: ["tab bar · h 49 · ícone + label", "ativo em tint color"],
      cds: ["side nav · 256w · #f4f4f4", "item ativo com régua 3px"],
    },
    gap: {
      sp: "O Spectrum não publica navegação principal. Cada produto Adobe monta a sua a partir de ActionGroup, Tabs e Menu.",
    },
  },
  {
    id: "avatar", n: 35, name: "Avatar", note: "identidade de usuário",
    group: "near", layout: "pad", minH: 140,
    specs: {
      sp: ["Avatar · 5 tamanhos", "circular · fallback de iniciais"],
    },
    gap: {
      md: "Não é componente: avatares aparecem como leading element de List item ou dentro do Search bar.",
      ios: "Não é componente do HIG. Fotos de contato vêm do sistema (Contacts) ou são image views comuns.",
      cds: "Carbon não formaliza Avatar. A UI Shell usa o ícone user--avatar; produtos IBM implementam o seu.",
    },
  },

  /* ────────────────────── SPECIALISED ────────────────────── */
  {
    id: "fileUpload", n: 36, name: "File upload", note: "drop zone + lista",
    group: "spec", layout: "flush", minH: 210,
    specs: {
      sp: ["DropZone · borda tracejada r 8", "estado isFilled destacado"],
      cds: ["FileUploader · botão + lista", "estados: edit / complete / uploading"],
    },
    gap: {
      md: "Sem componente de upload — no Android o fluxo é delegado ao document picker do sistema.",
      ios: "Delegado ao Files / document picker do sistema; não há drop zone no HIG do iOS.",
    },
  },
  {
    id: "treeView", n: 37, name: "Tree view", note: "hierarquia expansível",
    group: "spec", layout: "flush", minH: 230,
    specs: {
      sp: ["TreeView · indent 16", "chevron + ícone por nó"],
      cds: ["TreeView · h 32 · indent 24", "seleção com régua 3px"],
    },
    gap: {
      md: "Ausente. Hierarquia profunda não é padrão de mobile no M3.",
      ios: "Outline view é componente de macOS. No iOS, hierarquia vira drill-down de navigation stack.",
    },
  },
  {
    id: "skeleton", n: 38, name: "Skeleton", note: "placeholder de carregamento",
    group: "spec", layout: "flush", minH: 190,
    specs: {
      cds: ["SkeletonText / SkeletonPlaceholder", "gradiente animado 3s"],
    },
    gap: {
      md: "Sem skeleton no M3 — o padrão recomendado é o Circular progress indicator.",
      ios: "Não existe no HIG. Apps usam redacted placeholders (SwiftUI) por conta própria.",
      sp: "Spectrum não publica skeleton; usa ProgressCircle para carregamento de área.",
    },
  },
  {
    id: "emptyState", n: 39, name: "Empty state", note: "sem conteúdo a exibir",
    group: "spec", layout: "flush", minH: 220,
    specs: {
      sp: ["IllustratedMessage", "ilustração + heading + descrição"],
    },
    gap: {
      md: "Não é componente no M3; é orientação de conteúdo dentro de telas vazias.",
      ios: "Tratado como padrão de conteúdo, não componente. O HIG orienta tom de voz e ação de saída.",
      cds: "Carbon trata empty state como pattern documentado, sem implementação em código no core.",
    },
  },
  {
    id: "rating", n: 40, name: "Rating", note: "avaliação por estrelas",
    group: "spec", layout: "pad", minH: 140,
    specs: {
      ios: ["rating indicator · SF star.fill", "meia estrela suportada"],
      sp: ["Rating · 5 estrelas 18px", "hover preview + teclado"],
    },
    gap: {
      md: "Ausente do M3 — apps Google implementam com ícones Material Symbols soltos.",
      cds: "Não faz parte do Carbon: produtos IBM raramente têm avaliação por estrelas.",
    },
  },
  {
    id: "carousel", n: 41, name: "Carousel", note: "conteúdo horizontal paginado",
    group: "spec", layout: "flush", minH: 210,
    specs: {
      md: ["multi-browse · itens que encolhem", "r 16 · scroll com snap"],
      ios: ["paged scroll + page control", "snap por página cheia"],
    },
    gap: {
      sp: "Sem carousel no Spectrum — o padrão para coleções é o ListView horizontal ou o CardView.",
      cds: "Carbon não tem carousel; conteúdo tabular e denso não se beneficia de paginação horizontal.",
    },
  },
  {
    id: "colorPicker", n: 42, name: "Color picker", note: "seleção de cor",
    group: "spec", layout: "flush", minH: 230,
    specs: {
      ios: ["color well · abre picker do sistema", "grid de swatches + espectro"],
      sp: ["ColorArea + ColorSlider + Field", "coração da suíte criativa"],
    },
    gap: {
      md: "Sem color picker no M3 — o Material Theme Builder é ferramenta, não componente de produto.",
      cds: "Ausente do Carbon: escolha livre de cor conflita com a governança de tokens do sistema.",
    },
  },
  {
    id: "timePicker", n: 43, name: "Time picker", note: "seleção de horário",
    group: "spec", layout: "flush", minH: 240,
    specs: {
      md: ["dial 256px · AM/PM segmentado", "campos de hora e minuto"],
      ios: ["wheel picker · 3 colunas", "snap magnético"],
      sp: ["TimeField · segmentos editáveis", "setas de incremento"],
      cds: ["campo + select AM/PM", "h 40 · r 0"],
    },
  },
  {
    id: "meter", n: 44, name: "Meter", note: "grandeza dentro de faixa",
    group: "spec", layout: "pad", minH: 175,
    specs: {
      ios: ["Gauge · arco 270° com escala", "variantes linear e circular"],
      sp: ["Meter + StatusLight", "positivo / notice / negativo"],
    },
    gap: {
      md: "Sem meter: o Progress indicator cobre progresso, não medição de estado.",
      cds: "Carbon usa Tag ou ProgressBar para o papel; não há componente de medição.",
    },
  },
  {
    id: "link", n: 45, name: "Link", note: "navegação inline no texto",
    group: "spec", layout: "pad", minH: 150,
    specs: {
      ios: ["tint color · sem sublinhado", "17px · toque de 44px"],
      sp: ["primary / secondary · sublinhado", "quiet sem sublinhado"],
      cds: ["#0f62fe · sublinhado no hover", "tamanhos sm / md / lg"],
    },
    gap: {
      md: "Link não é componente do M3 — é papel tipográfico, herdado do estilo de body text.",
    },
  },
];

export const rowById = Object.fromEntries(ROWS.map((r) => [r.id, r]));
