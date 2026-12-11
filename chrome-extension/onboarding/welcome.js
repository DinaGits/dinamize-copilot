// Página de boas-vindas (aberta uma vez, na instalação). Sem dados remotos.
const cfg = await (await fetch(chrome.runtime.getURL('data/content-config.json'))).json();
document.querySelectorAll('[data-open]').forEach((b) => b.addEventListener('click', () => chrome.tabs.create({ url: b.dataset.open })));
if (cfg.marketplace) {
  document.getElementById('install-zip').hidden = true;
  document.getElementById('install-marketplace').hidden = false;
  document.getElementById('market').textContent = cfg.marketplace;
  document.getElementById('copy-market').addEventListener('click', async (e) => {
    try { await navigator.clipboard.writeText(cfg.marketplace); e.target.textContent = 'Copiado!'; } catch { e.target.textContent = 'Copie manualmente'; }
  });
  if (cfg.installPageUrl) {
    const page = document.getElementById('install-page');
    page.hidden = false;
    page.addEventListener('click', () => chrome.tabs.create({ url: cfg.installPageUrl }));
  }
}
