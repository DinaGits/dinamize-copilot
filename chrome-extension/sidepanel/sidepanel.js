// Dinamize Copilot — painel lateral.
// Toda renderização usa textContent (nenhum HTML vindo de dados é injetado).
import { loadContent, checkForUpdate, autoCheck, rollbackContent, getConfig, getChannelInfo, getPrefs, setPrefs } from '../services/content-store.js';
import { isNewer } from '../services/update-channel.js';
import { matchScreen, commandsForScreen, guidesForScreen } from '../services/context-matcher.js';
import { NIVEIS } from '../services/prompt-builder.js';

const PANEL_URL = 'https://panel.dinamize.com/';
const EXT_VERSION = chrome.runtime.getManifest().version;
const state = { data: null, ctx: null, match: { screen: null, hash: '' }, cat: null, query: '', config: {}, info: null, prefs: {} };

// ---------- utilidades de DOM ----------
function el(tag, attrs = {}, ...children) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === 'class') n.className = v;
    else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
    else n.setAttribute(k, v === true ? '' : v);
  }
  n.append(...visibleChildren(children.flat()));
  return n;
}
function visibleChildren(children) {
  return children.filter((child) => child != null && child !== false);
}

const $ = (id) => document.getElementById(id);
function toast(msg) {
  const t = $('toast'); t.textContent = msg; t.hidden = false;
  clearTimeout(toast._t); toast._t = setTimeout(() => { t.hidden = true; }, 2600);
}
const lvl = (n) => el('span', { class: `lvl lvl-${n}`, title: NIVEIS[n] }, `Nível ${n}`);

// ---------- abas ----------
document.querySelectorAll('.tabs button').forEach((b) => b.addEventListener('click', () => selectTab(b.dataset.tab)));
function selectTab(name) {
  document.querySelectorAll('.tabs button').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.tab === name)));
  document.querySelectorAll('.tab').forEach((s) => s.classList.toggle('active', s.id === 'tab-' + name));
}

// ---------- folha (detalhes) ----------
function openSheet(...nodes) { const c = $('sheet-content'); c.replaceChildren(...visibleChildren(nodes)); $('sheet').hidden = false; }
function closeSheet() { $('sheet').hidden = true; }
$('sheet-close').addEventListener('click', closeSheet);
$('sheet').addEventListener('click', (e) => { if (e.target.id === 'sheet') closeSheet(); });

// ---------- ações ----------
async function copy(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch { return false; }
}
async function highlight(text) {
  if (!state.ctx?.onDinamize) return toast('Abra a Dinamize nesta aba.');
  try {
    const r = await chrome.tabs.sendMessage(state.ctx.tabId, { type: 'highlight', text });
    toast(r?.count ? `Destacado: "${text}"` : `"${text}" não está visível nesta tela.`);
  } catch { toast('Recarregue a página da Dinamize para ativar o destaque.'); }
}

// ---------- comando ----------
function commandCard(c) {
  return el('div', { class: 'card cmd', role: 'button', tabindex: '0', onclick: () => showCommand(c), onkeydown: (e) => { if (e.key === 'Enter') showCommand(c); } },
    el('div', {}, el('div', { class: 't' }, c.nome), el('div', { class: 'd' }, c.descricao)),
    lvl(c.nivel));
}

function showCommand(c) {
  openSheet(
    el('h2', {}, c.nome, ' ', lvl(c.nivel)),
    el('p', {}, c.objetivo),
    c.prerequisitos.length ? el('ul', {}, c.prerequisitos.map((item) => el('li', {}, item))) : null,
    c.nivel >= 3 ? el('p', { class: 'alert warning' }, 'Revise a proposta do Claude e aprove explicitamente antes de qualquer ação crítica.') : null,
    nativeGuide(),
  );
}

function nativeGuide() {
  return el('div', { class: 'card' },
    el('h3', {}, 'Converse no Claude in Chrome'),
    el('p', {}, 'Na aba da Dinamize, abra o painel Cowork pelo ícone da extensão oficial do Claude. Descreva o que deseja fazer com suas próprias palavras. Acompanhe e aprove as ações no painel do Claude. Se o painel clássico abrir, use o Cowork com Claude in Chrome conectado.'),
    el('button', { class: 'btn ghost small', onclick: () => { closeSheet(); selectTab('config'); } }, 'Configurar o Claude'));
}

// ---------- avisos de atualização ----------
function updateBanners() {
  if (!state.config.channelUrl) return [];
  const out = [];
  const plug = state.info?.plugin;
  const known = state.prefs.pluginAck || EXT_VERSION;
  if (plug?.version && isNewer(plug.version, known)) {
    out.push(el('div', { class: 'alert info' },
      el('strong', {}, `Nova versão do plugin no Claude: ${plug.version}. `),
      'Atualize para receber os conhecimentos novos.',
      el('div', { class: 'row', style: 'margin-top:8px' },
        el('button', { class: 'btn small', onclick: () => selectTab('config') }, 'Como atualizar'),
        el('button', { class: 'btn ghost small', onclick: async () => { state.prefs = await setPrefs({ pluginAck: plug.version }); renderInicio(); } }, 'Já atualizei'))));
  }
  const ext = state.info?.extension;
  if (ext?.version && isNewer(ext.version, EXT_VERSION)) {
    out.push(el('div', { class: 'alert info' }, `Nova versão da extensão: ${ext.version}. `,
      'Se instalou pela Chrome Web Store, ela se atualiza sozinha. Se instalou pelo arquivo, baixe a nova versão na página de instalação.'));
  }
  return out;
}

// ---------- aba: Esta tela ----------
function renderInicio() {
  const root = $('tab-inicio');
  const { data, ctx, match } = state;
  const chip = $('ctx-chip');
  if (!ctx?.onDinamize) {
    chip.textContent = ctx?.unavailable ? 'Contexto indisponível' : 'Fora da Dinamize'; chip.className = 'chip muted';
    root.replaceChildren(
      ...updateBanners(),
      el('div', { class: 'card' },
        el('h2', {}, ctx?.unavailable ? 'Verifique o acesso à aba' : 'Abra a Dinamize para começar'),
        el('p', { class: 'muted' }, ctx?.unavailable
          ? 'Se a Dinamize já estiver aberta, confira o acesso ao site no menu da extensão no Chrome, recarregue a página e tente novamente.'
          : 'O Dinamize Copilot reconhece a tela do painel e sugere o que fazer. Fora da Dinamize, você ainda pode usar a biblioteca de comandos e os guias.'),
        ctx?.unavailable ? el('button', { class: 'btn ghost small', onclick: refreshContext }, 'Verificar aba novamente') : null,
        el('div', { class: 'row' }, el('button', { class: 'btn', onclick: () => chrome.tabs.create({ url: PANEL_URL }) }, 'Abrir o painel Dinamize'))),
      el('h3', {}, 'Comandos gerais'),
      ...commandsForScreen(null, data.commands.commands).map(commandCard),
    );
    return;
  }
  const s = match.screen;
  chip.textContent = s ? [s.module, s.name].filter(Boolean).join(' · ') : 'Tela não mapeada'; chip.className = 'chip';
  const nodes = [...updateBanners(), nativeGuide()];
  if (s) {
    nodes.push(el('div', { class: 'card screen' },
      el('div', { class: 'crumb' }, s.product === 'studio' ? 'Dinamize Studio' : 'Dinamize Marketing', ' › ', s.module),
      el('h2', {}, s.name),
      el('p', {}, s.description)));
    s.alerts.forEach((a) => nodes.push(el('div', { class: `alert ${a.level}` }, a.text)));
    if (s.tips.length) nodes.push(el('h3', {}, 'Boas práticas'), el('ul', { class: 'tips' }, s.tips.map((t) => el('li', {}, t.text))));
    if (s.highlights.length) nodes.push(el('h3', {}, 'Mostrar na tela'), el('div', { class: 'row' },
      s.highlights.map((h) => el('button', { class: 'btn ghost small', onclick: () => highlight(h.text) }, '◎ ', h.label))));
  }
  const cmds = commandsForScreen(s, data.commands.commands);
  nodes.push(el('h3', {}, 'Sugestões para esta tela'), ...cmds.map(commandCard));
  const gs = guidesForScreen(s, data.guides.guides);
  if (gs.length) nodes.push(el('h3', {}, 'Guias desta tela'), ...gs.map(guideCard));
  root.replaceChildren(...nodes);
}

// ---------- aba: Comandos ----------
function renderComandos() {
  const { commands, categories } = state.data.commands;
  const cats = $('cats');
  cats.replaceChildren(...[null, ...categories].map((c) => el('button', {
    class: state.cat === c ? 'on' : '', onclick: () => { state.cat = c; renderComandos(); } }, c || 'Todos')));
  const q = state.query.toLowerCase();
  const list = commands.filter((c) => (!state.cat || c.categoria === state.cat) &&
    (!q || [c.nome, c.descricao, c.objetivo, c.categoria].join(' ').toLowerCase().includes(q)));
  $('lista-comandos').replaceChildren(...(list.length ? list.map(commandCard) : [el('div', { class: 'empty' }, 'Nenhum comando encontrado.')]));
}
$('busca').addEventListener('input', (e) => { state.query = e.target.value; renderComandos(); });

// ---------- aba: Guias ----------
function guideCard(g) {
  return el('div', { class: 'card cmd', role: 'button', tabindex: '0', onclick: () => showGuide(g) },
    el('div', {}, el('div', { class: 't' }, g.titulo), el('div', { class: 'd' }, `${g.passos.length} passos · ${g.checklist.length} itens de checklist`)),
  );
}
async function showGuide(g) {
  const key = 'check:' + g.id;
  const saved = (await chrome.storage.local.get(key))[key] || {};
  openSheet(
    el('h2', {}, g.titulo),
    el('ol', { class: 'steps' }, g.passos.map((p) => el('li', {}, p))),
    el('h3', {}, 'Checklist'),
    ...g.checklist.map((item, i) => {
      const cb = el('input', { type: 'checkbox', id: `${g.id}-${i}` }); cb.checked = !!saved[i];
      cb.addEventListener('change', () => { saved[i] = cb.checked; chrome.storage.local.set({ [key]: saved }); });
      return el('label', { class: 'check', for: `${g.id}-${i}` }, cb, item);
    }),
  );
}
function renderGuias() {
  $('tab-guias').replaceChildren(el('p', { class: 'muted' }, 'Passo a passo e checklists validados no treinamento do Dinamize Copilot.'), ...state.data.guides.guides.map(guideCard));
}

// ---------- aba: Configurar ----------
function link(url, text, cls = 'btn ghost') { return el('button', { class: cls, onclick: () => chrome.tabs.create({ url }) }, text); }
async function renderConfig() {
  const key = 'setupChecks';
  const saved = (await chrome.storage.local.get(key))[key] || {};
  const { config, info, prefs, data } = state;
  const items = [
    ['plano', 'Tenho um plano pago do Claude (Pro, Max, Team ou Enterprise).'],
    ['plugin', 'Instalei o plugin Dinamize Copilot na minha conta Claude.'],
    ['chrome', 'Instalei e entrei no Claude in Chrome (para o Claude operar a Dinamize).'],
    ['login', 'Estou logado no painel da Dinamize neste navegador.'],
  ];
  const auto = el('input', { type: 'checkbox', id: 'auto-check' }); auto.checked = prefs.autoCheck !== false;
  auto.addEventListener('change', async () => { state.prefs = await setPrefs({ autoCheck: auto.checked }); });
  const market = config.marketplace;
  const sections = [
    el('h2', {}, 'Preparar o ambiente'),
    el('p', { class: 'muted' }, 'A lista registra sua configuração manual. Confira a conta, o estado da conexão e as permissões no Claude in Chrome.'),
    ...items.map(([id, text]) => {
      const cb = el('input', { type: 'checkbox', id: 'setup-' + id }); cb.checked = !!saved[id];
      cb.addEventListener('change', () => { saved[id] = cb.checked; chrome.storage.local.set({ [key]: saved }); });
      return el('label', { class: 'check', for: 'setup-' + id }, cb, text);
    }),
    el('h3', {}, 'Instalar ou atualizar o plugin no Claude'),
    el('ol', { class: 'steps' },
      market ? el('li', {}, 'Recomendado: no Claude, abra Personalizar → Plugins → Adicionar marketplace e cole ', el('code', {}, market), '. Depois instale "Dinamize Copilot". Para atualizar, clique em Atualizar no marketplace.') : null,
      el('li', {}, config.installPageUrl
        ? 'Ou baixe o ZIP do plugin na página de instalação e envie em Personalizar → Plugins → Adicionar → Enviar plugin.'
        : 'No Claude, abra Personalizar → Plugins → Adicionar → Enviar plugin e selecione o ZIP do plugin que veio com o pacote de homologação.'),
      el('li', {}, 'Em empresas (Team/Enterprise), o administrador pode instalar para todos.'),
      el('li', {}, 'Teste: no Claude, escreva "Copilot".')),
    el('div', { class: 'row' },
      market ? el('button', { class: 'btn ghost', onclick: async () => toast((await copy(market)) ? 'Endereço do marketplace copiado.' : 'Não foi possível copiar.') }, 'Copiar marketplace') : null,
      config.installPageUrl ? link(config.installPageUrl, 'Página de instalação') : null,
      link('https://claude.ai/', 'Abrir o Claude'),
      link('https://claude.com/claude-for-chrome', 'Claude in Chrome')),
    el('h3', {}, 'Atualizações'),
    el('p', {}, `Extensão ${EXT_VERSION} · conteúdo ${data.version} (${data.source})`),
    config.channelUrl && info ? el('p', { class: 'muted', style: 'font-size:12px' }, `Última verificação: ${new Date(info.checkedAt).toLocaleString('pt-BR')} · plugin mais recente: ${info.plugin?.version || '—'}`) : null,
    config.channelUrl ? el('label', { class: 'check', for: 'auto-check' }, auto, 'Verificar atualizações automaticamente (no máximo 2 vezes por dia)') : null,
    config.channelUrl ? el('div', { class: 'row' },
      el('button', { class: 'btn ghost small', onclick: async () => {
        try {
          const r = await checkForUpdate(state.data.version);
          await refreshMeta();
          if (r.status === 'baixado') { state.data = await loadContent(); renderAll(); }
          toast(r.status === 'desativado' ? 'Canal de atualização não configurado nesta versão.' : r.status === 'baixado' ? `Conteúdo ${r.version} verificado e ativado.` : 'Tudo atualizado.');
        } catch (e) { toast('Atualização não aplicada: ' + e.message); }
      } }, 'Verificar agora'),
      data.canRollback ? el('button', { class: 'btn ghost small', onclick: async () => {
        const v = await rollbackContent(); state.data = await loadContent(); renderAll();
        toast(v ? `Voltou para o conteúdo ${v}.` : 'Voltou para o conteúdo original da extensão.');
      } }, 'Voltar versão anterior') : null) : el('p', { class: 'muted' }, 'Homologação privada. Use os arquivos da mesma execução no GitHub Actions.'),
    el('h3', {}, 'Privacidade'),
    el('p', { class: 'muted', style: 'font-size:12px' }, 'O painel reconhece a tela pela URL da aba ativa e usa textos visíveis para destacar controles. Inicie a conversa no painel oficial do Claude.'),
  ];
  $('tab-config').replaceChildren(...visibleChildren(sections));
}

function renderAll() { renderComandos(); renderGuias(); renderConfig(); renderInicio(); }
async function refreshMeta() {
  [state.config, state.info, state.prefs] = await Promise.all([getConfig(), getChannelInfo(), getPrefs()]);
}

// ---------- contexto ----------
let windowId;
let contextRevision = 0;

async function refreshContext() {
  if (!state.data) return;
  const revision = ++contextRevision;
  let context;
  try {
    const scope = windowId == null ? { lastFocusedWindow: true } : { windowId };
    const [tab] = await chrome.tabs.query({ active: true, ...scope });
    let url = tab?.url;
    if (!url && tab?.id != null) {
      // Em abas sem URL no objeto Tab, só o script já autorizado na Dinamize responde.
      const page = await chrome.tabs.sendMessage(tab.id, { type: 'getPageContext' }, { frameId: 0 }).catch(() => null);
      url = page?.url;
    }
    const match = matchScreen(url, state.data.routes.screens);
    const onDinamize = match.host === 'panel.dinamize.com' || match.host === 'studio.dinamize.com.br';
    context = { tabId: tab?.id, onDinamize, unavailable: !url, match };
  } catch {
    context = { unavailable: true, match: { screen: null } };
  }
  if (revision !== contextRevision) return;
  state.ctx = context;
  state.match = context.match;
  renderInicio();
}

chrome.tabs.onActivated.addListener((info) => {
  if (windowId == null || info.windowId === windowId) void refreshContext();
});
chrome.tabs.onUpdated.addListener((_id, change, tab) => {
  if (tab.active && (windowId == null || tab.windowId === windowId) && (change.url || change.status === 'complete')) {
    void refreshContext();
  }
});
chrome.runtime.onMessage.addListener((msg, sender) => {
  if (msg?.type === 'nav' && sender.frameId === 0 && sender.tab?.active && (windowId == null || sender.tab.windowId === windowId)) {
    void refreshContext();
  }
});

(async function init() {
  state.data = await loadContent();
  await refreshMeta();
  renderComandos(); renderGuias(); renderConfig();
  const currentWindow = await chrome.windows.getCurrent().catch(() => null);
  const browserWindow = currentWindow?.type === 'normal'
    ? currentWindow
    : await chrome.windows.getLastFocused({ windowTypes: ['normal'] }).catch(() => null);
  windowId = browserWindow?.id;
  await refreshContext();
  const r = await autoCheck(state.data.version);
  if (r) {
    await refreshMeta();
    if (r.status === 'baixado') { state.data = await loadContent(); toast(`Conteúdo atualizado para ${r.version}.`); }
    renderAll();
  }
})();
