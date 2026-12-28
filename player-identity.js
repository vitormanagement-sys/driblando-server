// Identidade do jogador para a regra "nunca 2 iguais na mesma equipa".
//
// O mesmo jogador aparece em vários plantéis (clubes/eras diferentes,
// ALL STAR, STREETS, equipa comprada) e às vezes com grafias diferentes:
// acentos (Kaká/Kaka, Matić/Matic), caixa (ter Stegen/Ter Stegen) ou
// nome curto vs completo (Quaresma/Ricardo Quaresma, Nasri/Samir Nasri,
// Bacca/Carlos Bacca, Navas/Keylor Navas, Rogério/Rogerio Ceni).
// A chave normaliza acentos/caixa/pontuação e resolve os aliases
// confirmados na auditoria dos dados (2026-12-28). Falsos amigos NÃO
// são fundidos: Dembélé (PSG, Ousmane) != Mousa Dembélé, Allan
// (Nápoles/Everton) != Allan Saint-Maximin, Pablo (Bordéus) !=
// Pablo Zabaleta, Ricardo (GR Sporting) != Ricardo Quaresma,
// Fernando (Porto/Sevilha) != Fernando Redondo, Juninho (Lyon) !=
// Juninho Paulista, Paulista (Valência) != Juninho Paulista.
//
// A chave é só interna: o nome mostrado no ecrã continua o real.

const ALIASES = {
  quaresma: 'ricardo quaresma',
  nasri: 'samir nasri',
  bacca: 'carlos bacca',
  navas: 'keylor navas',
  rogerio: 'rogerio ceni',
  taarabt: 'adel taarabt',
  balotelli: 'mario balotelli',
};

export function playerKey(name) {
  const base = String(name || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
  return ALIASES[base] || base;
}

// Conjunto de chaves dos jogadores já escolhidos por uma equipa.
// team: array de 11 com null ou [nome, posição, overall, ...].
export function teamKeys(team) {
  const keys = new Set();
  (team || []).forEach((p) => { if (p && p[0]) keys.add(playerKey(p[0])); });
  return keys;
}

export function teamHas(team, name) {
  return teamKeys(team).has(playerKey(name));
}

// Opções válidas para UMA equipa a partir de um plantel/pool:
// exclui quem já está no XI dessa equipa e quem já saiu do quadro
// nesta ronda (takenKeys), sem duplicar identidades dentro das
// próprias opções. Mantém a ordem recebida (baralhada por quem chama),
// por isso as 7 apresentadas completam-se com os seguintes do plantel.
export function optionsForTeam(pool, team, takenKeys) {
  const mine = teamKeys(team);
  const seen = new Set();
  return (pool || []).filter((p) => {
    if (!p || !p[0]) return false;
    const k = playerKey(p[0]);
    if (mine.has(k) || (takenKeys && takenKeys.has(k)) || seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

// Verdadeiro se a equipa não tem nenhum jogador repetido.
export function teamHasNoDuplicates(team) {
  const seen = new Set();
  for (const p of team || []) {
    if (!p || !p[0]) continue;
    const k = playerKey(p[0]);
    if (seen.has(k)) return false;
    seen.add(k);
  }
  return true;
}
