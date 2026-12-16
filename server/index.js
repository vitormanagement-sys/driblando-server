import { WebSocketServer } from 'ws';
import { CLUBS } from '../data.js';

const PORT = process.env.PORT || 8080;
const ERAS = ['00', '10', '20'];
const SLOTS = ['GR', 'LD', 'DC', 'DC', 'LE', 'MCD', 'MC', 'MO', 'ED', 'PL', 'EE'];
const LINE = { GR: 0, LD: 1, DC: 1, LE: 1, MCD: 2, MC: 2, MO: 2, ED: 3, PL: 3, EE: 3 };
const CLUB_NAMES = Object.keys(CLUBS);
const PICK_SECONDS = 25;

const rnd = (a) => a[Math.floor(Math.random() * a.length)];
const shuffle = (a) => a.slice().sort(() => Math.random() - 0.5);
const send = (ws, obj) => { if (ws.readyState === 1) ws.send(JSON.stringify(obj)); };

let waiting = null;
const wss = new WebSocketServer({ port: PORT });
console.log('Driblando duel server on :' + PORT);

wss.on('connection', (ws) => {
  ws.isAlive = true;
  ws.on('pong', () => { ws.isAlive = true; });
  ws.on('message', (raw) => {
    let msg;
    try { msg = JSON.parse(raw); } catch { return; }
    if (msg.type === 'queue') joinQueue(ws, String(msg.name || 'Jogador').slice(0, 16));
    else if (msg.type === 'pick' && ws.match) ws.match.pick(ws, String(msg.name || ''));
    else if (msg.type === 'leave') leave(ws);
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

function leave(ws) {
  if (waiting === ws) waiting = null;
  if (ws.match) ws.match.forfeit(ws);
}

function joinQueue(ws, name) {
  ws.playerName = name || 'Jogador';
  if (waiting && waiting !== ws && waiting.readyState === 1) {
    const opp = waiting;
    waiting = null;
    new Match(opp, ws);
  } else {
    waiting = ws;
    send(ws, { type: 'waiting' });
  }
}

class Match {
  constructor(a, b) {
    this.players = [a, b];
    this.teams = [Array(11).fill(null), Array(11).fill(null)];
    this.pickedNames = [{}, {}];
    this.round = 1;
    this.firstPicker = Math.random() < 0.5 ? 0 : 1;
    this.turn = this.firstPicker;
    this.over = false;
    a.match = this; b.match = this;
    send(a, { type: 'match', opponent: b.playerName, youFirst: this.firstPicker === 0 });
    send(b, { type: 'match', opponent: a.playerName, youFirst: this.firstPicker === 1 });
    this.startRound();
  }

  startRound() {
    this.club = rnd(CLUB_NAMES);
    this.era = rnd(ERAS);
    this.turn = this.round % 2 === 1 ? this.firstPicker : 1 - this.firstPicker;
    this.picksThisRound = 0;
    this.options = this.buildOptions();
    this.sendRound();
    this.armTimer();
  }

  buildOptions() {
    // Opções partilhadas: quem escolhe primeiro tira o jogador do quadro.
    const pool = shuffle(CLUBS[this.club][this.era].slice());
    return pool.slice(0, 8);
  }

  sendRound() {
    this.players.forEach((ws, i) => send(ws, {
      type: 'round',
      round: this.round,
      club: this.club,
      era: this.era,
      options: this.options,
      yourTurn: this.turn === i,
      seconds: PICK_SECONDS,
      yourTeam: this.teams[i],
      oppTeam: this.teams[1 - i],
    }));
  }

  armTimer() {
    clearTimeout(this.timer);
    this.timer = setTimeout(() => {
      if (this.over) return;
      const best = this.options.slice().sort((x, y) => y[2] - x[2])[0];
      if (best) this.applyPick(this.turn, best);
    }, PICK_SECONDS * 1000);
  }

  pick(ws, name) {
    const i = this.players.indexOf(ws);
    if (this.over || i !== this.turn) return;
    const player = this.options.find((p) => p[0] === name);
    if (!player) return;
    this.applyPick(i, player);
  }

  applyPick(i, p) {
    clearTimeout(this.timer);
    const team = this.teams[i];
    let best = -1, bestScore = -99;
    team.forEach((slot, s) => {
      if (slot) return;
      const sc = SLOTS[s] === p[1] ? 10 : LINE[SLOTS[s]] === LINE[p[1]] ? 4 : -6;
      if (sc > bestScore) { bestScore = sc; best = s; }
    });
    const pen = SLOTS[best] === p[1] ? 0 : LINE[SLOTS[best]] === LINE[p[1]] ? 3 : 8;
    team[best] = [p[0], p[1], p[2] - pen, this.club, this.era];
    this.pickedNames[i][p[0]] = 1;
    this.options = this.options.filter((o) => o[0] !== p[0]);
    this.picksThisRound++;

    this.players.forEach((ws, k) => send(ws, {
      type: 'picked',
      byYou: k === i,
      player: team[best],
      slot: SLOTS[best],
      options: this.options,
      yourTeam: this.teams[k],
      oppTeam: this.teams[1 - k],
    }));

    if (this.picksThisRound >= 2) {
      if (this.round >= 11) return this.finish();
      this.round++;
      this.startRound();
    } else {
      this.turn = 1 - this.turn;
      this.players.forEach((ws, k) => send(ws, { type: 'turn', yourTurn: this.turn === k, seconds: PICK_SECONDS }));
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
    const seasons = [this.season(s[0].total), this.season(s[1].total)];
    const diff = s[0].total - s[1].total;
    let g = [this.goals(Math.max(0.3, 1.45 + diff * 0.22)), this.goals(Math.max(0.3, 1.45 - diff * 0.22))];
    let winner;
    if (g[0] !== g[1]) winner = g[0] > g[1] ? 0 : 1;
    else if (seasons[0].pts !== seasons[1].pts) winner = seasons[0].pts > seasons[1].pts ? 0 : 1;
    else winner = s[0].total >= s[1].total ? 0 : 1;
    this.players.forEach((ws, i) => send(ws, {
      type: 'result',
      youWon: winner === i,
      score: [g[i], g[1 - i]],
      yourSeason: seasons[i],
      oppSeason: seasons[1 - i],
      yourAvg: Number(s[i].avg.toFixed(1)),
      oppAvg: Number(s[1 - i].avg.toFixed(1)),
      yourTeam: this.teams[i],
      oppTeam: this.teams[1 - i],
      opponent: this.players[1 - i].playerName,
    }));
    this.players.forEach((ws) => { ws.match = null; });
  }

  forfeit(ws) {
    if (this.over) return;
    this.over = true;
    clearTimeout(this.timer);
    const i = this.players.indexOf(ws);
    const other = this.players[1 - i];
    send(other, { type: 'forfeit', youWon: true, opponent: ws.playerName });
    this.players.forEach((p) => { p.match = null; });
  }
}
