/* MFFL Week 15 DERIVED player pool extension — producers only (Option 2).
   Source: ESPN rosters / game summaries, computed 2026-12-15 by
   pool-roll-week15 build-pool-extended-week15.mjs per pool-extension-investigation.md.
   These players are NOT in FanDuel's Week 15 Sunday-main contest pool:
   they are the producers (Weeks 1-14 stat lines) of the 10 teams in the
   5 non-main-slate games (SF@LAC, SEA@PHI, CHI@BUF, DET@MIN, NE@KC), plus the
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
 "week": 15,
 "cap": 60000,
 "source": "espn-derived",
 "games": {
  "SF@LAC": "2026-12-18T01:15Z",
  "SEA@PHI": "2026-12-19T22:00Z",
  "CHI@BUF": "2026-12-20T01:20Z",
  "DET@MIN": "2026-12-21T01:20Z",
  "NE@KC": "2026-12-22T01:15Z"
 },
 "players": [
  {
   "id": "EXT-4429795",
   "name": "Jahmyr Gibbs",
   "pos": "RB",
   "team": "DET",
   "opp": "MIN",
   "game": "DET@MIN",
   "salary": 9800,
   "fppg": 28.6,
   "inj": "Q",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4430878",
   "name": "Jaxon Smith-Njigba",
   "pos": "WR",
   "team": "SEA",
   "opp": "PHI",
   "game": "SEA@PHI",
   "salary": 9300,
   "fppg": 24.6,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4567048",
   "name": "Kenneth Walker III",
   "pos": "RB",
   "team": "KC",
   "opp": "NE",
   "game": "NE@KC",
   "salary": 8600,
   "fppg": 22.5,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-3117251",
   "name": "Christian McCaffrey",
   "pos": "RB",
   "team": "SF",
   "opp": "LAC",
   "game": "SF@LAC",
   "salary": 8000,
   "fppg": 20,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4379399",
   "name": "James Cook III",
   "pos": "RB",
   "team": "BUF",
   "opp": "CHI",
   "game": "CHI@BUF",
   "salary": 8000,
   "fppg": 19.7,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-3918298",
   "name": "Josh Allen",
   "pos": "QB",
   "team": "BUF",
   "opp": "CHI",
   "game": "CHI@BUF",
   "salary": 7900,
   "fppg": 24.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4361741",
   "name": "Brock Purdy",
   "pos": "QB",
   "team": "SF",
   "opp": "LAC",
   "game": "SF@LAC",
   "salary": 7800,
   "fppg": 23.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4374302",
   "name": "Amon-Ra St. Brown",
   "pos": "WR",
   "team": "DET",
   "opp": "MIN",
   "game": "DET@MIN",
   "salary": 7700,
   "fppg": 16.9,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4431611",
   "name": "Caleb Williams",
   "pos": "QB",
   "team": "CHI",
   "opp": "BUF",
   "game": "CHI@BUF",
   "salary": 7600,
   "fppg": 20.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3046779",
   "name": "Jared Goff",
   "pos": "QB",
   "team": "DET",
   "opp": "MIN",
   "game": "DET@MIN",
   "salary": 7600,
   "fppg": 20.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4431452",
   "name": "Drake Maye",
   "pos": "QB",
   "team": "NE",
   "opp": "KC",
   "game": "NE@KC",
   "salary": 7500,
   "fppg": 19.9,
   "inj": "O",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-3139477",
   "name": "Patrick Mahomes",
   "pos": "QB",
   "team": "KC",
   "opp": "NE",
   "game": "NE@KC",
   "salary": 7500,
   "fppg": 20,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4241478",
   "name": "DeVonta Smith",
   "pos": "WR",
   "team": "PHI",
   "opp": "SEA",
   "game": "SEA@PHI",
   "salary": 7300,
   "fppg": 15,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3912547",
   "name": "Sam Darnold",
   "pos": "QB",
   "team": "SEA",
   "opp": "PHI",
   "game": "SEA@PHI",
   "salary": 7200,
   "fppg": 15.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4259545",
   "name": "D'Andre Swift",
   "pos": "RB",
   "team": "CHI",
   "opp": "BUF",
   "game": "CHI@BUF",
   "salary": 7100,
   "fppg": 15.4,
   "inj": "Q",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4360698",
   "name": "Joe Milton III",
   "pos": "QB",
   "team": "PHI",
   "opp": "SEA",
   "game": "SEA@PHI",
   "salary": 7100,
   "fppg": 13.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4038941",
   "name": "Justin Herbert",
   "pos": "QB",
   "team": "LAC",
   "opp": "SF",
   "game": "SF@LAC",
   "salary": 7100,
   "fppg": 14.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3917315",
   "name": "Kyler Murray",
   "pos": "QB",
   "team": "MIN",
   "opp": "DET",
   "game": "DET@MIN",
   "salary": 7000,
   "fppg": 12.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4262921",
   "name": "Justin Jefferson",
   "pos": "WR",
   "team": "MIN",
   "opp": "DET",
   "game": "DET@MIN",
   "salary": 6900,
   "fppg": 13.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-15168",
   "name": "Case Keenum",
   "pos": "QB",
   "team": "CHI",
   "opp": "BUF",
   "game": "CHI@BUF",
   "salary": 6700,
   "fppg": 8.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4426388",
   "name": "Jameson Williams",
   "pos": "WR",
   "team": "DET",
   "opp": "MIN",
   "game": "DET@MIN",
   "salary": 6700,
   "fppg": 12.6,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4240391",
   "name": "Tommy DeVito",
   "pos": "QB",
   "team": "NE",
   "opp": "KC",
   "game": "NE@KC",
   "salary": 6700,
   "fppg": 8.8,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3126486",
   "name": "Deebo Samuel Sr.",
   "pos": "WR",
   "team": "SF",
   "opp": "LAC",
   "game": "SF@LAC",
   "salary": 6600,
   "fppg": 12,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4608686",
   "name": "Kyle Monangai",
   "pos": "RB",
   "team": "CHI",
   "opp": "BUF",
   "game": "CHI@BUF",
   "salary": 6600,
   "fppg": 12.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4569173",
   "name": "Rhamondre Stevenson",
   "pos": "RB",
   "team": "NE",
   "opp": "KC",
   "game": "NE@KC",
   "salary": 6600,
   "fppg": 12.6,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4685201",
   "name": "Tanner McKee",
   "pos": "QB",
   "team": "PHI",
   "opp": "SEA",
   "game": "SEA@PHI",
   "salary": 6600,
   "fppg": 8.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4426385",
   "name": "Zach Charbonnet",
   "pos": "RB",
   "team": "SEA",
   "opp": "PHI",
   "game": "SEA@PHI",
   "salary": 6600,
   "fppg": 12.6,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-2573079",
   "name": "Carson Wentz",
   "pos": "QB",
   "team": "MIN",
   "opp": "DET",
   "game": "DET@MIN",
   "salary": 6500,
   "fppg": 6.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-16737",
   "name": "Mike Evans",
   "pos": "WR",
   "team": "SF",
   "opp": "LAC",
   "game": "SF@LAC",
   "salary": 6500,
   "fppg": 11.6,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4429020",
   "name": "DJ Uiagalelei",
   "pos": "QB",
   "team": "LAC",
   "opp": "SF",
   "game": "SF@LAC",
   "salary": 6400,
   "fppg": 4.8,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-14880",
   "name": "Kirk Cousins",
   "pos": "QB",
   "team": "MIN",
   "opp": "DET",
   "game": "DET@MIN",
   "salary": 6400,
   "fppg": 5.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4685278",
   "name": "Luther Burden III",
   "pos": "WR",
   "team": "CHI",
   "opp": "BUF",
   "game": "CHI@BUF",
   "salary": 6400,
   "fppg": 10.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4431299",
   "name": "Rome Odunze",
   "pos": "WR",
   "team": "CHI",
   "opp": "BUF",
   "game": "CHI@BUF",
   "salary": 6400,
   "fppg": 10.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4434153",
   "name": "Tyson Bagent",
   "pos": "QB",
   "team": "CHI",
   "opp": "BUF",
   "game": "CHI@BUF",
   "salary": 6400,
   "fppg": 5.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3915416",
   "name": "DJ Moore",
   "pos": "WR",
   "team": "BUF",
   "opp": "CHI",
   "game": "CHI@BUF",
   "salary": 6300,
   "fppg": 10.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4241464",
   "name": "Mac Jones",
   "pos": "QB",
   "team": "SF",
   "opp": "LAC",
   "game": "SF@LAC",
   "salary": 6300,
   "fppg": 4.4,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3042519",
   "name": "Aaron Jones Sr.",
   "pos": "RB",
   "team": "MIN",
   "opp": "DET",
   "game": "DET@MIN",
   "salary": 6200,
   "fppg": 10.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4832955",
   "name": "Emmett Johnson",
   "pos": "RB",
   "team": "KC",
   "opp": "NE",
   "game": "NE@KC",
   "salary": 6200,
   "fppg": 10.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4573398",
   "name": "Max Brosmer",
   "pos": "QB",
   "team": "MIN",
   "opp": "DET",
   "game": "DET@MIN",
   "salary": 6200,
   "fppg": 2.3,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4373678",
   "name": "Khalil Shakir",
   "pos": "WR",
   "team": "BUF",
   "opp": "CHI",
   "game": "CHI@BUF",
   "salary": 6100,
   "fppg": 9.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4612826",
   "name": "Ladd McConkey",
   "pos": "WR",
   "team": "LAC",
   "opp": "SF",
   "game": "SF@LAC",
   "salary": 6100,
   "fppg": 9.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4685382",
   "name": "Omarion Hampton",
   "pos": "RB",
   "team": "LAC",
   "opp": "SF",
   "game": "SF@LAC",
   "salary": 6100,
   "fppg": 10.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-14012",
   "name": "Andy Dalton",
   "pos": "QB",
   "team": "PHI",
   "opp": "SEA",
   "game": "SEA@PHI",
   "salary": 6000,
   "fppg": -0.3,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-4431465",
   "name": "Behren Morton",
   "pos": "QB",
   "team": "NE",
   "opp": "KC",
   "game": "NE@KC",
   "salary": 6000,
   "fppg": -0.3,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-3924327",
   "name": "Drew Lock",
   "pos": "QB",
   "team": "SEA",
   "opp": "PHI",
   "game": "SEA@PHI",
   "salary": 6000,
   "fppg": 15.6,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4040715",
   "name": "Jalen Hurts",
   "pos": "QB",
   "team": "PHI",
   "opp": "SEA",
   "game": "SEA@PHI",
   "salary": 6000,
   "fppg": 16.6,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4432734",
   "name": "Jalen Milroe",
   "pos": "QB",
   "team": "SEA",
   "opp": "PHI",
   "game": "SEA@PHI",
   "salary": 6000,
   "fppg": 0,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-3044720",
   "name": "Joshua Dobbs",
   "pos": "QB",
   "team": "DET",
   "opp": "MIN",
   "game": "DET@MIN",
   "salary": 6000,
   "fppg": 0,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4362887",
   "name": "Justin Fields",
   "pos": "QB",
   "team": "KC",
   "opp": "NE",
   "game": "NE@KC",
   "salary": 6000,
   "fppg": -0.6,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-3115293",
   "name": "Kyle Allen",
   "pos": "QB",
   "team": "BUF",
   "opp": "CHI",
   "game": "CHI@BUF",
   "salary": 6000,
   "fppg": -0.2,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-4887558",
   "name": "Emanuel Wilson",
   "pos": "RB",
   "team": "SEA",
   "opp": "PHI",
   "game": "SEA@PHI",
   "salary": 5900,
   "fppg": 9.3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3929630",
   "name": "Saquon Barkley",
   "pos": "RB",
   "team": "PHI",
   "opp": "SEA",
   "game": "SEA@PHI",
   "salary": 5900,
   "fppg": 9.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4360238",
   "name": "Dameon Pierce",
   "pos": "RB",
   "team": "CHI",
   "opp": "BUF",
   "game": "CHI@BUF",
   "salary": 5800,
   "fppg": 8.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4427095",
   "name": "DeMario Douglas",
   "pos": "WR",
   "team": "NE",
   "opp": "KC",
   "game": "NE@KC",
   "salary": 5800,
   "fppg": 8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3040151",
   "name": "George Kittle",
   "pos": "TE",
   "team": "SF",
   "opp": "LAC",
   "game": "SF@LAC",
   "salary": 5700,
   "fppg": 12.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4361529",
   "name": "Isiah Pacheco",
   "pos": "RB",
   "team": "DET",
   "opp": "MIN",
   "game": "DET@MIN",
   "salary": 5700,
   "fppg": 8.2,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4428331",
   "name": "Rashee Rice",
   "pos": "WR",
   "team": "KC",
   "opp": "NE",
   "game": "NE@KC",
   "salary": 5700,
   "fppg": 7.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4361432",
   "name": "Romeo Doubs",
   "pos": "WR",
   "team": "NE",
   "opp": "KC",
   "game": "NE@KC",
   "salary": 5700,
   "fppg": 7.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4360569",
   "name": "Jordan Mason",
   "pos": "RB",
   "team": "MIN",
   "opp": "DET",
   "game": "DET@MIN",
   "salary": 5600,
   "fppg": 7.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-2991662",
   "name": "Mack Hollins",
   "pos": "WR",
   "team": "NE",
   "opp": "KC",
   "game": "NE@KC",
   "salary": 5600,
   "fppg": 7.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-15847",
   "name": "Travis Kelce",
   "pos": "TE",
   "team": "KC",
   "opp": "NE",
   "game": "NE@KC",
   "salary": 5600,
   "fppg": 11.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4429205",
   "name": "Jordan Addison",
   "pos": "WR",
   "team": "MIN",
   "opp": "DET",
   "game": "DET@MIN",
   "salary": 5400,
   "fppg": 6.3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-2977187",
   "name": "Cooper Kupp",
   "pos": "WR",
   "team": "SEA",
   "opp": "PHI",
   "game": "SEA@PHI",
   "salary": 5300,
   "fppg": 5.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-2973405",
   "name": "Kalif Raymond",
   "pos": "WR",
   "team": "CHI",
   "opp": "BUF",
   "game": "CHI@BUF",
   "salary": 5300,
   "fppg": 5.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4635008",
   "name": "Keon Coleman",
   "pos": "WR",
   "team": "BUF",
   "opp": "CHI",
   "game": "CHI@BUF",
   "salary": 5300,
   "fppg": 5.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4870795",
   "name": "Makai Lemon",
   "pos": "WR",
   "team": "PHI",
   "opp": "SEA",
   "game": "SEA@PHI",
   "salary": 5300,
   "fppg": 6.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4429025",
   "name": "Quentin Johnston",
   "pos": "WR",
   "team": "LAC",
   "opp": "SF",
   "game": "SF@LAC",
   "salary": 5300,
   "fppg": 6.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4036133",
   "name": "T.J. Hockenson",
   "pos": "TE",
   "team": "MIN",
   "opp": "DET",
   "game": "DET@MIN",
   "salary": 5300,
   "fppg": 9.3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4686612",
   "name": "Tre' Harris",
   "pos": "WR",
   "team": "LAC",
   "opp": "SF",
   "game": "SF@LAC",
   "salary": 5300,
   "fppg": 5.7,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4385690",
   "name": "Dalton Kincaid",
   "pos": "TE",
   "team": "BUF",
   "opp": "CHI",
   "game": "CHI@BUF",
   "salary": 5200,
   "fppg": 8.3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4715355",
   "name": "Darius Cooper",
   "pos": "WR",
   "team": "PHI",
   "opp": "SEA",
   "game": "SEA@PHI",
   "salary": 5200,
   "fppg": 5.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4696044",
   "name": "Kaelon Black",
   "pos": "RB",
   "team": "SF",
   "opp": "LAC",
   "game": "SF@LAC",
   "salary": 5100,
   "fppg": 5.3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4430027",
   "name": "Sam LaPorta",
   "pos": "TE",
   "team": "DET",
   "opp": "MIN",
   "game": "DET@MIN",
   "salary": 5100,
   "fppg": 8.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4683062",
   "name": "Xavier Worthy",
   "pos": "WR",
   "team": "KC",
   "opp": "NE",
   "game": "NE@KC",
   "salary": 5100,
   "fppg": 5.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3121023",
   "name": "Dallas Goedert",
   "pos": "TE",
   "team": "PHI",
   "opp": "SEA",
   "game": "SEA@PHI",
   "salary": 5000,
   "fppg": 7.1,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4241555",
   "name": "Elijah Mitchell",
   "pos": "RB",
   "team": "PHI",
   "opp": "SEA",
   "game": "SEA@PHI",
   "salary": 5000,
   "fppg": 4.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3046439",
   "name": "Hunter Henry",
   "pos": "TE",
   "team": "NE",
   "opp": "KC",
   "game": "NE@KC",
   "salary": 5000,
   "fppg": 6.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4431466",
   "name": "Jordan Watkins",
   "pos": "WR",
   "team": "SF",
   "opp": "LAC",
   "game": "SF@LAC",
   "salary": 5000,
   "fppg": 4.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4430968",
   "name": "Kimani Vidal",
   "pos": "RB",
   "team": "LAC",
   "opp": "SF",
   "game": "SF@LAC",
   "salary": 5000,
   "fppg": 4.8,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4723086",
   "name": "Colston Loveland",
   "pos": "TE",
   "team": "CHI",
   "opp": "BUF",
   "game": "CHI@BUF",
   "salary": 4900,
   "fppg": 6.7,
   "inj": "O",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-3915411",
   "name": "Ty Johnson",
   "pos": "RB",
   "team": "BUF",
   "opp": "CHI",
   "game": "CHI@BUF",
   "salary": 4900,
   "fppg": 4.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4576297",
   "name": "AJ Barner",
   "pos": "TE",
   "team": "SEA",
   "opp": "PHI",
   "game": "SEA@PHI",
   "salary": 4800,
   "fppg": 5.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4695193",
   "name": "Efton Chism III",
   "pos": "WR",
   "team": "NE",
   "opp": "KC",
   "game": "NE@KC",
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
   "opp": "KC",
   "game": "NE@KC",
   "salary": 4800,
   "fppg": 5.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-5123663",
   "name": "Isaac TeSlaa",
   "pos": "WR",
   "team": "DET",
   "opp": "MIN",
   "game": "DET@MIN",
   "salary": 4800,
   "fppg": 3.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4596334",
   "name": "Keaton Mitchell",
   "pos": "RB",
   "team": "LAC",
   "opp": "SF",
   "game": "SF@LAC",
   "salary": 4800,
   "fppg": 3.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4032473",
   "name": "Rashid Shaheed",
   "pos": "WR",
   "team": "SEA",
   "opp": "PHI",
   "game": "SEA@PHI",
   "salary": 4800,
   "fppg": 3.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4912218",
   "name": "Cyrus Allen",
   "pos": "WR",
   "team": "KC",
   "opp": "NE",
   "game": "NE@KC",
   "salary": 4700,
   "fppg": 3.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3043116",
   "name": "Demarcus Robinson",
   "pos": "WR",
   "team": "SF",
   "opp": "LAC",
   "game": "SF@LAC",
   "salary": 4700,
   "fppg": 3.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-15818",
   "name": "Keenan Allen",
   "pos": "WR",
   "team": "SF",
   "opp": "LAC",
   "game": "SF@LAC",
   "salary": 4700,
   "fppg": 3.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4243315",
   "name": "Salvon Ahmed",
   "pos": "RB",
   "team": "CHI",
   "opp": "BUF",
   "game": "CHI@BUF",
   "salary": 4700,
   "fppg": 3.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4912274",
   "name": "Sione Vaki",
   "pos": "RB",
   "team": "DET",
   "opp": "MIN",
   "game": "DET@MIN",
   "salary": 4700,
   "fppg": 3.3,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4429013",
   "name": "Tank Bigsby",
   "pos": "RB",
   "team": "PHI",
   "opp": "SEA",
   "game": "SEA@PHI",
   "salary": 4700,
   "fppg": 3.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-16731",
   "name": "Brandin Cooks",
   "pos": "WR",
   "team": "SF",
   "opp": "LAC",
   "game": "SF@LAC",
   "salary": 4600,
   "fppg": 2.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4431431",
   "name": "Corey Kiner",
   "pos": "RB",
   "team": "NE",
   "opp": "KC",
   "game": "NE@KC",
   "salary": 4600,
   "fppg": 3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4241372",
   "name": "Hollywood Brown",
   "pos": "WR",
   "team": "PHI",
   "opp": "SEA",
   "game": "SEA@PHI",
   "salary": 4600,
   "fppg": 2.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4688813",
   "name": "Josh Downs",
   "pos": "WR",
   "team": "KC",
   "opp": "NE",
   "game": "NE@KC",
   "salary": 4600,
   "fppg": 2.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-16002",
   "name": "Kyle Juszczyk",
   "pos": "RB",
   "team": "SF",
   "opp": "LAC",
   "game": "SF@LAC",
   "salary": 4600,
   "fppg": 2.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4613202",
   "name": "Kyle Williams",
   "pos": "WR",
   "team": "NE",
   "opp": "KC",
   "game": "NE@KC",
   "salary": 4600,
   "fppg": 2.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-DEF-MIN",
   "name": "Minnesota Vikings",
   "pos": "D",
   "team": "MIN",
   "opp": "DET",
   "game": "DET@MIN",
   "salary": 4600,
   "fppg": 10.5,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4431545",
   "name": "Will Shipley",
   "pos": "RB",
   "team": "PHI",
   "opp": "SEA",
   "game": "SEA@PHI",
   "salary": 4600,
   "fppg": 2.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4430656",
   "name": "Myles Price",
   "pos": "WR",
   "team": "MIN",
   "opp": "DET",
   "game": "DET@MIN",
   "salary": 4500,
   "fppg": 2,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4240472",
   "name": "Noah Gray",
   "pos": "TE",
   "team": "KC",
   "opp": "NE",
   "game": "NE@KC",
   "salary": 4500,
   "fppg": 3.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4595342",
   "name": "Oronde Gadsden",
   "pos": "TE",
   "team": "LAC",
   "opp": "SF",
   "game": "SF@LAC",
   "salary": 4500,
   "fppg": 3.3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4426386",
   "name": "Roschon Johnson",
   "pos": "RB",
   "team": "CHI",
   "opp": "BUF",
   "game": "CHI@BUF",
   "salary": 4500,
   "fppg": 2.3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4565185",
   "name": "Tai Felton",
   "pos": "WR",
   "team": "MIN",
   "opp": "DET",
   "game": "DET@MIN",
   "salary": 4500,
   "fppg": 2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4597703",
   "name": "Tory Horton",
   "pos": "WR",
   "team": "SEA",
   "opp": "PHI",
   "game": "SEA@PHI",
   "salary": 4500,
   "fppg": 2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4241476",
   "name": "Tyrell Shavers",
   "pos": "WR",
   "team": "BUF",
   "opp": "CHI",
   "game": "CHI@BUF",
   "salary": 4500,
   "fppg": 2.3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4869748",
   "name": "Zavion Thomas",
   "pos": "WR",
   "team": "CHI",
   "opp": "BUF",
   "game": "CHI@BUF",
   "salary": 4500,
   "fppg": 2.3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-5093923",
   "name": "Andrew Armstrong",
   "pos": "WR",
   "team": "KC",
   "opp": "NE",
   "game": "NE@KC",
   "salary": 4400,
   "fppg": 1.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3123076",
   "name": "David Njoku",
   "pos": "TE",
   "team": "LAC",
   "opp": "SF",
   "game": "SF@LAC",
   "salary": 4400,
   "fppg": 3.2,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3886598",
   "name": "Jauan Jennings",
   "pos": "WR",
   "team": "MIN",
   "opp": "DET",
   "game": "DET@MIN",
   "salary": 4400,
   "fppg": 1.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4698253",
   "name": "Lan Larison",
   "pos": "RB",
   "team": "NE",
   "opp": "KC",
   "game": "NE@KC",
   "salary": 4400,
   "fppg": 1.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-DEF-SEA",
   "name": "Seattle Seahawks",
   "pos": "D",
   "team": "SEA",
   "opp": "PHI",
   "game": "SEA@PHI",
   "salary": 4400,
   "fppg": 9,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4241263",
   "name": "Charlie Kolar",
   "pos": "TE",
   "team": "LAC",
   "opp": "SF",
   "game": "SF@LAC",
   "salary": 4300,
   "fppg": 2.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3930086",
   "name": "Dawson Knox",
   "pos": "TE",
   "team": "BUF",
   "opp": "CHI",
   "game": "CHI@BUF",
   "salary": 4300,
   "fppg": 2.3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4430870",
   "name": "KeAndre Lambert-Smith",
   "pos": "WR",
   "team": "LAC",
   "opp": "SF",
   "game": "SF@LAC",
   "salary": 4300,
   "fppg": 1.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3047876",
   "name": "KhaDarel Hodge",
   "pos": "WR",
   "team": "SF",
   "opp": "LAC",
   "game": "SF@LAC",
   "salary": 4300,
   "fppg": 1.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-DEF-SF",
   "name": "San Francisco 49ers",
   "pos": "D",
   "team": "SF",
   "opp": "LAC",
   "game": "SF@LAC",
   "salary": 4300,
   "fppg": 8.2,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4433959",
   "name": "Ben Yurosek",
   "pos": "TE",
   "team": "MIN",
   "opp": "DET",
   "game": "DET@MIN",
   "salary": 4200,
   "fppg": 1.3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-DEF-CHI",
   "name": "Chicago Bears",
   "pos": "D",
   "team": "CHI",
   "opp": "BUF",
   "game": "CHI@BUF",
   "salary": 4200,
   "fppg": 8,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4240631",
   "name": "DeeJay Dallas",
   "pos": "RB",
   "team": "MIN",
   "opp": "DET",
   "game": "DET@MIN",
   "salary": 4200,
   "fppg": 0.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4362477",
   "name": "Derius Davis",
   "pos": "WR",
   "team": "LAC",
   "opp": "SF",
   "game": "SF@LAC",
   "salary": 4200,
   "fppg": 0.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4431574",
   "name": "Eli Stowers",
   "pos": "TE",
   "team": "PHI",
   "opp": "SEA",
   "game": "SEA@PHI",
   "salary": 4200,
   "fppg": 1.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4372414",
   "name": "Elijah Moore",
   "pos": "WR",
   "team": "PHI",
   "opp": "SEA",
   "game": "SEA@PHI",
   "salary": 4200,
   "fppg": 1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4708049",
   "name": "Gavin Bartholomew",
   "pos": "TE",
   "team": "MIN",
   "opp": "DET",
   "game": "DET@MIN",
   "salary": 4200,
   "fppg": 1.7,
   "inj": "O",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4428396",
   "name": "Hayden Rucci",
   "pos": "TE",
   "team": "PHI",
   "opp": "SEA",
   "game": "SEA@PHI",
   "salary": 4200,
   "fppg": 1.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4575665",
   "name": "Jacob Cowing",
   "pos": "WR",
   "team": "SF",
   "opp": "LAC",
   "game": "SF@LAC",
   "salary": 4200,
   "fppg": 0.6,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4360637",
   "name": "Jeshaun Jones",
   "pos": "WR",
   "team": "MIN",
   "opp": "DET",
   "game": "DET@MIN",
   "salary": 4200,
   "fppg": 0.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3118892",
   "name": "Justin Watson",
   "pos": "WR",
   "team": "KC",
   "opp": "NE",
   "game": "NE@KC",
   "salary": 4200,
   "fppg": 0.6,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4040612",
   "name": "Luke Farrell",
   "pos": "TE",
   "team": "SF",
   "opp": "LAC",
   "game": "SF@LAC",
   "salary": 4200,
   "fppg": 1.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3051738",
   "name": "Marquez Valdes-Scantling",
   "pos": "WR",
   "team": "LAC",
   "opp": "SF",
   "game": "SF@LAC",
   "salary": 4200,
   "fppg": 0.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4429501",
   "name": "Ray Davis",
   "pos": "RB",
   "team": "BUF",
   "opp": "CHI",
   "game": "CHI@BUF",
   "salary": 4200,
   "fppg": 1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4685504",
   "name": "Sam Roush",
   "pos": "TE",
   "team": "CHI",
   "opp": "BUF",
   "game": "CHI@BUF",
   "salary": 4200,
   "fppg": 1.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4426535",
   "name": "Theo Wease Jr.",
   "pos": "WR",
   "team": "LAC",
   "opp": "SF",
   "game": "SF@LAC",
   "salary": 4200,
   "fppg": 1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-15835",
   "name": "Zach Ertz",
   "pos": "TE",
   "team": "PHI",
   "opp": "SEA",
   "game": "SEA@PHI",
   "salary": 4200,
   "fppg": 1.3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4239934",
   "name": "AJ Dillon",
   "pos": "RB",
   "team": "PHI",
   "opp": "SEA",
   "game": "SEA@PHI",
   "salary": 4100,
   "fppg": 0.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4243176",
   "name": "Brady Russell",
   "pos": "RB",
   "team": "SEA",
   "opp": "PHI",
   "game": "SEA@PHI",
   "salary": 4100,
   "fppg": 0.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3926231",
   "name": "Britain Covey",
   "pos": "WR",
   "team": "PHI",
   "opp": "SEA",
   "game": "SEA@PHI",
   "salary": 4100,
   "fppg": 0.3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4242392",
   "name": "Brock Wright",
   "pos": "TE",
   "team": "DET",
   "opp": "MIN",
   "game": "DET@MIN",
   "salary": 4100,
   "fppg": 1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4714365",
   "name": "Carson Steele",
   "pos": "RB",
   "team": "PHI",
   "opp": "SEA",
   "game": "SEA@PHI",
   "salary": 4100,
   "fppg": 0.5,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-2975863",
   "name": "Eric Saubert",
   "pos": "TE",
   "team": "SEA",
   "opp": "PHI",
   "game": "SEA@PHI",
   "salary": 4100,
   "fppg": 0.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4429805",
   "name": "Frank Gore Jr.",
   "pos": "RB",
   "team": "BUF",
   "opp": "CHI",
   "game": "CHI@BUF",
   "salary": 4100,
   "fppg": 0.2,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4602788",
   "name": "Jackson Meeks",
   "pos": "WR",
   "team": "DET",
   "opp": "MIN",
   "game": "DET@MIN",
   "salary": 4100,
   "fppg": 0.3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4383429",
   "name": "Jacob Saylors",
   "pos": "RB",
   "team": "DET",
   "opp": "MIN",
   "game": "DET@MIN",
   "salary": 4100,
   "fppg": 0.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-5160110",
   "name": "Jahdae Walker",
   "pos": "WR",
   "team": "CHI",
   "opp": "BUF",
   "game": "CHI@BUF",
   "salary": 4100,
   "fppg": 0.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4431196",
   "name": "Jake Briningstool",
   "pos": "TE",
   "team": "KC",
   "opp": "NE",
   "game": "NE@KC",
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
   "opp": "NE",
   "game": "NE@KC",
   "salary": 4100,
   "fppg": 0.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3052096",
   "name": "Johnny Mundt",
   "pos": "TE",
   "team": "PHI",
   "opp": "SEA",
   "game": "SEA@PHI",
   "salary": 4100,
   "fppg": 0.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4685397",
   "name": "Jordan James",
   "pos": "RB",
   "team": "SF",
   "opp": "LAC",
   "game": "SF@LAC",
   "salary": 4100,
   "fppg": 0.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-DEF-KC",
   "name": "Kansas City Chiefs",
   "pos": "D",
   "team": "KC",
   "opp": "NE",
   "game": "NE@KC",
   "salary": 4100,
   "fppg": 7.2,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4688552",
   "name": "Keleki Latu",
   "pos": "TE",
   "team": "BUF",
   "opp": "CHI",
   "game": "CHI@BUF",
   "salary": 4100,
   "fppg": 1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4605841",
   "name": "Nate Carter",
   "pos": "RB",
   "team": "KC",
   "opp": "NE",
   "game": "NE@KC",
   "salary": 4100,
   "fppg": 0.3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4039505",
   "name": "Reggie Gilliam",
   "pos": "RB",
   "team": "NE",
   "opp": "KC",
   "game": "NE@KC",
   "salary": 4100,
   "fppg": 0.3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3948283",
   "name": "Stephen Carlson",
   "pos": "TE",
   "team": "CHI",
   "opp": "BUF",
   "game": "CHI@BUF",
   "salary": 4100,
   "fppg": 1,
   "inj": "O",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4245144",
   "name": "Tay Martin",
   "pos": "WR",
   "team": "DET",
   "opp": "MIN",
   "game": "DET@MIN",
   "salary": 4100,
   "fppg": 0.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3915486",
   "name": "Tyler Conklin",
   "pos": "TE",
   "team": "DET",
   "opp": "MIN",
   "game": "DET@MIN",
   "salary": 4100,
   "fppg": 0.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4035693",
   "name": "Velus Jones Jr.",
   "pos": "RB",
   "team": "SEA",
   "opp": "PHI",
   "game": "SEA@PHI",
   "salary": 4100,
   "fppg": 0.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4047646",
   "name": "A.J. Brown",
   "pos": "WR",
   "team": "NE",
   "opp": "KC",
   "game": "NE@KC",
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
   "opp": "SF",
   "game": "SF@LAC",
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
   "opp": "NE",
   "game": "NE@KC",
   "salary": 4000,
   "fppg": 0.2,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4360290",
   "name": "Brayden Willis",
   "pos": "TE",
   "team": "SF",
   "opp": "LAC",
   "game": "SF@LAC",
   "salary": 4000,
   "fppg": 0,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-4685553",
   "name": "Brenen Thompson",
   "pos": "WR",
   "team": "LAC",
   "opp": "SF",
   "game": "SF@LAC",
   "salary": 4000,
   "fppg": 0.9,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-DEF-BUF",
   "name": "Buffalo Bills",
   "pos": "D",
   "team": "BUF",
   "opp": "CHI",
   "game": "CHI@BUF",
   "salary": 4000,
   "fppg": 5.9,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4241983",
   "name": "Cody White",
   "pos": "WR",
   "team": "MIN",
   "opp": "DET",
   "game": "DET@MIN",
   "salary": 4000,
   "fppg": 0,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4258595",
   "name": "Cole Kmet",
   "pos": "TE",
   "team": "CHI",
   "opp": "BUF",
   "game": "CHI@BUF",
   "salary": 4000,
   "fppg": 2.8,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-2580216",
   "name": "DeAndre Carter",
   "pos": "WR",
   "team": "DET",
   "opp": "MIN",
   "game": "DET@MIN",
   "salary": 4000,
   "fppg": 0.1,
   "inj": "Q",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-4832846",
   "name": "Demond Claiborne",
   "pos": "RB",
   "team": "MIN",
   "opp": "DET",
   "game": "DET@MIN",
   "salary": 4000,
   "fppg": 0.8,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-DEF-DET",
   "name": "Detroit Lions",
   "pos": "D",
   "team": "DET",
   "opp": "MIN",
   "game": "DET@MIN",
   "salary": 4000,
   "fppg": 5.9,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4428850",
   "name": "Dontayvion Wicks",
   "pos": "WR",
   "team": "PHI",
   "opp": "SEA",
   "game": "SEA@PHI",
   "salary": 4000,
   "fppg": 7.3,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4678006",
   "name": "Elijah Arroyo",
   "pos": "TE",
   "team": "SEA",
   "opp": "PHI",
   "game": "SEA@PHI",
   "salary": 4000,
   "fppg": 0.4,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4429835",
   "name": "George Holani",
   "pos": "RB",
   "team": "SEA",
   "opp": "PHI",
   "game": "SEA@PHI",
   "salary": 4000,
   "fppg": 3.1,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4241374",
   "name": "Grant Calcaterra",
   "pos": "TE",
   "team": "PHI",
   "opp": "SEA",
   "game": "SEA@PHI",
   "salary": 4000,
   "fppg": 0.2,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-4037235",
   "name": "Greg Dortch",
   "pos": "WR",
   "team": "BUF",
   "opp": "CHI",
   "game": "CHI@BUF",
   "salary": 4000,
   "fppg": 0.1,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-4573699",
   "name": "Jackson Hawes",
   "pos": "TE",
   "team": "BUF",
   "opp": "CHI",
   "game": "CHI@BUF",
   "salary": 4000,
   "fppg": 0.2,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-4685512",
   "name": "Jadarian Price",
   "pos": "RB",
   "team": "SEA",
   "opp": "PHI",
   "game": "SEA@PHI",
   "salary": 4000,
   "fppg": 5.9,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-5082630",
   "name": "Jalen Royals",
   "pos": "WR",
   "team": "KC",
   "opp": "NE",
   "game": "NE@KC",
   "salary": 4000,
   "fppg": 1.6,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4685279",
   "name": "Jaydon Blue",
   "pos": "RB",
   "team": "PHI",
   "opp": "SEA",
   "game": "SEA@PHI",
   "salary": 4000,
   "fppg": -0.1,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-3921690",
   "name": "Josh Oliver",
   "pos": "TE",
   "team": "MIN",
   "opp": "DET",
   "game": "DET@MIN",
   "salary": 4000,
   "fppg": 2,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4242433",
   "name": "Joshua Palmer",
   "pos": "WR",
   "team": "BUF",
   "opp": "CHI",
   "game": "CHI@BUF",
   "salary": 4000,
   "fppg": 4.3,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-5065495",
   "name": "Kaden Davis",
   "pos": "WR",
   "team": "CHI",
   "opp": "BUF",
   "game": "CHI@BUF",
   "salary": 4000,
   "fppg": 0,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4878695",
   "name": "Max Bredeson",
   "pos": "RB",
   "team": "MIN",
   "opp": "DET",
   "game": "DET@MIN",
   "salary": 4000,
   "fppg": 0,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-DEF-NE",
   "name": "New England Patriots",
   "pos": "D",
   "team": "NE",
   "opp": "KC",
   "game": "NE@KC",
   "salary": 4000,
   "fppg": 6.2,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4569547",
   "name": "Nick Kallerup",
   "pos": "TE",
   "team": "SEA",
   "opp": "PHI",
   "game": "SEA@PHI",
   "salary": 4000,
   "fppg": 0,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-4372716",
   "name": "Nikko Remigio",
   "pos": "WR",
   "team": "KC",
   "opp": "NE",
   "game": "NE@KC",
   "salary": 4000,
   "fppg": -0.2,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-4379769",
   "name": "Qadir Ismail",
   "pos": "TE",
   "team": "CHI",
   "opp": "BUF",
   "game": "CHI@BUF",
   "salary": 4000,
   "fppg": 0,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4683153",
   "name": "Skyler Bell",
   "pos": "WR",
   "team": "BUF",
   "opp": "CHI",
   "game": "CHI@BUF",
   "salary": 4000,
   "fppg": 0,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-3126997",
   "name": "Tom Kennedy",
   "pos": "WR",
   "team": "DET",
   "opp": "MIN",
   "game": "DET@MIN",
   "salary": 4000,
   "fppg": 0,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4432710",
   "name": "TreVeyon Henderson",
   "pos": "RB",
   "team": "NE",
   "opp": "KC",
   "game": "NE@KC",
   "salary": 4000,
   "fppg": 5.2,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4362921",
   "name": "Tyquan Thornton",
   "pos": "WR",
   "team": "KC",
   "opp": "NE",
   "game": "NE@KC",
   "salary": 4000,
   "fppg": 10.6,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-DEF-LAC",
   "name": "Los Angeles Chargers",
   "pos": "D",
   "team": "LAC",
   "opp": "SF",
   "game": "SF@LAC",
   "salary": 3800,
   "fppg": 4.5,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-DEF-PHI",
   "name": "Philadelphia Eagles",
   "pos": "D",
   "team": "PHI",
   "opp": "SEA",
   "game": "SEA@PHI",
   "salary": 3700,
   "fppg": 3.8,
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
  }
 ],
 "EXT-3924327": [
  {
   "week": 1,
   "pts": 12.78,
   "opp": "NE"
  },
  {
   "week": 2,
   "pts": 21.4,
   "opp": "ARI"
  },
  {
   "week": 9,
   "pts": 12.6,
   "opp": "ARI"
  },
  {
   "week": 10,
   "pts": 15.6,
   "opp": "LV"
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
 "EXT-3912547": [
  {
   "week": 1,
   "pts": 0.52,
   "opp": "NE"
  },
  {
   "week": 3,
   "pts": 32.66,
   "opp": "WSH"
  },
  {
   "week": 4,
   "pts": 14.32,
   "opp": "LAC"
  },
  {
   "week": 5,
   "pts": 10.3,
   "opp": "SF"
  },
  {
   "week": 6,
   "pts": 13.02,
   "opp": "DEN"
  },
  {
   "week": 7,
   "pts": 14.98,
   "opp": "KC"
  },
  {
   "week": 8,
   "pts": 18.52,
   "opp": "CHI"
  },
  {
   "week": 12,
   "pts": 17.04,
   "opp": "SF"
  },
  {
   "week": 13,
   "pts": 6.28,
   "opp": "DAL"
  },
  {
   "week": 14,
   "pts": 29.36,
   "opp": "NYG"
  }
 ],
 "EXT-4685512": [
  {
   "week": 1,
   "pts": 6.8,
   "opp": "NE"
  },
  {
   "week": 2,
   "pts": 4.5,
   "opp": "ARI"
  },
  {
   "week": 3,
   "pts": 0.7,
   "opp": "WSH"
  },
  {
   "week": 8,
   "pts": 4.7,
   "opp": "CHI"
  },
  {
   "week": 9,
   "pts": 9.8,
   "opp": "ARI"
  },
  {
   "week": 10,
   "pts": 10.9,
   "opp": "LV"
  },
  {
   "week": 12,
   "pts": 3.9,
   "opp": "SF"
  }
 ],
 "EXT-4429835": [
  {
   "week": 1,
   "pts": 2.9,
   "opp": "NE"
  },
  {
   "week": 2,
   "pts": 2,
   "opp": "ARI"
  },
  {
   "week": 3,
   "pts": 8.3,
   "opp": "WSH"
  },
  {
   "week": 4,
   "pts": 2.5,
   "opp": "LAC"
  },
  {
   "week": 5,
   "pts": 3.1,
   "opp": "SF"
  },
  {
   "week": 6,
   "pts": 8,
   "opp": "DEN"
  },
  {
   "week": 7,
   "pts": 2.8,
   "opp": "KC"
  },
  {
   "week": 8,
   "pts": 0.9,
   "opp": "CHI"
  }
 ],
 "EXT-4430878": [
  {
   "week": 1,
   "pts": 25.2,
   "opp": "NE"
  },
  {
   "week": 2,
   "pts": 41,
   "opp": "ARI"
  },
  {
   "week": 3,
   "pts": 33.36,
   "opp": "WSH"
  },
  {
   "week": 4,
   "pts": 10.1,
   "opp": "LAC"
  },
  {
   "week": 5,
   "pts": 23.3,
   "opp": "SF"
  },
  {
   "week": 6,
   "pts": 22.4,
   "opp": "DEN"
  },
  {
   "week": 7,
   "pts": 29.8,
   "opp": "KC"
  },
  {
   "week": 8,
   "pts": 23.8,
   "opp": "CHI"
  },
  {
   "week": 9,
   "pts": 8.6,
   "opp": "ARI"
  },
  {
   "week": 10,
   "pts": 30.1,
   "opp": "LV"
  },
  {
   "week": 12,
   "pts": 26.3,
   "opp": "SF"
  },
  {
   "week": 13,
   "pts": 4.2,
   "opp": "DAL"
  },
  {
   "week": 14,
   "pts": 41.6,
   "opp": "NYG"
  }
 ],
 "EXT-4887558": [
  {
   "week": 1,
   "pts": 0.3,
   "opp": "NE"
  },
  {
   "week": 2,
   "pts": 9.2,
   "opp": "ARI"
  },
  {
   "week": 3,
   "pts": 1.4,
   "opp": "WSH"
  },
  {
   "week": 4,
   "pts": 25.5,
   "opp": "LAC"
  },
  {
   "week": 5,
   "pts": 12.2,
   "opp": "SF"
  },
  {
   "week": 6,
   "pts": 5.2,
   "opp": "DEN"
  },
  {
   "week": 7,
   "pts": 21,
   "opp": "KC"
  },
  {
   "week": 13,
   "pts": 10.7,
   "opp": "DAL"
  },
  {
   "week": 14,
   "pts": 7.2,
   "opp": "NYG"
  }
 ],
 "EXT-2977187": [
  {
   "week": 1,
   "pts": 4.5,
   "opp": "NE"
  },
  {
   "week": 2,
   "pts": 3,
   "opp": "ARI"
  },
  {
   "week": 3,
   "pts": 12.6,
   "opp": "WSH"
  },
  {
   "week": 4,
   "pts": 1.8,
   "opp": "LAC"
  },
  {
   "week": 5,
   "pts": 2.5,
   "opp": "SF"
  },
  {
   "week": 6,
   "pts": 7.5,
   "opp": "DEN"
  },
  {
   "week": 7,
   "pts": 3,
   "opp": "KC"
  },
  {
   "week": 8,
   "pts": 7.2,
   "opp": "CHI"
  },
  {
   "week": 9,
   "pts": 4.7,
   "opp": "ARI"
  },
  {
   "week": 10,
   "pts": 9.9,
   "opp": "LV"
  },
  {
   "week": 12,
   "pts": 11.8,
   "opp": "SF"
  },
  {
   "week": 13,
   "pts": 1.7,
   "opp": "DAL"
  },
  {
   "week": 14,
   "pts": 6.7,
   "opp": "NYG"
  }
 ],
 "EXT-4243176": [
  {
   "week": 1,
   "pts": 3,
   "opp": "NE"
  },
  {
   "week": 3,
   "pts": 2.5,
   "opp": "WSH"
  }
 ],
 "EXT-4576297": [
  {
   "week": 1,
   "pts": 2.3,
   "opp": "NE"
  },
  {
   "week": 2,
   "pts": 7.4,
   "opp": "ARI"
  },
  {
   "week": 3,
   "pts": 9.4,
   "opp": "WSH"
  },
  {
   "week": 4,
   "pts": 1.7,
   "opp": "LAC"
  },
  {
   "week": 5,
   "pts": 3.5,
   "opp": "SF"
  },
  {
   "week": 6,
   "pts": 3.1,
   "opp": "DEN"
  },
  {
   "week": 7,
   "pts": 6.6,
   "opp": "KC"
  },
  {
   "week": 8,
   "pts": 3.3,
   "opp": "CHI"
  },
  {
   "week": 9,
   "pts": 14,
   "opp": "ARI"
  },
  {
   "week": 10,
   "pts": 3.4,
   "opp": "LV"
  },
  {
   "week": 12,
   "pts": 3.6,
   "opp": "SF"
  },
  {
   "week": 13,
   "pts": 16.1,
   "opp": "DAL"
  },
  {
   "week": 14,
   "pts": 1.5,
   "opp": "NYG"
  }
 ],
 "EXT-4361741": [
  {
   "week": 1,
   "pts": 22.1,
   "opp": "LAR"
  },
  {
   "week": 2,
   "pts": 28.48,
   "opp": "MIA"
  },
  {
   "week": 3,
   "pts": 31.28,
   "opp": "ARI"
  },
  {
   "week": 4,
   "pts": 19.62,
   "opp": "DEN"
  },
  {
   "week": 5,
   "pts": 17.16,
   "opp": "SEA"
  },
  {
   "week": 6,
   "pts": 17.36,
   "opp": "WSH"
  },
  {
   "week": 7,
   "pts": 14.02,
   "opp": "ATL"
  },
  {
   "week": 9,
   "pts": 26.28,
   "opp": "LV"
  },
  {
   "week": 10,
   "pts": 34.66,
   "opp": "DAL"
  },
  {
   "week": 11,
   "pts": 22.2,
   "opp": "MIN"
  },
  {
   "week": 13,
   "pts": 32.32,
   "opp": "NYG"
  },
  {
   "week": 14,
   "pts": 19.48,
   "opp": "LAR"
  }
 ],
 "EXT-4032473": [
  {
   "week": 1,
   "pts": 0.9,
   "opp": "NE"
  },
  {
   "week": 2,
   "pts": 5.4,
   "opp": "ARI"
  },
  {
   "week": 3,
   "pts": 2.4,
   "opp": "WSH"
  },
  {
   "week": 4,
   "pts": 11.8,
   "opp": "LAC"
  },
  {
   "week": 5,
   "pts": 3.3,
   "opp": "SF"
  },
  {
   "week": 6,
   "pts": 9.3,
   "opp": "DEN"
  },
  {
   "week": 7,
   "pts": 1.1,
   "opp": "KC"
  },
  {
   "week": 10,
   "pts": 1.3,
   "opp": "LV"
  },
  {
   "week": 12,
   "pts": 0,
   "opp": "SF"
  },
  {
   "week": 13,
   "pts": 3.2,
   "opp": "DAL"
  },
  {
   "week": 14,
   "pts": 2.7,
   "opp": "NYG"
  }
 ],
 "EXT-3117251": [
  {
   "week": 1,
   "pts": 11.3,
   "opp": "LAR"
  },
  {
   "week": 2,
   "pts": 20.6,
   "opp": "MIA"
  },
  {
   "week": 3,
   "pts": 19.6,
   "opp": "ARI"
  },
  {
   "week": 4,
   "pts": 14.5,
   "opp": "DEN"
  },
  {
   "week": 5,
   "pts": 15.8,
   "opp": "SEA"
  },
  {
   "week": 6,
   "pts": 26.2,
   "opp": "WSH"
  },
  {
   "week": 7,
   "pts": 19,
   "opp": "ATL"
  },
  {
   "week": 9,
   "pts": 21.7,
   "opp": "LV"
  },
  {
   "week": 10,
   "pts": 47.3,
   "opp": "DAL"
  },
  {
   "week": 11,
   "pts": 13.2,
   "opp": "MIN"
  },
  {
   "week": 12,
   "pts": 16.6,
   "opp": "SEA"
  },
  {
   "week": 13,
   "pts": 22.3,
   "opp": "NYG"
  },
  {
   "week": 14,
   "pts": 12.1,
   "opp": "LAR"
  }
 ],
 "EXT-3126486": [
  {
   "week": 1,
   "pts": 15,
   "opp": "LAR"
  },
  {
   "week": 2,
   "pts": 5,
   "opp": "MIA"
  },
  {
   "week": 3,
   "pts": 15.4,
   "opp": "ARI"
  },
  {
   "week": 4,
   "pts": 15.5,
   "opp": "DEN"
  },
  {
   "week": 5,
   "pts": 1.5,
   "opp": "SEA"
  },
  {
   "week": 10,
   "pts": 24.4,
   "opp": "DAL"
  },
  {
   "week": 11,
   "pts": 6.2,
   "opp": "MIN"
  },
  {
   "week": 12,
   "pts": 13.9,
   "opp": "SEA"
  },
  {
   "week": 14,
   "pts": 11.2,
   "opp": "LAR"
  }
 ],
 "EXT-4696044": [
  {
   "week": 1,
   "pts": 7.5,
   "opp": "LAR"
  },
  {
   "week": 2,
   "pts": 2.5,
   "opp": "MIA"
  },
  {
   "week": 3,
   "pts": 1.7,
   "opp": "ARI"
  },
  {
   "week": 4,
   "pts": 1.3,
   "opp": "DEN"
  },
  {
   "week": 5,
   "pts": 1.6,
   "opp": "SEA"
  },
  {
   "week": 6,
   "pts": 4.2,
   "opp": "WSH"
  },
  {
   "week": 7,
   "pts": 10.4,
   "opp": "ATL"
  },
  {
   "week": 9,
   "pts": 7,
   "opp": "LV"
  },
  {
   "week": 10,
   "pts": 13.6,
   "opp": "DAL"
  },
  {
   "week": 11,
   "pts": 2,
   "opp": "MIN"
  },
  {
   "week": 12,
   "pts": 0.6,
   "opp": "SEA"
  },
  {
   "week": 13,
   "pts": 3.6,
   "opp": "NYG"
  },
  {
   "week": 14,
   "pts": 12.5,
   "opp": "LAR"
  }
 ],
 "EXT-16737": [
  {
   "week": 1,
   "pts": 13.9,
   "opp": "LAR"
  },
  {
   "week": 2,
   "pts": 6.9,
   "opp": "MIA"
  },
  {
   "week": 3,
   "pts": 10.9,
   "opp": "ARI"
  },
  {
   "week": 4,
   "pts": 10.1,
   "opp": "DEN"
  },
  {
   "week": 5,
   "pts": 25.8,
   "opp": "SEA"
  },
  {
   "week": 6,
   "pts": 10.9,
   "opp": "WSH"
  },
  {
   "week": 11,
   "pts": 22.9,
   "opp": "MIN"
  },
  {
   "week": 12,
   "pts": 4.9,
   "opp": "SEA"
  },
  {
   "week": 13,
   "pts": 7.4,
   "opp": "NYG"
  },
  {
   "week": 14,
   "pts": 2.3,
   "opp": "LAR"
  }
 ],
 "EXT-3043116": [
  {
   "week": 1,
   "pts": 12,
   "opp": "LAR"
  },
  {
   "week": 2,
   "pts": 4.9,
   "opp": "MIA"
  },
  {
   "week": 9,
   "pts": 3.7,
   "opp": "LV"
  },
  {
   "week": 14,
   "pts": 2.1,
   "opp": "LAR"
  }
 ],
 "EXT-3040151": [
  {
   "week": 1,
   "pts": 2.2,
   "opp": "LAR"
  },
  {
   "week": 2,
   "pts": 16,
   "opp": "MIA"
  },
  {
   "week": 3,
   "pts": 23.2,
   "opp": "ARI"
  },
  {
   "week": 4,
   "pts": 15,
   "opp": "DEN"
  },
  {
   "week": 5,
   "pts": 4.9,
   "opp": "SEA"
  },
  {
   "week": 6,
   "pts": 15.4,
   "opp": "WSH"
  },
  {
   "week": 7,
   "pts": 10.8,
   "opp": "ATL"
  },
  {
   "week": 9,
   "pts": 7.8,
   "opp": "LV"
  },
  {
   "week": 10,
   "pts": 10.4,
   "opp": "DAL"
  },
  {
   "week": 11,
   "pts": 16.9,
   "opp": "MIN"
  },
  {
   "week": 12,
   "pts": 12.5,
   "opp": "SEA"
  },
  {
   "week": 13,
   "pts": 13.3,
   "opp": "NYG"
  },
  {
   "week": 14,
   "pts": 9.5,
   "opp": "LAR"
  }
 ],
 "EXT-4040612": [
  {
   "week": 1,
   "pts": 2.9,
   "opp": "LAR"
  },
  {
   "week": 3,
   "pts": 0,
   "opp": "ARI"
  },
  {
   "week": 5,
   "pts": 0,
   "opp": "SEA"
  },
  {
   "week": 7,
   "pts": 1.9,
   "opp": "ATL"
  },
  {
   "week": 9,
   "pts": 0,
   "opp": "LV"
  },
  {
   "week": 11,
   "pts": 1.2,
   "opp": "MIN"
  },
  {
   "week": 12,
   "pts": 1,
   "opp": "SEA"
  },
  {
   "week": 13,
   "pts": 8.8,
   "opp": "NYG"
  }
 ],
 "EXT-3046779": [
  {
   "week": 1,
   "pts": 16.44,
   "opp": "NO"
  },
  {
   "week": 2,
   "pts": 32.78,
   "opp": "BUF"
  },
  {
   "week": 3,
   "pts": 19.36,
   "opp": "NYJ"
  },
  {
   "week": 4,
   "pts": 23.48,
   "opp": "CAR"
  },
  {
   "week": 5,
   "pts": 28.94,
   "opp": "ARI"
  },
  {
   "week": 7,
   "pts": 21.02,
   "opp": "GB"
  },
  {
   "week": 8,
   "pts": 10.04,
   "opp": "MIN"
  },
  {
   "week": 9,
   "pts": 6.3,
   "opp": "MIA"
  },
  {
   "week": 10,
   "pts": 25.42,
   "opp": "NE"
  },
  {
   "week": 11,
   "pts": 20.36,
   "opp": "TB"
  },
  {
   "week": 12,
   "pts": 19.82,
   "opp": "CHI"
  },
  {
   "week": 13,
   "pts": 15.32,
   "opp": "ATL"
  },
  {
   "week": 14,
   "pts": 25.84,
   "opp": "TEN"
  }
 ],
 "EXT-4429795": [
  {
   "week": 1,
   "pts": 34.1,
   "opp": "NO"
  },
  {
   "week": 2,
   "pts": 20.3,
   "opp": "BUF"
  },
  {
   "week": 3,
   "pts": 37.9,
   "opp": "NYJ"
  },
  {
   "week": 4,
   "pts": 15.7,
   "opp": "CAR"
  },
  {
   "week": 5,
   "pts": 38.2,
   "opp": "ARI"
  },
  {
   "week": 7,
   "pts": 17.8,
   "opp": "GB"
  },
  {
   "week": 8,
   "pts": 26.8,
   "opp": "MIN"
  },
  {
   "week": 9,
   "pts": 13.4,
   "opp": "MIA"
  },
  {
   "week": 10,
   "pts": 43.7,
   "opp": "NE"
  },
  {
   "week": 11,
   "pts": 25.8,
   "opp": "TB"
  },
  {
   "week": 12,
   "pts": 48.7,
   "opp": "CHI"
  },
  {
   "week": 13,
   "pts": 21,
   "opp": "ATL"
  }
 ],
 "EXT-4912274": [
  {
   "week": 1,
   "pts": 2.3,
   "opp": "NO"
  },
  {
   "week": 2,
   "pts": 2.5,
   "opp": "BUF"
  },
  {
   "week": 3,
   "pts": 4.2,
   "opp": "NYJ"
  },
  {
   "week": 4,
   "pts": 2.2,
   "opp": "CAR"
  },
  {
   "week": 5,
   "pts": 1.1,
   "opp": "ARI"
  },
  {
   "week": 7,
   "pts": 0.5,
   "opp": "GB"
  },
  {
   "week": 8,
   "pts": 7.5,
   "opp": "MIN"
  },
  {
   "week": 9,
   "pts": 3.1,
   "opp": "MIA"
  },
  {
   "week": 10,
   "pts": 5,
   "opp": "NE"
  },
  {
   "week": 11,
   "pts": 1.1,
   "opp": "TB"
  },
  {
   "week": 12,
   "pts": 2.5,
   "opp": "CHI"
  },
  {
   "week": 13,
   "pts": 5.9,
   "opp": "ATL"
  },
  {
   "week": 14,
   "pts": 5.4,
   "opp": "TEN"
  }
 ],
 "EXT-4374302": [
  {
   "week": 1,
   "pts": 23.7,
   "opp": "NO"
  },
  {
   "week": 2,
   "pts": 33.7,
   "opp": "BUF"
  },
  {
   "week": 3,
   "pts": 9.9,
   "opp": "NYJ"
  },
  {
   "week": 4,
   "pts": 11.5,
   "opp": "CAR"
  },
  {
   "week": 5,
   "pts": 9.9,
   "opp": "ARI"
  },
  {
   "week": 7,
   "pts": 22.7,
   "opp": "GB"
  },
  {
   "week": 8,
   "pts": 9.1,
   "opp": "MIN"
  },
  {
   "week": 9,
   "pts": 12.6,
   "opp": "MIA"
  },
  {
   "week": 10,
   "pts": 23.8,
   "opp": "NE"
  },
  {
   "week": 11,
   "pts": 12.2,
   "opp": "TB"
  },
  {
   "week": 12,
   "pts": 21.1,
   "opp": "CHI"
  },
  {
   "week": 13,
   "pts": 9.1,
   "opp": "ATL"
  },
  {
   "week": 14,
   "pts": 20.2,
   "opp": "TEN"
  }
 ],
 "EXT-4430027": [
  {
   "week": 1,
   "pts": 7.3,
   "opp": "NO"
  },
  {
   "week": 2,
   "pts": 14.2,
   "opp": "BUF"
  },
  {
   "week": 3,
   "pts": 5.9,
   "opp": "NYJ"
  },
  {
   "week": 4,
   "pts": 18.4,
   "opp": "CAR"
  },
  {
   "week": 5,
   "pts": 17.3,
   "opp": "ARI"
  },
  {
   "week": 7,
   "pts": 2.3,
   "opp": "GB"
  },
  {
   "week": 8,
   "pts": 5,
   "opp": "MIN"
  },
  {
   "week": 9,
   "pts": 5.2,
   "opp": "MIA"
  },
  {
   "week": 10,
   "pts": 2.1,
   "opp": "NE"
  },
  {
   "week": 11,
   "pts": 7.7,
   "opp": "TB"
  },
  {
   "week": 12,
   "pts": 12.4,
   "opp": "CHI"
  },
  {
   "week": 13,
   "pts": 3.8,
   "opp": "ATL"
  },
  {
   "week": 14,
   "pts": 4.3,
   "opp": "TEN"
  }
 ],
 "EXT-4242392": [
  {
   "week": 1,
   "pts": 1,
   "opp": "NO"
  },
  {
   "week": 2,
   "pts": 0,
   "opp": "BUF"
  },
  {
   "week": 3,
   "pts": 1.7,
   "opp": "NYJ"
  },
  {
   "week": 4,
   "pts": 1.3,
   "opp": "CAR"
  },
  {
   "week": 5,
   "pts": 1.6,
   "opp": "ARI"
  },
  {
   "week": 10,
   "pts": 2.1,
   "opp": "NE"
  },
  {
   "week": 11,
   "pts": 5.2,
   "opp": "TB"
  },
  {
   "week": 12,
   "pts": 0,
   "opp": "CHI"
  },
  {
   "week": 13,
   "pts": 0.7,
   "opp": "ATL"
  }
 ],
 "EXT-5123663": [
  {
   "week": 1,
   "pts": 0,
   "opp": "NO"
  },
  {
   "week": 2,
   "pts": 3.6,
   "opp": "BUF"
  },
  {
   "week": 3,
   "pts": 8.1,
   "opp": "NYJ"
  },
  {
   "week": 4,
   "pts": 11.5,
   "opp": "CAR"
  },
  {
   "week": 5,
   "pts": 0,
   "opp": "ARI"
  },
  {
   "week": 7,
   "pts": 1.5,
   "opp": "GB"
  },
  {
   "week": 9,
   "pts": 1.4,
   "opp": "MIA"
  },
  {
   "week": 10,
   "pts": 8.9,
   "opp": "NE"
  },
  {
   "week": 11,
   "pts": 0,
   "opp": "TB"
  },
  {
   "week": 12,
   "pts": 0,
   "opp": "CHI"
  },
  {
   "week": 13,
   "pts": 10.3,
   "opp": "ATL"
  },
  {
   "week": 14,
   "pts": 0.7,
   "opp": "TEN"
  }
 ],
 "EXT-4426388": [
  {
   "week": 1,
   "pts": 6.5,
   "opp": "NO"
  },
  {
   "week": 2,
   "pts": 4.3,
   "opp": "BUF"
  },
  {
   "week": 3,
   "pts": 6.9,
   "opp": "NYJ"
  },
  {
   "week": 4,
   "pts": 16.2,
   "opp": "CAR"
  },
  {
   "week": 5,
   "pts": 17.7,
   "opp": "ARI"
  },
  {
   "week": 7,
   "pts": 23.6,
   "opp": "GB"
  },
  {
   "week": 8,
   "pts": 15,
   "opp": "MIN"
  },
  {
   "week": 9,
   "pts": 4.5,
   "opp": "MIA"
  },
  {
   "week": 10,
   "pts": 7,
   "opp": "NE"
  },
  {
   "week": 11,
   "pts": 17.3,
   "opp": "TB"
  },
  {
   "week": 12,
   "pts": 11,
   "opp": "CHI"
  },
  {
   "week": 13,
   "pts": 2.9,
   "opp": "ATL"
  },
  {
   "week": 14,
   "pts": 31.5,
   "opp": "TEN"
  }
 ],
 "EXT-3126997": [
  {
   "week": 1,
   "pts": 0,
   "opp": "NO"
  }
 ],
 "EXT-4383429": [
  {
   "week": 1,
   "pts": 0,
   "opp": "NO"
  },
  {
   "week": 10,
   "pts": 0.9,
   "opp": "NE"
  },
  {
   "week": 14,
   "pts": 1,
   "opp": "TEN"
  }
 ],
 "EXT-4431611": [
  {
   "week": 1,
   "pts": 37.26,
   "opp": "CAR"
  },
  {
   "week": 2,
   "pts": 8.72,
   "opp": "MIN"
  },
  {
   "week": 6,
   "pts": 19.5,
   "opp": "ATL"
  },
  {
   "week": 7,
   "pts": 25.12,
   "opp": "NE"
  },
  {
   "week": 8,
   "pts": 13.98,
   "opp": "SEA"
  },
  {
   "week": 9,
   "pts": 16.76,
   "opp": "TB"
  },
  {
   "week": 11,
   "pts": 15.34,
   "opp": "NO"
  },
  {
   "week": 12,
   "pts": 28.3,
   "opp": "DET"
  },
  {
   "week": 13,
   "pts": 21.16,
   "opp": "JAX"
  },
  {
   "week": 14,
   "pts": 17.88,
   "opp": "MIA"
  }
 ],
 "EXT-4259545": [
  {
   "week": 1,
   "pts": 34.9,
   "opp": "CAR"
  },
  {
   "week": 2,
   "pts": 10.4,
   "opp": "MIN"
  },
  {
   "week": 3,
   "pts": 9.8,
   "opp": "PHI"
  },
  {
   "week": 4,
   "pts": 6.4,
   "opp": "NYJ"
  },
  {
   "week": 5,
   "pts": 15.3,
   "opp": "GB"
  },
  {
   "week": 6,
   "pts": 21,
   "opp": "ATL"
  },
  {
   "week": 7,
   "pts": 17,
   "opp": "NE"
  },
  {
   "week": 8,
   "pts": 26.9,
   "opp": "SEA"
  },
  {
   "week": 9,
   "pts": 3.1,
   "opp": "TB"
  },
  {
   "week": 11,
   "pts": 10.9,
   "opp": "NO"
  },
  {
   "week": 12,
   "pts": 25.7,
   "opp": "DET"
  },
  {
   "week": 13,
   "pts": 3.5,
   "opp": "JAX"
  }
 ],
 "EXT-4685278": [
  {
   "week": 1,
   "pts": 7,
   "opp": "CAR"
  },
  {
   "week": 2,
   "pts": 4.7,
   "opp": "MIN"
  },
  {
   "week": 3,
   "pts": 16.3,
   "opp": "PHI"
  },
  {
   "week": 4,
   "pts": 9.4,
   "opp": "NYJ"
  },
  {
   "week": 5,
   "pts": 6.9,
   "opp": "GB"
  },
  {
   "week": 6,
   "pts": 13.5,
   "opp": "ATL"
  },
  {
   "week": 7,
   "pts": 24.7,
   "opp": "NE"
  },
  {
   "week": 8,
   "pts": 15.1,
   "opp": "SEA"
  },
  {
   "week": 9,
   "pts": 17.2,
   "opp": "TB"
  },
  {
   "week": 11,
   "pts": 2.3,
   "opp": "NO"
  },
  {
   "week": 12,
   "pts": 6,
   "opp": "DET"
  },
  {
   "week": 13,
   "pts": 6,
   "opp": "JAX"
  },
  {
   "week": 14,
   "pts": 13.1,
   "opp": "MIA"
  }
 ],
 "EXT-4608686": [
  {
   "week": 1,
   "pts": 22.4,
   "opp": "CAR"
  },
  {
   "week": 2,
   "pts": 6.8,
   "opp": "MIN"
  },
  {
   "week": 3,
   "pts": 3.1,
   "opp": "PHI"
  },
  {
   "week": 4,
   "pts": 30.5,
   "opp": "NYJ"
  },
  {
   "week": 11,
   "pts": 1.8,
   "opp": "NO"
  },
  {
   "week": 12,
   "pts": 15.4,
   "opp": "DET"
  },
  {
   "week": 13,
   "pts": 7.3,
   "opp": "JAX"
  },
  {
   "week": 14,
   "pts": 15.7,
   "opp": "MIA"
  }
 ],
 "EXT-4258595": [
  {
   "week": 1,
   "pts": 10.5,
   "opp": "CAR"
  },
  {
   "week": 2,
   "pts": 0,
   "opp": "MIN"
  },
  {
   "week": 3,
   "pts": 0,
   "opp": "PHI"
  },
  {
   "week": 4,
   "pts": 2.3,
   "opp": "NYJ"
  },
  {
   "week": 5,
   "pts": 1.3,
   "opp": "GB"
  },
  {
   "week": 6,
   "pts": 1.3,
   "opp": "ATL"
  },
  {
   "week": 7,
   "pts": 4.3,
   "opp": "NE"
  }
 ],
 "EXT-2973405": [
  {
   "week": 1,
   "pts": 12.4,
   "opp": "CAR"
  },
  {
   "week": 2,
   "pts": 6.5,
   "opp": "MIN"
  },
  {
   "week": 3,
   "pts": 18,
   "opp": "PHI"
  },
  {
   "week": 4,
   "pts": 1.6,
   "opp": "NYJ"
  },
  {
   "week": 5,
   "pts": 1.9,
   "opp": "GB"
  },
  {
   "week": 6,
   "pts": 2.8,
   "opp": "ATL"
  },
  {
   "week": 7,
   "pts": 0,
   "opp": "NE"
  },
  {
   "week": 8,
   "pts": 6.3,
   "opp": "SEA"
  },
  {
   "week": 9,
   "pts": 5.2,
   "opp": "TB"
  },
  {
   "week": 11,
   "pts": 1.9,
   "opp": "NO"
  },
  {
   "week": 12,
   "pts": 3.5,
   "opp": "DET"
  },
  {
   "week": 13,
   "pts": 1.8,
   "opp": "JAX"
  },
  {
   "week": 14,
   "pts": 13.5,
   "opp": "MIA"
  }
 ],
 "EXT-4431299": [
  {
   "week": 1,
   "pts": 6.2,
   "opp": "CAR"
  },
  {
   "week": 2,
   "pts": 5.8,
   "opp": "MIN"
  },
  {
   "week": 3,
   "pts": 5.9,
   "opp": "PHI"
  },
  {
   "week": 4,
   "pts": 12.4,
   "opp": "NYJ"
  },
  {
   "week": 5,
   "pts": 3.5,
   "opp": "GB"
  },
  {
   "week": 6,
   "pts": 5.4,
   "opp": "ATL"
  },
  {
   "week": 7,
   "pts": 8.9,
   "opp": "NE"
  },
  {
   "week": 8,
   "pts": 10.7,
   "opp": "SEA"
  },
  {
   "week": 9,
   "pts": 14,
   "opp": "TB"
  },
  {
   "week": 11,
   "pts": 6.5,
   "opp": "NO"
  },
  {
   "week": 12,
   "pts": 23.7,
   "opp": "DET"
  },
  {
   "week": 13,
   "pts": 30.4,
   "opp": "JAX"
  },
  {
   "week": 14,
   "pts": 8.3,
   "opp": "MIA"
  }
 ],
 "EXT-5160110": [
  {
   "week": 1,
   "pts": 6.6,
   "opp": "CAR"
  },
  {
   "week": 5,
   "pts": 0,
   "opp": "GB"
  },
  {
   "week": 12,
   "pts": 0,
   "opp": "DET"
  }
 ],
 "EXT-4723086": [
  {
   "week": 1,
   "pts": 0,
   "opp": "CAR"
  },
  {
   "week": 2,
   "pts": 0.8,
   "opp": "MIN"
  },
  {
   "week": 3,
   "pts": 5.1,
   "opp": "PHI"
  },
  {
   "week": 4,
   "pts": 8.7,
   "opp": "NYJ"
  },
  {
   "week": 5,
   "pts": 2.9,
   "opp": "GB"
  },
  {
   "week": 6,
   "pts": 15.5,
   "opp": "ATL"
  },
  {
   "week": 7,
   "pts": 16.4,
   "opp": "NE"
  },
  {
   "week": 8,
   "pts": 8,
   "opp": "SEA"
  },
  {
   "week": 9,
   "pts": 7.4,
   "opp": "TB"
  },
  {
   "week": 11,
   "pts": 10.4,
   "opp": "NO"
  },
  {
   "week": 12,
   "pts": -1,
   "opp": "DET"
  }
 ],
 "EXT-5065495": [
  {
   "week": 1,
   "pts": 0,
   "opp": "CAR"
  }
 ],
 "EXT-3918298": [
  {
   "week": 1,
   "pts": 38.66,
   "opp": "HOU"
  },
  {
   "week": 2,
   "pts": 40.82,
   "opp": "DET"
  },
  {
   "week": 3,
   "pts": 18.96,
   "opp": "LAC"
  },
  {
   "week": 4,
   "pts": 19.52,
   "opp": "NE"
  },
  {
   "week": 5,
   "pts": 34.5,
   "opp": "LAR"
  },
  {
   "week": 6,
   "pts": 18.3,
   "opp": "LV"
  },
  {
   "week": 8,
   "pts": 27.56,
   "opp": "BAL"
  },
  {
   "week": 9,
   "pts": 13.86,
   "opp": "MIN"
  },
  {
   "week": 10,
   "pts": 23.34,
   "opp": "NYJ"
  },
  {
   "week": 11,
   "pts": 17.16,
   "opp": "MIA"
  },
  {
   "week": 12,
   "pts": 5.54,
   "opp": "KC"
  },
  {
   "week": 13,
   "pts": 22.68,
   "opp": "NE"
  },
  {
   "week": 14,
   "pts": 36.14,
   "opp": "GB"
  }
 ],
 "EXT-4379399": [
  {
   "week": 1,
   "pts": 8.4,
   "opp": "HOU"
  },
  {
   "week": 2,
   "pts": 23.4,
   "opp": "DET"
  },
  {
   "week": 3,
   "pts": 22.4,
   "opp": "LAC"
  },
  {
   "week": 4,
   "pts": 15.3,
   "opp": "NE"
  },
  {
   "week": 5,
   "pts": 25.3,
   "opp": "LAR"
  },
  {
   "week": 6,
   "pts": 22.8,
   "opp": "LV"
  },
  {
   "week": 8,
   "pts": 17.1,
   "opp": "BAL"
  },
  {
   "week": 9,
   "pts": 19.7,
   "opp": "MIN"
  },
  {
   "week": 10,
   "pts": 24.7,
   "opp": "NYJ"
  },
  {
   "week": 11,
   "pts": 16.2,
   "opp": "MIA"
  },
  {
   "week": 12,
   "pts": 22,
   "opp": "KC"
  },
  {
   "week": 13,
   "pts": 13.3,
   "opp": "NE"
  },
  {
   "week": 14,
   "pts": 25.2,
   "opp": "GB"
  }
 ],
 "EXT-4429805": [
  {
   "week": 1,
   "pts": 0.3,
   "opp": "HOU"
  }
 ],
 "EXT-4429501": [
  {
   "week": 1,
   "pts": 0.3,
   "opp": "HOU"
  },
  {
   "week": 4,
   "pts": 1.2,
   "opp": "NE"
  },
  {
   "week": 5,
   "pts": 3.8,
   "opp": "LAR"
  },
  {
   "week": 6,
   "pts": 1.4,
   "opp": "LV"
  },
  {
   "week": 8,
   "pts": 3,
   "opp": "BAL"
  },
  {
   "week": 9,
   "pts": 0.2,
   "opp": "MIN"
  },
  {
   "week": 10,
   "pts": 0.8,
   "opp": "NYJ"
  },
  {
   "week": 11,
   "pts": 1.4,
   "opp": "MIA"
  },
  {
   "week": 12,
   "pts": 0.6,
   "opp": "KC"
  },
  {
   "week": 14,
   "pts": 0.6,
   "opp": "GB"
  }
 ],
 "EXT-4385690": [
  {
   "week": 1,
   "pts": 18.5,
   "opp": "HOU"
  },
  {
   "week": 2,
   "pts": 19,
   "opp": "DET"
  },
  {
   "week": 3,
   "pts": 2.8,
   "opp": "LAC"
  },
  {
   "week": 4,
   "pts": 1.2,
   "opp": "NE"
  },
  {
   "week": 5,
   "pts": 3.2,
   "opp": "LAR"
  },
  {
   "week": 6,
   "pts": 7.3,
   "opp": "LV"
  },
  {
   "week": 8,
   "pts": 16.6,
   "opp": "BAL"
  },
  {
   "week": 9,
   "pts": 4.3,
   "opp": "MIN"
  },
  {
   "week": 10,
   "pts": 6.8,
   "opp": "NYJ"
  },
  {
   "week": 12,
   "pts": 2.3,
   "opp": "KC"
  },
  {
   "week": 13,
   "pts": 12.1,
   "opp": "NE"
  },
  {
   "week": 14,
   "pts": 5.8,
   "opp": "GB"
  }
 ],
 "EXT-3915416": [
  {
   "week": 1,
   "pts": 21.5,
   "opp": "HOU"
  },
  {
   "week": 2,
   "pts": -0.1,
   "opp": "DET"
  },
  {
   "week": 3,
   "pts": 9.7,
   "opp": "LAC"
  },
  {
   "week": 4,
   "pts": 2.2,
   "opp": "NE"
  },
  {
   "week": 8,
   "pts": 14.6,
   "opp": "BAL"
  },
  {
   "week": 9,
   "pts": 5.1,
   "opp": "MIN"
  },
  {
   "week": 10,
   "pts": 17.4,
   "opp": "NYJ"
  },
  {
   "week": 11,
   "pts": 19.1,
   "opp": "MIA"
  },
  {
   "week": 12,
   "pts": 2.5,
   "opp": "KC"
  },
  {
   "week": 13,
   "pts": 5.5,
   "opp": "NE"
  },
  {
   "week": 14,
   "pts": 16.5,
   "opp": "GB"
  }
 ],
 "EXT-4373678": [
  {
   "week": 1,
   "pts": 7,
   "opp": "HOU"
  },
  {
   "week": 2,
   "pts": 5.3,
   "opp": "DET"
  },
  {
   "week": 3,
   "pts": 1.1,
   "opp": "LAC"
  },
  {
   "week": 4,
   "pts": 9.7,
   "opp": "NE"
  },
  {
   "week": 5,
   "pts": 9.5,
   "opp": "LAR"
  },
  {
   "week": 6,
   "pts": 11.4,
   "opp": "LV"
  },
  {
   "week": 8,
   "pts": 8.9,
   "opp": "BAL"
  },
  {
   "week": 9,
   "pts": 7.8,
   "opp": "MIN"
  },
  {
   "week": 10,
   "pts": 6.5,
   "opp": "NYJ"
  },
  {
   "week": 11,
   "pts": 15.8,
   "opp": "MIA"
  },
  {
   "week": 12,
   "pts": 4.8,
   "opp": "KC"
  },
  {
   "week": 13,
   "pts": 17.5,
   "opp": "NE"
  },
  {
   "week": 14,
   "pts": 16.8,
   "opp": "GB"
  }
 ],
 "EXT-4242433": [
  {
   "week": 1,
   "pts": 9.9,
   "opp": "HOU"
  },
  {
   "week": 2,
   "pts": 10.8,
   "opp": "DET"
  },
  {
   "week": 4,
   "pts": 0.8,
   "opp": "NE"
  },
  {
   "week": 6,
   "pts": 4.2,
   "opp": "LV"
  },
  {
   "week": 8,
   "pts": 0,
   "opp": "BAL"
  }
 ],
 "EXT-3930086": [
  {
   "week": 1,
   "pts": 1.2,
   "opp": "HOU"
  },
  {
   "week": 2,
   "pts": 7.5,
   "opp": "DET"
  },
  {
   "week": 3,
   "pts": 1,
   "opp": "LAC"
  },
  {
   "week": 4,
   "pts": 2.3,
   "opp": "NE"
  },
  {
   "week": 5,
   "pts": 1.1,
   "opp": "LAR"
  },
  {
   "week": 6,
   "pts": 0.5,
   "opp": "LV"
  },
  {
   "week": 8,
   "pts": 1.1,
   "opp": "BAL"
  },
  {
   "week": 9,
   "pts": 5.7,
   "opp": "MIN"
  },
  {
   "week": 10,
   "pts": 1.2,
   "opp": "NYJ"
  },
  {
   "week": 11,
   "pts": 4.1,
   "opp": "MIA"
  },
  {
   "week": 12,
   "pts": 0,
   "opp": "KC"
  },
  {
   "week": 13,
   "pts": 2.5,
   "opp": "NE"
  },
  {
   "week": 14,
   "pts": 1.6,
   "opp": "GB"
  }
 ],
 "EXT-2573079": [
  {
   "week": 1,
   "pts": 19.22,
   "opp": "GB"
  },
  {
   "week": 2,
   "pts": 6.32,
   "opp": "CHI"
  },
  {
   "week": 9,
   "pts": -0.76,
   "opp": "BUF"
  },
  {
   "week": 11,
   "pts": 1.16,
   "opp": "SF"
  }
 ],
 "EXT-4635008": [
  {
   "week": 1,
   "pts": 0.6,
   "opp": "HOU"
  },
  {
   "week": 2,
   "pts": 9.3,
   "opp": "DET"
  },
  {
   "week": 3,
   "pts": 4.2,
   "opp": "LAC"
  },
  {
   "week": 4,
   "pts": 23.6,
   "opp": "NE"
  },
  {
   "week": 5,
   "pts": 7.2,
   "opp": "LAR"
  },
  {
   "week": 6,
   "pts": 13.9,
   "opp": "LV"
  },
  {
   "week": 8,
   "pts": 0.9,
   "opp": "BAL"
  },
  {
   "week": 9,
   "pts": 3.2,
   "opp": "MIN"
  },
  {
   "week": 10,
   "pts": 1.6,
   "opp": "NYJ"
  },
  {
   "week": 11,
   "pts": 2.7,
   "opp": "MIA"
  },
  {
   "week": 12,
   "pts": 0,
   "opp": "KC"
  },
  {
   "week": 14,
   "pts": 2,
   "opp": "GB"
  }
 ],
 "EXT-3917315": [
  {
   "week": 1,
   "pts": 0.62,
   "opp": "GB"
  },
  {
   "week": 3,
   "pts": 11.42,
   "opp": "TB"
  },
  {
   "week": 4,
   "pts": 11.48,
   "opp": "MIA"
  },
  {
   "week": 5,
   "pts": 18.26,
   "opp": "NO"
  },
  {
   "week": 7,
   "pts": 13.9,
   "opp": "IND"
  },
  {
   "week": 8,
   "pts": 20.9,
   "opp": "DET"
  }
 ],
 "EXT-3042519": [
  {
   "week": 1,
   "pts": 10,
   "opp": "GB"
  },
  {
   "week": 2,
   "pts": 13.5,
   "opp": "CHI"
  },
  {
   "week": 3,
   "pts": 11.7,
   "opp": "TB"
  },
  {
   "week": 4,
   "pts": 14.8,
   "opp": "MIA"
  },
  {
   "week": 5,
   "pts": 20.2,
   "opp": "NO"
  },
  {
   "week": 7,
   "pts": 3.1,
   "opp": "IND"
  },
  {
   "week": 8,
   "pts": 5,
   "opp": "DET"
  },
  {
   "week": 9,
   "pts": 2.6,
   "opp": "BUF"
  },
  {
   "week": 10,
   "pts": 12,
   "opp": "GB"
  },
  {
   "week": 11,
   "pts": 10.8,
   "opp": "SF"
  },
  {
   "week": 12,
   "pts": 12.5,
   "opp": "ATL"
  },
  {
   "week": 13,
   "pts": 15.8,
   "opp": "CAR"
  },
  {
   "week": 14,
   "pts": 8.2,
   "opp": "NE"
  }
 ],
 "EXT-4360569": [
  {
   "week": 1,
   "pts": 11.9,
   "opp": "GB"
  },
  {
   "week": 7,
   "pts": 6.8,
   "opp": "IND"
  },
  {
   "week": 8,
   "pts": 2,
   "opp": "DET"
  },
  {
   "week": 9,
   "pts": 5.2,
   "opp": "BUF"
  },
  {
   "week": 10,
   "pts": 5.9,
   "opp": "GB"
  },
  {
   "week": 11,
   "pts": 4.2,
   "opp": "SF"
  },
  {
   "week": 12,
   "pts": 13,
   "opp": "ATL"
  },
  {
   "week": 13,
   "pts": 11.5,
   "opp": "CAR"
  },
  {
   "week": 14,
   "pts": 10.5,
   "opp": "NE"
  }
 ],
 "EXT-4262921": [
  {
   "week": 1,
   "pts": 27.2,
   "opp": "GB"
  },
  {
   "week": 2,
   "pts": 7,
   "opp": "CHI"
  },
  {
   "week": 3,
   "pts": 4.2,
   "opp": "TB"
  },
  {
   "week": 5,
   "pts": 15.8,
   "opp": "NO"
  },
  {
   "week": 7,
   "pts": 6.4,
   "opp": "IND"
  },
  {
   "week": 8,
   "pts": 11.8,
   "opp": "DET"
  },
  {
   "week": 9,
   "pts": 7.3,
   "opp": "BUF"
  },
  {
   "week": 10,
   "pts": 11.9,
   "opp": "GB"
  },
  {
   "week": 11,
   "pts": 10.2,
   "opp": "SF"
  },
  {
   "week": 12,
   "pts": 11.4,
   "opp": "ATL"
  },
  {
   "week": 13,
   "pts": 37.4,
   "opp": "CAR"
  },
  {
   "week": 14,
   "pts": 11.8,
   "opp": "NE"
  }
 ],
 "EXT-4036133": [
  {
   "week": 1,
   "pts": 11.6,
   "opp": "GB"
  },
  {
   "week": 2,
   "pts": 4.4,
   "opp": "CHI"
  },
  {
   "week": 3,
   "pts": 2.1,
   "opp": "TB"
  },
  {
   "week": 4,
   "pts": 21.4,
   "opp": "MIA"
  },
  {
   "week": 5,
   "pts": 1.2,
   "opp": "NO"
  },
  {
   "week": 7,
   "pts": 11.5,
   "opp": "IND"
  },
  {
   "week": 8,
   "pts": 13.8,
   "opp": "DET"
  },
  {
   "week": 9,
   "pts": 5.3,
   "opp": "BUF"
  },
  {
   "week": 11,
   "pts": 8.5,
   "opp": "SF"
  },
  {
   "week": 12,
   "pts": 15.8,
   "opp": "ATL"
  },
  {
   "week": 13,
   "pts": 8.8,
   "opp": "CAR"
  },
  {
   "week": 14,
   "pts": 7.3,
   "opp": "NE"
  }
 ],
 "EXT-3921690": [
  {
   "week": 1,
   "pts": 3.2,
   "opp": "GB"
  },
  {
   "week": 2,
   "pts": 2.9,
   "opp": "CHI"
  }
 ],
 "EXT-4240631": [
  {
   "week": 1,
   "pts": 0.6,
   "opp": "GB"
  },
  {
   "week": 2,
   "pts": 2.5,
   "opp": "CHI"
  },
  {
   "week": 3,
   "pts": 0.2,
   "opp": "TB"
  },
  {
   "week": 4,
   "pts": 1.5,
   "opp": "MIA"
  },
  {
   "week": 5,
   "pts": 1.6,
   "opp": "NO"
  },
  {
   "week": 8,
   "pts": 0.4,
   "opp": "DET"
  },
  {
   "week": 9,
   "pts": 0.7,
   "opp": "BUF"
  },
  {
   "week": 11,
   "pts": 1.5,
   "opp": "SF"
  },
  {
   "week": 13,
   "pts": 1.4,
   "opp": "CAR"
  },
  {
   "week": 14,
   "pts": 1.7,
   "opp": "NE"
  }
 ],
 "EXT-4429205": [
  {
   "week": 1,
   "pts": 0,
   "opp": "GB"
  },
  {
   "week": 2,
   "pts": 3.1,
   "opp": "CHI"
  },
  {
   "week": 3,
   "pts": 17.5,
   "opp": "TB"
  },
  {
   "week": 4,
   "pts": 7.1,
   "opp": "MIA"
  },
  {
   "week": 7,
   "pts": 3.3,
   "opp": "IND"
  },
  {
   "week": 8,
   "pts": 10.1,
   "opp": "DET"
  },
  {
   "week": 9,
   "pts": 3.8,
   "opp": "BUF"
  },
  {
   "week": 13,
   "pts": 4.1,
   "opp": "CAR"
  },
  {
   "week": 14,
   "pts": 8,
   "opp": "NE"
  }
 ],
 "EXT-3886598": [
  {
   "week": 1,
   "pts": 0,
   "opp": "GB"
  },
  {
   "week": 3,
   "pts": 0.6,
   "opp": "TB"
  },
  {
   "week": 4,
   "pts": 1.3,
   "opp": "MIA"
  },
  {
   "week": 5,
   "pts": 0,
   "opp": "NO"
  },
  {
   "week": 7,
   "pts": 4.4,
   "opp": "IND"
  },
  {
   "week": 8,
   "pts": 2.1,
   "opp": "DET"
  },
  {
   "week": 11,
   "pts": 3.5,
   "opp": "SF"
  },
  {
   "week": 12,
   "pts": 1.5,
   "opp": "ATL"
  }
 ],
 "EXT-3929630": [
  {
   "week": 1,
   "pts": 8.5,
   "opp": "WSH"
  },
  {
   "week": 2,
   "pts": 2.5,
   "opp": "TEN"
  },
  {
   "week": 3,
   "pts": 8.5,
   "opp": "CHI"
  },
  {
   "week": 4,
   "pts": 1.5,
   "opp": "LAR"
  },
  {
   "week": 7,
   "pts": 14.1,
   "opp": "DAL"
  },
  {
   "week": 8,
   "pts": 11.9,
   "opp": "WSH"
  },
  {
   "week": 9,
   "pts": 8.2,
   "opp": "NYG"
  },
  {
   "week": 11,
   "pts": 13.5,
   "opp": "PIT"
  },
  {
   "week": 12,
   "pts": 0.7,
   "opp": "DAL"
  },
  {
   "week": 13,
   "pts": 26.3,
   "opp": "ARI"
  },
  {
   "week": 14,
   "pts": 5.6,
   "opp": "IND"
  }
 ],
 "EXT-4431545": [
  {
   "week": 1,
   "pts": 1.7,
   "opp": "WSH"
  },
  {
   "week": 2,
   "pts": 3.9,
   "opp": "TEN"
  },
  {
   "week": 3,
   "pts": 1.6,
   "opp": "CHI"
  },
  {
   "week": 4,
   "pts": 2.3,
   "opp": "LAR"
  },
  {
   "week": 5,
   "pts": 7.8,
   "opp": "JAX"
  },
  {
   "week": 11,
   "pts": 0.9,
   "opp": "PIT"
  },
  {
   "week": 12,
   "pts": 4.6,
   "opp": "DAL"
  },
  {
   "week": 13,
   "pts": 3.1,
   "opp": "ARI"
  }
 ],
 "EXT-4040715": [
  {
   "week": 1,
   "pts": 24.72,
   "opp": "WSH"
  },
  {
   "week": 2,
   "pts": 18.16,
   "opp": "TEN"
  },
  {
   "week": 3,
   "pts": 13.62,
   "opp": "CHI"
  },
  {
   "week": 4,
   "pts": 13.52,
   "opp": "LAR"
  },
  {
   "week": 5,
   "pts": 13,
   "opp": "JAX"
  }
 ],
 "EXT-3121023": [
  {
   "week": 1,
   "pts": 21.7,
   "opp": "WSH"
  },
  {
   "week": 2,
   "pts": 0.9,
   "opp": "TEN"
  },
  {
   "week": 5,
   "pts": 6.8,
   "opp": "JAX"
  },
  {
   "week": 6,
   "pts": 9.1,
   "opp": "CAR"
  },
  {
   "week": 7,
   "pts": 7.3,
   "opp": "DAL"
  },
  {
   "week": 8,
   "pts": 5.2,
   "opp": "WSH"
  },
  {
   "week": 9,
   "pts": 7.5,
   "opp": "NYG"
  },
  {
   "week": 11,
   "pts": 4.3,
   "opp": "PIT"
  },
  {
   "week": 12,
   "pts": 1.4,
   "opp": "DAL"
  }
 ],
 "EXT-4429013": [
  {
   "week": 1,
   "pts": 0.3,
   "opp": "WSH"
  },
  {
   "week": 2,
   "pts": 10.8,
   "opp": "TEN"
  },
  {
   "week": 3,
   "pts": -1,
   "opp": "CHI"
  },
  {
   "week": 4,
   "pts": 5.5,
   "opp": "LAR"
  },
  {
   "week": 14,
   "pts": 0.5,
   "opp": "IND"
  }
 ],
 "EXT-4428850": [
  {
   "week": 1,
   "pts": 14.3,
   "opp": "WSH"
  },
  {
   "week": 2,
   "pts": 9.9,
   "opp": "TEN"
  },
  {
   "week": 3,
   "pts": 4.2,
   "opp": "CHI"
  },
  {
   "week": 4,
   "pts": 3.3,
   "opp": "LAR"
  },
  {
   "week": 5,
   "pts": 8.8,
   "opp": "JAX"
  },
  {
   "week": 6,
   "pts": 3.4,
   "opp": "CAR"
  }
 ],
 "EXT-4241478": [
  {
   "week": 1,
   "pts": 6.8,
   "opp": "WSH"
  },
  {
   "week": 2,
   "pts": 25.7,
   "opp": "TEN"
  },
  {
   "week": 3,
   "pts": 9.5,
   "opp": "CHI"
  },
  {
   "week": 6,
   "pts": 17,
   "opp": "CAR"
  },
  {
   "week": 11,
   "pts": 6.6,
   "opp": "PIT"
  },
  {
   "week": 12,
   "pts": 40.5,
   "opp": "DAL"
  },
  {
   "week": 13,
   "pts": 14,
   "opp": "ARI"
  },
  {
   "week": 14,
   "pts": 0,
   "opp": "IND"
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
  }
 ],
 "EXT-4870795": [
  {
   "week": 1,
   "pts": 1,
   "opp": "WSH"
  },
  {
   "week": 2,
   "pts": 1.4,
   "opp": "TEN"
  },
  {
   "week": 3,
   "pts": 4.4,
   "opp": "CHI"
  },
  {
   "week": 4,
   "pts": 4.2,
   "opp": "LAR"
  },
  {
   "week": 5,
   "pts": 6.8,
   "opp": "JAX"
  },
  {
   "week": 6,
   "pts": 3.4,
   "opp": "CAR"
  },
  {
   "week": 7,
   "pts": 16.2,
   "opp": "DAL"
  },
  {
   "week": 8,
   "pts": 8.7,
   "opp": "WSH"
  },
  {
   "week": 9,
   "pts": 9.1,
   "opp": "NYG"
  },
  {
   "week": 11,
   "pts": 0.8,
   "opp": "PIT"
  },
  {
   "week": 12,
   "pts": 13.6,
   "opp": "DAL"
  },
  {
   "week": 13,
   "pts": 3.6,
   "opp": "ARI"
  },
  {
   "week": 14,
   "pts": 6.7,
   "opp": "IND"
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
 "EXT-4715355": [
  {
   "week": 2,
   "pts": 9.6,
   "opp": "TEN"
  },
  {
   "week": 4,
   "pts": 16.8,
   "opp": "LAR"
  },
  {
   "week": 5,
   "pts": 14.1,
   "opp": "JAX"
  },
  {
   "week": 6,
   "pts": 1.4,
   "opp": "CAR"
  },
  {
   "week": 7,
   "pts": 2.2,
   "opp": "DAL"
  },
  {
   "week": 8,
   "pts": 2.9,
   "opp": "WSH"
  },
  {
   "week": 9,
   "pts": 3.5,
   "opp": "NYG"
  },
  {
   "week": 11,
   "pts": 7.9,
   "opp": "PIT"
  },
  {
   "week": 12,
   "pts": 1.9,
   "opp": "DAL"
  },
  {
   "week": 13,
   "pts": 10,
   "opp": "ARI"
  },
  {
   "week": 14,
   "pts": 1.2,
   "opp": "IND"
  }
 ],
 "EXT-4241372": [
  {
   "week": 2,
   "pts": 1.2,
   "opp": "TEN"
  },
  {
   "week": 7,
   "pts": 4,
   "opp": "DAL"
  },
  {
   "week": 8,
   "pts": 2.7,
   "opp": "WSH"
  },
  {
   "week": 9,
   "pts": 2.1,
   "opp": "NYG"
  }
 ],
 "EXT-3052096": [
  {
   "week": 2,
   "pts": 1.8,
   "opp": "TEN"
  },
  {
   "week": 3,
   "pts": 0.9,
   "opp": "CHI"
  },
  {
   "week": 5,
   "pts": 0,
   "opp": "JAX"
  },
  {
   "week": 6,
   "pts": 0.9,
   "opp": "CAR"
  },
  {
   "week": 14,
   "pts": 2.1,
   "opp": "IND"
  }
 ],
 "EXT-4430656": [
  {
   "week": 2,
   "pts": 0,
   "opp": "CHI"
  },
  {
   "week": 4,
   "pts": 1.8,
   "opp": "MIA"
  },
  {
   "week": 5,
   "pts": 1.5,
   "opp": "NO"
  },
  {
   "week": 9,
   "pts": 1.1,
   "opp": "BUF"
  },
  {
   "week": 10,
   "pts": 14.1,
   "opp": "GB"
  },
  {
   "week": 11,
   "pts": 3.6,
   "opp": "SF"
  },
  {
   "week": 12,
   "pts": 0,
   "opp": "ATL"
  }
 ],
 "EXT-4832846": [
  {
   "week": 2,
   "pts": 0.7,
   "opp": "CHI"
  },
  {
   "week": 3,
   "pts": 0.1,
   "opp": "TB"
  },
  {
   "week": 4,
   "pts": 1.2,
   "opp": "MIA"
  },
  {
   "week": 5,
   "pts": 1.1,
   "opp": "NO"
  }
 ],
 "EXT-4434153": [
  {
   "week": 2,
   "pts": 2.16,
   "opp": "MIN"
  },
  {
   "week": 4,
   "pts": 9.82,
   "opp": "NYJ"
  },
  {
   "week": 5,
   "pts": 3.18,
   "opp": "GB"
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
 "EXT-4685504": [
  {
   "week": 2,
   "pts": 1.4,
   "opp": "MIN"
  },
  {
   "week": 3,
   "pts": 2.1,
   "opp": "PHI"
  },
  {
   "week": 4,
   "pts": 1.3,
   "opp": "NYJ"
  },
  {
   "week": 9,
   "pts": 3.3,
   "opp": "TB"
  },
  {
   "week": 11,
   "pts": 2.4,
   "opp": "NO"
  },
  {
   "week": 12,
   "pts": 5.6,
   "opp": "DET"
  },
  {
   "week": 13,
   "pts": 0,
   "opp": "JAX"
  },
  {
   "week": 14,
   "pts": 3.3,
   "opp": "MIA"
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
  }
 ],
 "EXT-4685553": [
  {
   "week": 2,
   "pts": 1.8,
   "opp": "LV"
  }
 ],
 "EXT-4678006": [
  {
   "week": 2,
   "pts": 2.2,
   "opp": "ARI"
  },
  {
   "week": 5,
   "pts": 0,
   "opp": "SF"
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
  }
 ],
 "EXT-2975863": [
  {
   "week": 2,
   "pts": -0.5,
   "opp": "ARI"
  },
  {
   "week": 3,
   "pts": 7.8,
   "opp": "WSH"
  },
  {
   "week": 5,
   "pts": 0,
   "opp": "SF"
  },
  {
   "week": 6,
   "pts": 0,
   "opp": "DEN"
  },
  {
   "week": 7,
   "pts": 2.2,
   "opp": "KC"
  },
  {
   "week": 9,
   "pts": 0,
   "opp": "ARI"
  },
  {
   "week": 14,
   "pts": 1.5,
   "opp": "NYG"
  }
 ],
 "EXT-4241464": [
  {
   "week": 2,
   "pts": -0.2,
   "opp": "MIA"
  },
  {
   "week": 9,
   "pts": -0.3,
   "opp": "LV"
  },
  {
   "week": 11,
   "pts": 0.1,
   "opp": "MIN"
  },
  {
   "week": 12,
   "pts": 17.8,
   "opp": "SEA"
  }
 ],
 "EXT-4685397": [
  {
   "week": 2,
   "pts": 1.5,
   "opp": "MIA"
  },
  {
   "week": 7,
   "pts": 2.2,
   "opp": "ATL"
  },
  {
   "week": 9,
   "pts": 1.1,
   "opp": "LV"
  },
  {
   "week": 11,
   "pts": 0.7,
   "opp": "MIN"
  }
 ],
 "EXT-3047876": [
  {
   "week": 2,
   "pts": 2.3,
   "opp": "MIA"
  },
  {
   "week": 9,
   "pts": 2.2,
   "opp": "LV"
  }
 ],
 "EXT-16002": [
  {
   "week": 2,
   "pts": 9.7,
   "opp": "MIA"
  },
  {
   "week": 3,
   "pts": 0,
   "opp": "ARI"
  },
  {
   "week": 4,
   "pts": 3.8,
   "opp": "DEN"
  },
  {
   "week": 6,
   "pts": 1.5,
   "opp": "WSH"
  },
  {
   "week": 7,
   "pts": 8.6,
   "opp": "ATL"
  },
  {
   "week": 9,
   "pts": 0.4,
   "opp": "LV"
  },
  {
   "week": 11,
   "pts": 2.3,
   "opp": "MIN"
  },
  {
   "week": 13,
   "pts": 0,
   "opp": "NYG"
  },
  {
   "week": 14,
   "pts": 8.1,
   "opp": "LAR"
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
 "EXT-3917668": [
  {
   "week": 3,
   "pts": 5,
   "opp": "BUF"
  }
 ],
 "EXT-3915411": [
  {
   "week": 3,
   "pts": 7,
   "opp": "LAC"
  },
  {
   "week": 4,
   "pts": 2.2,
   "opp": "NE"
  },
  {
   "week": 5,
   "pts": 9.2,
   "opp": "LAR"
  },
  {
   "week": 6,
   "pts": 3.7,
   "opp": "LV"
  },
  {
   "week": 8,
   "pts": 3.8,
   "opp": "BAL"
  },
  {
   "week": 9,
   "pts": 4.7,
   "opp": "MIN"
  },
  {
   "week": 10,
   "pts": 0.9,
   "opp": "NYJ"
  },
  {
   "week": 11,
   "pts": 9.2,
   "opp": "MIA"
  },
  {
   "week": 12,
   "pts": 2.2,
   "opp": "KC"
  },
  {
   "week": 13,
   "pts": 2.2,
   "opp": "NE"
  },
  {
   "week": 14,
   "pts": 0.6,
   "opp": "GB"
  }
 ],
 "EXT-4573699": [
  {
   "week": 3,
   "pts": 0,
   "opp": "LAC"
  },
  {
   "week": 8,
   "pts": 1.2,
   "opp": "BAL"
  },
  {
   "week": 9,
   "pts": 1.3,
   "opp": "MIN"
  },
  {
   "week": 13,
   "pts": 0,
   "opp": "NE"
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
  }
 ],
 "EXT-4602788": [
  {
   "week": 3,
   "pts": 1.3,
   "opp": "NYJ"
  }
 ],
 "EXT-4431466": [
  {
   "week": 3,
   "pts": 7,
   "opp": "ARI"
  },
  {
   "week": 6,
   "pts": 2.7,
   "opp": "WSH"
  },
  {
   "week": 7,
   "pts": 7.1,
   "opp": "ATL"
  },
  {
   "week": 9,
   "pts": 16.6,
   "opp": "LV"
  },
  {
   "week": 10,
   "pts": 5.9,
   "opp": "DAL"
  },
  {
   "week": 11,
   "pts": 2.4,
   "opp": "MIN"
  },
  {
   "week": 13,
   "pts": 5.4,
   "opp": "NYG"
  }
 ],
 "EXT-4597703": [
  {
   "week": 3,
   "pts": 6.3,
   "opp": "WSH"
  },
  {
   "week": 4,
   "pts": 7.1,
   "opp": "LAC"
  },
  {
   "week": 6,
   "pts": 1.8,
   "opp": "DEN"
  },
  {
   "week": 7,
   "pts": 0,
   "opp": "KC"
  },
  {
   "week": 8,
   "pts": 6.1,
   "opp": "CHI"
  },
  {
   "week": 9,
   "pts": 3.2,
   "opp": "ARI"
  }
 ],
 "EXT-4565185": [
  {
   "week": 3,
   "pts": 0,
   "opp": "TB"
  },
  {
   "week": 4,
   "pts": 1.9,
   "opp": "MIA"
  },
  {
   "week": 5,
   "pts": 3.7,
   "opp": "NO"
  },
  {
   "week": 7,
   "pts": 0,
   "opp": "IND"
  },
  {
   "week": 10,
   "pts": 4.8,
   "opp": "GB"
  },
  {
   "week": 11,
   "pts": 7.2,
   "opp": "SF"
  },
  {
   "week": 12,
   "pts": 1.1,
   "opp": "ATL"
  },
  {
   "week": 13,
   "pts": 7,
   "opp": "CAR"
  },
  {
   "week": 14,
   "pts": 0,
   "opp": "NE"
  }
 ],
 "EXT-4575665": [
  {
   "week": 3,
   "pts": 0,
   "opp": "ARI"
  },
  {
   "week": 4,
   "pts": 0.2,
   "opp": "DEN"
  },
  {
   "week": 5,
   "pts": -0.6,
   "opp": "SEA"
  },
  {
   "week": 6,
   "pts": 0,
   "opp": "WSH"
  },
  {
   "week": 7,
   "pts": 6.3,
   "opp": "ATL"
  },
  {
   "week": 9,
   "pts": 1,
   "opp": "LV"
  }
 ],
 "EXT-14012": [
  {
   "week": 3,
   "pts": -1,
   "opp": "CHI"
  }
 ],
 "EXT-15168": [
  {
   "week": 3,
   "pts": 24.48,
   "opp": "PHI"
  },
  {
   "week": 5,
   "pts": 1.72,
   "opp": "GB"
  }
 ],
 "EXT-15835": [
  {
   "week": 3,
   "pts": 1.4,
   "opp": "CHI"
  },
  {
   "week": 4,
   "pts": 2.3,
   "opp": "LAR"
  },
  {
   "week": 5,
   "pts": 0,
   "opp": "JAX"
  },
  {
   "week": 14,
   "pts": 5.5,
   "opp": "IND"
  }
 ],
 "EXT-4869748": [
  {
   "week": 3,
   "pts": 0.6,
   "opp": "PHI"
  },
  {
   "week": 5,
   "pts": 2.7,
   "opp": "GB"
  },
  {
   "week": 6,
   "pts": 4,
   "opp": "ATL"
  },
  {
   "week": 8,
   "pts": 0.9,
   "opp": "SEA"
  },
  {
   "week": 9,
   "pts": 1.8,
   "opp": "TB"
  },
  {
   "week": 11,
   "pts": 9.6,
   "opp": "NO"
  },
  {
   "week": 13,
   "pts": 10.9,
   "opp": "JAX"
  }
 ],
 "EXT-4708049": [
  {
   "week": 4,
   "pts": 0.9,
   "opp": "MIA"
  },
  {
   "week": 5,
   "pts": 5.8,
   "opp": "NO"
  },
  {
   "week": 7,
   "pts": 2.2,
   "opp": "IND"
  },
  {
   "week": 10,
   "pts": 11.1,
   "opp": "GB"
  },
  {
   "week": 11,
   "pts": 1,
   "opp": "SF"
  },
  {
   "week": 13,
   "pts": 0.5,
   "opp": "CAR"
  }
 ],
 "EXT-4426386": [
  {
   "week": 4,
   "pts": 2.8,
   "opp": "NYJ"
  },
  {
   "week": 5,
   "pts": 6.5,
   "opp": "GB"
  },
  {
   "week": 6,
   "pts": 13.5,
   "opp": "ATL"
  },
  {
   "week": 7,
   "pts": 1.3,
   "opp": "NE"
  },
  {
   "week": 8,
   "pts": 3.3,
   "opp": "SEA"
  }
 ],
 "EXT-4360290": [
  {
   "week": 4,
   "pts": 0,
   "opp": "DEN"
  }
 ],
 "EXT-16731": [
  {
   "week": 4,
   "pts": 0,
   "opp": "DEN"
  },
  {
   "week": 5,
   "pts": 7.2,
   "opp": "SEA"
  },
  {
   "week": 6,
   "pts": 1.8,
   "opp": "WSH"
  },
  {
   "week": 7,
   "pts": 1.8,
   "opp": "ATL"
  },
  {
   "week": 9,
   "pts": 3.5,
   "opp": "LV"
  }
 ],
 "EXT-4360637": [
  {
   "week": 5,
   "pts": 3.7,
   "opp": "NO"
  },
  {
   "week": 11,
   "pts": 1.3,
   "opp": "SF"
  }
 ],
 "EXT-4360238": [
  {
   "week": 5,
   "pts": 2.2,
   "opp": "JAX"
  },
  {
   "week": 6,
   "pts": 13,
   "opp": "CAR"
  },
  {
   "week": 7,
   "pts": 11.3,
   "opp": "DAL"
  }
 ],
 "EXT-4433959": [
  {
   "week": 5,
   "pts": 1.5,
   "opp": "NO"
  },
  {
   "week": 8,
   "pts": 2.9,
   "opp": "DET"
  },
  {
   "week": 9,
   "pts": 0,
   "opp": "BUF"
  },
  {
   "week": 10,
   "pts": 1.2,
   "opp": "GB"
  },
  {
   "week": 12,
   "pts": 1.7,
   "opp": "ATL"
  },
  {
   "week": 14,
   "pts": 4.3,
   "opp": "NE"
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
 "EXT-4428396": [
  {
   "week": 5,
   "pts": 7.2,
   "opp": "DEN"
  }
 ],
 "EXT-4245144": [
  {
   "week": 5,
   "pts": 0,
   "opp": "ARI"
  },
  {
   "week": 9,
   "pts": 1.6,
   "opp": "MIA"
  },
  {
   "week": 14,
   "pts": 1.5,
   "opp": "TEN"
  }
 ],
 "EXT-4683153": [
  {
   "week": 5,
   "pts": 0,
   "opp": "LAR"
  },
  {
   "week": 6,
   "pts": 0,
   "opp": "LV"
  },
  {
   "week": 13,
   "pts": 0,
   "opp": "NE"
  }
 ],
 "EXT-4035693": [
  {
   "week": 6,
   "pts": 2.4,
   "opp": "DEN"
  },
  {
   "week": 7,
   "pts": 0.8,
   "opp": "KC"
  },
  {
   "week": 13,
   "pts": 1.3,
   "opp": "DAL"
  },
  {
   "week": 14,
   "pts": -0.1,
   "opp": "NYG"
  }
 ],
 "EXT-4685201": [
  {
   "week": 6,
   "pts": 12.6,
   "opp": "CAR"
  },
  {
   "week": 7,
   "pts": 11.54,
   "opp": "DAL"
  },
  {
   "week": 8,
   "pts": 7.98,
   "opp": "WSH"
  },
  {
   "week": 14,
   "pts": 1.88,
   "opp": "IND"
  }
 ],
 "EXT-4372414": [
  {
   "week": 6,
   "pts": 0.9,
   "opp": "CAR"
  },
  {
   "week": 7,
   "pts": 2.6,
   "opp": "DAL"
  },
  {
   "week": 9,
   "pts": 0.2,
   "opp": "NYG"
  },
  {
   "week": 12,
   "pts": 7.2,
   "opp": "DAL"
  },
  {
   "week": 14,
   "pts": -0.4,
   "opp": "IND"
  }
 ],
 "EXT-4714365": [
  {
   "week": 6,
   "pts": 0.9,
   "opp": "CAR"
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
  }
 ],
 "EXT-4878695": [
  {
   "week": 7,
   "pts": 0,
   "opp": "IND"
  },
  {
   "week": 10,
   "pts": 0,
   "opp": "GB"
  }
 ],
 "EXT-3915486": [
  {
   "week": 7,
   "pts": 0.9,
   "opp": "GB"
  },
  {
   "week": 8,
   "pts": 1.2,
   "opp": "MIN"
  },
  {
   "week": 9,
   "pts": 0,
   "opp": "MIA"
  },
  {
   "week": 11,
   "pts": 2.3,
   "opp": "TB"
  },
  {
   "week": 12,
   "pts": 1.4,
   "opp": "CHI"
  },
  {
   "week": 13,
   "pts": 1.6,
   "opp": "ATL"
  }
 ],
 "EXT-3118892": [
  {
   "week": 7,
   "pts": 1.2,
   "opp": "SEA"
  }
 ],
 "EXT-4241555": [
  {
   "week": 7,
   "pts": 4.9,
   "opp": "DAL"
  },
  {
   "week": 8,
   "pts": 5.7,
   "opp": "WSH"
  },
  {
   "week": 9,
   "pts": 4.1,
   "opp": "NYG"
  }
 ],
 "EXT-4431574": [
  {
   "week": 7,
   "pts": 0,
   "opp": "DAL"
  },
  {
   "week": 8,
   "pts": 6.8,
   "opp": "WSH"
  },
  {
   "week": 9,
   "pts": 0,
   "opp": "NYG"
  },
  {
   "week": 13,
   "pts": 3.2,
   "opp": "ARI"
  },
  {
   "week": 14,
   "pts": 0,
   "opp": "IND"
  }
 ],
 "EXT-4426385": [
  {
   "week": 8,
   "pts": 4.4,
   "opp": "CHI"
  },
  {
   "week": 9,
   "pts": 9.1,
   "opp": "ARI"
  },
  {
   "week": 10,
   "pts": 9.4,
   "opp": "LV"
  },
  {
   "week": 12,
   "pts": 8.5,
   "opp": "SF"
  },
  {
   "week": 13,
   "pts": 28.5,
   "opp": "DAL"
  },
  {
   "week": 14,
   "pts": 15.9,
   "opp": "NYG"
  }
 ],
 "EXT-3115293": [
  {
   "week": 8,
   "pts": -0.2,
   "opp": "BAL"
  },
  {
   "week": 9,
   "pts": -0.2,
   "opp": "MIN"
  },
  {
   "week": 10,
   "pts": -0.2,
   "opp": "NYJ"
  },
  {
   "week": 11,
   "pts": -0.1,
   "opp": "MIA"
  }
 ],
 "EXT-4685279": [
  {
   "week": 8,
   "pts": 1.4,
   "opp": "WSH"
  },
  {
   "week": 11,
   "pts": -2,
   "opp": "PIT"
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
 "EXT-2580216": [
  {
   "week": 9,
   "pts": 1,
   "opp": "MIA"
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
 "EXT-4360698": [
  {
   "week": 9,
   "pts": 13.16,
   "opp": "NYG"
  },
  {
   "week": 11,
   "pts": 6.34,
   "opp": "PIT"
  },
  {
   "week": 12,
   "pts": 34.74,
   "opp": "DAL"
  },
  {
   "week": 13,
   "pts": 11.8,
   "opp": "ARI"
  },
  {
   "week": 14,
   "pts": 2.96,
   "opp": "IND"
  }
 ],
 "EXT-4241374": [
  {
   "week": 9,
   "pts": 0,
   "opp": "NYG"
  },
  {
   "week": 14,
   "pts": 1.1,
   "opp": "IND"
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
 "EXT-4688552": [
  {
   "week": 9,
   "pts": 9,
   "opp": "MIN"
  },
  {
   "week": 11,
   "pts": 3.5,
   "opp": "MIA"
  }
 ],
 "EXT-4573398": [
  {
   "week": 9,
   "pts": 2.32,
   "opp": "BUF"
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
  }
 ],
 "EXT-3044720": [
  {
   "week": 10,
   "pts": 0.08,
   "opp": "NE"
  }
 ],
 "EXT-14880": [
  {
   "week": 10,
   "pts": 16.38,
   "opp": "GB"
  },
  {
   "week": 11,
   "pts": 8.4,
   "opp": "SF"
  },
  {
   "week": 12,
   "pts": 10.24,
   "opp": "ATL"
  },
  {
   "week": 13,
   "pts": 25.68,
   "opp": "CAR"
  },
  {
   "week": 14,
   "pts": 6.54,
   "opp": "NE"
  }
 ],
 "EXT-4037235": [
  {
   "week": 10,
   "pts": 0,
   "opp": "NYJ"
  },
  {
   "week": 13,
   "pts": 0.7,
   "opp": "NE"
  }
 ],
 "EXT-15818": [
  {
   "week": 10,
   "pts": 8.6,
   "opp": "DAL"
  },
  {
   "week": 11,
   "pts": 5.3,
   "opp": "MIN"
  },
  {
   "week": 12,
   "pts": 2.3,
   "opp": "SEA"
  },
  {
   "week": 13,
   "pts": 19.4,
   "opp": "NYG"
  },
  {
   "week": 14,
   "pts": 4.4,
   "opp": "LAR"
  }
 ],
 "EXT-3948283": [
  {
   "week": 12,
   "pts": 4,
   "opp": "DET"
  },
  {
   "week": 13,
   "pts": 2,
   "opp": "JAX"
  },
  {
   "week": 14,
   "pts": 0,
   "opp": "MIA"
  }
 ],
 "EXT-4241476": [
  {
   "week": 11,
   "pts": 0,
   "opp": "MIA"
  },
  {
   "week": 13,
   "pts": 1.5,
   "opp": "NE"
  },
  {
   "week": 14,
   "pts": 7.5,
   "opp": "GB"
  }
 ],
 "EXT-4431465": [
  {
   "week": 12,
   "pts": -0.3,
   "opp": "LAC"
  }
 ],
 "EXT-4239934": [
  {
   "week": 13,
   "pts": 2.1,
   "opp": "ARI"
  }
 ],
 "EXT-4379769": [
  {
   "week": 13,
   "pts": 0,
   "opp": "JAX"
  }
 ],
 "EXT-3926231": [
  {
   "week": 13,
   "pts": 0.8,
   "opp": "ARI"
  },
  {
   "week": 14,
   "pts": 2.2,
   "opp": "IND"
  }
 ],
 "EXT-4569547": [
  {
   "week": 13,
   "pts": 0,
   "opp": "DAL"
  },
  {
   "week": 14,
   "pts": 0,
   "opp": "NYG"
  }
 ],
 "EXT-4241983": [
  {
   "week": 14,
   "pts": 0,
   "opp": "NE"
  }
 ],
 "EXT-4361529": [
  {
   "week": 14,
   "pts": 8.2,
   "opp": "TEN"
  }
 ],
 "EXT-4432734": [
  {
   "week": 14,
   "pts": 0,
   "opp": "NYG"
  }
 ],
 "EXT-4243315": [
  {
   "week": 9,
   "pts": 2.5,
   "opp": "TB"
  },
  {
   "week": 11,
   "pts": 3.3,
   "opp": "NO"
  },
  {
   "week": 12,
   "pts": 7.7,
   "opp": "DET"
  },
  {
   "week": 14,
   "pts": 2.5,
   "opp": "MIA"
  }
 ],
 "EXT-DEF-SF": [
  {
   "week": 1,
   "pts": 8,
   "opp": "LAR"
  },
  {
   "week": 2,
   "pts": 8,
   "opp": "MIA"
  },
  {
   "week": 3,
   "pts": 1,
   "opp": "ARI"
  },
  {
   "week": 4,
   "pts": 3,
   "opp": "DEN"
  },
  {
   "week": 5,
   "pts": 18,
   "opp": "SEA"
  },
  {
   "week": 6,
   "pts": 5,
   "opp": "WSH"
  },
  {
   "week": 7,
   "pts": -1,
   "opp": "ATL"
  },
  {
   "week": 9,
   "pts": 17,
   "opp": "LV"
  },
  {
   "week": 10,
   "pts": 1,
   "opp": "DAL"
  },
  {
   "week": 11,
   "pts": 15,
   "opp": "MIN"
  },
  {
   "week": 12,
   "pts": 14,
   "opp": "SEA"
  },
  {
   "week": 13,
   "pts": 5,
   "opp": "NYG"
  },
  {
   "week": 14,
   "pts": 12,
   "opp": "LAR"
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
  }
 ],
 "EXT-DEF-SEA": [
  {
   "week": 1,
   "pts": 13,
   "opp": "NE"
  },
  {
   "week": 2,
   "pts": 8,
   "opp": "ARI"
  },
  {
   "week": 3,
   "pts": 8,
   "opp": "WSH"
  },
  {
   "week": 4,
   "pts": 12,
   "opp": "LAC"
  },
  {
   "week": 5,
   "pts": 9,
   "opp": "SF"
  },
  {
   "week": 6,
   "pts": 3,
   "opp": "DEN"
  },
  {
   "week": 7,
   "pts": 10,
   "opp": "KC"
  },
  {
   "week": 8,
   "pts": 2,
   "opp": "CHI"
  },
  {
   "week": 9,
   "pts": 10,
   "opp": "ARI"
  },
  {
   "week": 10,
   "pts": 10,
   "opp": "LV"
  },
  {
   "week": 12,
   "pts": 4,
   "opp": "SF"
  },
  {
   "week": 13,
   "pts": 12,
   "opp": "DAL"
  },
  {
   "week": 14,
   "pts": 16,
   "opp": "NYG"
  }
 ],
 "EXT-DEF-PHI": [
  {
   "week": 1,
   "pts": 3,
   "opp": "WSH"
  },
  {
   "week": 2,
   "pts": 3,
   "opp": "TEN"
  },
  {
   "week": 3,
   "pts": 0,
   "opp": "CHI"
  },
  {
   "week": 4,
   "pts": 5,
   "opp": "LAR"
  },
  {
   "week": 5,
   "pts": 5,
   "opp": "JAX"
  },
  {
   "week": 6,
   "pts": 2,
   "opp": "CAR"
  },
  {
   "week": 7,
   "pts": -4,
   "opp": "DAL"
  },
  {
   "week": 8,
   "pts": 4,
   "opp": "WSH"
  },
  {
   "week": 9,
   "pts": 9,
   "opp": "NYG"
  },
  {
   "week": 11,
   "pts": 6,
   "opp": "PIT"
  },
  {
   "week": 12,
   "pts": 1,
   "opp": "DAL"
  },
  {
   "week": 13,
   "pts": 12,
   "opp": "ARI"
  },
  {
   "week": 14,
   "pts": 4,
   "opp": "IND"
  }
 ],
 "EXT-DEF-CHI": [
  {
   "week": 1,
   "pts": 6,
   "opp": "CAR"
  },
  {
   "week": 2,
   "pts": 7,
   "opp": "MIN"
  },
  {
   "week": 3,
   "pts": 12,
   "opp": "PHI"
  },
  {
   "week": 4,
   "pts": 7,
   "opp": "NYJ"
  },
  {
   "week": 5,
   "pts": 1,
   "opp": "GB"
  },
  {
   "week": 6,
   "pts": 11,
   "opp": "ATL"
  },
  {
   "week": 7,
   "pts": 4,
   "opp": "NE"
  },
  {
   "week": 8,
   "pts": 8,
   "opp": "SEA"
  },
  {
   "week": 9,
   "pts": 14,
   "opp": "TB"
  },
  {
   "week": 11,
   "pts": 16,
   "opp": "NO"
  },
  {
   "week": 12,
   "pts": 2,
   "opp": "DET"
  },
  {
   "week": 13,
   "pts": 14,
   "opp": "JAX"
  },
  {
   "week": 14,
   "pts": 2,
   "opp": "MIA"
  }
 ],
 "EXT-DEF-BUF": [
  {
   "week": 1,
   "pts": 6,
   "opp": "HOU"
  },
  {
   "week": 2,
   "pts": 3,
   "opp": "DET"
  },
  {
   "week": 3,
   "pts": 5,
   "opp": "LAC"
  },
  {
   "week": 4,
   "pts": 4,
   "opp": "NE"
  },
  {
   "week": 5,
   "pts": 2,
   "opp": "LAR"
  },
  {
   "week": 6,
   "pts": 1,
   "opp": "LV"
  },
  {
   "week": 8,
   "pts": 14,
   "opp": "BAL"
  },
  {
   "week": 9,
   "pts": 15,
   "opp": "MIN"
  },
  {
   "week": 10,
   "pts": 12,
   "opp": "NYJ"
  },
  {
   "week": 11,
   "pts": 8,
   "opp": "MIA"
  },
  {
   "week": 12,
   "pts": 5,
   "opp": "KC"
  },
  {
   "week": 13,
   "pts": 6,
   "opp": "NE"
  },
  {
   "week": 14,
   "pts": -4,
   "opp": "GB"
  }
 ],
 "EXT-DEF-DET": [
  {
   "week": 1,
   "pts": 10,
   "opp": "NO"
  },
  {
   "week": 2,
   "pts": -2,
   "opp": "BUF"
  },
  {
   "week": 3,
   "pts": 7,
   "opp": "NYJ"
  },
  {
   "week": 4,
   "pts": 2,
   "opp": "CAR"
  },
  {
   "week": 5,
   "pts": 7,
   "opp": "ARI"
  },
  {
   "week": 7,
   "pts": 6,
   "opp": "GB"
  },
  {
   "week": 8,
   "pts": 6,
   "opp": "MIN"
  },
  {
   "week": 9,
   "pts": 9,
   "opp": "MIA"
  },
  {
   "week": 10,
   "pts": 11,
   "opp": "NE"
  },
  {
   "week": 11,
   "pts": 4,
   "opp": "TB"
  },
  {
   "week": 12,
   "pts": 4,
   "opp": "CHI"
  },
  {
   "week": 13,
   "pts": 9,
   "opp": "ATL"
  },
  {
   "week": 14,
   "pts": 4,
   "opp": "TEN"
  }
 ],
 "EXT-DEF-MIN": [
  {
   "week": 1,
   "pts": 8,
   "opp": "GB"
  },
  {
   "week": 2,
   "pts": 17,
   "opp": "CHI"
  },
  {
   "week": 3,
   "pts": 17,
   "opp": "TB"
  },
  {
   "week": 4,
   "pts": 8,
   "opp": "MIA"
  },
  {
   "week": 5,
   "pts": 11,
   "opp": "NO"
  },
  {
   "week": 7,
   "pts": 10,
   "opp": "IND"
  },
  {
   "week": 8,
   "pts": 7,
   "opp": "DET"
  },
  {
   "week": 9,
   "pts": 6,
   "opp": "BUF"
  },
  {
   "week": 10,
   "pts": 20,
   "opp": "GB"
  },
  {
   "week": 11,
   "pts": 0,
   "opp": "SF"
  },
  {
   "week": 12,
   "pts": 18,
   "opp": "ATL"
  },
  {
   "week": 13,
   "pts": 4,
   "opp": "CAR"
  },
  {
   "week": 14,
   "pts": 11,
   "opp": "NE"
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
  }
 ]
};
