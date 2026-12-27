// PLAYERS THE STREETS WON'T FORGET — planteis jogaveis (gerado 2026-12-27 a partir de
// STREETS_PENDING_BY_ERA em streets.js; NAO ligado ainda ao App.js/data.js/server).
//
// Formato igual ao CLUBS de data.js: equipa -> era -> 11 x [nome real, posicao, overall interno].
// Overall escondido do utilizador (80-94, por reputacao/peak; estrelas 90+), so decide o resultado.
// Posicoes validas: GR LD DC LE MCD MC MO ED PL EE. Posicoes da lista convertidas
// (AV->PL/ED/EE, MDC->MCD, MD->MC, duplas -> posicao principal).
//
// Cobertura: os 117 pendentes entram todos pelo menos uma vez na sua era
// (80:32 em 4 equipas; 90:23 em 3; 00:19 em 3; 10:27 em 3; 20:16 em 2 = 15 equipas, 165 slots).
// A lista e quase so medios/avancados (00 tem 1 GR + 1 defesa; 20 tem 0 defesas), por isso
// completar XIs jogaveis (GR + linha defensiva) exige repetir/emprestar SO GR/defesas:
// 48 colocacoes repetidas, todas assinaladas linha a linha com "// repetido" e listadas em
// STREETS_FILLER_REPEATS. Emprestados sao de eras vizinhas onde estavam activos
// (ex.: Baresi/Koeman nos 90; Blanc/Montero/Popescu e Ivanovic/Zabaleta/Caceres/David Luiz/
// Kolarov nos 00; linha de 3 dos 10 nos 20). Defesas centrais adaptados a LD/LE onde a lista
// nao tem laterais. Variantes de forma: 80C/80D/90A/90B/00C levam 2 GR (6 GR nos 80, 5 nos 90,
// Rustu repetido nos 00) e 5-6 medios/avancados; 90C leva 5 defesas; 10C e 20A/20B levam
// linha de 3 (LD DC LE) e 7 medios/avancados. Sem isto, ou ficavam avancados por usar ou
// os planteis eram pools sem defesa para o draft.
export const STREETS_SQUADS = {
  // ---- ERA 80 ----
  'Streets 80 A': {
    '80': [
      ['René Higuita', 'GR', 88],
      ['Klaus Augenthaler', 'LD', 87],
      ['Franco Baresi', 'DC', 93],
      ['Ronald Koeman', 'DC', 90],
      ['José Antonio Camacho', 'LE', 86],
      ['Lothar Matthäus', 'MC', 93],
      ['Paul Gascoigne', 'MO', 90],
      ['Chris Waddle', 'ED', 88],
      ['John Barnes', 'EE', 89],
      ['Jean-Pierre Papin', 'PL', 90],
      ['Roger Milla', 'PL', 87],
    ],
  },
  'Streets 80 B': {
    '80': [
      ['Rinat Dasayev', 'GR', 88],
      ['Ronald Koeman', 'LD', 90], // repetido (GR/defesa, completa o XI)
      ['Franco Baresi', 'DC', 93], // repetido (GR/defesa, completa o XI)
      ['Klaus Augenthaler', 'DC', 87], // repetido (GR/defesa, completa o XI)
      ['José Antonio Camacho', 'LE', 86], // repetido (GR/defesa, completa o XI)
      ['Carlos Valderrama', 'MC', 89],
      ['Gheorghe Hagi', 'MO', 90],
      ['Enzo Francescoli', 'MO', 90],
      ['Claudio Caniggia', 'ED', 88],
      ['Hristo Stoichkov', 'EE', 91],
      ['Ian Rush', 'PL', 90],
    ],
  },
  'Streets 80 C': {
    '80': [
      ['Jean-Marie Pfaff', 'GR', 87],
      ['Harald Schumacher', 'GR', 88],
      ['Klaus Augenthaler', 'LD', 87], // repetido (GR/defesa, completa o XI)
      ['Franco Baresi', 'DC', 93], // repetido (GR/defesa, completa o XI)
      ['Ronald Koeman', 'DC', 90], // repetido (GR/defesa, completa o XI)
      ['José Antonio Camacho', 'LE', 86], // repetido (GR/defesa, completa o XI)
      ['Jean Tigana', 'MCD', 87],
      ['Ruud Gullit', 'MO', 92],
      ['Bruno Conti', 'EE', 87],
      ['Careca', 'PL', 89],
      ['Rudi Völler', 'PL', 88],
    ],
  },
  'Streets 80 D': {
    '80': [
      ['Thomas N\'Kono', 'GR', 86],
      ['Bruce Grobbelaar', 'GR', 85],
      ['Ronald Koeman', 'LD', 90], // repetido (GR/defesa, completa o XI)
      ['Franco Baresi', 'DC', 93], // repetido (GR/defesa, completa o XI)
      ['Klaus Augenthaler', 'DC', 87], // repetido (GR/defesa, completa o XI)
      ['José Antonio Camacho', 'LE', 86], // repetido (GR/defesa, completa o XI)
      ['Sócrates', 'MO', 90],
      ['Glenn Hoddle', 'MO', 88],
      ['Dragan Stojković', 'MO', 89],
      ['Rabah Madjer', 'EE', 88],
      ['Gary Lineker', 'PL', 90],
    ],
  },
  // ---- ERA 90 ----
  'Streets 90 A': {
    '90': [
      ['Peter Schmeichel', 'GR', 92],
      ['Jorge Campos', 'GR', 86],
      ['Ronald Koeman', 'LD', 90], // repetido/emprestado da era 80 (GR/defesa, completa o XI)
      ['Laurent Blanc', 'DC', 89],
      ['Gheorghe Popescu', 'DC', 86],
      ['Paolo Montero', 'LE', 87],
      ['Fernando Redondo', 'MCD', 89],
      ['Youri Djorkaeff', 'MO', 88],
      ['Andrei Kanchelskis', 'ED', 86],
      ['Marc Overmars', 'EE', 89],
      ['Iván Zamorano', 'PL', 88],
    ],
  },
  'Streets 90 B': {
    '90': [
      ['José Luis Chilavert', 'GR', 88],
      ['David Seaman', 'GR', 88],
      ['Franco Baresi', 'LD', 93], // repetido/emprestado da era 80 (GR/defesa, completa o XI)
      ['Laurent Blanc', 'DC', 89], // repetido (GR/defesa, completa o XI)
      ['Gheorghe Popescu', 'DC', 86], // repetido (GR/defesa, completa o XI)
      ['Paolo Montero', 'LE', 87], // repetido (GR/defesa, completa o XI)
      ['Edgar Davids', 'MCD', 89],
      ['Dejan Savićević', 'MO', 89],
      ['Álvaro Recoba', 'MO', 87],
      ['Finidi George', 'ED', 86],
      ['Faustino Asprilla', 'PL', 87],
    ],
  },
  'Streets 90 C': {
    '90': [
      ['Cláudio Taffarel', 'GR', 87],
      ['Ronald Koeman', 'LD', 90], // repetido/emprestado da era 80 (GR/defesa, completa o XI)
      ['Franco Baresi', 'DC', 93], // repetido/emprestado da era 80 (GR/defesa, completa o XI)
      ['Laurent Blanc', 'DC', 89], // repetido (GR/defesa, completa o XI)
      ['Gheorghe Popescu', 'DC', 86], // repetido (GR/defesa, completa o XI)
      ['Paolo Montero', 'LE', 87], // repetido (GR/defesa, completa o XI)
      ['Dunga', 'MCD', 87],
      ['Juninho Paulista', 'MO', 87],
      ['Hidetoshi Nakata', 'MO', 87],
      ['Temuri Ketsbaia', 'EE', 85],
      ['Dario Hübner', 'PL', 84],
    ],
  },
  // ---- ERA 00 ----
  'Streets 00 A': {
    '00': [
      ['Rüştü Reçber', 'GR', 88],
      ['Pablo Zabaleta', 'LD', 86], // repetido/emprestado da era 10 (GR/defesa, completa o XI)
      ['Cristian Chivu', 'DC', 88],
      ['Laurent Blanc', 'DC', 89], // repetido/emprestado da era 90 (GR/defesa, completa o XI)
      ['Aleksandar Kolarov', 'LE', 85], // repetido/emprestado da era 10 (GR/defesa, completa o XI)
      ['Guti', 'MC', 88],
      ['Alex de Souza', 'MO', 88],
      ['Ricardo Quaresma', 'ED', 88],
      ['Morten Gamst Pedersen', 'EE', 83],
      ['Salvador Cabañas', 'PL', 86],
      ['Lee Trundle', 'PL', 80],
    ],
  },
  'Streets 00 B': {
    '00': [
      ['Rüştü Reçber', 'GR', 88], // repetido (GR/defesa, completa o XI)
      ['Branislav Ivanović', 'LD', 87], // repetido/emprestado da era 10 (GR/defesa, completa o XI)
      ['Cristian Chivu', 'DC', 88], // repetido (GR/defesa, completa o XI)
      ['Paolo Montero', 'DC', 87], // repetido/emprestado da era 90 (GR/defesa, completa o XI)
      ['Martín Cáceres', 'LE', 84], // repetido/emprestado da era 10 (GR/defesa, completa o XI)
      ['Djalminha', 'MO', 87],
      ['Shunsuke Nakamura', 'MO', 86],
      ['Mbark Boussoufa', 'EE', 84],
      ['Nihat Kahveci', 'PL', 85],
      ['Obafemi Martins', 'PL', 85],
      ['Aruna Dindane', 'PL', 84],
    ],
  },
  'Streets 00 C': {
    '00': [
      ['Rüştü Reçber', 'GR', 88], // repetido (GR/defesa, completa o XI)
      ['David Seaman', 'GR', 88], // repetido/emprestado da era 90 (GR/defesa, completa o XI)
      ['Martín Cáceres', 'LD', 84], // repetido/emprestado da era 10 (GR/defesa, completa o XI)
      ['Gheorghe Popescu', 'DC', 86], // repetido/emprestado da era 90 (GR/defesa, completa o XI)
      ['David Luiz', 'DC', 86], // repetido/emprestado da era 10 (GR/defesa, completa o XI)
      ['Cristian Chivu', 'LE', 88], // repetido (GR/defesa, completa o XI)
      ['D\'Alessandro', 'MO', 86],
      ['Zoltán Gera', 'MO', 84],
      ['Hossam Hassan', 'PL', 85],
      ['Aílton', 'PL', 85],
      ['Roque Santa Cruz', 'PL', 85],
    ],
  },
  // ---- ERA 10 ----
  'Streets 10 A': {
    '10': [
      ['Keylor Navas', 'GR', 89],
      ['Branislav Ivanović', 'LD', 87],
      ['David Luiz', 'DC', 86],
      ['Martín Cáceres', 'DC', 84],
      ['Aleksandar Kolarov', 'LE', 85],
      ['Yann M\'Vila', 'MCD', 84],
      ['Samir Nasri', 'MO', 88],
      ['Nani', 'ED', 88],
      ['Yannick Bolasie', 'EE', 84],
      ['Mario Balotelli', 'PL', 87],
      ['Michu', 'PL', 84],
    ],
  },
  'Streets 10 B': {
    '10': [
      ['Guillermo Ochoa', 'GR', 86],
      ['Pablo Zabaleta', 'LD', 86],
      ['David Luiz', 'DC', 86], // repetido (GR/defesa, completa o XI)
      ['Martín Cáceres', 'DC', 84], // repetido (GR/defesa, completa o XI)
      ['Aleksandar Kolarov', 'LE', 85], // repetido (GR/defesa, completa o XI)
      ['Mousa Dembélé', 'MC', 86],
      ['Josip Iličić', 'MO', 86],
      ['Salomon Kalou', 'EE', 85],
      ['Gökhan Töre', 'EE', 82],
      ['Carlos Bacca', 'PL', 86],
      ['Divock Origi', 'PL', 83],
    ],
  },
  'Streets 10 C': {
    '10': [
      ['Asmir Begović', 'GR', 85],
      ['Pablo Zabaleta', 'LD', 86], // repetido (GR/defesa, completa o XI)
      ['David Luiz', 'DC', 86], // repetido (GR/defesa, completa o XI)
      ['Aleksandar Kolarov', 'LE', 85], // repetido (GR/defesa, completa o XI)
      ['Claudio Marchisio', 'MC', 87],
      ['Sebastian Larsson', 'MC', 83],
      ['Adel Taarabt', 'MO', 85],
      ['Yevhen Konoplyanka', 'EE', 85],
      ['Ricardo Centurión', 'EE', 82],
      ['Wilfried Bony', 'PL', 85],
      ['Éder', 'PL', 82],
    ],
  },
  // ---- ERA 20 ----
  'Streets 20 A': {
    '20': [
      ['Emiliano Martínez', 'GR', 89],
      ['Pablo Zabaleta', 'LD', 86], // repetido/emprestado da era 10 (GR/defesa, completa o XI)
      ['David Luiz', 'DC', 86], // repetido/emprestado da era 10 (GR/defesa, completa o XI)
      ['Aleksandar Kolarov', 'LE', 85], // repetido/emprestado da era 10 (GR/defesa, completa o XI)
      ['Isco', 'MC', 87],
      ['Eberechi Eze', 'MO', 86],
      ['Thiago Almada', 'MO', 85],
      ['Michael Olise', 'ED', 88],
      ['Ritsu Doan', 'ED', 84],
      ['Kaoru Mitoma', 'EE', 86],
      ['Omar Marmoush', 'PL', 87],
    ],
  },
  'Streets 20 B': {
    '20': [
      ['Dominik Livaković', 'GR', 86],
      ['Branislav Ivanović', 'LD', 87], // repetido/emprestado da era 10 (GR/defesa, completa o XI)
      ['Martín Cáceres', 'DC', 84], // repetido/emprestado da era 10 (GR/defesa, completa o XI)
      ['Aleksandar Kolarov', 'LE', 85], // repetido/emprestado da era 10 (GR/defesa, completa o XI)
      ['Mohammed Kudus', 'MC', 86],
      ['Takefusa Kubo', 'ED', 85],
      ['Bryan Mbeumo', 'ED', 86],
      ['Allan Saint-Maximin', 'EE', 86],
      ['Ivan Toney', 'PL', 85],
      ['Wout Weghorst', 'PL', 83],
      ['Joselu', 'PL', 83],
    ],
  },
};

export const STREETS_CLUBS = Object.keys(STREETS_SQUADS);

// Todas as colocacoes repetidas/emprestadas (so GR/defesas), para auditoria.
export const STREETS_FILLER_REPEATS = [
  { player: 'Ronald Koeman', team: 'Streets 80 B', era: '80', homeEra: '80', pos: 'LD' },
  { player: 'Franco Baresi', team: 'Streets 80 B', era: '80', homeEra: '80', pos: 'DC' },
  { player: 'Klaus Augenthaler', team: 'Streets 80 B', era: '80', homeEra: '80', pos: 'DC' },
  { player: 'José Antonio Camacho', team: 'Streets 80 B', era: '80', homeEra: '80', pos: 'LE' },
  { player: 'Klaus Augenthaler', team: 'Streets 80 C', era: '80', homeEra: '80', pos: 'LD' },
  { player: 'Franco Baresi', team: 'Streets 80 C', era: '80', homeEra: '80', pos: 'DC' },
  { player: 'Ronald Koeman', team: 'Streets 80 C', era: '80', homeEra: '80', pos: 'DC' },
  { player: 'José Antonio Camacho', team: 'Streets 80 C', era: '80', homeEra: '80', pos: 'LE' },
  { player: 'Ronald Koeman', team: 'Streets 80 D', era: '80', homeEra: '80', pos: 'LD' },
  { player: 'Franco Baresi', team: 'Streets 80 D', era: '80', homeEra: '80', pos: 'DC' },
  { player: 'Klaus Augenthaler', team: 'Streets 80 D', era: '80', homeEra: '80', pos: 'DC' },
  { player: 'José Antonio Camacho', team: 'Streets 80 D', era: '80', homeEra: '80', pos: 'LE' },
  { player: 'Ronald Koeman', team: 'Streets 90 A', era: '90', homeEra: '80', pos: 'LD' },
  { player: 'Franco Baresi', team: 'Streets 90 B', era: '90', homeEra: '80', pos: 'LD' },
  { player: 'Laurent Blanc', team: 'Streets 90 B', era: '90', homeEra: '90', pos: 'DC' },
  { player: 'Gheorghe Popescu', team: 'Streets 90 B', era: '90', homeEra: '90', pos: 'DC' },
  { player: 'Paolo Montero', team: 'Streets 90 B', era: '90', homeEra: '90', pos: 'LE' },
  { player: 'Ronald Koeman', team: 'Streets 90 C', era: '90', homeEra: '80', pos: 'LD' },
  { player: 'Franco Baresi', team: 'Streets 90 C', era: '90', homeEra: '80', pos: 'DC' },
  { player: 'Laurent Blanc', team: 'Streets 90 C', era: '90', homeEra: '90', pos: 'DC' },
  { player: 'Gheorghe Popescu', team: 'Streets 90 C', era: '90', homeEra: '90', pos: 'DC' },
  { player: 'Paolo Montero', team: 'Streets 90 C', era: '90', homeEra: '90', pos: 'LE' },
  { player: 'Pablo Zabaleta', team: 'Streets 00 A', era: '00', homeEra: '10', pos: 'LD' },
  { player: 'Laurent Blanc', team: 'Streets 00 A', era: '00', homeEra: '90', pos: 'DC' },
  { player: 'Aleksandar Kolarov', team: 'Streets 00 A', era: '00', homeEra: '10', pos: 'LE' },
  { player: 'Rüştü Reçber', team: 'Streets 00 B', era: '00', homeEra: '00', pos: 'GR' },
  { player: 'Branislav Ivanović', team: 'Streets 00 B', era: '00', homeEra: '10', pos: 'LD' },
  { player: 'Cristian Chivu', team: 'Streets 00 B', era: '00', homeEra: '00', pos: 'DC' },
  { player: 'Paolo Montero', team: 'Streets 00 B', era: '00', homeEra: '90', pos: 'DC' },
  { player: 'Martín Cáceres', team: 'Streets 00 B', era: '00', homeEra: '10', pos: 'LE' },
  { player: 'Rüştü Reçber', team: 'Streets 00 C', era: '00', homeEra: '00', pos: 'GR' },
  { player: 'David Seaman', team: 'Streets 00 C', era: '00', homeEra: '90', pos: 'GR' },
  { player: 'Martín Cáceres', team: 'Streets 00 C', era: '00', homeEra: '10', pos: 'LD' },
  { player: 'Gheorghe Popescu', team: 'Streets 00 C', era: '00', homeEra: '90', pos: 'DC' },
  { player: 'David Luiz', team: 'Streets 00 C', era: '00', homeEra: '10', pos: 'DC' },
  { player: 'Cristian Chivu', team: 'Streets 00 C', era: '00', homeEra: '00', pos: 'LE' },
  { player: 'David Luiz', team: 'Streets 10 B', era: '10', homeEra: '10', pos: 'DC' },
  { player: 'Martín Cáceres', team: 'Streets 10 B', era: '10', homeEra: '10', pos: 'DC' },
  { player: 'Aleksandar Kolarov', team: 'Streets 10 B', era: '10', homeEra: '10', pos: 'LE' },
  { player: 'Pablo Zabaleta', team: 'Streets 10 C', era: '10', homeEra: '10', pos: 'LD' },
  { player: 'David Luiz', team: 'Streets 10 C', era: '10', homeEra: '10', pos: 'DC' },
  { player: 'Aleksandar Kolarov', team: 'Streets 10 C', era: '10', homeEra: '10', pos: 'LE' },
  { player: 'Pablo Zabaleta', team: 'Streets 20 A', era: '20', homeEra: '10', pos: 'LD' },
  { player: 'David Luiz', team: 'Streets 20 A', era: '20', homeEra: '10', pos: 'DC' },
  { player: 'Aleksandar Kolarov', team: 'Streets 20 A', era: '20', homeEra: '10', pos: 'LE' },
  { player: 'Branislav Ivanović', team: 'Streets 20 B', era: '20', homeEra: '10', pos: 'LD' },
  { player: 'Martín Cáceres', team: 'Streets 20 B', era: '20', homeEra: '10', pos: 'DC' },
  { player: 'Aleksandar Kolarov', team: 'Streets 20 B', era: '20', homeEra: '10', pos: 'LE' },
];
