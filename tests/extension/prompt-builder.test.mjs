import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildPrompt } from '../../chrome-extension/services/prompt-builder.js';
import { matchScreen } from '../../chrome-extension/services/context-matcher.js';

const routes = JSON.parse(readFileSync(new URL('../../content/routes.json', import.meta.url)));
const { commands } = JSON.parse(readFileSync(new URL('../../content/commands.json', import.meta.url)));
const get = (id) => commands.find((c) => c.id === id);

test('prompt contextual cita plugin, skill e tela, sem identificadores ou parâmetros da rota', () => {
  const m = matchScreen('https://panel.dinamize.com/#!/mkt/contact/segmentation-new/61/conta-ficticia?email=pessoa%40example.test', routes.screens);
  const p = buildPrompt(get('tela-explicar'), m);
  assert.match(p, /plugin Dinamize Copilot/);
  assert.match(p, /skill dinamize-copilot/);
  assert.match(p, /Nova segmentação/);
  assert.doesNotMatch(p, /\/61|conta-ficticia|example\.test/);
  assert.ok(!/\{(tela|modulo|produto|rota)\}/.test(p), 'sem placeholders');
});

test('comandos nível 4 levam regra de aprovação', () => {
  for (const c of commands.filter((x) => x.nivel >= 4)) {
    assert.match(buildPrompt(c, {}), /aprovo/);
  }
});

test('comandos nível 1 não pedem aprovação desnecessária', () => {
  assert.ok(!/aprovo/.test(buildPrompt(get('resultados-analisar'), {})));
});

test('todo comando gera prompt sem placeholders', () => {
  for (const c of commands) assert.ok(!/\{(tela|modulo|produto|rota)\}/.test(buildPrompt(c, {})), c.id);
});
