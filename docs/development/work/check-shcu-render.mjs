import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '../../..');
const templates = process.argv[2] && resolve(process.argv[2]);
assert.ok(templates, 'Pass an existing Website Templates checkout.');
const expectedRevision = '0936c8099f23cd44eef2a5049927ee310dbff0a4';
const git = (...args) => execFileSync('git', ['-C', templates, ...args], { encoding: 'utf8' }).trim();
assert.equal(git('rev-parse', 'HEAD'), expectedRevision, 'Unexpected reference revision.');
assert.equal(git('status', '--porcelain'), '', 'Reference checkout must be clean.');
const load = (name) => import(pathToFileURL(resolve(templates, 'reference', name)).href);
const read = (name) => JSON.parse(readFileSync(resolve(here, name), 'utf8'));
const website = read('shcu-editorial-draft.json');
const brand = read('shcu-brand-draft.json');
const { requireWebsiteSpec } = await load('validate-website.mjs');
const { staticPageFile } = await load('links.mjs');
const { loadReferenceRegistry } = await load('registry.mjs');
const { renderPage } = await load('render.mjs');
const { validateRenderedShell } = await load('validate-rendered-shell.mjs');
requireWebsiteSpec(website);
assert.deepEqual(website.pages.map(p => staticPageFile(p.id)).sort(), readdirSync(root).filter(p => p.endsWith('.html')).sort(), 'Draft must cover every existing page path.');
const registry = loadReferenceRegistry(templates);
const packs = registry.listPacks().filter(p => !p.acceptanceOnly);
assert.ok(packs.length, 'No product design packs found.');
const failures = [];
let checked = 0;
for (const pack of packs) {
  for (const page of website.pages) {
    for (const viewport of [320, 1280]) {
      const label = [pack.id, page.id, viewport].join('/');
      try {
        const { html, budget } = renderPage({ pack, brand, website, pageId: page.id, viewport, registry, linkMode: 'static' });
        const result = validateRenderedShell(html, { label });
        if (result.status !== 'passed') failures.push(...result.errors);
        if (budget.errors.length) failures.push(label + ': ' + budget.errors.join('; '));
        checked++;
      } catch (error) {
        failures.push(label + ': ' + error.message);
      }
    }
  }
}
console.log(JSON.stringify({ reference: expectedRevision, pages: website.pages.length, packs: packs.length, checked, failures }, null, 2));
if (failures.length) process.exitCode = 1;
// Static shell checks are not visual, accessibility, transactional or publication acceptance.
