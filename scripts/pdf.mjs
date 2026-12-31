import assert from 'node:assert/strict';
import {readFileSync, writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {parseArgs} from 'node:util';
import {chromium} from 'playwright';
import {getDocument} from 'pdfjs-dist/legacy/build/pdf.mjs';
import {roles} from './content.mjs';
import {render} from './render.mjs';

const {values} = parseArgs({options: {
  validate: {type: 'boolean'}, figures: {type: 'boolean'},
  lang: {type: 'string'}, role: {type: 'string'},
}});
const languages = values.lang ? [values.lang] : ['fr', 'en'];
const variants = values.validate ? Object.keys(roles) : [values.role ?? 'general'];
assert(languages.every(lang => ['fr', 'en'].includes(lang)), 'Expected --lang fr or en');
assert(variants.every(role => Object.hasOwn(roles, role)), 'Expected --role general, platform, backend or lead');
const email = values.validate ? 'candidate@example.org' : process.env.RESUME_EMAIL;
if (email) assert(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email), 'Invalid RESUME_EMAIL');
else console.warn('No RESUME_EMAIL set. Exporting without email.');
const figures = values.validate ? {alerts: 12, projects: 34, teams: 5, developers: 45, engineers: 67}
  : values.figures ? JSON.parse(readFileSync('notes/figures.json', 'utf8')) : false;
if (figures) {
  for (const key of ['alerts', 'projects', 'teams', 'developers', 'engineers']) {
    assert(Number.isFinite(figures[key]), `Missing or invalid figure: ${key}`);
  }
}

const normalize = text => text.normalize('NFKC').replace(/[\s•]/gu, '');
const pixelsPerMM = 96 / 25.4;
const pointsPerMM = 72 / 25.4;

async function checkLayout(page, label, print) {
  const margin = print ? 6 : 0;
  const width = (210 - 2 * margin) * pixelsPerMM;
  const height = (297 - 2 * margin) * pixelsPerMM;
  const box = await page.locator('main').evaluate(async main => {
    await document.fonts.ready;
    const rect = main.getBoundingClientRect();
    const clipped = [main, ...main.querySelectorAll('*')].find(element => {
      if (!element.clientWidth) return false;
      const style = getComputedStyle(element);
      return (style.overflowX !== 'visible' && element.scrollWidth > element.clientWidth + 1)
        || (style.overflowY !== 'visible' && element.scrollHeight > element.clientHeight + 1);
    });
    return {width: rect.width, height: rect.height, scrollWidth: main.scrollWidth,
      scrollHeight: main.scrollHeight, clipped: clipped?.tagName};
  });
  assert(!box.clipped, `${label}: clipped content in ${box.clipped}`);
  assert(Math.abs(box.width - width) < 1 && box.scrollWidth <= width + 1, `${label}: A4 width exceeded`);
  assert(Math.max(box.height, box.scrollHeight) <= height + 1, `${label}: ${box.height}px exceeds ${height.toFixed(1)}px`);
  if (!print) assert(Math.abs(box.height - height) < 1, `${label}: preview is not A4`);
}

async function checkPDF(page, label) {
  await page.emulateMedia({media: 'print'});
  await checkLayout(page, `${label} print`, true);
  const expected = await page.locator('main').innerText();
  const bytes = await page.pdf({preferCSSPageSize: true, printBackground: true, tagged: true});
  const pdf = await getDocument({data: Uint8Array.from(bytes)}).promise;
  try {
    assert.equal(pdf.numPages, 1, `${label}: expected one page, got ${pdf.numPages}`);
    const first = await pdf.getPage(1);
    const {width, height} = first.getViewport({scale: 1});
    assert(Math.abs(width - 595) < 2 && Math.abs(height - 842) < 2, 'Expected A4');
    const {items} = await first.getTextContent();
    const inset = 5 * pointsPerMM;
    for (const item of items) {
      if (!item.str?.trim()) continue;
      const [, , , , left, baseline] = item.transform;
      assert(left >= inset && left + item.width <= width - inset
        && baseline - item.height * 0.25 >= inset && baseline + item.height <= height - inset,
      `${label}: text outside the 5mm safety margin`);
    }
    const extracted = items.map(item => item.str).join('');
    const source = normalize(expected);
    const result = normalize(extracted);
    let offset = 0;
    while (offset < source.length && source[offset] === result[offset]) offset++;
    assert.equal(result.slice(offset, offset + 36), source.slice(offset, offset + 36), `${label}: first PDF difference at ${offset}`);
    console.log(`${label}: one A4 page, bounds and text verified`);
    return bytes;
  } finally {
    await pdf.destroy();
  }
}

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  for (const lang of languages) {
    const url = pathToFileURL(resolve(`dist/site/${lang === 'en' ? 'en' : 'index'}.html`)).href;
    await page.goto(url);
    if (values.validate) {
      assert.equal(await page.locator('html').getAttribute('lang'), lang);
      assert.equal(await page.locator('article').count(), 4);
      assert(!/mailto:|@|contact@domain/.test(await page.locator('main').innerText()));
      assert.equal(await page.locator('[href^="mailto:"]').count(), 0);
      await page.emulateMedia({media: 'screen'});
      for (const width of [320, 1280]) {
        await page.setViewportSize({width, height: 900});
        await page.evaluate(() => document.fonts.ready);
        assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `Overflow at ${width}px`);
      }
      await checkLayout(page, `${lang} desktop`, false);
      await checkPDF(page, `${lang} public`);
    }
    for (const role of variants) {
      await page.setContent(render(lang, role, figures));
      if (email) await page.locator('address').evaluate((address, value) => {
        const link = document.createElement('a');
        link.href = `mailto:${value}`;
        link.textContent = value;
        address.append(link);
      }, email);
      const bytes = await checkPDF(page, `${lang} ${role}`);
      if (!values.validate) {
        const title = roles[role][1].split(' | ')[0].replaceAll(' ', '-');
        const file = `dist/Louis-Delarue-${title}-${lang.toUpperCase()}.pdf`;
        writeFileSync(file, bytes);
        console.log(file);
      }
    }
  }
} finally {
  await browser.close();
}