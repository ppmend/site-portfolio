/* =========================================================
   symbols.js — biblioteca de símbolos de PFD (estilo Seider/Seader/Lewin),
   desenhados a partir do esboço à mão do Pedro. Todas as funções devolvem
   markup SVG (string) em coordenadas absolutas do PFD mestre.
   ========================================================= */

const n = (v) => Math.round(v * 100) / 100;

/** Linha com "line hops" (semicírculos) nos trechos horizontais. pts = [[x,y],...] */
export function pipePath(pts, hops = []) {
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    if (y0 === y1) {
      const dir = Math.sign(x1 - x0);
      const hs = hops
        .filter(([hx, hy]) => hy === y0 && (hx - x0) * dir > 0 && (x1 - hx) * dir > 0)
        .sort((a, b) => (a[0] - b[0]) * dir);
      const R = 7;
      for (const [hx] of hs) {
        d += ` H${hx - R * dir} A${R},${R} 0 0 ${dir > 0 ? 1 : 0} ${hx + R * dir},${y0}`;
      }
      d += ` H${x1}`;
    } else if (x0 === x1) {
      d += ` V${y1}`;
    } else {
      d += ` L${x1},${y1}`;
    }
  }
  return d;
}

/** defs globais: setas, hachuras, gradiente térmico, filtro "esboço" */
export function defs() {
  const arrow = (id, cls) =>
    `<marker id="${id}" viewBox="0 0 10 10" refX="9.5" refY="5" markerWidth="11" markerHeight="11"
      markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path class="${cls}" d="M0,1.2 L10,5 L0,8.8 Z"/></marker>`;
  return `
  <defs>
    ${arrow('arw', 'mk-ink')}
    ${arrow('arw-cw', 'mk-cw')}
    ${arrow('arw-steam', 'mk-steam')}
    ${arrow('arw-acc', 'mk-acc')}
    ${arrow('arw-hot', 'mk-hot')}
    <pattern id="hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="9" class="hatch-line"/>
    </pattern>
    <pattern id="hatch-acc" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="6" height="6" class="hatch-acc-bg"/>
      <line x1="0" y1="0" x2="0" y2="6" class="hatch-acc-line"/>
    </pattern>
    <linearGradient id="g-heat" gradientUnits="userSpaceOnUse" x1="68" y1="0" x2="375" y2="0">
      <stop offset="0" stop-color="#2F6FD0"/>
      <stop offset=".45" stop-color="#2F6FD0"/>
      <stop offset=".75" stop-color="#C2410C"/>
      <stop offset="1" stop-color="#C2410C"/>
    </linearGradient>
    <filter id="f-sketch" x="-2%" y="-2%" width="104%" height="104%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" result="t"/>
      <feDisplacementMap in="SourceGraphic" in2="t" scale="3.2" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>`;
}

/* ---------- equipamentos ---------- */

/** Terminal meio-preenchido ("D"), como no desenho. filled = lado pintado */
export function terminal(cx, cy, filled = 'right', r = 12) {
  const sweep = filled === 'right' ? 1 : 0;
  return `<circle class="eq draw" pathLength="1" cx="${cx}" cy="${cy}" r="${r}"/>
    <path class="term-fill" d="M${cx},${cy - r} A${r},${r} 0 0 ${sweep} ${cx},${cy + r} Z"/>`;
}

/** Trocador casco-e-tubos horizontal (E-101) */
export function shellTube(x, y, w, h, cap = 22) {
  let tubes = '';
  const nT = 6;
  for (let i = 0; i < nT; i++) {
    const ty = n(y + 10 + (i * (h - 20)) / (nT - 1));
    tubes += `<line class="eq-d" x1="${x + cap}" y1="${ty}" x2="${x + w - cap}" y2="${ty}"/>`;
  }
  return `<rect class="eq draw" pathLength="1" x="${x}" y="${y}" width="${w}" height="${h}"/>
    <line class="eq-d" x1="${x + cap}" y1="${y}" x2="${x + cap}" y2="${y + h}"/>
    <line class="eq-d" x1="${x + w - cap}" y1="${y}" x2="${x + w - cap}" y2="${y + h}"/>
    ${tubes}`;
}

/** Vaso vertical com cabeças elípticas */
export function vesselV(x, y, w, h, ry, { seams = false } = {}) {
  const rx = w / 2;
  const d = `M${x},${y + ry} A${rx},${ry} 0 0 1 ${x + w},${y + ry} V${y + h - ry} A${rx},${ry} 0 0 1 ${x},${y + h - ry} Z`;
  const s = seams
    ? `<line class="eq-dash" x1="${x}" y1="${y + ry}" x2="${x + w}" y2="${y + ry}"/>
       <line class="eq-dash" x1="${x}" y1="${y + h - ry}" x2="${x + w}" y2="${y + h - ry}"/>`
    : '';
  return `<path class="eq draw" pathLength="1" d="${d}"/>${s}`;
}

/** Vaso horizontal tipo cápsula (treater) */
export function vesselH(x, y, w, h) {
  const r = h / 2;
  return `<rect class="eq draw" pathLength="1" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" ry="${r}"/>`;
}

/** Misturador: triângulo apontando para a direita */
export function mixer(x, y, w, h) {
  return `<path class="eq draw" pathLength="1" d="M${x},${y} L${x + w},${y + h / 2} L${x},${y + h} Z"/>`;
}

/** Splitter: triângulo ▲ (up) ou ▼ (down). (cx, apexY) e base em baseY */
export function splitter(cx, apexY, baseY, half) {
  return `<path class="eq draw" pathLength="1" d="M${cx},${apexY} L${cx + half},${baseY} L${cx - half},${baseY} Z"/>`;
}

/** Trocador "círculo com zigue-zague" (condensador, resfriador) */
export function hxCircle(cx, cy, r) {
  const p = [[.5, -.86], [-.32, -.08], [.32, .08], [-.5, .86]]
    .map(([a, b]) => `${n(cx + a * r)},${n(cy + b * r)}`).join(' L');
  return `<circle class="eq draw" pathLength="1" cx="${cx}" cy="${cy}" r="${r}"/>
    <path class="eq-d" d="M${p}"/>`;
}

/** Coluna de pratos */
export function column(x, y, w, h, ry, trayYs) {
  const body = vesselV(x, y, w, h, ry);
  const trays = trayYs
    .map((ty, i) => `<line class="tray" data-tray="${i}" x1="${x}" y1="${n(ty)}" x2="${x + w}" y2="${n(ty)}"/>`)
    .join('');
  return body + trays;
}

/** Refervedor tipo kettle com feixe em U e vertedouro */
export function kettle() {
  return `<path class="eq draw" pathLength="1" d="M1050,763 H1108 L1132,785 H1192 A12,26 0 0 1 1192,837 H1050 A25,37 0 0 1 1050,763 Z"/>
    <line class="eq-d" x1="1150" y1="785" x2="1150" y2="837"/>
    <path class="eq-d" d="M1150,794 H1082 A5,5 0 0 0 1082,804 H1150 M1150,813 H1082 A5,5 0 0 0 1082,823 H1150"/>
    <line class="eq-d" x1="1066" y1="837" x2="1066" y2="790"/>
    <line class="eq-dash" x1="1028" y1="788" x2="1066" y2="788"/>`;
}

/** Bomba centrífuga: carcaça, bocal de descarga tangente (topo, para a esquerda), base, rotor */
export function pump(cx, cy, r) {
  return `<circle class="eq draw" pathLength="1" cx="${cx}" cy="${cy}" r="${r}"/>
    <path class="eq-d" d="M${cx},${cy - r} H${cx - r - 6} V${cy - r + 9} H${n(cx - r * .93)}"/>
    <path class="eq-d" d="M${n(cx - r * .7)},${n(cy + r * .72)} L${cx - r - 6},${cy + r + 9} H${cx + r + 6} L${n(cx + r * .7)},${n(cy + r * .72)}"/>
    <g class="impeller" style="transform-origin:${cx}px ${cy}px">
      <circle class="eq-d" cx="${cx}" cy="${cy}" r="3.2"/>
      <path class="eq-d" d="M${cx},${cy - 4} Q${cx + 9},${cy - 9} ${cx + 12},${cy - 4} M${cx + 4},${cy + 2} Q${cx + 2},${cy + 12} ${cx - 3},${cy + 13} M${cx - 4},${cy} Q${cx - 12},${cy - 2} ${cx - 12},${cy - 9}"/>
    </g>`;
}

/** Válvula (gravata-borboleta), horizontal, centrada em (cx, cy) */
export function valve(cx, cy, s = 8) {
  return `<path class="valve" d="M${cx - s},${cy - s * .7} L${cx + s},${cy + s * .7} V${cy - s * .7} L${cx - s},${cy + s * .7} Z"/>`;
}

/** Losango com número de corrente */
export function streamFlag(x, y, num) {
  const s = num >= 10 ? 10.5 : 9;
  return `<g class="sflag"><path d="M${x},${y - s} L${x + s},${y} L${x},${y + s} L${x - s},${y} Z"/>
    <text x="${x}" y="${y + 3.4}" text-anchor="middle">${num}</text></g>`;
}

/** Rótulo de equipamento: tag em caixa + nome do desenho (EN) + nome em português */
export function label({ x, y, anchor = 'start', tag, en, pt }) {
  const tagW = tag.length * 6.6 + 8;
  const tx = anchor === 'end' ? x - tagW : anchor === 'middle' ? x - tagW / 2 : x;
  return `<g class="lbl">
    <rect class="lbl-tagbox" x="${n(tx)}" y="${y - 10}" width="${n(tagW)}" height="14"/>
    <text class="lbl-tag" x="${n(tx + tagW / 2)}" y="${y + 0.5}" text-anchor="middle">${tag}</text>
    <text class="lbl-en" x="${x}" y="${y + 17}" text-anchor="${anchor}">${en}</text>
    ${pt ? `<text class="lbl-pt" x="${x}" y="${y + 30}" text-anchor="${anchor}">${pt}</text>` : ''}
  </g>`;
}
