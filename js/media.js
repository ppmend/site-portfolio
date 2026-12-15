import { t } from './i18n.js';

/** Tenta iniciar ao abrir a página e respeita a escolha de silenciar. */
export function initMusic() {
  const audio = document.querySelector('#music');
  const button = document.querySelector('#btn-music');
  // A própria faixa já tem ganho de −12 dB, inclusive em aparelhos com volume fixo.
  audio.volume = 0.11;
  const sync = () => {
    button.setAttribute('aria-pressed', String(!audio.paused));
    button.title = audio.paused ? t('ui.unmute', 'Ativar música ambiente') : t('ui.mute', 'Silenciar música ambiente');
  };
  const retry = (event) => {
    if (!button.contains(event.target)) play();
  };
  function stopRetry() {
    document.removeEventListener('click', retry);
    document.removeEventListener('keydown', retry);
  }
  async function play() {
    try {
      await audio.play();
      stopRetry();
    } catch (error) {
      sync();
      if (error.name === 'NotAllowedError') {
        // A política de áudio deste navegador exige uma interação.
        document.addEventListener('click', retry);
        document.addEventListener('keydown', retry);
      } else if (error.name !== 'AbortError') {
        document.querySelector('#live').textContent = t('ui.audioFail', 'Não foi possível reproduzir a música. Tente novamente.');
      }
    }
  }
  audio.addEventListener('play', sync);
  audio.addEventListener('pause', sync);
  button.addEventListener('click', () => {
    stopRetry();
    const muted = !audio.paused;
    if (muted) audio.pause();
    else play();
    try { localStorage.setItem('music-muted', String(muted)); } catch { /* navegação privada */ }
  });

  let muted = false;
  try { muted = localStorage.getItem('music-muted') === 'true'; } catch { /* navegação privada */ }
  if (!muted) play();
}

/** Carrega cada MP4 quando entra em cena e respeita pausas manuais. */
export function initVideos() {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const play = (video) => {
    if (!video.hasAttribute('src')) video.src = video.closest('[data-full]').dataset.full;
    video.play().catch(() => { /* o botão permite iniciar se o navegador bloquear */ });
  };
  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) target.pause();
      else if (target.dataset.manual !== 'pause' && (!reduce.matches || target.dataset.manual === 'play')) play(target);
    }
  });

  for (const video of document.querySelectorAll('.ph video')) {
    const button = video.closest('figure').querySelector('.motion-btn');
    const sync = () => {
      button.firstElementChild.textContent = video.paused ? '▶' : 'Ⅱ';
      const label = video.paused ? t('ui.play', 'Reproduzir animação') : t('ui.pause', 'Pausar animação');
      button.setAttribute('aria-label', label);
      button.title = label;
    };
    button.addEventListener('click', () => {
      video.dataset.manual = video.paused ? 'play' : 'pause';
      if (video.paused) play(video);
      else video.pause();
    });
    video.addEventListener('play', sync);
    video.addEventListener('pause', sync);
    observer.observe(video);
  }
}
