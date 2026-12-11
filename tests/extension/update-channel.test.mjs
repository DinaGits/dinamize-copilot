import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { canonical, verifySignature, validateContent, fetchChannel, promote, rollback, sha256Hex, isNewer } from '../../chrome-extension/services/update-channel.js';
import { claudePrefillUrl, buildPrompt, MAX_PREFILL } from '../../chrome-extension/services/prompt-builder.js';

const fx = JSON.parse(readFileSync(new URL('../fixtures/channel-signature.json', import.meta.url)));
const read = (f) => readFileSync(new URL('../../content/' + f, import.meta.url), 'utf8');
const content = { routes: JSON.parse(read('routes.json')), commands: JSON.parse(read('commands.json')), guides: JSON.parse(read('guides.json')) };

test('assinatura gerada em Python é aceita pela extensão', async () => {
  assert.equal(await verifySignature(fx.payload, fx.signature, fx.publicKeyJwk), true);
});

test('payload alterado ou assinatura ausente é recusado', async () => {
  const tampered = structuredClone(fx.payload); tampered.content.version = '9.9.10';
  assert.equal(await verifySignature(tampered, fx.signature, fx.publicKeyJwk), false);
  assert.equal(await verifySignature(fx.payload, '', fx.publicKeyJwk), false);
});

test('JSON canônico ordena chaves em qualquer nível', () => {
  assert.equal(canonical({ b: 1, a: { d: [2, { z: 1, y: 2 }], c: 'ç' } }), '{"a":{"c":"ç","d":[2,{"y":2,"z":1}]},"b":1}');
});

test('conteúdo atual do repositório passa na validação estrutural', () => {
  assert.deepEqual(validateContent(content), []);
});

test('conteúdo quebrado é recusado', () => {
  const bad = structuredClone(content);
  bad.routes.screens[0].match.hashPattern = '(';
  bad.commands.commands[0].nivel = 7;
  assert.ok(validateContent(bad).length >= 2);
  assert.ok(validateContent({}).length >= 3);
});

// Canal simulado em memória, assinado com chave gerada no teste.
async function makeChannel({ version = '0.3.0', tamperFile = false, crossOrigin = false, wrongKey = false } = {}) {
  const kp = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
  const other = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
  const base = 'https://canal.exemplo/';
  const store = {}; const files = {};
  for (const f of ['routes.json', 'commands.json', 'guides.json']) {
    const text = read(f);
    const path = crossOrigin && f === 'guides.json' ? 'https://outro.exemplo/g.json' : `content/${version}/${f}`;
    store[new URL(path, base).href] = tamperFile && f === 'commands.json' ? text.replace('Nível', 'Nivel') + ' ' : text;
    files[f] = { path, sha256: await sha256Hex(text) };
  }
  const payload = { schema: 1, channel: 'stable', content: { version, files }, plugin: { version, minVersion: version } };
  const sig = new Uint8Array(await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, kp.privateKey, new TextEncoder().encode(canonical(payload))));
  store[base + 'stable.json'] = JSON.stringify({ payload, signature: btoa(String.fromCharCode(...sig)) });
  const jwk = await crypto.subtle.exportKey('jwk', (wrongKey ? other : kp).publicKey);
  const config = { channelUrl: base + 'stable.json', publicKeyJwk: { kty: jwk.kty, crv: jwk.crv, x: jwk.x, y: jwk.y } };
  const fetchText = async (u) => { if (!(u in store)) throw new Error('404 ' + u); return store[u]; };
  return { config, fetchText };
}

test('canal válido: baixa, verifica e entrega conteúdo novo', async () => {
  const ch = await makeChannel();
  const r = await fetchChannel({ ...ch, currentContentVersion: '0.2.0' });
  assert.equal(r.status, 'baixado'); assert.equal(r.version, '0.3.0');
  assert.equal(r.info.plugin.minVersion, '0.3.0');
  assert.ok(r.data.commands.commands.length > 0);
});

test('canal com a mesma versão não baixa nada', async () => {
  const ch = await makeChannel({ version: '0.2.0' });
  assert.equal((await fetchChannel({ ...ch, currentContentVersion: '0.2.0' })).status, 'atualizado');
});

test('arquivo adulterado, chave errada ou host externo são recusados', async () => {
  await assert.rejects(fetchChannel({ ...(await makeChannel({ tamperFile: true })), currentContentVersion: '0.2.0' }), /Integridade/);
  await assert.rejects(fetchChannel({ ...(await makeChannel({ wrongKey: true })), currentContentVersion: '0.2.0' }), /Assinatura/);
  await assert.rejects(fetchChannel({ ...(await makeChannel({ crossOrigin: true })), currentContentVersion: '0.2.0' }), /fora do host/);
});

test('canal desativado quando não há URL', async () => {
  assert.equal((await fetchChannel({ config: {}, currentContentVersion: '0.2.0', fetchText: async () => '' })).status, 'desativado');
});

test('rollback volta para a versão anterior e depois para a embutida', () => {
  let c = promote(null, '0.3.0', { a: 1 });
  c = promote(c, '0.4.0', { a: 2 });
  assert.equal(c.active.version, '0.4.0'); assert.equal(c.previous.version, '0.3.0');
  c = rollback(c); assert.equal(c.active.version, '0.3.0');
  assert.equal(rollback(c), null);
});

test('comparação de versões', () => {
  assert.ok(isNewer('0.10.0', '0.9.9')); assert.ok(!isNewer('0.2.0', '0.2.0')); assert.ok(!isNewer('0.1.9', '0.2.0'));
});

test('abrir no Claude: URL preenchida e limite de tamanho', () => {
  const cmd = content.commands.commands[0];
  const p = buildPrompt(cmd, { pluginMinVersion: '0.2.0' });
  assert.match(p, /Versão mínima do plugin: 0\.2\.0\./);
  const url = claudePrefillUrl(p);
  assert.ok(url.startsWith('https://claude.ai/new?q='));
  assert.equal(decodeURIComponent(url.split('?q=')[1]), p);
  assert.equal(claudePrefillUrl('x'.repeat(MAX_PREFILL + 1)), null);
});
