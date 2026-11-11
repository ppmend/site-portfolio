/* =========================================================
   pfd-hero.js — PFD mestre (mesma topologia do esboço do Pedro)
   Um único modelo -> três renderizações: hero (completo, interativo),
   mini (menu fixo) e focus (a "câmera" de cada seção).
   Coordenadas: viewBox 0 0 1300 920 (proporção do desenho original).
   ========================================================= */
import {
  pipePath, terminal, shellTube, vesselV, vesselH, mixer, splitter,
  hxCircle, column, kettle, pump, streamFlag, label
} from './symbols.js';
import { t } from './i18n.js';

export const VB = { w: 1300, h: 920 };

export const SECTIONS = [
  { id: 'perfil', key: 'sec.perfil', name: 'Perfil' },
  { id: 'sobre', key: 'sec.sobre', name: 'Sobre mim' },
  { id: 'atuacao', key: 'sec.atuacao', name: 'Atuação' },
  { id: 'trajetoria', key: 'sec.trajetoria', name: 'Trajetória' },
  { id: 'projetos', key: 'sec.projetos', name: 'Projetos' },
  { id: 'publicacoes', key: 'sec.publicacoes', name: 'Publicações' },
  { id: 'contato', key: 'sec.contato', name: 'Contato' }
];

/** 15 pratos entre y=312 e y=632 */
export const TRAYS = Array.from({ length: 15 }, (_, i) => 312 + (i * 320) / 14);

const HOPS = [[675, 465], [893, 465], [986, 800]];

/* ---------- correntes de processo (números = tabela de correntes) ---------- */
export const STREAMS = [
  { n: 1, sec: 0, pts: [[67, 430], [135, 430]], flag: [101, 416] },
  { n: 2, sec: 1, pts: [[305, 430], [375, 430]], flag: [340, 416] },
  { n: 3, sec: 2, pts: [[417.5, 305], [417.5, 280], [537.5, 280]], flag: [478, 266] },
  { n: 4, sec: 2, pts: [[417.5, 555], [417.5, 600], [580, 600], [580, 485]], flag: [500, 614] },
  { n: 5, sec: 2, pts: [[580, 82], [580, 56], [688, 56]], flag: [634, 42] },
  { n: 6, sec: 2, pts: [[580, 345], [580, 445]], flag: [594, 395] },
  { n: 7, sec: 3, pts: [[615, 465], [722, 465]], flag: [648, 451] },
  { n: 8, sec: 3, pts: [[765, 437], [765, 401]], flag: [780, 420] },
  { n: 9, sec: 3, pts: [[855, 465], [932, 465]], flag: [914, 451] },
  { n: 10, sec: 4, pts: [[986, 275], [986, 187]], flag: [1001, 232] },
  { n: 11, sec: 5, pts: [[1011, 162], [1150, 162], [1150, 215]], flag: [1080, 148] },
  { n: 12, sec: 5, pts: [[1110, 300], [1040, 300]], flag: [1075, 286] },
  { n: 13, sec: 5, pts: [[1190, 300], [1233, 300]], flag: [1211, 286] },
  { n: 14, sec: 4, pts: [[986, 670], [986, 880], [1100, 880], [1100, 837]], flag: [1043, 866] },
  { n: 15, sec: 6, pts: [[1090, 763], [1090, 637], [1040, 637]], flag: [1105, 700] },
  { n: 16, sec: 6, pts: [[1025, 800], [915, 800]], flag: [1007, 786] },
  { n: 17, sec: 6, pts: [[871, 800], [795, 800]], flag: [833, 786] },
  { n: 18, sec: 6, pts: [[749, 780], [705, 780]], flag: [727, 798] },
  { n: 19, sec: 6, pts: [[725, 720], [725, 675], [817, 675]], flag: [772, 661] },
  { n: 20, sec: 6, pts: [[675, 720], [675, 124], [622.5, 124]], flag: [661, 300] }
];

/* ---------- utilidades ---------- */
const UTILS = [
  { kind: 'cw', pts: [[40, 30], [1255, 30]], arrow: false, header: true },
  { kind: 'cw', pts: [[986, 30], [986, 137]] },
  { kind: 'cw', pts: [[961, 162], [915, 162]] },
  { kind: 'cw', pts: [[835, 30], [835, 245], [893, 245], [893, 778]] },
  { kind: 'cw', pts: [[893, 822], [893, 880]] },
  { kind: 'steam', pts: [[170, 345], [170, 390]] },
  { kind: 'steam', pts: [[270, 470], [270, 520]] },
  { kind: 'steam', pts: [[1172, 745], [1172, 785]] },
  { kind: 'steam', pts: [[1182, 837], [1182, 877]] }
];

/* ---------- equipamentos ---------- */
const termLbl = (x, y, txt, anchor = 'middle') =>
  `<text class="lbl-en lbl-term" x="${x}" y="${y}" text-anchor="${anchor}">${txt}</text>`;

export const EQUIPMENT = [
  { id: 'FEED', sec: 0, pt: 'Alimentação (FEED)', hit: [38, 396, 34, 48],
    svg: () => terminal(55, 430, 'left'), lbl: () => termLbl(55, 408, 'FEED') },
  { id: 'E-101', sec: 1, pt: 'Trocador de calor de alimentação', hit: [130, 340, 180, 135],
    svg: () => shellTube(135, 390, 170, 80),
    lbl: () => label({ x: 185, y: 352, tag: 'E-101', en: 'HEATER', pt: 'trocador de alimentação' }) },
  { id: 'V-101', sec: 2, pt: 'Vaso flash', hit: [370, 300, 95, 260],
    svg: () => vesselV(375, 305, 85, 250, 30, { seams: true }) +
      `<path class="eq-d" d="M379,410 H400 L417,433"/>`,
    lbl: () => label({ x: 468, y: 398, tag: 'V-101', en: 'FLASH', pt: 'vaso flash' }) },
  { id: 'T-101', sec: 2, pt: 'Absorvedor recheado', hit: [532, 76, 96, 275],
    svg: () => vesselV(537.5, 82, 85, 263, 28) +
      [132, 172, 212].map((y, i) =>
        `<rect class="zone" data-zone="${i + 1}" x="539" y="${y}" width="82" height="40"/>
         <rect class="zone-fill" data-zone="${i + 1}" x="539" y="${y}" width="82" height="40"/>`).join('') +
      `<line class="eq-d" x1="537.5" y1="132" x2="622.5" y2="132"/>
       <line class="eq-dash" x1="537.5" y1="172" x2="622.5" y2="172"/>
       <line class="eq-dash" x1="537.5" y1="212" x2="622.5" y2="212"/>
       <line class="eq-d" x1="537.5" y1="252" x2="622.5" y2="252"/>
       <path class="eq-d" d="M552,124 H608 M558,124 v4 M572,124 v4 M588,124 v4 M602,124 v4"/>
       <g class="zone-num">${[152, 192, 232].map((y, i) => `<text x="630" y="${y + 4}">${i + 1}</text>`).join('')}</g>`,
    lbl: () => label({ x: 528, y: 160, anchor: 'end', tag: 'T-101', en: 'ABSORBER', pt: 'absorvedor recheado' }) },
  { id: 'HCl', sec: 2, pt: 'Gás de topo — HCl', hit: [686, 42, 30, 60],
    svg: () => terminal(700, 56, 'right'), lbl: () => termLbl(700, 88, 'HCl') },
  { id: 'M-101', sec: 3, pt: 'Misturador', hit: [540, 420, 80, 90],
    svg: () => mixer(545, 425, 70, 80),
    lbl: () => label({ x: 572, y: 525, anchor: 'end', tag: 'M-101', en: 'MIXER', pt: 'misturador' }) },
  { id: 'V-102', sec: 3, pt: 'Tratador (treater)', hit: [717, 380, 143, 120],
    svg: () => vesselH(722, 437, 133, 56),
    lbl: () => label({ x: 788, y: 518, anchor: 'middle', tag: 'V-102', en: 'TREATER', pt: 'tratador' }) +
      termLbl(765, 392, 'HCl') },
  { id: 'T-102', sec: 4, pt: 'Coluna de destilação', hit: [927, 270, 118, 405],
    svg: () => column(932, 275, 108, 395, 30, TRAYS),
    lbl: () => label({ x: 1082, y: 556, tag: 'T-102', en: 'DISTILLATION', pt: 'coluna de destilação' }) },
  { id: 'E-102', sec: 5, pt: 'Condensador', hit: [958, 134, 56, 56],
    svg: () => hxCircle(986, 162, 25),
    lbl: () => label({ x: 955, y: 118, anchor: 'end', tag: 'E-102', en: 'CONDENSER', pt: 'condensador' }) },
  { id: 'S-101', sec: 5, pt: 'Splitter de refluxo', hit: [1105, 208, 90, 98],
    svg: () => splitter(1150, 215, 300, 40),
    lbl: () => label({ x: 1170, y: 228, tag: 'S-101', en: 'SPLITTER', pt: 'divisor de refluxo' }) },
  { id: 'BENZENE', sec: 5, pt: 'Produto de topo — BENZENE', hit: [1230, 286, 32, 52],
    svg: () => terminal(1245, 300, 'right'), lbl: () => termLbl(1245, 332, 'BENZENE') },
  { id: 'E-103', sec: 6, pt: 'Refervedor tipo kettle', hit: [1020, 758, 190, 84],
    svg: () => kettle(),
    lbl: () => label({ x: 1212, y: 806, tag: 'E-103', en: 'REBOILER', pt: 'refervedor' }) },
  { id: 'E-104', sec: 6, pt: 'Resfriador', hit: [868, 775, 50, 50],
    svg: () => hxCircle(893, 800, 22),
    lbl: () => label({ x: 922, y: 755, tag: 'E-104', en: 'COOLER', pt: 'resfriador' }) },
  { id: 'P-101', sec: 6, pt: 'Bomba centrífuga', hit: [745, 775, 60, 60],
    svg: () => pump(775, 800, 20),
    lbl: () => label({ x: 775, y: 848, anchor: 'middle', tag: 'P-101', en: 'PUMP', pt: 'bomba' }) },
  { id: 'S-102', sec: 6, pt: 'Splitter de reciclo', hit: [655, 715, 100, 70],
    svg: () => splitter(705, 780, 720, 45),
    lbl: () => label({ x: 650, y: 742, anchor: 'end', tag: 'S-102', en: 'SPLITTER', pt: 'divisor de reciclo' }) },
  { id: 'MCB', sec: 6, pt: 'Produto de fundo — MCB', hit: [816, 640, 30, 50],
    svg: () => terminal(830, 675, 'right'), lbl: () => termLbl(830, 655, 'MCB') }
];

/* ordem de traçado (draw-on) = ordem do escoamento */
const DRAW_ORDER = [
  'FEED', 1, 'E-101', 2, 'V-101', 3, 4, 'T-101', 5, 'HCl', 6, 'M-101', 7, 'V-102', 8, 9,
  'T-102', 10, 'E-102', 11, 'S-101', 12, 13, 'BENZENE', 14, 'E-103', 15, 16, 'E-104', 17,
  'P-101', 18, 'S-102', 19, 'MCB', 20
];
const orderOf = (k) => DRAW_ORDER.indexOf(k);

/* ---------- efeitos por equipamento (só animam quando a seção está ativa) ---------- */
function fx() {
  const circles = (pts, cls, r = 2.6) =>
    pts.map(([x, y], i) => `<circle class="${cls}" cx="${x}" cy="${y}" r="${r}" style="--k:${i}"/>`).join('');
  const trayBubbles = TRAYS.map((ty, i) =>
    `<g class="tray-bub" data-tray="${i}">${circles([[952, ty - 5], [972, ty - 4], [992, ty - 6], [1012, ty - 4]], 'bub', 2.2)}</g>`).join('');
  return `
  <g class="fx fx-E-101">
    <path class="fx-heat" d="M67,430 H375"/>
    ${circles([[270, 480], [270, 480]], 'fall')}
  </g>
  <g class="fx fx-V-101">
    ${circles([[393, 405], [412, 418], [431, 402], [447, 416]], 'rise')}
    ${circles([[396, 452], [420, 462], [441, 448]], 'fall')}
  </g>
  <g class="fx fx-V-102">${circles([[765, 432], [765, 432], [765, 432]], 'vent', 2.4)}</g>
  <g class="fx fx-T-102">${trayBubbles}</g>
  <g class="fx fx-E-102">${circles([[1150, 168], [1150, 168]], 'drip', 2.4)}</g>`;
}

/* ---------- render ---------- */
/**
 * @param {object} o
 *  mode: 'hero' | 'mini' | 'focus'
 *  viewBox: string (default inteiro)
 *  focus: string[] ids de equipamento destacados
 *  focusSec: número da seção (destaca correntes)
 *  links: bool (equipamentos viram <a>)
 *  trayLinks: [{tray, href, label, id}]
 *  title, desc
 */
export function renderPFD(o = {}) {
  const mode = o.mode || 'hero';
  const vb = o.viewBox || `0 0 ${VB.w} ${VB.h}`;
  const focus = new Set(o.focus || []);
  const links = o.links !== false && mode !== 'focus';
  const labels = mode !== 'mini';
  const uid = o.uid || mode;

  const util = UTILS.map((u) => {
    const d = pipePath(u.pts);
    const mk = u.arrow === false ? '' : ` marker-end="url(#${u.kind === 'cw' ? 'arw-cw' : 'arw-steam'})"`;
    return `<path class="ln-${u.kind}${u.header ? ' ln-header' : ''}" d="${d}"${mk}/>`;
  }).join('');

  const utilLabels = labels ? `
    <text class="util-lbl" x="48" y="21">COOLING WATER — CW</text>
    <path class="ln-cw" d="M1252,22 l-6,16 M1259,22 l-6,16"/>
    <text class="util-lbl" x="998" y="96">CW</text>
    <text class="util-lbl" x="884" y="742" text-anchor="end">CW</text>
    <text class="util-lbl steam" x="164" y="366" text-anchor="end">STEAM</text>
    <text class="util-lbl steam" x="1172" y="738" text-anchor="middle">STEAM</text>` : '';

  const streams = STREAMS.map((s) => {
    const d = pipePath(s.pts, HOPS);
    const on = o.focusSec != null && s.sec === o.focusSec ? ' is-focus' : '';
    return `<g class="stream${on}" data-s="${s.n}" data-sec="${s.sec}" style="--i:${orderOf(s.n)}">
      <path class="ln-proc draw" pathLength="1" d="${d}" marker-end="url(#arw)"/>
      <path class="flow" d="${d}"/>
      ${labels ? streamFlag(s.flag[0], s.flag[1], s.n) : ''}
    </g>`;
  }).join('');

  const eqs = EQUIPMENT.map((e) => {
    const sec = SECTIONS[e.sec];
    const cls = `equip${focus.has(e.id) ? ' is-focus' : ''}`;
    const body = `<g class="${cls}" data-eq="${e.id}" data-sec="${e.sec}" style="--i:${orderOf(e.id)}">
      ${e.svg()}${labels ? e.lbl() : ''}</g>`;
    if (!links) return body;
    const [x, y, w, h] = e.hit;
    const aria = `${e.id === e.pt ? e.id : e.id + ' · ' + e.pt} — ${t('pfd.goto', 'ir para')} ${t(sec.key, sec.name)}`;
    return `<a class="eq-link" href="#${sec.id}" data-eq="${e.id}" data-sec="${e.sec}"
      aria-label="${aria}"${mode === 'mini' ? ' tabindex="-1"' : ''}>
      <rect class="hit" x="${x}" y="${y}" width="${w}" height="${h}"/>${body}</a>`;
  }).join('');

  const trays = (o.trayLinks || []).map((tl) => {
    const y = TRAYS[tl.tray];
    return `<a class="tray-link" href="${tl.href}" data-tray="${tl.tray}" data-proj="${tl.id}" aria-label="${tl.label}">
      <rect class="hit" x="928" y="${y - 11}" width="160" height="21"/>
      <g class="tray-flag"><path d="M1046,${y} h10 l5,-7 h22 v14 h-22 l-5,-7"/>
      <text x="1072" y="${y + 3.6}" text-anchor="middle">${tl.short}</text></g></a>`;
  }).join('');

  const redline = mode === 'hero' ? `
    <g class="redline" aria-hidden="true">
      <text x="22" y="318" transform="rotate(-5 22 318)">é aqui que eu entro</text>
      <path d="M52,330 C28,352 22,396 34,426" marker-end="url(#arw-hot)"/>
    </g>` : '';

  const role = (links || trays) ? 'group' : 'img';
  const tid = `pfd-t-${uid}`, did = `pfd-d-${uid}`;
  const title = o.title || 'PFD — Processo de separação do monoclorobenzeno (MCB)';
  const desc = o.desc || 'Fluxograma de processo: alimentação, trocador de calor, vaso flash, absorvedor recheado, misturador, tratador, coluna de destilação com condensador e refervedor, resfriador, bomba e splitters; utilidades de água de resfriamento e vapor.';

  return `<svg class="pfd pfd--${mode}" viewBox="${vb}" role="${role}" aria-labelledby="${tid} ${did}"
      ${mode === 'mini' ? 'aria-hidden="true" focusable="false"' : ''} xmlns="http://www.w3.org/2000/svg">
    <title id="${tid}">${title}</title><desc id="${did}">${desc}</desc>
    <g class="pfd-art">
      <g class="utils">${util}${utilLabels}</g>
      <g class="streams">${streams}</g>
      <g class="equipment">${eqs}</g>
      ${mode !== 'mini' ? fx() : ''}
      ${trays}
      ${redline}
    </g>
  </svg>`;
}

/* ---------- hero ---------- */
export function initHero() {
  const fig = document.querySelector('#hero-pfd');
  if (!fig) return;
  const holder = fig.querySelector('.pfd-holder');
  holder.insertAdjacentHTML('afterbegin', renderPFD({ mode: 'hero', uid: 'hero' }));
  const svg = holder.querySelector('svg.pfd');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!reduce) {
    svg.classList.add('is-drawing');
    const total = (DRAW_ORDER.length * 85 + 900);
    setTimeout(() => { svg.classList.remove('is-drawing'); svg.classList.add('is-live'); }, total);
  } else {
    svg.classList.add('is-static');
  }

  /* pausa animações fora da viewport */
  new IntersectionObserver(([en]) => svg.classList.toggle('is-paused', !en.isIntersecting))
    .observe(svg);

  /* tooltip */
  const tip = fig.querySelector('.pfd-tip');
  const show = (a) => {
    const e = EQUIPMENT.find((q) => q.id === a.dataset.eq);
    const sec = SECTIONS[e.sec];
    tip.innerHTML = `<b>${e.id}</b><span>${e.pt}</span><em>${t('pfd.goto', 'ir para')} ${t(sec.key, sec.name)} →</em>`;
    const r = a.getBoundingClientRect(), fr = fig.getBoundingClientRect();
    tip.style.left = `${Math.min(fr.width - 230, Math.max(8, r.left - fr.left + r.width / 2 - 110))}px`;
    tip.style.top = `${r.top - fr.top - 12}px`;
    tip.hidden = false;
  };
  const hide = () => { tip.hidden = true; };
  svg.querySelectorAll('.eq-link').forEach((a) => {
    a.addEventListener('pointerenter', () => show(a));
    a.addEventListener('pointerleave', hide);
    a.addEventListener('focus', () => show(a));
    a.addEventListener('blur', hide);
  });

  /* "Ver como foi desenhado": esboço + cross-fade para o original */
  const btn = document.querySelector('#btn-sketch');
  btn?.addEventListener('click', () => {
    const on = btn.getAttribute('aria-pressed') !== 'true';
    btn.setAttribute('aria-pressed', String(on));
    fig.classList.toggle('show-original', on);
    const img = fig.querySelector('.pfd-original');
    if (on && img && !img.src) img.src = img.dataset.src;
  });
}
