/* =========================================================
   data-loader.js — carrega /data/*.json, valida e renderiza as seções.
   Todo o conteúdo editável vive em /data; o layout não precisa ser tocado.
   ========================================================= */
import { L, t, getLang } from './i18n.js';
import { renderPFD, TRAYS } from './pfd-hero.js';
import * as S from './symbols.js';

const FILES = ['profile', 'areas', 'timeline', 'projects', 'publications', 'streams'];

/* campos obrigatórios por arquivo (validação simples; falha graciosa) */
const SCHEMA = {
  profile: ['name', 'shortName', 'contacts', 'about', 'nameplate'],
  areas: ['flash', 'areas'],
  timeline: ['items'],
  projects: ['items'],
  publications: ['items'],
  streams: ['items']
};

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

async function getJSON(path) {
  const r = await fetch(path, { cache: 'no-cache' });
  if (!r.ok) throw new Error(`${path}: HTTP ${r.status}`);
  return r.json();
}

export async function loadData() {
  const out = {};
  await Promise.all(FILES.map(async (f) => {
    try {
      const lang = getLang();
      let d = null;
      if (lang !== 'pt') { try { d = await getJSON(`data/${lang}/${f}.json`); } catch { d = null; } }
      d = d || await getJSON(`data/${f}.json`);
      const missing = SCHEMA[f].filter((k) => d[k] == null);
      if (missing.length) console.warn(`[data] ${f}.json sem campos obrigatórios:`, missing);
      out[f] = d;
    } catch (e) {
      console.warn(`[data] falha ao carregar ${f}.json`, e);
      out[f] = null;
    }
  }));
  try { out.manifest = await getJSON('assets/img/manifest.json'); } catch { out.manifest = {}; }
  return out;
}

/* ---------- imagens ---------- */
let MAN = {};
let figN = 0;

function pic(name, alt, { sizes = '(min-width: 1100px) 33vw, 92vw', eager = false, cls = '' } = {}) {
  const m = MAN[name] || {};
  const w = m.smw || m.w || 800, h = m.smh || m.h || 600;
  const base = `assets/img/${name}`;
  const webp = MAN._webp ? `<source type="image/webp" srcset="${base}-sm.webp ${m.smw || 800}w, ${base}.webp ${m.w || 1600}w" sizes="${sizes}">` : '';
  return `<picture class="${cls}">${webp}<img src="${base}-sm.jpg" srcset="${base}-sm.jpg ${m.smw || 800}w, ${base}.jpg ${m.w || 1600}w"
    sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"
    style="background-color:${m.color || '#e9e6dc'}"></picture>`;
}

/** Figuras numeradas na ordem de leitura, incluindo simulações em loop. */
function photo(p, group, { sizes } = {}) {
  const cap = `Fig. ${++figN} — ${L(p.caption)}`;
  const alt = L(p.alt);
  const clip = p.video && getLang() === 'en' && p.video !== 'aletas' ? `${p.video}-en` : p.video;
  const full = p.video ? `assets/video/${clip}.mp4` : `assets/img/${p.img}.jpg`;
  const labels = p.labels ? `<span class="chart-labels" aria-hidden="true" style="background-image:url(assets/svg/${p.labels}.svg)"></span>` : '';
  const content = p.video
    ? `<video muted loop playsinline preload="none" width="${p.width}" height="${p.height}" poster="assets/video/${clip}.jpg" aria-label="${esc(alt)}"></video>`
    : pic(p.img, alt, { sizes });
  return `<figure class="ph">
    <button type="button" class="ph-btn" data-lb="${group}" data-full="${full}" data-cap="${esc(cap)}" aria-haspopup="dialog" aria-label="${esc(alt)}">
        ${content}${labels}<span class="ph-zoom" aria-hidden="true">⤢</span>
    </button>
    <figcaption>${p.video ? `<button type="button" class="motion-btn" aria-label="${t('ui.play', 'Reproduzir animação')}"><span aria-hidden="true">▶</span></button>` : ''}${esc(cap)}</figcaption></figure>`;
}

/* ---------- câmeras (recortes do PFD mestre) ---------- */
export const CAMS = {
  sobre: { vb: '20 300 460 260', focus: ['FEED', 'E-101'], sec: 1, title: 'Detalhe do PFD: alimentação e trocador de calor E-101' },
  atuacao: { vb: '360 22 362 618', focus: ['V-101', 'T-101', 'HCl'], sec: 2, title: 'Detalhe do PFD: vaso flash V-101 e absorvedor recheado T-101 com três zonas de recheio' },
  trajetoria: { vb: '505 375 440 240', focus: ['M-101', 'V-102'], sec: 3, title: 'Detalhe do PFD: misturador M-101 e tratador V-102' },
  projetos: { vb: '895 252 294 440', focus: ['T-102'], sec: 4, title: 'Detalhe do PFD: coluna de destilação T-102; cada prato destacado é um projeto' },
  publicacoes: { vb: '880 40 410 302', focus: ['E-102', 'S-101', 'BENZENE'], sec: 5, title: 'Detalhe do PFD: condensador E-102, splitter S-101 e produto de topo BENZENE' },
  contato: { vb: '620 630 670 265', focus: ['E-103', 'E-104', 'P-101', 'S-102', 'MCB'], sec: 6, title: 'Detalhe do PFD: refervedor, resfriador, bomba, splitter e produto de fundo MCB' }
};

function renderCams(D) {
  document.querySelectorAll('.cam[data-cam]').forEach((el) => {
    const c = CAMS[el.dataset.cam];
    if (!c) return;
    let trayLinks;
    if (el.dataset.cam === 'projetos' && D.projects) {
      trayLinks = D.projects.items.map((p) => ({ tray: p.tray, href: `#${p.id}`, id: p.id, short: p.short, label: `${p.short} · ${L(p.title)}` }));
      const inv = D.projects.invite;
      if (inv) trayLinks.push({ tray: inv.tray, href: inv.href, id: 'invite', short: inv.short, label: L(inv.title) });
    }
    el.innerHTML = `<div class="cam-frame"><span class="cam-rec" aria-hidden="true">CAM ${String(c.sec).padStart(2, '0')} · ${c.focus.join(' / ')}</span>
      ${renderPFD({ mode: 'focus', uid: `cam-${el.dataset.cam}`, viewBox: c.vb, focus: c.focus, focusSec: c.sec, trayLinks, title: t(`cam.${el.dataset.cam}`, c.title), desc: t('cam.desc', 'Recorte do fluxograma de processo mestre.') })}</div>`;
  });
}

/* ---------- contadores derivados dos dados ---------- */
function renderCounters(D) {
  const el = document.querySelector('#counters');
  if (!el) return;
  const starts = (D.timeline?.items || []).map((i) => i.start).filter(Boolean).sort();
  // Conta os anos civis de atuação, incluindo o primeiro e o atual.
  const years = starts.length ? new Date().getFullYear() - Number(starts[0].slice(0, 4)) + 1 : 0;
  const rows = [
    ['FI-01', t('cnt.projects', 'projetos'), D.projects?.items.length],
    ['FI-02', t('cnt.pubs', 'publicações'), D.publications?.items.length],
    ['FI-03', t('cnt.teams', 'laboratórios e equipes'), D.timeline?.items.filter((i) => i.countsAsTeam).length],
    ['TI-04', t('cnt.years', 'anos de atuação contínua'), years],
    ['FI-05', t('cnt.events', 'eventos organizados'), D.profile?.eventsOrganized?.length]
  ].filter((r) => r[2] != null);
  el.innerHTML = rows.map(([tag, k, v]) =>
    `<div class="cnt"><dt><span class="inst" aria-hidden="true">${tag}</span>${esc(k)}</dt><dd>${String(v).padStart(2, '0')}</dd></div>`).join('');
}

/* ---------- seções ---------- */
function renderSobre(P) {
  document.querySelectorAll('a[download]').forEach((link) => { link.href = P.cv; });
  document.querySelector('#about-text').innerHTML = (P.about || []).map((p) => `<p>${esc(L(p))}</p>`).join('');
  document.querySelector('#nameplate').innerHTML = (P.nameplate || []).map(([k, v]) =>
    `<div><dt>${esc(L(k))}</dt><dd>${esc(L(v))}</dd></div>`).join('');
  document.querySelector('#portrait').innerHTML = `<button type="button" class="ph-btn" data-lb="perfil" data-full="assets/img/perfil.jpg" data-cap="${esc(P.shortName)}" aria-haspopup="dialog">
    ${pic('perfil', t('sobre.portrait', 'Pedro Paulo de camisa branca e óculos, ao lado do pôster que apresentou na SEMAT.'), { sizes: '(min-width: 800px) 430px, 80vw' })}</button>`;
}

function renderAtuacao(A) {
  const f = A.flash;
  document.querySelector('#flash').innerHTML = `
    <p class="flash-intro">${esc(L(f.intro))}</p>
    <div class="phases">
      <div class="phase phase--vapor"><p class="phase-h"><span class="phase-arrow" aria-hidden="true">↑</span>${esc(L(f.vapor.title))}</p>
        <ul>${f.vapor.items.map((i) => `<li>${esc(L(i))}</li>`).join('')}</ul></div>
      <div class="phase phase--liquid"><p class="phase-h"><span class="phase-arrow" aria-hidden="true">↓</span>${esc(L(f.liquid.title))}</p>
        <ul>${f.liquid.items.map((i) => `<li>${esc(L(i))}</li>`).join('')}</ul></div>
    </div>`;
  document.querySelector('#areas').innerHTML = A.areas.map((a) => `
    <article class="area" id="area-${a.id}" data-zone="${a.zone}">
      <p class="area-zone"><span class="zone-chip">${t('ui.zone', 'Zona')} ${a.zone}</span> T-101 · ${t('ui.packing', 'leito recheado')}</p>
      <h3>${esc(L(a.title))}</h3>
      ${a.text ? `<p>${esc(L(a.text))}</p>` : ''}
      <ul class="instr" aria-label="${t('ui.tools', 'Ferramentas')}">${a.tools.map((x) => `<li>${esc(L(x))}</li>`).join('')}</ul>
      ${a.evidence?.length ? `<p class="evidence"><span>${t('ui.evidence', 'Evidência')}:</span> ${a.evidence.map((e) => `<a href="${e.href}">${esc(L(e.label))}</a>`).join(' · ')}</p>` : ''}
      ${a.photos?.length ? `<div class="sheet sheet--2">${a.photos.map((p) => photo(p, `area-${a.id}`, { sizes: '(min-width: 1100px) 22vw, 46vw' })).join('')}</div>` : ''}
    </article>`).join('');
}

function renderTimeline(T) {
  document.querySelector('#timeline-intro').textContent = L(T.intro) || '';
  document.querySelector('#timeline').innerHTML = T.items.map((it, i) => {
    const pid = `${it.id}-body`;
    const nPh = it.photos?.length || 0;
    return `<li class="tl-item" id="${it.id}">
      <button type="button" class="valve-btn" aria-expanded="true" aria-controls="${pid}"
        title="FV-${101 + i} · ${t('ui.toggle', 'abre/fecha')}" aria-label="FV-${101 + i} · ${t('ui.valve', 'abre/fecha detalhes de')} ${esc(L(it.org))}">
        <svg viewBox="-12 -10 24 20" aria-hidden="true">${S.valve(0, 0, 9)}</svg>
      </button>
      <p class="tl-period"><span class="tl-fv">FV-${101 + i}</span>${esc(L(it.period))}</p>
      <h3 class="tl-org">${esc(L(it.org))}</h3>
      <p class="tl-role">${esc(L(it.role))}</p>
      <div class="tl-body" id="${pid}">
        <ul class="tl-points">${it.points.map((p) => `<li>${esc(L(p))}</li>`).join('')}</ul>
        ${nPh ? `<div class="sheet sheet--${Math.min(nPh, 4)}">${it.photos.map((p) => photo(p, it.id, { sizes: nPh > 2 ? '(min-width: 1100px) 16vw, 46vw' : '(min-width: 1100px) 28vw, 92vw' })).join('')}</div>` : ''}
      </div>
    </li>`;
  }).join('');
  const a = T.also;
  if (a) {
    document.querySelector('#also').innerHTML = `<p class="also-h">${esc(L(a.title))}</p>
      <div class="also-grid"><ul>${a.points.map((p) => `<li>${esc(L(p))}</li>`).join('')}</ul>
      ${a.photos?.length ? `<div class="sheet sheet--1">${a.photos.map((p) => photo(p, 'also', { sizes: '(min-width: 1100px) 22vw, 92vw' })).join('')}</div>` : ''}</div>`;
  }
}

function renderProjects(Pj) {
  document.querySelector('#projects-intro').textContent = L(Pj.intro) || '';
  const inv = Pj.invite;
  const invite = inv ? `<article class="proj proj--invite" data-proj="invite" data-tray="${inv.tray}">
      <p class="proj-tray">${t('ui.tray', 'Prato')} ${inv.tray + 1} · ${t('ui.top', 'topo')}</p>
      <h3>${esc(L(inv.title))}</h3><p>${esc(L(inv.text))} <a href="${inv.href}">${t('ui.talk', 'Vamos conversar')} →</a></p></article>` : '';
  document.querySelector('#projects').innerHTML = invite + Pj.items.map((p) => `
    <article class="proj" id="${p.id}" data-proj="${p.id}" data-tray="${p.tray}" tabindex="-1">
      <p class="proj-tray"><span class="proj-short">${p.short}</span>${t('ui.tray', 'Prato')} ${p.tray + 1} ${t('ui.of', 'de')} ${TRAYS.length} · ${esc(L(p.year))}</p>
      <h3>${esc(L(p.title))}</h3>
      <p class="proj-where">${esc(L(p.where))}</p>
      <dl class="proj-spec">
        <div><dt>${t('ui.problem', 'Problema')}</dt><dd>${esc(L(p.problem))}</dd></div>
        <div><dt>${t('ui.approach', 'Abordagem')}</dt><dd>${esc(L(p.approach))}</dd></div>
        <div><dt>${t('ui.tools', 'Ferramentas')}</dt><dd><ul class="instr">${p.tools.map((x) => `<li>${esc(L(x))}</li>`).join('')}</ul></dd></div>
        <div><dt>${t('ui.result', 'Resultado')}</dt><dd>${esc(L(p.result))}</dd></div>
      </dl>
      ${p.images?.length ? `<div class="sheet sheet--${Math.min(p.images.length, 3)}">${p.images.map((im) => photo(im, p.id, { sizes: '(min-width: 900px) 48vw, 92vw' })).join('')}</div>` : ''}
    </article>`).join('');
}

function renderPubs(Pb, P) {
  document.querySelector('#pubs-intro').textContent = L(Pb.intro) || '';
  const n = Pb.lightCount || 3;
  const item = (p) => `<li class="pub" value="${p.rank}">
      <span class="pub-n" aria-hidden="true">${String(p.rank).padStart(2, '0')}</span>
      <a class="pub-t" href="${esc(p.href)}" target="_blank" rel="noopener noreferrer">${esc(L(p.title))} <span aria-hidden="true">↗</span><span class="sr-only"> ${t('ui.newTab', '(abre em outra guia)')}</span></a>
      <span class="pub-m">${p.authors ? `${esc(p.authors)} · ` : ''}<i>${esc(L(p.venue))}</i>${p.place ? `, ${esc(p.place)}` : ''}${p.year ? ` · ${p.year}` : ''}</span>
      <span class="pub-chips"><span class="chip ${L(p.role) === t('ui.firstAuthor', '1º autor') ? 'chip--first' : ''}">${esc(L(p.role))}</span>${p.note ? `<span class="chip chip--award">${esc(L(p.note))}</span>` : ''}<span class="chip chip--tag">${esc(L(p.tag))}</span></span>
    </li>`;
  const light = Pb.items.slice(0, n), heavy = Pb.items.slice(n);
  const c = P?.contacts || {};
  document.querySelector('#pubs').innerHTML = `
    <p class="pubs-h"><span class="tag">BENZENE</span> ${t('ui.light', 'Fração leve')} — ${t('ui.top3', 'as mais relevantes para a meta')}</p>
    <ol class="pub-list pub-list--light">${light.map(item).join('')}</ol>
    ${heavy.length ? `<details class="pub-more"><summary>${t('ui.more', 'Ver mais')} (${heavy.length})</summary>
      <ol class="pub-list" start="${n + 1}">${heavy.map(item).join('')}</ol></details>` : ''}
    <p class="pubs-links">${t('ui.fullList', 'Lista completa')}: <a href="${c.lattes}" target="_blank" rel="noopener noreferrer">Lattes</a> · <a href="${c.linkedinPublications}" target="_blank" rel="noopener noreferrer">LinkedIn</a> · <a href="${c.orcid}" target="_blank" rel="noopener noreferrer">ORCID</a></p>`;
  if (P?.awards?.length) {
    document.querySelector('#awards').innerHTML = `<p class="awards-h">${t('ui.awards', 'Prêmios')}</p><ul>${P.awards.map((a) => `<li>${esc(L(a))}</li>`).join('')}</ul>`;
  }
}

function renderContact() {
  document.querySelector('#contact-photo').innerHTML = `<button type="button" class="ph-btn" data-lb="contato" data-full="assets/img/contato-formula-sae.jpg" data-cap="${esc(document.querySelector('#contact-photo-cap').textContent)}" aria-haspopup="dialog">
    ${pic('contato-formula-sae', t('contato.photo', 'Pedro com a camiseta da equipe em frente ao painel da Fórmula SAE Brasil 2026.'), { sizes: '(min-width: 980px) 44vw, 92vw' })}</button>`;
}

/* ---------- rodapé: legenda, correntes, balanço ---------- */
const LEGEND = [
  ['term', 'FEED / HCl / BENZENE / MCB', 'Terminal de corrente (meio preenchido)', '-20 -16 40 32', S.terminal(0, 0, 'right', 11)],
  ['e101', 'E-101', 'Trocador casco-e-tubos', '125 380 190 100', S.shellTube(135, 390, 170, 80)],
  ['hx', 'E-102 · E-104', 'Trocador (condensador, resfriador)', '-30 -30 60 60', S.hxCircle(0, 0, 24)],
  ['flash', 'V-101', 'Vaso flash com defletor', '365 295 105 270', S.vesselV(375, 305, 85, 250, 30, { seams: true }) + '<path class="eq-d" d="M379,410 H400 L417,433"/>'],
  ['abs', 'T-101', 'Absorvedor de leito recheado', '527 72 105 283', S.vesselV(537.5, 82, 85, 263, 28) + '<rect x="539" y="132" width="82" height="120" fill="url(#hatch)"/>'],
  ['mix', 'M-101', 'Misturador', '535 415 90 100', S.mixer(545, 425, 70, 80)],
  ['trt', 'V-102', 'Tratador (vaso horizontal)', '712 427 153 76', S.vesselH(722, 437, 133, 56)],
  ['col', 'T-102', 'Coluna de pratos', '922 265 128 415', S.column(932, 275, 108, 395, 30, TRAYS)],
  ['spl', 'S-101 · S-102', 'Splitter', '-50 -10 100 100', S.splitter(0, 0, 80, 44)],
  ['ket', 'E-103', 'Refervedor tipo kettle', '1015 753 200 94', S.kettle()],
  ['pmp', 'P-101', 'Bomba centrífuga', '-32 -30 64 64', S.pump(0, 0, 20)],
  ['vlv', 'FV', 'Válvula', '-14 -10 28 20', S.valve(0, 0, 10)]
];
const LINES = [
  ['ln-proc', 'Linha de processo'],
  ['ln-cw', 'Água de resfriamento (CW)'],
  ['ln-steam', 'Vapor de aquecimento (STEAM)']
];

function legendHTML() {
  const sy = LEGEND.map(([key, tag, name, vb, svg]) => `<li><svg viewBox="${vb}" aria-hidden="true" class="lg-svg">${svg}</svg>
    <span><b>${tag}</b>${esc(t(`legend.${key}`, name))}</span></li>`).join('');
  const ln = LINES.map(([cls, name]) => `<li><svg viewBox="0 0 60 12" aria-hidden="true" class="lg-ln"><path class="${cls}" d="M2,6 H50" marker-end="url(#${cls === 'ln-proc' ? 'arw' : cls === 'ln-cw' ? 'arw-cw' : 'arw-steam'})"/></svg><span>${t(`legend.${cls}`, name)}</span></li>`).join('');
  const extra = `<li><svg viewBox="0 0 60 24" aria-hidden="true" class="lg-ln"><path class="ln-proc" d="M2,16 H23 A7,7 0 0 1 37,16 H58"/><path class="ln-cw" d="M30,0 V24"/></svg><span>${t('legend.hop', 'Cruzamento sem conexão (line hop)')}</span></li>
    <li><svg viewBox="-12 -12 24 24" aria-hidden="true" class="lg-ln lg-sq">${S.streamFlag(0, 0, 7)}</svg><span>${t('legend.flag', 'Número de corrente')}</span></li>`;
  return `<ul class="lg-sym">${sy}</ul><ul class="lg-lines">${ln}${extra}</ul>`;
}

function renderFooter(D) {
  const lg = legendHTML();
  document.querySelector('#legend').innerHTML = lg;
  document.querySelector('#legend-dialog-body').innerHTML = lg;
  if (D.streams) {
    document.querySelector('#streams-table').innerHTML = `
      <caption class="sr-only">${t('footer.streams', 'Tabela de correntes')}: ${t('footer.streamsCap', 'número, origem, destino e o que cada corrente carrega')}</caption>
      <thead><tr><th scope="col">${t('tbl.n', 'Corrente')}</th><th scope="col">${t('tbl.from', 'De → Para')}</th><th scope="col">${t('tbl.what', 'O que carrega')}</th></tr></thead>
      <tbody>${D.streams.items.map((s) => `<tr><td><span class="sflag-html">${s.n}</span></td>
        <td class="mono">${esc(s.from)} → ${esc(s.to)}</td><td><a href="${s.href}">${esc(L(s.carries))}</a></td></tr>`).join('')}</tbody>`;
  }
  const b = D.profile?.balance;
  if (b) {
    document.querySelector('#balance').innerHTML = `<span class="bal-eq">${t('bal.eq', 'ENTRADA = SAÍDA + ACÚMULO')}</span>
      <span><b>${t('bal.in', 'Entrou')}:</b> ${esc(L(b.in))}</span>
      <span><b>${t('bal.out', 'Saiu')}:</b> ${esc(L(b.out))}</span>
      <span><b>${t('bal.acc', 'Acúmulo')}:</b> ${esc(L(b.acc))}</span>`;
  }
}

/* ---------- orquestra ---------- */
export function renderAll(D) {
  MAN = D.manifest || {};
  figN = 0;
  if (D.profile) renderCounters(D);
  renderCams(D);
  if (D.profile) renderSobre(D.profile);
  if (D.areas) renderAtuacao(D.areas);
  if (D.timeline) renderTimeline(D.timeline);
  if (D.projects) renderProjects(D.projects);
  if (D.publications) renderPubs(D.publications, D.profile);
  renderContact();
  renderFooter(D);
}
