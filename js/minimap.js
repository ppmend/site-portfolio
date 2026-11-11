/* =========================================================
   minimap.js — mini-PFD fixo: é o menu da página.
   Equipamento atual destacado; caminho já percorrido em azul.
   ========================================================= */
import { renderPFD, SECTIONS, EQUIPMENT } from './pfd-hero.js';
import { t } from './i18n.js';

const TAGS = ['FEED', 'E-101', 'T-101', 'M-101', 'T-102', 'E-102', 'P-101'];

export function initMinimap() {
  const nav = document.querySelector('#minimap');
  if (!nav) return () => {};
  const holder = nav.querySelector('#mm-svg');
  holder.innerHTML = renderPFD({ mode: 'mini', uid: 'mini' });
  const svg = holder.querySelector('svg');
  const now = nav.querySelector('#mm-now');
  const btn = nav.querySelector('#mm-toggle');
  const list = nav.querySelector('#mm-list');
  const links = [...list.querySelectorAll('a')];

  const close = () => { btn.setAttribute('aria-expanded', 'false'); list.hidden = true; };
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', String(open));
    list.hidden = !open;
    if (open) links[0]?.focus();
  });
  links.forEach((a) => a.addEventListener('click', close));
  nav.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !list.hidden) { close(); btn.focus(); } });
  document.addEventListener('click', (e) => { if (!nav.contains(e.target)) close(); });

  return function update(i) {
    svg.querySelectorAll('.equip').forEach((g) => {
      const s = Number(g.dataset.sec);
      g.classList.toggle('is-now', s === i);
      g.classList.toggle('is-done', s < i);
    });
    svg.querySelectorAll('.stream').forEach((g) => {
      g.classList.toggle('is-done', Number(g.dataset.sec) <= i);
    });
    const sec = SECTIONS[i];
    now.innerHTML = `<span class="tag">${TAGS[i]}</span> ${t(sec.key, sec.name)}`;
    links.forEach((a, k) => {
      if (k === i) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
      a.classList.toggle('is-done', k < i);
    });
    nav.style.setProperty('--progress', String(i / (SECTIONS.length - 1)));
  };
}

export { EQUIPMENT };
