// Táticas/formações do DUEL XI — módulo puro partilhado cliente + servidor.
// O jogador escolhe a formação ANTES do draft; os slots dessa formação são
// onde os jogadores escolhidos entram (com penalização fora de posição) e
// são as posições mostradas no draft (FrameHalf) e no gameplay (simulação CM).
// Códigos de posição = os de data.js: GR LD DC LE MCD MC MO ED PL EE.
// coords: [x%, y%] na metade/campo da própria equipa (GR em baixo, ataque
// em cima), na mesma convenção do CM_HOME_POS original do 4-3-3.
// rows: índices dos slots por linha, do ataque para o GR (draft).
export const DEFAULT_FORMATION = '4-3-3';

export const FORMATIONS = {
  '4-3-3': {
    slots: ['GR', 'LD', 'DC', 'DC', 'LE', 'MCD', 'MC', 'MO', 'ED', 'PL', 'EE'],
    rows: [[8, 9, 10], [5, 6, 7], [1, 2, 3, 4], [0]],
    coords: [[50, 93], [84, 76], [62, 80], [38, 80], [16, 76], [50, 62], [68, 55], [32, 55], [82, 36], [50, 34], [18, 36]],
    numbers: [1, 2, 4, 5, 3, 6, 8, 10, 7, 9, 11],
  },
  '4-4-2': {
    slots: ['GR', 'LD', 'DC', 'DC', 'LE', 'ED', 'MC', 'MC', 'EE', 'PL', 'PL'],
    rows: [[9, 10], [5, 6, 7, 8], [1, 2, 3, 4], [0]],
    coords: [[50, 93], [84, 76], [62, 80], [38, 80], [16, 76], [84, 54], [62, 58], [38, 58], [16, 54], [63, 35], [37, 35]],
    numbers: [1, 2, 4, 5, 3, 7, 8, 6, 11, 9, 10],
  },
  '3-5-2': {
    // Alas (wing-backs) usam ED/EE, os códigos de extremo de data.js.
    slots: ['GR', 'DC', 'DC', 'DC', 'ED', 'MCD', 'MC', 'MO', 'EE', 'PL', 'PL'],
    rows: [[9, 10], [4, 5, 6, 7, 8], [1, 2, 3], [0]],
    coords: [[50, 93], [72, 79], [50, 82], [28, 79], [88, 55], [63, 62], [50, 55], [37, 62], [12, 55], [63, 35], [37, 35]],
    numbers: [1, 2, 4, 5, 7, 6, 8, 10, 3, 9, 11],
  },
  '4-2-3-1': {
    slots: ['GR', 'LD', 'DC', 'DC', 'LE', 'MCD', 'MCD', 'ED', 'MO', 'EE', 'PL'],
    rows: [[10], [7, 8, 9], [5, 6], [1, 2, 3, 4], [0]],
    coords: [[50, 93], [84, 76], [62, 80], [38, 80], [16, 76], [63, 63], [37, 63], [82, 46], [50, 48], [18, 46], [50, 33]],
    numbers: [1, 2, 4, 5, 3, 6, 8, 7, 10, 11, 9],
  },
  '5-3-2': {
    slots: ['GR', 'LD', 'DC', 'DC', 'DC', 'LE', 'MCD', 'MC', 'MO', 'PL', 'PL'],
    rows: [[9, 10], [6, 7, 8], [1, 2, 3, 4, 5], [0]],
    coords: [[50, 93], [88, 73], [68, 80], [50, 82], [32, 80], [12, 73], [50, 62], [68, 54], [32, 54], [63, 35], [37, 35]],
    numbers: [1, 2, 4, 5, 6, 3, 8, 10, 7, 9, 11],
  },
  '3-4-3': {
    // Alas recuados usam LD/LE; frente de 3 com ED/PL/EE.
    slots: ['GR', 'DC', 'DC', 'DC', 'LD', 'MC', 'MC', 'LE', 'ED', 'PL', 'EE'],
    rows: [[8, 9, 10], [4, 5, 6, 7], [1, 2, 3], [0]],
    coords: [[50, 93], [72, 79], [50, 82], [28, 79], [88, 56], [62, 59], [38, 59], [12, 56], [80, 37], [50, 34], [20, 37]],
    numbers: [1, 2, 4, 5, 3, 8, 6, 11, 7, 9, 10],
  },
  '4-1-4-1': {
    slots: ['GR', 'LD', 'DC', 'DC', 'LE', 'MCD', 'ED', 'MC', 'MC', 'EE', 'PL'],
    rows: [[10], [6, 7, 8, 9], [5], [1, 2, 3, 4], [0]],
    coords: [[50, 93], [84, 76], [62, 80], [38, 80], [16, 76], [50, 65], [84, 50], [62, 53], [38, 53], [16, 50], [50, 33]],
    numbers: [1, 2, 4, 5, 3, 6, 7, 8, 10, 11, 9],
  },
  '4-3-1-2': {
    slots: ['GR', 'LD', 'DC', 'DC', 'LE', 'MCD', 'MC', 'MC', 'MO', 'PL', 'PL'],
    rows: [[9, 10], [8], [5, 6, 7], [1, 2, 3, 4], [0]],
    coords: [[50, 93], [84, 76], [62, 80], [38, 80], [16, 76], [50, 63], [68, 56], [32, 56], [50, 47], [63, 34], [37, 34]],
    numbers: [1, 2, 4, 5, 3, 6, 8, 7, 10, 9, 11],
  },
};

export const FORMATION_IDS = Object.keys(FORMATIONS);

// Linha de cada posição (para penalização fora de posição).
export const LINE = { GR: 0, LD: 1, DC: 1, LE: 1, MCD: 2, MC: 2, MO: 2, ED: 3, PL: 3, EE: 3 };

export function isFormation(id) {
  return typeof id === 'string' && Object.prototype.hasOwnProperty.call(FORMATIONS, id);
}

// Validação do servidor/cliente: qualquer valor inválido cai no 4-3-3.
export function normalizeFormation(id) {
  return isFormation(id) ? id : DEFAULT_FORMATION;
}

export function formationDef(id) {
  return FORMATIONS[normalizeFormation(id)];
}
export function formationSlots(id) { return formationDef(id).slots; }
export function formationRows(id) { return formationDef(id).rows; }
export function formationCoords(id) { return formationDef(id).coords; }
export function formationNumbers(id) { return formationDef(id).numbers; }

export function randomFormation(rng) {
  const r = typeof rng === 'function' ? rng : Math.random;
  return FORMATION_IDS[Math.min(FORMATION_IDS.length - 1, Math.floor(r() * FORMATION_IDS.length))];
}

// Penalização de overall interno por jogar fora da posição do slot:
// posição exata 0, mesma linha -3, linha diferente -8 (regra já existente).
// Exceção pesada (pedido do Vitor, 2027-01-01): jogador de campo na baliza
// perde -50 — um 90 passa a valer 40, a média da equipa cai ~4,5 pontos e
// é quase derrota automática, salvo rival muito mais fraco.
export const FIELD_TO_GK_PENALTY = 50;
export function positionPenalty(slotPos, playerPos) {
  if (slotPos === playerPos) return 0;
  if (slotPos === 'GR') return FIELD_TO_GK_PENALTY;
  return LINE[slotPos] === LINE[playerPos] ? 3 : 8;
}

// Melhor slot livre da formação para o jogador p=[nome,pos,overall,...].
// Devolve { index, penalty } ou null se a equipa estiver cheia.
export function bestSlotFor(team, p, formationId) {
  const slots = formationSlots(formationId);
  let best = -1;
  let bestScore = -99;
  team.forEach((slot, i) => {
    if (slot) return;
    // Baliza é último recurso para jogador de campo: nunca o meter a GR
    // havendo qualquer outro slot livre (antes empatava a -6 com a defesa
    // e ganhava por ser o slot 0).
    const sc = slots[i] === p[1] ? 10
      : slots[i] === 'GR' ? -50
      : LINE[slots[i]] === LINE[p[1]] ? 4 : -6;
    if (sc > bestScore) { bestScore = sc; best = i; }
  });
  if (best < 0) return null;
  return { index: best, penalty: positionPenalty(slots[best], p[1]) };
}

// Coloca o jogador no melhor slot livre da formação escolhida.
// Devolve { team, index, penalty, placed } sem mutar a equipa original.
export function placePlayerInFormation(team, p, club, era, formationId) {
  const found = bestSlotFor(team, p, formationId);
  if (!found) return { team, index: -1, penalty: 0, placed: null };
  const next = team.slice();
  const placed = [p[0], p[1], p[2] - found.penalty, club, era];
  next[found.index] = placed;
  return { team: next, index: found.index, penalty: found.penalty, placed };
}
