# DS Cross-Reference

Comparação lado a lado e **interativa** de 45 componentes em quatro design systems:
Material Design 3, Apple HIG (iOS), Adobe Spectrum e IBM Carbon.

Cada linha é um componente, cada coluna um sistema. As 145 células implementadas contêm
código real — hover, foco por teclado, digitação, menus, modais e drawers funcionam de verdade.
As 35 células restantes explicam por que aquele sistema **não** tem o componente e o que ele
usa no lugar.

---

## Rodar localmente

Requer Node.js 18 ou superior.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # gera dist/
npm run preview  # serve o build de produção
```

---

## Subir para o GitHub pelo navegador

1. Em <https://github.com/new>, crie um repositório (ex.: `ds-cross-reference`).
   Deixe **sem** README, .gitignore ou licença — o projeto já traz os seus.
2. Na tela seguinte clique em **uploading an existing file**.
3. Descompacte o `.zip` e arraste **o conteúdo** da pasta para o navegador — os arquivos
   soltos (`package.json`, `index.html`…) e a pasta `src` inteira. Não arraste a pasta-mãe.
   O GitHub preserva a estrutura de subpastas ao arrastar.
4. Escreva a mensagem de commit e clique em **Commit changes**.

> Não envie `node_modules` nem `dist` — o `.gitignore` já cobre os dois, mas o upload por
> arrastar ignora o `.gitignore`. Se a pasta `node_modules` existir localmente, apague-a antes
> de arrastar.

## Publicar na Vercel pelo navegador

1. Em <https://vercel.com/new>, escolha **Import Git Repository** e selecione o repositório.
2. A Vercel detecta o Vite automaticamente. Os campos devem ficar assim:

   | Campo | Valor |
   |---|---|
   | Framework Preset | Vite |
   | Build Command | `npm run build` |
   | Output Directory | `dist` |
   | Install Command | `npm install` |

   O `vercel.json` incluído já fixa esses valores — não é preciso mexer em nada.
3. Clique em **Deploy**. O build leva cerca de 30 segundos.

Cada push para a branch principal dispara um novo deploy automaticamente.

---

## Estrutura

```
├── index.html                    carrega as fontes do Google Fonts
├── vercel.json                   preset de build
├── src
│   ├── main.jsx                  entry point
│   ├── App.jsx                   grid, filtros, coluna de specs, células de lacuna
│   ├── data/rows.js              registro das 45 linhas: specs e notas de ausência
│   ├── styles/chrome.css         interface da aplicação (light mode)
│   ├── components/Icons.jsx      ícones genéricos usados fora da linha "Icon"
│   └── systems
│       ├── index.js              registro dos 4 sistemas
│       ├── material/             index.jsx + material.css   (29 componentes)
│       ├── apple/                index.jsx + apple.css      (35 componentes)
│       ├── spectrum/             index.jsx + spectrum.css   (42 componentes)
│       └── carbon/               index.jsx + carbon.css     (39 componentes)
```

### Adicionar um componente

1. Acrescente a linha em `src/data/rows.js` com `id`, `n`, `name`, `group`, `layout` e `minH`.
2. Implemente e exporte o componente no `components` de cada `src/systems/*/index.jsx`,
   usando a mesma chave do `id`.
3. Onde o sistema não tiver o componente, registre a explicação em `gap` na própria linha.
   A célula passa a renderizar a nota automaticamente e a barra de cobertura se ajusta.

### Adicionar um design system

Crie `src/systems/<nome>/index.jsx` exportando
`{ id, cls, name, meta, accent, canvas, docs, components }` e registre em
`src/systems/index.js`. A grid se adapta sozinha ao número de colunas.

---

## Cobertura

| Sistema | Implementados | Lacunas |
|---|---|---|
| Adobe Spectrum | 42 / 45 | 3 |
| IBM Carbon | 39 / 45 | 6 |
| Apple HIG | 35 / 45 | 10 |
| Material Design 3 | 29 / 45 | 16 |

A leitura correta desses números não é "Spectrum é melhor". É que Spectrum e Carbon atendem
software empresarial denso na web, enquanto M3 e HIG são sistemas operacionais móveis, onde
tabela de dados, breadcrumb e paginação simplesmente não fazem parte do vocabulário.

---

## Ressalvas

- São **reconstruções** a partir dos tokens públicos de cada sistema, não as bibliotecas oficiais.
  Servem para comparação visual e de comportamento, não como dependência de produção.
- **SF Pro** só resolve nativamente em macOS/iOS; em outros sistemas há fallback.
  **Adobe Clean** é de licença fechada — o substituto é Source Sans 3.
- Os ícones da linha 20 são desenhados no estilo de cada sistema; as outras 44 linhas usam
  um conjunto genérico neutro, para não atribuir a um sistema ícones que não são dele.
- O Spectrum não publica um componente de top bar canônico. A barra da linha 17 é composta
  de Tabs + Action Buttons + Avatar, e a célula sinaliza isso.

## Licença

Código sob MIT. Os nomes Material Design, Human Interface Guidelines, Spectrum e Carbon,
e as marcas associadas, pertencem a Google, Apple, Adobe e IBM respectivamente.
