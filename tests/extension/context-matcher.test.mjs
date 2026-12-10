import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { matchScreen, sanitizeRoute, commandsForScreen, guidesForScreen } from '../../chrome-extension/services/context-matcher.js';

const routes = JSON.parse(readFileSync(new URL('../../content/routes.json', import.meta.url)));
const commands = JSON.parse(readFileSync(new URL('../../content/commands.json', import.meta.url)));
const guides = JSON.parse(readFileSync(new URL('../../content/guides.json', import.meta.url)));
const S = routes.screens;
const id = (url) => matchScreen(url, S).screen?.id ?? null;

test('identifica telas conhecidas do painel', () => {
  assert.equal(id('https://panel.dinamize.com/#!/mkt/dash'), 'dashboard');
  assert.equal(id('https://panel.dinamize.com/#!/mkt/contact/segmentation/61'), 'segmentacao');
  assert.equal(id('https://panel.dinamize.com/#!/mkt/contact/segmentation-new/61'), 'segmentacao-nova');
  assert.equal(id('https://panel.dinamize.com/#!/mkt/contact/segmentation-rfm/61'), 'segmentacao-rfm');
  assert.equal(id('https://panel.dinamize.com/#!/mkt/contact/import/61'), 'importacao');
  assert.equal(id('https://panel.dinamize.com/#!/mkt/contact/import-list/61'), 'importacao-historico');
  assert.equal(id('https://panel.dinamize.com/#!/mkt/send/?t=email'), 'envio-email');
  assert.equal(id('https://panel.dinamize.com/#!/mkt/send/?t=whatsapp'), 'envio-whatsapp');
  assert.equal(id('https://panel.dinamize.com/#!/mkt/send/workflow/new/61'), 'fluxo-novo');
  assert.equal(id('https://panel.dinamize.com/#!/mkt/send/workflow/61'), 'fluxos');
  assert.equal(id('https://panel.dinamize.com/#!/mkt/send/landing-page'), 'landing-pages');
  assert.equal(id('https://panel.dinamize.com/#!/mkt/report/consolidated'), 'relatorio-consolidado');
  assert.equal(id('https://panel.dinamize.com/#!/mkt/report/action/123'), 'relatorio-envio');
  assert.equal(id('https://studio.dinamize.com.br/novo-email'), 'studio');
});

test('tela não mapeada do painel cai no genérico; outros sites não casam', () => {
  assert.equal(id('https://panel.dinamize.com/#!/mkt/algo-novo'), 'painel');
  assert.equal(id('https://www.google.com/'), null);
  assert.equal(id('não é url'), null);
});

test('remove ids numéricos da rota', () => {
  assert.equal(sanitizeRoute('#!/mkt/contact/segmentation/61'), '#!/mkt/contact/segmentation/<id>');
  assert.equal(sanitizeRoute('#!/mkt/report/action/123/'), '#!/mkt/report/action/<id>/');
});

test('sugestões e guias por tela', () => {
  const s = S.find((x) => x.id === 'fluxo-novo');
  const cmds = commandsForScreen(s, commands.commands).map((c) => c.id);
  assert.equal(cmds[0], 'automacao-configurar');
  assert.ok(cmds.includes('repique'));
  assert.ok(guidesForScreen(s, guides.guides).some((g) => g.id === 'fluxo-pausado'));
  assert.ok(commandsForScreen(null, commands.commands).length > 0);
});

test('todas as telas têm ao menos uma sugestão', () => {
  for (const s of S) assert.ok(s.suggestions.length > 0, s.id);
});
