/* =========================================================
   scroll-engine.js — a corrente acompanha a rolagem.
   - seção ativa (IntersectionObserver na linha central) -> minimapa + hash
   - tubo lateral: CSS scroll-driven (animation-timeline) com fallback em rAF
   - micro-animações por equipamento só enquanto a câmera está visível
   - absorvedor: zonas de recheio "preenchem" conforme cada área entra
   - coluna: o prato do projeto em leitura "ferve"
   Nada trava a rolagem (sem scroll-jacking).
   ========================================================= */
import { SECTIONS } from './pfd-hero.js';

export function initScrollEngine({ onSection } = {}) {
  const secs = [...document.querySelectorAll('main section[data-sec]')];
  let current = -1;

  /* 1. seção ativa */
  const setActive = (i) => {
    if (i === current) return;
    current = i;
    document.documentElement.dataset.sec = String(i);
    onSection?.(i);
    const id = SECTIONS[i]?.id;
    if (id && history.replaceState) {
      const h = i === 0 ? location.pathname + location.search : `#${id}`;
      history.replaceState(null, '', h);
    }
  };
  const ioSec = new IntersectionObserver((ents) => {
    ents.forEach((e) => { if (e.isIntersecting) setActive(Number(e.target.dataset.sec)); });
  }, { rootMargin: '-45% 0px -54% 0px' });
  secs.forEach((s) => ioSec.observe(s));

  /* 2. revelação das seções (uma vez) */
  const ioReveal = new IntersectionObserver((ents) => {
    ents.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in-view'); ioReveal.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -12% 0px' });
  document.querySelectorAll('.unit').forEach((u) => ioReveal.observe(u));

  /* 3. câmeras: liga/desliga efeitos conforme visibilidade */
  const ioCam = new IntersectionObserver((ents) => {
    ents.forEach((e) => e.target.classList.toggle('fx-on', e.isIntersecting));
  }, { threshold: 0.15 });
  document.querySelectorAll('.cam').forEach((c) => ioCam.observe(c));

  /* 4. tubo lateral */
  const proc = document.querySelector('#process');
  const fill = proc?.querySelector('.pipe-fill');
  const cssDriven = CSS.supports?.('animation-timeline: view()');
  if (fill && !cssDriven) {
    let ticking = false;
    const update = () => {
      ticking = false;
      const r = proc.getBoundingClientRect();
      const vh = innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.5 - r.top) / r.height));
      fill.style.transform = `scaleY(${p.toFixed(4)})`;
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    addEventListener('resize', update);
    update();
  }

  /* 5. absorvedor: zonas de recheio */
  const absCam = document.querySelector('.cam[data-cam="atuacao"]');
  const areas = [...document.querySelectorAll('.area[data-zone]')];
  if (absCam && areas.length) {
    const beds = absCam.querySelectorAll('.zone-fill');
    let active;
    const updateBeds = () => {
      const line = innerHeight * .45;
      const current = areas.findLast((area) => area.getBoundingClientRect().top <= line);
      if (current === active) return;
      active?.classList.remove('is-active');
      active = current;
      active?.classList.add('is-active');
      const zone = Number(active?.dataset.zone || 0);
      beds.forEach((bed) => {
        const n = Number(bed.dataset.zone);
        bed.classList.toggle('is-filled', n <= zone);
        bed.classList.toggle('is-now', n === zone);
      });
    };
    // Um salto de página pode atravessar uma zona inteira entre duas notificações
    // do IntersectionObserver. Consulte a posição final uma vez por quadro.
    let frame = 0;
    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => { frame = 0; updateBeds(); });
    };
    addEventListener('scroll', schedule, { passive: true });
    addEventListener('resize', schedule);
    new ResizeObserver(schedule).observe(document.querySelector('#areas'));
    updateBeds();
  }

  /* 6. coluna: prato ativo */
  const colCam = document.querySelector('.cam[data-cam="projetos"]');
  const projs = [...document.querySelectorAll('.proj[data-tray]')];
  if (colCam && projs.length) {
    const activate = (tray, id) => {
      colCam.querySelectorAll('.tray-link').forEach((a) => a.classList.toggle('is-active', a.dataset.proj === id));
      colCam.querySelectorAll('.tray-bub').forEach((g) => g.classList.toggle('is-on', g.dataset.tray === String(tray)));
      colCam.querySelectorAll('.tray').forEach((l) => l.classList.toggle('is-on', l.dataset.tray === String(tray)));
      projs.forEach((p) => p.classList.toggle('is-active', p.dataset.proj === id));
    };
    const io = new IntersectionObserver((ents) => {
      ents.forEach((e) => { if (e.isIntersecting) activate(e.target.dataset.tray, e.target.dataset.proj); });
    }, { rootMargin: '-40% 0px -50% 0px' });
    projs.forEach((p) => io.observe(p));
    /* clique no prato: rola até o projeto e move o foco */
    colCam.querySelectorAll('.tray-link').forEach((a) => {
      a.addEventListener('click', (ev) => {
        const target = document.querySelector(a.getAttribute('href'));
        if (!target) return;
        ev.preventDefault();
        activate(a.dataset.tray, a.dataset.proj);
        target.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
        target.focus({ preventScroll: true });
      });
    });
  }

  return { get current() { return current; } };
}
