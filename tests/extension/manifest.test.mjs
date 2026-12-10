import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const base = new URL('../../chrome-extension/', import.meta.url);
const m = JSON.parse(readFileSync(new URL('manifest.json', base)));

test('Manifest V3 com painel lateral e permissões mínimas', () => {
  assert.equal(m.manifest_version, 3);
  assert.ok(m.side_panel?.default_path);
  assert.deepEqual([...m.permissions].sort(), ['clipboardWrite', 'sidePanel', 'storage']);
  assert.deepEqual(m.host_permissions, ['https://panel.dinamize.com/*', 'https://studio.dinamize.com.br/*']);
});

test('todos os arquivos referenciados existem', () => {
  const files = [m.side_panel.default_path, m.background.service_worker, ...Object.values(m.icons),
    ...m.content_scripts.flatMap((c) => [...c.js, ...(c.css || [])])];
  for (const f of files) assert.ok(existsSync(new URL(f, base)), f);
});

test('nenhum código remoto ou eval no pacote', () => {
  for (const f of ['sidepanel/sidepanel.js', 'background/service-worker.js', 'content/context.js', 'services/content-store.js', 'sidepanel/sidepanel.html']) {
    const src = readFileSync(new URL(f, base), 'utf8');
    assert.ok(!/\beval\(|new Function\(|innerHTML\s*=|<script[^>]+src=["']https?:/.test(src), f);
  }
});
