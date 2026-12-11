// Dinamize Copilot — service worker (MV3).
// Só lê a URL/título de abas da Dinamize (host_permissions) e repassa ao painel lateral.
// Não executa ações na plataforma e não envia dados para servidores (o painel só BAIXA o canal público assinado).

const DINAMIZE_HOSTS = ['panel.dinamize.com', 'studio.dinamize.com.br'];

chrome.runtime.onInstalled.addListener((details) => {
  chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true }).catch(() => {});
  if (details.reason === 'install') chrome.tabs.create({ url: chrome.runtime.getURL('onboarding/welcome.html') }).catch(() => {});
});

function isDinamize(url) {
  try { return DINAMIZE_HOSTS.includes(new URL(url).hostname); } catch { return false; }
}

async function publishContext(tab) {
  if (!tab) return;
  // Sem permissão "tabs", tab.url só vem preenchida para os hosts da Dinamize.
  const ctx = tab.url && isDinamize(tab.url)
    ? { tabId: tab.id, url: tab.url, title: tab.title || '', onDinamize: true }
    : { tabId: tab.id, url: null, title: '', onDinamize: false };
  await chrome.storage.session.set({ currentContext: ctx }).catch(() => {});
  chrome.runtime.sendMessage({ type: 'context', context: ctx }).catch(() => {});
}

async function refreshActive() {
  const [tab] = await chrome.tabs.query({ active: true, lastFocusedWindow: true });
  publishContext(tab);
}

chrome.tabs.onActivated.addListener(refreshActive);
chrome.tabs.onUpdated.addListener((tabId, info, tab) => {
  if (tab.active && (info.url || info.status === 'complete' || info.title)) publishContext(tab);
});
chrome.windows.onFocusChanged.addListener(refreshActive);

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg?.type === 'nav' && sender.tab) {
    publishContext({ ...sender.tab, url: msg.url, title: msg.title || sender.tab.title });
  } else if (msg?.type === 'getContext') {
    refreshActive().then(() => chrome.storage.session.get('currentContext'))
      .then((r) => sendResponse(r.currentContext || null));
    return true;
  }
  return false;
});
