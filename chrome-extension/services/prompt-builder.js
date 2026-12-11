// Monta o prompt que o usuário copia para o Claude. Puro (testável em Node).
import { sanitizeRoute } from './context-matcher.js';

const NIVEIS = {
  1: 'Consulta (somente leitura)',
  2: 'Preparação (rascunho, sem efeito externo)',
  3: 'Alteração (confirmar se o item estiver em uso)',
  4: 'Crítica (exige minha aprovação explícita antes de executar)',
};

export function fillTemplate(text, vars) {
  return text.replace(/\{(tela|modulo|produto|rota)\}/g, (_, k) => vars[k] ?? '');
}

/**
 * @param {object} command item de commands.json
 * @param {{screen?: object|null, hash?: string, pluginMinVersion?: string}} ctx
 */
export function buildPrompt(command, ctx = {}) {
  const s = ctx.screen || null;
  const vars = {
    tela: s ? s.name : 'atual',
    modulo: s ? s.module : 'Dinamize',
    produto: s ? (s.product === 'studio' ? 'Dinamize Studio' : 'Dinamize Marketing') : 'Dinamize',
    rota: sanitizeRoute(ctx.hash || ''),
  };
  const lines = [];
  lines.push('Use o plugin Dinamize Copilot' + (command.skills?.length ? ` (skill ${command.skills[0]})` : '') + '.');
  if (s) lines.push(`Contexto: estou no ${vars.produto}, módulo ${vars.modulo}, tela "${vars.tela}"${vars.rota ? ` (rota ${vars.rota})` : ''}.`);
  if (ctx.pluginMinVersion) lines.push(`Versão mínima do plugin: ${ctx.pluginMinVersion}.`);
  lines.push('');
  lines.push(fillTemplate(command.prompt, vars));
  lines.push('');
  lines.push(`Nível de risco: ${command.nivel} — ${NIVEIS[command.nivel] || ''}.`);
  if (command.nivel >= 3) {
    lines.push('Regras: siga a política de segurança do plugin; não envie, agende, ative, publique, importe, exporte ou exclua nada sem me mostrar o resumo do impacto e receber meu "aprovo".');
  }
  return lines.join('\n').trim();
}

export { NIVEIS };

/** Limite seguro para abrir o Claude com o prompt já preenchido (claude.ai/new?q=, ~14 mil caracteres). */
export const MAX_PREFILL = 12000;
export function claudePrefillUrl(prompt, base = 'https://claude.ai/new') {
  if (!prompt || prompt.length > MAX_PREFILL) return null;
  return `${base}?q=${encodeURIComponent(prompt)}`;
}
