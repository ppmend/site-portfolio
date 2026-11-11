# Portfólio "Tour pela Planta" — Pedro Paulo N. Mendonça

Site-portfólio em forma de **PFD (Process Flow Diagram)**. A página é a planta de separação do monoclorobenzeno (MCB) desenhada à mão pelo Pedro (base: Seider, Seader & Lewin, *Process Design Principles*), e a rolagem acompanha a corrente de processo:

| Equipamento | Seção | Âncora |
|---|---|---|
| FEED + PFD completo | Perfil (hero) | `#perfil` |
| E-101 trocador casco-e-tubos | Sobre mim | `#sobre` |
| V-101 flash → T-101 absorvedor recheado | Atuação (3 zonas = 3 áreas) | `#atuacao` |
| M-101 misturador + V-102 tratador | Trajetória | `#trajetoria` |
| T-102 coluna de destilação (1 prato = 1 projeto) | Projetos | `#projetos` |
| E-102 condensador + S-101 → BENZENE | Publicações | `#publicacoes` |
| E-103 → E-104 → P-101 → S-102 → MCB (+ reciclo) | Contato — "Vamos conversar" | `#contato` |

HTML + CSS + JavaScript puros (ES modules), **sem build** e sem dependências de runtime.

---

## 1. Rodar localmente

O site carrega `/data/*.json` via `fetch`, então precisa de um servidor HTTP (abrir o `index.html` direto do disco não funciona).

```bash
powershell -ExecutionPolicy Bypass -File scripts\serve.ps1
```

Abra `http://127.0.0.1:8080/`. Com Python instalado, `python -m http.server 8080` faz o mesmo.

- `styleboard.html` — quadro de estilo (PFD mestre grande, mini-PFD e paleta). Uso interno; não vai para o ar.
- `?lang=en` força o idioma inglês (o botão **EN/PT** no topo faz o mesmo e lembra a escolha).

## 2. Editar o conteúdo (sem tocar no layout)

Todo o conteúdo vive em `data/` e é renderizado por `js/data-loader.js`:

| Arquivo | O que controla |
|---|---|
| `data/profile.json` | nome, status, contatos, texto "Sobre", nameplate, eventos organizados, prêmios, balanço global |
| `data/areas.json` | texto do flash (fase vapor × líquida) e as 3 áreas de atuação (zonas do absorvedor) |
| `data/timeline.json` | trajetória (cada item = uma válvula FV-1xx), fotos e legendas |
| `data/projects.json` | projetos = pratos da coluna (`tray` = índice do prato, 0 = topo) |
| `data/publications.json` | publicações já ranqueadas; `lightCount` = quantas ficam na "fração leve" |
| `data/streams.json` | tabela de correntes do rodapé (números batem com os losangos do PFD) |
| `data/i18n/{pt,en}.json` | textos de interface |

- **Contadores do hero** (projetos, publicações, laboratórios/equipes, anos de atuação, eventos) são **calculados** a partir desses arquivos (`countsAsTeam`, `start`, `eventsOrganized`…). Não há número digitado à mão.
- Há validação simples na carga: se faltar um campo obrigatório, o console avisa e a seção falha de forma graciosa.
- Campos de texto aceitam string **ou** `{ "pt": "...", "en": "..." }`. Para traduzir o conteúdo inteiro, também é possível criar `data/en/<arquivo>.json`: o carregador usa essa versão quando o idioma é EN.
- Fotos: `{ "img": "<nome-em-assets/img>", "alt": "...", "caption": "..." }`. A numeração "Fig. N" é automática.
- A geometria do PFD (equipamentos, correntes, line hops) está em `js/pfd-hero.js`; os símbolos em `js/symbols.js`.

## 3. Imagens

Pipeline sem dependências (PowerShell + .NET; o navegador cuida do WebP):

```bash
powershell -ExecutionPolicy Bypass -File scripts\rasterize-pfd.ps1
```

```bash
powershell -ExecutionPolicy Bypass -File scripts\optimize-images.ps1
```

```bash
powershell -ExecutionPolicy Bypass -File scripts\make-og.ps1
```

1. `rasterize-pfd.ps1` — PDF do PFD → `assets-raw/pfd-original.png` (API nativa `Windows.Data.Pdf`).
2. `optimize-images.ps1` — corrige orientação EXIF, redimensiona (1600 px e 800 px), grava JPEG q80 com nomes kebab-case em `assets/img/` e gera `manifest.json` (dimensões + cor dominante usada como placeholder). Para adicionar uma foto, inclua-a no mapa `$map` do script.
3. `make-og.ps1` — imagem de compartilhamento 1200×630 e ícones 192/512.
4. **WebP:** rode o servidor com `-AllowWebpWrite`, abra `http://127.0.0.1:8080/scripts/to-webp.html` e clique em "Converter tudo". Ele grava os `.webp` e marca `"_webp": true` no manifest (as tags `<picture>` passam a oferecer WebP). *Rodar `optimize-images.ps1` de novo recria o manifest — refaça o passo 4 depois.*

Observação: os dois arquivos `.jfif` do zip eram, na verdade, WebP; o script os decodifica via WIC.

## 4. Publicar no GitHub Pages

1. Crie o repositório `ppmend.github.io` (site de usuário) — ou qualquer nome, ajustando as URLs `https://ppmend.github.io/` em `index.html`, `robots.txt` e `sitemap.xml`.
2. Envie os arquivos para a branch `main`.
3. Em **Settings → Pages → Build and deployment**, escolha **GitHub Actions**. O workflow `.github/workflows/pages.yml` publica só os arquivos do site (`index.html`, `404.html`, `css/`, `js/`, `data/`, `assets/`, manifest, robots, sitemap).
4. **Domínio próprio (opcional):** crie um arquivo `CNAME` na raiz com o domínio (ex.: `pedropaulo.eng.br`); no DNS, aponte um `CNAME` de `www` para `ppmend.github.io` e registros `A` do apex para os IPs do GitHub Pages; troque as URLs canônicas.

Netlify / Cloudflare Pages também funcionam sem configuração (diretório de publicação = raiz). Nesses serviços o arquivo `_headers` aplica CSP, `Referrer-Policy`, `X-Content-Type-Options` etc. No GitHub Pages vale o `<meta http-equiv="Content-Security-Policy">` do `index.html`.

`.gitignore` deixa `assets-raw/` (fotos originais, ~30 MB) e `reference/` (CV e Lattes **com telefone**) fora do repositório.

### Formulário (opcional, desligado)
O contato é `mailto:` com assunto/corpo pré-preenchidos + botão "copiar e-mail" (sem servidor). Se quiser um formulário: Formspree (`<form action="https://formspree.io/f/SEU_ID" method="POST">`) ou Netlify Forms (`<form data-netlify="true" netlify-honeypot="empresa">`), **sempre com um campo honeypot** escondido; lembre de liberar o domínio do serviço no `form-action` da CSP.

## 5. Acessibilidade, desempenho e extras

- Uma `h1`, hierarquia `h2/h3`, skip link, foco visível forte, alvos ≥ 44 px, `aria-live` no "copiado!".
- PFD do hero: `role="group"` com `<title>/<desc>`; cada equipamento é um `<a>` focável com `aria-label` ("T-102 · Coluna de destilação — ir para Projetos"). Câmeras das seções: `role="img"` com título descritivo. A tabela de correntes no rodapé é a alternativa textual do diagrama.
- Lightbox e legenda usam `<dialog>` nativo (foco preso, `Esc`, retorno do foco). Atalho **`?`** abre a legenda.
- `prefers-reduced-motion`: sem draw-on, sem fluxo animado, sem micro-animações (estado final estático).
- Sem JS: hero, contatos e uma versão em texto (`<noscript>`) continuam disponíveis.
- Animações só com `transform`, `opacity` e `stroke-dashoffset`; pausadas fora da viewport. Tubo lateral usa `animation-timeline` (scroll-driven) com fallback em `requestAnimationFrame`.
- Peso: JS ≈ 57 KB, CSS ≈ 51 KB, dados ≈ 31 KB (sem minificação); fotos sob demanda (`loading="lazy"`, `srcset`, WebP).
- Extras: modo "Ver como foi desenhado" (filtro de esboço + cross-fade para o desenho original), redline manuscrita, válvulas FV-1xx que abrem/fecham cada experiência, banner ASCII no console, balanço global no rodapé, `@media print` enxuto, 404 temática ("vazamento na linha").

---

## 6. Pendências, conflitos de dados e decisões (TODO)

- [ ] **TODO — telefone no PDF do currículo.** O site não exibe telefone nem endereço, mas o arquivo `assets/docs/Pedro-Paulo-CV-09-2026.pdf` (baixável, como pedido) contém o telefone na primeira linha. Se não quiser expô-lo, substitua por uma versão sem telefone.
- [ ] **TODO — confirmar nome da disciplina da monitoria.** Lattes: "Fenômenos de Transporte I"; CV 09/2026: "Mecânica dos Fluidos". O site usa **"Fenômenos de Transporte I / Mecânica dos Fluidos"** (05/2026 – 08/2026).
- [ ] **TODO — imagem de CFD do TCC.** A figura de convecção natural (`cfd-conveccao-natural`) veio do `.docx` e foi associada ao prato "Escoamentos incompressíveis com transferência de calor (TCC)". Confirmar se é desse trabalho.
- [ ] **TODO — data da visita técnica à Bioaroeira.** Não consta nas fontes; aparece sem data em "Também na corrente".
- [ ] **TODO — autores das publicações 8 a 11.** As fontes só dizem "coautor"; o site mostra apenas o papel.
- [ ] **TODO — ano do pôster no XXIX ENAPET** (menção honrosa): não informado nas fontes.
- [ ] **TODO — tradução EN do conteúdo.** A interface, o hero e a mensagem de contato estão em inglês; projetos, trajetória e publicações seguem em português (aviso exibido no modo EN). Basta preencher `data/en/*.json` ou campos `{pt, en}`.
- [ ] **TODO — URL definitiva.** Canonical, Open Graph, JSON-LD e sitemap assumem `https://ppmend.github.io/`.
- [ ] **TODO — Lighthouse.** Não foi possível rodar o Lighthouse nesta máquina (sem Node). Rode no Chrome DevTools → Lighthouse (mobile) após publicar.
- LinkedIn não foi consultado (bloqueia acesso automatizado); todo o conteúdo vem do CV 09/2026 (prevalente), do Lattes e do `.docx`.
- **MFLab:** terminologia do Lattes (método **SMAC**, modelos RANS, solver próprio em C). **TCC:** "método MAC / projeção". Nenhum resultado numérico foi prometido.
- **Decisão técnica:** no esboço, o vapor do flash entra no absorvedor na altura do recheio; no PFD do site ele entra **abaixo do leito recheado**, como manda a boa prática (e a especificação). O resto da topologia é idêntico ao desenho, incluindo os *line hops* e o reciclo do splitter inferior ao topo do absorvedor.
- Coautor do projeto de evaporadores aparece como "C. R. Duarte" (só as iniciais constam nas fontes).
