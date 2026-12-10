// Carrega o conteúdo (rotas, comandos, guias) embutido na extensão e, se configurado,
// uma versão mais nova publicada como DADOS (JSON) em um host aprovado, com verificação SHA-256.
// Nunca carrega nem executa código remoto (política MV3).

const FILES = ['routes.json', 'commands.json', 'guides.json'];
const CACHE_KEY = 'contentCache';

async function bundled(name) {
  const r = await fetch(chrome.runtime.getURL('data/' + name));
  return r.json();
}

export async function sha256Hex(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export function isNewer(a, b) {
  const pa = String(a).split('.').map(Number), pb = String(b).split('.').map(Number);
  for (let i = 0; i < 3; i++) { if ((pa[i] || 0) !== (pb[i] || 0)) return (pa[i] || 0) > (pb[i] || 0); }
  return false;
}

export async function loadContent() {
  const manifest = await bundled('content-manifest.json');
  const data = { version: manifest.version, source: 'embutido' };
  for (const f of FILES) data[f.replace('.json', '')] = await bundled(f);
  try {
    const { [CACHE_KEY]: cache } = await chrome.storage.local.get(CACHE_KEY);
    if (cache && isNewer(cache.version, manifest.version)) {
      Object.assign(data, cache.data, { version: cache.version, source: 'atualizado' });
    }
  } catch (_) { /* sem cache */ }
  return data;
}

/** Busca atualização se a extensão tiver um host de conteúdo configurado (remoteManifestUrl). */
export async function checkForUpdate() {
  const cfg = await bundled('content-config.json');
  if (!cfg.remoteManifestUrl) return { status: 'desativado' };
  const local = await bundled('content-manifest.json');
  const remote = await (await fetch(cfg.remoteManifestUrl, { cache: 'no-store' })).json();
  if (!isNewer(remote.version, local.version)) return { status: 'atualizado', version: local.version };
  const base = new URL('.', cfg.remoteManifestUrl);
  const out = {};
  for (const f of FILES) {
    const text = await (await fetch(new URL(f, base), { cache: 'no-store' })).text();
    if ((await sha256Hex(text)) !== remote.files[f]) throw new Error('Integridade inválida em ' + f);
    out[f.replace('.json', '')] = JSON.parse(text);
  }
  await chrome.storage.local.set({ [CACHE_KEY]: { version: remote.version, data: out, at: Date.now() } });
  return { status: 'baixado', version: remote.version };
}
