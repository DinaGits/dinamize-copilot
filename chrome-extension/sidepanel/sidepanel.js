// Dinamize Copilot — painel lateral.
// Toda renderização usa textContent (nenhum HTML vindo de dados é injetado).
import { loadContent, checkForUpdate } from '../services/content-store.js';
import { matchScreen, commandsForScreen, guidesForScreen } from '../services/context-matcher.js';
import { buildPrompt, NIVEIS } from '../services/prompt-builder.js';

const CLAUDE_URL = 'https://claude.ai/new';
const PANEL_URL = 'https://panel.dinamize.com/';
const state = { data: null, ctx: null, match: { screen: null, hash: '' }, cat: null, query: '' };

// ---------- utilidades de DOM ----------
function el(tag, attrs = {}, ...children) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === 'class') n.className = v;
    else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
    else n.setAttribute(k, v === true ? '' : v);
  }
  for (const c of children.flat()) if (c != null && c !== false) n.append(c instanceof Node ? c : document.createTextNode(String(c)));
  return n;
}
const $ = (id) => document.getElementById(id);
function toast(msg) {
  const t = $('toast'); t.textContent = msg; t.hidden = false;
  clearTimeout(toast._t); toast._t = setTimeout(() => { t.hidden = true; }, 2600);
}
const lvl = (n) => el('span', { class: `lvl lvl-${n}`, title: NIVEIS[n] }, `Nível ${n}`);
const badge = (e) => e ? el('span', { class: 'badge', title: 'Nível de evidência' }, e) : null;

// ---------- abas ----------
document.querySelectorAll('.tabs button').forEach((b) => b.addEventListener('click', () => selectTab(b.dataset.tab)));
function selectTab(name) {
  document.querySelectorAll('.tabs button').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.tab === name)));
  document.querySelectorAll('.tab').forEach((s) => s.classList.toggle('active', s.id === 'tab-' + name));
}

// ---------- folha (detalhes) ----------
function openSheet(...nodes) { const c = $('sheet-content'); c.replaceChildren(...nodes); $('sheet').hidden = false; }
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
  const prompt = buildPrompt(c, { screen: state.match.screen, hash: state.match.hash });
  const ta = el('textarea', { 'aria-label': 'Prompt preparado (editável)' }); ta.value = prompt;
  const confirmNeeded = c.nivel >= 4;
  openSheet(
    el('h2', {}, c.nome, ' ', lvl(c.nivel), badge(c.evidencia)),
    el('p', { class: 'muted' }, c.descricao),
    confirmNeeded ? el('div', { class: 'alert warning' }, 'Ação crítica: o Claude vai preparar tudo e pedir sua aprovação explícita antes de enviar, agendar, ativar, publicar, importar ou excluir.') : null,
    el('dl', {},
      el('dt', {}, 'Objetivo'), el('dd', {}, c.objetivo),
      el('dt', {}, 'Categoria'), el('dd', {}, c.categoria),
      el('dt', {}, 'Skills'), el('dd', {}, c.skills.join(', ')),
      el('dt', {}, 'Pré-requisitos'), el('dd', {}, c.prerequisitos.length ? c.prerequisitos.join('; ') : 'Nenhum'),
      el('dt', {}, 'Confirmação'), el('dd', {}, c.confirmacao),
    ),
    el('h3', {}, 'Prompt (edite os [campos] antes de usar)'),
    ta,
    el('div', { class: 'row' },
      el('button', { class: 'btn', onclick: async () => {
        if (await copy(ta.value)) { chrome.tabs.create({ url: CLAUDE_URL }); toast('Prompt copiado. Cole no Claude (Ctrl+V).'); }
        else toast('Não foi possível copiar.');
      } }, 'Copiar e abrir o Claude'),
      el('button', { class: 'btn ghost', onclick: async () => toast((await copy(ta.value)) ? 'Prompt copiado.' : 'Não foi possível copiar.') }, 'Só copiar'),
    ),
    el('p', { class: 'muted', style: 'font-size:12px;margin-top:10px' },
      'Para o Claude operar a Dinamize por você, cole o prompt no painel do Claude in Chrome com esta aba aberta. O plugin Dinamize Copilot precisa estar instalado na sua conta Claude.'),
  );
}

// ---------- aba: Esta tela ----------
function renderInicio() {
  const root = $('tab-inicio');
  const { data, ctx, match } = state;
  const chip = $('ctx-chip');
  if (!ctx?.onDinamize) {
    chip.textContent = 'Fora da Dinamize'; chip.className = 'chip muted';
    root.replaceChildren(
      el('div', { class: 'card' },
        el('h2', {}, 'Abra a Dinamize para começar'),
        el('p', { class: 'muted' }, 'O Dinamize Copilot reconhece a tela do painel e sugere o que fazer. Fora da Dinamize, você ainda pode usar a biblioteca de comandos e os guias.'),
        el('div', { class: 'row' }, el('button', { class: 'btn', onclick: () => chrome.tabs.create({ url: PANEL_URL }) }, 'Abrir o painel Dinamize'))),
      el('h3', {}, 'Comandos gerais'),
      ...commandsForScreen(null, data.commands.commands).map(commandCard),
    );
    return;
  }
  const s = match.screen;
  chip.textContent = s ? `${s.module} · ${s.name}` : 'Tela não mapeada'; chip.className = 'chip';
  const nodes = [];
  if (s) {
    nodes.push(el('div', { class: 'card screen' },
      el('div', { class: 'crumb' }, s.product === 'studio' ? 'Dinamize Studio' : 'Dinamize Marketing', ' › ', s.module),
      el('h2', {}, s.name, badge(s.evidence)),
      el('p', {}, s.description)));
    s.alerts.forEach((a) => nodes.push(el('div', { class: `alert ${a.level}` }, a.text, badge(a.evidence))));
    if (s.tips.length) nodes.push(el('h3', {}, 'Boas práticas'), el('ul', { class: 'tips' }, s.tips.map((t) => el('li', {}, t.text, badge(t.evidence)))));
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
    badge(g.evidencia));
}
async function showGuide(g) {
  const key = 'check:' + g.id;
  const saved = (await chrome.storage.local.get(key))[key] || {};
  openSheet(
    el('h2', {}, g.titulo, badge(g.evidencia)),
    el('ol', { class: 'steps' }, g.passos.map((p) => el('li', {}, p))),
    el('h3', {}, 'Checklist'),
    ...g.checklist.map((item, i) => {
      const cb = el('input', { type: 'checkbox', id: `${g.id}-${i}` }); cb.checked = !!saved[i];
      cb.addEventListener('change', () => { saved[i] = cb.checked; chrome.storage.local.set({ [key]: saved }); });
      return el('label', { class: 'check', for: `${g.id}-${i}` }, cb, item);
    }),
    el('p', { class: 'muted', style: 'font-size:12px' }, 'Fonte: ', g.fonte),
  );
}
function renderGuias() {
  $('tab-guias').replaceChildren(el('p', { class: 'muted' }, 'Passo a passo e checklists validados no treinamento do Dinamize Copilot.'), ...state.data.guides.guides.map(guideCard));
}

// ---------- aba: Configurar ----------
async function renderConfig() {
  const key = 'setupChecks';
  const saved = (await chrome.storage.local.get(key))[key] || {};
  const items = [
    ['plano', 'Tenho um plano pago do Claude (Pro, Max, Team ou Enterprise).'],
    ['plugin', 'Instalei o plugin Dinamize Copilot na minha conta Claude.'],
    ['chrome', 'Instalei e entrei no Claude in Chrome (necessário para o Claude operar a Dinamize).'],
    ['login', 'Estou logado no painel da Dinamize neste navegador.'],
  ];
  const ver = el('span', {}, `${state.data.version} (${state.data.source})`);
  $('tab-config').replaceChildren(
    el('h2', {}, 'Preparar o ambiente'),
    el('p', { class: 'muted' }, 'A extensão funciona sozinha como guia. Para o Claude executar tarefas, complete os itens abaixo.'),
    ...items.map(([id, text]) => {
      const cb = el('input', { type: 'checkbox', id: 'setup-' + id }); cb.checked = !!saved[id];
      cb.addEventListener('change', () => { saved[id] = cb.checked; chrome.storage.local.set({ [key]: saved }); });
      return el('label', { class: 'check', for: 'setup-' + id }, cb, text);
    }),
    el('h3', {}, 'Como instalar o plugin'),
    el('ol', { class: 'steps' },
      el('li', {}, 'Baixe o arquivo do plugin enviado pela Dinamize (dinamize-copilot-cliente.zip).'),
      el('li', {}, 'No Claude: Personalizar → Plugins → Adicionar → Enviar plugin, e selecione o arquivo.'),
      el('li', {}, 'Em empresas (Team/Enterprise), o administrador pode distribuir o plugin para todos.'),
      el('li', {}, 'Teste: no Claude, escreva "Nexos".')),
    el('div', { class: 'row' },
      el('button', { class: 'btn ghost', onclick: () => chrome.tabs.create({ url: CLAUDE_URL }) }, 'Abrir o Claude'),
      el('button', { class: 'btn ghost', onclick: () => chrome.tabs.create({ url: 'https://claude.com/claude-for-chrome' }) }, 'Conhecer o Claude in Chrome')),
    el('h3', {}, 'Conteúdo'),
    el('p', {}, 'Versão do conteúdo: ', ver),
    el('div', { class: 'row' }, el('button', { class: 'btn ghost small', onclick: async () => {
      try {
        const r = await checkForUpdate();
        toast(r.status === 'desativado' ? 'Atualização remota não configurada nesta versão.' : r.status === 'baixado' ? `Conteúdo ${r.version} baixado. Reabra o painel.` : 'Conteúdo já está atualizado.');
      } catch (e) { toast('Falha ao atualizar: ' + e.message); }
    } }, 'Verificar atualização')),
    el('h3', {}, 'Privacidade'),
    el('p', { class: 'muted', style: 'font-size:12px' }, 'A extensão só lê o endereço e o título das abas da Dinamize e textos de botões quando você pede um destaque. Ela não lê dados de contatos, não executa ações na plataforma e não envia nada a servidores. O prompt só vai para o Claude quando você copia e cola.'),
  );
}

// ---------- contexto ----------
function applyContext(ctx) {
  state.ctx = ctx;
  state.match = ctx?.url ? matchScreen(ctx.url, state.data.routes.screens) : { screen: null, hash: '' };
  renderInicio();
}
chrome.runtime.onMessage.addListener((msg) => { if (msg?.type === 'context' && state.data) applyContext(msg.context); });

(async function init() {
  state.data = await loadContent();
  renderComandos(); renderGuias(); renderConfig();
  const ctx = await chrome.runtime.sendMessage({ type: 'getContext' }).catch(() => null);
  applyContext(ctx);
})();
