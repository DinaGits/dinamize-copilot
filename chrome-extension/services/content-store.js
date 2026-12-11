// Conteúdo da extensão (rotas, comandos, guias): o embutido no pacote + a versão mais nova
// recebida pelo canal assinado (ver update-channel.js). Nunca carrega nem executa código remoto.
import { CONTENT_FILES, isNewer, fetchChannel, promote, rollback } from './update-channel.js';

const CACHE_KEY = 'contentCache';
const INFO_KEY = 'channelInfo';
const PREFS_KEY = 'updatePrefs';

async function bundled(name) {
  const r = await fetch(chrome.runtime.getURL('data/' + name));
  return r.json();
}

export async function getConfig() { return bundled('content-config.json'); }

export async function loadContent() {
  const manifest = await bundled('content-manifest.json');
  const data = { version: manifest.version, embeddedVersion: manifest.version, source: 'embutido', canRollback: false };
  for (const f of CONTENT_FILES) data[f.replace('.json', '')] = await bundled(f);
  if (!(await getConfig()).channelUrl) return data;
  try {
    const { [CACHE_KEY]: cache } = await chrome.storage.local.get(CACHE_KEY);
    // A versão recebida só é usada se não for mais antiga que a embutida (após atualizar a extensão, vale a embutida).
    if (cache?.active && !isNewer(manifest.version, cache.active.version)) {
      Object.assign(data, cache.active.data, { version: cache.active.version, source: 'atualizado', canRollback: true });
    }
  } catch (_) { /* sem cache */ }
  return data;
}

export async function getChannelInfo() {
  return (await chrome.storage.local.get(INFO_KEY))[INFO_KEY] || null;
}

export async function getPrefs() {
  return { autoCheck: true, pluginAck: null, ...((await chrome.storage.local.get(PREFS_KEY))[PREFS_KEY] || {}) };
}
export async function setPrefs(patch) {
  const p = { ...(await getPrefs()), ...patch };
  await chrome.storage.local.set({ [PREFS_KEY]: p });
  return p;
}

const fetchText = async (url) => {
  const r = await fetch(url, { cache: 'no-store', credentials: 'omit' });
  if (!r.ok) throw new Error(`Canal indisponível (HTTP ${r.status}).`);
  return r.text();
};

/** Verifica o canal; se houver conteúdo novo e válido, ativa-o mantendo o anterior para rollback. */
export async function checkForUpdate(currentVersion) {
  const config = await getConfig();
  const r = await fetchChannel({ config, currentContentVersion: currentVersion, fetchText });
  if (r.info) await chrome.storage.local.set({ [INFO_KEY]: r.info });
  if (r.status === 'baixado') {
    const { [CACHE_KEY]: cache } = await chrome.storage.local.get(CACHE_KEY);
    await chrome.storage.local.set({ [CACHE_KEY]: promote(cache, r.version, r.data) });
  }
  return r;
}

/** Verificação automática, no máximo a cada `autoCheckHours`. Falhas são silenciosas. */
export async function autoCheck(currentVersion) {
  const [config, prefs, info] = await Promise.all([getConfig(), getPrefs(), getChannelInfo()]);
  if (!config.channelUrl || !prefs.autoCheck) return null;
  const hours = config.autoCheckHours || 12;
  if (info?.checkedAt && Date.now() - info.checkedAt < hours * 3600e3) return null;
  try { return await checkForUpdate(currentVersion); } catch { return null; }
}

/** Volta para a versão anterior do conteúdo (ou para a embutida). */
export async function rollbackContent() {
  const { [CACHE_KEY]: cache } = await chrome.storage.local.get(CACHE_KEY);
  const next = rollback(cache);
  if (next) await chrome.storage.local.set({ [CACHE_KEY]: next });
  else await chrome.storage.local.remove(CACHE_KEY);
  return next?.active?.version || null;
}
