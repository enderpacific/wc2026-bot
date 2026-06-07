// ── FIFA World Cup 2026 — Official Fixtures ───────────────────
// Source: FIFA / fwcschedule.com
// Group stage: Jun 11–27 | Knockout: Jun 28–Jul 19
// 48 teams · 12 groups (A–L) · 72 group stage matches
// ─────────────────────────────────────────────────────────────

const GROUPS = [

  // ── GROUP A — Mexico City / Guadalajara / Monterrey ─────────
  { g: 'A', teams: ['Mexico', 'South Africa', 'South Korea', 'Czechia'], matches: [
    { id: 'a1', home: 'Mexico',       away: 'South Africa', date: 'Jun 11', venue: 'Estadio Azteca, Mexico City' },
    { id: 'a2', home: 'South Korea',  away: 'Czechia',      date: 'Jun 11', venue: 'Estadio Akron, Guadalajara' },
    { id: 'a3', home: 'Czechia',      away: 'South Africa', date: 'Jun 18', venue: 'Mercedes-Benz Stadium, Atlanta' },
    { id: 'a4', home: 'Mexico',       away: 'South Korea',  date: 'Jun 18', venue: 'Estadio Akron, Guadalajara' },
    { id: 'a5', home: 'Czechia',      away: 'Mexico',       date: 'Jun 24', venue: 'Estadio Azteca, Mexico City' },
    { id: 'a6', home: 'South Africa', away: 'South Korea',  date: 'Jun 24', venue: 'Estadio BBVA, Monterrey' },
  ]},

  // ── GROUP B — Toronto / Vancouver / Seattle ──────────────────
  { g: 'B', teams: ['Canada', 'Switzerland', 'Qatar', 'Bosnia & Herz.'], matches: [
    { id: 'b1', home: 'Canada',         away: 'Bosnia & Herz.', date: 'Jun 12', venue: 'BMO Field, Toronto' },
    { id: 'b2', home: 'Qatar',          away: 'Switzerland',    date: 'Jun 13', venue: "Levi's Stadium, San Francisco" },
    { id: 'b3', home: 'Switzerland',    away: 'Bosnia & Herz.', date: 'Jun 18', venue: 'SoFi Stadium, Los Angeles' },
    { id: 'b4', home: 'Canada',         away: 'Qatar',          date: 'Jun 18', venue: 'BC Place, Vancouver' },
    { id: 'b5', home: 'Switzerland',    away: 'Canada',         date: 'Jun 24', venue: 'BC Place, Vancouver' },
    { id: 'b6', home: 'Bosnia & Herz.', away: 'Qatar',          date: 'Jun 24', venue: 'Lumen Field, Seattle' },
  ]},

  // ── GROUP C — New Jersey / Boston / Miami ───────────────────
  { g: 'C', teams: ['Brazil', 'Morocco', 'Haiti', 'Scotland'], matches: [
    { id: 'c1', home: 'Brazil',   away: 'Morocco',  date: 'Jun 13', venue: 'MetLife Stadium, New Jersey' },
    { id: 'c2', home: 'Haiti',    away: 'Scotland',  date: 'Jun 13', venue: 'Gillette Stadium, Boston' },
    { id: 'c3', home: 'Scotland', away: 'Morocco',  date: 'Jun 19', venue: 'Gillette Stadium, Boston' },
    { id: 'c4', home: 'Brazil',   away: 'Haiti',    date: 'Jun 19', venue: 'Lincoln Financial Field, Philadelphia' },
    { id: 'c5', home: 'Scotland', away: 'Brazil',   date: 'Jun 24', venue: 'Hard Rock Stadium, Miami' },
    { id: 'c6', home: 'Morocco',  away: 'Haiti',    date: 'Jun 24', venue: 'Mercedes-Benz Stadium, Atlanta' },
  ]},

  // ── GROUP D — Los Angeles / Seattle / Vancouver ─────────────
  { g: 'D', teams: ['USA', 'Paraguay', 'Australia', 'Türkiye'], matches: [
    { id: 'd1', home: 'USA',       away: 'Paraguay',  date: 'Jun 12', venue: 'SoFi Stadium, Los Angeles' },
    { id: 'd2', home: 'Australia', away: 'Türkiye',   date: 'Jun 14', venue: 'BC Place, Vancouver' },
    { id: 'd3', home: 'USA',       away: 'Australia', date: 'Jun 19', venue: 'Lumen Field, Seattle' },
    { id: 'd4', home: 'Türkiye',   away: 'Paraguay',  date: 'Jun 19', venue: "Levi's Stadium, San Francisco" },
    { id: 'd5', home: 'Türkiye',   away: 'USA',       date: 'Jun 25', venue: 'SoFi Stadium, Los Angeles' },
    { id: 'd6', home: 'Paraguay',  away: 'Australia', date: 'Jun 25', venue: "Levi's Stadium, San Francisco" },
  ]},

  // ── GROUP E — Houston / Philadelphia / Toronto ──────────────
  { g: 'E', teams: ['Germany', 'Curaçao', 'Ivory Coast', 'Ecuador'], matches: [
    { id: 'e1', home: 'Germany',     away: 'Curaçao',     date: 'Jun 14', venue: 'NRG Stadium, Houston' },
    { id: 'e2', home: 'Ivory Coast', away: 'Ecuador',     date: 'Jun 14', venue: 'Lincoln Financial Field, Philadelphia' },
    { id: 'e3', home: 'Germany',     away: 'Ivory Coast', date: 'Jun 20', venue: 'BMO Field, Toronto' },
    { id: 'e4', home: 'Ecuador',     away: 'Curaçao',     date: 'Jun 20', venue: 'Arrowhead Stadium, Kansas City' },
    { id: 'e5', home: 'Ecuador',     away: 'Germany',     date: 'Jun 25', venue: 'MetLife Stadium, New Jersey' },
    { id: 'e6', home: 'Curaçao',     away: 'Ivory Coast', date: 'Jun 25', venue: 'Lincoln Financial Field, Philadelphia' },
  ]},

  // ── GROUP F — Dallas / Houston / Monterrey ──────────────────
  { g: 'F', teams: ['Netherlands', 'Japan', 'Tunisia', 'Sweden'], matches: [
    { id: 'f1', home: 'Netherlands', away: 'Japan',        date: 'Jun 14', venue: 'AT&T Stadium, Dallas' },
    { id: 'f2', home: 'Sweden',      away: 'Tunisia',      date: 'Jun 14', venue: 'Estadio BBVA, Monterrey' },
    { id: 'f3', home: 'Netherlands', away: 'Sweden',       date: 'Jun 20', venue: 'NRG Stadium, Houston' },
    { id: 'f4', home: 'Tunisia',     away: 'Japan',        date: 'Jun 21', venue: 'Estadio BBVA, Monterrey' },
    { id: 'f5', home: 'Japan',       away: 'Sweden',       date: 'Jun 25', venue: 'AT&T Stadium, Dallas' },
    { id: 'f6', home: 'Tunisia',     away: 'Netherlands',  date: 'Jun 25', venue: 'Arrowhead Stadium, Kansas City' },
  ]},

  // ── GROUP G — Seattle / Los Angeles / Vancouver ─────────────
  { g: 'G', teams: ['Belgium', 'Egypt', 'Iran', 'New Zealand'], matches: [
    { id: 'g1', home: 'Belgium',     away: 'Egypt',       date: 'Jun 15', venue: 'Lumen Field, Seattle' },
    { id: 'g2', home: 'Iran',        away: 'New Zealand', date: 'Jun 15', venue: 'SoFi Stadium, Los Angeles' },
    { id: 'g3', home: 'Belgium',     away: 'Iran',        date: 'Jun 21', venue: 'SoFi Stadium, Los Angeles' },
    { id: 'g4', home: 'New Zealand', away: 'Egypt',       date: 'Jun 21', venue: 'BC Place, Vancouver' },
    { id: 'g5', home: 'Egypt',       away: 'Iran',        date: 'Jun 26', venue: 'Lumen Field, Seattle' },
    { id: 'g6', home: 'New Zealand', away: 'Belgium',     date: 'Jun 26', venue: 'BC Place, Vancouver' },
  ]},

  // ── GROUP H — Atlanta / Miami / Guadalajara ─────────────────
  { g: 'H', teams: ['Spain', 'Cape Verde', 'Saudi Arabia', 'Uruguay'], matches: [
    { id: 'h1', home: 'Spain',        away: 'Cape Verde',   date: 'Jun 15', venue: 'Mercedes-Benz Stadium, Atlanta' },
    { id: 'h2', home: 'Saudi Arabia', away: 'Uruguay',      date: 'Jun 15', venue: 'Hard Rock Stadium, Miami' },
    { id: 'h3', home: 'Spain',        away: 'Saudi Arabia', date: 'Jun 21', venue: 'Mercedes-Benz Stadium, Atlanta' },
    { id: 'h4', home: 'Uruguay',      away: 'Cape Verde',   date: 'Jun 21', venue: 'Hard Rock Stadium, Miami' },
    { id: 'h5', home: 'Cape Verde',   away: 'Saudi Arabia', date: 'Jun 26', venue: 'NRG Stadium, Houston' },
    { id: 'h6', home: 'Uruguay',      away: 'Spain',        date: 'Jun 26', venue: 'Estadio Akron, Guadalajara' },
  ]},

  // ── GROUP I — New Jersey / Boston / Philadelphia ────────────
  { g: 'I', teams: ['France', 'Senegal', 'Norway', 'Iraq'], matches: [
    { id: 'i1', home: 'France',  away: 'Senegal', date: 'Jun 16', venue: 'MetLife Stadium, New Jersey' },
    { id: 'i2', home: 'Iraq',    away: 'Norway',  date: 'Jun 16', venue: 'Gillette Stadium, Boston' },
    { id: 'i3', home: 'France',  away: 'Iraq',    date: 'Jun 22', venue: 'Lincoln Financial Field, Philadelphia' },
    { id: 'i4', home: 'Norway',  away: 'Senegal', date: 'Jun 22', venue: 'MetLife Stadium, New Jersey' },
    { id: 'i5', home: 'Norway',  away: 'France',  date: 'Jun 26', venue: 'Gillette Stadium, Boston' },
    { id: 'i6', home: 'Senegal', away: 'Iraq',    date: 'Jun 26', venue: 'BMO Field, Toronto' },
  ]},

  // ── GROUP J — Kansas City / Dallas / San Francisco ──────────
  { g: 'J', teams: ['Argentina', 'Algeria', 'Austria', 'Jordan'], matches: [
    { id: 'j1', home: 'Argentina', away: 'Algeria',   date: 'Jun 16', venue: 'Arrowhead Stadium, Kansas City' },
    { id: 'j2', home: 'Austria',   away: 'Jordan',    date: 'Jun 17', venue: "Levi's Stadium, San Francisco" },
    { id: 'j3', home: 'Argentina', away: 'Austria',   date: 'Jun 22', venue: 'AT&T Stadium, Dallas' },
    { id: 'j4', home: 'Jordan',    away: 'Algeria',   date: 'Jun 22', venue: "Levi's Stadium, San Francisco" },
    { id: 'j5', home: 'Algeria',   away: 'Austria',   date: 'Jun 27', venue: 'Arrowhead Stadium, Kansas City' },
    { id: 'j6', home: 'Jordan',    away: 'Argentina', date: 'Jun 27', venue: 'AT&T Stadium, Dallas' },
  ]},

  // ── GROUP K — Houston / Miami / Atlanta / Guadalajara ───────
  { g: 'K', teams: ['Portugal', 'Uzbekistan', 'Colombia', 'DR Congo'], matches: [
    { id: 'k1', home: 'Portugal',   away: 'DR Congo',   date: 'Jun 17', venue: 'NRG Stadium, Houston' },
    { id: 'k2', home: 'Uzbekistan', away: 'Colombia',   date: 'Jun 17', venue: 'Estadio Azteca, Mexico City' },
    { id: 'k3', home: 'Portugal',   away: 'Uzbekistan', date: 'Jun 23', venue: 'NRG Stadium, Houston' },
    { id: 'k4', home: 'Colombia',   away: 'DR Congo',   date: 'Jun 23', venue: 'Estadio Akron, Guadalajara' },
    { id: 'k5', home: 'Colombia',   away: 'Portugal',   date: 'Jun 27', venue: 'Hard Rock Stadium, Miami' },
    { id: 'k6', home: 'DR Congo',   away: 'Uzbekistan', date: 'Jun 27', venue: 'Mercedes-Benz Stadium, Atlanta' },
  ]},

  // ── GROUP L — Dallas / Boston / Philadelphia / Toronto ──────
  { g: 'L', teams: ['England', 'Croatia', 'Ghana', 'Panama'], matches: [
    { id: 'l1', home: 'England', away: 'Croatia', date: 'Jun 17', venue: 'AT&T Stadium, Dallas' },
    { id: 'l2', home: 'Ghana',   away: 'Panama',  date: 'Jun 17', venue: 'BMO Field, Toronto' },
    { id: 'l3', home: 'England', away: 'Ghana',   date: 'Jun 23', venue: 'Gillette Stadium, Boston' },
    { id: 'l4', home: 'Panama',  away: 'Croatia', date: 'Jun 23', venue: 'BMO Field, Toronto' },
    { id: 'l5', home: 'Panama',  away: 'England', date: 'Jun 27', venue: 'MetLife Stadium, New Jersey' },
    { id: 'l6', home: 'Croatia', away: 'Ghana',   date: 'Jun 27', venue: 'Lincoln Financial Field, Philadelphia' },
  ]},

];

// ── Flat list of all 72 group stage matches ───────────────────
const ALL_MATCHES = GROUPS.flatMap(g =>
  g.matches.map(m => ({ ...m, group: g.g }))
);

// ── Lookup helpers ────────────────────────────────────────────
function getMatchById(id) {
  return ALL_MATCHES.find(m => m.id === id.toLowerCase());
}

function getWinner(homeScore, awayScore) {
  const h = parseInt(homeScore), a = parseInt(awayScore);
  if (isNaN(h) || isNaN(a)) return null;
  if (h > a) return 'home';
  if (a > h) return 'away';
  return 'draw';
}

function calcUserStats(userId, db) {
  let correct = 0, wrong = 0, pending = 0;
  const userPreds = db.predictions[userId] || {};
  ALL_MATCHES.forEach(m => {
    const pred = userPreds[m.id];
    if (!pred) { pending++; return; }
    const res = db.results[m.id];
    if (!res) { pending++; return; }
    const actual = getWinner(res.home, res.away);
    if (!actual) { pending++; return; }
    if (pred === actual) correct++; else wrong++;
  });
  return { correct, wrong, pending };
}

module.exports = { GROUPS, ALL_MATCHES, getMatchById, getWinner, calcUserStats, readDB, writeDB };

// ── Database helpers ──────────────────────────────────────────
const fs   = require('fs');
const path = require('path');
const DB_PATH = path.join(__dirname, 'db.json');

function readDB() {
  return JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
}

function writeDB(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}
