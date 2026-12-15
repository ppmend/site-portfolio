# Tour pela planta · Pedro Paulo Nogueira Mendonça

**[Visitar o portfólio](https://ppmend.github.io/site-portfolio/?lang=pt)** · [English version](https://ppmend.github.io/site-portfolio/?lang=en) · [Currículo em PDF](https://ppmend.github.io/site-portfolio/assets/docs/pedro-paulo-cv-pt.pdf) · [CV in English](https://ppmend.github.io/site-portfolio/assets/docs/pedro-paulo-cv-en.pdf)

Estudo Engenharia Química na Universidade Federal de Uberlândia (UFU). Para apresentar meus projetos, transformei um fluxograma de processo (PFD) que desenhei à mão em uma planta interativa de separação de monoclorobenzeno.

[![Desenho original da planta, com o separador flash, o absorvedor e a coluna de destilação conectados pelas correntes de processo](assets/img/og-image.jpg)](https://ppmend.github.io/site-portfolio/)

Clique nos equipamentos ou role a página para acompanhar a corrente. No separador flash, a trajetória se divide entre o trabalho computacional e a prática de laboratório e oficina. Na coluna de destilação, cada prato em destaque leva a um projeto.

## Projetos na coluna T-102

| Projeto | Minha contribuição |
| --- | --- |
| [Modelagem de turbulência](https://ppmend.github.io/site-portfolio/#proj-rans) | Estou implementando modelos RANS em um simulador próprio em C com o método SMAC. |
| [Evaporadores de múltiplo efeito](https://ppmend.github.io/site-portfolio/#proj-evaporadores) | Calculei o consumo de vapor e as condições de operação de cada efeito, considerando a elevação do ponto de ebulição e a queda de pressão. |
| [Chassi do Fórmula SAE elétrico](https://ppmend.github.io/site-portfolio/#proj-chassi) | Modelei o chassi tubular no SolidWorks, analisei a estrutura no ANSYS e participei da fabricação em aço SAE 1020. |
| [Escoamentos com transferência de calor](https://ppmend.github.io/site-portfolio/#proj-tcc) | Simulei a convecção natural e forçada em escoamentos incompressíveis com um código em C. |
| [Análise de gotas por visão computacional](https://ppmend.github.io/site-portfolio/#proj-gotas) | Automatizei a identificação e a medição de gotas em imagens de microscopia com Python, OpenCV e NumPy. |

[Sobre mim](https://ppmend.github.io/site-portfolio/#sobre) · [Áreas de atuação](https://ppmend.github.io/site-portfolio/#atuacao) · [Trajetória](https://ppmend.github.io/site-portfolio/#trajetoria) · [Publicações](https://ppmend.github.io/site-portfolio/#publicacoes) · [Contato](https://ppmend.github.io/site-portfolio/#contato)

## Como explorar o site

- Use **EN/PT** para trocar de idioma. A escolha fica salva no navegador e determina a versão do currículo oferecida para download.
- Pressione `?` para abrir a legenda do fluxograma e `Esc` para fechar a legenda ou a galeria. A tabela de correntes no rodapé oferece uma alternativa em texto ao diagrama.
- As simulações começam quando entram na tela. Se o dispositivo estiver configurado para reduzir movimentos, use o botão de reprodução de cada figura.
- Ao abrir a página, o site tenta reproduzir a música ambiente a 11% do volume. Se o navegador bloquear a reprodução automática, o primeiro clique, toque ou uso do teclado libera o áudio. O botão de som no topo permite silenciar a faixa e mantém essa preferência nas próximas visitas.

## Executar localmente

O site usa HTML, CSS, JavaScript em módulos e SVG. Os arquivos publicados já estão prontos para uso. Como a página carrega os dados por `fetch`, abra o projeto por HTTP.

```sh
git clone https://github.com/ppmend/site-portfolio.git
cd site-portfolio
```

No Windows, inicie o servidor do projeto pelo PowerShell.

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\serve.ps1 -Port 8080
```

Em outros sistemas com Python 3, use o servidor da biblioteca padrão.

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Abra [a versão em português](http://127.0.0.1:8080/?lang=pt) ou [a versão em inglês](http://127.0.0.1:8080/?lang=en). Para encerrar o servidor, pressione `Ctrl+C` no terminal.

## Atualizar o conteúdo

Os seis arquivos principais ficam em [data/](data/) para português e em [data/en/](data/en/) para inglês. Ao editar um item, mantenha os mesmos identificadores e âncoras nas duas versões. Se um arquivo em inglês falhar ao carregar, a página busca o correspondente em português.

| Arquivo | Conteúdo |
| --- | --- |
| [profile.json](data/profile.json) | Apresentação, contatos, currículo e dados usados nos contadores |
| [areas.json](data/areas.json) | Fases do separador flash e três áreas de atuação |
| [timeline.json](data/timeline.json) | Experiências, datas, fotos e legendas |
| [projects.json](data/projects.json) | Projetos e posição na coluna. O campo `tray` conta os pratos a partir de zero, no topo |
| [publications.json](data/publications.json) | Trabalhos, links das fontes e quantidade de destaques em `lightCount` |
| [streams.json](data/streams.json) | Tabela do rodapé com a numeração das correntes do fluxograma |

Os textos dos controles, os rótulos de acessibilidade e a página 404 usam os dicionários em [data/i18n/](data/i18n/). O módulo [data-loader.js](js/data-loader.js) monta as seções. A geometria da planta fica em [pfd-hero.js](js/pfd-hero.js) e os símbolos em [symbols.js](js/symbols.js).

### Currículos e mídias

Os links de download usam o campo `cv` de cada perfil. Ao trocar os PDFs em [assets/docs/](assets/docs/), atualize também `Pedro-Paulo-CV-09-2026.pdf` com uma cópia da versão em português para preservar os links antigos. Confira o texto e os links internos dos PDFs antes de publicá-los.

<details>
<summary>Preparar imagens, vídeos e áudio a partir dos originais</summary>

Os originais em `reference/`, `assets-raw/` e `atualizacoes/` ficam fora do repositório. As etapas abaixo só são necessárias para gerar novas mídias com esses arquivos disponíveis.

1. Para recriar a imagem do desenho original no Windows, execute [rasterize-pfd.ps1](scripts/rasterize-pfd.ps1).
2. Confira o mapa de arquivos em [optimize-images.ps1](scripts/optimize-images.ps1) antes de executá-lo. O script recria os JPEGs e o manifesto de dimensões e cores em `assets/img/manifest.json`.
3. Para gerar as versões WebP, reinicie o servidor PowerShell com `-AllowWebpWrite`, abra o [conversor local](http://127.0.0.1:8080/scripts/to-webp.html) e selecione **Converter tudo**. Repita após recriar o manifesto.
4. Para atualizar a imagem de compartilhamento e os ícones, revise os textos em [make-og.ps1](scripts/make-og.ps1) antes de rodar o script.

Para recriar os vídeos e as prévias, use [prepare-media.ps1](scripts/prepare-media.ps1) com FFmpeg disponível no terminal. Acrescente `-IncludeAudio` para gerar também a faixa de música.

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\prepare-media.ps1 -IncludeAudio
```

</details>

## Testar

Mantenha o servidor na porta `8080`. Com Node.js, npm e Google Chrome instalados, abra outro terminal na raiz do projeto. O Playwright é necessário apenas para os testes.

```sh
npm install --no-save --no-package-lock playwright
node --test scripts/test-portfolio.cjs
```

A pasta `node_modules/` criada pelo npm é de uso local. Deixe-a fora dos commits.

A [suíte de integração](scripts/test-portfolio.cjs) verifica os dois idiomas, a navegação, os currículos, a galeria, as simulações e a página 404 em larguras de 320 a 1440 px. Dois testes específicos cobrem os casos em que o navegador permite ou bloqueia o áudio automático. Para salvar capturas na pasta temporária, defina `PORTFOLIO_SHOTS=1` antes da execução.

## Publicar

A cada envio para a branch `main`, o [GitHub Actions](https://github.com/ppmend/site-portfolio/actions/workflows/pages.yml) executa o [fluxo de publicação](.github/workflows/pages.yml) e atualiza o [GitHub Pages](https://ppmend.github.io/site-portfolio/). Mantenha em `assets/` apenas arquivos destinados ao público.

Se o endereço do site mudar, revise os links deste README e as URLs em `index.html`, `404.html`, `robots.txt` e `sitemap.xml`.

---

O desenho da planta foi baseado no processo de separação de monoclorobenzeno apresentado em *Process Design Principles*, de Seider, Seader e Lewin.
