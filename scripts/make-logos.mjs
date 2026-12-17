/**
 * Generates the per-language logos: the real "mryg" wordmark from
 * public/images/brand/logo-{red,white}.png with "বাংলা" replaced by the
 * language name, drawn in the matching Baloo typeface.
 *
 * Output: public/images/brand/logo-{red,white}-{lang}.png
 *
 * Usage (one-off, needs Chrome and puppeteer-core):
 *   npm i --no-save puppeteer-core
 *   node scripts/make-logos.mjs "C:/Program Files/Google/Chrome/Application/chrome.exe"
 *
 * Fonts are downloaded from the google/fonts repository (SIL Open Font License).
 * To add a language: add a row to LOGOS (and its font if it needs another script).
 */
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import puppeteer from 'puppeteer-core';

const ROOT = process.env.MRYG_ROOT || resolve(dirname(fileURLToPath(import.meta.url)), '..');
const BRAND = resolve(ROOT, 'public/images/brand');
const chrome = process.argv[2] || 'C:/Program Files/Google/Chrome/Application/chrome.exe';

const FONT = (dir, file) => `https://github.com/google/fonts/raw/main/ofl/${dir}/${file}%5Bwght%5D.ttf`;
const FONTS = {
  Baloo2: FONT('baloo2', 'Baloo2'),               // Latin + Devanagari
  BalooThambi2: FONT('baloothambi2', 'BalooThambi2'),   // Tamil
  BalooTammudu2: FONT('balootammudu2', 'BalooTammudu2'), // Telugu
};

/** lang → text under the wordmark + font family */
const LOGOS = [
  { lang: 'en', text: 'English', font: 'Baloo2' },
  { lang: 'hi', text: 'हिंदी', font: 'Baloo2' },
  { lang: 'ta', text: 'தமிழ்', font: 'BalooThambi2' },
  { lang: 'te', text: 'తెలుగు', font: 'BalooTammudu2' },
];

// Geometry measured on the original 640×232 logo: "বাংলা" sits in x 0–256, y 151–231,
// under "mr"; the "y" and "g" descenders start at x 358, so the label must end before ~335.
const BOX = { left: 2, right: 335, top: 146, bottom: 229, eraseRight: 300, eraseTop: 132 };

const dataUrl = async (file) => `data:image/png;base64,${(await readFile(resolve(BRAND, file))).toString('base64')}`;

async function fontData(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`font download failed: ${url}`);
  return `data:font/ttf;base64,${Buffer.from(await res.arrayBuffer()).toString('base64')}`;
}

const browser = await puppeteer.launch({ executablePath: chrome, headless: true });
const page = await browser.newPage();
await page.setContent('<html><body></body></html>');

const fonts = {};
for (const [name, url] of Object.entries(FONTS)) fonts[name] = await fontData(url);
const sources = { red: await dataUrl('logo-red.png'), white: await dataUrl('logo-white.png') };

for (const logo of LOGOS) {
  for (const variant of ['red', 'white']) {
    const png = await page.evaluate(async ({ logo, variant, src, font, BOX }) => {
      const face = new FontFace(logo.font, `url(${font})`, { weight: '400 800' });
      await face.load();
      document.fonts.add(face);

      const img = new Image();
      img.src = src;
      await img.decode();
      const c = document.createElement('canvas');
      c.width = img.width; c.height = img.height;
      const ctx = c.getContext('2d');
      ctx.drawImage(img, 0, 0);
      ctx.clearRect(0, BOX.eraseTop, BOX.eraseRight, c.height - BOX.eraseTop); // remove "বাংলা"

      // Fit the label's ink into the box
      let size = 100;
      ctx.font = `800 ${size}px "${logo.font}"`;
      let m = ctx.measureText(logo.text);
      const inkW = m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
      const inkH = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
      size *= Math.min((BOX.right - BOX.left) / inkW, (BOX.bottom - BOX.top) / inkH, 1.6);
      ctx.font = `800 ${size}px "${logo.font}"`;
      m = ctx.measureText(logo.text);
      const x = BOX.left + m.actualBoundingBoxLeft;
      const y = BOX.bottom - m.actualBoundingBoxDescent;

      if (variant === 'red') {
        const g = ctx.createLinearGradient(0, 0, BOX.right, 0); // same left→right crimson as the original
        g.addColorStop(0, '#E60100');
        g.addColorStop(1, '#B40000');
        ctx.fillStyle = g;
      } else {
        ctx.fillStyle = '#FFFFFF';
      }
      ctx.fillText(logo.text, x, y);
      return c.toDataURL('image/png');
    }, { logo, variant, src: sources[variant], font: fonts[logo.font], BOX });

    const out = resolve(BRAND, `logo-${variant}-${logo.lang}.png`);
    await writeFile(out, Buffer.from(png.split(',')[1], 'base64'));
    console.log('wrote', out);
  }
}
await browser.close();
