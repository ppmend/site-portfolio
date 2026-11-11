# PROMPT — Portfólio "Tour pela Planta" (PFD interativo) · Pedro Paulo N. Mendonça

> **Como usar:** coloque este arquivo na raiz de uma pasta vazia, junto com os arquivos listados na seção 2 (já organizados como descrito lá), abra o Claude Code nessa pasta e envie: *"Leia `prompt-portfolio-pfd.md` por inteiro e execute. Trabalhe de forma autônoma até a entrega final."*

---

## 0. PAPEL E NÍVEL DE EXIGÊNCIA

Você é, ao mesmo tempo: **diretor de arte**, **engenheiro front-end sênior**, **designer de informação/dados** e **engenheiro químico de processos** revisando a simbologia. Vai construir o site-portfólio pessoal de **Pedro Paulo Nogueira Mendonça**, estudante de Engenharia Química da UFU (9º período, formatura prevista 12/2027), que busca **estágio em processos** para, no futuro, ser efetivado como **engenheiro químico júnior** em uma indústria de processos ou em uma consultoria de processos industriais.

O alvo é um **recrutador técnico** (engenheiro de processos / gestor de programa de estágio) que abre o link, entende em 5 segundos que está diante de alguém que *pensa como engenheiro de processos*, e termina a rolagem querendo chamar o Pedro para uma entrevista. O resultado precisa estar **muito acima da média**: nada de template, nada de "cara de IA" (sem gradientes roxos, sem cards genéricos com sombra, sem emojis decorativos, sem ícones de biblioteca como muleta visual). Cada pixel deve parecer **desenho de engenharia feito com cuidado**.

**Regra de ouro:** a criatividade vem da própria área do Pedro. O site **é** um Process Flow Diagram (PFD) e a rolagem **é** o escoamento de uma corrente de processo passando pelos equipamentos. Tudo (navegação, títulos, rótulos, rodapé, microinterações, textos de erro/404) deve reforçar essa metáfora — com rigor técnico real.

**Antes de escrever código:**
1. Liste as skills/plugins/ferramentas disponíveis no seu ambiente (ex.: skills de *frontend-design*, design, visualização de dados, acessibilidade, performance, SEO, testes) e **use todas as relevantes** em cada fase. Se alguma não existir, aplique os princípios descritos aqui por conta própria.
2. Se tiver acesso a navegador/Playwright/Puppeteer, use-o para **verificar visualmente** o resultado (screenshots em 3 larguras) em vez de assumir que ficou bom.
3. Não invente informações sobre o Pedro. Se faltar um dado, deixe um `TODO` visível no `README.md` e use um texto neutro — **nunca** fabrique números, empresas, cargos ou datas.

---

## 1. A IDEIA CENTRAL

### 1.1 Inspiração
- Referência de criatividade: https://www.pvwebprojects.com/pedro/ (estudante de engenharia que usa a própria área — tecnologia — como linguagem do currículo). Abra e estude *a lógica* (conceito → estrutura → microinterações), **sem copiar** layout, cores ou código.
- Referência visual principal: o **PFD desenhado à mão pelo Pedro** do *Processo de Separação do Monoclorobenzeno (MCB)*, baseado no livro *Process Design Principles: Synthesis, Analysis and Evaluation* (Seider, Seader & Lewin). Arquivo: `reference/MCB_Separation_Process_-_PFD_.pdf`. **Rasterize esse PDF para PNG e visualize-o** antes de desenhar qualquer coisa; ele é a fonte da verdade da topologia.

### 1.2 Conceito
O visitante faz um **tour guiado pela planta**. A página é um PFD completo, claro (fundo branco/papel), e conforme o usuário rola, a "câmera" acompanha a corrente de processo de equipamento em equipamento. **Cada operação unitária é uma seção do portfólio**, na ordem em que a corrente a atravessa.

### 1.3 Mapeamento corrente → seções (ordem de rolagem)

| # | Equipamento (como no desenho) | Seção do site | Racional da analogia |
|---|---|---|---|
| 0 | **PFD completo** + terminal de **FEED** | **Hero / Perfil** | Visão geral da planta; a alimentação entra: "quem é o Pedro e o que ele busca". |
| 1 | **Trocador de calor de alimentação** (casco-e-tubos, vapor) | **Sobre mim** | Condicionamento da carga: aquecer a corrente antes de separar. Quem sou, formação, status atual, foto de perfil. |
| 2 | **Flash** (V-101) | **Atuação** (visão geral) | Separação em duas fases: o que sai pelo topo (vapor) e pelo fundo (líquido) = as áreas de atuação que se separam e depois se reencontram. |
| 3 | **Absorvedor recheado** (T-101) | **Atuação** (as 3 áreas, em detalhe) | O leito recheado "absorve" competências: 3 zonas de recheio = 3 áreas. HCl sai pelo topo (vent). |
| 4 | **Misturador** (M-101) + **Treater** (V-102) | **Trajetória** | Experiências diferentes convergem no misturador; o treater "purifica" e entrega a corrente pronta para a coluna. Linha do tempo com fotos. |
| 5 | **Coluna de destilação** (T-102), um prato por projeto | **Projetos** | Cada **prato = um projeto**. Quanto mais abaixo, mais base/fundamento; mais acima, mais refinado/recente. |
| 6 | **Condensador + Splitter → produto de topo "BENZENE"** | **Publicações** | Produto de topo = o que sai "leve e destilado" para o mundo: publicações, ranqueadas das mais relevantes para a meta. |
| 7 | **Refervedor → Resfriador → Bomba → Splitter → produto de fundo "MCB"** (com reciclo ao absorvedor) | **Contato — "Vamos conversar"** | O produto final da planta. O reciclo fecha o ciclo: "conversa abre nova conversa". |

> Observação para o rodapé/título: a corrente de utilidade **Cooling Water (CW)** corre no topo da página inteira (header contínuo), como no desenho, e desce para o condensador e o resfriador. O **vapor (STEAM)** alimenta o trocador de alimentação e o refervedor.

---

## 2. INSUMOS (ARQUIVOS E FONTES)

### 2.1 Estrutura esperada na pasta raiz
```
/prompt-portfolio-pfd.md
/reference/
   MCB_Separation_Process_-_PFD_.pdf            ← PFD desenhado à mão (FONTE DA VERDADE visual)
   Pedro-Paulo-CV-09-2026.pdf                   ← currículo (PDF)
   Currículo_do_Sistema_de_Currículos_Lattes__Pedro_Paulo_Nogueira_Mendonça__-_09-11-2026.pdf
   PedroPauloCurriculo.docx                     ← currículo editável (contém imagens dos projetos)
/site-portfolio.zip                              ← fotos (descompacte em /assets-raw/)
```
Se os caminhos forem diferentes, **encontre os arquivos** (`ls -R`) e ajuste; não peça ao usuário para reorganizar.

### 2.2 Inventário de fotos (dentro do zip) e uso previsto
Descompacte em `assets-raw/`. **Abra e olhe cada imagem** (use a ferramenta de visualização de imagens) antes de legendar — não invente o que a foto mostra.

| Arquivo | Uso sugerido |
|---|---|
| `foto-de-perfil.png` | **Sobre mim** (retrato principal) |
| `foto-parte-final.jpeg` | **Contato** (foto na Fórmula SAE; amigável e passa respeito) |
| `lamau/foto equipe.jpeg`, `lamau/lamau eu foto.jpg`, `lamau/TIME LAMAU NA COMPETICAO.jpeg`, `lamau/trabalho carroceria.jpg` | **Trajetória → Tadarida E-Racing / LAMAU** (4 fotos: usar como mini-galeria/contact sheet) |
| `monitorias/quadro de uma aula minha de cinetica.jpg`, `monitorias/quadro de uma aula minha de mecflu.jpg` | **Trajetória → Monitorias** (quadros de aula: Cinética Química e Mecânica dos Fluidos) |
| `pesquisa/eu apresentando trabalho na COBEQIC.jpeg`, `pesquisa/UFU na COBEQIC.jpeg` | **Trajetória → Pesquisa / COBEQ-IC** e **Publicações** |
| `pesquisa/foto comunica ciencia 2024.jfif`, `pesquisa/foto comunica ciencia 2025.jfif` | **Trajetória → Pesquisa / divulgação científica** (converter `.jfif` → `.webp/.jpg`) |
| `PET/eu dando o minicurso de matemática.jpg`, `PET/foto eu na jorneq.jpg` | **Trajetória → PET-EQ** (docência + organização da Jornada) |
| `processos/simulador COCO.jpg`, `processos/visita tecnica para a bioaroeira.jpg` | **Atuação → Modelagem/Simulação de processos** e **Trajetória** (visita técnica: mostra interesse em planta real) |
| `projeto de evaporadores/Algoritmo_1.png`, `projeto de evaporadores/MúltiplosEfeitos.png` | **Projetos → prato "Evaporadores de múltiplo efeito"** (diagramas/algoritmo) |
| 7 imagens dentro do `.docx` | Extraia (`unzip -o PedroPauloCurriculo.docx 'word/media/*'`), **visualize**, e use as que ilustram os projetos (chassi, CFD, distribuição granulométrica etc.) nos pratos correspondentes. Descarte as que forem ícones/logos de formatação. |

### 2.3 Fontes de dados sobre o Pedro (única fonte de verdade — não use outras)
1. LinkedIn: https://www.linkedin.com/in/pedro-paulo-nogueira-mendon%C3%A7a-866821219/ (e `/details/publications/`) — tente acessar; se estiver bloqueado, **não insista** e use os PDFs.
2. Lattes: http://lattes.cnpq.br/7669064116704418 (cópia no PDF anexo).
3. `Pedro-Paulo-CV-09-2026.pdf` (versão mais recente do currículo — **prevalece em caso de conflito de datas/cargos**).
4. `PedroPauloCurriculo.docx` (inclui os projetos e imagens).
5. As fotos do zip.

**Conflitos conhecidos (resolver assim e registrar no README):**
- O Lattes lista a monitoria como "Fenômenos de Transporte I"; o CV de 09/2026 lista "Mecânica dos Fluidos". O Pedro descreve como *"monitor de Fenômenos de Transporte I"*. **Use "Fenômenos de Transporte I / Mecânica dos Fluidos"** em um único item e sinalize `TODO: confirmar nome da disciplina`.
- O Lattes diz que o projeto do MFLab usa o método **SMAC (Simplified Marker-and-Cell)** com modelos RANS em solver próprio em C; o TCC é sobre escoamentos incompressíveis com transferência de calor (método MAC/projeção). Use a terminologia do Lattes (SMAC) para o MFLab e "método MAC / projeção" para o TCC, sem prometer resultados não descritos.

---

## 3. DADOS-BASE (conteúdo verificado — pode usar diretamente)

> Escreva tudo em **Português do Brasil**, em 1ª pessoa, tom profissional-caloroso, técnico mas humano. Estrutura de dados em `/data/*.json` (ver seção 7).

### 3.1 Identidade e status
- **Nome:** Pedro Paulo Nogueira Mendonça (assinatura curta: *Pedro Paulo N. Mendonça*)
- **Formação:** Engenharia Química, UFU — 2023 → 12/2027 (previsto) — **9º período**
- **Status atual:** **Membro de Engenharia — Chassi e Carroceria, LAMAU / Tadarida E-Racing (Fórmula SAE)** · Pesquisador Jr. no **MFLab-UFU** · Monitor
- **Objetivo:** **estágio em processos** → efetivação como **Engenheiro Químico Jr.** em indústria de processos ou consultoria de processos industriais.
- **Contatos:** e-mail `ppjmendonca@ufu.br` · LinkedIn (URL acima) · Instagram `@pedropaulo.nm` (https://www.instagram.com/pedropaulo.nm/) · GitHub `github.com/ppmend` · Lattes · ORCID `0009-0004-4195-8298`
- **Não publicar** telefone nem endereço residencial.
- Botão **"Baixar currículo (PDF)"**: copie `Pedro-Paulo-CV-09-2026.pdf` para `assets/docs/`.

### 3.2 Três áreas de atuação (seção Atuação / Absorvedor)
1. **Modelagem, simulação e automação de processos** — proficiência em Python (inclui OpenCV/NumPy e análise de imagens), MATLAB, Scilab, C/C#, simuladores de processo (COCO Simulator), Excel avançado/Power BI, LaTeX; automação de rotinas de cálculo; balanços de massa e energia; dimensionamento de evaporadores de múltiplo efeito.
2. **Fluidodinâmica Computacional (CFD)** — duas iniciações científicas (IME-UFU e MFLab-UFU) e o **TCC** nessa área; RANS, URANS, LES, DNS; solver próprio em C (método SMAC/MAC e projeção); ANSYS Fluent e Paraview; convecção natural e forçada; estabilidade e convergência numérica.
3. **Mecânica dos Fluidos e Reologia** — IC em parceria com a **Petrobras** (LabCAF-UFU): degradação térmica, estabilidade de emulsões, filtração e reologia de fluidos de perfuração; monitor de Fenômenos de Transporte I (e de Cinética Química e Física Geral II).

### 3.3 Trajetória (do mais recente ao mais antigo; fotos conforme seção 2.2)
| Período | Onde | Papel | Pontos |
|---|---|---|---|
| 05/2026 – atual | **Tadarida E-Racing — LAMAU/UFU** (Fórmula SAE) | Membro de Engenharia — Chassi, Carroceria e Aerodinâmica | Chassi tubular em SolidWorks + análise estrutural em ANSYS; manufatura em aço SAE 1020 (corte, gabaritos, montagem, soldagem, acabamento); aerodinâmica da carroceria em ANSYS Fluent (redução de arrasto); carroceria e bico em fibra de carbono (laminação, resina, cura, lixamento, polimento). Competiu na Fórmula SAE Brasil (Tatuí, 2026). |
| 03/2026 – atual | **MFLab — Laboratório de Mecânica dos Fluidos, UFU** | Pesquisador Jr. | CFD (RANS/URANS/LES/DNS); algoritmos em C para escoamentos incompressíveis e turbulentos; jatos e esteiras de vórtices, regimes de transição. Orientador/coordenador: prof. Aristeu da Silveira Neto. |
| 05/2026 – 08/2026 | UFU | Monitor de Mecânica dos Fluidos / Fenômenos de Transporte I | Aulas de monitoria (ver foto do quadro). |
| 11/2025 – 03/2026 | UFU | Monitor de Cinética Química | (ver foto do quadro). |
| 01/2025 – 01/2026 | **IME-UFU** | Pesquisador Jr. — Métodos Numéricos e Transferência de Calor | Métodos em C para transferência de calor (aletas de diferentes materiais); software próprio de escoamentos incompressíveis; estabilidade/convergência/desempenho. Coordenador: Rafael Alves Figueiredo. |
| 09/2023 – 02/2026 | **PET Engenharia Química — UFU** | Membro de Marketing e Projetos | Minicursos (Matemática, Cálculo, LaTeX, Programação); **organização da 26ª Jornada em Engenharia Química** (planejamento, logística, execução); materiais gráficos em Adobe Illustrator; gestão via Microsoft Teams; projeto UFU na Escola. |
| 11/2023 – 11/2024 | **LabCAF — Lab. de Fluidos Carlos H. Ataíde (UFU)**, parceria **Petrobras** | Pesquisador Jr. — Fluidos de Perfuração | Degradação térmica de fluidos de perfuração; estabilidade de emulsões por microscopia óptica; **código Python (OpenCV) que automatizou contagem e distribuição granulométrica de gotas**; filtração e reologia (olefínico, base água, esferas de vidro). |
| 06/2024 – 11/2024 | UFU | Monitor de Física Geral II | — |

Também registrar (linha discreta): organizador da Jornada em Engenharia Química (2025 e 2026); colaborador do Comunica Ciência (2024 e 2025); projeto UFU na Escola (2023–2024); catequista de Crisma (2023–2026, opcional — mostrar só como "Voluntariado").

### 3.4 Projetos (viram os **pratos da coluna**; do fundo para o topo = mais antigo → mais recente/relevante)
1. **Distribuição granulométrica de gotas por visão computacional** (2024) — Python + OpenCV; substituiu contagem manual; gerou artigos. *Imagem: docx / pesquisa.*
2. **Investigação de escoamentos incompressíveis com transferência de calor** (2026) — solver próprio em C; convecção natural e forçada; base do **TCC** (em preparação para submissão).
3. **Chassi tubular de veículo elétrico tipo Fórmula (Fórmula SAE)** (2026) — SolidWorks; redução de massa, otimização da geometria, integração aço/alumínio, bitolas dianteira/traseira. *Imagens: lamau/.*
4. **Dimensionamento e especificação de evaporadores de múltiplo efeito** (2026) — algoritmo genérico considerando **EPE** e queda de pressão; calcula T, P, vazões por efeito e consumo de vapor vivo; **artigo no COBEQ-IC 2026**. *Imagens: `projeto de evaporadores/`.*
5. **Aplicação de modelos de turbulência (RANS) em solver SMAC próprio em C** (2026–atual, MFLab) — validação em cavidade com tampa deslizante e escoamento em canal; meta: código aberto em repositório público para ensino e pesquisa.

> Pode (e deve) haver **mais pratos do que projetos**: pratos "vazios" ficam como bandejas esquemáticas, e o prato de topo pode ser "Próximo projeto: o seu?" (convite sutil). Os projetos "reais" ficam em pratos destacados, com *downcomer* e *weir* desenhados.

### 3.5 Publicações — **ranqueadas** (da mais relevante para a meta "processos / CFD / fluidos" à menos relevante)
Mostrar de forma **enxuta** (uma linha de título + evento/ano + papel), numeradas, como "produto de topo". Ordem final:

1. **Projeto de evaporadores de múltiplo efeito com influência da pressão e EPE** — Mendonça, P. P. N.; Duarte, C. R. — *XVI COBEQ-IC*, Campinas, 2026. (1º autor)
2. **Estudo numérico da equação do calor com termo fonte e condutividade não uniforme** — Mendonça; Figueiredo — *25ª SEMAT / 15ª SEMEST*, IME-UFU, 2025. (1º autor)
3. **Análise microscópica e reológica da estabilidade de fluidos de perfuração sintético** — Carvalho; Mendonça; et al. — *XV COBEQ-IC*, Seropédica, 2024.
4. **Estudo da estabilidade de fluido de perfuração de base olefínica** — Mendonça; Carvalho; et al. — *41º Congresso Brasileiro de Sistemas Particulados*, São Cristóvão (SE), 2024. (1º autor)
5. **Estudo da estabilidade de emulsões inversas de base olefínica com base no teor de cal e velocidade de agitação** — Carvalho; Mendonça; et al. — *XXVI Jornada em Eng. Química*, UFU, 2025.
6. **Mecânica dos fluidos: da previsão do tempo ao chute curvo do Roberto Carlos** — Mendonça; Figueiredo — *V Comunica Ciência*, 2025. (1º autor; divulgação científica)
7. **Estudo de fluidos de perfuração de poços de petróleo** — Mendonça; Carvalho — *IV Comunica Ciência*, 2024. (1º autor)
8. **E se houvesse rotatividade entre docentes nas disciplinas do ensino superior?** — artigo, *Observatorium: Revista Eletrônica de Geografia*, v. 17, 2026, p. 119–126. (coautor)
9. **PET Engenharia Química: PET ensinando o ABC e seu impacto social** — capítulo de livro, EDUFRPE, 2024, p. 375–380. (coautor)
10. **Desenvolvimento da relação professor-aluno através de atividades extraclasse** — *XXIX ENAPET* (**menção honrosa** pelo pôster). (coautor)
11. **Impacto dos minicursos no desempenho de discentes em disciplinas introdutórias de Eng. Química** — *VI Encontro do PET-UFU*, 2023. (coautor)

Prêmios (faixa discreta): **Medalha de Prata — OBA 2022**; **Menção Honrosa — Olimpíada Nacional de Ciências MCTI 2022**; **Menção Honrosa — XXIX ENAPET**.

### 3.6 Textos obrigatórios (usar **literalmente**)
**Contato — título:** `Vamos conversar`
**Contato — mensagem:**
> Quer falar comigo sobre algum projeto, vaga ou contratação? Me chame por **e-mail** ou **LinkedIn**.
> Quer trocar uma ideia e fazer amizade? Então me segue no **Instagram**!

---

## 4. DESIGN VISUAL — REGRAS

### 4.1 Paleta e atmosfera (clara, "papel de desenho de engenharia")
- Fundo: branco / off-white quente (`#FFFFFF` a `#FBFAF6`), com **grade técnica milimetrada muito sutil** (linhas `#000` a 4–6% de opacidade) e margens/molduras tipo prancha (cantos com marcas de registro, **zonas A–H / 1–8** nas bordas como em plantas).
- Linhas de processo: **preto/grafite** `#111`; equipamentos com traço fino e preenchimento branco. Um único **acento** de engenharia (azul-tinta `#1F4E9E` ou similar) para correntes ativas/destaques e um **segundo acento quente** (laranja/vermelho de segurança, usado com parcimônia) para chamadas de ação.
- Utilidades com convenção sutil: **CW** em azul claro tracejado, **STEAM** em cinza-vermelho. Legenda de linhas no rodapé.
- **Nada de modo escuro.** A página é clara do começo ao fim. (`color-scheme: light` fixo.)

### 4.2 Tipografia
- Rótulos técnicos, tags, tabelas: **monoespaçada técnica** (ex.: IBM Plex Mono / JetBrains Mono).
- Títulos e texto corrido: uma sans ou semi-serif de caráter e boa leitura (ex.: IBM Plex Sans / Source Serif 4 para textos longos) — escolha com intenção, 2 famílias no máximo.
- Um toque **manuscrito** (ex.: *Caveat*/*Gochi Hand*) **só** para anotações "à mão" estilo *redline* no PFD ("é aqui que eu entro", "feito à mão!"). Use pouquíssimo.
- Carregue fontes via `<link>` do Google Fonts **com fallback robusto** (`font-display: swap`) ou, melhor, baixe e sirva localmente em `assets/fonts/`.

### 4.3 Simbologia (CORRETA e fiel ao desenho do Pedro)
Desenhe **todos os símbolos em SVG vetorial** como `<symbol>`/componentes reutilizáveis (`js/symbols.js` ou `assets/svg/symbols.svg`), no estilo de PFD de Seider/Seader/Lewin e fiéis ao esboço. Cada equipamento deve ter **tag** (ex.: `E-101`, `V-101`, `T-101`, `M-101`, `V-102`, `T-102`, `E-102`, `E-103`, `E-104`, `P-101`) em caixa/rótulo e **nome em português + sigla do desenho em inglês** (FEED, FLASH, ABSORBER, MIXER, TREATER, DISTILLATION, CONDENSER, SPLITTER, REBOILER, COOLER, PUMP, BENZENE, MCB, HCl, STEAM, CW).

Topologia e símbolos **exatamente como no desenho**:

| Item | Como desenhar |
|---|---|
| **Terminais** (FEED, HCl, BENZENE, MCB) | Círculo/"D" **meio preenchido** (metade preta), conforme o desenho, com a seta de corrente entrando/saindo. |
| **Trocador de alimentação (E-101)** | Casco-e-tubos **horizontal**: retângulo com tampas laterais e feixe de tubos (linhas horizontais). **STEAM entra por cima, condensado sai por baixo**, corrente de processo entra à esquerda e sai à direita. |
| **Flash (V-101)** | Vaso **vertical**, cabeças elípticas; **entrada lateral com defletor diagonal** (como no desenho); linha tracejada fina de nível/espaço de vapor no topo; **vapor sai pelo topo** (vai ao absorvedor) e **líquido pelo fundo** (vai ao misturador por baixo). |
| **Absorvedor (T-101)** | Vaso vertical com **leito recheado hachurado** (hachura diagonal) entre dois espaços vazios (distribuidor no topo, suporte embaixo); **vapor do flash entra sob o recheio**; **MCB reciclado entra por cima**; **HCl sai pelo topo** (terminal); fundo líquido segue para o misturador. |
| **Misturador (M-101)** | **Triângulo apontando para a direita**; entrada superior (fundo do absorvedor) e entrada inferior (líquido do flash, seta para cima); saída à direita. |
| **Treater (V-102)** | **Vaso horizontal** em forma de cápsula; **HCl sai por cima** (seta curta para cima, vent). |
| **Coluna de destilação (T-102)** | **Coluna alta com pratos** (≈ 14 linhas horizontais/bandejas), alimentação lateral no meio, vapor de topo ao condensador, **refluxo** de volta ao topo, retorno do refervedor perto do fundo. |
| **Condensador (E-102)** | Símbolo de trocador de calor (**círculo com zigue-zague**), com **CW** passando. |
| **Splitter (topo)** | **Triângulo apontando para cima**: uma saída para o terminal **BENZENE** (direita) e outra de **refluxo** para a coluna. |
| **Refervedor (E-103)** | **Tipo kettle**: casco com seção ampliada e **feixe em U** dentro; **STEAM** entra/ saída de condensado; vapor sobe para a coluna, líquido de fundo sai. |
| **Resfriador (E-104)** | Círculo com zigue-zague, **CW** entrando/saindo. |
| **Bomba (P-101)** | **Bomba centrífuga** (círculo + carcaça com bocal de descarga tangente + base). |
| **Splitter (fundo)** | **Triângulo apontando para baixo**: produto **MCB** sai por cima (terminal); **reciclo** sobe até o topo do absorvedor (linha vertical longa) — como no desenho. |
| **Utilidade CW** | Header horizontal contínuo no topo, com **quebras/descidas** para condensador e resfriador. |
| **Cruzamentos de linhas** | Use **"saltos" (semicírculos/line hops)** onde linhas se cruzam sem se conectar, como no desenho. |
| **Setas de escoamento** | Pontas de seta cheias nas direções corretas; **números de corrente** em losangos/bandeiras pequenas (1, 2, 3 …) e **tabela de correntes** no rodapé (ver 6.5). |

**Fidelidade > ornamento.** Se houver conflito entre "bonito" e "tecnicamente correto", priorize o correto e torne bonito com traço, proporção, espaçamento e movimento.

### 4.4 Estilo de traço
- Linhas de processo ≈ 2,5 px; equipamentos ≈ 1,5 px; utilidades ≈ 1,2 px tracejadas. Cantos arredondados mínimos; **sem sombras**; sem gradientes decorativos (apenas hachuras e preenchimentos chapados).
- Opcional e recomendado: **"Modo esboço"** — um filtro SVG sutil (`feTurbulence` + `feDisplacementMap`) que faz o PFD vetorial *tremer como o desenho à mão*, ativável por botão ("Ver como foi desenhado"), e um **cross-fade para a imagem rasterizada do desenho original** (`assets/img/pfd-original.png`, gerada do PDF). Legenda: *"Este PFD nasceu à mão — do caderno para o código."*

---

## 5. EXPERIÊNCIA E INTERAÇÃO (O "TOUR PELA PLANTA")

### 5.1 Hero (primeira dobra)
- O **PFD completo** aparece **sendo traçado** (animação *draw-on* com `stroke-dashoffset`, equipamento por equipamento, na ordem do fluxo), depois as correntes "ligam" com fluxo animado (traços/partículas percorrendo as linhas no sentido correto).
- Sobre o diagrama, em **título tipo carimbo/legenda de prancha**: **Pedro Paulo N. Mendonça** · *Engenharia Química · UFU · 9º período* · *Membro de Engenharia no LAMAU (Fórmula SAE) · Pesquisador Jr. em CFD (MFLab)*.
- Frase-propósito (pode refinar o texto, mantendo a ideia): *"Este portfólio é uma planta. Cada equipamento é uma parte da minha trajetória. Estou buscando estágio em processos — para virar engenheiro químico júnior em uma indústria de processos ou consultoria. Role para acompanhar a corrente."*
- Indicador "role para o fluxo" com seta de corrente. Botões: **Baixar currículo** · **Vamos conversar** (âncora para o contato).
- Cada equipamento do PFD do hero é **clicável/focável** e leva à seção correspondente (com tooltip: tag + nome + "ir para Atuação").

### 5.2 Navegação
- **Mini-PFD fixo** (canto, ~180 px) com o equipamento atual **destacado** e o caminho já percorrido em azul — é o menu (substitui menu hambúrguer comum). Em desktop vertical à esquerda ou canto inferior; em mobile, barra compacta.
- Título/rótulo de cada seção como **plaqueta de equipamento** (`T-101 · ABSORVEDOR RECHEADO — ATUAÇÃO`).
- URL com *hash* por seção (`#sobre`, `#atuacao`, `#trajetoria`, `#projetos`, `#publicacoes`, `#contato`), `scroll-margin` correto e foco gerenciado.

### 5.3 Motor de rolagem
- Use **scroll-driven animation** (CSS `animation-timeline: scroll()/view()` com **fallback** em `IntersectionObserver`) e/ou uma lib leve **servida localmente** (GSAP + ScrollTrigger, se justificar). Prefira vanilla; sem frameworks pesados. Sem *scroll-jacking* agressivo: a rolagem nunca pode ser travada.
- Um **"tubo" central/lateral** conecta as seções; o fluido (traço animado) avança conforme o progresso de rolagem. Válvulas, tês e *line hops* aparecem nas junções.
- Cada seção entra com uma **micro-animação específica do equipamento**: 
  - *Trocador*: vapor entra, condensado sai, "temperatura" da corrente sobe (gradiente de cor **somente** no traço do fluido). 
  - *Flash*: vapor sobe em bolhas, líquido desce — as duas colunas de texto (técnica × humana, ou "vapor" × "líquido") se separam. 
  - *Absorvedor*: o recheio hachurado se "preenche" nas 3 zonas conforme cada área de atuação entra; setas de absorção. 
  - *Misturador/Treater*: correntes convergem; ao passar pelo treater, ícones de "impurezas" saem por cima (HCl) e a corrente segue "limpa" para a coluna. 
  - *Coluna*: pratos aparecem de baixo para cima; borbulhamento sutil em cada prato ativo; hover em um prato "ilumina" o projeto. 
  - *Condensador/Splitter*: gotas condensam; uma parte volta como refluxo (laço visual), outra sai como BENZENE (publicações). 
  - *Refervedor→Bomba→MCB*: a bomba **gira**; o reciclo sobe até o absorvedor (linha longa ligando o contato de volta ao início).
- Respeite `prefers-reduced-motion`: sem animações de fluxo/draw-on contínuas; mostre estado final estático.

### 5.4 Detalhamento por seção
**A. Perfil (Hero)** — ver 5.1.

**B. Sobre mim (E-101 Trocador)** — retrato `foto-de-perfil.png` dentro de uma **moldura de prancha** (como "detalhe A-A" ou *callout* circular com número). Um **card de status** em formato de **plaqueta de equipamento (nameplate)**: *Curso: Eng. Química — UFU · Período: 9º · Previsão: 12/2027 · Status: Membro de Engenharia — LAMAU (Chassi e Carroceria) · Pesquisa: MFLab-UFU · Objetivo: Estágio em processos*. Texto: quem é o Pedro (curioso por fenômenos de transporte, constrói solvers e também solda chassi; didático — monitor e organizador de eventos; trabalho em equipe). **Mais específico e menos genérico** que um "sobre" padrão: cite o fio condutor *"modelar, simular, construir e ensinar"*.

**C. Atuação (V-101 Flash → T-101 Absorvedor)** — as **três áreas** como **três zonas de recheio**; cada uma com título, 2–3 linhas, **ferramentas como "tags de instrumento"** (ex.: `Python`, `OpenCV`, `MATLAB`, `COCO`, `ANSYS Fluent`, `C`, `Paraview`, `Reometria`) e **evidência** (link interno para o projeto/trajetória). Use as fotos `processos/` na área 1 (simulador COCO) e uma da visita técnica como "contato com planta real".

**D. Trajetória (M-101 + V-102)** — **linha do tempo como duto horizontal/vertical** com **válvulas** marcando cada ciclo; **cada experiência com 1+ foto** (ver 2.2): *LAMAU* (galeria de 4, estilo *contact sheet* ou "viewport" de câmera de processo), *Monitorias* (2 quadros), *Pesquisa* (COBEQ-IC ×2, Comunica Ciência ×2), *PET* (minicurso + Jornada), *Processos* (visita técnica). Cada item: período · local · papel · 2–4 bullets curtos e **quantificados quando o dado existir**. Fotos com *caption* técnica ("Fig. 3 — Laminação da carroceria em fibra de carbono") e **lightbox acessível**.

**E. Projetos (T-102 Coluna)** — a **coluna de destilação ocupa a altura da seção**; cada **prato = 1 projeto**. Interação: rolagem avança de prato em prato (ou clique no prato); ao selecionar, o prato "ferve" e o painel lateral mostra **título, ano, problema, abordagem, ferramentas, resultado, imagens** (conforme 3.4). **Não** invente perfis de composição, vazões ou resultados numéricos de processo; para dados visuais, use apenas **elementos factuais do Pedro** (anos, nº de projetos, linguagens, ferramentas).

**F. Publicações (E-102 Condensador + Splitter → BENZENE)** — lista **enxuta e numerada** (3.5), com **chip de papel** (1º autor / coautor), ano e evento; as 3 primeiras destacadas ("fração leve"); os demais recolhidos em "ver mais". Prêmios em faixa fina. Link opcional para Lattes/LinkedIn.

**G. Contato — "Vamos conversar" (E-103 → E-104 → P-101 → Splitter → MCB)** — texto literal (3.6); **botões grandes**: *E-mail* (`mailto:` + **botão copiar** com *feedback*), *LinkedIn*, *Instagram @pedropaulo.nm*; foto `foto-parte-final.jpeg` em moldura de prancha com legenda amigável. O **reciclo** (linha) liga visualmente de volta ao topo da página (âncora "voltar ao início da planta"). **Sem formulário com back-end obrigatório** (ver 7.4).

**H. Rodapé = Carimbo/Legenda de prancha (title block)** — como em desenho de engenharia: *Projeto: Portfólio Profissional · Desenhado por: P. P. N. Mendonça · Revisão: Rev. 09/2026 · Escala: 1:1 · Folha 1/1*. Inclua **Legenda de simbologia** (símbolos usados, linhas de processo/CW/STEAM) e a **Tabela de correntes** (6.5).

---

## 6. EXTRAS DE QUALIDADE ("DETALHES QUE IMPRESSIONAM")

1. **Easter eggs de engenharia** (discretos): hover em válvulas mostra "FV-101 · abre/fecha"; atalho de teclado `?` abre a legenda; `console.log` com um *banner ASCII* de PFD e uma mensagem para recrutadores ("Curioso? Vamos conversar → e-mail").
2. **Balanço global**: faixa de rodapé "ENTRADA = SAÍDA + ACÚMULO" com uma brincadeira bem-humorada e *factual* (ex.: "Entrou: curiosidade · Saiu: solvers, artigos e chassi · Acúmulo: aprendizado").
3. **Contadores factuais** (calculados dos `data/*.json`, **não digitados à mão**): nº de projetos, publicações, laboratórios/equipes, anos de atuação, eventos organizados.
4. **Print stylesheet**: `@media print` gera uma versão limpa de 1–2 páginas (PFD simplificado + resumo + contatos).
5. **EN opcional (fase 2)**: *toggle* PT/EN (`data-i18n` + `/data/i18n/*.json`). Implemente a arquitetura de i18n desde o início; **PT-BR é o padrão**; entregue EN completo se houver tempo, com tradução cuidadosa de termos técnicos.
6. **Tabela de correntes** (rodapé): estilo Seider — colunas "Corrente | De → Para | O que carrega"; ex.: `1 | FEED → E-101 | Perfil: curiosidade + formação`, `2 | E-101 → V-101 | Sobre mim`, … `n | P-101 → MCB | Contato`. É o "índice" nerd do site.

---

## 7. ARQUITETURA TÉCNICA

### 7.1 Stack
**HTML + CSS + JavaScript puros** (ES modules), **sem build obrigatório** (abre com `python -m http.server`). Bibliotecas apenas se agregarem muito e **servidas localmente** em `assets/vendor/`. SVG inline para o PFD (para estilizar via CSS/JS). Compatível com Chrome, Edge, Firefox e Safari recentes.

### 7.2 Estrutura de pastas
```
/index.html
/css/ tokens.css · base.css · layout.css · pfd.css · sections.css · print.css
/js/  main.js · symbols.js · pfd-hero.js · scroll-engine.js · minimap.js · data-loader.js · lightbox.js · i18n.js
/data/ profile.json · areas.json · timeline.json · projects.json · publications.json · streams.json · i18n/{pt,en}.json
/assets/ img/ (webp otimizado) · docs/ (CV pdf) · fonts/ · svg/ · vendor/
/reference/ (PDF do PFD original, CVs) 
/README.md
```

### 7.3 Camada de dados ("skill de dados")
- **Todo o conteúdo vem de JSON** (`/data`) e é **renderizado por JS** (`data-loader.js`) com *templates* — facilita atualizar o currículo sem mexer no layout.
- **Validação** simples dos JSON na carga (campos obrigatórios; ao faltar, falha graciosa).
- **Conteúdo crítico para SEO/acessibilidade também em HTML estático** (hero, nome, contatos) para funcionar sem JS ou em *crawlers*; o restante pode hidratar via JS com *fallback* `<noscript>` mostrando uma versão textual linear do portfólio.
- Contadores e tabela de correntes **derivados dos dados**.

### 7.2.1 Imagens
- Converta tudo para **WebP** (e AVIF se possível), **redimensione** (máx. 1600 px no lado maior; 2× para retina quando fizer sentido), **corrija a orientação EXIF**, normalize nomes (`kebab-case`, sem espaços/acentos), converta `.jfif`.
- Use `<picture>`, `srcset/sizes`, `loading="lazy"`, `decoding="async"`, dimensões explícitas (sem *layout shift*), *placeholders* de baixa qualidade (LQIP/cor dominante).
- Escreva **`alt` descritivo e honesto** após **olhar** cada foto.
- Meta de peso: **hero < 1 MB** de recursos críticos; página inicial **< 3 MB** antes de interação.

### 7.4 "Back-end" (sem complicar)
O portfólio é **estático e hospedável de graça** (GitHub Pages — usuário `ppmend` — ou Netlify/Vercel/Cloudflare Pages). Não crie servidor. Em lugar disso, aplique a mentalidade de back-end onde importa:
- **Contato sem servidor:** `mailto:` com assunto e corpo pré-preenchidos ("Contato via portfólio — vaga/projeto") + botão *copiar e-mail*. Opcional (desligado por padrão, documentado no README): formulário via Formspree/Netlify Forms **com *honeypot*** anti-spam.
- **Pipeline de dados e assets** em scripts utilitários (`/scripts/optimize-images.(sh|py|mjs)`, `/scripts/build-streams.mjs`) para regenerar imagens e a tabela de correntes — documente como rodar.
- **Cabeçalhos/segurança** (arquivo `_headers` para Netlify/Cloudflare ou `<meta http-equiv>`): CSP restritiva, `Referrer-Policy`, `X-Content-Type-Options`; `rel="noopener noreferrer"` em links externos.
- **Deploy:** `README.md` com passo a passo para publicar em **GitHub Pages** (inclua workflow `.github/workflows/pages.yml` opcional) e como apontar domínio próprio.

### 7.5 SEO, compartilhamento, acessibilidade, performance
- `<title>`/`meta description` em PT-BR; **Open Graph/Twitter Card** com imagem 1200×630 gerada do PFD (+ nome); `canonical`; **JSON-LD `Person`** (nome, `alumniOf` UFU, `sameAs` LinkedIn/Lattes/GitHub/ORCID/Instagram); `sitemap.xml` e `robots.txt`; favicon (símbolo de coluna/PFD) + `manifest`.
- **Acessibilidade WCAG 2.2 AA:** HTML semântico (`header/nav/main/section/article/figure/footer`), uma `h1`, hierarquia correta de `h2/h3`; **todo o PFD SVG com `<title>/<desc>` e `role="img"` + alternativa textual**; equipamentos clicáveis são **`<a>`/`<button>` focáveis** com `aria-label`; foco visível forte; contraste ≥ 4.5:1 (cuidado com cinzas finos sobre grade); navegação completa por teclado; *skip link*; lightbox com *focus trap*; `aria-live` para "copiado!".
- **Performance:** Lighthouse **≥ 95** em Performance/Acessibilidade/Boas práticas/SEO (mobile). LCP < 2,5 s; CLS ≈ 0; JS enxuto; animação só com `transform/opacity/stroke-dashoffset`; pausar animações fora da viewport (`IntersectionObserver`); `will-change` com parcimônia.
- **Responsivo de verdade:** 360 px → 1920 px+. Em **mobile**, o PFD do hero é **rolável/pan horizontal com dica** ou uma versão **verticalizada** da mesma topologia; as seções empilham e o "tubo" vira linha vertical contínua à esquerda. Alvos de toque ≥ 44 px.

---

## 8. PLANO DE EXECUÇÃO (siga nesta ordem; trabalhe sem pedir confirmações triviais)

1. **Reconhecimento:** `ls -R`; rasterize o PFD (`pdftoppm -r 200 -png`), **visualize-o**; descompacte o zip; extraia imagens do `.docx`; **visualize todas as fotos**; leia CV/Lattes; tente abrir LinkedIn/inspiração. Escreva `NOTES.md` curto com: inventário, decisões de direção de arte, lacunas de dados.
2. **Direção de arte:** defina tokens (cores, tipografia, grid, espaçamentos, pesos de traço) em `tokens.css`. Faça **um quadro de estilo** (uma página de teste com todos os símbolos).
3. **Biblioteca de símbolos SVG:** construa e **revise 1 a 1 contra o desenho** (flash com defletor, absorvedor hachurado, misturador triangular, treater horizontal, coluna com pratos, kettle reboiler, splitters ▲/▼, bomba, trocadores, terminais meio-preenchidos, line hops).
4. **PFD mestre:** monte a planta completa com **mesma topologia do desenho**, tags e números de corrente; valide: *todas as linhas conectam onde devem, setas no sentido correto, CW no topo, reciclo do splitter inferior ao topo do absorvedor.*
5. **Estrutura de seções + dados JSON + renderização.**
6. **Motor de rolagem + mini-PFD + animações por equipamento.**
7. **Conteúdo e fotos** (otimização, legendas, lightbox); **tabela de correntes, legenda e carimbo**.
8. **Extras** (modo esboço, print, easter eggs, i18n).
9. **QA obrigatório:**
   - Screenshots (Playwright) em **390, 768, 1280 e 1920 px** — **olhe-os** e corrija sobreposição, cortes, textos pequenos, símbolos errados.
   - Teste de teclado e leitor de tela básico; checagem de contraste; Lighthouse; `prefers-reduced-motion`; sem JS.
   - Verifique **links** (e-mail, LinkedIn, Instagram, Lattes, GitHub) e **que não há telefone/endereço** no site.
   - Revise **ortografia e acentuação PT-BR** de todo o texto.
10. **Entrega:** `README.md` (como rodar, como editar dados, como otimizar imagens, como publicar, lista de `TODO`s/conflitos de dados) + resumo final no chat com *o que foi feito, decisões, pendências* e **3 sugestões de evolução**.

---

## 9. CRITÉRIOS DE ACEITE (checklist final)

- [ ] O PFD é **fiel ao desenho** do Pedro (topologia + símbolos) e **correto** tecnicamente (setas, utilidades, tags).
- [ ] Página **inteira clara/branca**; estética de prancha de engenharia; **zero** aparência de template.
- [ ] Cada seção é uma **operação unitária**, na ordem do fluxo: Perfil → Sobre → Atuação → Trajetória → Projetos (+ Publicações) → Contato.
- [ ] **Projetos = pratos da coluna**; **publicações ranqueadas** conforme 3.5; texto de contato **literal** (3.6).
- [ ] Todas as fotos do zip usadas onde faz sentido, **otimizadas**, com `alt`/legenda reais.
- [ ] Status do Pedro destacado (Eng. Química UFU · 9º período · Membro de Engenharia no LAMAU · buscando estágio em processos).
- [ ] Nenhuma informação inventada; conflitos de dados documentados.
- [ ] Acessível, responsivo, rápido (Lighthouse ≥ 95), funcional sem JS no essencial.
- [ ] README completo; projeto pronto para publicar no GitHub Pages.
- [ ] Um recrutador, em 30 segundos, entende: **quem é, o que sabe fazer, o que procura e como chamar** — e lembra do site depois.

> **Lembrete final:** se algo neste prompt entrar em conflito, a prioridade é: **(1) não inventar dados → (2) fidelidade técnica do PFD → (3) acessibilidade/performance → (4) impacto visual e criatividade.** Dentro dessas restrições, **ouse**.
