# inventariano.com.br

Site institucional do **Motta Alves Sociedade de Advogados** — especializado em
**sucessões/inventário** e **regularização de imóveis** (usucapião, Reurb, adjudicação,
retificação de área). Inclui calculadoras jurídicas e um blog com dúvidas e artigos.

Aplicação **Next.js** (App Router) hospedada na **Hostinger**.

## Stack

- **Next.js** (App Router) + **React** + **TypeScript**
- **Tailwind CSS v4** (`@theme inline` em `app/globals.css`)
- Fontes: **Playfair Display** (serifada) + **Lato** (sem serifa)
- Captação de leads: **Resend** (`app/api/leads`), com fallback para WhatsApp

## Rodar localmente

```bash
npm install
npm run dev        # http://localhost:3000
```

Build de produção (usa webpack, **não** turbopack):

```bash
npm run build      # next build --webpack
```

## Estrutura

```
app/
  page.tsx                 # Home (hero, serviços, calculadoras, equipe)
  layout.tsx               # Fontes + metadata (SEO)
  globals.css              # Tailwind v4 + tema (cores, fontes)
  components/LeadForm.jsx  # Formulário de lead (POST /api/leads, fallback WhatsApp)
  api/leads/route.js       # Handler de leads via Resend (501 se faltar RESEND_API_KEY)
  calculadora-de-heranca/  # 10 páginas-ferramenta. Cada pasta tem:
  calculadora-de-itcmd/    #   page.jsx    → calculadora ("use client")
  calculadora-de-meacao/   #   layout.tsx  → SEO da rota (title, description,
  calculadora-de-partilha/ #                 canonical próprio, OpenGraph)
  custos-de-inventario/
  prazo-inventario/
  divisao-imovel-heranca/
  calculadora-lance-leilao/
  calculadora-usucapiao/
  vender-imovel-herdado/
  observatorio/             # Observatório de dados (ver abaixo)
    page.tsx                #   rota /observatorio (SEO + JSON-LD) → <Observatorio/>
    Observatorio.jsx        #   client component: painéis + gráficos SVG
    observatorio.module.css #   estilo isolado (CSS Module)
    data.ts                 #   séries oficiais tipadas (IBGE, CONFAZ, CNB/CF)
    charts.js               #   engine de gráficos SVG (linha, barras, donut, cartograma helpers)
    csv.js + CsvButton.jsx  #   download dos dados em CSV (client, sem dependência)
    BrazilMap.jsx           #   cartograma interativo por estado (grid geofacet)
    obitos-no-brasil/       #   páginas temáticas (cada uma: page.tsx SEO+JSON-LD
    arrecadacao-itcmd/      #   + Componente.jsx client). Ver abaixo.
    doacoes-de-imoveis/
    divorcios-no-brasil/
    inventario-no-brasil/
public/
  blog.html                # Página "Dúvidas & Blog" (ver abaixo)
  inventario.html          # Páginas estáticas servidas em /inventario.html
  regularizacao.html       #   e /regularizacao.html (fora do roteamento Next)
  logo.png, *.jpg, *.svg   # Imagens
```

> A home (`/`) é servida pelo Next (`app/page.tsx`). Já `blog.html`,
> `inventario.html` e `regularizacao.html` são **arquivos estáticos** em `public/`,
> servidos diretamente nessas URLs.

## O Blog (`public/blog.html`)

O blog **não é uma rota Next.js** — é um arquivo **HTML estático** em `public/`,
servido em `https://inventariano.com.br/blog.html`. É uma página "Dúvidas & Blog"
com busca/filtros, contendo:

- **15 FAQs** (`data-type="faq"`) — "Dúvidas rápidas";
- **10 artigos** (`data-type="artigo"`) — "Artigos do Blog".

Cada item é um `<details><summary>`. **Para editar o blog**, altere
`public/blog.html`, faça commit no `main` e publique (ver Deploy). O conteúdo é
informativo e segue o Provimento 205/2021 da OAB (marketing jurídico técnico-informativo).

## O Observatório (`/observatorio`)

Rota Next.js (`app/observatorio/`) com painéis de dados sobre sucessões,
heranças e partilha. Regras do projeto:

- **Nenhum número vai ao ar sem fonte oficial verificável.** Toda série vem do
  IBGE (Registro Civil e população, via API SIDRA), do CONFAZ (arrecadação de ITCMD)
  ou do CNB/CF (testamentos e escrituras de inventário), com a fonte citada em cada
  gráfico. Valores em apuração ou arredondados ficam marcados (ex.: `*`, `≈`).
- Os dados ficam em `data.ts` (séries tipadas), separados do layout — para
  atualizar um número, edite só esse arquivo.
- Os gráficos são **SVG desenhados em JS** (sem biblioteca externa) no módulo
  compartilhado `charts.js` (`lineChart`, `barChart`, `barYears`, `donut`); o estilo
  fica em `observatorio.module.css`.
- `page.tsx` cuida do SEO (metadata + JSON-LD `Dataset` na raiz; `Article` + `FAQPage`
  nas páginas temáticas).

**Página principal** (`/observatorio`): três painéis — mortalidade/sucessões (óbitos,
idade, UF), heranças/impostos/doações (ITCMD, doações, testamentos, inventários) e
partilha/meação (divórcios, regime de bens).

**Mapa interativo** (`BrazilMap.jsx`): cartograma dos 27 estados usando o grid oficial
`geofacet` (`br_states_grid1`), com três métricas alternáveis (óbitos absolutos, % do
país e taxa por 100 mil habitantes, esta usando a população estimada do IBGE). Fica na
página temática de óbitos.

**Páginas temáticas** (cada uma com gráfico, contexto jurídico, FAQ, CTA, CSV e JSON-LD):

- `obitos-no-brasil/` — óbitos, faixa etária, mapa por estado
- `arrecadacao-itcmd/` — arrecadação de ITCMD (CONFAZ)
- `doacoes-de-imoveis/` — doações de imóveis (CNB/CF)
- `divorcios-no-brasil/` — divórcios e regime de bens (IBGE)
- `inventario-no-brasil/` — escrituras de inventário extrajudicial e testamentos (CNB/CF)

**Download de dados (CSV)**: cada gráfico tem um botão "Baixar dados (CSV)"
(`CsvButton.jsx` + `csv.js`) que gera o arquivo no cliente, com BOM UTF-8 e delimitador
`;` (abre direto no Excel em pt-BR, com acentos).

## SEO por página

O `layout.tsx` raiz define o padrão (`metadataBase`, `title.template = "%s | Inventariano"`,
robots `index/follow`). **Cada rota que precisa de SEO próprio declara seu `metadata`**:

- As 10 páginas-ferramenta são client components (`"use client"`) e, por isso, **não
  podem** exportar `metadata` no próprio `page.jsx`. Cada pasta tem um `layout.tsx`
  (server) que exporta `title`, `description`, **`canonical` para a própria URL** e
  OpenGraph. Sem isso elas herdariam o canonical da home (sinalizando conteúdo
  duplicado ao Google).
- As páginas do Observatório usam o par `page.tsx` (server, com `metadata` + JSON-LD) +
  `Componente.jsx` (client) — o mesmo efeito, com dados estruturados.

Ao criar uma nova rota, siga um dos dois padrões acima para que ela tenha título,
descrição e canonical próprios.

## Deploy (Hostinger) — LEIA ANTES DE PUBLICAR

O site roda como **app Node/Next.js** na Hostinger, via **Passenger**, e é
publicado pelo sistema de builds da Hostinger (**"hbuilds"**) a partir do branch
**`main`** deste repositório.

- O `.htaccess` de `public_html` aponta para o app:
  `PassengerAppRoot …/domains/inventariano.com.br/hbuilds/current/nodejs`.
- ⚠️ **`public_html/blog.html` NÃO é servido** — é um arquivo órfão. O que vai ao ar
  vem da pasta `public/` **do app** (`hbuilds/current/nodejs/public/`). Edite sempre
  pelo repositório, não por `public_html`.

### Pegadinha do cache da CDN (importante)

A CDN da Hostinger (`hcdn`) cacheia as páginas de forma agressiva (`s-maxage`
longuíssimo). **Depois de todo deploy é obrigatório limpar o cache**, senão o site
continua servindo a versão antiga — às vezes o `?cb=timestamp` **não** fura o cache
(resposta vem com `x-hcdn-cache-status: DYNAMIC` e `last-modified` velho).

Passos no hPanel (**Desempenho → CDN**):

1. Após o deploy, clique em **Limpar cache** no domínio `inventariano.com.br`.
2. Para **testar na hora** sem cache, ligue o **"Modo de desenvolvimento"** do
   domínio — o site passa a ser servido direto da origem
   (`x-hcdn-cache-status: BYPASS`). Desligue depois e limpe o cache de novo para a
   CDN recachear a versão nova.

Checagem rápida da versão no ar (PowerShell):

```powershell
(Invoke-WebRequest "https://inventariano.com.br/blog.html?v=$([DateTimeOffset]::UtcNow.ToUnixTimeSeconds())" -Headers @{'Cache-Control'='no-cache'}).Headers['last-modified']
```

## Variáveis de ambiente

Crie um `.env.local` (não versionado — veja `.gitignore`) com:

- `RESEND_API_KEY` — chave da Resend para envio dos leads. Sem ela, `app/api/leads`
  retorna **501** e o `LeadForm` cai no fallback do WhatsApp.
