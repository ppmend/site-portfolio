/* =========================================================
   lightbox.js — <dialog> modal nativo (foco preso e Esc nativos),
   navegação por grupo com ← → e retorno do foco ao gatilho.
   ========================================================= */
export function initLightbox() {
  const dlg = document.querySelector('#lightbox');
  if (!dlg || typeof dlg.showModal !== 'function') return;
  const img = dlg.querySelector('#lb-img');
  const video = dlg.querySelector('#lb-video');
  const resetVideo = () => {
    if (!video.hasAttribute('src')) return;
    video.pause();
    video.removeAttribute('src');
    video.load();
  };
  const cap = dlg.querySelector('#lb-cap');
  const count = dlg.querySelector('#lb-count');
  let group = [], idx = 0, opener = null;

  const show = (i) => {
    idx = (i + group.length) % group.length;
    const b = group[idx];
    const clip = b.querySelector('video');
    resetVideo();
    img.parentElement.querySelector('.chart-labels')?.remove();
    img.parentElement.hidden = Boolean(clip);
    video.hidden = !clip;
    if (clip) {
      video.poster = clip.poster;
      video.src = b.dataset.full;
      video.setAttribute('aria-label', clip.getAttribute('aria-label'));
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) video.play().catch(() => {});
    } else {
      img.src = b.dataset.full;
      const labels = b.querySelector('.chart-labels');
      if (labels) img.after(labels.cloneNode());
      img.alt = b.querySelector('img')?.alt || '';
    }
    cap.textContent = b.dataset.cap || '';
    count.textContent = group.length > 1 ? `${idx + 1} / ${group.length}` : '';
    dlg.querySelector('#lb-prev').hidden = dlg.querySelector('#lb-next').hidden = group.length < 2;
  };

  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-lb]');
    if (!b) return;
    group = [...document.querySelectorAll(`[data-lb="${CSS.escape(b.dataset.lb)}"]`)];
    opener = b;
    show(group.indexOf(b));
    dlg.showModal();
    dlg.querySelector('#lb-close').focus();
  });
  dlg.querySelector('#lb-prev').addEventListener('click', () => show(idx - 1));
  dlg.querySelector('#lb-next').addEventListener('click', () => show(idx + 1));
  dlg.querySelector('#lb-close').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(idx - 1);
    if (e.key === 'ArrowRight') show(idx + 1);
  });
  dlg.addEventListener('close', () => { resetVideo(); img.removeAttribute('src'); opener?.focus(); });
}
