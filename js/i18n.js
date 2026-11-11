/* =========================================================
   i18n.js — PT-BR é o padrão. Textos de interface em data/i18n/{pt,en}.json
   via atributos:  data-i18n="chave"  ·  data-i18n-attr="aria-label:chave;title:chave2"
   Conteúdo dos JSON de dados aceita string ou {pt, en} (helper L()).
   ========================================================= */
const SUPPORTED = ['pt', 'en'];
let dict = {};
let lang = 'pt';

export const getLang = () => lang;
export const t = (key, fallback) => (dict[key] != null ? dict[key] : (fallback != null ? fallback : key));
/** valor localizado de um campo de dados */
export const L = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? (v[lang] ?? v.pt ?? '') : v);

function readPref() {
  try {
    const q = new URLSearchParams(location.search).get('lang');
    if (SUPPORTED.includes(q)) return q;
    const s = localStorage.getItem('lang');
    if (SUPPORTED.includes(s)) return s;
  } catch { /* storage indisponível */ }
  return 'pt';
}

export async function initI18n() {
  lang = readPref();
  try {
    const r = await fetch(`data/i18n/${lang}.json`);
    dict = r.ok ? await r.json() : {};
  } catch { dict = {}; }
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  applyI18n();
  if (lang !== 'pt' && dict['ui.enNote']) {
    document.querySelector('#main')?.insertAdjacentHTML('afterbegin',
      `<p class="lang-note" lang="en">${dict['ui.enNote']}</p>`);
  }
  const btn = document.querySelector('#btn-lang');
  if (btn) {
    btn.textContent = lang === 'pt' ? 'EN' : 'PT';
    btn.setAttribute('aria-label', lang === 'pt' ? 'Switch to English' : 'Mudar para português');
    btn.addEventListener('click', () => {
      const next = lang === 'pt' ? 'en' : 'pt';
      try { localStorage.setItem('lang', next); } catch { /* ok */ }
      const u = new URL(location.href); u.searchParams.delete('lang');
      location.href = u.toString();
    });
  }
}

export function applyI18n(root = document) {
  if (lang === 'pt' && !Object.keys(dict).length) return;
  root.querySelectorAll('[data-i18n]').forEach((el) => {
    const v = dict[el.dataset.i18n];
    if (v != null) {
      if (el.hasAttribute('data-i18n-html')) el.innerHTML = v; else el.textContent = v;
    }
  });
  root.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    el.dataset.i18nAttr.split(';').forEach((pair) => {
      const [attr, key] = pair.split(':');
      if (dict[key] != null) el.setAttribute(attr.trim(), dict[key]);
    });
  });
}
