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
  calculadora-de-heranca/  # Calculadoras (cada uma em sua rota /page.jsx):
  calculadora-de-itcmd/
  calculadora-de-meacao/
  calculadora-de-partilha/
  custos-de-inventario/
  prazo-inventario/
  divisao-imovel-heranca/
  calculadora-lance-leilao/
  calculadora-usucapiao/
  vender-imovel-herdado/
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
