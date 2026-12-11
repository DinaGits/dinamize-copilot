// Canal de atualização do Dinamize Copilot (somente DADOS — nunca código; política do Manifest V3).
//
// Fluxo: baixa o manifesto do canal (stable.json) → verifica a ASSINATURA ECDSA P-256 com a chave
// pública embutida na extensão → baixa cada arquivo de conteúdo e confere o SHA-256 assinado →
// valida a estrutura → guarda como versão ativa, mantendo a anterior para "Voltar versão".
// Funções puras recebem fetch/storage por parâmetro para poderem ser testadas em Node.

export const CONTENT_FILES = ['routes.json', 'commands.json', 'guides.json'];

export function isNewer(a, b) {
  const pa = String(a).split('.').map(Number), pb = String(b).split('.').map(Number);
  for (let i = 0; i < 3; i++) { if ((pa[i] || 0) !== (pb[i] || 0)) return (pa[i] || 0) > (pb[i] || 0); }
  return false;
}

/** JSON canônico (chaves ordenadas, sem espaços) — igual ao json.dumps(sort_keys=True, separators=(',',':'), ensure_ascii=False). */
export function canonical(v) {
  if (Array.isArray(v)) return '[' + v.map(canonical).join(',') + ']';
  if (v && typeof v === 'object') return '{' + Object.keys(v).sort().map((k) => JSON.stringify(k) + ':' + canonical(v[k])).join(',') + '}';
  return JSON.stringify(v);
}

export async function sha256Hex(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function b64ToBytes(b64) {
  const bin = atob(b64);
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
}

/** Verifica a assinatura (IEEE P1363 r||s, base64) do payload com a chave pública JWK. */
export async function verifySignature(payload, signatureB64, publicJwk) {
  if (!publicJwk || !signatureB64) return false;
  const key = await crypto.subtle.importKey('jwk', { ...publicJwk, ext: true }, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']);
  return crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, key, b64ToBytes(signatureB64), new TextEncoder().encode(canonical(payload)));
}

/** Validação estrutural mínima do conteúdo antes de usar (protege contra conteúdo quebrado). */
export function validateContent(c) {
  const errs = [];
  const screens = c?.routes?.screens;
  if (!Array.isArray(screens) || !screens.length) errs.push('routes.screens vazio');
  else for (const s of screens) {
    if (!s.id || !s.name || !s.match?.hashPattern) { errs.push('tela incompleta ' + (s.id || '?')); continue; }
    try { new RegExp(s.match.hashPattern); } catch { errs.push('regex inválida ' + s.id); }
    for (const k of ['alerts', 'tips', 'highlights', 'suggestions', 'guides']) if (!Array.isArray(s[k])) errs.push(`tela ${s.id} sem ${k}`);
  }
  const cmds = c?.commands?.commands;
  if (!Array.isArray(cmds) || !cmds.length || !Array.isArray(c?.commands?.categories)) errs.push('commands vazio');
  else for (const k of cmds) {
    for (const f of ['id', 'nome', 'descricao', 'objetivo', 'prompt', 'skills', 'prerequisitos', 'nivel', 'confirmacao', 'contexto']) if (k[f] == null) errs.push(`comando ${k.id || '?'} sem ${f}`);
    if (![1, 2, 3, 4].includes(k.nivel)) errs.push('nível inválido ' + k.id);
    if (k.nivel === 4 && !String(k.confirmacao).startsWith('Sim')) errs.push('nível 4 sem confirmação ' + k.id);
  }
  const guides = c?.guides?.guides;
  if (!Array.isArray(guides)) errs.push('guides inválido');
  else for (const g of guides) if (!g.id || !g.titulo || !Array.isArray(g.passos) || !Array.isArray(g.checklist)) errs.push('guia incompleto ' + (g.id || '?'));
  return errs;
}

/**
 * Consulta o canal e, se houver conteúdo mais novo, baixa, verifica e devolve o novo estado.
 * @param {{config:object, current:{version:string}, fetchText:(url:string)=>Promise<string>}} o
 */
export async function fetchChannel({ config, currentContentVersion, fetchText }) {
  if (!config?.channelUrl) return { status: 'desativado' };
  const channelUrl = new URL(config.channelUrl);
  const manifest = JSON.parse(await fetchText(channelUrl.href));
  const ok = await verifySignature(manifest.payload, manifest.signature, config.publicKeyJwk);
  if (!ok) throw new Error('Assinatura do canal inválida. Atualização recusada.');
  const p = manifest.payload;
  if (p.schema !== 1) throw new Error('Formato de canal não suportado.');
  const info = {
    checkedAt: Date.now(),
    contentVersion: p.content.version,
    plugin: p.plugin || null,
    extension: p.extension || null,
    notes: p.notes || '',
    base: channelUrl.href,
  };
  if (!isNewer(p.content.version, currentContentVersion)) return { status: 'atualizado', info };
  const data = {};
  for (const f of CONTENT_FILES) {
    const entry = p.content.files[f];
    if (!entry) throw new Error('Arquivo ausente no canal: ' + f);
    const url = new URL(entry.path, channelUrl);
    if (url.origin !== channelUrl.origin) throw new Error('Arquivo fora do host do canal: ' + f);
    const text = await fetchText(url.href);
    if ((await sha256Hex(text)) !== entry.sha256) throw new Error('Integridade inválida em ' + f);
    data[f.replace('.json', '')] = JSON.parse(text);
  }
  const errs = validateContent(data);
  if (errs.length) throw new Error('Conteúdo recusado: ' + errs.slice(0, 3).join('; '));
  return { status: 'baixado', version: p.content.version, data, info };
}

/** Novo cache após baixar: a versão ativa anterior vira "previous" (para voltar). */
export function promote(cache, version, data) {
  return { active: { version, data, at: Date.now() }, previous: cache?.active || null };
}

/** Volta para a versão anterior (ou para o conteúdo embutido, se não houver anterior). */
export function rollback(cache) {
  if (!cache?.active) return null;
  return cache.previous ? { active: cache.previous, previous: null } : null;
}
