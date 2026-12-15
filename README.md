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
- `?lang=en` força o inglês e `?lang=pt` força o português. O botão **EN/PT** no topo lembra a escolha e atualiza o idioma na URL.
- Os três links de currículo usam o campo `cv` de cada perfil. O português baixa `assets/docs/pedro-paulo-cv-pt.pdf` e o inglês baixa `assets/docs/pedro-paulo-cv-en.pdf`.
- Ao abrir a página, o site tenta tocar a música a 11% do volume. Se o navegador bloquear o áudio, a primeira interação por clique, toque ou teclado inicia a reprodução. O botão de som no topo pausa e retoma a reprodução. A preferência por silêncio persiste entre visitas.

## 2. Editar o conteúdo (sem tocar no layout)

Todo o conteúdo vive em `data/` e é renderizado por `js/data-loader.js`:

| Arquivo | O que controla |
|---|---|
| `data/profile.json` | nome, status, contatos, texto "Sobre", nameplate, eventos organizados, prêmios, balanço global |
| `data/areas.json` | texto do flash (fase vapor × líquida) e as 3 áreas de atuação (zonas do absorvedor) |
| `data/timeline.json` | trajetória (cada item = uma válvula FV-1xx), fotos e legendas |
| `data/projects.json` | projetos = pratos da coluna (`tray` = índice do prato, 0 = topo) |
| `data/publications.json` | publicações em ordem de exibição, com a fonte em `href` e a quantidade de destaques em `lightCount` |
| `data/streams.json` | tabela de correntes do rodapé (números batem com os losangos do PFD) |
| `data/en/*.json` | versões inglesas dos seis arquivos de conteúdo, com os mesmos IDs e âncoras |
| `data/i18n/{pt,en}.json` | textos de interface, acessibilidade, diálogos e página 404 |

- **Contadores do hero** (projetos, publicações, laboratórios/equipes, anos de atuação, eventos) são **calculados** a partir desses arquivos (`countsAsTeam`, `start`, `eventsOrganized`…). A contagem de anos inclui o ano da primeira atividade e o ano corrente. De 2023 a 2026 são quatro anos civis.
- Há validação simples na carga: se faltar um campo obrigatório, o console avisa e a seção falha de forma graciosa.
- Campos de texto aceitam string **ou** `{ "pt": "...", "en": "..." }`. Atualize as duas versões ao editar o conteúdo. A página usa o português como idioma de reserva.
- Fotos: `{ "img": "<nome-em-assets/img>", "alt": "...", "caption": "..." }`. A numeração "Fig. N" é automática.
- Cada simulação usa `video`, `width`, `height`, `alt` e `caption` na lista de fotos. Os arquivos em `assets/video/` incluem MP4 sem áudio e JPG de prévia. O sufixo `-en` indica as escalas em inglês. A animação de aletas já tem rótulos em inglês. Quando necessário, o campo `labels` nas figuras de projetos seleciona uma sobreposição SVG com a tradução.
- A geometria do PFD (equipamentos, correntes, line hops) está em `js/pfd-hero.js`; os símbolos em `js/symbols.js`.

## 3. Imagens, simulações e áudio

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

As fotos novas vêm de `atualizacoes/`. Para recriar também as animações e a música, use FFmpeg com libx264, drawtext e libmp3lame.

```powershell
powershell -ExecutionPolicy Bypass -File scripts\prepare-media.ps1 -IncludeAudio
```

Sem `-IncludeAudio`, o script recria apenas as simulações e prévias. A cavidade usa os primeiros cinco segundos. Os clipes tocam em loop quando visíveis. Com a preferência por movimento reduzido, a reprodução só começa pelo controle da figura. O MP3 de cerca de 77 MB preserva a duração da faixa original. O navegador solicita a mídia por partes.

## 4. Publicar no GitHub Pages

O endereço público é [ppmend.github.io/site-portfolio](https://ppmend.github.io/site-portfolio/). O fluxo `.github/workflows/pages.yml` publica a branch `main` do repositório `ppmend/site-portfolio` pelo GitHub Actions. Mantenha na pasta `assets/` somente os arquivos destinados ao público.

Ao mudar o endereço, revise as URLs em `index.html`, `404.html`, `robots.txt` e `sitemap.xml`.

Para Netlify ou Cloudflare Pages, envie apenas o conteúdo do pacote de publicação. A raiz do projeto inclui documentos e mídias de trabalho. Nesses serviços o arquivo `_headers` aplica CSP, `Referrer-Policy`, `X-Content-Type-Options` etc. No GitHub Pages vale o `<meta http-equiv="Content-Security-Policy">` do `index.html`.

`.gitignore` exclui as fotos originais, as referências, os DOCX e a mídia de trabalho em `atualizacoes/`. Os dois PDFs estão sem celular. O caminho antigo `assets/docs/Pedro-Paulo-CV-09-2026.pdf` também serve uma cópia do currículo atual em português.

### Formulário (opcional, desligado)
O contato é `mailto:` com assunto/corpo pré-preenchidos + botão "copiar e-mail" (sem servidor). Se quiser um formulário: Formspree (`<form action="https://formspree.io/f/SEU_ID" method="POST">`) ou Netlify Forms (`<form data-netlify="true" netlify-honeypot="empresa">`), **sempre com um campo honeypot** escondido; lembre de liberar o domínio do serviço no `form-action` da CSP.

## 5. Acessibilidade, desempenho e extras

- Uma `h1`, hierarquia `h2/h3`, skip link, foco visível forte, alvos ≥ 44 px, `aria-live` no "copiado!".
- PFD do hero: `role="group"` com `<title>/<desc>`; cada equipamento é um `<a>` focável com `aria-label` ("T-102 · Coluna de destilação — ir para Projetos"). Câmeras das seções: `role="img"` com título descritivo. A tabela de correntes no rodapé é a alternativa textual do diagrama.
- Lightbox e legenda usam `<dialog>` nativo (foco preso, `Esc`, retorno do foco). Atalho **`?`** abre a legenda.
- `prefers-reduced-motion`: sem draw-on, sem fluxo animado, sem micro-animações (estado final estático).
- Sem JS: hero, contatos e uma versão em texto (`<noscript>`) continuam disponíveis.
- Animações só com `transform`, `opacity` e `stroke-dashoffset`; pausadas fora da viewport. Tubo lateral usa `animation-timeline` (scroll-driven) com fallback em `requestAnimationFrame`.
- Fotos responsivas em WebP e JPEG e clipes carregados ao entrar em cena. A música usa `preload="none"`.
- Extras: modo "Ver como foi desenhado" (filtro de esboço + cross-fade para o desenho original), redline manuscrita, válvulas FV-1xx que abrem/fecham cada experiência, banner ASCII no console, balanço global no rodapé, `@media print` enxuto, 404 temática ("vazamento na linha").

---

## 6. Testes e pontos de revisão

Com o servidor ativo, Node.js, Playwright e Chrome disponíveis, execute `node --test scripts/test-portfolio.cjs`. A suíte usa perfis temporários, testa os dois idiomas, os leitos na ida e na volta, os links internos, os currículos, a música, as animações, a galeria, a página 404 e larguras de 320 a 1440 px. Para salvar as capturas na pasta temporária, defina `$env:PORTFOLIO_SHOTS="1"` antes de rodar os testes.

- [ ] **TODO — confirmar nome da disciplina da monitoria.** Lattes: "Fenômenos de Transporte I"; CV 09/2026: "Mecânica dos Fluidos". O site usa **"Fenômenos de Transporte I / Mecânica dos Fluidos"** (05/2026 – 08/2026).
- [ ] **TODO — imagem de CFD do TCC.** A figura de convecção natural (`cfd-conveccao-natural`) veio do `.docx` e foi associada ao prato "Escoamentos incompressíveis com transferência de calor (TCC)". Confirmar se é desse trabalho.
- [ ] **TODO — autores das publicações 9 a 12.** As fontes só dizem "coautor"; o site mostra apenas o papel.
- [ ] **TODO — Lighthouse.** Após publicar, confira a versão móvel em Chrome DevTools → Lighthouse.
- A apresentação pessoal usa o currículo Radix e o relato público da visita à Bioenergética Aroeira no [LinkedIn de Pedro](https://br.linkedin.com/in/pedro-paulo-nogueira-mendon%C3%A7a-866821219).
- **MFLab:** terminologia do Lattes (método **SMAC**, modelos RANS, solver próprio em C). **TCC:** "método MAC / projeção". Nenhum resultado numérico foi prometido.
- **Decisão técnica:** no esboço, o vapor do flash entra no absorvedor na altura do recheio; no PFD do site ele entra **abaixo do leito recheado**, como manda a boa prática (e a especificação). O resto da topologia é idêntico ao desenho, incluindo os *line hops* e o reciclo do splitter inferior ao topo do absorvedor.
- Coautor do projeto de evaporadores aparece como "C. R. Duarte" (só as iniciais constam nas fontes).
