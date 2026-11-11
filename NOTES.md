# NOTES — reconhecimento (09/11/2026)

## Inventário
- `reference/MCB_Separation_Process_-_PFD_.pdf` → rasterizado em `assets-raw/pfd-original.png` (2400 px, `scripts/rasterize-pfd.ps1`) e `assets/img/pfd-original.jpg`.
- `reference/Pedro-Paulo-CV-09-2026.pdf` (fonte prevalente), Lattes (PDF), `PedroPauloCurriculo.docx`.
- `site-portfolio.zip` → `assets-raw/` (18 imagens). Os dois `.jfif` são, na verdade, **WebP** (cabeçalho `RIFF…WEBP`); decodificados via WIC.
- `.docx` → 7 imagens; 6 usadas (`assets-raw/docx/`): chassi iso, chassi lateral, perfil de T por efeito (evaporadores), CFD de convecção natural, detecção de gotas (OpenCV), histograma de bolhas. A 7ª (`image3`) duplica `MúltiplosEfeitos.png` → descartada.

## Ambiente
- Sem Python, Node, Git, ImageMagick ou pdftoppm na máquina. Pipeline feito em **PowerShell + .NET** (System.Drawing / WIC / Windows.Data.Pdf). WebP gerado pelo navegador (`scripts/to-webp.html`).
- LinkedIn não consultado (bloqueia acesso automatizado; o prompt diz para não insistir) — dados dos PDFs.
- Inspiração (pvwebprojects.com/pedro) estudada só na lógica: metáfora da própria área → estrutura → navegação lateral por "fases".

## Topologia do PFD (lida do desenho)
FEED → E-101 (casco-tubo, STEAM por cima, condensado por baixo) → V-101 flash (defletor) → vapor topo → T-101 (abaixo do recheio) ; líquido fundo → M-101 (por baixo).
T-101: HCl topo → terminal; fundo → M-101 (por cima). Reciclo de MCB entra no topo do T-101.
M-101 → (line hop no reciclo) → V-102 treater (vent HCl) → (hop na linha de CW) → T-102 (alimentação no meio).
T-102 topo → E-102 (CW) → S-101 ▲ → refluxo ao topo / BENZENE. Fundo → (hop) → E-103 kettle (STEAM) → vapor volta à coluna; líquido → E-104 (CW) → P-101 → S-102 ▼ → MCB / reciclo ao topo do T-101.
CW: header contínuo no topo; descidas para E-102 e (via desvio) E-104.

## Decisões de direção de arte
- Papel `#FBFAF6`, grade milimetrada 5%, molduras com zonas A–H / 1–8.
- Tinta `#111`, acento azul-tinta `#1F4E9E`, acento quente `#C2410C` (só CTA/redline). CW `#5B9BD5` tracejado, STEAM `#A8625A` tracejado.
- IBM Plex Sans + IBM Plex Mono; Caveat só em 2 anotações "à mão".
- Correção técnica > fidelidade literal: no desenho o vapor do flash entra *na altura do recheio*; no site entra **abaixo do recheio** (como pede a especificação e a boa prática de absorvedores).
- "Câmera": cada seção reutiliza o **mesmo PFD mestre** recortado (viewBox) no equipamento da vez.

## Lacunas de dados
Ver `README.md` → TODOs.
