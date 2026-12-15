// Teste de integração local. Com o servidor ativo, execute node --test scripts/test-portfolio.cjs
// Requer Playwright apenas para os testes. As páginas usam um perfil descartável.
const test = require('node:test');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const { join } = require('node:path');
const { tmpdir } = require('node:os');
const root = 'http://127.0.0.1:8080/';
let browser;
test.before(async () => {
  browser = await chromium.launch({ channel: 'chrome', headless: true });
});
test.after(async () => { await browser?.close(); });

for (const policy of ['no-user-gesture-required', 'document-user-activation-required']) {
  test('Música com ' + policy, async (t) => {
    const chrome = await chromium.launch({ channel: 'chrome', headless: true, args: ['--autoplay-policy=' + policy] });
    t.after(() => chrome.close());
    const page = await chrome.newPage();
    page.setDefaultTimeout(8000);
    await page.goto(root, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('#counters dd');
    const music = page.locator('#music');
    if (policy === 'document-user-activation-required') {
      assert.equal(await music.evaluate(a => a.paused), true);
      await page.keyboard.press('Tab');
    }
    await page.waitForFunction(() => document.querySelector('#music').currentTime > 0);
    assert.equal(await page.locator('#btn-music').getAttribute('aria-pressed'), 'true');
    await page.locator('#btn-music').click();
    await page.reload({waitUntil: 'domcontentloaded'});
    await page.waitForSelector('#counters dd');
    await page.keyboard.press('Tab');
    assert.equal(await music.evaluate(a => a.paused), true);
    await page.locator('#btn-music').click();
    await page.waitForFunction(() => document.querySelector('#music').currentTime > 0);
  });
}

for (const lang of ['pt', 'en']) {
  test(`Portfólio ${lang}`, async (t) => {
    const page = await browser.newPage({ viewport: { width: 1440, height: 960 } });
    t.after(() => page.close());
    page.setDefaultTimeout(5500);
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('response', (r) => {
      if (r.url().startsWith(root) && r.status() >= 400) errors.push(r.url() + ' ' + r.status());
    });
    await page.goto(root + '?lang=' + lang, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('#counters dd');
    await page.evaluate(() => document.fonts.ready);
    await page.waitForSelector('#mm-svg svg', {state:'attached'}).catch(() => assert.fail(errors.join(' | ') || 'Falha na inicialização'));
    const all = (sel) => page.locator(sel);
    const snap = async (name) => {
      if (process.env.PORTFOLIO_SHOTS) await page.screenshot({path: join(tmpdir(), `portfolio-${lang}-${name}.png`)});
    };
    const go = async (sel) => {
      await all(sel).first().evaluate(el => el.scrollIntoView({ behavior:'instant', block:'center' }));
      await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    };

    assert.equal(await all('html').getAttribute('lang'), lang === 'pt' ? 'pt-BR' : 'en');
    assert.deepEqual(await all('#counters dd').allTextContents(), ['05','12','05',String(new Date().getFullYear()-2022).padStart(2,'0'),'02']);
    assert.equal(await all('.area').count(), 3);
    assert.equal(await all('.tl-item').count(), 7);
    assert.equal(await all('.ph video').count(), 5);
    assert.equal(await all('.ph img').count(), 27);
    assert.equal(await all('#streams-table tbody tr').count(), 20);
    assert.equal(await all('.pub-t[target="_blank"][rel~="noopener"]').count(), 12);
    assert.equal(await all('.chip--first').count(), 6);
    assert.equal(await all('.lbl-pt').count(), 0);
    assert.equal(await all('a[download][href$="cv-' + lang + '.pdf"]').count(), 3);
    const href = await all('a[download]').first().getAttribute('href');
    const pdf = await page.request.get(new URL(href,root).href);
    if (!pdf.ok()) errors.push(href);
    else assert.equal((await pdf.body()).subarray(0,5).toString(), '%PDF-');
    const missing = await all('a[href^="#"]').evaluateAll(links => links.map(a => a.getAttribute('href')).filter(v => !document.getElementById(v.slice(1))));
    assert.deepEqual(missing, []);
    await page.evaluate(() => Promise.all([...document.querySelectorAll('.ph img, #portrait img, #contact-photo img')].map(i => { i.loading='eager'; return i.decode(); })));
    await go('#about-text');
    await page.waitForTimeout(800);
    await snap('sobre');
    const beds = all('[data-cam="atuacao"] .zone-fill.is-filled');
    for (const zone of [1,2,3,2,1]) {
      await go('.area[data-zone="' + zone + '"]');
      await page.waitForFunction(n => document.querySelectorAll('[data-cam="atuacao"] .zone-fill.is-filled').length === n, zone).catch(async () => {
        assert.fail('Zona ' + zone + ' — ' + await beds.count() + ' leitos preenchidos, topos em ' + await all('.area').evaluateAll(nodes => nodes.map(n => n.getBoundingClientRect().top)));
      });
      assert.equal(await beds.count(),zone);
      if(zone===2) await snap('cfd');
    }
    await go('#perfil');
    await page.waitForSelector('.pfd--hero.is-live, .pfd--hero.is-static');
    await snap('home');
    const profile = await (await page.request.get(root + (lang === 'pt' ? 'data/' : 'data/en/') + 'profile.json')).json();
    assert.deepEqual(await all('#about-text p').allTextContents(), profile.about);
    if (await all('#music').evaluate(a => a.paused)) await all('#btn-music').click();
    await page.waitForFunction(() => document.querySelector('#music').currentTime > 0);
    await all('#btn-music').click();
    assert.equal(await all('#music').evaluate(a => a.paused && a.loop && a.volume === .11), true);
    await all('#btn-legend').click();
    assert.equal(await all('#legend-dialog').isVisible(),true);
    await page.keyboard.press('Escape');
    for (const sel of ['#area-cfd', '#exp-mflab', '#exp-ime', '#proj-rans']) {
      await go(sel+' video');
      const vid = all(sel+' video').first();
      await page.waitForFunction(selector => document.querySelector(selector+' video').readyState >= 2,sel);
      assert.equal(await vid.evaluate(v => v.muted && v.loop && v.videoWidth > 0),true);
    }
    assert.equal(await all('#area-cfd video').last().evaluate(v=>v.duration),5);
    await go('#exp-mflab .ph-btn');
    await all('#exp-mflab .ph-btn').first().click();
    assert.ok(await all('#lb-video').isVisible());
    await page.keyboard.press('ArrowRight');
    await all('#lb-img').waitFor({ state: 'visible' });
    await page.keyboard.press('Escape');
    await go('#proj-evaporadores .ph:last-child');
    await all('#proj-evaporadores .ph-btn').last().click();
    await all('#lb-img').evaluate(img => img.decode());
    assert.equal(await all('.lb-photo .chart-labels').count(), lang === 'en' ? 1 : 0);
    await snap('algorithm');
    await page.keyboard.press('Escape');
    await go('#proj-chassi');
    await snap('chassi');
    await go('#pubs');
    await snap('publicacoes');
    await all('.pub-more summary').click();
    assert.equal(await all('.pub-t:visible').count(),12);
    await go('#contact-photo');
    await snap('contato');
    await go('#proj-gotas');
    await snap('gotas');
    for (const width of [1100, 1024, 820, 560, 390, 320]) {
      await page.setViewportSize({width,height:844});
      const over = await page.evaluate(() => {
        const max = document.documentElement.clientWidth;
        return [...document.querySelectorAll('.unit-head, .ph, .cbtn, .tb-wrap > *, .proj, .area, .tl-item, .top-actions,.stamp, .cnt, .pub, .nameplate')].filter(e => e.getBoundingClientRect().right > max + 1 || e.scrollWidth > e.clientWidth + 3).map(e => e.className + ':' + Math.round(e.getBoundingClientRect().right));
      });
      if (over.length) errors.push({width,over});
      if(width===390) {
        await go('.stamp');
        await snap('mobile');
        await go('#portrait');
        await snap('portrait');
      }
    }
    await all('#btn-lang').click();
    await page.waitForSelector('#counters dd');
    const next = lang === 'en' ? 'pt' : 'en';
    await page.waitForSelector('a[download][href$="cv-' + next + '.pdf"]');
    await page.emulateMedia({reducedMotion:'reduce'});
    await page.goto(root + '?lang=' + lang + '#area-cfd', {waitUntil:'domcontentloaded'});
    await page.waitForSelector('#area-cfd video');
    await go('#area-cfd');
    assert.equal(await all('#area-cfd video').first().evaluate(v => v.paused),true);
    await all('#area-cfd .motion-btn').first().click();
    await page.waitForFunction(() => document.querySelector('#area-cfd video').currentTime > 0);
    await all('#area-cfd .motion-btn').first().click();
    assert.equal(await all('#area-cfd video').first().evaluate(v => v.paused),true);
    await page.goto(root+'404.html?lang='+lang);
    await page.waitForSelector('html[lang="' + (lang==='pt'?'pt-BR':'en')+'"]');
    assert.equal(await all('h1').textContent(), lang==='pt'?'Vazamento na linha.':'A leak in the line.');
    assert.deepEqual(errors, []);
  });
}
