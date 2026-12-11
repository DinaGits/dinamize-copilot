// Dinamize Copilot — content script (somente panel.dinamize.com e studio.dinamize.com.br).
// 1) Avisa o painel quando a rota (hash da SPA) muda.
// 2) Destaca visualmente um botão/link pelo texto, quando o usuário pede. Não clica, não preenche, não lê dados de contatos.
(() => {
  const send = () => {
    chrome.runtime.sendMessage({ type: 'nav' }).catch(() => {});
  };
  window.addEventListener('hashchange', send);
  window.addEventListener('popstate', send);
  send();

  const CLASS = 'dz-copilot-highlight';
  const clear = () => document.querySelectorAll('.' + CLASS).forEach((el) => el.classList.remove(CLASS));
  const norm = (s) => (s || '').replace(/\s+/g, ' ').trim().toLowerCase();
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden';
  };

  function highlight(text) {
    clear();
    const target = norm(text);
    const candidates = document.querySelectorAll('button, a, [role="button"], input[type="button"], input[type="submit"], label, span, h1, h2, h3');
    const found = [];
    for (const el of candidates) {
      const label = norm(el.innerText || el.value || el.getAttribute('aria-label'));
      if (!label || !visible(el)) continue;
      if (label === target || (label.length <= target.length + 20 && label.includes(target))) found.push(el);
    }
    // Prefere elementos interativos e os mais internos.
    const best = found.filter((el) => !found.some((o) => o !== el && el.contains(o)));
    best.slice(0, 3).forEach((el) => el.classList.add(CLASS));
    if (best[0]) best[0].scrollIntoView({ block: 'center', behavior: 'smooth' });
    setTimeout(clear, 8000);
    return best.length;
  }

  chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
    if (msg?.type === 'getPageContext') sendResponse({ url: location.href });
    else if (msg?.type === 'highlight') sendResponse({ count: highlight(String(msg.text || '')) });
    else if (msg?.type === 'clearHighlight') { clear(); sendResponse({ ok: true }); }
    return false;
  });
})();
