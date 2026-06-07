// ── FIFA World Cup 2026 — Official Fixtures with Kick-off Times ──
// All kick-off times stored as UTC ISO 8601 strings.
// Source: FIFA official schedule via kickoffclock.com / kickoffadventures.com
// ─────────────────────────────────────────────────────────────────────────────

const fs      = require('fs');
const path    = require('path');
const DB_PATH = path.join(__dirname, 'db.json');

function readDB()       { return JSON.parse(fs.readFileSync(DB_PATH, 'utf8')); }
function writeDB(data)  { fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2)); }

// ── Fixtures ──────────────────────────────────────────────────────────────────
const GROUPS = [

  { g: 'A', teams: ['Mexico', 'South Africa', 'South Korea', 'Czechia'], matches: [
    { id: 'a1', home: 'Mexico',       away: 'South Africa', kickoff: '2026-06-11T19:00:00Z', date: 'Jun 11', venue: 'Estadio Azteca, Mexico City' },
    { id: 'a2', home: 'South Korea',  away: 'Czechia',      kickoff: '2026-06-12T02:00:00Z', date: 'Jun 11', venue: 'Estadio Akron, Guadalajara' },
    { id: 'a3', home: 'Mexico',       away: 'South Korea',  kickoff: '2026-06-18T01:00:00Z', date: 'Jun 17', venue: 'Estadio Akron, Guadalajara' },
    { id: 'a4', home: 'Czechia',      away: 'South Africa', kickoff: '2026-06-19T00:00:00Z', date: 'Jun 18', venue: 'Mercedes-Benz Stadium, Atlanta' },
    { id: 'a5', home: 'South Africa', away: 'South Korea',  kickoff: '2026-06-24T21:00:00Z', date: 'Jun 24', venue: 'Estadio BBVA, Monterrey' },
    { id: 'a6', home: 'Czechia',      away: 'Mexico',       kickoff: '2026-06-25T00:00:00Z', date: 'Jun 24', venue: 'Estadio Azteca, Mexico City' },
  ]},

  { g: 'B', teams: ['Canada', 'Switzerland', 'Qatar', 'Bosnia & Herz.'], matches: [
    { id: 'b1', home: 'Canada',         away: 'Bosnia & Herz.', kickoff: '2026-06-12T19:00:00Z', date: 'Jun 12', venue: 'BMO Field, Toronto' },
    { id: 'b2', home: 'Qatar',          away: 'Switzerland',    kickoff: '2026-06-13T19:00:00Z', date: 'Jun 13', venue: "Levi's Stadium, Santa Clara" },
    { id: 'b3', home: 'Canada',         away: 'Qatar',          kickoff: '2026-06-18T22:00:00Z', date: 'Jun 18', venue: 'BC Place, Vancouver' },
    { id: 'b4', home: 'Switzerland',    away: 'Bosnia & Herz.', kickoff: '2026-06-19T01:00:00Z', date: 'Jun 18', venue: 'SoFi Stadium, Los Angeles' },
    { id: 'b5', home: 'Bosnia & Herz.', away: 'Qatar',          kickoff: '2026-06-24T22:00:00Z', date: 'Jun 24', venue: 'Lumen Field, Seattle' },
    { id: 'b6', home: 'Switzerland',    away: 'Canada',         kickoff: '2026-06-25T01:00:00Z', date: 'Jun 24', venue: 'BC Place, Vancouver' },
  ]},

  { g: 'C', teams: ['Brazil', 'Morocco', 'Haiti', 'Scotland'], matches: [
    { id: 'c1', home: 'Brazil',   away: 'Morocco',  kickoff: '2026-06-13T22:00:00Z', date: 'Jun 13', venue: 'MetLife Stadium, New Jersey' },
    { id: 'c2', home: 'Haiti',    away: 'Scotland', kickoff: '2026-06-14T01:00:00Z', date: 'Jun 13', venue: 'Gillette Stadium, Boston' },
    { id: 'c3', home: 'Brazil',   away: 'Haiti',    kickoff: '2026-06-19T22:00:00Z', date: 'Jun 19', venue: 'Lincoln Financial Field, Philadelphia' },
    { id: 'c4', home: 'Scotland', away: 'Morocco',  kickoff: '2026-06-20T01:00:00Z', date: 'Jun 19', venue: 'Gillette Stadium, Boston' },
    { id: 'c5', home: 'Morocco',  away: 'Haiti',    kickoff: '2026-06-25T22:00:00Z', date: 'Jun 25', venue: 'Mercedes-Benz Stadium, Atlanta' },
    { id: 'c6', home: 'Scotland', away: 'Brazil',   kickoff: '2026-06-26T01:00:00Z', date: 'Jun 25', venue: 'Hard Rock Stadium, Miami' },
  ]},

  { g: 'D', teams: ['USA', 'Paraguay', 'Australia', 'Türkiye'], matches: [
    { id: 'd1', home: 'USA',       away: 'Paraguay',  kickoff: '2026-06-13T01:00:00Z', date: 'Jun 12', venue: 'SoFi Stadium, Los Angeles' },
    { id: 'd2', home: 'Australia', away: 'Türkiye',   kickoff: '2026-06-14T16:00:00Z', date: 'Jun 14', venue: 'BC Place, Vancouver' },
    { id: 'd3', home: 'USA',       away: 'Australia', kickoff: '2026-06-20T01:00:00Z', date: 'Jun 19', venue: 'Lumen Field, Seattle' },
    { id: 'd4', home: 'Türkiye',   away: 'Paraguay',  kickoff: '2026-06-20T00:00:00Z', date: 'Jun 19', venue: "Levi's Stadium, Santa Clara" },
    { id: 'd5', home: 'Paraguay',  away: 'Australia', kickoff: '2026-06-26T00:00:00Z', date: 'Jun 25', venue: "Levi's Stadium, Santa Clara" },
    { id: 'd6', home: 'Türkiye',   away: 'USA',       kickoff: '2026-06-26T01:00:00Z', date: 'Jun 25', venue: 'SoFi Stadium, Los Angeles' },
  ]},

  { g: 'E', teams: ['Germany', 'Curaçao', 'Ivory Coast', 'Ecuador'], matches: [
    { id: 'e1', home: 'Germany',     away: 'Curaçao',     kickoff: '2026-06-14T17:00:00Z', date: 'Jun 14', venue: 'NRG Stadium, Houston' },
    { id: 'e2', home: 'Ivory Coast', away: 'Ecuador',     kickoff: '2026-06-14T23:00:00Z', date: 'Jun 14', venue: 'Lincoln Financial Field, Philadelphia' },
    { id: 'e3', home: 'Germany',     away: 'Ivory Coast', kickoff: '2026-06-20T22:00:00Z', date: 'Jun 20', venue: 'BMO Field, Toronto' },
    { id: 'e4', home: 'Ecuador',     away: 'Curaçao',     kickoff: '2026-06-21T01:00:00Z', date: 'Jun 20', venue: 'Arrowhead Stadium, Kansas City' },
    { id: 'e5', home: 'Curaçao',     away: 'Ivory Coast', kickoff: '2026-06-26T22:00:00Z', date: 'Jun 26', venue: 'Lincoln Financial Field, Philadelphia' },
    { id: 'e6', home: 'Ecuador',     away: 'Germany',     kickoff: '2026-06-27T01:00:00Z', date: 'Jun 26', venue: 'MetLife Stadium, New Jersey' },
  ]},

  { g: 'F', teams: ['Netherlands', 'Japan', 'Tunisia', 'Sweden'], matches: [
    { id: 'f1', home: 'Netherlands', away: 'Japan',       kickoff: '2026-06-14T20:00:00Z', date: 'Jun 14', venue: 'AT&T Stadium, Dallas' },
    { id: 'f2', home: 'Sweden',      away: 'Tunisia',     kickoff: '2026-06-15T01:00:00Z', date: 'Jun 14', venue: 'Estadio BBVA, Monterrey' },
    { id: 'f3', home: 'Netherlands', away: 'Sweden',      kickoff: '2026-06-21T00:00:00Z', date: 'Jun 20', venue: 'NRG Stadium, Houston' },
    { id: 'f4', home: 'Tunisia',     away: 'Japan',       kickoff: '2026-06-21T01:00:00Z', date: 'Jun 20', venue: 'Estadio BBVA, Monterrey' },
    { id: 'f5', home: 'Sweden',      away: 'Netherlands', kickoff: '2026-06-26T23:00:00Z', date: 'Jun 26', venue: 'Arrowhead Stadium, Kansas City' },
    { id: 'f6', home: 'Japan',       away: 'Tunisia',     kickoff: '2026-06-27T01:00:00Z', date: 'Jun 26', venue: 'AT&T Stadium, Dallas' },
  ]},

  { g: 'G', teams: ['Belgium', 'Egypt', 'Iran', 'New Zealand'], matches: [
    { id: 'g1', home: 'Belgium',     away: 'Egypt',       kickoff: '2026-06-15T21:00:00Z', date: 'Jun 15', venue: 'Lumen Field, Seattle' },
    { id: 'g2', home: 'Iran',        away: 'New Zealand', kickoff: '2026-06-16T01:00:00Z', date: 'Jun 15', venue: 'SoFi Stadium, Los Angeles' },
    { id: 'g3', home: 'Belgium',     away: 'Iran',        kickoff: '2026-06-22T01:00:00Z', date: 'Jun 21', venue: 'SoFi Stadium, Los Angeles' },
    { id: 'g4', home: 'New Zealand', away: 'Egypt',       kickoff: '2026-06-22T00:00:00Z', date: 'Jun 21', venue: 'BC Place, Vancouver' },
    { id: 'g5', home: 'Egypt',       away: 'Iran',        kickoff: '2026-06-27T22:00:00Z', date: 'Jun 27', venue: 'Lumen Field, Seattle' },
    { id: 'g6', home: 'New Zealand', away: 'Belgium',     kickoff: '2026-06-28T01:00:00Z', date: 'Jun 27', venue: 'BC Place, Vancouver' },
  ]},

  { g: 'H', teams: ['Spain', 'Cape Verde', 'Saudi Arabia', 'Uruguay'], matches: [
    { id: 'h1', home: 'Spain',        away: 'Cape Verde',   kickoff: '2026-06-15T22:00:00Z', date: 'Jun 15', venue: 'Mercedes-Benz Stadium, Atlanta' },
    { id: 'h2', home: 'Saudi Arabia', away: 'Uruguay',      kickoff: '2026-06-16T00:00:00Z', date: 'Jun 15', venue: 'Hard Rock Stadium, Miami' },
    { id: 'h3', home: 'Spain',        away: 'Saudi Arabia', kickoff: '2026-06-21T22:00:00Z', date: 'Jun 21', venue: 'Mercedes-Benz Stadium, Atlanta' },
    { id: 'h4', home: 'Uruguay',      away: 'Cape Verde',   kickoff: '2026-06-22T01:00:00Z', date: 'Jun 21', venue: 'Hard Rock Stadium, Miami' },
    { id: 'h5', home: 'Cape Verde',   away: 'Saudi Arabia', kickoff: '2026-06-28T01:00:00Z', date: 'Jun 27', venue: 'NRG Stadium, Houston' },
    { id: 'h6', home: 'Uruguay',      away: 'Spain',        kickoff: '2026-06-28T02:00:00Z', date: 'Jun 27', venue: 'Estadio Akron, Guadalajara' },
  ]},

  { g: 'I', teams: ['France', 'Senegal', 'Norway', 'Iraq'], matches: [
    { id: 'i1', home: 'France',  away: 'Senegal', kickoff: '2026-06-16T21:00:00Z', date: 'Jun 16', venue: 'MetLife Stadium, New Jersey' },
    { id: 'i2', home: 'Iraq',    away: 'Norway',  kickoff: '2026-06-17T00:00:00Z', date: 'Jun 16', venue: 'Gillette Stadium, Boston' },
    { id: 'i3', home: 'France',  away: 'Iraq',    kickoff: '2026-06-22T23:00:00Z', date: 'Jun 22', venue: 'Lincoln Financial Field, Philadelphia' },
    { id: 'i4', home: 'Norway',  away: 'Senegal', kickoff: '2026-06-23T02:00:00Z', date: 'Jun 22', venue: 'MetLife Stadium, New Jersey' },
    { id: 'i5', home: 'Senegal', away: 'Iraq',    kickoff: '2026-06-27T22:00:00Z', date: 'Jun 27', venue: 'BMO Field, Toronto' },
    { id: 'i6', home: 'Norway',  away: 'France',  kickoff: '2026-06-28T01:00:00Z', date: 'Jun 27', venue: 'Gillette Stadium, Boston' },
  ]},

  { g: 'J', teams: ['Argentina', 'Algeria', 'Austria', 'Jordan'], matches: [
    { id: 'j1', home: 'Argentina', away: 'Algeria',   kickoff: '2026-06-17T01:00:00Z', date: 'Jun 16', venue: 'Arrowhead Stadium, Kansas City' },
    { id: 'j2', home: 'Austria',   away: 'Jordan',    kickoff: '2026-06-17T23:00:00Z', date: 'Jun 17', venue: "Levi's Stadium, Santa Clara" },
    { id: 'j3', home: 'Argentina', away: 'Austria',   kickoff: '2026-06-23T19:00:00Z', date: 'Jun 23', venue: 'AT&T Stadium, Dallas' },
    { id: 'j4', home: 'Jordan',    away: 'Algeria',   kickoff: '2026-06-23T23:00:00Z', date: 'Jun 23', venue: "Levi's Stadium, Santa Clara" },
    { id: 'j5', home: 'Algeria',   away: 'Austria',   kickoff: '2026-06-28T21:00:00Z', date: 'Jun 28', venue: 'Arrowhead Stadium, Kansas City' },
    { id: 'j6', home: 'Jordan',    away: 'Argentina', kickoff: '2026-06-29T00:00:00Z', date: 'Jun 28', venue: 'AT&T Stadium, Dallas' },
  ]},

  { g: 'K', teams: ['Portugal', 'Uzbekistan', 'Colombia', 'DR Congo'], matches: [
    { id: 'k1', home: 'Portugal',   away: 'DR Congo',   kickoff: '2026-06-17T21:00:00Z', date: 'Jun 17', venue: 'NRG Stadium, Houston' },
    { id: 'k2', home: 'Uzbekistan', away: 'Colombia',   kickoff: '2026-06-18T01:00:00Z', date: 'Jun 17', venue: 'Estadio Azteca, Mexico City' },
    { id: 'k3', home: 'Portugal',   away: 'Uzbekistan', kickoff: '2026-06-23T22:00:00Z', date: 'Jun 23', venue: 'NRG Stadium, Houston' },
    { id: 'k4', home: 'Colombia',   away: 'DR Congo',   kickoff: '2026-06-24T02:00:00Z', date: 'Jun 23', venue: 'Estadio Akron, Guadalajara' },
    { id: 'k5', home: 'DR Congo',   away: 'Uzbekistan', kickoff: '2026-06-28T22:00:00Z', date: 'Jun 28', venue: 'Mercedes-Benz Stadium, Atlanta' },
    { id: 'k6', home: 'Colombia',   away: 'Portugal',   kickoff: '2026-06-29T00:00:00Z', date: 'Jun 28', venue: 'Hard Rock Stadium, Miami' },
  ]},

  { g: 'L', teams: ['England', 'Croatia', 'Ghana', 'Panama'], matches: [
    { id: 'l1', home: 'England', away: 'Croatia', kickoff: '2026-06-17T22:00:00Z', date: 'Jun 17', venue: 'AT&T Stadium, Dallas' },
    { id: 'l2', home: 'Ghana',   away: 'Panama',  kickoff: '2026-06-18T00:00:00Z', date: 'Jun 17', venue: 'BMO Field, Toronto' },
    { id: 'l3', home: 'England', away: 'Ghana',   kickoff: '2026-06-23T22:00:00Z', date: 'Jun 23', venue: 'Gillette Stadium, Boston' },
    { id: 'l4', home: 'Panama',  away: 'Croatia', kickoff: '2026-06-24T00:00:00Z', date: 'Jun 23', venue: 'BMO Field, Toronto' },
    { id: 'l5', home: 'Croatia', away: 'Ghana',   kickoff: '2026-06-28T22:00:00Z', date: 'Jun 28', venue: 'Lincoln Financial Field, Philadelphia' },
    { id: 'l6', home: 'Panama',  away: 'England', kickoff: '2026-06-29T01:00:00Z', date: 'Jun 28', venue: 'MetLife Stadium, New Jersey' },
  ]},

];

const ALL_MATCHES = GROUPS.flatMap(g => g.matches.map(m => ({ ...m, group: g.g })));

// ── Helpers ───────────────────────────────────────────────────────────────────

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

// Returns true if the match kick-off time has not yet passed
function isPredictionOpen(match) {
  return Date.now() < new Date(match.kickoff).getTime();
}

// Human-readable time until kick-off (or "Kicked off" if past)
function timeUntilKickoff(match) {
  const diff = new Date(match.kickoff).getTime() - Date.now();
  if (diff <= 0) return 'Kicked off';
  const h = Math.floor(diff / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  if (h >= 48) return `${Math.floor(h / 24)}d ${h % 24}h`;
  if (h > 0)   return `${h}h ${m}m`;
  return `${m}m`;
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

module.exports = { GROUPS, ALL_MATCHES, getMatchById, getWinner, isPredictionOpen, timeUntilKickoff, calcUserStats, readDB, writeDB };
