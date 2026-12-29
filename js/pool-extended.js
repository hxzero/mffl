/* MFFL Week 17 DERIVED player pool extension — producers only (Option 2).
   Source: ESPN rosters / game summaries, computed 2026-12-29 by
   pool-roll-week17 build-pool-extended-week17.mjs per pool-extension-investigation.md.
   These players are NOT in FanDuel's Week 17 Sunday-main contest pool:
   they are the producers (Weeks 1-16 stat lines) of the 10 teams in the
   5 non-main-slate games (BAL@CIN, WSH@JAX, KC@LAC, DEN@NE, HOU@GB), plus the
   10 team defenses. FPPG = ESPN-computed FanDuel points / games appeared.
   Salary = per-position model (floor + slope x FPPG, clamped at the
   positional floor, rounded to $100) — MODELED, not FanDuel-official.
   Every record carries derived: true and a priceTier:
   "model" (formula price off a solid average), "floor" (modeled price
   sits at the positional floor), "flagged" (price is an estimate:
   defense, injured reserve, tiny sample, or star-premium zone).
   IDs are "EXT-" + ESPN athlete id ("EXT-DEF-<TEAM>" for defenses) and
   cannot collide with FanDuel contest ids in js/pool.js, which this
   file never modifies. Loaded after js/pool.js; app code reads
   window.MFFL_POOL_EXTENDED / window.MFFL_HISTORY_EXTENDED. */
window.MFFL_POOL_EXTENDED = {
 "week": 17,
 "cap": 60000,
 "source": "espn-derived",
 "games": {
  "BAL@CIN": "2027-01-01T01:15Z",
  "WSH@JAX": "2027-01-02T21:30Z",
  "KC@LAC": "2027-01-03T01:00Z",
  "DEN@NE": "2027-01-04T01:20Z",
  "HOU@GB": "2027-01-05T01:15Z"
 },
 "players": [
  {
   "id": "EXT-4567048",
   "name": "Kenneth Walker III",
   "pos": "RB",
   "team": "KC",
   "opp": "LAC",
   "game": "KC@LAC",
   "salary": 8500,
   "fppg": 22.3,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-3915511",
   "name": "Joe Burrow",
   "pos": "QB",
   "team": "CIN",
   "opp": "BAL",
   "game": "BAL@CIN",
   "salary": 7800,
   "fppg": 23.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4362628",
   "name": "Ja'Marr Chase",
   "pos": "WR",
   "team": "CIN",
   "opp": "BAL",
   "game": "BAL@CIN",
   "salary": 7700,
   "fppg": 16.9,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4036378",
   "name": "Jordan Love",
   "pos": "QB",
   "team": "GB",
   "opp": "HOU",
   "game": "HOU@GB",
   "salary": 7700,
   "fppg": 21.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4432577",
   "name": "C.J. Stroud",
   "pos": "QB",
   "team": "HOU",
   "opp": "GB",
   "game": "HOU@GB",
   "salary": 7500,
   "fppg": 20,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4248528",
   "name": "Christian Watson",
   "pos": "WR",
   "team": "GB",
   "opp": "HOU",
   "game": "HOU@GB",
   "salary": 7500,
   "fppg": 16.1,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4431452",
   "name": "Drake Maye",
   "pos": "QB",
   "team": "NE",
   "opp": "DEN",
   "game": "DEN@NE",
   "salary": 7500,
   "fppg": 19.9,
   "inj": "O",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4701936",
   "name": "Matthew Golden",
   "pos": "WR",
   "team": "GB",
   "opp": "HOU",
   "game": "HOU@GB",
   "salary": 7400,
   "fppg": 15.5,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-3139477",
   "name": "Patrick Mahomes",
   "pos": "QB",
   "team": "KC",
   "opp": "LAC",
   "game": "KC@LAC",
   "salary": 7400,
   "fppg": 18.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4360310",
   "name": "Trevor Lawrence",
   "pos": "QB",
   "team": "JAX",
   "opp": "WSH",
   "game": "WSH@JAX",
   "salary": 7400,
   "fppg": 18.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4426348",
   "name": "Jayden Daniels",
   "pos": "QB",
   "team": "WSH",
   "opp": "JAX",
   "game": "WSH@JAX",
   "salary": 7300,
   "fppg": 16.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4239993",
   "name": "Tee Higgins",
   "pos": "WR",
   "team": "CIN",
   "opp": "BAL",
   "game": "BAL@CIN",
   "salary": 7300,
   "fppg": 15.1,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4426338",
   "name": "Bo Nix",
   "pos": "QB",
   "team": "DEN",
   "opp": "NE",
   "game": "DEN@NE",
   "salary": 7200,
   "fppg": 16.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4038941",
   "name": "Justin Herbert",
   "pos": "QB",
   "team": "LAC",
   "opp": "KC",
   "game": "KC@LAC",
   "salary": 7200,
   "fppg": 15.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4429615",
   "name": "Zay Flowers",
   "pos": "WR",
   "team": "BAL",
   "opp": "CIN",
   "game": "BAL@CIN",
   "salary": 7000,
   "fppg": 13.9,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4432722",
   "name": "Athan Kaliakmanis",
   "pos": "QB",
   "team": "WSH",
   "opp": "JAX",
   "game": "WSH@JAX",
   "salary": 6900,
   "fppg": 12,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4882093",
   "name": "Bhayshul Tuten",
   "pos": "RB",
   "team": "JAX",
   "opp": "WSH",
   "game": "WSH@JAX",
   "salary": 6900,
   "fppg": 14.4,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-3043078",
   "name": "Derrick Henry",
   "pos": "RB",
   "team": "BAL",
   "opp": "CIN",
   "game": "BAL@CIN",
   "salary": 6800,
   "fppg": 13.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4702555",
   "name": "Jonah Coleman",
   "pos": "RB",
   "team": "DEN",
   "opp": "NE",
   "game": "DEN@NE",
   "salary": 6800,
   "fppg": 13.9,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4600981",
   "name": "Pat Bryant",
   "pos": "WR",
   "team": "DEN",
   "opp": "NE",
   "game": "DEN@NE",
   "salary": 6800,
   "fppg": 12.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-2576980",
   "name": "Marcus Mariota",
   "pos": "QB",
   "team": "WSH",
   "opp": "JAX",
   "game": "WSH@JAX",
   "salary": 6700,
   "fppg": 9.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4432620",
   "name": "Parker Washington",
   "pos": "WR",
   "team": "JAX",
   "opp": "WSH",
   "game": "WSH@JAX",
   "salary": 6700,
   "fppg": 12.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4240391",
   "name": "Tommy DeVito",
   "pos": "QB",
   "team": "NE",
   "opp": "DEN",
   "game": "DEN@NE",
   "salary": 6700,
   "fppg": 8.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4258173",
   "name": "Nico Collins",
   "pos": "WR",
   "team": "HOU",
   "opp": "GB",
   "game": "HOU@GB",
   "salary": 6600,
   "fppg": 11.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-2578570",
   "name": "Jacoby Brissett",
   "pos": "QB",
   "team": "BAL",
   "opp": "CIN",
   "game": "BAL@CIN",
   "salary": 6500,
   "fppg": 6.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4047365",
   "name": "Josh Jacobs",
   "pos": "RB",
   "team": "GB",
   "opp": "HOU",
   "game": "HOU@GB",
   "salary": 6500,
   "fppg": 12.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4569173",
   "name": "Rhamondre Stevenson",
   "pos": "RB",
   "team": "NE",
   "opp": "DEN",
   "game": "DEN@NE",
   "salary": 6500,
   "fppg": 12.3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4429020",
   "name": "DJ Uiagalelei",
   "pos": "QB",
   "team": "LAC",
   "opp": "KC",
   "game": "KC@LAC",
   "salary": 6400,
   "fppg": 4.8,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4575131",
   "name": "Jacory Croskey-Merritt",
   "pos": "RB",
   "team": "WSH",
   "opp": "JAX",
   "game": "WSH@JAX",
   "salary": 6300,
   "fppg": 11.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4362238",
   "name": "Chase Brown",
   "pos": "RB",
   "team": "CIN",
   "opp": "BAL",
   "game": "BAL@CIN",
   "salary": 6200,
   "fppg": 10.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4429582",
   "name": "Joe Fagnano",
   "pos": "QB",
   "team": "BAL",
   "opp": "CIN",
   "game": "BAL@CIN",
   "salary": 6100,
   "fppg": 0.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4889929",
   "name": "Quinn Ewers",
   "pos": "QB",
   "team": "JAX",
   "opp": "WSH",
   "game": "WSH@JAX",
   "salary": 6100,
   "fppg": 1.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4568490",
   "name": "RJ Harvey",
   "pos": "RB",
   "team": "DEN",
   "opp": "NE",
   "game": "DEN@NE",
   "salary": 6100,
   "fppg": 10.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-2976212",
   "name": "Stefon Diggs",
   "pos": "WR",
   "team": "WSH",
   "opp": "JAX",
   "game": "WSH@JAX",
   "salary": 6100,
   "fppg": 9.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-5081432",
   "name": "Antonio Williams",
   "pos": "WR",
   "team": "WSH",
   "opp": "JAX",
   "game": "WSH@JAX",
   "salary": 6000,
   "fppg": 9.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4431465",
   "name": "Behren Morton",
   "pos": "QB",
   "team": "NE",
   "opp": "DEN",
   "game": "DEN@NE",
   "salary": 6000,
   "fppg": -0.1,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4242546",
   "name": "Davis Mills",
   "pos": "QB",
   "team": "HOU",
   "opp": "GB",
   "game": "HOU@GB",
   "salary": 6000,
   "fppg": 0.1,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4832955",
   "name": "Emmett Johnson",
   "pos": "RB",
   "team": "KC",
   "opp": "LAC",
   "game": "KC@LAC",
   "salary": 6000,
   "fppg": 9.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3892775",
   "name": "Jarrett Stidham",
   "pos": "QB",
   "team": "DEN",
   "opp": "NE",
   "game": "DEN@NE",
   "salary": 6000,
   "fppg": 0.4,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-11252",
   "name": "Joe Flacco",
   "pos": "QB",
   "team": "CIN",
   "opp": "BAL",
   "game": "BAL@CIN",
   "salary": 6000,
   "fppg": 0.4,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-4362887",
   "name": "Justin Fields",
   "pos": "QB",
   "team": "KC",
   "opp": "LAC",
   "game": "KC@LAC",
   "salary": 6000,
   "fppg": -0.6,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-4612826",
   "name": "Ladd McConkey",
   "pos": "WR",
   "team": "LAC",
   "opp": "KC",
   "game": "KC@LAC",
   "salary": 6000,
   "fppg": 9.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3916387",
   "name": "Lamar Jackson",
   "pos": "QB",
   "team": "BAL",
   "opp": "CIN",
   "game": "BAL@CIN",
   "salary": 6000,
   "fppg": 16.6,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-3059989",
   "name": "Nick Mullens",
   "pos": "QB",
   "team": "JAX",
   "opp": "WSH",
   "game": "WSH@JAX",
   "salary": 6000,
   "fppg": -0.3,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4685382",
   "name": "Omarion Hampton",
   "pos": "RB",
   "team": "LAC",
   "opp": "KC",
   "game": "KC@LAC",
   "salary": 6000,
   "fppg": 9.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4035671",
   "name": "Tyler Huntley",
   "pos": "QB",
   "team": "BAL",
   "opp": "CIN",
   "game": "BAL@CIN",
   "salary": 6000,
   "fppg": 11.1,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-14163",
   "name": "Tyrod Taylor",
   "pos": "QB",
   "team": "GB",
   "opp": "HOU",
   "game": "HOU@GB",
   "salary": 6000,
   "fppg": 0.1,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-3916433",
   "name": "Jakobi Meyers",
   "pos": "WR",
   "team": "JAX",
   "opp": "WSH",
   "game": "WSH@JAX",
   "salary": 5900,
   "fppg": 8.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4428331",
   "name": "Rashee Rice",
   "pos": "WR",
   "team": "KC",
   "opp": "LAC",
   "game": "KC@LAC",
   "salary": 5800,
   "fppg": 8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4372016",
   "name": "Jaylen Waddle",
   "pos": "WR",
   "team": "DEN",
   "opp": "NE",
   "game": "DEN@NE",
   "salary": 5700,
   "fppg": 7.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4038441",
   "name": "Justice Hill",
   "pos": "RB",
   "team": "BAL",
   "opp": "CIN",
   "game": "BAL@CIN",
   "salary": 5700,
   "fppg": 8.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4366031",
   "name": "Tank Dell",
   "pos": "WR",
   "team": "HOU",
   "opp": "GB",
   "game": "HOU@GB",
   "salary": 5700,
   "fppg": 7.6,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4427095",
   "name": "DeMario Douglas",
   "pos": "WR",
   "team": "NE",
   "opp": "DEN",
   "game": "DEN@NE",
   "salary": 5600,
   "fppg": 7.3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3116389",
   "name": "Samaje Perine",
   "pos": "RB",
   "team": "CIN",
   "opp": "BAL",
   "game": "BAL@CIN",
   "salary": 5600,
   "fppg": 7.7,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4431487",
   "name": "Savion Williams",
   "pos": "WR",
   "team": "GB",
   "opp": "HOU",
   "game": "HOU@GB",
   "salary": 5600,
   "fppg": 7.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-15847",
   "name": "Travis Kelce",
   "pos": "TE",
   "team": "KC",
   "opp": "LAC",
   "game": "KC@LAC",
   "salary": 5600,
   "fppg": 11.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4429025",
   "name": "Quentin Johnston",
   "pos": "WR",
   "team": "LAC",
   "opp": "KC",
   "game": "KC@LAC",
   "salary": 5500,
   "fppg": 6.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4361432",
   "name": "Romeo Doubs",
   "pos": "WR",
   "team": "NE",
   "opp": "DEN",
   "game": "DEN@NE",
   "salary": 5500,
   "fppg": 6.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4429059",
   "name": "Woody Marks",
   "pos": "RB",
   "team": "HOU",
   "opp": "GB",
   "game": "HOU@GB",
   "salary": 5500,
   "fppg": 7.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4686422",
   "name": "Xavier Hutchinson",
   "pos": "WR",
   "team": "HOU",
   "opp": "GB",
   "game": "HOU@GB",
   "salary": 5500,
   "fppg": 6.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-2991662",
   "name": "Mack Hollins",
   "pos": "WR",
   "team": "NE",
   "opp": "DEN",
   "game": "DEN@NE",
   "salary": 5400,
   "fppg": 6.6,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4241985",
   "name": "J.K. Dobbins",
   "pos": "RB",
   "team": "JAX",
   "opp": "WSH",
   "game": "WSH@JAX",
   "salary": 5300,
   "fppg": 6.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4429022",
   "name": "Kayshon Boutte",
   "pos": "WR",
   "team": "HOU",
   "opp": "GB",
   "game": "HOU@GB",
   "salary": 5300,
   "fppg": 6.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4432708",
   "name": "Marvin Harrison Jr.",
   "pos": "WR",
   "team": "HOU",
   "opp": "GB",
   "game": "HOU@GB",
   "salary": 5300,
   "fppg": 6,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4686612",
   "name": "Tre' Harris",
   "pos": "WR",
   "team": "LAC",
   "opp": "KC",
   "game": "KC@LAC",
   "salary": 5300,
   "fppg": 5.7,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4567156",
   "name": "Treylon Burks",
   "pos": "WR",
   "team": "WSH",
   "opp": "JAX",
   "game": "WSH@JAX",
   "salary": 5300,
   "fppg": 6,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4362619",
   "name": "Chris Rodriguez Jr.",
   "pos": "RB",
   "team": "JAX",
   "opp": "WSH",
   "game": "WSH@JAX",
   "salary": 5200,
   "fppg": 6,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4429939",
   "name": "Jawhar Jordan",
   "pos": "RB",
   "team": "HOU",
   "opp": "GB",
   "game": "HOU@GB",
   "salary": 5200,
   "fppg": 6,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4697815",
   "name": "Rachaad White",
   "pos": "RB",
   "team": "WSH",
   "opp": "JAX",
   "game": "WSH@JAX",
   "salary": 5200,
   "fppg": 5.6,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4429023",
   "name": "MarShawn Lloyd",
   "pos": "RB",
   "team": "GB",
   "opp": "HOU",
   "game": "HOU@GB",
   "salary": 5100,
   "fppg": 5.3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4360939",
   "name": "Rashod Bateman",
   "pos": "WR",
   "team": "BAL",
   "opp": "CIN",
   "game": "BAL@CIN",
   "salary": 5100,
   "fppg": 5,
   "inj": "O",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-3068267",
   "name": "Austin Ekeler",
   "pos": "RB",
   "team": "WSH",
   "opp": "JAX",
   "game": "WSH@JAX",
   "salary": 5000,
   "fppg": 4.6,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3046439",
   "name": "Hunter Henry",
   "pos": "TE",
   "team": "NE",
   "opp": "DEN",
   "game": "DEN@NE",
   "salary": 5000,
   "fppg": 7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4870847",
   "name": "Ja'Kobi Lane",
   "pos": "WR",
   "team": "BAL",
   "opp": "CIN",
   "game": "BAL@CIN",
   "salary": 5000,
   "fppg": 4.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4879194",
   "name": "Josh Cameron",
   "pos": "WR",
   "team": "JAX",
   "opp": "WSH",
   "game": "WSH@JAX",
   "salary": 5000,
   "fppg": 4.7,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4683062",
   "name": "Xavier Worthy",
   "pos": "WR",
   "team": "KC",
   "opp": "LAC",
   "game": "KC@LAC",
   "salary": 5000,
   "fppg": 4.7,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4430539",
   "name": "Brenton Strange",
   "pos": "TE",
   "team": "JAX",
   "opp": "WSH",
   "game": "WSH@JAX",
   "salary": 4900,
   "fppg": 6.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3128429",
   "name": "Courtland Sutton",
   "pos": "WR",
   "team": "DEN",
   "opp": "NE",
   "game": "DEN@NE",
   "salary": 4900,
   "fppg": 4.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4430968",
   "name": "Kimani Vidal",
   "pos": "RB",
   "team": "LAC",
   "opp": "KC",
   "game": "KC@LAC",
   "salary": 4900,
   "fppg": 4.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3116164",
   "name": "Mike Gesicki",
   "pos": "TE",
   "team": "CIN",
   "opp": "BAL",
   "game": "BAL@CIN",
   "salary": 4900,
   "fppg": 6.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3149687",
   "name": "Chris Brooks",
   "pos": "RB",
   "team": "GB",
   "opp": "HOU",
   "game": "HOU@GB",
   "salary": 4800,
   "fppg": 3.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3117256",
   "name": "Dalton Schultz",
   "pos": "TE",
   "team": "HOU",
   "opp": "GB",
   "game": "HOU@GB",
   "salary": 4800,
   "fppg": 5.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4384852",
   "name": "Dohnte Meyers",
   "pos": "WR",
   "team": "CIN",
   "opp": "BAL",
   "game": "BAL@CIN",
   "salary": 4800,
   "fppg": 3.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4831959",
   "name": "Eli Raridon",
   "pos": "TE",
   "team": "NE",
   "opp": "DEN",
   "game": "DEN@NE",
   "salary": 4800,
   "fppg": 5.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4432773",
   "name": "Brian Thomas Jr.",
   "pos": "WR",
   "team": "JAX",
   "opp": "WSH",
   "game": "WSH@JAX",
   "salary": 4700,
   "fppg": 3.1,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4360635",
   "name": "Chig Okonkwo",
   "pos": "TE",
   "team": "WSH",
   "opp": "JAX",
   "game": "WSH@JAX",
   "salary": 4700,
   "fppg": 4.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4912218",
   "name": "Cyrus Allen",
   "pos": "WR",
   "team": "KC",
   "opp": "LAC",
   "game": "KC@LAC",
   "salary": 4700,
   "fppg": 3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4695193",
   "name": "Efton Chism III",
   "pos": "WR",
   "team": "NE",
   "opp": "DEN",
   "game": "DEN@NE",
   "salary": 4700,
   "fppg": 3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4688813",
   "name": "Josh Downs",
   "pos": "WR",
   "team": "KC",
   "opp": "LAC",
   "game": "KC@LAC",
   "salary": 4700,
   "fppg": 3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4596334",
   "name": "Keaton Mitchell",
   "pos": "RB",
   "team": "LAC",
   "opp": "KC",
   "game": "KC@LAC",
   "salary": 4700,
   "fppg": 3.3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3116365",
   "name": "Mark Andrews",
   "pos": "TE",
   "team": "BAL",
   "opp": "CIN",
   "game": "BAL@CIN",
   "salary": 4700,
   "fppg": 4.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4249836",
   "name": "Pierre Strong Jr.",
   "pos": "RB",
   "team": "GB",
   "opp": "HOU",
   "game": "HOU@GB",
   "salary": 4700,
   "fppg": 3.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4368003",
   "name": "Andrei Iosivas",
   "pos": "WR",
   "team": "CIN",
   "opp": "BAL",
   "game": "BAL@CIN",
   "salary": 4600,
   "fppg": 2.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-2576581",
   "name": "Chris Moore",
   "pos": "WR",
   "team": "BAL",
   "opp": "CIN",
   "game": "BAL@CIN",
   "salary": 4600,
   "fppg": 2.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4431431",
   "name": "Corey Kiner",
   "pos": "RB",
   "team": "NE",
   "opp": "DEN",
   "game": "DEN@NE",
   "salary": 4600,
   "fppg": 2.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-5088338",
   "name": "Elijah Sarratt",
   "pos": "WR",
   "team": "BAL",
   "opp": "CIN",
   "game": "BAL@CIN",
   "salary": 4600,
   "fppg": 2.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4819231",
   "name": "Kaleb Johnson",
   "pos": "RB",
   "team": "GB",
   "opp": "HOU",
   "game": "HOU@GB",
   "salary": 4600,
   "fppg": 2.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4429012",
   "name": "Kendall Milton",
   "pos": "RB",
   "team": "CIN",
   "opp": "BAL",
   "game": "BAL@CIN",
   "salary": 4600,
   "fppg": 2.9,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4613202",
   "name": "Kyle Williams",
   "pos": "WR",
   "team": "NE",
   "opp": "DEN",
   "game": "DEN@NE",
   "salary": 4600,
   "fppg": 2.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4431280",
   "name": "Troy Franklin",
   "pos": "WR",
   "team": "DEN",
   "opp": "NE",
   "game": "DEN@NE",
   "salary": 4600,
   "fppg": 2.6,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-2576336",
   "name": "Ameer Abdullah",
   "pos": "RB",
   "team": "JAX",
   "opp": "WSH",
   "game": "WSH@JAX",
   "salary": 4500,
   "fppg": 2.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4241263",
   "name": "Charlie Kolar",
   "pos": "TE",
   "team": "LAC",
   "opp": "KC",
   "game": "KC@LAC",
   "salary": 4500,
   "fppg": 3.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3123076",
   "name": "David Njoku",
   "pos": "TE",
   "team": "LAC",
   "opp": "KC",
   "game": "KC@LAC",
   "salary": 4500,
   "fppg": 3.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3051876",
   "name": "Evan Engram",
   "pos": "TE",
   "team": "DEN",
   "opp": "NE",
   "game": "DEN@NE",
   "salary": 4500,
   "fppg": 3.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4686472",
   "name": "Marvin Mims Jr.",
   "pos": "WR",
   "team": "DEN",
   "opp": "NE",
   "game": "DEN@NE",
   "salary": 4500,
   "fppg": 2.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4240472",
   "name": "Noah Gray",
   "pos": "TE",
   "team": "KC",
   "opp": "LAC",
   "game": "KC@LAC",
   "salary": 4500,
   "fppg": 3.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4595342",
   "name": "Oronde Gadsden",
   "pos": "TE",
   "team": "LAC",
   "opp": "KC",
   "game": "KC@LAC",
   "salary": 4500,
   "fppg": 3.3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-5092508",
   "name": "Colbie Young",
   "pos": "WR",
   "team": "CIN",
   "opp": "BAL",
   "game": "BAL@CIN",
   "salary": 4400,
   "fppg": 1.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4362478",
   "name": "Emari Demercado",
   "pos": "RB",
   "team": "HOU",
   "opp": "GB",
   "game": "HOU@GB",
   "salary": 4400,
   "fppg": 1.6,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3843945",
   "name": "Foster Moreau",
   "pos": "TE",
   "team": "HOU",
   "opp": "GB",
   "game": "HOU@GB",
   "salary": 4400,
   "fppg": 2.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4876132",
   "name": "Josh Cuevas",
   "pos": "TE",
   "team": "BAL",
   "opp": "CIN",
   "game": "BAL@CIN",
   "salary": 4400,
   "fppg": 3.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4430870",
   "name": "KeAndre Lambert-Smith",
   "pos": "WR",
   "team": "LAC",
   "opp": "KC",
   "game": "KC@LAC",
   "salary": 4400,
   "fppg": 1.6,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4698253",
   "name": "Lan Larison",
   "pos": "RB",
   "team": "NE",
   "opp": "DEN",
   "game": "DEN@NE",
   "salary": 4400,
   "fppg": 1.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4695705",
   "name": "Marlin Klein",
   "pos": "TE",
   "team": "HOU",
   "opp": "GB",
   "game": "HOU@GB",
   "salary": 4400,
   "fppg": 2.8,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4686248",
   "name": "Nate Boerkircher",
   "pos": "TE",
   "team": "JAX",
   "opp": "WSH",
   "game": "WSH@JAX",
   "salary": 4400,
   "fppg": 2.6,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4685415",
   "name": "Travis Hunter",
   "pos": "WR",
   "team": "JAX",
   "opp": "WSH",
   "game": "WSH@JAX",
   "salary": 4400,
   "fppg": 1.9,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4362748",
   "name": "Tyler Badie",
   "pos": "RB",
   "team": "DEN",
   "opp": "NE",
   "game": "DEN@NE",
   "salary": 4400,
   "fppg": 1.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3930066",
   "name": "Van Jefferson",
   "pos": "WR",
   "team": "WSH",
   "opp": "JAX",
   "game": "WSH@JAX",
   "salary": 4400,
   "fppg": 1.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3911853",
   "name": "Adam Trautman",
   "pos": "TE",
   "team": "DEN",
   "opp": "NE",
   "game": "DEN@NE",
   "salary": 4300,
   "fppg": 1.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-5093923",
   "name": "Andrew Armstrong",
   "pos": "WR",
   "team": "KC",
   "opp": "LAC",
   "game": "KC@LAC",
   "salary": 4300,
   "fppg": 1.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4259305",
   "name": "Bo Melton",
   "pos": "WR",
   "team": "GB",
   "opp": "HOU",
   "game": "HOU@GB",
   "salary": 4300,
   "fppg": 1.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4362477",
   "name": "Derius Davis",
   "pos": "WR",
   "team": "LAC",
   "opp": "KC",
   "game": "KC@LAC",
   "salary": 4300,
   "fppg": 1.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3127310",
   "name": "Drew Sample",
   "pos": "TE",
   "team": "CIN",
   "opp": "BAL",
   "game": "BAL@CIN",
   "salary": 4300,
   "fppg": 2.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-5085189",
   "name": "Jack Endries",
   "pos": "TE",
   "team": "CIN",
   "opp": "BAL",
   "game": "BAL@CIN",
   "salary": 4300,
   "fppg": 2.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4430681",
   "name": "Jared Wayne",
   "pos": "WR",
   "team": "HOU",
   "opp": "GB",
   "game": "HOU@GB",
   "salary": 4300,
   "fppg": 1.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4575558",
   "name": "Josh Kelly",
   "pos": "WR",
   "team": "HOU",
   "opp": "GB",
   "game": "HOU@GB",
   "salary": 4300,
   "fppg": 1.2,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4432260",
   "name": "Matt Hibner",
   "pos": "TE",
   "team": "BAL",
   "opp": "CIN",
   "game": "BAL@CIN",
   "salary": 4300,
   "fppg": 2.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4383440",
   "name": "Nate Adkins",
   "pos": "TE",
   "team": "DEN",
   "opp": "NE",
   "game": "DEN@NE",
   "salary": 4300,
   "fppg": 2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4430191",
   "name": "Skyy Moore",
   "pos": "WR",
   "team": "GB",
   "opp": "HOU",
   "game": "HOU@GB",
   "salary": 4300,
   "fppg": 1.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4690923",
   "name": "Ben Sinnott",
   "pos": "TE",
   "team": "WSH",
   "opp": "JAX",
   "game": "WSH@JAX",
   "salary": 4200,
   "fppg": 1.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4391845",
   "name": "Cody Schrader",
   "pos": "RB",
   "team": "DEN",
   "opp": "NE",
   "game": "DEN@NE",
   "salary": 4200,
   "fppg": 0.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4428396",
   "name": "Hayden Rucci",
   "pos": "TE",
   "team": "LAC",
   "opp": "KC",
   "game": "KC@LAC",
   "salary": 4200,
   "fppg": 1.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4635009",
   "name": "J. Michael Sturdivant",
   "pos": "WR",
   "team": "GB",
   "opp": "HOU",
   "game": "HOU@GB",
   "salary": 4200,
   "fppg": 1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-DEF-JAX",
   "name": "Jacksonville Jaguars",
   "pos": "D",
   "team": "JAX",
   "opp": "WSH",
   "game": "WSH@JAX",
   "salary": 4200,
   "fppg": 7.4,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4683111",
   "name": "Jaden Bradley",
   "pos": "WR",
   "team": "WSH",
   "opp": "JAX",
   "game": "WSH@JAX",
   "salary": 4200,
   "fppg": 0.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3054212",
   "name": "Jonnu Smith",
   "pos": "TE",
   "team": "GB",
   "opp": "HOU",
   "game": "HOU@GB",
   "salary": 4200,
   "fppg": 1.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3118892",
   "name": "Justin Watson",
   "pos": "WR",
   "team": "KC",
   "opp": "LAC",
   "game": "KC@LAC",
   "salary": 4200,
   "fppg": 0.6,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-DEF-KC",
   "name": "Kansas City Chiefs",
   "pos": "D",
   "team": "KC",
   "opp": "LAC",
   "game": "KC@LAC",
   "salary": 4200,
   "fppg": 7.5,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4039057",
   "name": "Lil'Jordan Humphrey",
   "pos": "WR",
   "team": "DEN",
   "opp": "NE",
   "game": "DEN@NE",
   "salary": 4200,
   "fppg": 0.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3051738",
   "name": "Marquez Valdes-Scantling",
   "pos": "WR",
   "team": "LAC",
   "opp": "KC",
   "game": "KC@LAC",
   "salary": 4200,
   "fppg": 0.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4690070",
   "name": "Mitchell Tinsley",
   "pos": "WR",
   "team": "CIN",
   "opp": "BAL",
   "game": "BAL@CIN",
   "salary": 4200,
   "fppg": 1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4426535",
   "name": "Theo Wease Jr.",
   "pos": "WR",
   "team": "LAC",
   "opp": "KC",
   "game": "KC@LAC",
   "salary": 4200,
   "fppg": 1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3929914",
   "name": "Adam Prentice",
   "pos": "RB",
   "team": "DEN",
   "opp": "NE",
   "game": "DEN@NE",
   "salary": 4100,
   "fppg": 0.3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4426496",
   "name": "Cade Stover",
   "pos": "TE",
   "team": "HOU",
   "opp": "GB",
   "game": "HOU@GB",
   "salary": 4100,
   "fppg": 0.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-DEF-CIN",
   "name": "Cincinnati Bengals",
   "pos": "D",
   "team": "CIN",
   "opp": "BAL",
   "game": "BAL@CIN",
   "salary": 4100,
   "fppg": 7,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-5085024",
   "name": "CJ Williams",
   "pos": "WR",
   "team": "JAX",
   "opp": "WSH",
   "game": "WSH@JAX",
   "salary": 4100,
   "fppg": 0.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4578436",
   "name": "Coleman Owen",
   "pos": "WR",
   "team": "GB",
   "opp": "HOU",
   "game": "HOU@GB",
   "salary": 4100,
   "fppg": 0.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4421446",
   "name": "Craig Reynolds",
   "pos": "RB",
   "team": "WSH",
   "opp": "JAX",
   "game": "WSH@JAX",
   "salary": 4100,
   "fppg": 0.4,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-2983509",
   "name": "Dare Ogunbowale",
   "pos": "RB",
   "team": "HOU",
   "opp": "GB",
   "game": "HOU@GB",
   "salary": 4100,
   "fppg": 0.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-DEF-DEN",
   "name": "Denver Broncos",
   "pos": "D",
   "team": "DEN",
   "opp": "NE",
   "game": "DEN@NE",
   "salary": 4100,
   "fppg": 7.1,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4877203",
   "name": "Gage Larvadain",
   "pos": "WR",
   "team": "BAL",
   "opp": "CIN",
   "game": "BAL@CIN",
   "salary": 4100,
   "fppg": 0.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-DEF-GB",
   "name": "Green Bay Packers",
   "pos": "D",
   "team": "GB",
   "opp": "HOU",
   "game": "HOU@GB",
   "salary": 4100,
   "fppg": 6.6,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4431196",
   "name": "Jake Briningstool",
   "pos": "TE",
   "team": "KC",
   "opp": "LAC",
   "game": "KC@LAC",
   "salary": 4100,
   "fppg": 0.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4685489",
   "name": "Jaydn Ott",
   "pos": "RB",
   "team": "KC",
   "opp": "LAC",
   "game": "KC@LAC",
   "salary": 4100,
   "fppg": 0.3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4048228",
   "name": "John Bates",
   "pos": "TE",
   "team": "WSH",
   "opp": "JAX",
   "game": "WSH@JAX",
   "salary": 4100,
   "fppg": 0.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4685246",
   "name": "Kaytron Allen",
   "pos": "RB",
   "team": "WSH",
   "opp": "JAX",
   "game": "WSH@JAX",
   "salary": 4100,
   "fppg": 0.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4690143",
   "name": "LaJohntay Wester",
   "pos": "WR",
   "team": "BAL",
   "opp": "CIN",
   "game": "BAL@CIN",
   "salary": 4100,
   "fppg": 0.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4911851",
   "name": "LeQuint Allen Jr.",
   "pos": "RB",
   "team": "JAX",
   "opp": "WSH",
   "game": "WSH@JAX",
   "salary": 4100,
   "fppg": 0.4,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4605841",
   "name": "Nate Carter",
   "pos": "RB",
   "team": "KC",
   "opp": "LAC",
   "game": "KC@LAC",
   "salary": 4100,
   "fppg": 0.3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4690013",
   "name": "Rasheen Ali",
   "pos": "RB",
   "team": "BAL",
   "opp": "CIN",
   "game": "BAL@CIN",
   "salary": 4100,
   "fppg": 0.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-5151317",
   "name": "Robert Henry Jr.",
   "pos": "RB",
   "team": "WSH",
   "opp": "JAX",
   "game": "WSH@JAX",
   "salary": 4100,
   "fppg": 0.4,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4429299",
   "name": "Tahj Brooks",
   "pos": "RB",
   "team": "CIN",
   "opp": "BAL",
   "game": "BAL@CIN",
   "salary": 4100,
   "fppg": 0.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4917427",
   "name": "Tanner Koziol",
   "pos": "TE",
   "team": "JAX",
   "opp": "WSH",
   "game": "WSH@JAX",
   "salary": 4100,
   "fppg": 0.6,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-DEF-WSH",
   "name": "Washington Commanders",
   "pos": "D",
   "team": "WSH",
   "opp": "JAX",
   "game": "WSH@JAX",
   "salary": 4100,
   "fppg": 6.7,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4047646",
   "name": "A.J. Brown",
   "pos": "WR",
   "team": "NE",
   "opp": "DEN",
   "game": "DEN@NE",
   "salary": 4000,
   "fppg": 4.6,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-3917668",
   "name": "Alec Ingold",
   "pos": "RB",
   "team": "LAC",
   "opp": "KC",
   "game": "KC@LAC",
   "salary": 4000,
   "fppg": 1,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4596602",
   "name": "Brashard Smith",
   "pos": "RB",
   "team": "KC",
   "opp": "LAC",
   "game": "KC@LAC",
   "salary": 4000,
   "fppg": 0.2,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4685553",
   "name": "Brenen Thompson",
   "pos": "WR",
   "team": "LAC",
   "opp": "KC",
   "game": "KC@LAC",
   "salary": 4000,
   "fppg": 0.9,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4362504",
   "name": "Brevin Jordan",
   "pos": "TE",
   "team": "HOU",
   "opp": "GB",
   "game": "HOU@GB",
   "salary": 4000,
   "fppg": 0.3,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-4700712",
   "name": "Cam Grandy",
   "pos": "TE",
   "team": "CIN",
   "opp": "BAL",
   "game": "BAL@CIN",
   "salary": 4000,
   "fppg": 0,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-4361088",
   "name": "Colson Yankoff",
   "pos": "TE",
   "team": "WSH",
   "opp": "JAX",
   "game": "WSH@JAX",
   "salary": 4000,
   "fppg": 0.3,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-4035538",
   "name": "David Montgomery",
   "pos": "RB",
   "team": "HOU",
   "opp": "GB",
   "game": "HOU@GB",
   "salary": 4000,
   "fppg": 8.8,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4696882",
   "name": "Devontez Walker",
   "pos": "WR",
   "team": "BAL",
   "opp": "CIN",
   "game": "BAL@CIN",
   "salary": 4000,
   "fppg": 2.3,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-3052897",
   "name": "Durham Smythe",
   "pos": "TE",
   "team": "BAL",
   "opp": "CIN",
   "game": "BAL@CIN",
   "salary": 4000,
   "fppg": 0.2,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4361577",
   "name": "Dyami Brown",
   "pos": "WR",
   "team": "WSH",
   "opp": "JAX",
   "game": "WSH@JAX",
   "salary": 4000,
   "fppg": 1.8,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4427834",
   "name": "Erick All Jr.",
   "pos": "TE",
   "team": "CIN",
   "opp": "BAL",
   "game": "BAL@CIN",
   "salary": 4000,
   "fppg": 1.6,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-DEF-HOU",
   "name": "Houston Texans",
   "pos": "D",
   "team": "HOU",
   "opp": "GB",
   "game": "HOU@GB",
   "salary": 4000,
   "fppg": 6.5,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-5082630",
   "name": "Jalen Royals",
   "pos": "WR",
   "team": "KC",
   "opp": "LAC",
   "game": "KC@LAC",
   "salary": 4000,
   "fppg": 1.6,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4362249",
   "name": "Jayden Reed",
   "pos": "WR",
   "team": "GB",
   "opp": "HOU",
   "game": "HOU@GB",
   "salary": 4000,
   "fppg": 2.2,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4602667",
   "name": "Jaylin Lane",
   "pos": "WR",
   "team": "WSH",
   "opp": "JAX",
   "game": "WSH@JAX",
   "salary": 4000,
   "fppg": 0.9,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4586312",
   "name": "Jaylin Noel",
   "pos": "WR",
   "team": "HOU",
   "opp": "GB",
   "game": "HOU@GB",
   "salary": 4000,
   "fppg": 8.6,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-3127586",
   "name": "Jeremy McNichols",
   "pos": "RB",
   "team": "WSH",
   "opp": "JAX",
   "game": "WSH@JAX",
   "salary": 4000,
   "fppg": 2.3,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4570738",
   "name": "Ke'Shawn Williams",
   "pos": "WR",
   "team": "CIN",
   "opp": "BAL",
   "game": "BAL@CIN",
   "salary": 4000,
   "fppg": -0.5,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-4683159",
   "name": "Lewis Bond",
   "pos": "WR",
   "team": "HOU",
   "opp": "GB",
   "game": "HOU@GB",
   "salary": 4000,
   "fppg": 0,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4426948",
   "name": "Luke McCaffrey",
   "pos": "WR",
   "team": "WSH",
   "opp": "JAX",
   "game": "WSH@JAX",
   "salary": 4000,
   "fppg": 0.1,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4431346",
   "name": "Mark Redman",
   "pos": "TE",
   "team": "GB",
   "opp": "HOU",
   "game": "HOU@GB",
   "salary": 4000,
   "fppg": 0.3,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-4372716",
   "name": "Nikko Remigio",
   "pos": "WR",
   "team": "HOU",
   "opp": "GB",
   "game": "HOU@GB",
   "salary": 4000,
   "fppg": -0.1,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-4244049",
   "name": "Quintin Morris",
   "pos": "TE",
   "team": "JAX",
   "opp": "WSH",
   "game": "WSH@JAX",
   "salary": 4000,
   "fppg": 0.1,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-4039505",
   "name": "Reggie Gilliam",
   "pos": "RB",
   "team": "NE",
   "opp": "DEN",
   "game": "DEN@NE",
   "salary": 4000,
   "fppg": 0.2,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4373684",
   "name": "Scott Matlock",
   "pos": "RB",
   "team": "LAC",
   "opp": "KC",
   "game": "KC@LAC",
   "salary": 4000,
   "fppg": 0.1,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-3050481",
   "name": "Tanner Hudson",
   "pos": "TE",
   "team": "CIN",
   "opp": "BAL",
   "game": "BAL@CIN",
   "salary": 4000,
   "fppg": 3.2,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-3121422",
   "name": "Terry McLaurin",
   "pos": "WR",
   "team": "WSH",
   "opp": "JAX",
   "game": "WSH@JAX",
   "salary": 4000,
   "fppg": 7.7,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4432710",
   "name": "TreVeyon Henderson",
   "pos": "RB",
   "team": "NE",
   "opp": "DEN",
   "game": "DEN@NE",
   "salary": 4000,
   "fppg": 5.2,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4572680",
   "name": "Tucker Kraft",
   "pos": "TE",
   "team": "GB",
   "opp": "HOU",
   "game": "HOU@GB",
   "salary": 4000,
   "fppg": 6.6,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4362921",
   "name": "Tyquan Thornton",
   "pos": "WR",
   "team": "KC",
   "opp": "LAC",
   "game": "KC@LAC",
   "salary": 4000,
   "fppg": 10.6,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-DEF-BAL",
   "name": "Baltimore Ravens",
   "pos": "D",
   "team": "BAL",
   "opp": "CIN",
   "game": "BAL@CIN",
   "salary": 3900,
   "fppg": 5.4,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-DEF-NE",
   "name": "New England Patriots",
   "pos": "D",
   "team": "NE",
   "opp": "DEN",
   "game": "DEN@NE",
   "salary": 3900,
   "fppg": 5.7,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-DEF-LAC",
   "name": "Los Angeles Chargers",
   "pos": "D",
   "team": "LAC",
   "opp": "KC",
   "game": "KC@LAC",
   "salary": 3800,
   "fppg": 4.9,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  }
 ]
};
window.MFFL_HISTORY_EXTENDED = {
 "EXT-4431452": [
  {
   "week": 1,
   "pts": 12.82,
   "opp": "SEA"
  },
  {
   "week": 2,
   "pts": 9.02,
   "opp": "PIT"
  },
  {
   "week": 3,
   "pts": 5.76,
   "opp": "JAX"
  },
  {
   "week": 4,
   "pts": 27.16,
   "opp": "BUF"
  },
  {
   "week": 5,
   "pts": 42.46,
   "opp": "LV"
  },
  {
   "week": 6,
   "pts": 23.8,
   "opp": "NYJ"
  },
  {
   "week": 7,
   "pts": 31.44,
   "opp": "CHI"
  },
  {
   "week": 8,
   "pts": 22.46,
   "opp": "MIA"
  },
  {
   "week": 9,
   "pts": 21.26,
   "opp": "GB"
  },
  {
   "week": 10,
   "pts": 3.02,
   "opp": "DET"
  }
 ],
 "EXT-4431431": [
  {
   "week": 1,
   "pts": 1.1,
   "opp": "SEA"
  },
  {
   "week": 2,
   "pts": 0,
   "opp": "PIT"
  },
  {
   "week": 3,
   "pts": 3.2,
   "opp": "JAX"
  },
  {
   "week": 5,
   "pts": 4.4,
   "opp": "LV"
  },
  {
   "week": 6,
   "pts": 5.7,
   "opp": "NYJ"
  },
  {
   "week": 7,
   "pts": 1.3,
   "opp": "CHI"
  },
  {
   "week": 8,
   "pts": 3.8,
   "opp": "MIA"
  },
  {
   "week": 9,
   "pts": 11.5,
   "opp": "GB"
  },
  {
   "week": 10,
   "pts": 2.5,
   "opp": "DET"
  },
  {
   "week": 12,
   "pts": 2.8,
   "opp": "LAC"
  },
  {
   "week": 13,
   "pts": 1.6,
   "opp": "BUF"
  },
  {
   "week": 14,
   "pts": 1.1,
   "opp": "MIN"
  },
  {
   "week": 15,
   "pts": 2.2,
   "opp": "KC"
  },
  {
   "week": 16,
   "pts": 2.4,
   "opp": "NYJ"
  }
 ],
 "EXT-2991662": [
  {
   "week": 1,
   "pts": 7.1,
   "opp": "SEA"
  },
  {
   "week": 2,
   "pts": 2.8,
   "opp": "PIT"
  },
  {
   "week": 3,
   "pts": 11.7,
   "opp": "JAX"
  },
  {
   "week": 4,
   "pts": 6.8,
   "opp": "BUF"
  },
  {
   "week": 9,
   "pts": 11.1,
   "opp": "GB"
  },
  {
   "week": 10,
   "pts": 7.3,
   "opp": "DET"
  },
  {
   "week": 12,
   "pts": 10.7,
   "opp": "LAC"
  },
  {
   "week": 13,
   "pts": 6.7,
   "opp": "BUF"
  },
  {
   "week": 14,
   "pts": 2.4,
   "opp": "MIN"
  },
  {
   "week": 15,
   "pts": 5.7,
   "opp": "KC"
  }
 ],
 "EXT-4569173": [
  {
   "week": 1,
   "pts": 12,
   "opp": "SEA"
  },
  {
   "week": 2,
   "pts": 3.1,
   "opp": "PIT"
  },
  {
   "week": 3,
   "pts": 5.3,
   "opp": "JAX"
  },
  {
   "week": 4,
   "pts": 16.9,
   "opp": "BUF"
  },
  {
   "week": 5,
   "pts": 16,
   "opp": "LV"
  },
  {
   "week": 6,
   "pts": 3.6,
   "opp": "NYJ"
  },
  {
   "week": 7,
   "pts": 20,
   "opp": "CHI"
  },
  {
   "week": 8,
   "pts": 10.5,
   "opp": "MIA"
  },
  {
   "week": 9,
   "pts": 13.3,
   "opp": "GB"
  },
  {
   "week": 10,
   "pts": 1,
   "opp": "DET"
  },
  {
   "week": 12,
   "pts": 43,
   "opp": "LAC"
  },
  {
   "week": 13,
   "pts": 13.6,
   "opp": "BUF"
  },
  {
   "week": 14,
   "pts": 5.5,
   "opp": "MIN"
  },
  {
   "week": 15,
   "pts": 14.4,
   "opp": "KC"
  },
  {
   "week": 16,
   "pts": 6.4,
   "opp": "NYJ"
  }
 ],
 "EXT-4427095": [
  {
   "week": 1,
   "pts": 4.5,
   "opp": "SEA"
  },
  {
   "week": 2,
   "pts": 1.4,
   "opp": "PIT"
  },
  {
   "week": 3,
   "pts": 4.3,
   "opp": "JAX"
  },
  {
   "week": 4,
   "pts": 2.5,
   "opp": "BUF"
  },
  {
   "week": 5,
   "pts": 20.5,
   "opp": "LV"
  },
  {
   "week": 6,
   "pts": 16.1,
   "opp": "NYJ"
  },
  {
   "week": 7,
   "pts": 3.8,
   "opp": "CHI"
  },
  {
   "week": 8,
   "pts": 15.1,
   "opp": "MIA"
  },
  {
   "week": 9,
   "pts": 15.7,
   "opp": "GB"
  },
  {
   "week": 10,
   "pts": 0.9,
   "opp": "DET"
  },
  {
   "week": 12,
   "pts": 3,
   "opp": "LAC"
  },
  {
   "week": 13,
   "pts": 10.1,
   "opp": "BUF"
  },
  {
   "week": 14,
   "pts": 6.6,
   "opp": "MIN"
  },
  {
   "week": 15,
   "pts": 3.5,
   "opp": "KC"
  },
  {
   "week": 16,
   "pts": 0.8,
   "opp": "NYJ"
  }
 ],
 "EXT-4698253": [
  {
   "week": 1,
   "pts": 1.9,
   "opp": "SEA"
  },
  {
   "week": 8,
   "pts": 0.6,
   "opp": "MIA"
  },
  {
   "week": 9,
   "pts": 0.4,
   "opp": "GB"
  },
  {
   "week": 10,
   "pts": 8.7,
   "opp": "DET"
  },
  {
   "week": 12,
   "pts": 0.4,
   "opp": "LAC"
  },
  {
   "week": 14,
   "pts": 0.6,
   "opp": "MIN"
  },
  {
   "week": 15,
   "pts": 0.2,
   "opp": "KC"
  },
  {
   "week": 16,
   "pts": 2.2,
   "opp": "NYJ"
  }
 ],
 "EXT-4361432": [
  {
   "week": 1,
   "pts": 0,
   "opp": "SEA"
  },
  {
   "week": 2,
   "pts": 11.1,
   "opp": "PIT"
  },
  {
   "week": 3,
   "pts": 6.4,
   "opp": "JAX"
  },
  {
   "week": 4,
   "pts": 20.8,
   "opp": "BUF"
  },
  {
   "week": 5,
   "pts": 2.1,
   "opp": "LV"
  },
  {
   "week": 6,
   "pts": 10.7,
   "opp": "NYJ"
  },
  {
   "week": 13,
   "pts": 3.4,
   "opp": "BUF"
  },
  {
   "week": 14,
   "pts": 7.4,
   "opp": "MIN"
  },
  {
   "week": 15,
   "pts": 4.2,
   "opp": "KC"
  },
  {
   "week": 16,
   "pts": 1.2,
   "opp": "NYJ"
  }
 ],
 "EXT-4831959": [
  {
   "week": 1,
   "pts": 6.7,
   "opp": "SEA"
  },
  {
   "week": 2,
   "pts": 3.5,
   "opp": "PIT"
  },
  {
   "week": 4,
   "pts": 1.7,
   "opp": "BUF"
  },
  {
   "week": 5,
   "pts": 8.2,
   "opp": "LV"
  },
  {
   "week": 6,
   "pts": 1.6,
   "opp": "NYJ"
  },
  {
   "week": 7,
   "pts": 13.1,
   "opp": "CHI"
  },
  {
   "week": 8,
   "pts": 1,
   "opp": "MIA"
  },
  {
   "week": 9,
   "pts": 6.7,
   "opp": "GB"
  },
  {
   "week": 10,
   "pts": 1.1,
   "opp": "DET"
  },
  {
   "week": 12,
   "pts": 8.4,
   "opp": "LAC"
  },
  {
   "week": 13,
   "pts": 13.1,
   "opp": "BUF"
  },
  {
   "week": 15,
   "pts": 15,
   "opp": "KC"
  }
 ],
 "EXT-3915511": [
  {
   "week": 1,
   "pts": 15.16,
   "opp": "TB"
  },
  {
   "week": 2,
   "pts": 16.18,
   "opp": "HOU"
  },
  {
   "week": 3,
   "pts": 22.58,
   "opp": "PIT"
  },
  {
   "week": 4,
   "pts": 28.72,
   "opp": "JAX"
  },
  {
   "week": 5,
   "pts": 24.6,
   "opp": "MIA"
  },
  {
   "week": 7,
   "pts": 28.88,
   "opp": "BAL"
  },
  {
   "week": 8,
   "pts": 45.48,
   "opp": "TEN"
  },
  {
   "week": 9,
   "pts": 29.54,
   "opp": "ATL"
  },
  {
   "week": 10,
   "pts": 36.16,
   "opp": "PIT"
  },
  {
   "week": 11,
   "pts": 22.9,
   "opp": "WSH"
  },
  {
   "week": 12,
   "pts": 19.14,
   "opp": "NO"
  },
  {
   "week": 13,
   "pts": 14.24,
   "opp": "CLE"
  },
  {
   "week": 14,
   "pts": 14.68,
   "opp": "KC"
  },
  {
   "week": 15,
   "pts": 17.18,
   "opp": "CAR"
  },
  {
   "week": 16,
   "pts": 21.48,
   "opp": "IND"
  }
 ],
 "EXT-4362238": [
  {
   "week": 1,
   "pts": 16.3,
   "opp": "TB"
  },
  {
   "week": 2,
   "pts": 9.7,
   "opp": "HOU"
  },
  {
   "week": 3,
   "pts": 7.9,
   "opp": "PIT"
  },
  {
   "week": 4,
   "pts": 13.6,
   "opp": "JAX"
  },
  {
   "week": 5,
   "pts": 5.5,
   "opp": "MIA"
  },
  {
   "week": 7,
   "pts": 7.8,
   "opp": "BAL"
  },
  {
   "week": 8,
   "pts": 12.1,
   "opp": "TEN"
  },
  {
   "week": 9,
   "pts": 9,
   "opp": "ATL"
  },
  {
   "week": 10,
   "pts": 24.3,
   "opp": "PIT"
  },
  {
   "week": 11,
   "pts": 6.1,
   "opp": "WSH"
  },
  {
   "week": 12,
   "pts": 3.5,
   "opp": "NO"
  },
  {
   "week": 13,
   "pts": 8.3,
   "opp": "CLE"
  },
  {
   "week": 14,
   "pts": 19,
   "opp": "KC"
  },
  {
   "week": 15,
   "pts": 10.1,
   "opp": "CAR"
  }
 ],
 "EXT-4047646": [
  {
   "week": 1,
   "pts": 4.1,
   "opp": "SEA"
  },
  {
   "week": 6,
   "pts": 4.2,
   "opp": "NYJ"
  },
  {
   "week": 7,
   "pts": 6.3,
   "opp": "CHI"
  },
  {
   "week": 10,
   "pts": 3.7,
   "opp": "DET"
  }
 ],
 "EXT-3046439": [
  {
   "week": 1,
   "pts": 4.1,
   "opp": "SEA"
  },
  {
   "week": 2,
   "pts": 5.5,
   "opp": "PIT"
  },
  {
   "week": 3,
   "pts": 1,
   "opp": "JAX"
  },
  {
   "week": 4,
   "pts": 8.7,
   "opp": "BUF"
  },
  {
   "week": 5,
   "pts": 11.9,
   "opp": "LV"
  },
  {
   "week": 6,
   "pts": 12.8,
   "opp": "NYJ"
  },
  {
   "week": 7,
   "pts": 10.6,
   "opp": "CHI"
  },
  {
   "week": 8,
   "pts": 4.5,
   "opp": "MIA"
  },
  {
   "week": 9,
   "pts": 5,
   "opp": "GB"
  },
  {
   "week": 10,
   "pts": 3.2,
   "opp": "DET"
  },
  {
   "week": 12,
   "pts": 6.3,
   "opp": "LAC"
  },
  {
   "week": 13,
   "pts": 10.3,
   "opp": "BUF"
  },
  {
   "week": 14,
   "pts": 5.8,
   "opp": "MIN"
  },
  {
   "week": 15,
   "pts": 12.5,
   "opp": "KC"
  },
  {
   "week": 16,
   "pts": 2.7,
   "opp": "NYJ"
  }
 ],
 "EXT-4384852": [
  {
   "week": 1,
   "pts": 3.3,
   "opp": "TB"
  },
  {
   "week": 2,
   "pts": 0,
   "opp": "HOU"
  },
  {
   "week": 3,
   "pts": 4.4,
   "opp": "PIT"
  },
  {
   "week": 4,
   "pts": 11.7,
   "opp": "JAX"
  },
  {
   "week": 5,
   "pts": 2.2,
   "opp": "MIA"
  },
  {
   "week": 7,
   "pts": 0,
   "opp": "BAL"
  },
  {
   "week": 8,
   "pts": 4.9,
   "opp": "TEN"
  },
  {
   "week": 9,
   "pts": 7.3,
   "opp": "ATL"
  },
  {
   "week": 10,
   "pts": 9,
   "opp": "PIT"
  },
  {
   "week": 11,
   "pts": 0.7,
   "opp": "WSH"
  },
  {
   "week": 12,
   "pts": 1.8,
   "opp": "NO"
  },
  {
   "week": 13,
   "pts": 1.9,
   "opp": "CLE"
  },
  {
   "week": 14,
   "pts": 1.6,
   "opp": "KC"
  },
  {
   "week": 15,
   "pts": 1.6,
   "opp": "CAR"
  },
  {
   "week": 16,
   "pts": 1,
   "opp": "IND"
  }
 ],
 "EXT-3116389": [
  {
   "week": 1,
   "pts": 6.5,
   "opp": "TB"
  },
  {
   "week": 2,
   "pts": 2.7,
   "opp": "HOU"
  },
  {
   "week": 3,
   "pts": 1.9,
   "opp": "PIT"
  },
  {
   "week": 4,
   "pts": 0.7,
   "opp": "JAX"
  },
  {
   "week": 5,
   "pts": 14.8,
   "opp": "MIA"
  },
  {
   "week": 7,
   "pts": 7.6,
   "opp": "BAL"
  },
  {
   "week": 8,
   "pts": 2.4,
   "opp": "TEN"
  },
  {
   "week": 9,
   "pts": 4.3,
   "opp": "ATL"
  },
  {
   "week": 10,
   "pts": 11.9,
   "opp": "PIT"
  },
  {
   "week": 11,
   "pts": 11.7,
   "opp": "WSH"
  },
  {
   "week": 12,
   "pts": 6.4,
   "opp": "NO"
  },
  {
   "week": 13,
   "pts": 5.7,
   "opp": "CLE"
  },
  {
   "week": 14,
   "pts": 2.6,
   "opp": "KC"
  },
  {
   "week": 15,
   "pts": 2.6,
   "opp": "CAR"
  },
  {
   "week": 16,
   "pts": 33.1,
   "opp": "IND"
  }
 ],
 "EXT-3127310": [
  {
   "week": 1,
   "pts": 3.4,
   "opp": "TB"
  },
  {
   "week": 3,
   "pts": 0.5,
   "opp": "PIT"
  },
  {
   "week": 5,
   "pts": 1,
   "opp": "MIA"
  },
  {
   "week": 7,
   "pts": 9.4,
   "opp": "BAL"
  },
  {
   "week": 10,
   "pts": 9,
   "opp": "PIT"
  },
  {
   "week": 11,
   "pts": 1.4,
   "opp": "WSH"
  },
  {
   "week": 12,
   "pts": 0.7,
   "opp": "NO"
  },
  {
   "week": 13,
   "pts": 3.2,
   "opp": "CLE"
  },
  {
   "week": 15,
   "pts": 0.9,
   "opp": "CAR"
  },
  {
   "week": 16,
   "pts": 3,
   "opp": "IND"
  }
 ],
 "EXT-3116164": [
  {
   "week": 1,
   "pts": 16.3,
   "opp": "TB"
  },
  {
   "week": 3,
   "pts": 11.2,
   "opp": "PIT"
  },
  {
   "week": 4,
   "pts": 11.5,
   "opp": "JAX"
  },
  {
   "week": 5,
   "pts": 6.9,
   "opp": "MIA"
  },
  {
   "week": 7,
   "pts": 7.1,
   "opp": "BAL"
  },
  {
   "week": 8,
   "pts": 15.6,
   "opp": "TEN"
  },
  {
   "week": 9,
   "pts": 2.1,
   "opp": "ATL"
  },
  {
   "week": 10,
   "pts": 1.4,
   "opp": "PIT"
  },
  {
   "week": 11,
   "pts": 10.2,
   "opp": "WSH"
  },
  {
   "week": 12,
   "pts": 1.6,
   "opp": "NO"
  },
  {
   "week": 13,
   "pts": 1.7,
   "opp": "CLE"
  },
  {
   "week": 14,
   "pts": 4.9,
   "opp": "KC"
  },
  {
   "week": 15,
   "pts": 0,
   "opp": "CAR"
  },
  {
   "week": 16,
   "pts": 7.6,
   "opp": "IND"
  }
 ],
 "EXT-4239993": [
  {
   "week": 1,
   "pts": 7.4,
   "opp": "TB"
  },
  {
   "week": 2,
   "pts": 12,
   "opp": "HOU"
  },
  {
   "week": 3,
   "pts": 18,
   "opp": "PIT"
  },
  {
   "week": 4,
   "pts": 24.2,
   "opp": "JAX"
  },
  {
   "week": 5,
   "pts": 3.2,
   "opp": "MIA"
  },
  {
   "week": 7,
   "pts": 26.8,
   "opp": "BAL"
  },
  {
   "week": 8,
   "pts": 35.5,
   "opp": "TEN"
  },
  {
   "week": 9,
   "pts": 17.7,
   "opp": "ATL"
  },
  {
   "week": 10,
   "pts": 9.1,
   "opp": "PIT"
  },
  {
   "week": 11,
   "pts": 11.3,
   "opp": "WSH"
  },
  {
   "week": 14,
   "pts": 6.1,
   "opp": "KC"
  },
  {
   "week": 15,
   "pts": 18.6,
   "opp": "CAR"
  },
  {
   "week": 16,
   "pts": 6.8,
   "opp": "IND"
  }
 ],
 "EXT-4362628": [
  {
   "week": 1,
   "pts": 2.2,
   "opp": "TB"
  },
  {
   "week": 2,
   "pts": 23,
   "opp": "HOU"
  },
  {
   "week": 3,
   "pts": 20.3,
   "opp": "PIT"
  },
  {
   "week": 4,
   "pts": 4.2,
   "opp": "JAX"
  },
  {
   "week": 5,
   "pts": 16.7,
   "opp": "MIA"
  },
  {
   "week": 7,
   "pts": 14.7,
   "opp": "BAL"
  },
  {
   "week": 8,
   "pts": 28.6,
   "opp": "TEN"
  },
  {
   "week": 9,
   "pts": 29.5,
   "opp": "ATL"
  },
  {
   "week": 10,
   "pts": 31.6,
   "opp": "PIT"
  },
  {
   "week": 11,
   "pts": 5.6,
   "opp": "WSH"
  },
  {
   "week": 12,
   "pts": 2,
   "opp": "NO"
  },
  {
   "week": 13,
   "pts": 26.2,
   "opp": "CLE"
  },
  {
   "week": 14,
   "pts": 11.5,
   "opp": "KC"
  },
  {
   "week": 15,
   "pts": 25.6,
   "opp": "CAR"
  },
  {
   "week": 16,
   "pts": 11.5,
   "opp": "IND"
  }
 ],
 "EXT-4368003": [
  {
   "week": 1,
   "pts": 2.2,
   "opp": "TB"
  },
  {
   "week": 2,
   "pts": 1.2,
   "opp": "HOU"
  },
  {
   "week": 12,
   "pts": 6.1,
   "opp": "NO"
  },
  {
   "week": 13,
   "pts": 6,
   "opp": "CLE"
  },
  {
   "week": 15,
   "pts": 1.7,
   "opp": "CAR"
  }
 ],
 "EXT-3043078": [
  {
   "week": 1,
   "pts": 37.8,
   "opp": "IND"
  },
  {
   "week": 2,
   "pts": 16.2,
   "opp": "NO"
  },
  {
   "week": 3,
   "pts": 21.4,
   "opp": "DAL"
  },
  {
   "week": 4,
   "pts": 14.9,
   "opp": "TEN"
  },
  {
   "week": 5,
   "pts": 23.5,
   "opp": "ATL"
  },
  {
   "week": 6,
   "pts": 4.5,
   "opp": "CLE"
  },
  {
   "week": 7,
   "pts": 5.4,
   "opp": "CIN"
  },
  {
   "week": 8,
   "pts": 13,
   "opp": "BUF"
  },
  {
   "week": 9,
   "pts": 5.58,
   "opp": "JAX"
  },
  {
   "week": 10,
   "pts": 16.5,
   "opp": "LAC"
  },
  {
   "week": 11,
   "pts": 17.1,
   "opp": "CAR"
  },
  {
   "week": 12,
   "pts": 9.1,
   "opp": "HOU"
  },
  {
   "week": 14,
   "pts": 8.6,
   "opp": "TB"
  },
  {
   "week": 15,
   "pts": 11.9,
   "opp": "PIT"
  },
  {
   "week": 16,
   "pts": 0.4,
   "opp": "CLE"
  }
 ],
 "EXT-3916387": [
  {
   "week": 1,
   "pts": 27.96,
   "opp": "IND"
  },
  {
   "week": 2,
   "pts": 15.8,
   "opp": "NO"
  },
  {
   "week": 3,
   "pts": 20.44,
   "opp": "DAL"
  },
  {
   "week": 4,
   "pts": 18.88,
   "opp": "TEN"
  },
  {
   "week": 8,
   "pts": 0,
   "opp": "BUF"
  }
 ],
 "EXT-3050481": [
  {
   "week": 1,
   "pts": 0.9,
   "opp": "TB"
  },
  {
   "week": 3,
   "pts": 2.3,
   "opp": "PIT"
  },
  {
   "week": 4,
   "pts": 0.7,
   "opp": "JAX"
  },
  {
   "week": 5,
   "pts": 8.9,
   "opp": "MIA"
  }
 ],
 "EXT-4038441": [
  {
   "week": 1,
   "pts": 3.3,
   "opp": "IND"
  },
  {
   "week": 2,
   "pts": 2.8,
   "opp": "NO"
  },
  {
   "week": 3,
   "pts": 3.3,
   "opp": "DAL"
  },
  {
   "week": 4,
   "pts": 3.5,
   "opp": "TEN"
  },
  {
   "week": 5,
   "pts": 8.8,
   "opp": "ATL"
  },
  {
   "week": 6,
   "pts": 2.4,
   "opp": "CLE"
  },
  {
   "week": 7,
   "pts": 4.8,
   "opp": "CIN"
  },
  {
   "week": 8,
   "pts": 5.5,
   "opp": "BUF"
  },
  {
   "week": 9,
   "pts": 16.7,
   "opp": "JAX"
  },
  {
   "week": 10,
   "pts": 6.3,
   "opp": "LAC"
  },
  {
   "week": 11,
   "pts": 15.6,
   "opp": "CAR"
  },
  {
   "week": 12,
   "pts": 13.5,
   "opp": "HOU"
  },
  {
   "week": 14,
   "pts": 11.4,
   "opp": "TB"
  },
  {
   "week": 15,
   "pts": 10,
   "opp": "PIT"
  },
  {
   "week": 16,
   "pts": 19.8,
   "opp": "CLE"
  }
 ],
 "EXT-4429615": [
  {
   "week": 1,
   "pts": 26.5,
   "opp": "IND"
  },
  {
   "week": 3,
   "pts": 12.9,
   "opp": "DAL"
  },
  {
   "week": 4,
   "pts": 24.8,
   "opp": "TEN"
  },
  {
   "week": 5,
   "pts": 10.6,
   "opp": "ATL"
  },
  {
   "week": 6,
   "pts": 9.7,
   "opp": "CLE"
  },
  {
   "week": 7,
   "pts": 26.7,
   "opp": "CIN"
  },
  {
   "week": 8,
   "pts": 0,
   "opp": "BUF"
  },
  {
   "week": 9,
   "pts": 3.8,
   "opp": "JAX"
  },
  {
   "week": 10,
   "pts": 8.4,
   "opp": "LAC"
  },
  {
   "week": 11,
   "pts": 12.4,
   "opp": "CAR"
  },
  {
   "week": 12,
   "pts": 22.5,
   "opp": "HOU"
  },
  {
   "week": 14,
   "pts": 19.8,
   "opp": "TB"
  },
  {
   "week": 15,
   "pts": 7.4,
   "opp": "PIT"
  },
  {
   "week": 16,
   "pts": 8.4,
   "opp": "CLE"
  }
 ],
 "EXT-2576581": [
  {
   "week": 1,
   "pts": 5.8,
   "opp": "IND"
  },
  {
   "week": 2,
   "pts": 1.1,
   "opp": "NO"
  },
  {
   "week": 3,
   "pts": 6.9,
   "opp": "DAL"
  },
  {
   "week": 10,
   "pts": 0,
   "opp": "LAC"
  }
 ],
 "EXT-4690143": [
  {
   "week": 1,
   "pts": 2.5,
   "opp": "IND"
  },
  {
   "week": 2,
   "pts": 1.9,
   "opp": "NO"
  },
  {
   "week": 4,
   "pts": 0,
   "opp": "TEN"
  },
  {
   "week": 7,
   "pts": 2,
   "opp": "CIN"
  },
  {
   "week": 9,
   "pts": -0.1,
   "opp": "JAX"
  },
  {
   "week": 11,
   "pts": -2,
   "opp": "CAR"
  }
 ],
 "EXT-3116365": [
  {
   "week": 1,
   "pts": 6.9,
   "opp": "IND"
  },
  {
   "week": 2,
   "pts": 7.9,
   "opp": "NO"
  },
  {
   "week": 3,
   "pts": 3.9,
   "opp": "DAL"
  },
  {
   "week": 4,
   "pts": 11.2,
   "opp": "TEN"
  },
  {
   "week": 5,
   "pts": 2.8,
   "opp": "ATL"
  },
  {
   "week": 6,
   "pts": 0.9,
   "opp": "CLE"
  },
  {
   "week": 7,
   "pts": 3.8,
   "opp": "CIN"
  },
  {
   "week": 8,
   "pts": 2.9,
   "opp": "BUF"
  },
  {
   "week": 9,
   "pts": 2.9,
   "opp": "JAX"
  },
  {
   "week": 10,
   "pts": 12.2,
   "opp": "LAC"
  },
  {
   "week": 11,
   "pts": 2.4,
   "opp": "CAR"
  },
  {
   "week": 12,
   "pts": 3,
   "opp": "HOU"
  },
  {
   "week": 14,
   "pts": 0.9,
   "opp": "TB"
  },
  {
   "week": 15,
   "pts": 3.8,
   "opp": "PIT"
  },
  {
   "week": 16,
   "pts": 6.4,
   "opp": "CLE"
  }
 ],
 "EXT-4432260": [
  {
   "week": 1,
   "pts": 1.8,
   "opp": "IND"
  },
  {
   "week": 3,
   "pts": 9.3,
   "opp": "DAL"
  },
  {
   "week": 4,
   "pts": 4.4,
   "opp": "TEN"
  },
  {
   "week": 8,
   "pts": 0,
   "opp": "BUF"
  },
  {
   "week": 9,
   "pts": 1,
   "opp": "JAX"
  },
  {
   "week": 11,
   "pts": 2.2,
   "opp": "CAR"
  },
  {
   "week": 12,
   "pts": 4.7,
   "opp": "HOU"
  },
  {
   "week": 14,
   "pts": 5.7,
   "opp": "TB"
  },
  {
   "week": 15,
   "pts": 1.3,
   "opp": "PIT"
  },
  {
   "week": 16,
   "pts": 3.8,
   "opp": "CLE"
  }
 ],
 "EXT-4870847": [
  {
   "week": 1,
   "pts": 1.6,
   "opp": "IND"
  },
  {
   "week": 6,
   "pts": 6,
   "opp": "CLE"
  },
  {
   "week": 7,
   "pts": 4,
   "opp": "CIN"
  },
  {
   "week": 8,
   "pts": 1.8,
   "opp": "BUF"
  },
  {
   "week": 10,
   "pts": 7.6,
   "opp": "LAC"
  },
  {
   "week": 14,
   "pts": 9.5,
   "opp": "TB"
  },
  {
   "week": 15,
   "pts": 8.3,
   "opp": "PIT"
  },
  {
   "week": 16,
   "pts": 10.3,
   "opp": "CLE"
  }
 ],
 "EXT-3052897": [
  {
   "week": 1,
   "pts": 0.9,
   "opp": "IND"
  },
  {
   "week": 2,
   "pts": 0,
   "opp": "NO"
  }
 ],
 "EXT-4360310": [
  {
   "week": 1,
   "pts": 26.1,
   "opp": "CLE"
  },
  {
   "week": 2,
   "pts": 7.16,
   "opp": "DEN"
  },
  {
   "week": 3,
   "pts": 20.78,
   "opp": "NE"
  },
  {
   "week": 4,
   "pts": 13.08,
   "opp": "CIN"
  },
  {
   "week": 5,
   "pts": 25.74,
   "opp": "PHI"
  },
  {
   "week": 6,
   "pts": 31.34,
   "opp": "HOU"
  },
  {
   "week": 8,
   "pts": 19.4,
   "opp": "IND"
  },
  {
   "week": 9,
   "pts": 13.58,
   "opp": "BAL"
  },
  {
   "week": 10,
   "pts": 30.78,
   "opp": "TEN"
  },
  {
   "week": 11,
   "pts": 17.74,
   "opp": "NYG"
  },
  {
   "week": 12,
   "pts": 16.42,
   "opp": "TEN"
  },
  {
   "week": 13,
   "pts": 13.56,
   "opp": "CHI"
  },
  {
   "week": 14,
   "pts": 8.2,
   "opp": "PIT"
  },
  {
   "week": 16,
   "pts": 14.64,
   "opp": "DAL"
  }
 ],
 "EXT-4360939": [
  {
   "week": 1,
   "pts": 0,
   "opp": "IND"
  },
  {
   "week": 2,
   "pts": 18.3,
   "opp": "NO"
  },
  {
   "week": 3,
   "pts": 4.7,
   "opp": "DAL"
  },
  {
   "week": 4,
   "pts": 5.6,
   "opp": "TEN"
  },
  {
   "week": 5,
   "pts": 8.7,
   "opp": "ATL"
  },
  {
   "week": 6,
   "pts": 0,
   "opp": "CLE"
  },
  {
   "week": 7,
   "pts": 4.3,
   "opp": "CIN"
  },
  {
   "week": 8,
   "pts": 2.7,
   "opp": "BUF"
  },
  {
   "week": 9,
   "pts": 1.1,
   "opp": "JAX"
  },
  {
   "week": 10,
   "pts": 5.7,
   "opp": "LAC"
  },
  {
   "week": 11,
   "pts": 13.7,
   "opp": "CAR"
  },
  {
   "week": 12,
   "pts": 0,
   "opp": "HOU"
  },
  {
   "week": 15,
   "pts": 0,
   "opp": "PIT"
  }
 ],
 "EXT-4882093": [
  {
   "week": 1,
   "pts": 9.3,
   "opp": "CLE"
  },
  {
   "week": 2,
   "pts": 13.2,
   "opp": "DEN"
  },
  {
   "week": 3,
   "pts": 16,
   "opp": "NE"
  },
  {
   "week": 4,
   "pts": 10.1,
   "opp": "CIN"
  },
  {
   "week": 5,
   "pts": 10.6,
   "opp": "PHI"
  },
  {
   "week": 6,
   "pts": 22.7,
   "opp": "HOU"
  },
  {
   "week": 8,
   "pts": 31.9,
   "opp": "IND"
  },
  {
   "week": 9,
   "pts": 8.9,
   "opp": "BAL"
  },
  {
   "week": 10,
   "pts": 18.8,
   "opp": "TEN"
  },
  {
   "week": 11,
   "pts": 6.8,
   "opp": "NYG"
  },
  {
   "week": 14,
   "pts": 13.9,
   "opp": "PIT"
  },
  {
   "week": 15,
   "pts": 13.4,
   "opp": "HOU"
  },
  {
   "week": 16,
   "pts": 11.5,
   "opp": "DAL"
  }
 ],
 "EXT-4362619": [
  {
   "week": 1,
   "pts": 2.3,
   "opp": "CLE"
  },
  {
   "week": 2,
   "pts": 1.3,
   "opp": "DEN"
  },
  {
   "week": 3,
   "pts": 9.7,
   "opp": "NE"
  },
  {
   "week": 4,
   "pts": 9.5,
   "opp": "CIN"
  },
  {
   "week": 5,
   "pts": 1.6,
   "opp": "PHI"
  },
  {
   "week": 6,
   "pts": 5.5,
   "opp": "HOU"
  },
  {
   "week": 8,
   "pts": 12.3,
   "opp": "IND"
  },
  {
   "week": 9,
   "pts": 10.2,
   "opp": "BAL"
  },
  {
   "week": 10,
   "pts": 0.5,
   "opp": "TEN"
  },
  {
   "week": 11,
   "pts": 4.6,
   "opp": "NYG"
  },
  {
   "week": 12,
   "pts": 21.8,
   "opp": "TEN"
  },
  {
   "week": 13,
   "pts": 2.7,
   "opp": "CHI"
  },
  {
   "week": 15,
   "pts": 1.5,
   "opp": "HOU"
  },
  {
   "week": 16,
   "pts": 0.3,
   "opp": "DAL"
  }
 ],
 "EXT-3916433": [
  {
   "week": 1,
   "pts": 11.2,
   "opp": "CLE"
  },
  {
   "week": 2,
   "pts": 3.3,
   "opp": "DEN"
  },
  {
   "week": 3,
   "pts": 15.9,
   "opp": "NE"
  },
  {
   "week": 4,
   "pts": 4.8,
   "opp": "CIN"
  },
  {
   "week": 5,
   "pts": 4.7,
   "opp": "PHI"
  },
  {
   "week": 6,
   "pts": 10.8,
   "opp": "HOU"
  },
  {
   "week": 8,
   "pts": 3.4,
   "opp": "IND"
  },
  {
   "week": 9,
   "pts": 8.5,
   "opp": "BAL"
  },
  {
   "week": 10,
   "pts": 4.9,
   "opp": "TEN"
  },
  {
   "week": 11,
   "pts": 10.5,
   "opp": "NYG"
  },
  {
   "week": 12,
   "pts": 9,
   "opp": "TEN"
  },
  {
   "week": 13,
   "pts": 12.8,
   "opp": "CHI"
  },
  {
   "week": 14,
   "pts": 19.3,
   "opp": "PIT"
  },
  {
   "week": 15,
   "pts": 0,
   "opp": "HOU"
  },
  {
   "week": 16,
   "pts": 13.6,
   "opp": "DAL"
  }
 ],
 "EXT-2576336": [
  {
   "week": 1,
   "pts": 3.7,
   "opp": "CLE"
  },
  {
   "week": 2,
   "pts": 1.8,
   "opp": "DEN"
  },
  {
   "week": 3,
   "pts": 0.2,
   "opp": "NE"
  },
  {
   "week": 8,
   "pts": 1.3,
   "opp": "IND"
  },
  {
   "week": 9,
   "pts": 3,
   "opp": "BAL"
  },
  {
   "week": 12,
   "pts": 7.5,
   "opp": "TEN"
  },
  {
   "week": 13,
   "pts": 7.9,
   "opp": "CHI"
  },
  {
   "week": 16,
   "pts": 7.2,
   "opp": "DAL"
  }
 ],
 "EXT-4685415": [
  {
   "week": 1,
   "pts": 1.6,
   "opp": "CLE"
  },
  {
   "week": 5,
   "pts": 1.4,
   "opp": "PHI"
  },
  {
   "week": 6,
   "pts": 13.9,
   "opp": "HOU"
  },
  {
   "week": 8,
   "pts": 0.5,
   "opp": "IND"
  },
  {
   "week": 9,
   "pts": -1.6,
   "opp": "BAL"
  },
  {
   "week": 10,
   "pts": 2.9,
   "opp": "TEN"
  },
  {
   "week": 11,
   "pts": 1.7,
   "opp": "NYG"
  },
  {
   "week": 12,
   "pts": 4.8,
   "opp": "TEN"
  },
  {
   "week": 13,
   "pts": 0,
   "opp": "CHI"
  },
  {
   "week": 15,
   "pts": 1.6,
   "opp": "HOU"
  }
 ],
 "EXT-3059989": [
  {
   "week": 1,
   "pts": -0.3,
   "opp": "CLE"
  }
 ],
 "EXT-4432620": [
  {
   "week": 1,
   "pts": 16.8,
   "opp": "CLE"
  },
  {
   "week": 2,
   "pts": 13.3,
   "opp": "DEN"
  },
  {
   "week": 3,
   "pts": 11.5,
   "opp": "NE"
  },
  {
   "week": 4,
   "pts": 1.5,
   "opp": "CIN"
  },
  {
   "week": 5,
   "pts": 30.4,
   "opp": "PHI"
  },
  {
   "week": 6,
   "pts": 8.4,
   "opp": "HOU"
  },
  {
   "week": 8,
   "pts": 3.1,
   "opp": "IND"
  },
  {
   "week": 9,
   "pts": 13.1,
   "opp": "BAL"
  },
  {
   "week": 10,
   "pts": 27.7,
   "opp": "TEN"
  },
  {
   "week": 11,
   "pts": 17.3,
   "opp": "NYG"
  },
  {
   "week": 15,
   "pts": 5.8,
   "opp": "HOU"
  },
  {
   "week": 16,
   "pts": 0.9,
   "opp": "DAL"
  }
 ],
 "EXT-4432773": [
  {
   "week": 1,
   "pts": 5.5,
   "opp": "CLE"
  },
  {
   "week": 2,
   "pts": 5.5,
   "opp": "DEN"
  },
  {
   "week": 3,
   "pts": 1.3,
   "opp": "NE"
  },
  {
   "week": 4,
   "pts": 8.7,
   "opp": "CIN"
  },
  {
   "week": 5,
   "pts": 0,
   "opp": "PHI"
  },
  {
   "week": 6,
   "pts": 0,
   "opp": "HOU"
  },
  {
   "week": 8,
   "pts": 7.7,
   "opp": "IND"
  },
  {
   "week": 10,
   "pts": 4.4,
   "opp": "TEN"
  },
  {
   "week": 11,
   "pts": 8.3,
   "opp": "NYG"
  },
  {
   "week": 12,
   "pts": 1.2,
   "opp": "TEN"
  },
  {
   "week": 13,
   "pts": 0,
   "opp": "CHI"
  },
  {
   "week": 14,
   "pts": 1.5,
   "opp": "PIT"
  },
  {
   "week": 15,
   "pts": 0,
   "opp": "HOU"
  },
  {
   "week": 16,
   "pts": 3,
   "opp": "DAL"
  }
 ],
 "EXT-4430539": [
  {
   "week": 1,
   "pts": 9.3,
   "opp": "CLE"
  },
  {
   "week": 2,
   "pts": 2.7,
   "opp": "DEN"
  },
  {
   "week": 3,
   "pts": 4.7,
   "opp": "NE"
  },
  {
   "week": 4,
   "pts": 13,
   "opp": "CIN"
  },
  {
   "week": 5,
   "pts": 10.3,
   "opp": "PHI"
  },
  {
   "week": 6,
   "pts": 6.9,
   "opp": "HOU"
  },
  {
   "week": 8,
   "pts": 6.5,
   "opp": "IND"
  },
  {
   "week": 9,
   "pts": 3.2,
   "opp": "BAL"
  },
  {
   "week": 10,
   "pts": 7.9,
   "opp": "TEN"
  },
  {
   "week": 11,
   "pts": 3.1,
   "opp": "NYG"
  },
  {
   "week": 12,
   "pts": 8.3,
   "opp": "TEN"
  },
  {
   "week": 14,
   "pts": 0,
   "opp": "PIT"
  },
  {
   "week": 15,
   "pts": 3,
   "opp": "HOU"
  },
  {
   "week": 16,
   "pts": 6,
   "opp": "DAL"
  }
 ],
 "EXT-4686248": [
  {
   "week": 1,
   "pts": 1.4,
   "opp": "CLE"
  },
  {
   "week": 3,
   "pts": 0,
   "opp": "NE"
  },
  {
   "week": 4,
   "pts": 2,
   "opp": "CIN"
  },
  {
   "week": 5,
   "pts": 3,
   "opp": "PHI"
  },
  {
   "week": 6,
   "pts": 7.8,
   "opp": "HOU"
  },
  {
   "week": 8,
   "pts": 9.6,
   "opp": "IND"
  },
  {
   "week": 9,
   "pts": 7.1,
   "opp": "BAL"
  },
  {
   "week": 10,
   "pts": 1.7,
   "opp": "TEN"
  },
  {
   "week": 12,
   "pts": 0.8,
   "opp": "TEN"
  },
  {
   "week": 13,
   "pts": 2,
   "opp": "CHI"
  },
  {
   "week": 14,
   "pts": 2.2,
   "opp": "PIT"
  },
  {
   "week": 15,
   "pts": 0,
   "opp": "HOU"
  },
  {
   "week": 16,
   "pts": 1.9,
   "opp": "DAL"
  }
 ],
 "EXT-4244049": [
  {
   "week": 1,
   "pts": 0,
   "opp": "CLE"
  },
  {
   "week": 2,
   "pts": 1.2,
   "opp": "DEN"
  }
 ],
 "EXT-4879194": [
  {
   "week": 1,
   "pts": 9,
   "opp": "CLE"
  },
  {
   "week": 3,
   "pts": 7.7,
   "opp": "NE"
  },
  {
   "week": 4,
   "pts": 5.2,
   "opp": "CIN"
  },
  {
   "week": 5,
   "pts": 5.8,
   "opp": "PHI"
  },
  {
   "week": 8,
   "pts": 0,
   "opp": "IND"
  },
  {
   "week": 9,
   "pts": 1.1,
   "opp": "BAL"
  },
  {
   "week": 10,
   "pts": 14.2,
   "opp": "TEN"
  },
  {
   "week": 11,
   "pts": 5.9,
   "opp": "NYG"
  },
  {
   "week": 12,
   "pts": 8.3,
   "opp": "TEN"
  },
  {
   "week": 13,
   "pts": 2.5,
   "opp": "CHI"
  },
  {
   "week": 14,
   "pts": 7.4,
   "opp": "PIT"
  },
  {
   "week": 15,
   "pts": 3.5,
   "opp": "HOU"
  }
 ],
 "EXT-4429059": [
  {
   "week": 1,
   "pts": 4.5,
   "opp": "BUF"
  },
  {
   "week": 2,
   "pts": 6,
   "opp": "CIN"
  },
  {
   "week": 3,
   "pts": 8.6,
   "opp": "IND"
  },
  {
   "week": 4,
   "pts": 8.2,
   "opp": "DAL"
  },
  {
   "week": 5,
   "pts": 10.5,
   "opp": "TEN"
  },
  {
   "week": 6,
   "pts": 9.1,
   "opp": "JAX"
  },
  {
   "week": 7,
   "pts": 8.6,
   "opp": "NYG"
  },
  {
   "week": 9,
   "pts": 7.9,
   "opp": "LAC"
  },
  {
   "week": 10,
   "pts": 7,
   "opp": "CLE"
  },
  {
   "week": 12,
   "pts": 6.8,
   "opp": "BAL"
  },
  {
   "week": 13,
   "pts": 6.9,
   "opp": "PIT"
  },
  {
   "week": 14,
   "pts": 7,
   "opp": "WSH"
  },
  {
   "week": 15,
   "pts": 3.1,
   "opp": "JAX"
  },
  {
   "week": 16,
   "pts": 8.9,
   "opp": "PHI"
  }
 ],
 "EXT-4035538": [
  {
   "week": 1,
   "pts": 27.4,
   "opp": "BUF"
  },
  {
   "week": 2,
   "pts": 3.4,
   "opp": "CIN"
  },
  {
   "week": 3,
   "pts": 5.8,
   "opp": "IND"
  },
  {
   "week": 4,
   "pts": 4.3,
   "opp": "DAL"
  },
  {
   "week": 5,
   "pts": 1.1,
   "opp": "TEN"
  },
  {
   "week": 11,
   "pts": 16.9,
   "opp": "IND"
  },
  {
   "week": 12,
   "pts": 5.9,
   "opp": "BAL"
  },
  {
   "week": 13,
   "pts": 5.9,
   "opp": "PIT"
  }
 ],
 "EXT-4432577": [
  {
   "week": 1,
   "pts": 16.46,
   "opp": "BUF"
  },
  {
   "week": 2,
   "pts": 20.02,
   "opp": "CIN"
  },
  {
   "week": 3,
   "pts": 11.68,
   "opp": "IND"
  },
  {
   "week": 4,
   "pts": 26.08,
   "opp": "DAL"
  },
  {
   "week": 5,
   "pts": 20.94,
   "opp": "TEN"
  },
  {
   "week": 6,
   "pts": 26.98,
   "opp": "JAX"
  },
  {
   "week": 7,
   "pts": 16.52,
   "opp": "NYG"
  },
  {
   "week": 9,
   "pts": 39.36,
   "opp": "LAC"
  },
  {
   "week": 10,
   "pts": 21.44,
   "opp": "CLE"
  },
  {
   "week": 11,
   "pts": 21.46,
   "opp": "IND"
  },
  {
   "week": 12,
   "pts": 27.54,
   "opp": "BAL"
  },
  {
   "week": 13,
   "pts": 12.82,
   "opp": "PIT"
  },
  {
   "week": 14,
   "pts": 14.26,
   "opp": "WSH"
  },
  {
   "week": 15,
   "pts": 10.9,
   "opp": "JAX"
  },
  {
   "week": 16,
   "pts": 14.06,
   "opp": "PHI"
  }
 ],
 "EXT-4586312": [
  {
   "week": 1,
   "pts": 6.3,
   "opp": "BUF"
  },
  {
   "week": 2,
   "pts": 4.9,
   "opp": "CIN"
  },
  {
   "week": 3,
   "pts": 3.5,
   "opp": "IND"
  },
  {
   "week": 4,
   "pts": 10.4,
   "opp": "DAL"
  },
  {
   "week": 5,
   "pts": 12.7,
   "opp": "TEN"
  },
  {
   "week": 6,
   "pts": 21.7,
   "opp": "JAX"
  },
  {
   "week": 7,
   "pts": 0.7,
   "opp": "NYG"
  }
 ],
 "EXT-4258173": [
  {
   "week": 1,
   "pts": 17.7,
   "opp": "BUF"
  },
  {
   "week": 4,
   "pts": 30.3,
   "opp": "DAL"
  },
  {
   "week": 5,
   "pts": 8.1,
   "opp": "TEN"
  },
  {
   "week": 6,
   "pts": 9.4,
   "opp": "JAX"
  },
  {
   "week": 7,
   "pts": 1.6,
   "opp": "NYG"
  },
  {
   "week": 9,
   "pts": 13.5,
   "opp": "LAC"
  },
  {
   "week": 10,
   "pts": 19.9,
   "opp": "CLE"
  },
  {
   "week": 11,
   "pts": 13.3,
   "opp": "IND"
  },
  {
   "week": 12,
   "pts": 16.2,
   "opp": "BAL"
  },
  {
   "week": 13,
   "pts": 3,
   "opp": "PIT"
  },
  {
   "week": 14,
   "pts": 11.8,
   "opp": "WSH"
  },
  {
   "week": 15,
   "pts": 6.2,
   "opp": "JAX"
  },
  {
   "week": 16,
   "pts": 2.8,
   "opp": "PHI"
  }
 ],
 "EXT-3117256": [
  {
   "week": 1,
   "pts": 5.5,
   "opp": "BUF"
  },
  {
   "week": 2,
   "pts": 23,
   "opp": "CIN"
  },
  {
   "week": 3,
   "pts": 4.5,
   "opp": "IND"
  },
  {
   "week": 4,
   "pts": 1.9,
   "opp": "DAL"
  },
  {
   "week": 5,
   "pts": 4.5,
   "opp": "TEN"
  },
  {
   "week": 6,
   "pts": 5.3,
   "opp": "JAX"
  },
  {
   "week": 7,
   "pts": 7,
   "opp": "NYG"
  },
  {
   "week": 9,
   "pts": 5.2,
   "opp": "LAC"
  },
  {
   "week": 10,
   "pts": 7.6,
   "opp": "CLE"
  },
  {
   "week": 11,
   "pts": 1.6,
   "opp": "IND"
  },
  {
   "week": 12,
   "pts": 10.1,
   "opp": "BAL"
  },
  {
   "week": 13,
   "pts": 1,
   "opp": "PIT"
  },
  {
   "week": 14,
   "pts": 4.6,
   "opp": "WSH"
  },
  {
   "week": 15,
   "pts": 6.1,
   "opp": "JAX"
  },
  {
   "week": 16,
   "pts": 0,
   "opp": "PHI"
  }
 ],
 "EXT-4686422": [
  {
   "week": 1,
   "pts": 4.7,
   "opp": "BUF"
  },
  {
   "week": 2,
   "pts": 5.2,
   "opp": "CIN"
  },
  {
   "week": 3,
   "pts": 7,
   "opp": "IND"
  },
  {
   "week": 4,
   "pts": 6.1,
   "opp": "DAL"
  },
  {
   "week": 5,
   "pts": 8.5,
   "opp": "TEN"
  },
  {
   "week": 6,
   "pts": 2,
   "opp": "JAX"
  },
  {
   "week": 7,
   "pts": 10.4,
   "opp": "NYG"
  },
  {
   "week": 9,
   "pts": 10.4,
   "opp": "LAC"
  },
  {
   "week": 10,
   "pts": 13.8,
   "opp": "CLE"
  },
  {
   "week": 11,
   "pts": 2.3,
   "opp": "IND"
  },
  {
   "week": 12,
   "pts": 1.6,
   "opp": "BAL"
  },
  {
   "week": 13,
   "pts": 10.3,
   "opp": "PIT"
  },
  {
   "week": 14,
   "pts": 13.7,
   "opp": "WSH"
  },
  {
   "week": 15,
   "pts": 4.4,
   "opp": "JAX"
  },
  {
   "week": 16,
   "pts": 2,
   "opp": "PHI"
  }
 ],
 "EXT-4429022": [
  {
   "week": 1,
   "pts": 2.6,
   "opp": "BUF"
  },
  {
   "week": 2,
   "pts": 5.2,
   "opp": "CIN"
  },
  {
   "week": 3,
   "pts": 3.1,
   "opp": "IND"
  },
  {
   "week": 4,
   "pts": 5.1,
   "opp": "DAL"
  },
  {
   "week": 5,
   "pts": 5.3,
   "opp": "TEN"
  },
  {
   "week": 6,
   "pts": 2.6,
   "opp": "JAX"
  },
  {
   "week": 7,
   "pts": 3,
   "opp": "NYG"
  },
  {
   "week": 9,
   "pts": 29.5,
   "opp": "LAC"
  },
  {
   "week": 10,
   "pts": 0,
   "opp": "CLE"
  },
  {
   "week": 11,
   "pts": 11,
   "opp": "IND"
  }
 ],
 "EXT-4695705": [
  {
   "week": 1,
   "pts": 2.1,
   "opp": "BUF"
  },
  {
   "week": 11,
   "pts": 10.4,
   "opp": "IND"
  },
  {
   "week": 12,
   "pts": 3.4,
   "opp": "BAL"
  },
  {
   "week": 13,
   "pts": 8.2,
   "opp": "PIT"
  },
  {
   "week": 14,
   "pts": 1.3,
   "opp": "WSH"
  }
 ],
 "EXT-3843945": [
  {
   "week": 1,
   "pts": 2.5,
   "opp": "BUF"
  },
  {
   "week": 2,
   "pts": 4.4,
   "opp": "CIN"
  },
  {
   "week": 3,
   "pts": 7.7,
   "opp": "IND"
  },
  {
   "week": 4,
   "pts": 0.6,
   "opp": "DAL"
  },
  {
   "week": 5,
   "pts": 1.8,
   "opp": "TEN"
  },
  {
   "week": 6,
   "pts": 13.7,
   "opp": "JAX"
  },
  {
   "week": 11,
   "pts": 1.3,
   "opp": "IND"
  },
  {
   "week": 16,
   "pts": 8.1,
   "opp": "PHI"
  }
 ],
 "EXT-4036378": [
  {
   "week": 1,
   "pts": 23.48,
   "opp": "MIN"
  },
  {
   "week": 2,
   "pts": 13.8,
   "opp": "NYJ"
  },
  {
   "week": 3,
   "pts": 22.48,
   "opp": "ATL"
  },
  {
   "week": 4,
   "pts": 14.08,
   "opp": "TB"
  },
  {
   "week": 5,
   "pts": 28.28,
   "opp": "CHI"
  },
  {
   "week": 6,
   "pts": 21.24,
   "opp": "DAL"
  },
  {
   "week": 7,
   "pts": 17.96,
   "opp": "DET"
  },
  {
   "week": 8,
   "pts": 22.52,
   "opp": "CAR"
  },
  {
   "week": 9,
   "pts": 39.18,
   "opp": "NE"
  },
  {
   "week": 10,
   "pts": 11.8,
   "opp": "MIN"
  },
  {
   "week": 12,
   "pts": 10.62,
   "opp": "LAR"
  },
  {
   "week": 13,
   "pts": 27.76,
   "opp": "NO"
  },
  {
   "week": 14,
   "pts": 29.28,
   "opp": "BUF"
  },
  {
   "week": 15,
   "pts": 27.3,
   "opp": "MIA"
  },
  {
   "week": 16,
   "pts": 17.2,
   "opp": "CHI"
  }
 ],
 "EXT-4426496": [
  {
   "week": 1,
   "pts": 0.3,
   "opp": "BUF"
  },
  {
   "week": 4,
   "pts": 2.5,
   "opp": "DAL"
  },
  {
   "week": 6,
   "pts": 0.5,
   "opp": "JAX"
  },
  {
   "week": 7,
   "pts": 2.4,
   "opp": "NYG"
  }
 ],
 "EXT-4430681": [
  {
   "week": 1,
   "pts": 1.7,
   "opp": "BUF"
  },
  {
   "week": 2,
   "pts": 4.3,
   "opp": "CIN"
  },
  {
   "week": 3,
   "pts": 2.5,
   "opp": "IND"
  }
 ],
 "EXT-4429023": [
  {
   "week": 1,
   "pts": 3.7,
   "opp": "MIN"
  },
  {
   "week": 2,
   "pts": 7.6,
   "opp": "NYJ"
  },
  {
   "week": 3,
   "pts": 2.8,
   "opp": "ATL"
  },
  {
   "week": 4,
   "pts": 7.4,
   "opp": "TB"
  },
  {
   "week": 5,
   "pts": 16.2,
   "opp": "CHI"
  },
  {
   "week": 6,
   "pts": 1,
   "opp": "DAL"
  },
  {
   "week": 7,
   "pts": 4.5,
   "opp": "DET"
  },
  {
   "week": 8,
   "pts": 2.1,
   "opp": "CAR"
  },
  {
   "week": 10,
   "pts": 5.4,
   "opp": "MIN"
  },
  {
   "week": 12,
   "pts": 2.1,
   "opp": "LAR"
  }
 ],
 "EXT-3149687": [
  {
   "week": 1,
   "pts": 2.9,
   "opp": "MIN"
  },
  {
   "week": 2,
   "pts": 3.1,
   "opp": "NYJ"
  },
  {
   "week": 3,
   "pts": 0.9,
   "opp": "ATL"
  },
  {
   "week": 4,
   "pts": 4,
   "opp": "TB"
  },
  {
   "week": 10,
   "pts": 0.8,
   "opp": "MIN"
  },
  {
   "week": 12,
   "pts": 4.6,
   "opp": "LAR"
  },
  {
   "week": 13,
   "pts": 4.1,
   "opp": "NO"
  },
  {
   "week": 14,
   "pts": 3.3,
   "opp": "BUF"
  },
  {
   "week": 15,
   "pts": 12.9,
   "opp": "MIA"
  }
 ],
 "EXT-4701936": [
  {
   "week": 1,
   "pts": 12.5,
   "opp": "MIN"
  },
  {
   "week": 2,
   "pts": 7.8,
   "opp": "NYJ"
  },
  {
   "week": 3,
   "pts": 21.5,
   "opp": "ATL"
  },
  {
   "week": 4,
   "pts": 10.2,
   "opp": "TB"
  },
  {
   "week": 5,
   "pts": 20.3,
   "opp": "CHI"
  },
  {
   "week": 6,
   "pts": 22.4,
   "opp": "DAL"
  },
  {
   "week": 7,
   "pts": 6.9,
   "opp": "DET"
  },
  {
   "week": 8,
   "pts": 17.4,
   "opp": "CAR"
  },
  {
   "week": 9,
   "pts": 30.4,
   "opp": "NE"
  },
  {
   "week": 10,
   "pts": 9.5,
   "opp": "MIN"
  },
  {
   "week": 12,
   "pts": 4.4,
   "opp": "LAR"
  },
  {
   "week": 13,
   "pts": 25.6,
   "opp": "NO"
  },
  {
   "week": 14,
   "pts": 23.4,
   "opp": "BUF"
  },
  {
   "week": 15,
   "pts": 6.4,
   "opp": "MIA"
  },
  {
   "week": 16,
   "pts": 14.5,
   "opp": "CHI"
  }
 ],
 "EXT-4572680": [
  {
   "week": 1,
   "pts": 8,
   "opp": "MIN"
  },
  {
   "week": 2,
   "pts": 2.5,
   "opp": "NYJ"
  },
  {
   "week": 3,
   "pts": 4.6,
   "opp": "ATL"
  },
  {
   "week": 4,
   "pts": 13.5,
   "opp": "TB"
  },
  {
   "week": 5,
   "pts": 9.1,
   "opp": "CHI"
  },
  {
   "week": 6,
   "pts": 6.2,
   "opp": "DAL"
  },
  {
   "week": 7,
   "pts": 12.8,
   "opp": "DET"
  },
  {
   "week": 8,
   "pts": 14.3,
   "opp": "CAR"
  },
  {
   "week": 9,
   "pts": 1.4,
   "opp": "NE"
  },
  {
   "week": 10,
   "pts": 2.4,
   "opp": "MIN"
  },
  {
   "week": 12,
   "pts": 1.9,
   "opp": "LAR"
  },
  {
   "week": 13,
   "pts": 2.7,
   "opp": "NO"
  },
  {
   "week": 14,
   "pts": 6.7,
   "opp": "BUF"
  }
 ],
 "EXT-4248528": [
  {
   "week": 1,
   "pts": 32.7,
   "opp": "MIN"
  },
  {
   "week": 2,
   "pts": 12.1,
   "opp": "NYJ"
  },
  {
   "week": 3,
   "pts": 19.1,
   "opp": "ATL"
  },
  {
   "week": 4,
   "pts": 6.2,
   "opp": "TB"
  },
  {
   "week": 5,
   "pts": 32.3,
   "opp": "CHI"
  },
  {
   "week": 6,
   "pts": 7.9,
   "opp": "DAL"
  },
  {
   "week": 7,
   "pts": 8.2,
   "opp": "DET"
  },
  {
   "week": 8,
   "pts": 16.3,
   "opp": "CAR"
  },
  {
   "week": 9,
   "pts": 29.6,
   "opp": "NE"
  },
  {
   "week": 10,
   "pts": 5.2,
   "opp": "MIN"
  },
  {
   "week": 12,
   "pts": 14.5,
   "opp": "LAR"
  },
  {
   "week": 13,
   "pts": 21.3,
   "opp": "NO"
  },
  {
   "week": 14,
   "pts": 13.8,
   "opp": "BUF"
  },
  {
   "week": 15,
   "pts": 14.6,
   "opp": "MIA"
  },
  {
   "week": 16,
   "pts": 8.06,
   "opp": "CHI"
  }
 ],
 "EXT-4362249": [
  {
   "week": 1,
   "pts": 3.5,
   "opp": "MIN"
  },
  {
   "week": 2,
   "pts": 0.9,
   "opp": "NYJ"
  }
 ],
 "EXT-3054212": [
  {
   "week": 1,
   "pts": 6,
   "opp": "MIN"
  },
  {
   "week": 3,
   "pts": 2.6,
   "opp": "ATL"
  },
  {
   "week": 4,
   "pts": 2.4,
   "opp": "TB"
  },
  {
   "week": 7,
   "pts": 1.4,
   "opp": "DET"
  },
  {
   "week": 14,
   "pts": 0,
   "opp": "BUF"
  },
  {
   "week": 15,
   "pts": 2.3,
   "opp": "MIA"
  },
  {
   "week": 16,
   "pts": 6,
   "opp": "CHI"
  }
 ],
 "EXT-4259305": [
  {
   "week": 1,
   "pts": 1.5,
   "opp": "MIN"
  },
  {
   "week": 2,
   "pts": 0,
   "opp": "NYJ"
  },
  {
   "week": 3,
   "pts": 0,
   "opp": "ATL"
  },
  {
   "week": 4,
   "pts": 0,
   "opp": "TB"
  },
  {
   "week": 5,
   "pts": 3.5,
   "opp": "CHI"
  },
  {
   "week": 7,
   "pts": 0.9,
   "opp": "DET"
  },
  {
   "week": 12,
   "pts": 3.3,
   "opp": "LAR"
  },
  {
   "week": 13,
   "pts": 8,
   "opp": "NO"
  },
  {
   "week": 14,
   "pts": 2.5,
   "opp": "BUF"
  },
  {
   "week": 15,
   "pts": 1,
   "opp": "MIA"
  }
 ],
 "EXT-4430191": [
  {
   "week": 1,
   "pts": 0,
   "opp": "MIN"
  },
  {
   "week": 2,
   "pts": 1.6,
   "opp": "NYJ"
  },
  {
   "week": 3,
   "pts": 4.6,
   "opp": "ATL"
  },
  {
   "week": 4,
   "pts": 0.3,
   "opp": "TB"
  },
  {
   "week": 5,
   "pts": 0.5,
   "opp": "CHI"
  },
  {
   "week": 13,
   "pts": 2.2,
   "opp": "NO"
  },
  {
   "week": 15,
   "pts": 0,
   "opp": "MIA"
  },
  {
   "week": 16,
   "pts": 1.5,
   "opp": "CHI"
  }
 ],
 "EXT-4426348": [
  {
   "week": 1,
   "pts": 17.66,
   "opp": "PHI"
  },
  {
   "week": 2,
   "pts": 14.74,
   "opp": "DAL"
  },
  {
   "week": 5,
   "pts": 35.26,
   "opp": "NYG"
  },
  {
   "week": 6,
   "pts": 24,
   "opp": "SF"
  },
  {
   "week": 8,
   "pts": 14.98,
   "opp": "PHI"
  },
  {
   "week": 9,
   "pts": 14.56,
   "opp": "LAR"
  },
  {
   "week": 10,
   "pts": 22.76,
   "opp": "NYG"
  },
  {
   "week": 11,
   "pts": 17.06,
   "opp": "CIN"
  },
  {
   "week": 12,
   "pts": 8.1,
   "opp": "ARI"
  },
  {
   "week": 13,
   "pts": 0.4,
   "opp": "TEN"
  },
  {
   "week": 14,
   "pts": 14.66,
   "opp": "HOU"
  },
  {
   "week": 15,
   "pts": 15.78,
   "opp": "ATL"
  },
  {
   "week": 16,
   "pts": 13.42,
   "opp": "MIN"
  }
 ],
 "EXT-4575131": [
  {
   "week": 1,
   "pts": 12.1,
   "opp": "PHI"
  },
  {
   "week": 2,
   "pts": 5.3,
   "opp": "DAL"
  },
  {
   "week": 3,
   "pts": 4.8,
   "opp": "SEA"
  },
  {
   "week": 4,
   "pts": 6,
   "opp": "IND"
  },
  {
   "week": 5,
   "pts": 14.2,
   "opp": "NYG"
  },
  {
   "week": 11,
   "pts": 14.7,
   "opp": "CIN"
  },
  {
   "week": 12,
   "pts": 14.7,
   "opp": "ARI"
  },
  {
   "week": 13,
   "pts": 11.4,
   "opp": "TEN"
  },
  {
   "week": 14,
   "pts": 16.9,
   "opp": "HOU"
  },
  {
   "week": 15,
   "pts": 1.4,
   "opp": "ATL"
  },
  {
   "week": 16,
   "pts": 23.7,
   "opp": "MIN"
  }
 ],
 "EXT-4685246": [
  {
   "week": 1,
   "pts": 1.6,
   "opp": "PHI"
  },
  {
   "week": 2,
   "pts": 2.4,
   "opp": "DAL"
  },
  {
   "week": 4,
   "pts": 0.1,
   "opp": "IND"
  }
 ],
 "EXT-4697815": [
  {
   "week": 1,
   "pts": 3.7,
   "opp": "PHI"
  },
  {
   "week": 2,
   "pts": 11.3,
   "opp": "DAL"
  },
  {
   "week": 3,
   "pts": 10.6,
   "opp": "SEA"
  },
  {
   "week": 5,
   "pts": 2.5,
   "opp": "NYG"
  },
  {
   "week": 6,
   "pts": 13.7,
   "opp": "SF"
  },
  {
   "week": 8,
   "pts": 13,
   "opp": "PHI"
  },
  {
   "week": 9,
   "pts": 5.9,
   "opp": "LAR"
  },
  {
   "week": 10,
   "pts": 5.7,
   "opp": "NYG"
  },
  {
   "week": 12,
   "pts": 2.1,
   "opp": "ARI"
  },
  {
   "week": 14,
   "pts": 3,
   "opp": "HOU"
  },
  {
   "week": 15,
   "pts": 4.4,
   "opp": "ATL"
  },
  {
   "week": 16,
   "pts": 2.7,
   "opp": "MIN"
  }
 ],
 "EXT-2976212": [
  {
   "week": 1,
   "pts": 13.5,
   "opp": "PHI"
  },
  {
   "week": 2,
   "pts": 19.2,
   "opp": "DAL"
  },
  {
   "week": 3,
   "pts": 5.3,
   "opp": "SEA"
  },
  {
   "week": 4,
   "pts": 6,
   "opp": "IND"
  },
  {
   "week": 6,
   "pts": 13.4,
   "opp": "SF"
  },
  {
   "week": 8,
   "pts": 11.3,
   "opp": "PHI"
  },
  {
   "week": 9,
   "pts": 6.6,
   "opp": "LAR"
  },
  {
   "week": 10,
   "pts": 17.3,
   "opp": "NYG"
  },
  {
   "week": 11,
   "pts": 6.5,
   "opp": "CIN"
  },
  {
   "week": 12,
   "pts": 10.1,
   "opp": "ARI"
  },
  {
   "week": 13,
   "pts": 4.5,
   "opp": "TEN"
  },
  {
   "week": 14,
   "pts": 6.8,
   "opp": "HOU"
  },
  {
   "week": 15,
   "pts": 9.9,
   "opp": "ATL"
  },
  {
   "week": 16,
   "pts": 1.2,
   "opp": "MIN"
  }
 ],
 "EXT-3121422": [
  {
   "week": 1,
   "pts": 2.4,
   "opp": "PHI"
  },
  {
   "week": 2,
   "pts": 6,
   "opp": "DAL"
  },
  {
   "week": 3,
   "pts": 16.7,
   "opp": "SEA"
  },
  {
   "week": 5,
   "pts": 10.2,
   "opp": "NYG"
  },
  {
   "week": 6,
   "pts": 3.2,
   "opp": "SF"
  }
 ],
 "EXT-4360635": [
  {
   "week": 1,
   "pts": 2.6,
   "opp": "PHI"
  },
  {
   "week": 4,
   "pts": 1.5,
   "opp": "IND"
  },
  {
   "week": 5,
   "pts": 8,
   "opp": "NYG"
  },
  {
   "week": 6,
   "pts": 10.4,
   "opp": "SF"
  },
  {
   "week": 8,
   "pts": 2.2,
   "opp": "PHI"
  },
  {
   "week": 9,
   "pts": 8.7,
   "opp": "LAR"
  },
  {
   "week": 10,
   "pts": 4.4,
   "opp": "NYG"
  },
  {
   "week": 11,
   "pts": 8.6,
   "opp": "CIN"
  },
  {
   "week": 12,
   "pts": 4.8,
   "opp": "ARI"
  },
  {
   "week": 13,
   "pts": 2.2,
   "opp": "TEN"
  },
  {
   "week": 14,
   "pts": 2.7,
   "opp": "HOU"
  },
  {
   "week": 15,
   "pts": 1.4,
   "opp": "ATL"
  },
  {
   "week": 16,
   "pts": 3.6,
   "opp": "MIN"
  }
 ],
 "EXT-4048228": [
  {
   "week": 1,
   "pts": 2.3,
   "opp": "PHI"
  },
  {
   "week": 3,
   "pts": 1.4,
   "opp": "SEA"
  },
  {
   "week": 5,
   "pts": 0.6,
   "opp": "NYG"
  },
  {
   "week": 6,
   "pts": 0.9,
   "opp": "SF"
  },
  {
   "week": 14,
   "pts": 7,
   "opp": "HOU"
  }
 ],
 "EXT-4602667": [
  {
   "week": 1,
   "pts": 0.9,
   "opp": "PHI"
  },
  {
   "week": 2,
   "pts": 0,
   "opp": "DAL"
  },
  {
   "week": 3,
   "pts": 2.6,
   "opp": "SEA"
  }
 ],
 "EXT-4361577": [
  {
   "week": 1,
   "pts": 0,
   "opp": "PHI"
  },
  {
   "week": 2,
   "pts": 2.1,
   "opp": "DAL"
  },
  {
   "week": 3,
   "pts": 0,
   "opp": "SEA"
  },
  {
   "week": 4,
   "pts": 8,
   "opp": "IND"
  },
  {
   "week": 5,
   "pts": 0.7,
   "opp": "NYG"
  },
  {
   "week": 6,
   "pts": 1.1,
   "opp": "SF"
  },
  {
   "week": 13,
   "pts": 4,
   "opp": "TEN"
  }
 ],
 "EXT-4426338": [
  {
   "week": 1,
   "pts": 6.44,
   "opp": "KC"
  },
  {
   "week": 2,
   "pts": 15.12,
   "opp": "JAX"
  },
  {
   "week": 3,
   "pts": 25.14,
   "opp": "LAR"
  },
  {
   "week": 4,
   "pts": 13.56,
   "opp": "SF"
  },
  {
   "week": 5,
   "pts": 7.92,
   "opp": "LAC"
  },
  {
   "week": 6,
   "pts": 4.48,
   "opp": "SEA"
  },
  {
   "week": 7,
   "pts": 26.18,
   "opp": "ARI"
  },
  {
   "week": 8,
   "pts": 19.28,
   "opp": "KC"
  },
  {
   "week": 9,
   "pts": 16.68,
   "opp": "CAR"
  },
  {
   "week": 11,
   "pts": 12.5,
   "opp": "LV"
  },
  {
   "week": 12,
   "pts": 3.46,
   "opp": "PIT"
  },
  {
   "week": 13,
   "pts": 22.42,
   "opp": "MIA"
  },
  {
   "week": 14,
   "pts": 21.16,
   "opp": "NYJ"
  },
  {
   "week": 15,
   "pts": 26.04,
   "opp": "LV"
  },
  {
   "week": 16,
   "pts": 21.44,
   "opp": "BUF"
  }
 ],
 "EXT-5081432": [
  {
   "week": 1,
   "pts": 14.4,
   "opp": "PHI"
  },
  {
   "week": 2,
   "pts": 3.9,
   "opp": "DAL"
  },
  {
   "week": 3,
   "pts": 2.5,
   "opp": "SEA"
  },
  {
   "week": 4,
   "pts": 3.6,
   "opp": "IND"
  },
  {
   "week": 5,
   "pts": 4.6,
   "opp": "NYG"
  },
  {
   "week": 6,
   "pts": 6.5,
   "opp": "SF"
  },
  {
   "week": 8,
   "pts": 7.9,
   "opp": "PHI"
  },
  {
   "week": 9,
   "pts": 4,
   "opp": "LAR"
  },
  {
   "week": 10,
   "pts": 11.2,
   "opp": "NYG"
  },
  {
   "week": 11,
   "pts": 19.7,
   "opp": "CIN"
  },
  {
   "week": 12,
   "pts": 5.2,
   "opp": "ARI"
  },
  {
   "week": 15,
   "pts": 12.6,
   "opp": "ATL"
  },
  {
   "week": 16,
   "pts": 21.8,
   "opp": "MIN"
  }
 ],
 "EXT-4241985": [
  {
   "week": 1,
   "pts": 3.6,
   "opp": "KC"
  },
  {
   "week": 2,
   "pts": 3.6,
   "opp": "JAX"
  },
  {
   "week": 3,
   "pts": 5.8,
   "opp": "LAR"
  },
  {
   "week": 4,
   "pts": 6.2,
   "opp": "SF"
  },
  {
   "week": 5,
   "pts": 14.4,
   "opp": "LAC"
  },
  {
   "week": 6,
   "pts": 12.1,
   "opp": "SEA"
  },
  {
   "week": 7,
   "pts": 8.3,
   "opp": "ARI"
  },
  {
   "week": 8,
   "pts": 1.3,
   "opp": "KC"
  },
  {
   "week": 9,
   "pts": 2.7,
   "opp": "CAR"
  },
  {
   "week": 11,
   "pts": 0,
   "opp": "LV"
  },
  {
   "week": 14,
   "pts": 10.7,
   "opp": "PIT"
  },
  {
   "week": 15,
   "pts": 6.1,
   "opp": "HOU"
  },
  {
   "week": 16,
   "pts": 9.4,
   "opp": "DAL"
  }
 ],
 "EXT-4568490": [
  {
   "week": 1,
   "pts": 6.1,
   "opp": "KC"
  },
  {
   "week": 3,
   "pts": 7.7,
   "opp": "LAR"
  },
  {
   "week": 4,
   "pts": 14.3,
   "opp": "SF"
  },
  {
   "week": 5,
   "pts": 0.7,
   "opp": "LAC"
  },
  {
   "week": 6,
   "pts": 13.1,
   "opp": "SEA"
  },
  {
   "week": 7,
   "pts": 13,
   "opp": "ARI"
  },
  {
   "week": 13,
   "pts": 15.1,
   "opp": "MIA"
  },
  {
   "week": 14,
   "pts": 11.6,
   "opp": "NYJ"
  },
  {
   "week": 15,
   "pts": 8.7,
   "opp": "LV"
  },
  {
   "week": 16,
   "pts": 10.7,
   "opp": "BUF"
  }
 ],
 "EXT-4431280": [
  {
   "week": 1,
   "pts": 0.5,
   "opp": "KC"
  },
  {
   "week": 2,
   "pts": 3.2,
   "opp": "JAX"
  },
  {
   "week": 3,
   "pts": 2.6,
   "opp": "LAR"
  },
  {
   "week": 5,
   "pts": 2.6,
   "opp": "LAC"
  },
  {
   "week": 6,
   "pts": 0.7,
   "opp": "SEA"
  },
  {
   "week": 7,
   "pts": 0,
   "opp": "ARI"
  },
  {
   "week": 8,
   "pts": 0.8,
   "opp": "KC"
  },
  {
   "week": 9,
   "pts": 4.6,
   "opp": "CAR"
  },
  {
   "week": 11,
   "pts": 0,
   "opp": "LV"
  },
  {
   "week": 12,
   "pts": 0.6,
   "opp": "PIT"
  },
  {
   "week": 13,
   "pts": 1.9,
   "opp": "MIA"
  },
  {
   "week": 14,
   "pts": 4.2,
   "opp": "NYJ"
  },
  {
   "week": 15,
   "pts": 12.6,
   "opp": "LV"
  },
  {
   "week": 16,
   "pts": 4.7,
   "opp": "BUF"
  }
 ],
 "EXT-3051876": [
  {
   "week": 1,
   "pts": 12.3,
   "opp": "KC"
  },
  {
   "week": 2,
   "pts": 2.2,
   "opp": "JAX"
  },
  {
   "week": 3,
   "pts": 0,
   "opp": "LAR"
  },
  {
   "week": 4,
   "pts": 1.1,
   "opp": "SF"
  },
  {
   "week": 5,
   "pts": 7.5,
   "opp": "LAC"
  },
  {
   "week": 6,
   "pts": 2.3,
   "opp": "SEA"
  },
  {
   "week": 7,
   "pts": 0.7,
   "opp": "ARI"
  },
  {
   "week": 8,
   "pts": 0,
   "opp": "KC"
  },
  {
   "week": 9,
   "pts": 5.3,
   "opp": "CAR"
  },
  {
   "week": 11,
   "pts": 10.4,
   "opp": "LV"
  },
  {
   "week": 12,
   "pts": 0,
   "opp": "PIT"
  },
  {
   "week": 13,
   "pts": 6.1,
   "opp": "MIA"
  },
  {
   "week": 14,
   "pts": 3.2,
   "opp": "NYJ"
  },
  {
   "week": 15,
   "pts": 4,
   "opp": "LV"
  },
  {
   "week": 16,
   "pts": 0,
   "opp": "BUF"
  }
 ],
 "EXT-3128429": [
  {
   "week": 1,
   "pts": 2.1,
   "opp": "KC"
  },
  {
   "week": 2,
   "pts": 4,
   "opp": "JAX"
  },
  {
   "week": 3,
   "pts": 6.1,
   "opp": "LAR"
  },
  {
   "week": 4,
   "pts": 0.9,
   "opp": "SF"
  },
  {
   "week": 5,
   "pts": 8.8,
   "opp": "LAC"
  },
  {
   "week": 6,
   "pts": 2.9,
   "opp": "SEA"
  },
  {
   "week": 7,
   "pts": 6,
   "opp": "ARI"
  },
  {
   "week": 8,
   "pts": 7.3,
   "opp": "KC"
  },
  {
   "week": 9,
   "pts": 13,
   "opp": "CAR"
  },
  {
   "week": 11,
   "pts": 0,
   "opp": "LV"
  },
  {
   "week": 12,
   "pts": 0.9,
   "opp": "PIT"
  },
  {
   "week": 14,
   "pts": 4.5,
   "opp": "NYJ"
  },
  {
   "week": 15,
   "pts": 3.1,
   "opp": "LV"
  },
  {
   "week": 16,
   "pts": 1.3,
   "opp": "BUF"
  }
 ],
 "EXT-4600981": [
  {
   "week": 1,
   "pts": 6.2,
   "opp": "KC"
  },
  {
   "week": 2,
   "pts": 1.6,
   "opp": "JAX"
  },
  {
   "week": 3,
   "pts": 13.4,
   "opp": "LAR"
  },
  {
   "week": 4,
   "pts": 6.2,
   "opp": "SF"
  },
  {
   "week": 9,
   "pts": 13.6,
   "opp": "CAR"
  },
  {
   "week": 11,
   "pts": 4.7,
   "opp": "LV"
  },
  {
   "week": 12,
   "pts": 6.2,
   "opp": "PIT"
  },
  {
   "week": 13,
   "pts": 30.5,
   "opp": "MIA"
  },
  {
   "week": 14,
   "pts": 15.9,
   "opp": "NYJ"
  },
  {
   "week": 15,
   "pts": 17.9,
   "opp": "LV"
  },
  {
   "week": 16,
   "pts": 25.1,
   "opp": "BUF"
  }
 ],
 "EXT-3911853": [
  {
   "week": 1,
   "pts": 2,
   "opp": "KC"
  },
  {
   "week": 4,
   "pts": 0,
   "opp": "SF"
  },
  {
   "week": 7,
   "pts": 0,
   "opp": "ARI"
  },
  {
   "week": 8,
   "pts": 4,
   "opp": "KC"
  },
  {
   "week": 9,
   "pts": 2.5,
   "opp": "CAR"
  },
  {
   "week": 11,
   "pts": 6.6,
   "opp": "LV"
  },
  {
   "week": 12,
   "pts": 2.7,
   "opp": "PIT"
  },
  {
   "week": 13,
   "pts": 0,
   "opp": "MIA"
  },
  {
   "week": 14,
   "pts": 4.4,
   "opp": "NYJ"
  },
  {
   "week": 15,
   "pts": 6.8,
   "opp": "LV"
  },
  {
   "week": 16,
   "pts": 0,
   "opp": "BUF"
  }
 ],
 "EXT-4372016": [
  {
   "week": 1,
   "pts": 0.7,
   "opp": "KC"
  },
  {
   "week": 2,
   "pts": 20.8,
   "opp": "JAX"
  },
  {
   "week": 3,
   "pts": 5.4,
   "opp": "LAR"
  },
  {
   "week": 4,
   "pts": 12,
   "opp": "SF"
  },
  {
   "week": 5,
   "pts": 3.8,
   "opp": "LAC"
  },
  {
   "week": 6,
   "pts": 4.4,
   "opp": "SEA"
  },
  {
   "week": 7,
   "pts": 6.8,
   "opp": "ARI"
  },
  {
   "week": 8,
   "pts": 13.4,
   "opp": "KC"
  },
  {
   "week": 9,
   "pts": 2.7,
   "opp": "CAR"
  },
  {
   "week": 11,
   "pts": 7.6,
   "opp": "LV"
  },
  {
   "week": 12,
   "pts": 7.8,
   "opp": "PIT"
  },
  {
   "week": 13,
   "pts": 8.1,
   "opp": "MIA"
  },
  {
   "week": 14,
   "pts": 7.7,
   "opp": "NYJ"
  },
  {
   "week": 15,
   "pts": 8.9,
   "opp": "LV"
  },
  {
   "week": 16,
   "pts": 7.4,
   "opp": "BUF"
  }
 ],
 "EXT-4567048": [
  {
   "week": 1,
   "pts": 35.6,
   "opp": "DEN"
  },
  {
   "week": 2,
   "pts": 23.8,
   "opp": "IND"
  },
  {
   "week": 3,
   "pts": 20.3,
   "opp": "MIA"
  },
  {
   "week": 4,
   "pts": 33.4,
   "opp": "LV"
  },
  {
   "week": 6,
   "pts": 29.9,
   "opp": "LAC"
  },
  {
   "week": 7,
   "pts": 7.7,
   "opp": "SEA"
  },
  {
   "week": 8,
   "pts": 10.4,
   "opp": "DEN"
  },
  {
   "week": 9,
   "pts": 37.3,
   "opp": "NYJ"
  },
  {
   "week": 13,
   "pts": 17.5,
   "opp": "LAR"
  },
  {
   "week": 14,
   "pts": 9,
   "opp": "CIN"
  },
  {
   "week": 15,
   "pts": 27.3,
   "opp": "NE"
  },
  {
   "week": 16,
   "pts": 15.6,
   "opp": "SF"
  }
 ],
 "EXT-3139477": [
  {
   "week": 1,
   "pts": 22.66,
   "opp": "DEN"
  },
  {
   "week": 2,
   "pts": 31.98,
   "opp": "IND"
  },
  {
   "week": 3,
   "pts": 16.94,
   "opp": "MIA"
  },
  {
   "week": 4,
   "pts": 17,
   "opp": "LV"
  },
  {
   "week": 6,
   "pts": 11.48,
   "opp": "LAC"
  },
  {
   "week": 7,
   "pts": 7,
   "opp": "SEA"
  },
  {
   "week": 8,
   "pts": 28.44,
   "opp": "DEN"
  },
  {
   "week": 9,
   "pts": 16.48,
   "opp": "NYJ"
  },
  {
   "week": 10,
   "pts": 38.42,
   "opp": "ATL"
  },
  {
   "week": 11,
   "pts": 27.96,
   "opp": "ARI"
  },
  {
   "week": 12,
   "pts": 7.16,
   "opp": "BUF"
  },
  {
   "week": 13,
   "pts": 18.2,
   "opp": "LAR"
  },
  {
   "week": 14,
   "pts": 15.92,
   "opp": "CIN"
  },
  {
   "week": 15,
   "pts": 6.46,
   "opp": "NE"
  },
  {
   "week": 16,
   "pts": 14.84,
   "opp": "SF"
  }
 ],
 "EXT-4832955": [
  {
   "week": 1,
   "pts": 7.8,
   "opp": "DEN"
  },
  {
   "week": 2,
   "pts": 4.5,
   "opp": "IND"
  },
  {
   "week": 3,
   "pts": 1.7,
   "opp": "MIA"
  },
  {
   "week": 4,
   "pts": 1.5,
   "opp": "LV"
  },
  {
   "week": 6,
   "pts": 3.4,
   "opp": "LAC"
  },
  {
   "week": 7,
   "pts": 2.7,
   "opp": "SEA"
  },
  {
   "week": 8,
   "pts": 25.8,
   "opp": "DEN"
  },
  {
   "week": 9,
   "pts": 9.4,
   "opp": "NYJ"
  },
  {
   "week": 10,
   "pts": 35.1,
   "opp": "ATL"
  },
  {
   "week": 11,
   "pts": 25.3,
   "opp": "ARI"
  },
  {
   "week": 12,
   "pts": 17.6,
   "opp": "BUF"
  },
  {
   "week": 13,
   "pts": 4.5,
   "opp": "LAR"
  },
  {
   "week": 14,
   "pts": 0.4,
   "opp": "CIN"
  },
  {
   "week": 15,
   "pts": 1.9,
   "opp": "NE"
  },
  {
   "week": 16,
   "pts": 4.3,
   "opp": "SF"
  }
 ],
 "EXT-15847": [
  {
   "week": 1,
   "pts": 8.6,
   "opp": "DEN"
  },
  {
   "week": 2,
   "pts": 23.6,
   "opp": "IND"
  },
  {
   "week": 3,
   "pts": 12.9,
   "opp": "MIA"
  },
  {
   "week": 4,
   "pts": 2.5,
   "opp": "LV"
  },
  {
   "week": 6,
   "pts": 7.3,
   "opp": "LAC"
  },
  {
   "week": 7,
   "pts": 6.4,
   "opp": "SEA"
  },
  {
   "week": 8,
   "pts": 9.2,
   "opp": "DEN"
  },
  {
   "week": 9,
   "pts": 15.3,
   "opp": "NYJ"
  },
  {
   "week": 10,
   "pts": 4,
   "opp": "ATL"
  },
  {
   "week": 11,
   "pts": 22.4,
   "opp": "ARI"
  },
  {
   "week": 12,
   "pts": 9.1,
   "opp": "BUF"
  },
  {
   "week": 13,
   "pts": 4.9,
   "opp": "LAR"
  },
  {
   "week": 14,
   "pts": 22.5,
   "opp": "CIN"
  },
  {
   "week": 15,
   "pts": 8.7,
   "opp": "NE"
  },
  {
   "week": 16,
   "pts": 9,
   "opp": "SF"
  }
 ],
 "EXT-4428331": [
  {
   "week": 1,
   "pts": 8.9,
   "opp": "DEN"
  },
  {
   "week": 2,
   "pts": 10.3,
   "opp": "IND"
  },
  {
   "week": 3,
   "pts": 12.3,
   "opp": "MIA"
  },
  {
   "week": 8,
   "pts": 14.8,
   "opp": "DEN"
  },
  {
   "week": 9,
   "pts": 7.4,
   "opp": "NYJ"
  },
  {
   "week": 10,
   "pts": 10.7,
   "opp": "ATL"
  },
  {
   "week": 11,
   "pts": 8.3,
   "opp": "ARI"
  },
  {
   "week": 12,
   "pts": 2.9,
   "opp": "BUF"
  },
  {
   "week": 13,
   "pts": 7.2,
   "opp": "LAR"
  },
  {
   "week": 14,
   "pts": 4,
   "opp": "CIN"
  },
  {
   "week": 15,
   "pts": 1.7,
   "opp": "NE"
  },
  {
   "week": 16,
   "pts": 15.6,
   "opp": "SF"
  }
 ],
 "EXT-4683062": [
  {
   "week": 1,
   "pts": 3.3,
   "opp": "DEN"
  },
  {
   "week": 2,
   "pts": 11,
   "opp": "IND"
  },
  {
   "week": 3,
   "pts": 3,
   "opp": "MIA"
  },
  {
   "week": 4,
   "pts": 9,
   "opp": "LV"
  },
  {
   "week": 6,
   "pts": 10.8,
   "opp": "LAC"
  },
  {
   "week": 7,
   "pts": 2.6,
   "opp": "SEA"
  },
  {
   "week": 8,
   "pts": 2.8,
   "opp": "DEN"
  },
  {
   "week": 9,
   "pts": 7.8,
   "opp": "NYJ"
  },
  {
   "week": 10,
   "pts": 0,
   "opp": "ATL"
  },
  {
   "week": 11,
   "pts": 10.8,
   "opp": "ARI"
  },
  {
   "week": 12,
   "pts": 0,
   "opp": "BUF"
  },
  {
   "week": 13,
   "pts": 7,
   "opp": "LAR"
  },
  {
   "week": 14,
   "pts": 0,
   "opp": "CIN"
  },
  {
   "week": 15,
   "pts": 1.7,
   "opp": "NE"
  },
  {
   "week": 16,
   "pts": 0.2,
   "opp": "SF"
  }
 ],
 "EXT-4240472": [
  {
   "week": 1,
   "pts": 1,
   "opp": "DEN"
  },
  {
   "week": 2,
   "pts": 0,
   "opp": "IND"
  },
  {
   "week": 3,
   "pts": 5.4,
   "opp": "MIA"
  },
  {
   "week": 4,
   "pts": 2.7,
   "opp": "LV"
  },
  {
   "week": 6,
   "pts": 6.8,
   "opp": "LAC"
  },
  {
   "week": 7,
   "pts": 5.9,
   "opp": "SEA"
  },
  {
   "week": 8,
   "pts": 8.5,
   "opp": "DEN"
  },
  {
   "week": 9,
   "pts": 1.6,
   "opp": "NYJ"
  },
  {
   "week": 10,
   "pts": 1.1,
   "opp": "ATL"
  },
  {
   "week": 11,
   "pts": 3.6,
   "opp": "ARI"
  },
  {
   "week": 12,
   "pts": 3.8,
   "opp": "BUF"
  },
  {
   "week": 13,
   "pts": 3.1,
   "opp": "LAR"
  },
  {
   "week": 14,
   "pts": 4.4,
   "opp": "CIN"
  },
  {
   "week": 15,
   "pts": 2,
   "opp": "NE"
  },
  {
   "week": 16,
   "pts": 1.1,
   "opp": "SF"
  }
 ],
 "EXT-4431196": [
  {
   "week": 1,
   "pts": 1.4,
   "opp": "DEN"
  },
  {
   "week": 3,
   "pts": 0,
   "opp": "MIA"
  },
  {
   "week": 8,
   "pts": 1.1,
   "opp": "DEN"
  },
  {
   "week": 9,
   "pts": 0.8,
   "opp": "NYJ"
  },
  {
   "week": 10,
   "pts": 2.5,
   "opp": "ATL"
  }
 ],
 "EXT-4362921": [
  {
   "week": 1,
   "pts": 0,
   "opp": "DEN"
  },
  {
   "week": 2,
   "pts": 10.6,
   "opp": "IND"
  },
  {
   "week": 3,
   "pts": 3.2,
   "opp": "MIA"
  },
  {
   "week": 4,
   "pts": 28.6,
   "opp": "LV"
  }
 ],
 "EXT-4912218": [
  {
   "week": 1,
   "pts": 0,
   "opp": "DEN"
  },
  {
   "week": 4,
   "pts": 0,
   "opp": "LV"
  },
  {
   "week": 6,
   "pts": 3.7,
   "opp": "LAC"
  },
  {
   "week": 7,
   "pts": 2.3,
   "opp": "SEA"
  },
  {
   "week": 8,
   "pts": 3,
   "opp": "DEN"
  },
  {
   "week": 9,
   "pts": 0,
   "opp": "NYJ"
  },
  {
   "week": 10,
   "pts": 11.4,
   "opp": "ATL"
  },
  {
   "week": 11,
   "pts": 5.1,
   "opp": "ARI"
  },
  {
   "week": 12,
   "pts": 2.4,
   "opp": "BUF"
  },
  {
   "week": 13,
   "pts": 2.5,
   "opp": "LAR"
  },
  {
   "week": 14,
   "pts": 10.3,
   "opp": "CIN"
  },
  {
   "week": 15,
   "pts": 2,
   "opp": "NE"
  },
  {
   "week": 16,
   "pts": 2.5,
   "opp": "SF"
  }
 ],
 "EXT-4038941": [
  {
   "week": 1,
   "pts": 14.26,
   "opp": "ARI"
  },
  {
   "week": 2,
   "pts": 9.88,
   "opp": "LV"
  },
  {
   "week": 3,
   "pts": 13.74,
   "opp": "BUF"
  },
  {
   "week": 4,
   "pts": 11.56,
   "opp": "SEA"
  },
  {
   "week": 5,
   "pts": 11.24,
   "opp": "DEN"
  },
  {
   "week": 6,
   "pts": 9.76,
   "opp": "KC"
  },
  {
   "week": 8,
   "pts": 9.78,
   "opp": "LAR"
  },
  {
   "week": 9,
   "pts": 11.42,
   "opp": "HOU"
  },
  {
   "week": 10,
   "pts": 16.26,
   "opp": "BAL"
  },
  {
   "week": 11,
   "pts": 22.44,
   "opp": "NYJ"
  },
  {
   "week": 13,
   "pts": 6.96,
   "opp": "TB"
  },
  {
   "week": 14,
   "pts": 33.58,
   "opp": "LV"
  },
  {
   "week": 15,
   "pts": 22.44,
   "opp": "SF"
  },
  {
   "week": 16,
   "pts": 19.92,
   "opp": "MIA"
  }
 ],
 "EXT-4612826": [
  {
   "week": 1,
   "pts": 16.7,
   "opp": "ARI"
  },
  {
   "week": 2,
   "pts": 5,
   "opp": "LV"
  },
  {
   "week": 3,
   "pts": 8.6,
   "opp": "BUF"
  },
  {
   "week": 4,
   "pts": 0,
   "opp": "SEA"
  },
  {
   "week": 6,
   "pts": 2.2,
   "opp": "KC"
  },
  {
   "week": 8,
   "pts": 10.6,
   "opp": "LAR"
  },
  {
   "week": 11,
   "pts": 18.2,
   "opp": "NYJ"
  },
  {
   "week": 12,
   "pts": 4.8,
   "opp": "NE"
  },
  {
   "week": 13,
   "pts": 17.2,
   "opp": "TB"
  },
  {
   "week": 14,
   "pts": 15,
   "opp": "LV"
  },
  {
   "week": 15,
   "pts": 2.8,
   "opp": "SF"
  },
  {
   "week": 16,
   "pts": 7.7,
   "opp": "MIA"
  }
 ],
 "EXT-4596334": [
  {
   "week": 1,
   "pts": 0.9,
   "opp": "ARI"
  },
  {
   "week": 2,
   "pts": 4.4,
   "opp": "LV"
  },
  {
   "week": 3,
   "pts": 12.2,
   "opp": "BUF"
  },
  {
   "week": 4,
   "pts": 8.8,
   "opp": "SEA"
  },
  {
   "week": 5,
   "pts": 4.4,
   "opp": "DEN"
  },
  {
   "week": 6,
   "pts": 0.4,
   "opp": "KC"
  },
  {
   "week": 8,
   "pts": 3.8,
   "opp": "LAR"
  },
  {
   "week": 9,
   "pts": 6.2,
   "opp": "HOU"
  },
  {
   "week": 10,
   "pts": 0.4,
   "opp": "BAL"
  },
  {
   "week": 11,
   "pts": 1.1,
   "opp": "NYJ"
  },
  {
   "week": 13,
   "pts": 1.3,
   "opp": "TB"
  },
  {
   "week": 14,
   "pts": 0,
   "opp": "LV"
  },
  {
   "week": 15,
   "pts": 1.4,
   "opp": "SF"
  },
  {
   "week": 16,
   "pts": 0.7,
   "opp": "MIA"
  }
 ],
 "EXT-4685382": [
  {
   "week": 1,
   "pts": 8.3,
   "opp": "ARI"
  },
  {
   "week": 2,
   "pts": 16.5,
   "opp": "LV"
  },
  {
   "week": 3,
   "pts": 5.6,
   "opp": "BUF"
  },
  {
   "week": 4,
   "pts": 12.3,
   "opp": "SEA"
  },
  {
   "week": 5,
   "pts": 4.4,
   "opp": "DEN"
  },
  {
   "week": 6,
   "pts": 5.9,
   "opp": "KC"
  },
  {
   "week": 8,
   "pts": 3.7,
   "opp": "LAR"
  },
  {
   "week": 9,
   "pts": 6,
   "opp": "HOU"
  },
  {
   "week": 10,
   "pts": 20,
   "opp": "BAL"
  },
  {
   "week": 11,
   "pts": 9.8,
   "opp": "NYJ"
  },
  {
   "week": 12,
   "pts": 21.9,
   "opp": "NE"
  },
  {
   "week": 13,
   "pts": 4.9,
   "opp": "TB"
  },
  {
   "week": 14,
   "pts": 12.4,
   "opp": "LV"
  },
  {
   "week": 15,
   "pts": 6.6,
   "opp": "SF"
  },
  {
   "week": 16,
   "pts": 9.8,
   "opp": "MIA"
  }
 ],
 "EXT-4595342": [
  {
   "week": 1,
   "pts": 4.2,
   "opp": "ARI"
  },
  {
   "week": 2,
   "pts": 8.8,
   "opp": "LV"
  },
  {
   "week": 3,
   "pts": 0,
   "opp": "BUF"
  },
  {
   "week": 4,
   "pts": 6.3,
   "opp": "SEA"
  },
  {
   "week": 5,
   "pts": 0,
   "opp": "DEN"
  },
  {
   "week": 6,
   "pts": 3.2,
   "opp": "KC"
  },
  {
   "week": 8,
   "pts": 7.7,
   "opp": "LAR"
  },
  {
   "week": 9,
   "pts": 2.7,
   "opp": "HOU"
  },
  {
   "week": 10,
   "pts": 1.2,
   "opp": "BAL"
  },
  {
   "week": 12,
   "pts": 0,
   "opp": "NE"
  },
  {
   "week": 13,
   "pts": 0,
   "opp": "TB"
  },
  {
   "week": 14,
   "pts": 9.3,
   "opp": "LV"
  },
  {
   "week": 15,
   "pts": 1.2,
   "opp": "SF"
  },
  {
   "week": 16,
   "pts": 4.3,
   "opp": "MIA"
  }
 ],
 "EXT-3123076": [
  {
   "week": 1,
   "pts": 8.3,
   "opp": "ARI"
  },
  {
   "week": 2,
   "pts": 1.4,
   "opp": "LV"
  },
  {
   "week": 11,
   "pts": 3.1,
   "opp": "NYJ"
  },
  {
   "week": 12,
   "pts": 0,
   "opp": "NE"
  },
  {
   "week": 13,
   "pts": 6.3,
   "opp": "TB"
  },
  {
   "week": 14,
   "pts": 3.4,
   "opp": "LV"
  },
  {
   "week": 15,
   "pts": 8.8,
   "opp": "SF"
  },
  {
   "week": 16,
   "pts": 3.1,
   "opp": "MIA"
  }
 ],
 "EXT-4429025": [
  {
   "week": 1,
   "pts": 2.7,
   "opp": "ARI"
  },
  {
   "week": 2,
   "pts": 1.9,
   "opp": "LV"
  },
  {
   "week": 3,
   "pts": 5.5,
   "opp": "BUF"
  },
  {
   "week": 4,
   "pts": 4.5,
   "opp": "SEA"
  },
  {
   "week": 6,
   "pts": 6.2,
   "opp": "KC"
  },
  {
   "week": 8,
   "pts": 5.7,
   "opp": "LAR"
  },
  {
   "week": 9,
   "pts": 12.8,
   "opp": "HOU"
  },
  {
   "week": 10,
   "pts": 1.1,
   "opp": "BAL"
  },
  {
   "week": 11,
   "pts": 1.5,
   "opp": "NYJ"
  },
  {
   "week": 12,
   "pts": 2.7,
   "opp": "NE"
  },
  {
   "week": 13,
   "pts": 2.9,
   "opp": "TB"
  },
  {
   "week": 14,
   "pts": 25.1,
   "opp": "LV"
  },
  {
   "week": 15,
   "pts": 9.2,
   "opp": "SF"
  },
  {
   "week": 16,
   "pts": 12.4,
   "opp": "MIA"
  }
 ],
 "EXT-4686612": [
  {
   "week": 1,
   "pts": 3.5,
   "opp": "ARI"
  },
  {
   "week": 2,
   "pts": 5.8,
   "opp": "LV"
  },
  {
   "week": 3,
   "pts": 10.6,
   "opp": "BUF"
  },
  {
   "week": 4,
   "pts": 7.5,
   "opp": "SEA"
  },
  {
   "week": 5,
   "pts": 2.6,
   "opp": "DEN"
  },
  {
   "week": 8,
   "pts": 4.6,
   "opp": "LAR"
  },
  {
   "week": 9,
   "pts": 2.1,
   "opp": "HOU"
  },
  {
   "week": 10,
   "pts": 11.1,
   "opp": "BAL"
  },
  {
   "week": 11,
   "pts": 3.8,
   "opp": "NYJ"
  },
  {
   "week": 12,
   "pts": 8.7,
   "opp": "NE"
  },
  {
   "week": 13,
   "pts": 1.9,
   "opp": "TB"
  }
 ],
 "EXT-4432710": [
  {
   "week": 2,
   "pts": 13.6,
   "opp": "PIT"
  },
  {
   "week": 3,
   "pts": 3.4,
   "opp": "JAX"
  },
  {
   "week": 4,
   "pts": 4.2,
   "opp": "BUF"
  },
  {
   "week": 5,
   "pts": 4.3,
   "opp": "LV"
  },
  {
   "week": 6,
   "pts": 2.5,
   "opp": "NYJ"
  },
  {
   "week": 7,
   "pts": 3.3,
   "opp": "CHI"
  }
 ],
 "EXT-4039505": [
  {
   "week": 2,
   "pts": 0.9,
   "opp": "PIT"
  },
  {
   "week": 10,
   "pts": 1.1,
   "opp": "DET"
  }
 ],
 "EXT-4362477": [
  {
   "week": 1,
   "pts": 0,
   "opp": "ARI"
  },
  {
   "week": 2,
   "pts": 0,
   "opp": "LV"
  },
  {
   "week": 4,
   "pts": -0.9,
   "opp": "SEA"
  },
  {
   "week": 6,
   "pts": 0.4,
   "opp": "KC"
  },
  {
   "week": 9,
   "pts": 8,
   "opp": "HOU"
  },
  {
   "week": 12,
   "pts": -0.3,
   "opp": "NE"
  },
  {
   "week": 14,
   "pts": 1.9,
   "opp": "LV"
  },
  {
   "week": 15,
   "pts": 12.4,
   "opp": "SF"
  },
  {
   "week": 16,
   "pts": 0,
   "opp": "MIA"
  }
 ],
 "EXT-4695193": [
  {
   "week": 2,
   "pts": 0.3,
   "opp": "PIT"
  },
  {
   "week": 3,
   "pts": 1.24,
   "opp": "JAX"
  },
  {
   "week": 4,
   "pts": 11.2,
   "opp": "BUF"
  },
  {
   "week": 5,
   "pts": 8.4,
   "opp": "LV"
  },
  {
   "week": 6,
   "pts": 0,
   "opp": "NYJ"
  },
  {
   "week": 7,
   "pts": 2.1,
   "opp": "CHI"
  },
  {
   "week": 8,
   "pts": 4.2,
   "opp": "MIA"
  },
  {
   "week": 9,
   "pts": 13.4,
   "opp": "GB"
  },
  {
   "week": 10,
   "pts": 0,
   "opp": "DET"
  },
  {
   "week": 14,
   "pts": 0,
   "opp": "MIN"
  },
  {
   "week": 16,
   "pts": 0.8,
   "opp": "NYJ"
  }
 ],
 "EXT-4613202": [
  {
   "week": 2,
   "pts": 1.5,
   "opp": "PIT"
  },
  {
   "week": 3,
   "pts": 3.9,
   "opp": "JAX"
  },
  {
   "week": 4,
   "pts": 0,
   "opp": "BUF"
  },
  {
   "week": 5,
   "pts": 16.6,
   "opp": "LV"
  },
  {
   "week": 6,
   "pts": 1.7,
   "opp": "NYJ"
  },
  {
   "week": 7,
   "pts": 0,
   "opp": "CHI"
  },
  {
   "week": 8,
   "pts": 10.8,
   "opp": "MIA"
  },
  {
   "week": 9,
   "pts": 0,
   "opp": "GB"
  },
  {
   "week": 10,
   "pts": 0,
   "opp": "DET"
  },
  {
   "week": 12,
   "pts": 0,
   "opp": "LAC"
  },
  {
   "week": 13,
   "pts": 0,
   "opp": "BUF"
  },
  {
   "week": 15,
   "pts": 2.8,
   "opp": "KC"
  }
 ],
 "EXT-4819231": [
  {
   "week": 2,
   "pts": 3.2,
   "opp": "NYJ"
  },
  {
   "week": 3,
   "pts": 2.1,
   "opp": "ATL"
  },
  {
   "week": 4,
   "pts": 2.2,
   "opp": "TB"
  },
  {
   "week": 5,
   "pts": 2.6,
   "opp": "CHI"
  },
  {
   "week": 6,
   "pts": -0.2,
   "opp": "DAL"
  },
  {
   "week": 9,
   "pts": 12.8,
   "opp": "NE"
  },
  {
   "week": 10,
   "pts": 4.2,
   "opp": "MIN"
  },
  {
   "week": 12,
   "pts": 3.7,
   "opp": "LAR"
  },
  {
   "week": 13,
   "pts": 1.2,
   "opp": "NO"
  },
  {
   "week": 15,
   "pts": 0.3,
   "opp": "MIA"
  }
 ],
 "EXT-4696882": [
  {
   "week": 2,
   "pts": 5.2,
   "opp": "NO"
  },
  {
   "week": 3,
   "pts": 0,
   "opp": "DAL"
  },
  {
   "week": 4,
   "pts": 2.4,
   "opp": "TEN"
  },
  {
   "week": 5,
   "pts": 7.9,
   "opp": "ATL"
  },
  {
   "week": 6,
   "pts": 0,
   "opp": "CLE"
  },
  {
   "week": 11,
   "pts": 3.9,
   "opp": "CAR"
  },
  {
   "week": 12,
   "pts": 6.2,
   "opp": "HOU"
  },
  {
   "week": 14,
   "pts": 1.9,
   "opp": "TB"
  }
 ],
 "EXT-5092508": [
  {
   "week": 2,
   "pts": 1.2,
   "opp": "HOU"
  },
  {
   "week": 3,
   "pts": 0.7,
   "opp": "PIT"
  },
  {
   "week": 11,
   "pts": 6.9,
   "opp": "WSH"
  },
  {
   "week": 12,
   "pts": 6.6,
   "opp": "NO"
  },
  {
   "week": 13,
   "pts": 2.8,
   "opp": "CLE"
  },
  {
   "week": 14,
   "pts": 0.6,
   "opp": "KC"
  },
  {
   "week": 15,
   "pts": 2.7,
   "opp": "CAR"
  }
 ],
 "EXT-4427834": [
  {
   "week": 2,
   "pts": 1.5,
   "opp": "HOU"
  },
  {
   "week": 5,
   "pts": 4,
   "opp": "MIA"
  },
  {
   "week": 7,
   "pts": 4.1,
   "opp": "BAL"
  }
 ],
 "EXT-4702555": [
  {
   "week": 2,
   "pts": 13.3,
   "opp": "JAX"
  },
  {
   "week": 7,
   "pts": 7.9,
   "opp": "ARI"
  },
  {
   "week": 8,
   "pts": 18.4,
   "opp": "KC"
  },
  {
   "week": 9,
   "pts": 16.8,
   "opp": "CAR"
  },
  {
   "week": 11,
   "pts": 35.9,
   "opp": "LV"
  },
  {
   "week": 12,
   "pts": 11.2,
   "opp": "PIT"
  },
  {
   "week": 13,
   "pts": 15.8,
   "opp": "MIA"
  },
  {
   "week": 14,
   "pts": 10.4,
   "opp": "NYJ"
  },
  {
   "week": 15,
   "pts": 16.2,
   "opp": "LV"
  },
  {
   "week": 16,
   "pts": 6.7,
   "opp": "BUF"
  }
 ],
 "EXT-4911851": [
  {
   "week": 2,
   "pts": 0,
   "opp": "DEN"
  },
  {
   "week": 3,
   "pts": 1.9,
   "opp": "NE"
  },
  {
   "week": 5,
   "pts": 0,
   "opp": "PHI"
  },
  {
   "week": 6,
   "pts": 0.1,
   "opp": "HOU"
  },
  {
   "week": 8,
   "pts": 0,
   "opp": "IND"
  },
  {
   "week": 9,
   "pts": 0,
   "opp": "BAL"
  },
  {
   "week": 11,
   "pts": 0.4,
   "opp": "NYG"
  },
  {
   "week": 12,
   "pts": 2.1,
   "opp": "TEN"
  },
  {
   "week": 14,
   "pts": 1.6,
   "opp": "PIT"
  }
 ],
 "EXT-4383440": [
  {
   "week": 2,
   "pts": 11.3,
   "opp": "JAX"
  },
  {
   "week": 3,
   "pts": 7.3,
   "opp": "LAR"
  },
  {
   "week": 8,
   "pts": 7.4,
   "opp": "KC"
  },
  {
   "week": 11,
   "pts": 0.8,
   "opp": "LV"
  },
  {
   "week": 12,
   "pts": 1.1,
   "opp": "PIT"
  },
  {
   "week": 13,
   "pts": 1.1,
   "opp": "MIA"
  },
  {
   "week": 14,
   "pts": 0.9,
   "opp": "NYJ"
  }
 ],
 "EXT-4362748": [
  {
   "week": 2,
   "pts": 3.9,
   "opp": "JAX"
  },
  {
   "week": 3,
   "pts": 1.9,
   "opp": "LAR"
  },
  {
   "week": 4,
   "pts": 6.9,
   "opp": "SF"
  },
  {
   "week": 5,
   "pts": 0.6,
   "opp": "LAC"
  },
  {
   "week": 6,
   "pts": 0.6,
   "opp": "SEA"
  },
  {
   "week": 12,
   "pts": 1.1,
   "opp": "PIT"
  },
  {
   "week": 13,
   "pts": 2.4,
   "opp": "MIA"
  }
 ],
 "EXT-4685553": [
  {
   "week": 2,
   "pts": 1.8,
   "opp": "LV"
  }
 ],
 "EXT-4241263": [
  {
   "week": 2,
   "pts": 3.6,
   "opp": "LV"
  },
  {
   "week": 5,
   "pts": 3.2,
   "opp": "DEN"
  },
  {
   "week": 6,
   "pts": 3.5,
   "opp": "KC"
  },
  {
   "week": 8,
   "pts": 2.5,
   "opp": "LAR"
  },
  {
   "week": 9,
   "pts": 4.9,
   "opp": "HOU"
  },
  {
   "week": 10,
   "pts": 2.6,
   "opp": "BAL"
  },
  {
   "week": 11,
   "pts": 1.3,
   "opp": "NYJ"
  },
  {
   "week": 12,
   "pts": 0,
   "opp": "NE"
  },
  {
   "week": 13,
   "pts": 1.1,
   "opp": "TB"
  },
  {
   "week": 14,
   "pts": 1.3,
   "opp": "LV"
  },
  {
   "week": 15,
   "pts": 13.7,
   "opp": "SF"
  },
  {
   "week": 16,
   "pts": 5.9,
   "opp": "MIA"
  }
 ],
 "EXT-3929914": [
  {
   "week": 2,
   "pts": 0.7,
   "opp": "JAX"
  },
  {
   "week": 5,
   "pts": 0.3,
   "opp": "LAC"
  },
  {
   "week": 8,
   "pts": 1.5,
   "opp": "KC"
  },
  {
   "week": 11,
   "pts": 0.3,
   "opp": "LV"
  },
  {
   "week": 12,
   "pts": 0.4,
   "opp": "PIT"
  },
  {
   "week": 13,
   "pts": 0.3,
   "opp": "MIA"
  },
  {
   "week": 14,
   "pts": 0,
   "opp": "NYJ"
  },
  {
   "week": 15,
   "pts": 0.6,
   "opp": "LV"
  },
  {
   "week": 16,
   "pts": 0.3,
   "opp": "BUF"
  }
 ],
 "EXT-4039057": [
  {
   "week": 2,
   "pts": 0,
   "opp": "JAX"
  },
  {
   "week": 5,
   "pts": 1.3,
   "opp": "LAC"
  },
  {
   "week": 7,
   "pts": 1,
   "opp": "ARI"
  },
  {
   "week": 8,
   "pts": 1.5,
   "opp": "KC"
  }
 ],
 "EXT-4690923": [
  {
   "week": 2,
   "pts": 1.1,
   "opp": "DAL"
  },
  {
   "week": 3,
   "pts": 0,
   "opp": "SEA"
  },
  {
   "week": 10,
   "pts": 12.2,
   "opp": "NYG"
  },
  {
   "week": 13,
   "pts": 3.9,
   "opp": "TEN"
  },
  {
   "week": 15,
   "pts": 0,
   "opp": "ATL"
  },
  {
   "week": 16,
   "pts": 4,
   "opp": "MIN"
  }
 ],
 "EXT-2576980": [
  {
   "week": 2,
   "pts": 8.74,
   "opp": "DAL"
  },
  {
   "week": 3,
   "pts": 20.42,
   "opp": "SEA"
  },
  {
   "week": 4,
   "pts": 5.34,
   "opp": "IND"
  },
  {
   "week": 12,
   "pts": -0.3,
   "opp": "ARI"
  },
  {
   "week": 13,
   "pts": 19.5,
   "opp": "TEN"
  },
  {
   "week": 15,
   "pts": 0.92,
   "opp": "ATL"
  }
 ],
 "EXT-4361088": [
  {
   "week": 2,
   "pts": 1.9,
   "opp": "DAL"
  },
  {
   "week": 3,
   "pts": 0.7,
   "opp": "SEA"
  },
  {
   "week": 4,
   "pts": 0,
   "opp": "IND"
  },
  {
   "week": 9,
   "pts": 1.1,
   "opp": "LAR"
  }
 ],
 "EXT-4567156": [
  {
   "week": 2,
   "pts": 0,
   "opp": "DAL"
  },
  {
   "week": 3,
   "pts": 8.3,
   "opp": "SEA"
  },
  {
   "week": 4,
   "pts": 11.2,
   "opp": "IND"
  },
  {
   "week": 5,
   "pts": 3.6,
   "opp": "NYG"
  },
  {
   "week": 6,
   "pts": 8.6,
   "opp": "SF"
  },
  {
   "week": 8,
   "pts": 9.6,
   "opp": "PHI"
  },
  {
   "week": 10,
   "pts": 3.7,
   "opp": "NYG"
  },
  {
   "week": 11,
   "pts": 4,
   "opp": "CIN"
  },
  {
   "week": 12,
   "pts": 2.3,
   "opp": "ARI"
  },
  {
   "week": 13,
   "pts": 8.6,
   "opp": "TEN"
  },
  {
   "week": 14,
   "pts": 0,
   "opp": "HOU"
  },
  {
   "week": 15,
   "pts": 11.9,
   "opp": "ATL"
  }
 ],
 "EXT-5082630": [
  {
   "week": 2,
   "pts": 7.6,
   "opp": "IND"
  },
  {
   "week": 3,
   "pts": 1.6,
   "opp": "MIA"
  },
  {
   "week": 4,
   "pts": 0,
   "opp": "LV"
  },
  {
   "week": 6,
   "pts": 3.4,
   "opp": "LAC"
  },
  {
   "week": 7,
   "pts": 0,
   "opp": "SEA"
  },
  {
   "week": 8,
   "pts": 0.9,
   "opp": "DEN"
  },
  {
   "week": 9,
   "pts": 2.8,
   "opp": "NYJ"
  },
  {
   "week": 11,
   "pts": 0,
   "opp": "ARI"
  },
  {
   "week": 12,
   "pts": 1,
   "opp": "BUF"
  }
 ],
 "EXT-4430968": [
  {
   "week": 3,
   "pts": 2.5,
   "opp": "BUF"
  },
  {
   "week": 4,
   "pts": 10.6,
   "opp": "SEA"
  },
  {
   "week": 5,
   "pts": 12.1,
   "opp": "DEN"
  },
  {
   "week": 6,
   "pts": 5.5,
   "opp": "KC"
  },
  {
   "week": 8,
   "pts": 4,
   "opp": "LAR"
  },
  {
   "week": 9,
   "pts": 4.1,
   "opp": "HOU"
  },
  {
   "week": 10,
   "pts": 2.4,
   "opp": "BAL"
  },
  {
   "week": 11,
   "pts": 6.4,
   "opp": "NYJ"
  },
  {
   "week": 12,
   "pts": 5.4,
   "opp": "NE"
  }
 ],
 "EXT-3917668": [
  {
   "week": 3,
   "pts": 5,
   "opp": "BUF"
  }
 ],
 "EXT-4635009": [
  {
   "week": 3,
   "pts": 3.7,
   "opp": "ATL"
  },
  {
   "week": 4,
   "pts": 0,
   "opp": "TB"
  },
  {
   "week": 8,
   "pts": 2.1,
   "opp": "CAR"
  },
  {
   "week": 10,
   "pts": 8.7,
   "opp": "MIN"
  },
  {
   "week": 12,
   "pts": 0,
   "opp": "LAR"
  },
  {
   "week": 13,
   "pts": 0,
   "opp": "NO"
  }
 ],
 "EXT-4683159": [
  {
   "week": 3,
   "pts": 0,
   "opp": "IND"
  }
 ],
 "EXT-4570738": [
  {
   "week": 3,
   "pts": -2,
   "opp": "PIT"
  }
 ],
 "EXT-3051738": [
  {
   "week": 3,
   "pts": 0,
   "opp": "BUF"
  },
  {
   "week": 4,
   "pts": 0,
   "opp": "SEA"
  },
  {
   "week": 5,
   "pts": 3.2,
   "opp": "DEN"
  }
 ],
 "EXT-4596602": [
  {
   "week": 3,
   "pts": 0.9,
   "opp": "MIA"
  }
 ],
 "EXT-4240391": [
  {
   "week": 3,
   "pts": 1.4,
   "opp": "JAX"
  },
  {
   "week": 9,
   "pts": 0.84,
   "opp": "GB"
  },
  {
   "week": 10,
   "pts": 8.14,
   "opp": "DET"
  },
  {
   "week": 12,
   "pts": 15.72,
   "opp": "LAC"
  },
  {
   "week": 13,
   "pts": 21.7,
   "opp": "BUF"
  },
  {
   "week": 14,
   "pts": 4.82,
   "opp": "MIN"
  },
  {
   "week": 15,
   "pts": 16.4,
   "opp": "KC"
  },
  {
   "week": 16,
   "pts": 1.96,
   "opp": "NYJ"
  }
 ],
 "EXT-4876132": [
  {
   "week": 3,
   "pts": 1.9,
   "opp": "DAL"
  },
  {
   "week": 5,
   "pts": 3.6,
   "opp": "ATL"
  },
  {
   "week": 6,
   "pts": 12.4,
   "opp": "CLE"
  },
  {
   "week": 7,
   "pts": 4.5,
   "opp": "CIN"
  },
  {
   "week": 8,
   "pts": 2,
   "opp": "BUF"
  },
  {
   "week": 10,
   "pts": 5.2,
   "opp": "LAC"
  },
  {
   "week": 11,
   "pts": 1.3,
   "opp": "CAR"
  },
  {
   "week": 14,
   "pts": 16.5,
   "opp": "TB"
  },
  {
   "week": 15,
   "pts": 0,
   "opp": "PIT"
  }
 ],
 "EXT-3068267": [
  {
   "week": 4,
   "pts": 4.5,
   "opp": "IND"
  },
  {
   "week": 5,
   "pts": 1.9,
   "opp": "NYG"
  },
  {
   "week": 6,
   "pts": 1.7,
   "opp": "SF"
  },
  {
   "week": 8,
   "pts": 5.6,
   "opp": "PHI"
  },
  {
   "week": 9,
   "pts": 4.4,
   "opp": "LAR"
  },
  {
   "week": 10,
   "pts": 7.2,
   "opp": "NYG"
  },
  {
   "week": 11,
   "pts": 5.4,
   "opp": "CIN"
  },
  {
   "week": 12,
   "pts": 4.9,
   "opp": "ARI"
  },
  {
   "week": 13,
   "pts": 4.2,
   "opp": "TEN"
  },
  {
   "week": 14,
   "pts": 9.3,
   "opp": "HOU"
  },
  {
   "week": 15,
   "pts": 2.5,
   "opp": "ATL"
  },
  {
   "week": 16,
   "pts": 3,
   "opp": "MIN"
  }
 ],
 "EXT-4432722": [
  {
   "week": 4,
   "pts": 12.04,
   "opp": "IND"
  }
 ],
 "EXT-4421446": [
  {
   "week": 4,
   "pts": 0.4,
   "opp": "IND"
  }
 ],
 "EXT-4690070": [
  {
   "week": 4,
   "pts": 6.4,
   "opp": "JAX"
  },
  {
   "week": 7,
   "pts": 1.2,
   "opp": "BAL"
  },
  {
   "week": 9,
   "pts": 0.9,
   "opp": "ATL"
  },
  {
   "week": 13,
   "pts": 0,
   "opp": "CLE"
  },
  {
   "week": 16,
   "pts": 0.9,
   "opp": "IND"
  }
 ],
 "EXT-4431346": [
  {
   "week": 4,
   "pts": 3.9,
   "opp": "TB"
  },
  {
   "week": 7,
   "pts": 0,
   "opp": "DET"
  },
  {
   "week": 10,
   "pts": -1,
   "opp": "MIN"
  },
  {
   "week": 14,
   "pts": 1.7,
   "opp": "BUF"
  },
  {
   "week": 16,
   "pts": 0,
   "opp": "CHI"
  }
 ],
 "EXT-4035671": [
  {
   "week": 4,
   "pts": 4.12,
   "opp": "TEN"
  },
  {
   "week": 5,
   "pts": 24.04,
   "opp": "ATL"
  },
  {
   "week": 6,
   "pts": 13.4,
   "opp": "CLE"
  },
  {
   "week": 7,
   "pts": 16.12,
   "opp": "CIN"
  },
  {
   "week": 8,
   "pts": -2,
   "opp": "BUF"
  }
 ],
 "EXT-4362504": [
  {
   "week": 4,
   "pts": 1.8,
   "opp": "DAL"
  },
  {
   "week": 6,
   "pts": 0.4,
   "opp": "JAX"
  },
  {
   "week": 15,
   "pts": 0,
   "opp": "JAX"
  }
 ],
 "EXT-5088338": [
  {
   "week": 4,
   "pts": 1.8,
   "opp": "TEN"
  },
  {
   "week": 16,
   "pts": 8.1,
   "opp": "CLE"
  }
 ],
 "EXT-4249836": [
  {
   "week": 5,
   "pts": 3.3,
   "opp": "CHI"
  },
  {
   "week": 6,
   "pts": 9.2,
   "opp": "DAL"
  },
  {
   "week": 8,
   "pts": 0.2,
   "opp": "CAR"
  },
  {
   "week": 9,
   "pts": 4.3,
   "opp": "NE"
  }
 ],
 "EXT-4686472": [
  {
   "week": 4,
   "pts": -0.5,
   "opp": "SF"
  },
  {
   "week": 5,
   "pts": 1.9,
   "opp": "LAC"
  },
  {
   "week": 6,
   "pts": 2.3,
   "opp": "SEA"
  },
  {
   "week": 7,
   "pts": 6.6,
   "opp": "ARI"
  },
  {
   "week": 8,
   "pts": 3.9,
   "opp": "KC"
  },
  {
   "week": 9,
   "pts": 1,
   "opp": "CAR"
  },
  {
   "week": 11,
   "pts": 5.2,
   "opp": "LV"
  },
  {
   "week": 12,
   "pts": -0.2,
   "opp": "PIT"
  },
  {
   "week": 13,
   "pts": 4.3,
   "opp": "MIA"
  },
  {
   "week": 16,
   "pts": 2.5,
   "opp": "BUF"
  }
 ],
 "EXT-14163": [
  {
   "week": 5,
   "pts": -0.2,
   "opp": "CHI"
  },
  {
   "week": 10,
   "pts": 0.12,
   "opp": "MIN"
  },
  {
   "week": 15,
   "pts": 0.44,
   "opp": "MIA"
  }
 ],
 "EXT-4426535": [
  {
   "week": 5,
   "pts": 2.1,
   "opp": "DEN"
  },
  {
   "week": 6,
   "pts": 3.1,
   "opp": "KC"
  },
  {
   "week": 10,
   "pts": 0,
   "opp": "BAL"
  }
 ],
 "EXT-4432708": [
  {
   "week": 6,
   "pts": 4.9,
   "opp": "JAX"
  },
  {
   "week": 7,
   "pts": 7.1,
   "opp": "NYG"
  },
  {
   "week": 9,
   "pts": 3,
   "opp": "LAC"
  },
  {
   "week": 12,
   "pts": 14.3,
   "opp": "BAL"
  },
  {
   "week": 13,
   "pts": 6.8,
   "opp": "PIT"
  },
  {
   "week": 14,
   "pts": 6.3,
   "opp": "WSH"
  },
  {
   "week": 15,
   "pts": 13.8,
   "opp": "JAX"
  },
  {
   "week": 16,
   "pts": 15.6,
   "opp": "PHI"
  }
 ],
 "EXT-4428396": [
  {
   "week": 5,
   "pts": 7.2,
   "opp": "DEN"
  }
 ],
 "EXT-4429939": [
  {
   "week": 6,
   "pts": 11.5,
   "opp": "JAX"
  },
  {
   "week": 14,
   "pts": 5.1,
   "opp": "WSH"
  },
  {
   "week": 15,
   "pts": 1.5,
   "opp": "JAX"
  }
 ],
 "EXT-4430870": [
  {
   "week": 6,
   "pts": 3.7,
   "opp": "KC"
  },
  {
   "week": 9,
   "pts": 5.5,
   "opp": "HOU"
  },
  {
   "week": 12,
   "pts": 2.9,
   "opp": "NE"
  },
  {
   "week": 14,
   "pts": 0,
   "opp": "LV"
  },
  {
   "week": 15,
   "pts": 2.5,
   "opp": "SF"
  },
  {
   "week": 16,
   "pts": 1,
   "opp": "MIA"
  }
 ],
 "EXT-5093923": [
  {
   "week": 6,
   "pts": 1.8,
   "opp": "LAC"
  },
  {
   "week": 7,
   "pts": 0.8,
   "opp": "SEA"
  },
  {
   "week": 10,
   "pts": 10.8,
   "opp": "ATL"
  },
  {
   "week": 11,
   "pts": 0,
   "opp": "ARI"
  },
  {
   "week": 14,
   "pts": 1.8,
   "opp": "CIN"
  }
 ],
 "EXT-4426948": [
  {
   "week": 6,
   "pts": 0,
   "opp": "SF"
  },
  {
   "week": 9,
   "pts": 1.1,
   "opp": "LAR"
  }
 ],
 "EXT-3127586": [
  {
   "week": 6,
   "pts": 1.3,
   "opp": "SF"
  },
  {
   "week": 8,
   "pts": 3.3,
   "opp": "PHI"
  }
 ],
 "EXT-4431487": [
  {
   "week": 6,
   "pts": 6.1,
   "opp": "DAL"
  },
  {
   "week": 7,
   "pts": 6.6,
   "opp": "DET"
  },
  {
   "week": 8,
   "pts": 2.8,
   "opp": "CAR"
  },
  {
   "week": 9,
   "pts": 11.3,
   "opp": "NE"
  },
  {
   "week": 10,
   "pts": 3.7,
   "opp": "MIN"
  },
  {
   "week": 12,
   "pts": 2.6,
   "opp": "LAR"
  },
  {
   "week": 13,
   "pts": 2.6,
   "opp": "NO"
  },
  {
   "week": 14,
   "pts": 7.7,
   "opp": "BUF"
  },
  {
   "week": 15,
   "pts": 8.7,
   "opp": "MIA"
  },
  {
   "week": 16,
   "pts": 22.5,
   "opp": "CHI"
  }
 ],
 "EXT-4372716": [
  {
   "week": 6,
   "pts": -2,
   "opp": "LAC"
  },
  {
   "week": 8,
   "pts": 0,
   "opp": "DEN"
  },
  {
   "week": 12,
   "pts": 0.7,
   "opp": "BAL"
  }
 ],
 "EXT-4690013": [
  {
   "week": 7,
   "pts": 1.9,
   "opp": "CIN"
  },
  {
   "week": 8,
   "pts": 0.5,
   "opp": "BUF"
  }
 ],
 "EXT-4429299": [
  {
   "week": 7,
   "pts": 0.6,
   "opp": "BAL"
  },
  {
   "week": 10,
   "pts": 1.2,
   "opp": "PIT"
  },
  {
   "week": 13,
   "pts": 1.8,
   "opp": "CLE"
  },
  {
   "week": 15,
   "pts": 0.3,
   "opp": "CAR"
  },
  {
   "week": 16,
   "pts": 3,
   "opp": "IND"
  }
 ],
 "EXT-4047365": [
  {
   "week": 7,
   "pts": 17.6,
   "opp": "DET"
  },
  {
   "week": 8,
   "pts": 20.2,
   "opp": "CAR"
  },
  {
   "week": 9,
   "pts": 0.5,
   "opp": "NE"
  },
  {
   "week": 13,
   "pts": 9.2,
   "opp": "NO"
  },
  {
   "week": 14,
   "pts": 16.6,
   "opp": "BUF"
  },
  {
   "week": 15,
   "pts": 17,
   "opp": "MIA"
  },
  {
   "week": 16,
   "pts": 4.6,
   "opp": "CHI"
  }
 ],
 "EXT-4366031": [
  {
   "week": 7,
   "pts": 5,
   "opp": "NYG"
  },
  {
   "week": 9,
   "pts": 21.5,
   "opp": "LAC"
  },
  {
   "week": 10,
   "pts": 3.6,
   "opp": "CLE"
  },
  {
   "week": 11,
   "pts": 4.2,
   "opp": "IND"
  },
  {
   "week": 12,
   "pts": 8.4,
   "opp": "BAL"
  },
  {
   "week": 13,
   "pts": 4.5,
   "opp": "PIT"
  },
  {
   "week": 14,
   "pts": 4.5,
   "opp": "WSH"
  },
  {
   "week": 15,
   "pts": 9.3,
   "opp": "JAX"
  }
 ],
 "EXT-4578436": [
  {
   "week": 8,
   "pts": -2,
   "opp": "CAR"
  },
  {
   "week": 14,
   "pts": 2.8,
   "opp": "BUF"
  }
 ],
 "EXT-3118892": [
  {
   "week": 7,
   "pts": 1.2,
   "opp": "SEA"
  }
 ],
 "EXT-4889929": [
  {
   "week": 8,
   "pts": 0.32,
   "opp": "IND"
  },
  {
   "week": 15,
   "pts": 2.9,
   "opp": "HOU"
  }
 ],
 "EXT-5085189": [
  {
   "week": 8,
   "pts": 6.6,
   "opp": "TEN"
  },
  {
   "week": 9,
   "pts": 0.9,
   "opp": "ATL"
  },
  {
   "week": 10,
   "pts": 0.9,
   "opp": "PIT"
  },
  {
   "week": 11,
   "pts": 5.3,
   "opp": "WSH"
  },
  {
   "week": 12,
   "pts": 6,
   "opp": "NO"
  },
  {
   "week": 13,
   "pts": 0.9,
   "opp": "CLE"
  },
  {
   "week": 14,
   "pts": 2.4,
   "opp": "KC"
  },
  {
   "week": 15,
   "pts": 0,
   "opp": "CAR"
  },
  {
   "week": 16,
   "pts": 2.2,
   "opp": "IND"
  }
 ],
 "EXT-4429582": [
  {
   "week": 8,
   "pts": 0.94,
   "opp": "BUF"
  },
  {
   "week": 9,
   "pts": 1.7,
   "opp": "JAX"
  }
 ],
 "EXT-4917427": [
  {
   "week": 8,
   "pts": 1.3,
   "opp": "IND"
  },
  {
   "week": 9,
   "pts": 2.5,
   "opp": "BAL"
  },
  {
   "week": 10,
   "pts": 1.3,
   "opp": "TEN"
  },
  {
   "week": 13,
   "pts": 2.8,
   "opp": "CHI"
  }
 ],
 "EXT-3930066": [
  {
   "week": 8,
   "pts": 0,
   "opp": "PHI"
  },
  {
   "week": 9,
   "pts": 14.3,
   "opp": "LAR"
  },
  {
   "week": 11,
   "pts": 0,
   "opp": "CIN"
  },
  {
   "week": 13,
   "pts": 3.2,
   "opp": "TEN"
  },
  {
   "week": 14,
   "pts": 0.9,
   "opp": "HOU"
  },
  {
   "week": 15,
   "pts": 0,
   "opp": "ATL"
  }
 ],
 "EXT-4685489": [
  {
   "week": 9,
   "pts": 1.9,
   "opp": "NYJ"
  },
  {
   "week": 11,
   "pts": 1.2,
   "opp": "ARI"
  }
 ],
 "EXT-4362887": [
  {
   "week": 9,
   "pts": -2.1,
   "opp": "NYJ"
  },
  {
   "week": 10,
   "pts": 0,
   "opp": "ATL"
  },
  {
   "week": 11,
   "pts": -0.2,
   "opp": "ARI"
  }
 ],
 "EXT-4242546": [
  {
   "week": 9,
   "pts": 0.08,
   "opp": "LAC"
  }
 ],
 "EXT-4362478": [
  {
   "week": 9,
   "pts": 2.9,
   "opp": "LAC"
  },
  {
   "week": 10,
   "pts": 2,
   "opp": "CLE"
  },
  {
   "week": 11,
   "pts": 3.9,
   "opp": "IND"
  },
  {
   "week": 16,
   "pts": 6.7,
   "opp": "PHI"
  }
 ],
 "EXT-4683111": [
  {
   "week": 9,
   "pts": 1.7,
   "opp": "LAR"
  },
  {
   "week": 15,
   "pts": 1.3,
   "opp": "ATL"
  }
 ],
 "EXT-4429020": [
  {
   "week": 9,
   "pts": 4.96,
   "opp": "HOU"
  },
  {
   "week": 12,
   "pts": 4.7,
   "opp": "NE"
  }
 ],
 "EXT-2983509": [
  {
   "week": 9,
   "pts": 0.8,
   "opp": "LAC"
  },
  {
   "week": 10,
   "pts": 2,
   "opp": "CLE"
  }
 ],
 "EXT-4688813": [
  {
   "week": 10,
   "pts": 13.3,
   "opp": "ATL"
  },
  {
   "week": 11,
   "pts": 7.9,
   "opp": "ARI"
  },
  {
   "week": 12,
   "pts": 1.8,
   "opp": "BUF"
  },
  {
   "week": 13,
   "pts": 12.6,
   "opp": "LAR"
  },
  {
   "week": 14,
   "pts": 2.7,
   "opp": "CIN"
  },
  {
   "week": 15,
   "pts": 1.1,
   "opp": "NE"
  },
  {
   "week": 16,
   "pts": 5.2,
   "opp": "SF"
  }
 ],
 "EXT-4605841": [
  {
   "week": 10,
   "pts": 0.6,
   "opp": "ATL"
  },
  {
   "week": 11,
   "pts": 0.3,
   "opp": "ARI"
  }
 ],
 "EXT-2578570": [
  {
   "week": 10,
   "pts": 15.8,
   "opp": "LAC"
  },
  {
   "week": 11,
   "pts": 14.74,
   "opp": "CAR"
  },
  {
   "week": 12,
   "pts": 14.44,
   "opp": "HOU"
  },
  {
   "week": 14,
   "pts": 25.52,
   "opp": "TB"
  },
  {
   "week": 15,
   "pts": 6.34,
   "opp": "PIT"
  },
  {
   "week": 16,
   "pts": 12.98,
   "opp": "CLE"
  }
 ],
 "EXT-5151317": [
  {
   "week": 10,
   "pts": 0.4,
   "opp": "NYG"
  }
 ],
 "EXT-4391845": [
  {
   "week": 11,
   "pts": 0.3,
   "opp": "LV"
  },
  {
   "week": 12,
   "pts": 2.7,
   "opp": "PIT"
  }
 ],
 "EXT-5085024": [
  {
   "week": 12,
   "pts": 1.6,
   "opp": "TEN"
  },
  {
   "week": 13,
   "pts": 0,
   "opp": "CHI"
  }
 ],
 "EXT-11252": [
  {
   "week": 13,
   "pts": 0.92,
   "opp": "CLE"
  },
  {
   "week": 15,
   "pts": 0.48,
   "opp": "CAR"
  },
  {
   "week": 16,
   "pts": 0.68,
   "opp": "IND"
  }
 ],
 "EXT-4431465": [
  {
   "week": 12,
   "pts": -0.3,
   "opp": "LAC"
  },
  {
   "week": 16,
   "pts": 0,
   "opp": "NYJ"
  }
 ],
 "EXT-3892775": [
  {
   "week": 13,
   "pts": 0.36,
   "opp": "MIA"
  }
 ],
 "EXT-4877203": [
  {
   "week": 14,
   "pts": 0,
   "opp": "TB"
  },
  {
   "week": 16,
   "pts": 1.1,
   "opp": "CLE"
  }
 ],
 "EXT-4700712": [
  {
   "week": 16,
   "pts": 0.1,
   "opp": "IND"
  }
 ],
 "EXT-4575558": [
  {
   "week": 13,
   "pts": 1.2,
   "opp": "PIT"
  }
 ],
 "EXT-4429012": [
  {
   "week": 16,
   "pts": 2.9,
   "opp": "IND"
  }
 ],
 "EXT-4373684": [
  {
   "week": 16,
   "pts": 0.9,
   "opp": "MIA"
  }
 ],
 "EXT-DEF-BAL": [
  {
   "week": 1,
   "pts": 6,
   "opp": "IND"
  },
  {
   "week": 2,
   "pts": 3,
   "opp": "NO"
  },
  {
   "week": 3,
   "pts": 4,
   "opp": "DAL"
  },
  {
   "week": 4,
   "pts": 6,
   "opp": "TEN"
  },
  {
   "week": 5,
   "pts": 6,
   "opp": "ATL"
  },
  {
   "week": 6,
   "pts": 11,
   "opp": "CLE"
  },
  {
   "week": 7,
   "pts": -3,
   "opp": "CIN"
  },
  {
   "week": 8,
   "pts": 1,
   "opp": "BUF"
  },
  {
   "week": 9,
   "pts": 1,
   "opp": "JAX"
  },
  {
   "week": 10,
   "pts": 2,
   "opp": "LAC"
  },
  {
   "week": 11,
   "pts": 9,
   "opp": "CAR"
  },
  {
   "week": 12,
   "pts": 8,
   "opp": "HOU"
  },
  {
   "week": 14,
   "pts": 10,
   "opp": "TB"
  },
  {
   "week": 15,
   "pts": 9,
   "opp": "PIT"
  },
  {
   "week": 16,
   "pts": 8,
   "opp": "CLE"
  }
 ],
 "EXT-DEF-CIN": [
  {
   "week": 1,
   "pts": 18,
   "opp": "TB"
  },
  {
   "week": 2,
   "pts": 11,
   "opp": "HOU"
  },
  {
   "week": 3,
   "pts": 3,
   "opp": "PIT"
  },
  {
   "week": 4,
   "pts": 4,
   "opp": "JAX"
  },
  {
   "week": 5,
   "pts": 9,
   "opp": "MIA"
  },
  {
   "week": 7,
   "pts": 10,
   "opp": "BAL"
  },
  {
   "week": 8,
   "pts": 4,
   "opp": "TEN"
  },
  {
   "week": 9,
   "pts": 3,
   "opp": "ATL"
  },
  {
   "week": 10,
   "pts": 4,
   "opp": "PIT"
  },
  {
   "week": 11,
   "pts": 3,
   "opp": "WSH"
  },
  {
   "week": 12,
   "pts": 8,
   "opp": "NO"
  },
  {
   "week": 13,
   "pts": 4,
   "opp": "CLE"
  },
  {
   "week": 14,
   "pts": 15,
   "opp": "KC"
  },
  {
   "week": 15,
   "pts": -3,
   "opp": "CAR"
  },
  {
   "week": 16,
   "pts": 12,
   "opp": "IND"
  }
 ],
 "EXT-DEF-WSH": [
  {
   "week": 1,
   "pts": 3,
   "opp": "PHI"
  },
  {
   "week": 2,
   "pts": -2,
   "opp": "DAL"
  },
  {
   "week": 3,
   "pts": 12,
   "opp": "SEA"
  },
  {
   "week": 4,
   "pts": 5,
   "opp": "IND"
  },
  {
   "week": 5,
   "pts": 6,
   "opp": "NYG"
  },
  {
   "week": 6,
   "pts": 4,
   "opp": "SF"
  },
  {
   "week": 8,
   "pts": 13,
   "opp": "PHI"
  },
  {
   "week": 9,
   "pts": 6,
   "opp": "LAR"
  },
  {
   "week": 10,
   "pts": 5,
   "opp": "NYG"
  },
  {
   "week": 11,
   "pts": 4,
   "opp": "CIN"
  },
  {
   "week": 12,
   "pts": 17,
   "opp": "ARI"
  },
  {
   "week": 13,
   "pts": 1,
   "opp": "TEN"
  },
  {
   "week": 14,
   "pts": 4,
   "opp": "HOU"
  },
  {
   "week": 15,
   "pts": 12,
   "opp": "ATL"
  },
  {
   "week": 16,
   "pts": 10,
   "opp": "MIN"
  }
 ],
 "EXT-DEF-JAX": [
  {
   "week": 1,
   "pts": 13,
   "opp": "CLE"
  },
  {
   "week": 2,
   "pts": 3,
   "opp": "DEN"
  },
  {
   "week": 3,
   "pts": 16,
   "opp": "NE"
  },
  {
   "week": 4,
   "pts": 7,
   "opp": "CIN"
  },
  {
   "week": 5,
   "pts": 2,
   "opp": "PHI"
  },
  {
   "week": 6,
   "pts": 1,
   "opp": "HOU"
  },
  {
   "week": 8,
   "pts": 20,
   "opp": "IND"
  },
  {
   "week": 9,
   "pts": 11,
   "opp": "BAL"
  },
  {
   "week": 10,
   "pts": 3,
   "opp": "TEN"
  },
  {
   "week": 11,
   "pts": 3,
   "opp": "NYG"
  },
  {
   "week": 12,
   "pts": 4,
   "opp": "TEN"
  },
  {
   "week": 13,
   "pts": 1,
   "opp": "CHI"
  },
  {
   "week": 14,
   "pts": 9,
   "opp": "PIT"
  },
  {
   "week": 15,
   "pts": 12,
   "opp": "HOU"
  },
  {
   "week": 16,
   "pts": 6,
   "opp": "DAL"
  }
 ],
 "EXT-DEF-KC": [
  {
   "week": 1,
   "pts": 12,
   "opp": "DEN"
  },
  {
   "week": 2,
   "pts": 1,
   "opp": "IND"
  },
  {
   "week": 3,
   "pts": 8,
   "opp": "MIA"
  },
  {
   "week": 4,
   "pts": 4,
   "opp": "LV"
  },
  {
   "week": 6,
   "pts": 15,
   "opp": "LAC"
  },
  {
   "week": 7,
   "pts": 3,
   "opp": "SEA"
  },
  {
   "week": 8,
   "pts": 0,
   "opp": "DEN"
  },
  {
   "week": 9,
   "pts": 11,
   "opp": "NYJ"
  },
  {
   "week": 10,
   "pts": 11,
   "opp": "ATL"
  },
  {
   "week": 11,
   "pts": 7,
   "opp": "ARI"
  },
  {
   "week": 12,
   "pts": 10,
   "opp": "BUF"
  },
  {
   "week": 13,
   "pts": 7,
   "opp": "LAR"
  },
  {
   "week": 14,
   "pts": 4,
   "opp": "CIN"
  },
  {
   "week": 15,
   "pts": 6,
   "opp": "NE"
  },
  {
   "week": 16,
   "pts": 13,
   "opp": "SF"
  }
 ],
 "EXT-DEF-LAC": [
  {
   "week": 1,
   "pts": 1,
   "opp": "ARI"
  },
  {
   "week": 2,
   "pts": 4,
   "opp": "LV"
  },
  {
   "week": 3,
   "pts": 14,
   "opp": "BUF"
  },
  {
   "week": 4,
   "pts": 4,
   "opp": "SEA"
  },
  {
   "week": 5,
   "pts": 3,
   "opp": "DEN"
  },
  {
   "week": 6,
   "pts": 4,
   "opp": "KC"
  },
  {
   "week": 8,
   "pts": 3,
   "opp": "LAR"
  },
  {
   "week": 9,
   "pts": -1,
   "opp": "HOU"
  },
  {
   "week": 10,
   "pts": 7,
   "opp": "BAL"
  },
  {
   "week": 11,
   "pts": 1,
   "opp": "NYJ"
  },
  {
   "week": 12,
   "pts": 0,
   "opp": "NE"
  },
  {
   "week": 13,
   "pts": 5,
   "opp": "TB"
  },
  {
   "week": 14,
   "pts": 14,
   "opp": "LV"
  },
  {
   "week": 15,
   "pts": 5,
   "opp": "SF"
  },
  {
   "week": 16,
   "pts": 9,
   "opp": "MIA"
  }
 ],
 "EXT-DEF-DEN": [
  {
   "week": 1,
   "pts": 3,
   "opp": "KC"
  },
  {
   "week": 2,
   "pts": 8,
   "opp": "JAX"
  },
  {
   "week": 3,
   "pts": 14,
   "opp": "LAR"
  },
  {
   "week": 4,
   "pts": 2,
   "opp": "SF"
  },
  {
   "week": 5,
   "pts": 12,
   "opp": "LAC"
  },
  {
   "week": 6,
   "pts": 12,
   "opp": "SEA"
  },
  {
   "week": 7,
   "pts": 4,
   "opp": "ARI"
  },
  {
   "week": 8,
   "pts": 2,
   "opp": "KC"
  },
  {
   "week": 9,
   "pts": 7,
   "opp": "CAR"
  },
  {
   "week": 11,
   "pts": 13,
   "opp": "LV"
  },
  {
   "week": 12,
   "pts": 6,
   "opp": "PIT"
  },
  {
   "week": 13,
   "pts": 8,
   "opp": "MIA"
  },
  {
   "week": 14,
   "pts": 1,
   "opp": "NYJ"
  },
  {
   "week": 15,
   "pts": 6,
   "opp": "LV"
  },
  {
   "week": 16,
   "pts": 8,
   "opp": "BUF"
  }
 ],
 "EXT-DEF-NE": [
  {
   "week": 1,
   "pts": 6,
   "opp": "SEA"
  },
  {
   "week": 2,
   "pts": 21,
   "opp": "PIT"
  },
  {
   "week": 3,
   "pts": -1,
   "opp": "JAX"
  },
  {
   "week": 4,
   "pts": 5,
   "opp": "BUF"
  },
  {
   "week": 5,
   "pts": 6,
   "opp": "LV"
  },
  {
   "week": 6,
   "pts": 6,
   "opp": "NYJ"
  },
  {
   "week": 7,
   "pts": 2,
   "opp": "CHI"
  },
  {
   "week": 8,
   "pts": 8,
   "opp": "MIA"
  },
  {
   "week": 9,
   "pts": -1,
   "opp": "GB"
  },
  {
   "week": 10,
   "pts": 2,
   "opp": "DET"
  },
  {
   "week": 12,
   "pts": 12,
   "opp": "LAC"
  },
  {
   "week": 13,
   "pts": 2,
   "opp": "BUF"
  },
  {
   "week": 14,
   "pts": 12,
   "opp": "MIN"
  },
  {
   "week": 15,
   "pts": 3,
   "opp": "KC"
  },
  {
   "week": 16,
   "pts": 3,
   "opp": "NYJ"
  }
 ],
 "EXT-DEF-HOU": [
  {
   "week": 1,
   "pts": -2,
   "opp": "BUF"
  },
  {
   "week": 2,
   "pts": 6,
   "opp": "CIN"
  },
  {
   "week": 3,
   "pts": 11,
   "opp": "IND"
  },
  {
   "week": 4,
   "pts": 4,
   "opp": "DAL"
  },
  {
   "week": 5,
   "pts": 15,
   "opp": "TEN"
  },
  {
   "week": 6,
   "pts": 1,
   "opp": "JAX"
  },
  {
   "week": 7,
   "pts": 3,
   "opp": "NYG"
  },
  {
   "week": 9,
   "pts": 12,
   "opp": "LAC"
  },
  {
   "week": 10,
   "pts": 6,
   "opp": "CLE"
  },
  {
   "week": 11,
   "pts": 15,
   "opp": "IND"
  },
  {
   "week": 12,
   "pts": 2,
   "opp": "BAL"
  },
  {
   "week": 13,
   "pts": 6,
   "opp": "PIT"
  },
  {
   "week": 14,
   "pts": 5,
   "opp": "WSH"
  },
  {
   "week": 15,
   "pts": 4,
   "opp": "JAX"
  },
  {
   "week": 16,
   "pts": 9,
   "opp": "PHI"
  }
 ],
 "EXT-DEF-GB": [
  {
   "week": 1,
   "pts": 1,
   "opp": "MIN"
  },
  {
   "week": 2,
   "pts": 5,
   "opp": "NYJ"
  },
  {
   "week": 3,
   "pts": -2,
   "opp": "ATL"
  },
  {
   "week": 4,
   "pts": 8,
   "opp": "TB"
  },
  {
   "week": 5,
   "pts": 18,
   "opp": "CHI"
  },
  {
   "week": 6,
   "pts": 9,
   "opp": "DAL"
  },
  {
   "week": 7,
   "pts": 6,
   "opp": "DET"
  },
  {
   "week": 8,
   "pts": 11,
   "opp": "CAR"
  },
  {
   "week": 9,
   "pts": 12,
   "opp": "NE"
  },
  {
   "week": 10,
   "pts": 4,
   "opp": "MIN"
  },
  {
   "week": 12,
   "pts": 3,
   "opp": "LAR"
  },
  {
   "week": 13,
   "pts": 11,
   "opp": "NO"
  },
  {
   "week": 14,
   "pts": 0,
   "opp": "BUF"
  },
  {
   "week": 15,
   "pts": 8,
   "opp": "MIA"
  },
  {
   "week": 16,
   "pts": 5,
   "opp": "CHI"
  }
 ]
};
