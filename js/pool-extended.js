/* MFFL Week 16 DERIVED player pool extension — producers only (Option 2).
   Source: ESPN rosters / game summaries, computed 2026-12-22 by
   pool-roll-week16 build-pool-extended-week16.mjs per pool-extension-investigation.md.
   These players are NOT in FanDuel's Week 16 Sunday-main contest pool:
   they are the producers (Weeks 1-15 stat lines) of the 16 teams in the
   8 non-main-slate games (HOU@PHI, GB@CHI, BUF@DEN, LAR@SEA, CIN@IND, WSH@MIN, JAX@DAL, NYG@DET), plus the
   16 team defenses. FPPG = ESPN-computed FanDuel points / games appeared.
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
 "week": 16,
 "cap": 60000,
 "source": "espn-derived",
 "games": {
  "HOU@PHI": "2026-12-25T01:15Z",
  "GB@CHI": "2026-12-25T18:00Z",
  "BUF@DEN": "2026-12-25T21:30Z",
  "LAR@SEA": "2026-12-26T01:15Z",
  "CIN@IND": "2026-12-26T21:30Z",
  "WSH@MIN": "2026-12-27T01:00Z",
  "JAX@DAL": "2026-12-28T01:20Z",
  "NYG@DET": "2026-12-29T01:15Z"
 },
 "players": [
  {
   "id": "EXT-4429795",
   "name": "Jahmyr Gibbs",
   "pos": "RB",
   "team": "DET",
   "opp": "NYG",
   "game": "NYG@DET",
   "salary": 9800,
   "fppg": 28.9,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4430878",
   "name": "Jaxon Smith-Njigba",
   "pos": "WR",
   "team": "SEA",
   "opp": "LAR",
   "game": "LAR@SEA",
   "salary": 9200,
   "fppg": 23.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4241389",
   "name": "CeeDee Lamb",
   "pos": "WR",
   "team": "DAL",
   "opp": "JAX",
   "game": "JAX@DAL",
   "salary": 8100,
   "fppg": 18.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4379399",
   "name": "James Cook III",
   "pos": "RB",
   "team": "BUF",
   "opp": "DEN",
   "game": "BUF@DEN",
   "salary": 7900,
   "fppg": 19.3,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-3918298",
   "name": "Josh Allen",
   "pos": "QB",
   "team": "BUF",
   "opp": "DEN",
   "game": "BUF@DEN",
   "salary": 7900,
   "fppg": 25,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-2577417",
   "name": "Dak Prescott",
   "pos": "QB",
   "team": "DAL",
   "opp": "JAX",
   "game": "JAX@DAL",
   "salary": 7800,
   "fppg": 23.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4362628",
   "name": "Ja'Marr Chase",
   "pos": "WR",
   "team": "CIN",
   "opp": "IND",
   "game": "CIN@IND",
   "salary": 7800,
   "fppg": 17.3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3915511",
   "name": "Joe Burrow",
   "pos": "QB",
   "team": "CIN",
   "opp": "IND",
   "game": "CIN@IND",
   "salary": 7800,
   "fppg": 24,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4431611",
   "name": "Caleb Williams",
   "pos": "QB",
   "team": "CHI",
   "opp": "GB",
   "game": "GB@CHI",
   "salary": 7700,
   "fppg": 21.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4036378",
   "name": "Jordan Love",
   "pos": "QB",
   "team": "GB",
   "opp": "CHI",
   "game": "GB@CHI",
   "salary": 7700,
   "fppg": 22.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4432577",
   "name": "C.J. Stroud",
   "pos": "QB",
   "team": "HOU",
   "opp": "PHI",
   "game": "HOU@PHI",
   "salary": 7600,
   "fppg": 20.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4248528",
   "name": "Christian Watson",
   "pos": "WR",
   "team": "GB",
   "opp": "CHI",
   "game": "GB@CHI",
   "salary": 7600,
   "fppg": 16.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4374302",
   "name": "Amon-Ra St. Brown",
   "pos": "WR",
   "team": "DET",
   "opp": "NYG",
   "game": "NYG@DET",
   "salary": 7500,
   "fppg": 16,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3046779",
   "name": "Jared Goff",
   "pos": "QB",
   "team": "DET",
   "opp": "NYG",
   "game": "NYG@DET",
   "salary": 7500,
   "fppg": 19.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4361579",
   "name": "Javonte Williams",
   "pos": "RB",
   "team": "DAL",
   "opp": "JAX",
   "game": "JAX@DAL",
   "salary": 7400,
   "fppg": 16.7,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4701936",
   "name": "Matthew Golden",
   "pos": "WR",
   "team": "GB",
   "opp": "CHI",
   "game": "GB@CHI",
   "salary": 7400,
   "fppg": 15.6,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4239993",
   "name": "Tee Higgins",
   "pos": "WR",
   "team": "CIN",
   "opp": "IND",
   "game": "CIN@IND",
   "salary": 7400,
   "fppg": 15.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4360310",
   "name": "Trevor Lawrence",
   "pos": "QB",
   "team": "JAX",
   "opp": "DAL",
   "game": "JAX@DAL",
   "salary": 7400,
   "fppg": 18.8,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4241478",
   "name": "DeVonta Smith",
   "pos": "WR",
   "team": "PHI",
   "opp": "HOU",
   "game": "HOU@PHI",
   "salary": 7300,
   "fppg": 15.3,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4426348",
   "name": "Jayden Daniels",
   "pos": "QB",
   "team": "WSH",
   "opp": "MIN",
   "game": "WSH@MIN",
   "salary": 7300,
   "fppg": 16.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4426338",
   "name": "Bo Nix",
   "pos": "QB",
   "team": "DEN",
   "opp": "BUF",
   "game": "BUF@DEN",
   "salary": 7200,
   "fppg": 15.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4360698",
   "name": "Joe Milton III",
   "pos": "QB",
   "team": "PHI",
   "opp": "HOU",
   "game": "HOU@PHI",
   "salary": 7200,
   "fppg": 15.3,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4242335",
   "name": "Jonathan Taylor",
   "pos": "RB",
   "team": "IND",
   "opp": "CIN",
   "game": "CIN@IND",
   "salary": 7200,
   "fppg": 15.9,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-12483",
   "name": "Matthew Stafford",
   "pos": "QB",
   "team": "LAR",
   "opp": "SEA",
   "game": "LAR@SEA",
   "salary": 7200,
   "fppg": 15.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3912547",
   "name": "Sam Darnold",
   "pos": "QB",
   "team": "SEA",
   "opp": "LAR",
   "game": "LAR@SEA",
   "salary": 7200,
   "fppg": 15.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4259545",
   "name": "D'Andre Swift",
   "pos": "RB",
   "team": "CHI",
   "opp": "GB",
   "game": "GB@CHI",
   "salary": 7100,
   "fppg": 15.3,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4882093",
   "name": "Bhayshul Tuten",
   "pos": "RB",
   "team": "JAX",
   "opp": "DAL",
   "game": "JAX@DAL",
   "salary": 7000,
   "fppg": 14.6,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4426354",
   "name": "George Pickens",
   "pos": "WR",
   "team": "DAL",
   "opp": "JAX",
   "game": "JAX@DAL",
   "salary": 7000,
   "fppg": 13.6,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4702555",
   "name": "Jonah Coleman",
   "pos": "RB",
   "team": "DEN",
   "opp": "BUF",
   "game": "BUF@DEN",
   "salary": 7000,
   "fppg": 14.6,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4262921",
   "name": "Justin Jefferson",
   "pos": "WR",
   "team": "MIN",
   "opp": "WSH",
   "game": "WSH@MIN",
   "salary": 7000,
   "fppg": 13.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3917315",
   "name": "Kyler Murray",
   "pos": "QB",
   "team": "MIN",
   "opp": "WSH",
   "game": "WSH@MIN",
   "salary": 7000,
   "fppg": 12.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4429084",
   "name": "Anthony Richardson Sr.",
   "pos": "QB",
   "team": "IND",
   "opp": "CIN",
   "game": "CIN@IND",
   "salary": 6900,
   "fppg": 12.3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4432722",
   "name": "Athan Kaliakmanis",
   "pos": "QB",
   "team": "WSH",
   "opp": "MIN",
   "game": "WSH@MIN",
   "salary": 6900,
   "fppg": 12,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4433970",
   "name": "J.J. McCarthy",
   "pos": "QB",
   "team": "NYG",
   "opp": "DET",
   "game": "NYG@DET",
   "salary": 6900,
   "fppg": 11.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4432620",
   "name": "Parker Washington",
   "pos": "WR",
   "team": "JAX",
   "opp": "DAL",
   "game": "JAX@DAL",
   "salary": 6900,
   "fppg": 13.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4429096",
   "name": "Blake Corum",
   "pos": "RB",
   "team": "LAR",
   "opp": "SEA",
   "game": "LAR@SEA",
   "salary": 6800,
   "fppg": 13.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4595348",
   "name": "Malik Nabers",
   "pos": "WR",
   "team": "NYG",
   "opp": "DET",
   "game": "NYG@DET",
   "salary": 6800,
   "fppg": 12.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-15168",
   "name": "Case Keenum",
   "pos": "QB",
   "team": "CHI",
   "opp": "GB",
   "game": "GB@CHI",
   "salary": 6700,
   "fppg": 8.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3917792",
   "name": "Daniel Jones",
   "pos": "QB",
   "team": "IND",
   "opp": "CIN",
   "game": "CIN@IND",
   "salary": 6700,
   "fppg": 9.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4426388",
   "name": "Jameson Williams",
   "pos": "WR",
   "team": "DET",
   "opp": "NYG",
   "game": "NYG@DET",
   "salary": 6700,
   "fppg": 12.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4047365",
   "name": "Josh Jacobs",
   "pos": "RB",
   "team": "GB",
   "opp": "CHI",
   "game": "GB@CHI",
   "salary": 6700,
   "fppg": 13.5,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-2576980",
   "name": "Marcus Mariota",
   "pos": "QB",
   "team": "WSH",
   "opp": "MIN",
   "game": "WSH@MIN",
   "salary": 6700,
   "fppg": 9.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4258173",
   "name": "Nico Collins",
   "pos": "WR",
   "team": "HOU",
   "opp": "PHI",
   "game": "HOU@PHI",
   "salary": 6700,
   "fppg": 12.6,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3915416",
   "name": "DJ Moore",
   "pos": "WR",
   "team": "BUF",
   "opp": "DEN",
   "game": "BUF@DEN",
   "salary": 6600,
   "fppg": 11.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-2969939",
   "name": "Jameis Winston",
   "pos": "QB",
   "team": "NYG",
   "opp": "DET",
   "game": "NYG@DET",
   "salary": 6600,
   "fppg": 7.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4608686",
   "name": "Kyle Monangai",
   "pos": "RB",
   "team": "CHI",
   "opp": "GB",
   "game": "GB@CHI",
   "salary": 6600,
   "fppg": 12.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4430737",
   "name": "Kyren Williams",
   "pos": "RB",
   "team": "LAR",
   "opp": "SEA",
   "game": "LAR@SEA",
   "salary": 6600,
   "fppg": 12.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-2573079",
   "name": "Carson Wentz",
   "pos": "QB",
   "team": "MIN",
   "opp": "WSH",
   "game": "WSH@MIN",
   "salary": 6500,
   "fppg": 6.5,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-14880",
   "name": "Kirk Cousins",
   "pos": "QB",
   "team": "MIN",
   "opp": "WSH",
   "game": "WSH@MIN",
   "salary": 6500,
   "fppg": 6.3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4685278",
   "name": "Luther Burden III",
   "pos": "WR",
   "team": "CHI",
   "opp": "GB",
   "game": "GB@CHI",
   "salary": 6500,
   "fppg": 11.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4600981",
   "name": "Pat Bryant",
   "pos": "WR",
   "team": "DEN",
   "opp": "BUF",
   "game": "BUF@DEN",
   "salary": 6500,
   "fppg": 11.6,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4685201",
   "name": "Tanner McKee",
   "pos": "QB",
   "team": "PHI",
   "opp": "HOU",
   "game": "HOU@PHI",
   "salary": 6500,
   "fppg": 7.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4431299",
   "name": "Rome Odunze",
   "pos": "WR",
   "team": "CHI",
   "opp": "GB",
   "game": "GB@CHI",
   "salary": 6400,
   "fppg": 11.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4434153",
   "name": "Tyson Bagent",
   "pos": "QB",
   "team": "CHI",
   "opp": "GB",
   "game": "GB@CHI",
   "salary": 6400,
   "fppg": 5.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4426385",
   "name": "Zach Charbonnet",
   "pos": "RB",
   "team": "SEA",
   "opp": "LAR",
   "game": "LAR@SEA",
   "salary": 6400,
   "fppg": 11.9,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4373678",
   "name": "Khalil Shakir",
   "pos": "WR",
   "team": "BUF",
   "opp": "DEN",
   "game": "BUF@DEN",
   "salary": 6300,
   "fppg": 10.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4696981",
   "name": "Cam Skattebo",
   "pos": "RB",
   "team": "NYG",
   "opp": "DET",
   "game": "NYG@DET",
   "salary": 6200,
   "fppg": 11,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4362238",
   "name": "Chase Brown",
   "pos": "RB",
   "team": "CIN",
   "opp": "IND",
   "game": "CIN@IND",
   "salary": 6200,
   "fppg": 10.9,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4573398",
   "name": "Max Brosmer",
   "pos": "QB",
   "team": "MIN",
   "opp": "WSH",
   "game": "WSH@MIN",
   "salary": 6200,
   "fppg": 2.3,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-2976212",
   "name": "Stefon Diggs",
   "pos": "WR",
   "team": "WSH",
   "opp": "MIN",
   "game": "WSH@MIN",
   "salary": 6200,
   "fppg": 10,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3042519",
   "name": "Aaron Jones Sr.",
   "pos": "RB",
   "team": "MIN",
   "opp": "WSH",
   "game": "WSH@MIN",
   "salary": 6100,
   "fppg": 10.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4575131",
   "name": "Jacory Croskey-Merritt",
   "pos": "RB",
   "team": "WSH",
   "opp": "MIN",
   "game": "WSH@MIN",
   "salary": 6100,
   "fppg": 10.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4889929",
   "name": "Quinn Ewers",
   "pos": "QB",
   "team": "JAX",
   "opp": "DAL",
   "game": "JAX@DAL",
   "salary": 6100,
   "fppg": 1.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4426875",
   "name": "Sam Howell",
   "pos": "QB",
   "team": "DAL",
   "opp": "JAX",
   "game": "JAX@DAL",
   "salary": 6100,
   "fppg": 0.8,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-14012",
   "name": "Andy Dalton",
   "pos": "QB",
   "team": "PHI",
   "opp": "HOU",
   "game": "HOU@PHI",
   "salary": 6000,
   "fppg": -0.2,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-4242546",
   "name": "Davis Mills",
   "pos": "QB",
   "team": "HOU",
   "opp": "PHI",
   "game": "HOU@PHI",
   "salary": 6000,
   "fppg": 0.1,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-3924327",
   "name": "Drew Lock",
   "pos": "QB",
   "team": "SEA",
   "opp": "LAR",
   "game": "LAR@SEA",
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
   "opp": "HOU",
   "game": "HOU@PHI",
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
   "opp": "LAR",
   "game": "LAR@SEA",
   "salary": 6000,
   "fppg": 0,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-3892775",
   "name": "Jarrett Stidham",
   "pos": "QB",
   "team": "DEN",
   "opp": "BUF",
   "game": "BUF@DEN",
   "salary": 6000,
   "fppg": 0.4,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4689114",
   "name": "Jaxson Dart",
   "pos": "QB",
   "team": "NYG",
   "opp": "DET",
   "game": "NYG@DET",
   "salary": 6000,
   "fppg": 13.7,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-11252",
   "name": "Joe Flacco",
   "pos": "QB",
   "team": "CIN",
   "opp": "IND",
   "game": "CIN@IND",
   "salary": 6000,
   "fppg": 0.4,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-3044720",
   "name": "Joshua Dobbs",
   "pos": "QB",
   "team": "DET",
   "opp": "NYG",
   "game": "NYG@DET",
   "salary": 6000,
   "fppg": 0,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-3115293",
   "name": "Kyle Allen",
   "pos": "QB",
   "team": "BUF",
   "opp": "DEN",
   "game": "BUF@DEN",
   "salary": 6000,
   "fppg": -0.2,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-3059989",
   "name": "Nick Mullens",
   "pos": "QB",
   "team": "SEA",
   "opp": "LAR",
   "game": "LAR@SEA",
   "salary": 6000,
   "fppg": -0.3,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4568490",
   "name": "RJ Harvey",
   "pos": "RB",
   "team": "DEN",
   "opp": "BUF",
   "game": "BUF@DEN",
   "salary": 6000,
   "fppg": 10,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4259553",
   "name": "Stetson Bennett IV",
   "pos": "QB",
   "team": "LAR",
   "opp": "SEA",
   "game": "LAR@SEA",
   "salary": 6000,
   "fppg": 0.7,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-14163",
   "name": "Tyrod Taylor",
   "pos": "QB",
   "team": "GB",
   "opp": "CHI",
   "game": "GB@CHI",
   "salary": 6000,
   "fppg": 0.1,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-4887558",
   "name": "Emanuel Wilson",
   "pos": "RB",
   "team": "SEA",
   "opp": "LAR",
   "game": "LAR@SEA",
   "salary": 5900,
   "fppg": 9.3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3916433",
   "name": "Jakobi Meyers",
   "pos": "WR",
   "team": "JAX",
   "opp": "DAL",
   "game": "JAX@DAL",
   "salary": 5900,
   "fppg": 8.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-5081432",
   "name": "Antonio Williams",
   "pos": "WR",
   "team": "WSH",
   "opp": "MIN",
   "game": "WSH@MIN",
   "salary": 5800,
   "fppg": 8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4360238",
   "name": "Dameon Pierce",
   "pos": "RB",
   "team": "CHI",
   "opp": "GB",
   "game": "GB@CHI",
   "salary": 5800,
   "fppg": 8.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3929630",
   "name": "Saquon Barkley",
   "pos": "RB",
   "team": "PHI",
   "opp": "HOU",
   "game": "HOU@PHI",
   "salary": 5800,
   "fppg": 9,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4361050",
   "name": "Isaiah Likely",
   "pos": "TE",
   "team": "NYG",
   "opp": "DET",
   "game": "NYG@DET",
   "salary": 5700,
   "fppg": 12.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4361529",
   "name": "Isiah Pacheco",
   "pos": "RB",
   "team": "DET",
   "opp": "NYG",
   "game": "NYG@DET",
   "salary": 5700,
   "fppg": 8.2,
   "inj": "Q",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4372016",
   "name": "Jaylen Waddle",
   "pos": "WR",
   "team": "DEN",
   "opp": "BUF",
   "game": "BUF@DEN",
   "salary": 5700,
   "fppg": 7.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4429205",
   "name": "Jordan Addison",
   "pos": "WR",
   "team": "MIN",
   "opp": "WSH",
   "game": "WSH@MIN",
   "salary": 5700,
   "fppg": 7.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4366031",
   "name": "Tank Dell",
   "pos": "WR",
   "team": "HOU",
   "opp": "PHI",
   "game": "HOU@PHI",
   "salary": 5700,
   "fppg": 7.6,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4686422",
   "name": "Xavier Hutchinson",
   "pos": "WR",
   "team": "HOU",
   "opp": "PHI",
   "game": "HOU@PHI",
   "salary": 5600,
   "fppg": 7.2,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4360569",
   "name": "Jordan Mason",
   "pos": "RB",
   "team": "MIN",
   "opp": "WSH",
   "game": "WSH@MIN",
   "salary": 5500,
   "fppg": 7.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4429022",
   "name": "Kayshon Boutte",
   "pos": "WR",
   "team": "HOU",
   "opp": "PHI",
   "game": "HOU@PHI",
   "salary": 5500,
   "fppg": 6.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-5083754",
   "name": "Ryan Flournoy",
   "pos": "WR",
   "team": "DAL",
   "opp": "JAX",
   "game": "JAX@DAL",
   "salary": 5500,
   "fppg": 6.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4429059",
   "name": "Woody Marks",
   "pos": "RB",
   "team": "HOU",
   "opp": "PHI",
   "game": "HOU@PHI",
   "salary": 5500,
   "fppg": 7.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-2977187",
   "name": "Cooper Kupp",
   "pos": "WR",
   "team": "SEA",
   "opp": "LAR",
   "game": "LAR@SEA",
   "salary": 5400,
   "fppg": 6.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4870795",
   "name": "Makai Lemon",
   "pos": "WR",
   "team": "PHI",
   "opp": "HOU",
   "game": "HOU@PHI",
   "salary": 5400,
   "fppg": 6.3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4362619",
   "name": "Chris Rodriguez Jr.",
   "pos": "RB",
   "team": "JAX",
   "opp": "DAL",
   "game": "JAX@DAL",
   "salary": 5300,
   "fppg": 6.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4241985",
   "name": "J.K. Dobbins",
   "pos": "RB",
   "team": "JAX",
   "opp": "DAL",
   "game": "JAX@DAL",
   "salary": 5300,
   "fppg": 6.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-2973405",
   "name": "Kalif Raymond",
   "pos": "WR",
   "team": "CHI",
   "opp": "GB",
   "game": "GB@CHI",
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
   "opp": "DEN",
   "game": "BUF@DEN",
   "salary": 5300,
   "fppg": 6.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4682648",
   "name": "Malachi Fields",
   "pos": "WR",
   "team": "NYG",
   "opp": "DET",
   "game": "NYG@DET",
   "salary": 5300,
   "fppg": 6.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4431487",
   "name": "Savion Williams",
   "pos": "WR",
   "team": "GB",
   "opp": "CHI",
   "game": "GB@CHI",
   "salary": 5300,
   "fppg": 5.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4036133",
   "name": "T.J. Hockenson",
   "pos": "TE",
   "team": "MIN",
   "opp": "WSH",
   "game": "WSH@MIN",
   "salary": 5300,
   "fppg": 9.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4567156",
   "name": "Treylon Burks",
   "pos": "WR",
   "team": "WSH",
   "opp": "MIN",
   "game": "WSH@MIN",
   "salary": 5300,
   "fppg": 6,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4715355",
   "name": "Darius Cooper",
   "pos": "WR",
   "team": "PHI",
   "opp": "HOU",
   "game": "HOU@PHI",
   "salary": 5200,
   "fppg": 5.5,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4429939",
   "name": "Jawhar Jordan",
   "pos": "RB",
   "team": "HOU",
   "opp": "PHI",
   "game": "HOU@PHI",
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
   "opp": "MIN",
   "game": "WSH@MIN",
   "salary": 5200,
   "fppg": 5.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3116389",
   "name": "Samaje Perine",
   "pos": "RB",
   "team": "CIN",
   "opp": "IND",
   "game": "CIN@IND",
   "salary": 5200,
   "fppg": 5.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4385690",
   "name": "Dalton Kincaid",
   "pos": "TE",
   "team": "BUF",
   "opp": "DEN",
   "game": "BUF@DEN",
   "salary": 5100,
   "fppg": 7.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4879194",
   "name": "Josh Cameron",
   "pos": "WR",
   "team": "JAX",
   "opp": "DAL",
   "game": "JAX@DAL",
   "salary": 5100,
   "fppg": 5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4710855",
   "name": "Konata Mumpfield",
   "pos": "WR",
   "team": "LAR",
   "opp": "SEA",
   "game": "LAR@SEA",
   "salary": 5100,
   "fppg": 5.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4429023",
   "name": "MarShawn Lloyd",
   "pos": "RB",
   "team": "GB",
   "opp": "CHI",
   "game": "GB@CHI",
   "salary": 5100,
   "fppg": 5.3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4432708",
   "name": "Marvin Harrison Jr.",
   "pos": "WR",
   "team": "HOU",
   "opp": "PHI",
   "game": "HOU@PHI",
   "salary": 5100,
   "fppg": 5.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4430027",
   "name": "Sam LaPorta",
   "pos": "TE",
   "team": "DET",
   "opp": "NYG",
   "game": "NYG@DET",
   "salary": 5100,
   "fppg": 7.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4431459",
   "name": "Tyler Warren",
   "pos": "TE",
   "team": "IND",
   "opp": "CIN",
   "game": "CIN@IND",
   "salary": 5100,
   "fppg": 7.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3068267",
   "name": "Austin Ekeler",
   "pos": "RB",
   "team": "WSH",
   "opp": "MIN",
   "game": "WSH@MIN",
   "salary": 5000,
   "fppg": 4.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3128429",
   "name": "Courtland Sutton",
   "pos": "WR",
   "team": "DEN",
   "opp": "BUF",
   "game": "BUF@DEN",
   "salary": 5000,
   "fppg": 4.3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3121023",
   "name": "Dallas Goedert",
   "pos": "TE",
   "team": "PHI",
   "opp": "HOU",
   "game": "HOU@PHI",
   "salary": 5000,
   "fppg": 7.1,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4040761",
   "name": "Devin Singletary",
   "pos": "RB",
   "team": "NYG",
   "opp": "DET",
   "game": "NYG@DET",
   "salary": 5000,
   "fppg": 4.6,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4241555",
   "name": "Elijah Mitchell",
   "pos": "RB",
   "team": "PHI",
   "opp": "HOU",
   "game": "HOU@PHI",
   "salary": 5000,
   "fppg": 4.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-15818",
   "name": "Keenan Allen",
   "pos": "WR",
   "team": "IND",
   "opp": "CIN",
   "game": "CIN@IND",
   "salary": 5000,
   "fppg": 4.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4686468",
   "name": "Seth McGowan",
   "pos": "RB",
   "team": "IND",
   "opp": "CIN",
   "game": "CIN@IND",
   "salary": 5000,
   "fppg": 4.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4360516",
   "name": "Tyrone Tracy Jr.",
   "pos": "RB",
   "team": "NYG",
   "opp": "DET",
   "game": "NYG@DET",
   "salary": 5000,
   "fppg": 4.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4430539",
   "name": "Brenton Strange",
   "pos": "TE",
   "team": "JAX",
   "opp": "DAL",
   "game": "JAX@DAL",
   "salary": 4900,
   "fppg": 6.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3149687",
   "name": "Chris Brooks",
   "pos": "RB",
   "team": "GB",
   "opp": "CHI",
   "game": "GB@CHI",
   "salary": 4900,
   "fppg": 4.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4723086",
   "name": "Colston Loveland",
   "pos": "TE",
   "team": "CHI",
   "opp": "GB",
   "game": "GB@CHI",
   "salary": 4900,
   "fppg": 6.7,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3117256",
   "name": "Dalton Schultz",
   "pos": "TE",
   "team": "HOU",
   "opp": "PHI",
   "game": "HOU@PHI",
   "salary": 4900,
   "fppg": 6.3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4688813",
   "name": "Josh Downs",
   "pos": "WR",
   "team": "IND",
   "opp": "CIN",
   "game": "CIN@IND",
   "salary": 4900,
   "fppg": 4.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3116164",
   "name": "Mike Gesicki",
   "pos": "TE",
   "team": "CIN",
   "opp": "IND",
   "game": "CIN@IND",
   "salary": 4900,
   "fppg": 6.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3915411",
   "name": "Ty Johnson",
   "pos": "RB",
   "team": "BUF",
   "opp": "DEN",
   "game": "BUF@DEN",
   "salary": 4900,
   "fppg": 4.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4576297",
   "name": "AJ Barner",
   "pos": "TE",
   "team": "SEA",
   "opp": "LAR",
   "game": "LAR@SEA",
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
   "opp": "IND",
   "game": "CIN@IND",
   "salary": 4800,
   "fppg": 3.6,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-5123663",
   "name": "Isaac TeSlaa",
   "pos": "WR",
   "team": "DET",
   "opp": "NYG",
   "game": "NYG@DET",
   "salary": 4800,
   "fppg": 3.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3676833",
   "name": "KaVontae Turpin",
   "pos": "WR",
   "team": "DAL",
   "opp": "JAX",
   "game": "JAX@DAL",
   "salary": 4800,
   "fppg": 3.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3051889",
   "name": "Laquon Treadwell",
   "pos": "WR",
   "team": "IND",
   "opp": "CIN",
   "game": "CIN@IND",
   "salary": 4800,
   "fppg": 3.6,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4050373",
   "name": "Quez Watkins",
   "pos": "WR",
   "team": "IND",
   "opp": "CIN",
   "game": "CIN@IND",
   "salary": 4800,
   "fppg": 3.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4032473",
   "name": "Rashid Shaheed",
   "pos": "WR",
   "team": "SEA",
   "opp": "LAR",
   "game": "LAR@SEA",
   "salary": 4800,
   "fppg": 3.6,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4432773",
   "name": "Brian Thomas Jr.",
   "pos": "WR",
   "team": "JAX",
   "opp": "DAL",
   "game": "JAX@DAL",
   "salary": 4700,
   "fppg": 3.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4360635",
   "name": "Chig Okonkwo",
   "pos": "TE",
   "team": "WSH",
   "opp": "MIN",
   "game": "WSH@MIN",
   "salary": 4700,
   "fppg": 4.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4040655",
   "name": "Darnell Mooney",
   "pos": "WR",
   "team": "NYG",
   "opp": "DET",
   "game": "NYG@DET",
   "salary": 4700,
   "fppg": 3.3,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4242355",
   "name": "Jake Ferguson",
   "pos": "TE",
   "team": "DAL",
   "opp": "JAX",
   "game": "JAX@DAL",
   "salary": 4700,
   "fppg": 5,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4249836",
   "name": "Pierre Strong Jr.",
   "pos": "RB",
   "team": "GB",
   "opp": "CHI",
   "game": "GB@CHI",
   "salary": 4700,
   "fppg": 3.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4243315",
   "name": "Salvon Ahmed",
   "pos": "RB",
   "team": "CHI",
   "opp": "GB",
   "game": "GB@CHI",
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
   "opp": "NYG",
   "game": "NYG@DET",
   "salary": 4700,
   "fppg": 3.3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-2573401",
   "name": "Tyler Higbee",
   "pos": "TE",
   "team": "LAR",
   "opp": "SEA",
   "game": "LAR@SEA",
   "salary": 4700,
   "fppg": 4.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4427278",
   "name": "Xavier Gipson",
   "pos": "WR",
   "team": "NYG",
   "opp": "DET",
   "game": "NYG@DET",
   "salary": 4700,
   "fppg": 3.3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4368003",
   "name": "Andrei Iosivas",
   "pos": "WR",
   "team": "CIN",
   "opp": "IND",
   "game": "CIN@IND",
   "salary": 4600,
   "fppg": 2.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4429684",
   "name": "Anthony Gould",
   "pos": "WR",
   "team": "IND",
   "opp": "CIN",
   "game": "CIN@IND",
   "salary": 4600,
   "fppg": 2.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4061956",
   "name": "Ashton Dulin",
   "pos": "WR",
   "team": "IND",
   "opp": "CIN",
   "game": "CIN@IND",
   "salary": 4600,
   "fppg": 2.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4242557",
   "name": "Colby Parkinson",
   "pos": "TE",
   "team": "LAR",
   "opp": "SEA",
   "game": "LAR@SEA",
   "salary": 4600,
   "fppg": 4.3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4241372",
   "name": "Hollywood Brown",
   "pos": "WR",
   "team": "PHI",
   "opp": "HOU",
   "game": "HOU@PHI",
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
   "opp": "CHI",
   "game": "GB@CHI",
   "salary": 4600,
   "fppg": 2.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4429013",
   "name": "Tank Bigsby",
   "pos": "RB",
   "team": "PHI",
   "opp": "HOU",
   "game": "HOU@PHI",
   "salary": 4600,
   "fppg": 2.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4431545",
   "name": "Will Shipley",
   "pos": "RB",
   "team": "PHI",
   "opp": "HOU",
   "game": "HOU@PHI",
   "salary": 4600,
   "fppg": 2.8,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4386544",
   "name": "Xavier Smith",
   "pos": "WR",
   "team": "LAR",
   "opp": "SEA",
   "game": "LAR@SEA",
   "salary": 4600,
   "fppg": 2.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3051876",
   "name": "Evan Engram",
   "pos": "TE",
   "team": "DEN",
   "opp": "BUF",
   "game": "BUF@DEN",
   "salary": 4500,
   "fppg": 3.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4372519",
   "name": "Jashaun Corbin",
   "pos": "RB",
   "team": "DAL",
   "opp": "JAX",
   "game": "JAX@DAL",
   "salary": 4500,
   "fppg": 2.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4686472",
   "name": "Marvin Mims Jr.",
   "pos": "WR",
   "team": "DEN",
   "opp": "BUF",
   "game": "BUF@DEN",
   "salary": 4500,
   "fppg": 2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-DEF-MIN",
   "name": "Minnesota Vikings",
   "pos": "D",
   "team": "MIN",
   "opp": "WSH",
   "game": "WSH@MIN",
   "salary": 4500,
   "fppg": 9.9,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4430656",
   "name": "Myles Price",
   "pos": "WR",
   "team": "MIN",
   "opp": "WSH",
   "game": "WSH@MIN",
   "salary": 4500,
   "fppg": 2.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4241457",
   "name": "Najee Harris",
   "pos": "RB",
   "team": "NYG",
   "opp": "DET",
   "game": "NYG@DET",
   "salary": 4500,
   "fppg": 2.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4426386",
   "name": "Roschon Johnson",
   "pos": "RB",
   "team": "CHI",
   "opp": "GB",
   "game": "GB@CHI",
   "salary": 4500,
   "fppg": 2.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4597703",
   "name": "Tory Horton",
   "pos": "WR",
   "team": "SEA",
   "opp": "LAR",
   "game": "LAR@SEA",
   "salary": 4500,
   "fppg": 2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4431280",
   "name": "Troy Franklin",
   "pos": "WR",
   "team": "DEN",
   "opp": "BUF",
   "game": "BUF@DEN",
   "salary": 4500,
   "fppg": 2.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4360797",
   "name": "Tutu Atwell",
   "pos": "WR",
   "team": "LAR",
   "opp": "SEA",
   "game": "LAR@SEA",
   "salary": 4500,
   "fppg": 2.3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3930066",
   "name": "Van Jefferson",
   "pos": "WR",
   "team": "WSH",
   "opp": "MIN",
   "game": "WSH@MIN",
   "salary": 4500,
   "fppg": 2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4869748",
   "name": "Zavion Thomas",
   "pos": "WR",
   "team": "CHI",
   "opp": "GB",
   "game": "GB@CHI",
   "salary": 4500,
   "fppg": 2.3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-2576336",
   "name": "Ameer Abdullah",
   "pos": "RB",
   "team": "JAX",
   "opp": "DAL",
   "game": "JAX@DAL",
   "salary": 4400,
   "fppg": 1.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4360967",
   "name": "Brevyn Spann-Ford",
   "pos": "TE",
   "team": "DAL",
   "opp": "JAX",
   "game": "JAX@DAL",
   "salary": 4400,
   "fppg": 2.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-5092508",
   "name": "Colbie Young",
   "pos": "WR",
   "team": "CIN",
   "opp": "IND",
   "game": "CIN@IND",
   "salary": 4400,
   "fppg": 1.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4874509",
   "name": "DJ Giddens",
   "pos": "RB",
   "team": "IND",
   "opp": "CIN",
   "game": "CIN@IND",
   "salary": 4400,
   "fppg": 1.6,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3886598",
   "name": "Jauan Jennings",
   "pos": "WR",
   "team": "MIN",
   "opp": "WSH",
   "game": "WSH@MIN",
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
   "opp": "PHI",
   "game": "HOU@PHI",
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
   "opp": "DAL",
   "game": "JAX@DAL",
   "salary": 4400,
   "fppg": 2.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-DEF-SEA",
   "name": "Seattle Seahawks",
   "pos": "D",
   "team": "SEA",
   "opp": "LAR",
   "game": "LAR@SEA",
   "salary": 4400,
   "fppg": 8.9,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4565185",
   "name": "Tai Felton",
   "pos": "WR",
   "team": "MIN",
   "opp": "WSH",
   "game": "WSH@MIN",
   "salary": 4400,
   "fppg": 1.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4685415",
   "name": "Travis Hunter",
   "pos": "WR",
   "team": "JAX",
   "opp": "DAL",
   "game": "JAX@DAL",
   "salary": 4400,
   "fppg": 1.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4362748",
   "name": "Tyler Badie",
   "pos": "RB",
   "team": "DEN",
   "opp": "BUF",
   "game": "BUF@DEN",
   "salary": 4400,
   "fppg": 1.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4241476",
   "name": "Tyrell Shavers",
   "pos": "WR",
   "team": "BUF",
   "opp": "DEN",
   "game": "BUF@DEN",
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
   "opp": "BUF",
   "game": "BUF@DEN",
   "salary": 4300,
   "fppg": 2.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4259305",
   "name": "Bo Melton",
   "pos": "WR",
   "team": "GB",
   "opp": "CHI",
   "game": "GB@CHI",
   "salary": 4300,
   "fppg": 1.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-5153650",
   "name": "Davon Booth",
   "pos": "RB",
   "team": "IND",
   "opp": "CIN",
   "game": "CIN@IND",
   "salary": 4300,
   "fppg": 1.2,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-3930086",
   "name": "Dawson Knox",
   "pos": "TE",
   "team": "BUF",
   "opp": "DEN",
   "game": "BUF@DEN",
   "salary": 4300,
   "fppg": 2.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3127310",
   "name": "Drew Sample",
   "pos": "TE",
   "team": "CIN",
   "opp": "IND",
   "game": "CIN@IND",
   "salary": 4300,
   "fppg": 2.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4431574",
   "name": "Eli Stowers",
   "pos": "TE",
   "team": "PHI",
   "opp": "HOU",
   "game": "HOU@PHI",
   "salary": 4300,
   "fppg": 2,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4372414",
   "name": "Elijah Moore",
   "pos": "WR",
   "team": "PHI",
   "opp": "HOU",
   "game": "HOU@PHI",
   "salary": 4300,
   "fppg": 1.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4362478",
   "name": "Emari Demercado",
   "pos": "RB",
   "team": "HOU",
   "opp": "PHI",
   "game": "HOU@PHI",
   "salary": 4300,
   "fppg": 1.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3843945",
   "name": "Foster Moreau",
   "pos": "TE",
   "team": "HOU",
   "opp": "PHI",
   "game": "HOU@PHI",
   "salary": 4300,
   "fppg": 2.3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-5150662",
   "name": "Hayden Large",
   "pos": "TE",
   "team": "CHI",
   "opp": "GB",
   "game": "GB@CHI",
   "salary": 4300,
   "fppg": 2.1,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4429202",
   "name": "Israel Abanikanda",
   "pos": "RB",
   "team": "DAL",
   "opp": "JAX",
   "game": "JAX@DAL",
   "salary": 4300,
   "fppg": 1.5,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4635009",
   "name": "J. Michael Sturdivant",
   "pos": "WR",
   "team": "GB",
   "opp": "CHI",
   "game": "GB@CHI",
   "salary": 4300,
   "fppg": 1.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-5085189",
   "name": "Jack Endries",
   "pos": "TE",
   "team": "CIN",
   "opp": "IND",
   "game": "CIN@IND",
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
   "opp": "PHI",
   "game": "HOU@PHI",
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
   "opp": "PHI",
   "game": "HOU@PHI",
   "salary": 4300,
   "fppg": 1.2,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4690070",
   "name": "Mitchell Tinsley",
   "pos": "WR",
   "team": "CIN",
   "opp": "IND",
   "game": "CIN@IND",
   "salary": 4300,
   "fppg": 1.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4383440",
   "name": "Nate Adkins",
   "pos": "TE",
   "team": "DEN",
   "opp": "BUF",
   "game": "BUF@DEN",
   "salary": 4300,
   "fppg": 2.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4243003",
   "name": "Ronnie Rivers",
   "pos": "RB",
   "team": "LAR",
   "opp": "SEA",
   "game": "LAR@SEA",
   "salary": 4300,
   "fppg": 1.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4429148",
   "name": "Theo Johnson",
   "pos": "TE",
   "team": "NYG",
   "opp": "DET",
   "game": "NYG@DET",
   "salary": 4300,
   "fppg": 1.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4690923",
   "name": "Ben Sinnott",
   "pos": "TE",
   "team": "WSH",
   "opp": "MIN",
   "game": "WSH@MIN",
   "salary": 4200,
   "fppg": 1.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4433959",
   "name": "Ben Yurosek",
   "pos": "TE",
   "team": "MIN",
   "opp": "WSH",
   "game": "WSH@MIN",
   "salary": 4200,
   "fppg": 1.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4257188",
   "name": "Charlie Jones",
   "pos": "WR",
   "team": "NYG",
   "opp": "DET",
   "game": "NYG@DET",
   "salary": 4200,
   "fppg": 0.6,
   "inj": "O",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-DEF-CHI",
   "name": "Chicago Bears",
   "pos": "D",
   "team": "CHI",
   "opp": "GB",
   "game": "GB@CHI",
   "salary": 4200,
   "fppg": 7.7,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4605951",
   "name": "CJ Daniels",
   "pos": "WR",
   "team": "LAR",
   "opp": "SEA",
   "game": "LAR@SEA",
   "salary": 4200,
   "fppg": 0.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4391845",
   "name": "Cody Schrader",
   "pos": "RB",
   "team": "DEN",
   "opp": "BUF",
   "game": "BUF@DEN",
   "salary": 4200,
   "fppg": 0.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4241983",
   "name": "Cody White",
   "pos": "WR",
   "team": "MIN",
   "opp": "WSH",
   "game": "WSH@MIN",
   "salary": 4200,
   "fppg": 0.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4240631",
   "name": "DeeJay Dallas",
   "pos": "RB",
   "team": "MIN",
   "opp": "WSH",
   "game": "WSH@MIN",
   "salary": 4200,
   "fppg": 0.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4683151",
   "name": "Deion Burks",
   "pos": "WR",
   "team": "IND",
   "opp": "CIN",
   "game": "CIN@IND",
   "salary": 4200,
   "fppg": 1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4691889",
   "name": "Greg Desrosiers Jr.",
   "pos": "RB",
   "team": "NYG",
   "opp": "DET",
   "game": "NYG@DET",
   "salary": 4200,
   "fppg": 0.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-DEF-JAX",
   "name": "Jacksonville Jaguars",
   "pos": "D",
   "team": "JAX",
   "opp": "DAL",
   "game": "JAX@DAL",
   "salary": 4200,
   "fppg": 7.5,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4683111",
   "name": "Jaden Bradley",
   "pos": "WR",
   "team": "WSH",
   "opp": "MIN",
   "game": "WSH@MIN",
   "salary": 4200,
   "fppg": 1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-5160110",
   "name": "Jahdae Walker",
   "pos": "WR",
   "team": "CHI",
   "opp": "GB",
   "game": "GB@CHI",
   "salary": 4200,
   "fppg": 0.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4360637",
   "name": "Jeshaun Jones",
   "pos": "WR",
   "team": "MIN",
   "opp": "WSH",
   "game": "WSH@MIN",
   "salary": 4200,
   "fppg": 0.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4426485",
   "name": "Jonathan Mingo",
   "pos": "WR",
   "team": "DAL",
   "opp": "JAX",
   "game": "JAX@DAL",
   "salary": 4200,
   "fppg": 0.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3054212",
   "name": "Jonnu Smith",
   "pos": "TE",
   "team": "GB",
   "opp": "CHI",
   "game": "GB@CHI",
   "salary": 4200,
   "fppg": 1.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4039057",
   "name": "Lil'Jordan Humphrey",
   "pos": "WR",
   "team": "DEN",
   "opp": "BUF",
   "game": "BUF@DEN",
   "salary": 4200,
   "fppg": 0.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4833029",
   "name": "Max Klare",
   "pos": "TE",
   "team": "LAR",
   "opp": "SEA",
   "game": "LAR@SEA",
   "salary": 4200,
   "fppg": 1.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4431562",
   "name": "Phil Mafah",
   "pos": "RB",
   "team": "NYG",
   "opp": "DET",
   "game": "NYG@DET",
   "salary": 4200,
   "fppg": 0.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4429501",
   "name": "Ray Davis",
   "pos": "RB",
   "team": "BUF",
   "opp": "DEN",
   "game": "BUF@DEN",
   "salary": 4200,
   "fppg": 0.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4685504",
   "name": "Sam Roush",
   "pos": "TE",
   "team": "CHI",
   "opp": "GB",
   "game": "GB@CHI",
   "salary": 4200,
   "fppg": 1.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4430191",
   "name": "Skyy Moore",
   "pos": "WR",
   "team": "GB",
   "opp": "CHI",
   "game": "GB@CHI",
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
   "opp": "HOU",
   "game": "HOU@PHI",
   "salary": 4200,
   "fppg": 1.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3929914",
   "name": "Adam Prentice",
   "pos": "RB",
   "team": "DEN",
   "opp": "BUF",
   "game": "BUF@DEN",
   "salary": 4100,
   "fppg": 0.3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4239934",
   "name": "AJ Dillon",
   "pos": "RB",
   "team": "PHI",
   "opp": "HOU",
   "game": "HOU@PHI",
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
   "opp": "LAR",
   "game": "LAR@SEA",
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
   "opp": "HOU",
   "game": "HOU@PHI",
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
   "opp": "NYG",
   "game": "NYG@DET",
   "salary": 4100,
   "fppg": 1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4426496",
   "name": "Cade Stover",
   "pos": "TE",
   "team": "HOU",
   "opp": "PHI",
   "game": "HOU@PHI",
   "salary": 4100,
   "fppg": 0.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4808759",
   "name": "Camden Brown",
   "pos": "WR",
   "team": "DAL",
   "opp": "JAX",
   "game": "JAX@DAL",
   "salary": 4100,
   "fppg": 0.3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4714365",
   "name": "Carson Steele",
   "pos": "RB",
   "team": "PHI",
   "opp": "HOU",
   "game": "HOU@PHI",
   "salary": 4100,
   "fppg": 0.5,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-DEF-CIN",
   "name": "Cincinnati Bengals",
   "pos": "D",
   "team": "CIN",
   "opp": "IND",
   "game": "CIN@IND",
   "salary": 4100,
   "fppg": 6.6,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-5085024",
   "name": "CJ Williams",
   "pos": "WR",
   "team": "JAX",
   "opp": "DAL",
   "game": "JAX@DAL",
   "salary": 4100,
   "fppg": 0.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4578436",
   "name": "Coleman Owen",
   "pos": "WR",
   "team": "GB",
   "opp": "CHI",
   "game": "GB@CHI",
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
   "opp": "MIN",
   "game": "WSH@MIN",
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
   "opp": "PHI",
   "game": "HOU@PHI",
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
   "opp": "BUF",
   "game": "BUF@DEN",
   "salary": 4100,
   "fppg": 7,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-DEF-DET",
   "name": "Detroit Lions",
   "pos": "D",
   "team": "DET",
   "opp": "NYG",
   "game": "NYG@DET",
   "salary": 4100,
   "fppg": 6.7,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-2975863",
   "name": "Eric Saubert",
   "pos": "TE",
   "team": "SEA",
   "opp": "LAR",
   "game": "LAR@SEA",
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
   "opp": "DEN",
   "game": "BUF@DEN",
   "salary": 4100,
   "fppg": 0.2,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-DEF-GB",
   "name": "Green Bay Packers",
   "pos": "D",
   "team": "GB",
   "opp": "CHI",
   "game": "GB@CHI",
   "salary": 4100,
   "fppg": 6.7,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4383396",
   "name": "Hunter Luepke",
   "pos": "RB",
   "team": "DAL",
   "opp": "JAX",
   "game": "JAX@DAL",
   "salary": 4100,
   "fppg": 0.6,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4602788",
   "name": "Jackson Meeks",
   "pos": "WR",
   "team": "DET",
   "opp": "NYG",
   "game": "NYG@DET",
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
   "opp": "NYG",
   "game": "NYG@DET",
   "salary": 4100,
   "fppg": 0.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4361988",
   "name": "James Mitchell",
   "pos": "TE",
   "team": "DAL",
   "opp": "JAX",
   "game": "JAX@DAL",
   "salary": 4100,
   "fppg": 0.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4048228",
   "name": "John Bates",
   "pos": "TE",
   "team": "WSH",
   "opp": "MIN",
   "game": "WSH@MIN",
   "salary": 4100,
   "fppg": 0.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3052096",
   "name": "Johnny Mundt",
   "pos": "TE",
   "team": "PHI",
   "opp": "HOU",
   "game": "HOU@PHI",
   "salary": 4100,
   "fppg": 0.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4685246",
   "name": "Kaytron Allen",
   "pos": "RB",
   "team": "WSH",
   "opp": "MIN",
   "game": "WSH@MIN",
   "salary": 4100,
   "fppg": 0.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4688552",
   "name": "Keleki Latu",
   "pos": "TE",
   "team": "BUF",
   "opp": "DEN",
   "game": "BUF@DEN",
   "salary": 4100,
   "fppg": 1,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4599739",
   "name": "Kendre Miller",
   "pos": "RB",
   "team": "DAL",
   "opp": "JAX",
   "game": "JAX@DAL",
   "salary": 4100,
   "fppg": 0.3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4911851",
   "name": "LeQuint Allen Jr.",
   "pos": "RB",
   "team": "JAX",
   "opp": "DAL",
   "game": "JAX@DAL",
   "salary": 4100,
   "fppg": 0.4,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4372096",
   "name": "Luke Schoonmaker",
   "pos": "TE",
   "team": "DAL",
   "opp": "JAX",
   "game": "JAX@DAL",
   "salary": 4100,
   "fppg": 0.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-2975417",
   "name": "Patrick Ricard",
   "pos": "RB",
   "team": "NYG",
   "opp": "DET",
   "game": "NYG@DET",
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
   "opp": "MIN",
   "game": "WSH@MIN",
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
   "opp": "IND",
   "game": "CIN@IND",
   "salary": 4100,
   "fppg": 0.3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4917427",
   "name": "Tanner Koziol",
   "pos": "TE",
   "team": "JAX",
   "opp": "DAL",
   "game": "JAX@DAL",
   "salary": 4100,
   "fppg": 0.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4245144",
   "name": "Tay Martin",
   "pos": "WR",
   "team": "DET",
   "opp": "NYG",
   "game": "NYG@DET",
   "salary": 4100,
   "fppg": 0.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4590292",
   "name": "Thomas Fidone II",
   "pos": "TE",
   "team": "NYG",
   "opp": "DET",
   "game": "NYG@DET",
   "salary": 4100,
   "fppg": 0.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3915486",
   "name": "Tyler Conklin",
   "pos": "TE",
   "team": "DET",
   "opp": "NYG",
   "game": "NYG@DET",
   "salary": 4100,
   "fppg": 0.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4035693",
   "name": "Velus Jones Jr.",
   "pos": "RB",
   "team": "SEA",
   "opp": "LAR",
   "game": "LAR@SEA",
   "salary": 4100,
   "fppg": 0.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4360078",
   "name": "Alec Pierce",
   "pos": "WR",
   "team": "IND",
   "opp": "CIN",
   "game": "CIN@IND",
   "salary": 4000,
   "fppg": 4.9,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-3123075",
   "name": "Braxton Berrios",
   "pos": "WR",
   "team": "NYG",
   "opp": "DET",
   "game": "NYG@DET",
   "salary": 4000,
   "fppg": 0,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4362504",
   "name": "Brevin Jordan",
   "pos": "TE",
   "team": "HOU",
   "opp": "PHI",
   "game": "HOU@PHI",
   "salary": 4000,
   "fppg": 0.3,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-2531358",
   "name": "Chris Manhertz",
   "pos": "TE",
   "team": "NYG",
   "opp": "DET",
   "game": "NYG@DET",
   "salary": 4000,
   "fppg": 0.1,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-4258595",
   "name": "Cole Kmet",
   "pos": "TE",
   "team": "CHI",
   "opp": "GB",
   "game": "GB@CHI",
   "salary": 4000,
   "fppg": 2.8,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4361088",
   "name": "Colson Yankoff",
   "pos": "TE",
   "team": "WSH",
   "opp": "MIN",
   "game": "WSH@MIN",
   "salary": 4000,
   "fppg": 0.3,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-16800",
   "name": "Davante Adams",
   "pos": "WR",
   "team": "LAR",
   "opp": "SEA",
   "game": "LAR@SEA",
   "salary": 4000,
   "fppg": 15.5,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4035538",
   "name": "David Montgomery",
   "pos": "RB",
   "team": "HOU",
   "opp": "PHI",
   "game": "HOU@PHI",
   "salary": 4000,
   "fppg": 8.8,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4426553",
   "name": "Davis Allen",
   "pos": "TE",
   "team": "LAR",
   "opp": "SEA",
   "game": "LAR@SEA",
   "salary": 4000,
   "fppg": 3.4,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-2580216",
   "name": "DeAndre Carter",
   "pos": "WR",
   "team": "DET",
   "opp": "NYG",
   "game": "NYG@DET",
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
   "opp": "WSH",
   "game": "WSH@MIN",
   "salary": 4000,
   "fppg": 0.8,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4428850",
   "name": "Dontayvion Wicks",
   "pos": "WR",
   "team": "PHI",
   "opp": "HOU",
   "game": "HOU@PHI",
   "salary": 4000,
   "fppg": 7.3,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4722908",
   "name": "Drew Ogletree",
   "pos": "TE",
   "team": "IND",
   "opp": "CIN",
   "game": "CIN@IND",
   "salary": 4000,
   "fppg": 0.3,
   "inj": "Q",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-4361577",
   "name": "Dyami Brown",
   "pos": "WR",
   "team": "WSH",
   "opp": "MIN",
   "game": "WSH@MIN",
   "salary": 4000,
   "fppg": 1.8,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4678006",
   "name": "Elijah Arroyo",
   "pos": "TE",
   "team": "SEA",
   "opp": "LAR",
   "game": "LAR@SEA",
   "salary": 4000,
   "fppg": 0.4,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4427834",
   "name": "Erick All Jr.",
   "pos": "TE",
   "team": "CIN",
   "opp": "IND",
   "game": "CIN@IND",
   "salary": 4000,
   "fppg": 1.6,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4708049",
   "name": "Gavin Bartholomew",
   "pos": "TE",
   "team": "MIN",
   "opp": "WSH",
   "game": "WSH@MIN",
   "salary": 4000,
   "fppg": 1.7,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4429835",
   "name": "George Holani",
   "pos": "RB",
   "team": "SEA",
   "opp": "LAR",
   "game": "LAR@SEA",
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
   "opp": "HOU",
   "game": "HOU@PHI",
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
   "opp": "DEN",
   "game": "BUF@DEN",
   "salary": 4000,
   "fppg": 0,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-DEF-HOU",
   "name": "Houston Texans",
   "pos": "D",
   "team": "HOU",
   "opp": "PHI",
   "game": "HOU@PHI",
   "salary": 4000,
   "fppg": 6.3,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4573699",
   "name": "Jackson Hawes",
   "pos": "TE",
   "team": "BUF",
   "opp": "DEN",
   "game": "BUF@DEN",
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
   "opp": "LAR",
   "game": "LAR@SEA",
   "salary": 4000,
   "fppg": 5.9,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4692590",
   "name": "Jalin Hyatt",
   "pos": "WR",
   "team": "NYG",
   "opp": "DET",
   "game": "NYG@DET",
   "salary": 4000,
   "fppg": 0.1,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-4362249",
   "name": "Jayden Reed",
   "pos": "WR",
   "team": "GB",
   "opp": "CHI",
   "game": "GB@CHI",
   "salary": 4000,
   "fppg": 2.2,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4685279",
   "name": "Jaydon Blue",
   "pos": "RB",
   "team": "PHI",
   "opp": "HOU",
   "game": "HOU@PHI",
   "salary": 4000,
   "fppg": -0.1,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-4602667",
   "name": "Jaylin Lane",
   "pos": "WR",
   "team": "WSH",
   "opp": "MIN",
   "game": "WSH@MIN",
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
   "opp": "PHI",
   "game": "HOU@PHI",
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
   "opp": "MIN",
   "game": "WSH@MIN",
   "salary": 4000,
   "fppg": 2.3,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4685409",
   "name": "Jordan Hudson",
   "pos": "WR",
   "team": "DAL",
   "opp": "JAX",
   "game": "JAX@DAL",
   "salary": 4000,
   "fppg": 0,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4569382",
   "name": "Jordan Whittington",
   "pos": "WR",
   "team": "LAR",
   "opp": "SEA",
   "game": "LAR@SEA",
   "salary": 4000,
   "fppg": 0.3,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-3921690",
   "name": "Josh Oliver",
   "pos": "TE",
   "team": "MIN",
   "opp": "WSH",
   "game": "WSH@MIN",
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
   "opp": "DEN",
   "game": "BUF@DEN",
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
   "opp": "GB",
   "game": "GB@CHI",
   "salary": 4000,
   "fppg": 0,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4570738",
   "name": "Ke'Shawn Williams",
   "pos": "WR",
   "team": "CIN",
   "opp": "IND",
   "game": "CIN@IND",
   "salary": 4000,
   "fppg": -0.7,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-4683159",
   "name": "Lewis Bond",
   "pos": "WR",
   "team": "HOU",
   "opp": "PHI",
   "game": "HOU@PHI",
   "salary": 4000,
   "fppg": 0,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-DEF-LAR",
   "name": "Los Angeles Rams",
   "pos": "D",
   "team": "LAR",
   "opp": "SEA",
   "game": "LAR@SEA",
   "salary": 4000,
   "fppg": 6.2,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4426948",
   "name": "Luke McCaffrey",
   "pos": "WR",
   "team": "WSH",
   "opp": "MIN",
   "game": "WSH@MIN",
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
   "opp": "CHI",
   "game": "GB@CHI",
   "salary": 4000,
   "fppg": 0.3,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-4878695",
   "name": "Max Bredeson",
   "pos": "RB",
   "team": "MIN",
   "opp": "WSH",
   "game": "WSH@MIN",
   "salary": 4000,
   "fppg": 0,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-2998565",
   "name": "Mo Alie-Cox",
   "pos": "TE",
   "team": "IND",
   "opp": "CIN",
   "game": "CIN@IND",
   "salary": 4000,
   "fppg": 1.2,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-DEF-NYG",
   "name": "New York Giants",
   "pos": "D",
   "team": "NYG",
   "opp": "DET",
   "game": "NYG@DET",
   "salary": 4000,
   "fppg": 5.9,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4569547",
   "name": "Nick Kallerup",
   "pos": "TE",
   "team": "SEA",
   "opp": "LAR",
   "game": "LAR@SEA",
   "salary": 4000,
   "fppg": 0.1,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-3929785",
   "name": "Nick Westbrook-Ikhine",
   "pos": "WR",
   "team": "IND",
   "opp": "CIN",
   "game": "CIN@IND",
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
   "team": "HOU",
   "opp": "PHI",
   "game": "HOU@PHI",
   "salary": 4000,
   "fppg": 0.1,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-16733",
   "name": "Odell Beckham Jr.",
   "pos": "WR",
   "team": "MIN",
   "opp": "WSH",
   "game": "WSH@MIN",
   "salary": 4000,
   "fppg": 0,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-2971281",
   "name": "Pharaoh Brown",
   "pos": "TE",
   "team": "IND",
   "opp": "CIN",
   "game": "CIN@IND",
   "salary": 4000,
   "fppg": 0.2,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-4426515",
   "name": "Puka Nacua",
   "pos": "WR",
   "team": "LAR",
   "opp": "SEA",
   "game": "LAR@SEA",
   "salary": 4000,
   "fppg": 21.1,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4379769",
   "name": "Qadir Ismail",
   "pos": "TE",
   "team": "CHI",
   "opp": "GB",
   "game": "GB@CHI",
   "salary": 4000,
   "fppg": 0,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-4244049",
   "name": "Quintin Morris",
   "pos": "TE",
   "team": "JAX",
   "opp": "DAL",
   "game": "JAX@DAL",
   "salary": 4000,
   "fppg": 0.1,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-4683153",
   "name": "Skyler Bell",
   "pos": "WR",
   "team": "BUF",
   "opp": "DEN",
   "game": "BUF@DEN",
   "salary": 4000,
   "fppg": 0,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-3948283",
   "name": "Stephen Carlson",
   "pos": "TE",
   "team": "CHI",
   "opp": "GB",
   "game": "GB@CHI",
   "salary": 4000,
   "fppg": 1,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-3050481",
   "name": "Tanner Hudson",
   "pos": "TE",
   "team": "CIN",
   "opp": "IND",
   "game": "CIN@IND",
   "salary": 4000,
   "fppg": 3.2,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4570037",
   "name": "Terrance Ferguson",
   "pos": "TE",
   "team": "LAR",
   "opp": "SEA",
   "game": "LAR@SEA",
   "salary": 4000,
   "fppg": 5.3,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-3121422",
   "name": "Terry McLaurin",
   "pos": "WR",
   "team": "WSH",
   "opp": "MIN",
   "game": "WSH@MIN",
   "salary": 4000,
   "fppg": 7.7,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-3126997",
   "name": "Tom Kennedy",
   "pos": "WR",
   "team": "DET",
   "opp": "NYG",
   "game": "NYG@DET",
   "salary": 4000,
   "fppg": 0,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4572680",
   "name": "Tucker Kraft",
   "pos": "TE",
   "team": "GB",
   "opp": "CHI",
   "game": "GB@CHI",
   "salary": 4000,
   "fppg": 6.6,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4429676",
   "name": "Tyler Goodson",
   "pos": "RB",
   "team": "DAL",
   "opp": "JAX",
   "game": "JAX@DAL",
   "salary": 4000,
   "fppg": 2.9,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-DEF-WSH",
   "name": "Washington Commanders",
   "pos": "D",
   "team": "WSH",
   "opp": "MIN",
   "game": "WSH@MIN",
   "salary": 4000,
   "fppg": 6.4,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4362523",
   "name": "Will Mallory",
   "pos": "TE",
   "team": "IND",
   "opp": "CIN",
   "game": "CIN@IND",
   "salary": 4000,
   "fppg": 1,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-DEF-BUF",
   "name": "Buffalo Bills",
   "pos": "D",
   "team": "BUF",
   "opp": "DEN",
   "game": "BUF@DEN",
   "salary": 3900,
   "fppg": 5.8,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-DEF-IND",
   "name": "Indianapolis Colts",
   "pos": "D",
   "team": "IND",
   "opp": "CIN",
   "game": "CIN@IND",
   "salary": 3900,
   "fppg": 5.3,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-DEF-PHI",
   "name": "Philadelphia Eagles",
   "pos": "D",
   "team": "PHI",
   "opp": "HOU",
   "game": "HOU@PHI",
   "salary": 3700,
   "fppg": 3.7,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-DEF-DAL",
   "name": "Dallas Cowboys",
   "pos": "D",
   "team": "DAL",
   "opp": "JAX",
   "game": "JAX@DAL",
   "salary": 3600,
   "fppg": 3.1,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  }
 ]
};
window.MFFL_HISTORY_EXTENDED = {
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
  },
  {
   "week": 15,
   "pts": 16.74,
   "opp": "PHI"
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
  },
  {
   "week": 15,
   "pts": 13.6,
   "opp": "PHI"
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
  },
  {
   "week": 15,
   "pts": 1.8,
   "opp": "PHI"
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
  },
  {
   "week": 15,
   "pts": 6.5,
   "opp": "PHI"
  }
 ],
 "EXT-12483": [
  {
   "week": 1,
   "pts": 5.1,
   "opp": "SF"
  },
  {
   "week": 2,
   "pts": 30.98,
   "opp": "NYG"
  },
  {
   "week": 3,
   "pts": 25.9,
   "opp": "DEN"
  },
  {
   "week": 4,
   "pts": 14.68,
   "opp": "PHI"
  },
  {
   "week": 5,
   "pts": 30.32,
   "opp": "BUF"
  },
  {
   "week": 6,
   "pts": 16.88,
   "opp": "ARI"
  },
  {
   "week": 7,
   "pts": 18.5,
   "opp": "LV"
  },
  {
   "week": 8,
   "pts": 9.28,
   "opp": "LAC"
  },
  {
   "week": 9,
   "pts": 12.22,
   "opp": "WSH"
  },
  {
   "week": 10,
   "pts": 20.76,
   "opp": "ARI"
  },
  {
   "week": 12,
   "pts": 4.6,
   "opp": "GB"
  },
  {
   "week": 13,
   "pts": 10.24,
   "opp": "KC"
  },
  {
   "week": 14,
   "pts": 7.04,
   "opp": "SF"
  },
  {
   "week": 15,
   "pts": 15,
   "opp": "DAL"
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
  },
  {
   "week": 15,
   "pts": 15,
   "opp": "PHI"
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
  },
  {
   "week": 15,
   "pts": 10.1,
   "opp": "PHI"
  }
 ],
 "EXT-4259553": [
  {
   "week": 1,
   "pts": 1.42,
   "opp": "SF"
  }
 ],
 "EXT-4430737": [
  {
   "week": 1,
   "pts": 14,
   "opp": "SF"
  },
  {
   "week": 2,
   "pts": 14.7,
   "opp": "NYG"
  },
  {
   "week": 3,
   "pts": 18.8,
   "opp": "DEN"
  },
  {
   "week": 4,
   "pts": 31.7,
   "opp": "PHI"
  },
  {
   "week": 5,
   "pts": 16.6,
   "opp": "BUF"
  },
  {
   "week": 6,
   "pts": 8.2,
   "opp": "ARI"
  },
  {
   "week": 7,
   "pts": 17.1,
   "opp": "LV"
  },
  {
   "week": 8,
   "pts": 12.4,
   "opp": "LAC"
  },
  {
   "week": 9,
   "pts": 7.6,
   "opp": "WSH"
  },
  {
   "week": 10,
   "pts": 4.2,
   "opp": "ARI"
  },
  {
   "week": 12,
   "pts": 14.5,
   "opp": "GB"
  },
  {
   "week": 13,
   "pts": 2,
   "opp": "KC"
  },
  {
   "week": 14,
   "pts": 3.5,
   "opp": "SF"
  },
  {
   "week": 15,
   "pts": 12.4,
   "opp": "DAL"
  }
 ],
 "EXT-4429096": [
  {
   "week": 1,
   "pts": 5.4,
   "opp": "SF"
  },
  {
   "week": 2,
   "pts": 9.7,
   "opp": "NYG"
  },
  {
   "week": 3,
   "pts": 2.5,
   "opp": "DEN"
  },
  {
   "week": 4,
   "pts": 2.6,
   "opp": "PHI"
  },
  {
   "week": 5,
   "pts": 14.7,
   "opp": "BUF"
  },
  {
   "week": 6,
   "pts": 13,
   "opp": "ARI"
  },
  {
   "week": 7,
   "pts": 16.6,
   "opp": "LV"
  },
  {
   "week": 8,
   "pts": 13.3,
   "opp": "LAC"
  },
  {
   "week": 9,
   "pts": 11.8,
   "opp": "WSH"
  },
  {
   "week": 10,
   "pts": 22.4,
   "opp": "ARI"
  },
  {
   "week": 12,
   "pts": 30.5,
   "opp": "GB"
  },
  {
   "week": 13,
   "pts": 15,
   "opp": "KC"
  },
  {
   "week": 14,
   "pts": 11.6,
   "opp": "SF"
  },
  {
   "week": 15,
   "pts": 25.4,
   "opp": "DAL"
  }
 ],
 "EXT-4243003": [
  {
   "week": 1,
   "pts": 2.9,
   "opp": "SF"
  },
  {
   "week": 10,
   "pts": 8.1,
   "opp": "ARI"
  }
 ],
 "EXT-16800": [
  {
   "week": 1,
   "pts": 4.1,
   "opp": "SF"
  },
  {
   "week": 2,
   "pts": 38.5,
   "opp": "NYG"
  },
  {
   "week": 3,
   "pts": 20.2,
   "opp": "DEN"
  },
  {
   "week": 4,
   "pts": 5.2,
   "opp": "PHI"
  },
  {
   "week": 5,
   "pts": 19.6,
   "opp": "BUF"
  },
  {
   "week": 6,
   "pts": 5.4,
   "opp": "ARI"
  }
 ],
 "EXT-4426515": [
  {
   "week": 1,
   "pts": 9.9,
   "opp": "SF"
  },
  {
   "week": 4,
   "pts": 26.2,
   "opp": "PHI"
  },
  {
   "week": 5,
   "pts": 32.2,
   "opp": "BUF"
  },
  {
   "week": 6,
   "pts": 11,
   "opp": "ARI"
  },
  {
   "week": 7,
   "pts": 17.8,
   "opp": "LV"
  },
  {
   "week": 8,
   "pts": 19.5,
   "opp": "LAC"
  },
  {
   "week": 9,
   "pts": 31,
   "opp": "WSH"
  }
 ],
 "EXT-4242557": [
  {
   "week": 1,
   "pts": 1.1,
   "opp": "SF"
  },
  {
   "week": 2,
   "pts": 2.5,
   "opp": "NYG"
  },
  {
   "week": 3,
   "pts": 0,
   "opp": "DEN"
  },
  {
   "week": 5,
   "pts": 0.8,
   "opp": "BUF"
  },
  {
   "week": 6,
   "pts": 11.6,
   "opp": "ARI"
  },
  {
   "week": 7,
   "pts": 7.3,
   "opp": "LV"
  },
  {
   "week": 9,
   "pts": 3.3,
   "opp": "WSH"
  },
  {
   "week": 10,
   "pts": 2.1,
   "opp": "ARI"
  },
  {
   "week": 12,
   "pts": 0.9,
   "opp": "GB"
  },
  {
   "week": 13,
   "pts": 4.9,
   "opp": "KC"
  },
  {
   "week": 14,
   "pts": 6.3,
   "opp": "SF"
  },
  {
   "week": 15,
   "pts": 11.1,
   "opp": "DAL"
  }
 ],
 "EXT-2573401": [
  {
   "week": 1,
   "pts": 0.2,
   "opp": "SF"
  },
  {
   "week": 3,
   "pts": 16.2,
   "opp": "DEN"
  },
  {
   "week": 4,
   "pts": 9.2,
   "opp": "PHI"
  },
  {
   "week": 5,
   "pts": 10.8,
   "opp": "BUF"
  },
  {
   "week": 6,
   "pts": 2.2,
   "opp": "ARI"
  },
  {
   "week": 7,
   "pts": 2.4,
   "opp": "LV"
  },
  {
   "week": 8,
   "pts": 1.9,
   "opp": "LAC"
  },
  {
   "week": 9,
   "pts": 1.8,
   "opp": "WSH"
  },
  {
   "week": 10,
   "pts": 9.2,
   "opp": "ARI"
  },
  {
   "week": 12,
   "pts": 1.9,
   "opp": "GB"
  },
  {
   "week": 13,
   "pts": 4.3,
   "opp": "KC"
  },
  {
   "week": 14,
   "pts": 5.2,
   "opp": "SF"
  },
  {
   "week": 15,
   "pts": 0.9,
   "opp": "DAL"
  }
 ],
 "EXT-4426553": [
  {
   "week": 1,
   "pts": 1.8,
   "opp": "SF"
  },
  {
   "week": 2,
   "pts": 1.2,
   "opp": "NYG"
  },
  {
   "week": 3,
   "pts": 2.9,
   "opp": "DEN"
  },
  {
   "week": 4,
   "pts": 0,
   "opp": "PHI"
  },
  {
   "week": 5,
   "pts": 3.4,
   "opp": "BUF"
  },
  {
   "week": 6,
   "pts": 0,
   "opp": "ARI"
  },
  {
   "week": 7,
   "pts": 16,
   "opp": "LV"
  },
  {
   "week": 8,
   "pts": 1.8,
   "opp": "LAC"
  },
  {
   "week": 10,
   "pts": 8.4,
   "opp": "ARI"
  },
  {
   "week": 12,
   "pts": 2.4,
   "opp": "GB"
  }
 ],
 "EXT-4569382": [
  {
   "week": 1,
   "pts": 1.3,
   "opp": "SF"
  },
  {
   "week": 4,
   "pts": 0.9,
   "opp": "PHI"
  },
  {
   "week": 8,
   "pts": 0,
   "opp": "LAC"
  }
 ],
 "EXT-4710855": [
  {
   "week": 1,
   "pts": 0,
   "opp": "SF"
  },
  {
   "week": 2,
   "pts": 1.7,
   "opp": "NYG"
  },
  {
   "week": 3,
   "pts": 17.3,
   "opp": "DEN"
  },
  {
   "week": 4,
   "pts": 1.2,
   "opp": "PHI"
  },
  {
   "week": 6,
   "pts": 2.5,
   "opp": "ARI"
  },
  {
   "week": 7,
   "pts": 2,
   "opp": "LV"
  },
  {
   "week": 8,
   "pts": 0,
   "opp": "LAC"
  },
  {
   "week": 9,
   "pts": 3,
   "opp": "WSH"
  },
  {
   "week": 10,
   "pts": 9.6,
   "opp": "ARI"
  },
  {
   "week": 12,
   "pts": 8.9,
   "opp": "GB"
  },
  {
   "week": 13,
   "pts": 4.8,
   "opp": "KC"
  },
  {
   "week": 14,
   "pts": 7.2,
   "opp": "SF"
  },
  {
   "week": 15,
   "pts": 13.9,
   "opp": "DAL"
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
  }
 ],
 "EXT-4570037": [
  {
   "week": 1,
   "pts": 0,
   "opp": "SF"
  },
  {
   "week": 2,
   "pts": 14.4,
   "opp": "NYG"
  },
  {
   "week": 3,
   "pts": 1.4,
   "opp": "DEN"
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
  },
  {
   "week": 15,
   "pts": 31.7,
   "opp": "MIN"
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
  },
  {
   "week": 15,
   "pts": 6.58,
   "opp": "MIN"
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
  },
  {
   "week": 15,
   "pts": 4.9,
   "opp": "MIN"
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
  },
  {
   "week": 15,
   "pts": 3.8,
   "opp": "MIN"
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
  },
  {
   "week": 15,
   "pts": 10.8,
   "opp": "MIN"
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
  },
  {
   "week": 15,
   "pts": 1.3,
   "opp": "MIN"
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
  },
  {
   "week": 15,
   "pts": 0.3,
   "opp": "MIN"
  }
 ],
 "EXT-4242335": [
  {
   "week": 1,
   "pts": 23.6,
   "opp": "BAL"
  },
  {
   "week": 2,
   "pts": 27.2,
   "opp": "KC"
  },
  {
   "week": 3,
   "pts": 8.2,
   "opp": "HOU"
  },
  {
   "week": 4,
   "pts": 22.2,
   "opp": "WSH"
  },
  {
   "week": 5,
   "pts": 9.7,
   "opp": "PIT"
  },
  {
   "week": 6,
   "pts": 20.1,
   "opp": "TEN"
  },
  {
   "week": 7,
   "pts": 18,
   "opp": "MIN"
  },
  {
   "week": 8,
   "pts": 4.7,
   "opp": "JAX"
  },
  {
   "week": 9,
   "pts": 6.9,
   "opp": "DAL"
  },
  {
   "week": 10,
   "pts": 11.3,
   "opp": "MIA"
  },
  {
   "week": 11,
   "pts": 4.7,
   "opp": "HOU"
  },
  {
   "week": 12,
   "pts": 34.4,
   "opp": "NYG"
  },
  {
   "week": 14,
   "pts": 24.5,
   "opp": "PHI"
  },
  {
   "week": 15,
   "pts": 7.1,
   "opp": "TEN"
  }
 ],
 "EXT-4360078": [
  {
   "week": 1,
   "pts": 8.1,
   "opp": "BAL"
  },
  {
   "week": 2,
   "pts": 1.6,
   "opp": "KC"
  }
 ],
 "EXT-3917792": [
  {
   "week": 1,
   "pts": 10.04,
   "opp": "BAL"
  },
  {
   "week": 2,
   "pts": 12.4,
   "opp": "KC"
  },
  {
   "week": 3,
   "pts": 8.9,
   "opp": "HOU"
  },
  {
   "week": 4,
   "pts": 8.92,
   "opp": "WSH"
  },
  {
   "week": 5,
   "pts": 11.08,
   "opp": "PIT"
  },
  {
   "week": 6,
   "pts": 15.76,
   "opp": "TEN"
  },
  {
   "week": 7,
   "pts": 4.62,
   "opp": "MIN"
  },
  {
   "week": 8,
   "pts": 8.46,
   "opp": "JAX"
  },
  {
   "week": 9,
   "pts": 11.3,
   "opp": "DAL"
  },
  {
   "week": 10,
   "pts": 7.22,
   "opp": "MIA"
  },
  {
   "week": 11,
   "pts": 5.06,
   "opp": "HOU"
  }
 ],
 "EXT-15818": [
  {
   "week": 1,
   "pts": 6.2,
   "opp": "BAL"
  },
  {
   "week": 2,
   "pts": 1,
   "opp": "KC"
  },
  {
   "week": 3,
   "pts": 15.3,
   "opp": "HOU"
  },
  {
   "week": 5,
   "pts": 7,
   "opp": "PIT"
  },
  {
   "week": 6,
   "pts": 12.2,
   "opp": "TEN"
  },
  {
   "week": 7,
   "pts": 4.6,
   "opp": "MIN"
  },
  {
   "week": 8,
   "pts": 10.2,
   "opp": "JAX"
  },
  {
   "week": 9,
   "pts": 4.6,
   "opp": "DAL"
  }
 ],
 "EXT-4431459": [
  {
   "week": 1,
   "pts": 8.8,
   "opp": "BAL"
  },
  {
   "week": 2,
   "pts": 11.4,
   "opp": "KC"
  },
  {
   "week": 3,
   "pts": 10.2,
   "opp": "HOU"
  },
  {
   "week": 4,
   "pts": 6.6,
   "opp": "WSH"
  },
  {
   "week": 5,
   "pts": 17.9,
   "opp": "PIT"
  },
  {
   "week": 8,
   "pts": 3.8,
   "opp": "JAX"
  },
  {
   "week": 9,
   "pts": 6.4,
   "opp": "DAL"
  },
  {
   "week": 10,
   "pts": 1.4,
   "opp": "MIA"
  },
  {
   "week": 11,
   "pts": 2.7,
   "opp": "HOU"
  },
  {
   "week": 12,
   "pts": 9.3,
   "opp": "NYG"
  },
  {
   "week": 14,
   "pts": 4.9,
   "opp": "PHI"
  },
  {
   "week": 15,
   "pts": 8.5,
   "opp": "TEN"
  }
 ],
 "EXT-4688813": [
  {
   "week": 1,
   "pts": 4.7,
   "opp": "BAL"
  },
  {
   "week": 2,
   "pts": 10.7,
   "opp": "KC"
  },
  {
   "week": 3,
   "pts": 10.2,
   "opp": "HOU"
  },
  {
   "week": 4,
   "pts": 3.1,
   "opp": "WSH"
  },
  {
   "week": 5,
   "pts": 6.2,
   "opp": "PIT"
  },
  {
   "week": 6,
   "pts": 6.7,
   "opp": "TEN"
  },
  {
   "week": 7,
   "pts": 2.8,
   "opp": "MIN"
  },
  {
   "week": 8,
   "pts": 10.3,
   "opp": "JAX"
  },
  {
   "week": 9,
   "pts": 3.9,
   "opp": "DAL"
  }
 ],
 "EXT-3051889": [
  {
   "week": 1,
   "pts": 0,
   "opp": "BAL"
  },
  {
   "week": 2,
   "pts": 7.6,
   "opp": "KC"
  },
  {
   "week": 3,
   "pts": 2.5,
   "opp": "HOU"
  },
  {
   "week": 4,
   "pts": 6.7,
   "opp": "WSH"
  },
  {
   "week": 5,
   "pts": 4.4,
   "opp": "PIT"
  },
  {
   "week": 6,
   "pts": 3.1,
   "opp": "TEN"
  },
  {
   "week": 7,
   "pts": 2.9,
   "opp": "MIN"
  },
  {
   "week": 8,
   "pts": 2.3,
   "opp": "JAX"
  },
  {
   "week": 9,
   "pts": 0,
   "opp": "DAL"
  },
  {
   "week": 10,
   "pts": 9.9,
   "opp": "MIA"
  },
  {
   "week": 11,
   "pts": 0,
   "opp": "HOU"
  },
  {
   "week": 12,
   "pts": 1.7,
   "opp": "NYG"
  },
  {
   "week": 14,
   "pts": 8.1,
   "opp": "PHI"
  },
  {
   "week": 15,
   "pts": 1.7,
   "opp": "TEN"
  }
 ],
 "EXT-4686468": [
  {
   "week": 1,
   "pts": 0.5,
   "opp": "BAL"
  },
  {
   "week": 2,
   "pts": 0,
   "opp": "KC"
  },
  {
   "week": 3,
   "pts": 1.4,
   "opp": "HOU"
  },
  {
   "week": 4,
   "pts": 4.3,
   "opp": "WSH"
  },
  {
   "week": 5,
   "pts": 2.4,
   "opp": "PIT"
  },
  {
   "week": 6,
   "pts": 2.7,
   "opp": "TEN"
  },
  {
   "week": 7,
   "pts": 5.3,
   "opp": "MIN"
  },
  {
   "week": 8,
   "pts": 2.9,
   "opp": "JAX"
  },
  {
   "week": 9,
   "pts": 10.7,
   "opp": "DAL"
  },
  {
   "week": 10,
   "pts": 13.7,
   "opp": "MIA"
  },
  {
   "week": 11,
   "pts": 1.3,
   "opp": "HOU"
  },
  {
   "week": 15,
   "pts": 11.5,
   "opp": "TEN"
  }
 ],
 "EXT-4061956": [
  {
   "week": 1,
   "pts": 0,
   "opp": "BAL"
  },
  {
   "week": 4,
   "pts": 4.4,
   "opp": "WSH"
  },
  {
   "week": 8,
   "pts": 0.3,
   "opp": "JAX"
  },
  {
   "week": 9,
   "pts": 12.3,
   "opp": "DAL"
  },
  {
   "week": 10,
   "pts": 3.5,
   "opp": "MIA"
  },
  {
   "week": 11,
   "pts": 4,
   "opp": "HOU"
  },
  {
   "week": 12,
   "pts": 0,
   "opp": "NYG"
  },
  {
   "week": 14,
   "pts": 3.3,
   "opp": "PHI"
  },
  {
   "week": 15,
   "pts": 1.2,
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
  },
  {
   "week": 15,
   "pts": 35.04,
   "opp": "BUF"
  }
 ],
 "EXT-4722908": [
  {
   "week": 1,
   "pts": 0,
   "opp": "BAL"
  },
  {
   "week": 2,
   "pts": 0,
   "opp": "KC"
  },
  {
   "week": 5,
   "pts": 0.9,
   "opp": "PIT"
  },
  {
   "week": 7,
   "pts": 2.2,
   "opp": "MIN"
  },
  {
   "week": 10,
   "pts": 1,
   "opp": "MIA"
  },
  {
   "week": 12,
   "pts": 0,
   "opp": "NYG"
  },
  {
   "week": 14,
   "pts": 0,
   "opp": "PHI"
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
  },
  {
   "week": 15,
   "pts": 12.4,
   "opp": "BUF"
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
  },
  {
   "week": 15,
   "pts": 14.5,
   "opp": "BUF"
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
  },
  {
   "week": 15,
   "pts": 18.2,
   "opp": "BUF"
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
  },
  {
   "week": 15,
   "pts": 15.7,
   "opp": "BUF"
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
  },
  {
   "week": 15,
   "pts": 6.1,
   "opp": "BUF"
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
  },
  {
   "week": 15,
   "pts": 4.4,
   "opp": "BUF"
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
  },
  {
   "week": 15,
   "pts": 33.54,
   "opp": "CHI"
  }
 ],
 "EXT-5065495": [
  {
   "week": 1,
   "pts": 0,
   "opp": "CAR"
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
  },
  {
   "week": 15,
   "pts": 14.5,
   "opp": "CHI"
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
  },
  {
   "week": 15,
   "pts": -0.3,
   "opp": "CHI"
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
  },
  {
   "week": 15,
   "pts": 1.1,
   "opp": "CHI"
  }
 ],
 "EXT-4429805": [
  {
   "week": 1,
   "pts": 0.3,
   "opp": "HOU"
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
  },
  {
   "week": 15,
   "pts": 29.3,
   "opp": "CHI"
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
  },
  {
   "week": 15,
   "pts": 25.5,
   "opp": "CHI"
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
  },
  {
   "week": 15,
   "pts": 0,
   "opp": "CHI"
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
  },
  {
   "week": 15,
   "pts": 9.8,
   "opp": "CHI"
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
  }
 ],
 "EXT-3059989": [
  {
   "week": 1,
   "pts": -0.3,
   "opp": "CLE"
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
  },
  {
   "week": 15,
   "pts": 3.3,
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
  },
  {
   "week": 15,
   "pts": 7.3,
   "opp": "DET"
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
  },
  {
   "week": 15,
   "pts": 15.4,
   "opp": "DET"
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
  },
  {
   "week": 15,
   "pts": 20.1,
   "opp": "DET"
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
  },
  {
   "week": 15,
   "pts": 12.2,
   "opp": "DET"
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
  },
  {
   "week": 15,
   "pts": 6.6,
   "opp": "SEA"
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
  },
  {
   "week": 15,
   "pts": 1.7,
   "opp": "SEA"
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
  },
  {
   "week": 15,
   "pts": 1.3,
   "opp": "SEA"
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
  },
  {
   "week": 15,
   "pts": 17.9,
   "opp": "SEA"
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
  },
  {
   "week": 15,
   "pts": 8.4,
   "opp": "SEA"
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
  }
 ],
 "EXT-2577417": [
  {
   "week": 1,
   "pts": 15.4,
   "opp": "NYG"
  },
  {
   "week": 2,
   "pts": 29.76,
   "opp": "WSH"
  },
  {
   "week": 3,
   "pts": 18.94,
   "opp": "BAL"
  },
  {
   "week": 4,
   "pts": 21.1,
   "opp": "HOU"
  },
  {
   "week": 5,
   "pts": 17.64,
   "opp": "TB"
  },
  {
   "week": 6,
   "pts": 13.02,
   "opp": "GB"
  },
  {
   "week": 7,
   "pts": 23.28,
   "opp": "PHI"
  },
  {
   "week": 8,
   "pts": 19.8,
   "opp": "ARI"
  },
  {
   "week": 9,
   "pts": 22.5,
   "opp": "IND"
  },
  {
   "week": 10,
   "pts": 38.42,
   "opp": "SF"
  },
  {
   "week": 11,
   "pts": 38.9,
   "opp": "TEN"
  },
  {
   "week": 12,
   "pts": 26.54,
   "opp": "PHI"
  },
  {
   "week": 13,
   "pts": 9.82,
   "opp": "SEA"
  },
  {
   "week": 15,
   "pts": 28.04,
   "opp": "LAR"
  }
 ],
 "EXT-4383396": [
  {
   "week": 1,
   "pts": 0.7,
   "opp": "NYG"
  },
  {
   "week": 2,
   "pts": 0.1,
   "opp": "WSH"
  },
  {
   "week": 4,
   "pts": 0.7,
   "opp": "HOU"
  },
  {
   "week": 5,
   "pts": 0.5,
   "opp": "TB"
  },
  {
   "week": 6,
   "pts": 2.4,
   "opp": "GB"
  },
  {
   "week": 7,
   "pts": 0.3,
   "opp": "PHI"
  },
  {
   "week": 10,
   "pts": 2,
   "opp": "SF"
  },
  {
   "week": 12,
   "pts": 0.8,
   "opp": "PHI"
  },
  {
   "week": 13,
   "pts": 0.4,
   "opp": "SEA"
  }
 ],
 "EXT-4361579": [
  {
   "week": 1,
   "pts": 21.7,
   "opp": "NYG"
  },
  {
   "week": 2,
   "pts": 6.5,
   "opp": "WSH"
  },
  {
   "week": 3,
   "pts": 17.3,
   "opp": "BAL"
  },
  {
   "week": 4,
   "pts": 28.8,
   "opp": "HOU"
  },
  {
   "week": 5,
   "pts": 13.2,
   "opp": "TB"
  },
  {
   "week": 6,
   "pts": 12,
   "opp": "GB"
  },
  {
   "week": 7,
   "pts": 24.5,
   "opp": "PHI"
  },
  {
   "week": 8,
   "pts": 6.2,
   "opp": "ARI"
  },
  {
   "week": 9,
   "pts": 23.4,
   "opp": "IND"
  },
  {
   "week": 10,
   "pts": 7.2,
   "opp": "SF"
  },
  {
   "week": 11,
   "pts": 22.6,
   "opp": "TEN"
  },
  {
   "week": 12,
   "pts": 34.8,
   "opp": "PHI"
  },
  {
   "week": 13,
   "pts": 6.1,
   "opp": "SEA"
  },
  {
   "week": 15,
   "pts": 8.8,
   "opp": "LAR"
  }
 ],
 "EXT-4362478": [
  {
   "week": 1,
   "pts": 0.7,
   "opp": "NYG"
  },
  {
   "week": 2,
   "pts": 0.8,
   "opp": "WSH"
  },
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
  }
 ],
 "EXT-4241389": [
  {
   "week": 1,
   "pts": 12.9,
   "opp": "NYG"
  },
  {
   "week": 2,
   "pts": 34.3,
   "opp": "WSH"
  },
  {
   "week": 3,
   "pts": 19.7,
   "opp": "BAL"
  },
  {
   "week": 4,
   "pts": 35.8,
   "opp": "HOU"
  },
  {
   "week": 5,
   "pts": 1.9,
   "opp": "TB"
  },
  {
   "week": 6,
   "pts": 11.5,
   "opp": "GB"
  },
  {
   "week": 7,
   "pts": 21.9,
   "opp": "PHI"
  },
  {
   "week": 8,
   "pts": 9.3,
   "opp": "ARI"
  },
  {
   "week": 9,
   "pts": 31.5,
   "opp": "IND"
  },
  {
   "week": 10,
   "pts": 16.7,
   "opp": "SF"
  },
  {
   "week": 11,
   "pts": 27.7,
   "opp": "TEN"
  },
  {
   "week": 12,
   "pts": 19.9,
   "opp": "PHI"
  },
  {
   "week": 13,
   "pts": 18.4,
   "opp": "SEA"
  },
  {
   "week": 15,
   "pts": 3.1,
   "opp": "LAR"
  }
 ],
 "EXT-5083754": [
  {
   "week": 1,
   "pts": 3.2,
   "opp": "NYG"
  },
  {
   "week": 2,
   "pts": 4.8,
   "opp": "WSH"
  },
  {
   "week": 3,
   "pts": 3.2,
   "opp": "BAL"
  },
  {
   "week": 4,
   "pts": 5.7,
   "opp": "HOU"
  },
  {
   "week": 5,
   "pts": 10.5,
   "opp": "TB"
  },
  {
   "week": 6,
   "pts": 13.5,
   "opp": "GB"
  },
  {
   "week": 7,
   "pts": 9,
   "opp": "PHI"
  },
  {
   "week": 8,
   "pts": 11.6,
   "opp": "ARI"
  },
  {
   "week": 9,
   "pts": 6.3,
   "opp": "IND"
  },
  {
   "week": 10,
   "pts": 16.1,
   "opp": "SF"
  },
  {
   "week": 11,
   "pts": 1.6,
   "opp": "TEN"
  },
  {
   "week": 13,
   "pts": 5.3,
   "opp": "SEA"
  },
  {
   "week": 15,
   "pts": 5.7,
   "opp": "LAR"
  }
 ],
 "EXT-4360967": [
  {
   "week": 1,
   "pts": 2.4,
   "opp": "NYG"
  },
  {
   "week": 3,
   "pts": 2.4,
   "opp": "BAL"
  },
  {
   "week": 4,
   "pts": 0,
   "opp": "HOU"
  },
  {
   "week": 5,
   "pts": 0,
   "opp": "TB"
  },
  {
   "week": 6,
   "pts": 5.5,
   "opp": "GB"
  },
  {
   "week": 7,
   "pts": 2.1,
   "opp": "PHI"
  },
  {
   "week": 8,
   "pts": 5.1,
   "opp": "ARI"
  },
  {
   "week": 9,
   "pts": 3,
   "opp": "IND"
  },
  {
   "week": 10,
   "pts": 3.1,
   "opp": "SF"
  },
  {
   "week": 11,
   "pts": 7.5,
   "opp": "TEN"
  },
  {
   "week": 12,
   "pts": 2,
   "opp": "PHI"
  },
  {
   "week": 13,
   "pts": 3.6,
   "opp": "SEA"
  },
  {
   "week": 15,
   "pts": 3,
   "opp": "LAR"
  }
 ],
 "EXT-4426354": [
  {
   "week": 1,
   "pts": 4.3,
   "opp": "NYG"
  },
  {
   "week": 2,
   "pts": 7,
   "opp": "WSH"
  },
  {
   "week": 3,
   "pts": 11.7,
   "opp": "BAL"
  },
  {
   "week": 4,
   "pts": 8.5,
   "opp": "HOU"
  },
  {
   "week": 5,
   "pts": 26.5,
   "opp": "TB"
  },
  {
   "week": 6,
   "pts": 10.3,
   "opp": "GB"
  },
  {
   "week": 7,
   "pts": 13.7,
   "opp": "PHI"
  },
  {
   "week": 8,
   "pts": 5.8,
   "opp": "ARI"
  },
  {
   "week": 10,
   "pts": 41,
   "opp": "SF"
  },
  {
   "week": 11,
   "pts": 23.3,
   "opp": "TEN"
  },
  {
   "week": 12,
   "pts": 9.2,
   "opp": "PHI"
  },
  {
   "week": 13,
   "pts": 3.8,
   "opp": "SEA"
  },
  {
   "week": 15,
   "pts": 11.5,
   "opp": "LAR"
  }
 ],
 "EXT-4372096": [
  {
   "week": 1,
   "pts": 1.7,
   "opp": "NYG"
  },
  {
   "week": 3,
   "pts": 1.4,
   "opp": "BAL"
  },
  {
   "week": 5,
   "pts": 1.4,
   "opp": "TB"
  },
  {
   "week": 10,
   "pts": 1.7,
   "opp": "SF"
  },
  {
   "week": 11,
   "pts": 1.1,
   "opp": "TEN"
  },
  {
   "week": 13,
   "pts": 2.4,
   "opp": "SEA"
  }
 ],
 "EXT-4426485": [
  {
   "week": 1,
   "pts": 1.5,
   "opp": "NYG"
  },
  {
   "week": 4,
   "pts": 0,
   "opp": "HOU"
  },
  {
   "week": 5,
   "pts": 3,
   "opp": "TB"
  },
  {
   "week": 7,
   "pts": 0,
   "opp": "PHI"
  },
  {
   "week": 8,
   "pts": 0,
   "opp": "ARI"
  },
  {
   "week": 9,
   "pts": 2.8,
   "opp": "IND"
  }
 ],
 "EXT-3676833": [
  {
   "week": 1,
   "pts": 1.3,
   "opp": "NYG"
  },
  {
   "week": 2,
   "pts": 0.1,
   "opp": "WSH"
  },
  {
   "week": 3,
   "pts": 8.3,
   "opp": "BAL"
  },
  {
   "week": 5,
   "pts": 1.2,
   "opp": "TB"
  },
  {
   "week": 10,
   "pts": 2.4,
   "opp": "SF"
  },
  {
   "week": 11,
   "pts": 10.1,
   "opp": "TEN"
  },
  {
   "week": 12,
   "pts": 10.6,
   "opp": "PHI"
  },
  {
   "week": 15,
   "pts": 0.2,
   "opp": "LAR"
  }
 ],
 "EXT-4242355": [
  {
   "week": 1,
   "pts": 1.6,
   "opp": "NYG"
  },
  {
   "week": 2,
   "pts": 18.3,
   "opp": "WSH"
  },
  {
   "week": 3,
   "pts": 7.8,
   "opp": "BAL"
  },
  {
   "week": 4,
   "pts": 2.6,
   "opp": "HOU"
  },
  {
   "week": 5,
   "pts": 3.4,
   "opp": "TB"
  },
  {
   "week": 6,
   "pts": 2.3,
   "opp": "GB"
  },
  {
   "week": 7,
   "pts": 0,
   "opp": "PHI"
  },
  {
   "week": 9,
   "pts": 9.1,
   "opp": "IND"
  }
 ],
 "EXT-4689114": [
  {
   "week": 1,
   "pts": 26.6,
   "opp": "DAL"
  },
  {
   "week": 2,
   "pts": 0.8,
   "opp": "LAR"
  }
 ],
 "EXT-4040761": [
  {
   "week": 1,
   "pts": 11.8,
   "opp": "DAL"
  },
  {
   "week": 2,
   "pts": 0.9,
   "opp": "LAR"
  },
  {
   "week": 6,
   "pts": 3.8,
   "opp": "NO"
  },
  {
   "week": 7,
   "pts": 13,
   "opp": "HOU"
  },
  {
   "week": 9,
   "pts": 4.9,
   "opp": "PHI"
  },
  {
   "week": 10,
   "pts": 0.3,
   "opp": "WSH"
  },
  {
   "week": 11,
   "pts": 1.5,
   "opp": "JAX"
  },
  {
   "week": 12,
   "pts": 2.9,
   "opp": "IND"
  },
  {
   "week": 13,
   "pts": 10.2,
   "opp": "SF"
  },
  {
   "week": 14,
   "pts": 1.3,
   "opp": "SEA"
  }
 ],
 "EXT-4595348": [
  {
   "week": 1,
   "pts": 9.9,
   "opp": "DAL"
  },
  {
   "week": 2,
   "pts": 0.6,
   "opp": "LAR"
  },
  {
   "week": 3,
   "pts": 5.1,
   "opp": "TEN"
  },
  {
   "week": 4,
   "pts": 23.2,
   "opp": "ARI"
  },
  {
   "week": 5,
   "pts": 26.6,
   "opp": "WSH"
  },
  {
   "week": 6,
   "pts": 25.5,
   "opp": "NO"
  },
  {
   "week": 7,
   "pts": 17.6,
   "opp": "HOU"
  },
  {
   "week": 9,
   "pts": 6.8,
   "opp": "PHI"
  },
  {
   "week": 10,
   "pts": 4.9,
   "opp": "WSH"
  },
  {
   "week": 11,
   "pts": 15,
   "opp": "JAX"
  },
  {
   "week": 12,
   "pts": 9.7,
   "opp": "IND"
  },
  {
   "week": 13,
   "pts": 3.7,
   "opp": "SF"
  },
  {
   "week": 14,
   "pts": 10.1,
   "opp": "SEA"
  },
  {
   "week": 15,
   "pts": 18.4,
   "opp": "CLE"
  }
 ],
 "EXT-4696981": [
  {
   "week": 1,
   "pts": 14.1,
   "opp": "DAL"
  },
  {
   "week": 2,
   "pts": 7.5,
   "opp": "LAR"
  },
  {
   "week": 3,
   "pts": 11.5,
   "opp": "TEN"
  },
  {
   "week": 4,
   "pts": 7.1,
   "opp": "ARI"
  },
  {
   "week": 5,
   "pts": 6.1,
   "opp": "WSH"
  },
  {
   "week": 7,
   "pts": 21.6,
   "opp": "HOU"
  },
  {
   "week": 10,
   "pts": 25.7,
   "opp": "WSH"
  },
  {
   "week": 11,
   "pts": 4.3,
   "opp": "JAX"
  },
  {
   "week": 12,
   "pts": 6.8,
   "opp": "IND"
  },
  {
   "week": 14,
   "pts": 5.7,
   "opp": "SEA"
  },
  {
   "week": 15,
   "pts": 21.7,
   "opp": "CLE"
  }
 ],
 "EXT-4360516": [
  {
   "week": 1,
   "pts": -0.6,
   "opp": "DAL"
  },
  {
   "week": 3,
   "pts": 0.3,
   "opp": "TEN"
  },
  {
   "week": 4,
   "pts": -0.1,
   "opp": "ARI"
  },
  {
   "week": 5,
   "pts": 4.1,
   "opp": "WSH"
  },
  {
   "week": 6,
   "pts": 17.5,
   "opp": "NO"
  },
  {
   "week": 7,
   "pts": 8.2,
   "opp": "HOU"
  },
  {
   "week": 14,
   "pts": 1.7,
   "opp": "SEA"
  },
  {
   "week": 15,
   "pts": 12.6,
   "opp": "CLE"
  }
 ],
 "EXT-4361050": [
  {
   "week": 1,
   "pts": 23.8,
   "opp": "DAL"
  },
  {
   "week": 2,
   "pts": 5.8,
   "opp": "LAR"
  },
  {
   "week": 3,
   "pts": 2.3,
   "opp": "TEN"
  },
  {
   "week": 4,
   "pts": 10.1,
   "opp": "ARI"
  },
  {
   "week": 5,
   "pts": 26.9,
   "opp": "WSH"
  },
  {
   "week": 6,
   "pts": 20.9,
   "opp": "NO"
  },
  {
   "week": 7,
   "pts": 2.2,
   "opp": "HOU"
  },
  {
   "week": 9,
   "pts": 13.8,
   "opp": "PHI"
  },
  {
   "week": 10,
   "pts": 26.2,
   "opp": "WSH"
  },
  {
   "week": 11,
   "pts": 4,
   "opp": "JAX"
  },
  {
   "week": 12,
   "pts": 3.5,
   "opp": "IND"
  },
  {
   "week": 13,
   "pts": 15.2,
   "opp": "SF"
  },
  {
   "week": 14,
   "pts": 16.1,
   "opp": "SEA"
  },
  {
   "week": 15,
   "pts": 3,
   "opp": "CLE"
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
 "EXT-4682648": [
  {
   "week": 1,
   "pts": 3.5,
   "opp": "DAL"
  },
  {
   "week": 2,
   "pts": 4,
   "opp": "LAR"
  },
  {
   "week": 3,
   "pts": 2.9,
   "opp": "TEN"
  },
  {
   "week": 4,
   "pts": 12.2,
   "opp": "ARI"
  },
  {
   "week": 5,
   "pts": 3,
   "opp": "WSH"
  },
  {
   "week": 6,
   "pts": 2.9,
   "opp": "NO"
  },
  {
   "week": 7,
   "pts": 10.3,
   "opp": "HOU"
  },
  {
   "week": 9,
   "pts": 5.5,
   "opp": "PHI"
  },
  {
   "week": 10,
   "pts": 7.7,
   "opp": "WSH"
  },
  {
   "week": 11,
   "pts": 3.5,
   "opp": "JAX"
  },
  {
   "week": 12,
   "pts": 25,
   "opp": "IND"
  },
  {
   "week": 13,
   "pts": 3.4,
   "opp": "SF"
  },
  {
   "week": 14,
   "pts": 0,
   "opp": "SEA"
  },
  {
   "week": 15,
   "pts": 1,
   "opp": "CLE"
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
 "EXT-4429148": [
  {
   "week": 1,
   "pts": 1.4,
   "opp": "DAL"
  },
  {
   "week": 2,
   "pts": 0,
   "opp": "LAR"
  },
  {
   "week": 4,
   "pts": 7.6,
   "opp": "ARI"
  },
  {
   "week": 5,
   "pts": 4.5,
   "opp": "WSH"
  },
  {
   "week": 10,
   "pts": 1.3,
   "opp": "WSH"
  },
  {
   "week": 11,
   "pts": 2,
   "opp": "JAX"
  }
 ],
 "EXT-2975417": [
  {
   "week": 1,
   "pts": 0,
   "opp": "DAL"
  },
  {
   "week": 4,
   "pts": 0.6,
   "opp": "ARI"
  },
  {
   "week": 12,
   "pts": 1,
   "opp": "IND"
  },
  {
   "week": 13,
   "pts": 1,
   "opp": "SF"
  },
  {
   "week": 14,
   "pts": 0,
   "opp": "SEA"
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
  },
  {
   "week": 15,
   "pts": 4.5,
   "opp": "DET"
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
 "EXT-4040655": [
  {
   "week": 1,
   "pts": 3.7,
   "opp": "DAL"
  },
  {
   "week": 2,
   "pts": 5.8,
   "opp": "LAR"
  },
  {
   "week": 3,
   "pts": 3.9,
   "opp": "TEN"
  },
  {
   "week": 4,
   "pts": 0,
   "opp": "ARI"
  },
  {
   "week": 5,
   "pts": 2.4,
   "opp": "WSH"
  },
  {
   "week": 6,
   "pts": 2,
   "opp": "NO"
  },
  {
   "week": 7,
   "pts": 1.2,
   "opp": "HOU"
  },
  {
   "week": 9,
   "pts": 6.5,
   "opp": "PHI"
  },
  {
   "week": 10,
   "pts": 1.8,
   "opp": "WSH"
  },
  {
   "week": 11,
   "pts": 0,
   "opp": "JAX"
  },
  {
   "week": 12,
   "pts": 0.7,
   "opp": "IND"
  },
  {
   "week": 13,
   "pts": 15.1,
   "opp": "SF"
  },
  {
   "week": 14,
   "pts": 0,
   "opp": "SEA"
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
  },
  {
   "week": 15,
   "pts": 3.7,
   "opp": "BUF"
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
 "EXT-4683151": [
  {
   "week": 2,
   "pts": 1.4,
   "opp": "KC"
  },
  {
   "week": 4,
   "pts": 1.1,
   "opp": "WSH"
  },
  {
   "week": 5,
   "pts": 0,
   "opp": "PIT"
  },
  {
   "week": 6,
   "pts": 5.8,
   "opp": "TEN"
  },
  {
   "week": 7,
   "pts": 1.6,
   "opp": "MIN"
  },
  {
   "week": 8,
   "pts": 0.7,
   "opp": "JAX"
  },
  {
   "week": 9,
   "pts": 0.5,
   "opp": "DAL"
  },
  {
   "week": 10,
   "pts": 0,
   "opp": "MIA"
  },
  {
   "week": 11,
   "pts": 0,
   "opp": "HOU"
  },
  {
   "week": 12,
   "pts": 2.2,
   "opp": "NYG"
  },
  {
   "week": 14,
   "pts": -0.2,
   "opp": "PHI"
  },
  {
   "week": 15,
   "pts": 1,
   "opp": "TEN"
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
 "EXT-2969939": [
  {
   "week": 2,
   "pts": 3.54,
   "opp": "LAR"
  },
  {
   "week": 3,
   "pts": 6.12,
   "opp": "TEN"
  },
  {
   "week": 4,
   "pts": 20,
   "opp": "ARI"
  },
  {
   "week": 5,
   "pts": 28.74,
   "opp": "WSH"
  },
  {
   "week": 6,
   "pts": 8.48,
   "opp": "NO"
  },
  {
   "week": 7,
   "pts": 6.4,
   "opp": "HOU"
  },
  {
   "week": 9,
   "pts": 7.94,
   "opp": "PHI"
  },
  {
   "week": 10,
   "pts": 0.1,
   "opp": "WSH"
  },
  {
   "week": 11,
   "pts": 6.5,
   "opp": "JAX"
  },
  {
   "week": 12,
   "pts": 6.2,
   "opp": "IND"
  },
  {
   "week": 13,
   "pts": 6.3,
   "opp": "SF"
  },
  {
   "week": 14,
   "pts": -0.9,
   "opp": "SEA"
  },
  {
   "week": 15,
   "pts": 0.2,
   "opp": "CLE"
  }
 ],
 "EXT-4241457": [
  {
   "week": 2,
   "pts": 0.6,
   "opp": "LAR"
  },
  {
   "week": 3,
   "pts": 5.2,
   "opp": "TEN"
  },
  {
   "week": 4,
   "pts": 3,
   "opp": "ARI"
  },
  {
   "week": 5,
   "pts": 1.9,
   "opp": "WSH"
  },
  {
   "week": 6,
   "pts": 0.2,
   "opp": "NO"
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
  },
  {
   "week": 15,
   "pts": 0.7,
   "opp": "PHI"
  }
 ],
 "EXT-4360797": [
  {
   "week": 2,
   "pts": 2.4,
   "opp": "NYG"
  },
  {
   "week": 4,
   "pts": 1.3,
   "opp": "PHI"
  },
  {
   "week": 5,
   "pts": 0.9,
   "opp": "BUF"
  },
  {
   "week": 8,
   "pts": 6.2,
   "opp": "LAC"
  },
  {
   "week": 9,
   "pts": 2.6,
   "opp": "WSH"
  },
  {
   "week": 10,
   "pts": 3.6,
   "opp": "ARI"
  },
  {
   "week": 13,
   "pts": 1.6,
   "opp": "KC"
  },
  {
   "week": 14,
   "pts": 6.3,
   "opp": "SF"
  },
  {
   "week": 15,
   "pts": 0,
   "opp": "DAL"
  }
 ],
 "EXT-4386544": [
  {
   "week": 2,
   "pts": 0,
   "opp": "NYG"
  },
  {
   "week": 10,
   "pts": 11,
   "opp": "ARI"
  },
  {
   "week": 12,
   "pts": 2,
   "opp": "GB"
  },
  {
   "week": 13,
   "pts": 0.3,
   "opp": "KC"
  },
  {
   "week": 14,
   "pts": 2.2,
   "opp": "SF"
  },
  {
   "week": 15,
   "pts": 7.3,
   "opp": "DAL"
  }
 ],
 "EXT-4602788": [
  {
   "week": 3,
   "pts": 1.3,
   "opp": "NYJ"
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
  },
  {
   "week": 15,
   "pts": 3.4,
   "opp": "CHI"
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
  },
  {
   "week": 15,
   "pts": 0,
   "opp": "CHI"
  }
 ],
 "EXT-4683159": [
  {
   "week": 3,
   "pts": 0,
   "opp": "IND"
  }
 ],
 "EXT-2998565": [
  {
   "week": 3,
   "pts": 2.1,
   "opp": "HOU"
  },
  {
   "week": 5,
   "pts": 2.4,
   "opp": "PIT"
  },
  {
   "week": 6,
   "pts": 6.6,
   "opp": "TEN"
  },
  {
   "week": 7,
   "pts": 0,
   "opp": "MIN"
  }
 ],
 "EXT-4570738": [
  {
   "week": 3,
   "pts": -2,
   "opp": "PIT"
  }
 ],
 "EXT-16733": [
  {
   "week": 3,
   "pts": 0,
   "opp": "TEN"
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
  },
  {
   "week": 15,
   "pts": 1.4,
   "opp": "PHI"
  }
 ],
 "EXT-4429676": [
  {
   "week": 3,
   "pts": 2.2,
   "opp": "BAL"
  },
  {
   "week": 4,
   "pts": 1.2,
   "opp": "HOU"
  },
  {
   "week": 6,
   "pts": 1.4,
   "opp": "GB"
  },
  {
   "week": 7,
   "pts": 3.8,
   "opp": "PHI"
  },
  {
   "week": 8,
   "pts": 4.3,
   "opp": "ARI"
  },
  {
   "week": 9,
   "pts": 7.7,
   "opp": "IND"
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
  },
  {
   "week": 15,
   "pts": 1.1,
   "opp": "DET"
  }
 ],
 "EXT-14012": [
  {
   "week": 3,
   "pts": -1,
   "opp": "CHI"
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
  },
  {
   "week": 15,
   "pts": 2.2,
   "opp": "SEA"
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
  },
  {
   "week": 15,
   "pts": 1.1,
   "opp": "BUF"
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
  }
 ],
 "EXT-4421446": [
  {
   "week": 4,
   "pts": 0.4,
   "opp": "IND"
  }
 ],
 "EXT-4432722": [
  {
   "week": 4,
   "pts": 12.04,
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
  }
 ],
 "EXT-3123075": [
  {
   "week": 4,
   "pts": 0,
   "opp": "ARI"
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
  },
  {
   "week": 15,
   "pts": 2.5,
   "opp": "DET"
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
 "EXT-3929785": [
  {
   "week": 5,
   "pts": 0,
   "opp": "PIT"
  },
  {
   "week": 10,
   "pts": 0,
   "opp": "MIA"
  },
  {
   "week": 12,
   "pts": 0,
   "opp": "NYG"
  }
 ],
 "EXT-4433970": [
  {
   "week": 5,
   "pts": 0.2,
   "opp": "WSH"
  },
  {
   "week": 6,
   "pts": 17.32,
   "opp": "NO"
  },
  {
   "week": 7,
   "pts": 10.18,
   "opp": "HOU"
  },
  {
   "week": 9,
   "pts": 7.28,
   "opp": "PHI"
  },
  {
   "week": 10,
   "pts": 18.12,
   "opp": "WSH"
  },
  {
   "week": 11,
   "pts": 14.22,
   "opp": "JAX"
  },
  {
   "week": 12,
   "pts": 13.62,
   "opp": "IND"
  },
  {
   "week": 13,
   "pts": 16.02,
   "opp": "SF"
  },
  {
   "week": 14,
   "pts": 13.14,
   "opp": "SEA"
  },
  {
   "week": 15,
   "pts": 8.52,
   "opp": "CLE"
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
 "EXT-4362523": [
  {
   "week": 6,
   "pts": 3,
   "opp": "TEN"
  },
  {
   "week": 7,
   "pts": 0,
   "opp": "MIN"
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
 "EXT-2971281": [
  {
   "week": 6,
   "pts": 1.2,
   "opp": "TEN"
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
  },
  {
   "week": 15,
   "pts": 1.76,
   "opp": "SEA"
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
  },
  {
   "week": 15,
   "pts": 3.2,
   "opp": "SEA"
  }
 ],
 "EXT-4257188": [
  {
   "week": 6,
   "pts": 5.6,
   "opp": "NO"
  },
  {
   "week": 9,
   "pts": -2,
   "opp": "PHI"
  }
 ],
 "EXT-4714365": [
  {
   "week": 6,
   "pts": 0.9,
   "opp": "CAR"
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
 "EXT-4590292": [
  {
   "week": 7,
   "pts": 3.4,
   "opp": "HOU"
  },
  {
   "week": 12,
   "pts": 1.3,
   "opp": "IND"
  },
  {
   "week": 14,
   "pts": 0,
   "opp": "SEA"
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
  },
  {
   "week": 15,
   "pts": 5.8,
   "opp": "SEA"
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
  },
  {
   "week": 15,
   "pts": 2,
   "opp": "MIN"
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
 "EXT-4361988": [
  {
   "week": 8,
   "pts": 0,
   "opp": "ARI"
  },
  {
   "week": 11,
   "pts": 5,
   "opp": "TEN"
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
 "EXT-4429084": [
  {
   "week": 8,
   "pts": 0.72,
   "opp": "JAX"
  },
  {
   "week": 11,
   "pts": 0.2,
   "opp": "HOU"
  },
  {
   "week": 12,
   "pts": 17.92,
   "opp": "NYG"
  },
  {
   "week": 14,
   "pts": 26.5,
   "opp": "PHI"
  },
  {
   "week": 15,
   "pts": 16.4,
   "opp": "TEN"
  }
 ],
 "EXT-4874509": [
  {
   "week": 8,
   "pts": 4.3,
   "opp": "JAX"
  },
  {
   "week": 11,
   "pts": 2.1,
   "opp": "HOU"
  },
  {
   "week": 12,
   "pts": 0.2,
   "opp": "NYG"
  },
  {
   "week": 14,
   "pts": 1.3,
   "opp": "PHI"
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
  },
  {
   "week": 15,
   "pts": 7.2,
   "opp": "PHI"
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
 "EXT-2580216": [
  {
   "week": 9,
   "pts": 1,
   "opp": "MIA"
  }
 ],
 "EXT-4685409": [
  {
   "week": 9,
   "pts": 0,
   "opp": "IND"
  }
 ],
 "EXT-4429684": [
  {
   "week": 9,
   "pts": 2.1,
   "opp": "DAL"
  },
  {
   "week": 10,
   "pts": 3.8,
   "opp": "MIA"
  },
  {
   "week": 11,
   "pts": 5.8,
   "opp": "HOU"
  },
  {
   "week": 12,
   "pts": 6.6,
   "opp": "NYG"
  },
  {
   "week": 14,
   "pts": 9.9,
   "opp": "PHI"
  },
  {
   "week": 15,
   "pts": 4,
   "opp": "TEN"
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
  },
  {
   "week": 15,
   "pts": 22.8,
   "opp": "SEA"
  }
 ],
 "EXT-4691889": [
  {
   "week": 9,
   "pts": 2,
   "opp": "PHI"
  },
  {
   "week": 10,
   "pts": 0,
   "opp": "WSH"
  },
  {
   "week": 13,
   "pts": 1.2,
   "opp": "SF"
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
 "EXT-2531358": [
  {
   "week": 9,
   "pts": 0,
   "opp": "PHI"
  },
  {
   "week": 11,
   "pts": 1.9,
   "opp": "JAX"
  },
  {
   "week": 13,
   "pts": 0,
   "opp": "SF"
  }
 ],
 "EXT-4692590": [
  {
   "week": 9,
   "pts": 0,
   "opp": "PHI"
  },
  {
   "week": 11,
   "pts": 0.9,
   "opp": "JAX"
  },
  {
   "week": 15,
   "pts": 0,
   "opp": "CLE"
  }
 ],
 "EXT-4242546": [
  {
   "week": 9,
   "pts": 0.08,
   "opp": "LAC"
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
  },
  {
   "week": 15,
   "pts": 20.78,
   "opp": "DET"
  }
 ],
 "EXT-5151317": [
  {
   "week": 10,
   "pts": 0.4,
   "opp": "NYG"
  }
 ],
 "EXT-4605951": [
  {
   "week": 10,
   "pts": 2.7,
   "opp": "ARI"
  },
  {
   "week": 13,
   "pts": 0,
   "opp": "KC"
  },
  {
   "week": 14,
   "pts": 2.5,
   "opp": "SF"
  },
  {
   "week": 15,
   "pts": 1.7,
   "opp": "DAL"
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
 "EXT-4429202": [
  {
   "week": 10,
   "pts": 1.5,
   "opp": "SF"
  }
 ],
 "EXT-4808759": [
  {
   "week": 10,
   "pts": 0,
   "opp": "SF"
  },
  {
   "week": 12,
   "pts": 2.4,
   "opp": "PHI"
  },
  {
   "week": 13,
   "pts": 0,
   "opp": "SEA"
  }
 ],
 "EXT-4050373": [
  {
   "week": 11,
   "pts": 3.1,
   "opp": "HOU"
  },
  {
   "week": 12,
   "pts": 0,
   "opp": "NYG"
  },
  {
   "week": 14,
   "pts": 10.6,
   "opp": "PHI"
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
 "EXT-4372519": [
  {
   "week": 11,
   "pts": 4.2,
   "opp": "TEN"
  },
  {
   "week": 12,
   "pts": 2.1,
   "opp": "PHI"
  },
  {
   "week": 15,
   "pts": 0,
   "opp": "LAR"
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
 "EXT-4427278": [
  {
   "week": 11,
   "pts": 1.1,
   "opp": "JAX"
  },
  {
   "week": 12,
   "pts": 10.9,
   "opp": "IND"
  },
  {
   "week": 13,
   "pts": 1.7,
   "opp": "SF"
  },
  {
   "week": 14,
   "pts": 2.6,
   "opp": "SEA"
  }
 ],
 "EXT-5153650": [
  {
   "week": 12,
   "pts": 1.2,
   "opp": "NYG"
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
 "EXT-4372716": [
  {
   "week": 12,
   "pts": 0.7,
   "opp": "BAL"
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
  }
 ],
 "EXT-4379769": [
  {
   "week": 13,
   "pts": 0,
   "opp": "JAX"
  }
 ],
 "EXT-4833029": [
  {
   "week": 13,
   "pts": 8.1,
   "opp": "KC"
  },
  {
   "week": 14,
   "pts": 1.6,
   "opp": "SF"
  },
  {
   "week": 15,
   "pts": 3.5,
   "opp": "DAL"
  }
 ],
 "EXT-4431562": [
  {
   "week": 13,
   "pts": 2.1,
   "opp": "SF"
  }
 ],
 "EXT-4239934": [
  {
   "week": 13,
   "pts": 2.1,
   "opp": "ARI"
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
  },
  {
   "week": 15,
   "pts": 1.1,
   "opp": "SEA"
  }
 ],
 "EXT-3892775": [
  {
   "week": 13,
   "pts": 0.36,
   "opp": "MIA"
  }
 ],
 "EXT-4575558": [
  {
   "week": 13,
   "pts": 1.2,
   "opp": "PIT"
  }
 ],
 "EXT-4426875": [
  {
   "week": 13,
   "pts": 0.8,
   "opp": "SEA"
  }
 ],
 "EXT-4241983": [
  {
   "week": 14,
   "pts": 0,
   "opp": "NE"
  },
  {
   "week": 15,
   "pts": 2.6,
   "opp": "DET"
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
  },
  {
   "week": 15,
   "pts": 1.2,
   "opp": "PHI"
  }
 ],
 "EXT-4361529": [
  {
   "week": 14,
   "pts": 8.2,
   "opp": "TEN"
  }
 ],
 "EXT-4599739": [
  {
   "week": 13,
   "pts": 1.8,
   "opp": "SEA"
  }
 ],
 "EXT-4432734": [
  {
   "week": 14,
   "pts": 0,
   "opp": "NYG"
  }
 ],
 "EXT-5150662": [
  {
   "week": 15,
   "pts": 2.1,
   "opp": "BUF"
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
  },
  {
   "week": 15,
   "pts": 2,
   "opp": "SEA"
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
  },
  {
   "week": 15,
   "pts": 4,
   "opp": "BUF"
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
  },
  {
   "week": 15,
   "pts": 4,
   "opp": "CHI"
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
  }
 ],
 "EXT-DEF-LAR": [
  {
   "week": 1,
   "pts": 2,
   "opp": "SF"
  },
  {
   "week": 2,
   "pts": 11,
   "opp": "NYG"
  },
  {
   "week": 3,
   "pts": 3,
   "opp": "DEN"
  },
  {
   "week": 4,
   "pts": 5,
   "opp": "PHI"
  },
  {
   "week": 5,
   "pts": 1,
   "opp": "BUF"
  },
  {
   "week": 6,
   "pts": 3,
   "opp": "ARI"
  },
  {
   "week": 7,
   "pts": 2,
   "opp": "LV"
  },
  {
   "week": 8,
   "pts": 10,
   "opp": "LAC"
  },
  {
   "week": 9,
   "pts": 12,
   "opp": "WSH"
  },
  {
   "week": 10,
   "pts": 16,
   "opp": "ARI"
  },
  {
   "week": 12,
   "pts": 11,
   "opp": "GB"
  },
  {
   "week": 13,
   "pts": 5,
   "opp": "KC"
  },
  {
   "week": 14,
   "pts": 1,
   "opp": "SF"
  },
  {
   "week": 15,
   "pts": 5,
   "opp": "DAL"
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
  },
  {
   "week": 15,
   "pts": 7,
   "opp": "PHI"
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
  }
 ],
 "EXT-DEF-IND": [
  {
   "week": 1,
   "pts": 0,
   "opp": "BAL"
  },
  {
   "week": 2,
   "pts": 1,
   "opp": "KC"
  },
  {
   "week": 3,
   "pts": 4,
   "opp": "HOU"
  },
  {
   "week": 4,
   "pts": 8,
   "opp": "WSH"
  },
  {
   "week": 5,
   "pts": 0,
   "opp": "PIT"
  },
  {
   "week": 6,
   "pts": 4,
   "opp": "TEN"
  },
  {
   "week": 7,
   "pts": 6,
   "opp": "MIN"
  },
  {
   "week": 8,
   "pts": 1,
   "opp": "JAX"
  },
  {
   "week": 9,
   "pts": 7,
   "opp": "DAL"
  },
  {
   "week": 10,
   "pts": 12,
   "opp": "MIA"
  },
  {
   "week": 11,
   "pts": 3,
   "opp": "HOU"
  },
  {
   "week": 12,
   "pts": 5,
   "opp": "NYG"
  },
  {
   "week": 14,
   "pts": 18,
   "opp": "PHI"
  },
  {
   "week": 15,
   "pts": 5,
   "opp": "TEN"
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
  },
  {
   "week": 15,
   "pts": 1,
   "opp": "DET"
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
  }
 ],
 "EXT-DEF-DAL": [
  {
   "week": 1,
   "pts": 3,
   "opp": "NYG"
  },
  {
   "week": 2,
   "pts": 3,
   "opp": "WSH"
  },
  {
   "week": 3,
   "pts": -1,
   "opp": "BAL"
  },
  {
   "week": 4,
   "pts": 1,
   "opp": "HOU"
  },
  {
   "week": 5,
   "pts": 1,
   "opp": "TB"
  },
  {
   "week": 6,
   "pts": 5,
   "opp": "GB"
  },
  {
   "week": 7,
   "pts": 4,
   "opp": "PHI"
  },
  {
   "week": 8,
   "pts": 14,
   "opp": "ARI"
  },
  {
   "week": 9,
   "pts": 6,
   "opp": "IND"
  },
  {
   "week": 10,
   "pts": 1,
   "opp": "SF"
  },
  {
   "week": 11,
   "pts": 6,
   "opp": "TEN"
  },
  {
   "week": 12,
   "pts": 5,
   "opp": "PHI"
  },
  {
   "week": 13,
   "pts": -3,
   "opp": "SEA"
  },
  {
   "week": 15,
   "pts": -1,
   "opp": "LAR"
  }
 ],
 "EXT-DEF-NYG": [
  {
   "week": 1,
   "pts": 3,
   "opp": "DAL"
  },
  {
   "week": 2,
   "pts": 4,
   "opp": "LAR"
  },
  {
   "week": 3,
   "pts": 8,
   "opp": "TEN"
  },
  {
   "week": 4,
   "pts": 14,
   "opp": "ARI"
  },
  {
   "week": 5,
   "pts": 5,
   "opp": "WSH"
  },
  {
   "week": 6,
   "pts": 1,
   "opp": "NO"
  },
  {
   "week": 7,
   "pts": 1,
   "opp": "HOU"
  },
  {
   "week": 9,
   "pts": 13,
   "opp": "PHI"
  },
  {
   "week": 10,
   "pts": 5,
   "opp": "WSH"
  },
  {
   "week": 11,
   "pts": 8,
   "opp": "JAX"
  },
  {
   "week": 12,
   "pts": 7,
   "opp": "IND"
  },
  {
   "week": 13,
   "pts": 4,
   "opp": "SF"
  },
  {
   "week": 14,
   "pts": -2,
   "opp": "SEA"
  },
  {
   "week": 15,
   "pts": 12,
   "opp": "CLE"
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
  },
  {
   "week": 15,
   "pts": 17,
   "opp": "MIN"
  }
 ]
};
