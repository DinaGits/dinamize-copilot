// Página de boas-vindas (aberta uma vez, na instalação). Sem dados remotos.
const cfg = await (await fetch(chrome.runtime.getURL('data/content-config.json'))).json();
document.querySelectorAll('[data-open]').forEach((b) => b.addEventListener('click', () => chrome.tabs.create({ url: b.dataset.open })));
const market = document.getElementById('market');
market.textContent = cfg.marketplace || 'peça o endereço ao seu CS Dinamize';
document.getElementById('copy-market').addEventListener('click', async (e) => {
  try { await navigator.clipboard.writeText(cfg.marketplace || ''); e.target.textContent = 'Copiado!'; } catch { e.target.textContent = 'Copie manualmente'; }
});
const ip = document.getElementById('install-page');
if (cfg.installPageUrl) ip.addEventListener('click', () => chrome.tabs.create({ url: cfg.installPageUrl }));
else ip.hidden = true;
