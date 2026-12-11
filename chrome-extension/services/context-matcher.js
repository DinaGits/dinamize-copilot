// Identifica a tela da Dinamize a partir da URL. Puro (testável em Node).

/** @returns {{screen: object|null, hash: string, host: string}} */
export function matchScreen(url, screens) {
  let u;
  try { u = new URL(url); } catch { return { screen: null, hash: '', host: '' }; }
  const host = u.hostname;
  if (u.protocol !== 'https:') return { screen: null, hash: '', host: '' };
  const hash = u.hash.startsWith('#/')
    ? '#!' + u.hash.slice(1)
    : u.hash.startsWith('#!/')
      ? u.hash
      : u.pathname.startsWith('/mkt/') ? '#!' + u.pathname + u.search : '';
  for (const s of screens) {
    if (s.match.host !== host) continue;
    try {
      if (new RegExp(s.match.hashPattern).test(hash)) return { screen: s, hash, host };
    } catch { /* padrão inválido: ignora */ }
  }
  return { screen: null, hash, host };
}

/** Rota sem ids numéricos (evita levar identificadores da conta para o prompt). */
export function sanitizeRoute(hash) {
  return (hash || '').replace(/\/\d+(?=\/|$|\?)/g, '/<id>').slice(0, 120);
}

/** Comandos aplicáveis à tela (contexto "*" vale para todas), ordenados por sugestão da tela. */
export function commandsForScreen(screen, commands) {
  if (!screen) return commands.filter((c) => c.contexto.includes('*')).slice(0, 6);
  const order = screen.suggestions || [];
  const byId = new Map(commands.map((c) => [c.id, c]));
  const suggested = order.map((id) => byId.get(id)).filter(Boolean);
  const extra = commands.filter((c) => !order.includes(c.id) && c.contexto.includes(screen.id));
  return [...suggested, ...extra];
}

export function guidesForScreen(screen, guides) {
  if (!screen) return [];
  const ids = new Set(screen.guides || []);
  return guides.filter((g) => ids.has(g.id) || g.contexto.includes(screen.id));
}
