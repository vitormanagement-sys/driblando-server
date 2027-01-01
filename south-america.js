// AMÉRICA DO SUL — equipas campeãs pedidas pelo Vitor (2026-12-30), XI da final.
// Chave de "era" = ano do título (2024, 2023, ...): o spin mostra o ano, não década.
// Overall apenas interno (decide resultado), nunca mostrado na UI.
export const SOUTH_AMERICA_SQUADS = {
  'Botafogo': { '2024': [['John','GR',84],['Vitinho','LD',80],['Adryelson','DC',83],['Alexander Barboza','DC',82],['Alex Telles','LE',83],['Gregore','MCD',81],['Marlon Freitas','MC',82],['Thiago Almada','MO',86],['Luiz Henrique','ED',85],['Igor Jesus','PL',83],['Jefferson Savarino','EE',83]] },
  'Fluminense': { '2023': [['Fábio','GR',84],['Samuel Xavier','LD',80],['Nino','DC',83],['Felipe Melo','DC',82],['Marcelo','LE',86],['André','MCD',84],['Martinelli','MC',81],['Ganso','MO',84],['Jhon Arias','ED',85],['Germán Cano','PL',85],['Keno','EE',82]] },
  'Atlético Nacional': { '2016': [['Franco Armani','GR',86],['Daniel Bocanegra','LD',80],['Davinson Sánchez','DC',84],['Alexis Henríquez','DC',81],['Farid Díaz','LE',79],['Alexander Mejía','MCD',81],['Sebastián Pérez','MC',80],['Macnelly Torres','MO',83],['Orlando Berrío','ED',81],['Miguel Borja','PL',84],['Marlos Moreno','EE',82]] },
  'San Lorenzo': { '2014': [['Sebastián Torrico','GR',82],['Julio Buffarini','LD',81],['Mauro Cetto','DC',80],['Santiago Gentiletti','DC',81],['Emmanuel Más','LE',79],['Juan Mercier','MCD',80],['Néstor Ortigoza','MC',82],['Leandro Romagnoli','MO',83],['Héctor Villalba','ED',81],['Mauro Matos','PL',80],['Martín Cauteruccio','EE',81]] },
  'Internacional': { '2010': [['Renan','GR',82],['Nei','LD',79],['Bolívar','DC',82],['Índio','DC',81],['Kléber','LE',81],['Sandro','MCD',83],['Pablo Guiñazú','MC',82],['Tinga','MO',82],['Andrés D\'Alessandro','ED',85],['Rafael Sóbis','PL',83],['Taison','EE',83]] },
  'Estudiantes': { '2009': [['Mariano Andújar','GR',84],['Clemente Rodríguez','LD',81],['Leandro Desábato','DC',82],['Christian Cellay','DC',80],['Germán Ré','LE',79],['Rodrigo Braña','MCD',81],['Enzo Pérez','MC',83],['Juan Sebastián Verón','MO',87],['Leandro Benítez','ED',80],['Mauro Boselli','PL',84],['Gastón Fernández','EE',82]] },
  'LDU Quito': { '2008': [['José Francisco Cevallos','GR',83],['Néicer Reasco','LD',80],['Norberto Araujo','DC',81],['Jairo Campos','DC',79],['Renán Calle','LE',78],['Patricio Urrutia','MCD',81],['Enrique Vera','MC',80],['Damián Manso','MO',82],['Luis Bolaños','ED',81],['Claudio Bieler','PL',82],['Joffre Guerrón','EE',83]] },
  'Once Caldas': { '2004': [['Juan Carlos Henao','GR',83],['Miguel Rojas','LD',77],['Samuel Vanegas','DC',79],['Edgar Cataño','DC',78],['Mauricio Casierra','LE',77],['Jhon Viáfara','MCD',80],['Rubén Darío Velásquez','MC',78],['Elkin Soto','MO',80],['Diego Arango','ED',77],['Jorge Agudelo','PL',78],['Arnulfo Valentierra','EE',79]] },
  'Olimpia': { '2002': [['Ricardo Tavarelli','GR',82],['Néstor Isasi','LD',79],['Nelson Zelaya','DC',79],['Julio César Cáceres','DC',81],['Juan Carlos Franco','LE',78],['Julio César Enciso','MCD',80],['Sergio Orteman','MC',80],['Gastón Córdoba','MO',80],['Richart Báez','ED',80],['Hernán Rodrigo López','PL',82],['Miguel Benítez','EE',80]] },
  'Vasco da Gama': { '1998': [['Carlos Germano','GR',83],['Vítor','LD',80],['Odvan','DC',82],['Mauro Galvão','DC',84],['Felipe','LE',85],['Nasa','MCD',80],['Luisinho','MC',81],['Juninho Pernambucano','MO',87],['Ramon','ED',82],['Luizão','PL',84],['Donizete','EE',83]] },
  'Cruzeiro': { '1997': [['Dida','GR',87],['Gélson Baresi','LD',79],['Wilson Gottardo','DC',81],['João Carlos','DC',80],['Nonato','LE',79],['Donizete Oliveira','MCD',79],['Ricardinho','MC',83],['Cleisson','MO',80],['Elivélton','ED',82],['Marcelo Ramos','PL',83],['Palhinha','EE',83]] },
};
export const SOUTH_AMERICA_CLUBS = Object.keys(SOUTH_AMERICA_SQUADS);
// Era fixa (ano) destas equipas; null para as restantes (sorteia década).
export const fixedEraFor = (club) => {
  const s = SOUTH_AMERICA_SQUADS[club];
  return s ? Object.keys(s)[0] : null;
};
