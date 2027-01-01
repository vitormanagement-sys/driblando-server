// Default import: funciona com ws 7 e 8 (o named export nem sempre é detectado em ESM).
import WebSocket, { WebSocketServer as WSSNamed } from 'ws';
const WebSocketServer = WSSNamed || WebSocket.WebSocketServer || WebSocket.Server;
import { CLUBS } from '../data.js';
import { STREETS_SQUADS, STREETS_CLUBS } from '../streets-squads.js';
Object.assign(CLUBS, STREETS_SQUADS);
import { SOUTH_AMERICA_SQUADS, SOUTH_AMERICA_CLUBS, fixedEraFor } from '../south-america.js';
Object.assign(CLUBS, SOUTH_AMERICA_SQUADS);
import { BRAZIL_SQUADS, BRAZIL_CLUBS } from '../brazil.js';
import { MEXICO_SQUADS, MEXICO_CLUBS } from '../mexico.js';
Object.assign(CLUBS, BRAZIL_SQUADS); // Brasileirão 12x3 eras
Object.assign(CLUBS, MEXICO_SQUADS); // Mexicana 8x3 eras
for (const c of BRAZIL_CLUBS) { const y = fixedEraFor(c); if (y) CLUBS[c][y] = SOUTH_AMERICA_SQUADS[c][y]; }
import { normalizeFormation, formationSlots, placePlayerInFormation } from '../tactics.js';
import { playerKey, teamHas, optionsForTeam } from '../player-identity.js';


// Marcador variado (2026-12-30, queixa "todos os jogos terminam 2-1";
// 2027-01-01, dois jogos 3-2 seguidos e pedido explicito de 6-0/1-0/4-0):
// vencedor continua a ser o overall mais forte; so o marcador varia.
// Vencido 0-3 golos (baliza a zero frequente), margem 1-6 (goleadas
// possiveis e mais provaveis quanto maior a diferenca), vencedor ate 8,
// empate 0-0 a 3-3. Simulado: diff total 11 -> 1-0 ~17%, 4-0 ~4%,
// 6-0 ~1%, 3-2 ~7%; diff 55 -> 4-0 ~8%, 6-0 ~3%.
function variedScore(totalDiff) {
  if (!totalDiff) { const r = Math.random(); const g = r < 0.22 ? 0 : r < 0.68 ? 1 : r < 0.92 ? 2 : 3; return [g, g]; }
  const adv = Math.min(1, Math.abs(totalDiff) / 55);
  const lr = Math.random();
  const loser = lr < 0.40 + adv * 0.14 ? 0 : lr < 0.76 + adv * 0.05 ? 1 : lr < 0.94 + adv * 0.02 ? 2 : 3;
  const mr = Math.random();
  const margin = mr < 0.44 - adv * 0.20 ? 1 : mr < 0.70 - adv * 0.20 ? 2 : mr < 0.86 - adv * 0.14 ? 3 : mr < 0.94 - adv * 0.07 ? 4 : mr < 0.982 - adv * 0.032 ? 5 : 6;
  const winner = Math.min(8, loser + margin);
  return totalDiff > 0 ? [winner, loser] : [loser, winner];
}

const PORT = process.env.PORT || 8080;
const ERAS = ['00', '10', '20'];
const CLUB_NAMES = Object.keys(CLUBS);
const PICK_SECONDS = 25;
const CHALLENGE_TIMEOUT_MS = 30000;
const WIN_REWARD_COINS = 150;

// Mesmas ligas do cliente (App.js LEAGUES). Champions joga sempre na era '20'.
const LEAGUES = {
  laliga: ['Real Madrid', 'Barcelona', 'Atlético', 'Valencia', 'Villarreal', 'Betis', 'Sevilla', 'Deportivo'],
  premier: ['Man United', 'Liverpool', 'Arsenal', 'Everton', 'Bolton', 'Newcastle', 'Man City'],
  seriea: ['Juventus', 'Milan', 'Inter', 'Napoli', 'Roma', 'Lazio', 'Fiorentina', 'Atalanta', 'Parma'],
  bundesliga: ['Bayern', 'Dortmund', 'Leverkusen', 'Schalke', 'Hamburgo', 'Gladbach', 'Stuttgart', 'Werder Bremen'],
  ligue1: ['PSG', 'Marseille', 'Lyon', 'Monaco', 'Lille', 'Saint-Étienne', 'Bordeaux', 'Nantes'],
  champions: ['Real Madrid', 'Barcelona', 'Man City', 'Liverpool', 'Bayern', 'PSG', 'Arsenal', 'Inter', 'Atlético', 'Dortmund', 'FC Porto', 'Benfica'],
  libertadores: ['Flamengo', 'Palmeiras', 'Santos', 'Boca Juniors', 'River Plate', 'Sao Paulo', 'Gremio', 'Corinthians', 'Atletico Mineiro', ...SOUTH_AMERICA_CLUBS],
  brasileira: BRAZIL_CLUBS,
  mexicana: MEXICO_CLUBS,
  streets: STREETS_CLUBS,
};

// Nome de perfil: 3-16 caracteres, letras (incl. acentos), números, _ . -
const NAME_RE = /^[\p{L}\p{N}_.\-]{3,16}$/u;

const rnd = (a) => a[Math.floor(Math.random() * a.length)];
const shuffle = (a) => a.slice().sort(() => Math.random() - 0.5);
const send = (ws, obj) => { if (ws && ws.readyState === 1) ws.send(JSON.stringify(obj)); };
// Equipas ALL STAR raras: uma por liga nacional original, ~5% de sair no sorteio.
const ALL_STARS = { seriea: 'ALL STAR ITÁLIA', laliga: 'ALL STAR ESPANHA', premier: 'ALL STAR INGLATERRA' };
const ALL_STAR_CHANCE = 0.05;
const pickClubFor = (league, clubs) => (ALL_STARS[league] && Math.random() < ALL_STAR_CHANCE) ? ALL_STARS[league] : rnd(clubs);
const validLeague = (league) => typeof league === 'string' && Object.prototype.hasOwnProperty.call(LEAGUES, league);
// Loja: equipa+era comprada (10 jogos). O cliente declara a ativação; o
// inventário/recibos vivem no telemóvel até haver validação de recibos no
// servidor (ver LOJA-IAP.md). Aqui só se valida que o plantel existe e não
// é ALL STAR (sorteio raro, não se compra).
const validSquad = (squad) => Boolean(squad && typeof squad.club === 'string' && typeof squad.era === 'string'
  && !/^ALL STAR/i.test(squad.club) && !STREETS_CLUBS.includes(squad.club) && CLUBS[squad.club] && Array.isArray(CLUBS[squad.club][squad.era])
  && CLUBS[squad.club][squad.era].length === 11);
const cleanSquad = (squad) => (validSquad(squad) ? { club: squad.club, era: squad.era } : null);

// Estado global
const registry = new Map(); // nome em minúsculas -> ws
const waiting = new Map(); // liga -> ws à espera na fila dessa liga
const challenges = new Map(); // id -> { id, from, to, league, timer }
let challengeSeq = 0;

// Por ligação: ws.playerName (nome registado ou null), ws.match,
// ws.queueLeague (liga em que está na fila ou null),
// ws.challengeOut / ws.challengeIn (id do desafio pendente ou null).
const isBusy = (ws) => Boolean(ws.match || ws.queueLeague || ws.challengeOut || ws.challengeIn);

const wss = new WebSocketServer({ port: PORT });
console.log('DUEL XI duel server on :' + PORT);

wss.on('connection', (ws) => {
  ws.isAlive = true;
  ws.playerName = null;
  ws.match = null;
  ws.queueLeague = null;
  ws.challengeOut = null;
  ws.challengeIn = null;
  ws.pendingSquad = null; // equipa comprada pré-escolhida para o próximo jogo
  ws.pendingFormation = null; // tática escolhida antes do draft (validada)
  ws.on('pong', () => { ws.isAlive = true; });
  ws.on('message', (raw) => {
    let msg;
    try { msg = JSON.parse(raw); } catch { return; }
    if (!msg || typeof msg.type !== 'string') return;
    switch (msg.type) {
      case 'register': register(ws, msg.name, true); break;
      case 'queue': joinQueue(ws, msg); break;
      case 'leaveQueue': leaveQueue(ws); break;
      case 'lookup': lookup(ws, msg.target); break;
      case 'challenge': challenge(ws, msg.target, msg.league, msg.squad, msg.formation); break;
      case 'challengeResponse': challengeResponse(ws, msg.id, msg.accept, msg.squad, msg.formation); break;
      case 'activateSquad': if (ws.match) ws.match.activateSquad(ws, msg); break;
      case 'cancelChallenge': cancelChallenge(ws); break;
      case 'pick': if (ws.match) ws.match.pick(ws, String(msg.name || '')); break;
      case 'leave': leave(ws); break;
    }
  });
  ws.on('close', () => leave(ws));
});

setInterval(() => {
  wss.clients.forEach((ws) => {
    if (!ws.isAlive) return ws.terminate();
    ws.isAlive = false;
    ws.ping();
  });
}, 30000);

// ---------- Registo de nomes ----------

// Tenta registar `name` para esta ligação. Re-register troca o nome e liberta
// o antigo; se falhar, o nome anterior mantém-se. Com `reply`, responde
// registered/registerError. Devolve true se ficou registado com esse nome.
function register(ws, name, reply) {
  const clean = typeof name === 'string' ? name.trim() : '';
  if (!NAME_RE.test(clean)) {
    if (reply) send(ws, { type: 'registerError', reason: 'invalid' });
    return false;
  }
  const key = clean.toLowerCase();
  const holder = registry.get(key);
  if (holder && holder !== ws) {
    if (reply) send(ws, { type: 'registerError', reason: 'taken' });
    return false;
  }
  if (ws.playerName && ws.playerName.toLowerCase() !== key) {
    if (registry.get(ws.playerName.toLowerCase()) === ws) registry.delete(ws.playerName.toLowerCase());
  }
  ws.playerName = clean;
  registry.set(key, ws);
  if (reply) send(ws, { type: 'registered', name: clean });
  return true;
}

function unregister(ws) {
  if (ws.playerName && registry.get(ws.playerName.toLowerCase()) === ws) {
    registry.delete(ws.playerName.toLowerCase());
  }
  ws.playerName = null;
}

function lookup(ws, target) {
  const clean = typeof target === 'string' ? target.trim() : '';
  const holder = clean ? registry.get(clean.toLowerCase()) : null;
  const online = Boolean(holder && holder.readyState === 1);
  send(ws, {
    type: 'lookupResult',
    target: typeof target === 'string' ? target : clean,
    online,
    busy: online ? isBusy(holder) : false,
  });
}

// ---------- Fila (matchmaking por liga) ----------

function joinQueue(ws, msg) {
  const league = msg.league === 'quick' ? 'quick' : validLeague(msg.league) ? msg.league : 'premier';
  if (ws.match || ws.challengeOut || ws.challengeIn) return; // ocupado
  if (!ws.playerName && msg.name != null) {
    // Registo implícito: sem 'registered' (o waiting/match confirma);
    // se o nome estiver ocupado/inválido, avisa e não entra na fila.
    if (!register(ws, msg.name, false)) {
      const clean = typeof msg.name === 'string' ? msg.name.trim() : '';
      send(ws, { type: 'registerError', reason: NAME_RE.test(clean) ? 'taken' : 'invalid' });
      return;
    }
  }
  if (ws.queueLeague === league) { send(ws, { type: 'waiting', league }); return; }
  removeFromQueue(ws); // estava noutra liga: muda de fila

  // JOGO RÁPIDO ('quick'): emparelha com quem estiver à espera em qualquer
  // liga; a liga do jogo é a do adversário à espera (liga aleatória se ambos quick).
  // Quem entra numa liga normal também apanha quem espera em 'quick'.
  let opp = null; let oppLeague = null;
  const candidates = league === 'quick' ? [...waiting.entries()] : [[league, waiting.get(league)], ['quick', waiting.get('quick')]];
  for (const [lg, cand] of candidates) {
    if (cand && cand !== ws && cand.readyState === 1 && !cand.match && !cand.challengeOut && !cand.challengeIn) { opp = cand; oppLeague = lg; break; }
    if (cand && cand !== ws) { waiting.delete(lg); cand.queueLeague = null; } // entrada morta
  }
  if (opp) {
    waiting.delete(oppLeague);
    opp.queueLeague = null;
    const matchLeague = league === 'quick' ? (oppLeague === 'quick' ? rnd(Object.keys(LEAGUES)) : oppLeague) : league;
    ws.pendingSquad = cleanSquad(msg.squad);
    ws.pendingFormation = normalizeFormation(msg.formation);
    new Match(opp, ws, matchLeague);
  } else {
    ws.pendingSquad = cleanSquad(msg.squad);
    ws.pendingFormation = normalizeFormation(msg.formation);
    waiting.set(league, ws);
    ws.queueLeague = league;
    send(ws, { type: 'waiting', league });
  }
}

function removeFromQueue(ws) {
  if (ws.queueLeague && waiting.get(ws.queueLeague) === ws) waiting.delete(ws.queueLeague);
  ws.queueLeague = null;
}

function leaveQueue(ws) {
  removeFromQueue(ws);
  // SEM resposta queueLeft (bug vídeo 2026-12-30, Espanhola 200->100 sem
  // jogar): o cliente envia leaveQueue ao arrancar o jogo rápido e a
  // resposta fazia-o voltar ao ecrã da liga durante o loading, já com
  // as 100 moedas cobradas e sem reembolso. O cliente trata o cancelar
  // localmente; esta resposta não é precisa para nada.
}

// ---------- Desafios 1v1 por nome ----------

function challenge(ws, target, league, squad, formation) {
  const fail = (reason) => send(ws, { type: 'challengeError', reason });
  if (!ws.playerName) return fail('invalid');
  const clean = typeof target === 'string' ? target.trim() : '';
  if (!NAME_RE.test(clean)) return fail('invalid');
  if (!validLeague(league)) return fail('invalid');
  if (clean.toLowerCase() === ws.playerName.toLowerCase()) return fail('self');
  const other = registry.get(clean.toLowerCase());
  if (!other || other.readyState !== 1) return fail('offline');
  if (isBusy(ws) || isBusy(other)) return fail('busy');

  const id = 'ch_' + (++challengeSeq) + '_' + Math.random().toString(36).slice(2, 8);
  const entry = { id, from: ws, to: other, league, squad: cleanSquad(squad), formation: normalizeFormation(formation), timer: null };
  entry.timer = setTimeout(() => expireChallenge(id), CHALLENGE_TIMEOUT_MS);
  challenges.set(id, entry);
  ws.challengeOut = id;
  other.challengeIn = id;
  send(other, { type: 'challengeInvite', id, from: ws.playerName, league, formation: entry.formation });
  send(ws, { type: 'challengeSent', target: other.playerName, league });
}

// Remove o desafio pendente e limpa as referências dos dois lados.
function clearChallenge(entry) {
  clearTimeout(entry.timer);
  challenges.delete(entry.id);
  if (entry.from.challengeOut === entry.id) entry.from.challengeOut = null;
  if (entry.to.challengeIn === entry.id) entry.to.challengeIn = null;
}

function expireChallenge(id) {
  const entry = challenges.get(id);
  if (!entry) return;
  clearChallenge(entry);
  const note = { type: 'challengeExpired', id, from: entry.from.playerName, target: entry.to.playerName, league: entry.league };
  send(entry.from, note);
  send(entry.to, note);
}

function challengeResponse(ws, id, accept, squad, formation) {
  const entry = challenges.get(id);
  if (!entry || entry.to !== ws) return; // desconhecido, expirado ou não é para ti
  clearChallenge(entry);
  if (!accept) {
    send(entry.from, { type: 'challengeDeclined', from: ws.playerName, league: entry.league });
    return;
  }
  const fromFree = entry.from.readyState === 1 && !isBusy(entry.from);
  const toFree = ws.readyState === 1 && !isBusy(ws);
  if (!fromFree || !toFree) {
    const reason = entry.from.readyState !== 1 || ws.readyState !== 1 ? 'offline' : 'busy';
    send(entry.from, { type: 'challengeError', reason });
    send(ws, { type: 'challengeError', reason });
    return;
  }
  entry.from.pendingSquad = entry.squad || null;
  entry.from.pendingFormation = entry.formation || null;
  ws.pendingSquad = cleanSquad(squad);
  ws.pendingFormation = normalizeFormation(formation);
  new Match(entry.from, ws, entry.league);
}

function cancelChallenge(ws) {
  if (!ws.challengeOut) return;
  const entry = challenges.get(ws.challengeOut);
  if (!entry) { ws.challengeOut = null; return; }
  clearChallenge(entry);
  // O desafiado precisa de fechar o convite; quem cancelou já sabe.
  send(entry.to, { type: 'challengeExpired', id: entry.id, from: ws.playerName, target: entry.to.playerName, league: entry.league });
}

// ---------- Saída / desconexão ----------

function leave(ws) {
  removeFromQueue(ws);
  // Desafio pendente (enviado ou recebido): avisa o outro lado.
  const pendingId = ws.challengeOut || ws.challengeIn;
  if (pendingId) {
    const entry = challenges.get(pendingId);
    if (entry) {
      clearChallenge(entry);
      const other = entry.from === ws ? entry.to : entry.from;
      send(other, { type: 'challengeExpired', id: entry.id, from: entry.from.playerName, target: entry.to.playerName, league: entry.league });
    } else {
      ws.challengeOut = null;
      ws.challengeIn = null;
    }
  }
  if (ws.match) ws.match.forfeit(ws);
  unregister(ws);
}

// ---------- Jogo ----------

class Match {
  constructor(a, b, league) {
    this.league = validLeague(league) ? league : 'premier';
    this.clubs = LEAGUES[this.league].filter((c) => CLUBS[c]);
    this.players = [a, b];
    this.teams = [Array(11).fill(null), Array(11).fill(null)];
    this.pickedNames = [{}, {}];
    this.squads = [cleanSquad(a.pendingSquad), cleanSquad(b.pendingSquad)];
    // Tática de cada jogador, escolhida antes do draft e validada aqui:
    // valor inválido/ausente (cliente antigo) cai no 4-3-3.
    this.formations = [normalizeFormation(a.pendingFormation), normalizeFormation(b.pendingFormation)];
    this.squadRemaining = this.squads.map((sq, i) => (sq ? optionsForTeam(CLUBS[sq.club][sq.era], this.teams[i]) : null));
    a.pendingSquad = null; b.pendingSquad = null; a.pendingFormation = null; b.pendingFormation = null;
    this.round = 1;
    this.firstPicker = Math.random() < 0.5 ? 0 : 1;
    this.turn = this.firstPicker;
    this.over = false;
    a.match = this; b.match = this;
    send(a, { type: 'match', opponent: b.playerName || 'Jogador', youFirst: this.firstPicker === 0, league: this.league, yourFormation: this.formations[0], oppFormation: this.formations[1] });
    send(b, { type: 'match', opponent: a.playerName || 'Jogador', youFirst: this.firstPicker === 1, league: this.league, yourFormation: this.formations[1], oppFormation: this.formations[0] });
    this.players.forEach((ws, i) => {
      if (this.squads[i]) send(ws, { type: 'squadActivated', club: this.squads[i].club, era: this.squads[i].era });
    });
    this.startRound();
  }

  startRound() {
    this.club = pickClubFor(this.league, this.clubs);
    this.era = this.league === 'libertadores' ? (fixedEraFor(this.club) || rnd(ERAS)) : this.league === 'streets' ? Object.keys(CLUBS[this.club])[0] : this.league === 'champions' ? '20' : rnd(ERAS);
    this.turn = this.round % 2 === 1 ? this.firstPicker : 1 - this.firstPicker;
    this.picksThisRound = 0;
    this.options = this.buildOptions();
    this.sendRound();
    this.armTimer();
  }

  buildOptions() {
    // Pool da ronda = plantel inteiro baralhado. As opções de cada um
    // excluem quem JÁ está no XI dele (nunca 2 iguais na mesma equipa,
    // venha de que clube/era/liga vier) e completam-se com os seguintes
    // do plantel até às 7 apresentadas, sempre que o plantel o permita.
    // Quem escolhe primeiro tira o jogador do quadro (takenKeys).
    this.takenKeys = new Set();
    return shuffle(CLUBS[this.club][this.era].slice());
  }

  // Com equipa comprada ativa, as escolhas desse jogador vêm só do plantel
  // comprado (todos os restantes, escolhe quem quiser); o rival continua
  // com o clube+era sorteado da ronda.
  optionsFor(i) {
    return this.squads[i] ? this.squadRemaining[i]
      : optionsForTeam(this.options, this.teams[i], this.takenKeys);
  }
  clubFor(i) { return this.squads[i] ? this.squads[i].club : this.club; }
  eraFor(i) { return this.squads[i] ? this.squads[i].era : this.era; }
  visibleFor(i) { return this.squads[i] ? this.squadRemaining[i] : this.optionsFor(i).slice(0, 7); }

  activateSquad(ws, msg) {
    const i = this.players.indexOf(ws);
    if (this.over || i < 0) return;
    const squad = cleanSquad(msg);
    if (!squad || this.squads[i]) { send(ws, { type: 'squadRejected' }); return; }
    this.squads[i] = squad;
    this.squadRemaining[i] = optionsForTeam(CLUBS[squad.club][squad.era], this.teams[i]);
    send(ws, {
      type: 'squadActivated', club: squad.club, era: squad.era,
      options: this.optionsFor(i), yourTurn: this.turn === i,
    });
    this.armTimer();
  }

  sendRound() {
    this.players.forEach((ws, i) => send(ws, {
      type: 'round',
      round: this.round,
      club: this.clubFor(i),
      era: this.eraFor(i),
      league: this.league,
      options: this.optionsFor(i),
      yourTurn: this.turn === i,
      seconds: PICK_SECONDS,
      yourTeam: this.teams[i],
      oppTeam: this.teams[1 - i],
      yourFormation: this.formations[i],
      oppFormation: this.formations[1 - i],
    }));
  }

  armTimer() {
    clearTimeout(this.timer);
    this.timer = setTimeout(() => {
      if (this.over) return;
      const best = this.visibleFor(this.turn).slice().sort((x, y) => y[2] - x[2])[0]; // só os visíveis
      if (best) this.applyPick(this.turn, best);
    }, PICK_SECONDS * 1000);
  }

  pick(ws, name) {
    const i = this.players.indexOf(ws);
    if (this.over || i !== this.turn) return;
    const player = this.visibleFor(i).find((p) => p[0] === name); // só os visíveis (plantel comprado: todos)
    if (!player) return;
    this.applyPick(i, player);
  }

  applyPick(i, p) {
    // Última linha de defesa: ninguém entra duas vezes na mesma equipa.
    if (!p || teamHas(this.teams[i], p[0])) { this.armTimer(); return; }
    clearTimeout(this.timer);
    const placed = placePlayerInFormation(this.teams[i], p, this.clubFor(i), this.eraFor(i), this.formations[i]);
    const best = placed.index;
    this.teams[i] = placed.team;
    const team = this.teams[i];
    this.pickedNames[i][playerKey(p[0])] = 1;
    if (this.squads[i]) {
      this.squadRemaining[i] = optionsForTeam(CLUBS[this.squads[i].club][this.squads[i].era], this.teams[i]);
    } else {
      this.takenKeys.add(playerKey(p[0])); // sai do quadro da ronda
    }
    this.picksThisRound++;

    this.players.forEach((ws, k) => send(ws, {
      type: 'picked',
      byYou: k === i,
      player: team[best],
      slot: formationSlots(this.formations[i])[best],
      club: this.clubFor(k),
      era: this.eraFor(k),
      options: this.optionsFor(k),
      yourTeam: this.teams[k],
      oppTeam: this.teams[1 - k],
      yourFormation: this.formations[k],
      oppFormation: this.formations[1 - k],
    }));

    if (this.picksThisRound >= 2) {
      if (this.round >= 11) return this.finish();
      this.round++;
      this.startRound();
    } else {
      this.turn = 1 - this.turn;
      this.players.forEach((ws, k) => send(ws, {
        type: 'turn', yourTurn: this.turn === k, seconds: PICK_SECONDS,
        club: this.clubFor(k), era: this.eraFor(k), options: this.optionsFor(k),
        yourFormation: this.formations[k], oppFormation: this.formations[1 - k],
      }));
      this.armTimer();
    }
  }

  strength(team) {
    const avg = team.reduce((s, p) => s + p[2], 0) / 11;
    let chem = 0;
    for (let i = 0; i < 11; i++) for (let j = i + 1; j < 11; j++) {
      if (team[i][3] === team[j][3]) chem += 0.35;
      if (team[i][4] === team[j][4]) chem += 0.12;
    }
    return { avg, total: avg + Math.min(chem, 4) };
  }

  season(strength) {
    let W = 0, D = 0, L = 0;
    for (let m = 0; m < 34; m++) {
      const opp = 76 + Math.random() * 13;
      const diff = strength - opp;
      const pw = Math.max(0.03, Math.min(0.97, 0.5 + diff * 0.055));
      const pd = Math.max(0.05, 0.24 - Math.abs(diff) * 0.012);
      const r = Math.random();
      if (r < pw) W++; else if (r < pw + pd) D++; else L++;
    }
    return { W, D, L, pts: W * 3 + D };
  }

  goals(expected) {
    // Poisson simples
    let g = 0, p = Math.exp(-expected), cum = p, r = Math.random();
    while (r > cum && g < 8) { g++; p *= expected / g; cum += p; }
    return g;
  }

  finish() {
    this.over = true;
    clearTimeout(this.timer);
    const s = [this.strength(this.teams[0]), this.strength(this.teams[1])];
    // Score/épocas são só informativos: vence o overall médio mais forte.
    const seasons = [this.season(s[0].total), this.season(s[1].total)];
    const sums = this.teams.map((t) => t.reduce((sum, p) => sum + p[2], 0));
    const g = variedScore(sums[0] - sums[1]); // marcador variado, vencedor = overall
    const draw = sums[0] === sums[1];
    const winner = draw ? -1 : sums[0] > sums[1] ? 0 : 1;
    this.players.forEach((ws, i) => {
      const youWon = !draw && winner === i;
      send(ws, {
        type: 'result',
        youWon,
        draw,
        rewardCoins: youWon ? WIN_REWARD_COINS : 0,
        league: this.league,
        score: [g[i], g[1 - i]],
        yourSeason: seasons[i],
        oppSeason: seasons[1 - i],
        yourAvg: Number(s[i].avg.toFixed(2)),
        oppAvg: Number(s[1 - i].avg.toFixed(2)),
        yourTeam: this.teams[i],
        oppTeam: this.teams[1 - i],
        yourFormation: this.formations[i],
        oppFormation: this.formations[1 - i],
        opponent: this.players[1 - i].playerName || 'Jogador',
      });
    });
    this.players.forEach((ws) => { ws.match = null; });
  }

  forfeit(ws) {
    if (this.over) return;
    this.over = true;
    clearTimeout(this.timer);
    const i = this.players.indexOf(ws);
    const other = this.players[1 - i];
    send(other, {
      type: 'forfeit',
      youWon: true,
      draw: false,
      rewardCoins: WIN_REWARD_COINS,
      league: this.league,
      opponent: ws.playerName || 'Jogador',
      yourTeam: this.teams[1 - i],
      oppTeam: this.teams[i],
    });
    this.players.forEach((p) => { p.match = null; });
  }
}
