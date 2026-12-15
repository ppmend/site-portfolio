/* =========================================================
   main.js — partida da planta.
   ========================================================= */
import { defs } from './symbols.js';
import { initI18n, t } from './i18n.js';
import { initHero } from './pfd-hero.js';
import { loadData, renderAll } from './data-loader.js';
import { initScrollEngine } from './scroll-engine.js';
import { initMinimap } from './minimap.js';
import { initMusic, initVideos } from './media.js';
import { initLightbox } from './lightbox.js';

document.documentElement.classList.add('js');

/* defs SVG globais (setas, hachuras, gradiente, filtro de esboço) */
document.body.insertAdjacentHTML('afterbegin',
  `<svg class="svg-defs" width="0" height="0" aria-hidden="true" focusable="false">${defs()}</svg>`);

function initCopyEmail() {
  const btn = document.querySelector('#copy-email');
  const live = document.querySelector('#live');
  if (!btn) return;
  const label = btn.textContent;
  btn.addEventListener('click', async () => {
    const email = btn.dataset.email;
    let ok = false;
    try { await navigator.clipboard.writeText(email); ok = true; } catch {
      const ta = Object.assign(document.createElement('textarea'), { value: email });
      document.body.append(ta); ta.select();
      try { ok = document.execCommand('copy'); } catch { ok = false; }
      ta.remove();
    }
    const msg = ok ? t('ui.copied', 'E-mail copiado!') : `${t('ui.copyFail', 'Não consegui copiar — o e-mail é')} ${email}`;
    btn.textContent = ok ? `${t('ui.copiedShort', 'Copiado')} ✓` : email;
    btn.classList.toggle('is-ok', ok);
    live.textContent = msg;
    setTimeout(() => { btn.textContent = label; btn.classList.remove('is-ok'); }, 2400);
  });
}

function initLegendDialog() {
  const dlg = document.querySelector('#legend-dialog');
  const open = document.querySelector('#btn-legend');
  if (!dlg || typeof dlg.showModal !== 'function') {
    open?.addEventListener('click', () => document.querySelector('#legend-h')?.scrollIntoView());
    return;
  }
  const toggle = () => (dlg.open ? dlg.close() : dlg.showModal());
  open?.addEventListener('click', toggle);
  dlg.querySelector('#ld-close').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  document.addEventListener('keydown', (e) => {
    if (e.key !== '?' || e.ctrlKey || e.metaKey || e.altKey) return;
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || document.activeElement?.isContentEditable) return;
    if (document.querySelector('#lightbox')?.open) return;
    e.preventDefault();
    toggle();
  });
}

/* válvulas da linha do tempo: FV-1xx abre/fecha o detalhe */
function initValves() {
  document.addEventListener('click', (e) => {
    const b = e.target.closest('.valve-btn');
    if (!b) return;
    const open = b.getAttribute('aria-expanded') !== 'true';
    b.setAttribute('aria-expanded', String(open));
    const body = document.getElementById(b.getAttribute('aria-controls'));
    if (body) body.hidden = !open;
  });
}

function banner() {
  const art = `
   CW ════════════════════════════════════════╗
        ┌──┐      ╭─╮   ╭▓▓╮          ╭──╮   ║
  FEED ─┤≡≡├──────┤\\ ├───┤▓▓├─▷ ─────── ┤══├───(Z)──▲── BENZENE
        └──┘      ╰─╯   ╰──╯  treater  │══│        │
                                       ╰──╯ ──(⚙)──▼── MCB`;
  console.log(`%c${art}`, 'font-family:monospace;color:#1F4E9E');
  console.log(`%c${t('ui.console', 'Olá, recrutador(a)! Curioso com o código? Vamos conversar')} → ppjmendonca@ufu.br`,
    'font:600 13px "IBM Plex Mono",monospace;color:#C2410C');
}

async function boot() {
  await initI18n();
  initMusic();
  initHero();
  const D = await loadData();
  renderAll(D);
  /* conteúdo renderizado depois do load: reposiciona a âncora inicial antes de ligar o motor */
  if (location.hash.length > 1) {
    const el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (el) el.scrollIntoView({ behavior: 'instant' });
  }
  initVideos();
  initLightbox();
  const updateMini = initMinimap();
  initScrollEngine({ onSection: updateMini });
  initCopyEmail();
  initLegendDialog();
  initValves();
  banner();
}

boot().catch((e) => console.error('[boot]', e));
