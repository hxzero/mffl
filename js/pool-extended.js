/* MFFL Week 14 DERIVED player pool extension — producers only (Option 2).
   Source: ESPN rosters / game summaries, computed 2026-12-08 by
   pool-roll-week14 build-pool-extended-week14.mjs per pool-extension-investigation.md.
   These players are NOT in FanDuel's Week 14 Sunday-main contest pool:
   they are the producers (Weeks 1-13 stat lines) of the 6 teams in the
   3 non-main-slate games (MIN@NE, BUF@GB, PIT@JAX), plus the
   6 team defenses. FPPG = ESPN-computed FanDuel points / games appeared.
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
 "week": 14,
 "cap": 60000,
 "source": "espn-derived",
 "games": {
  "MIN@NE": "2026-12-11T01:15Z",
  "BUF@GB": "2026-12-14T01:20Z",
  "PIT@JAX": "2026-12-15T01:15Z"
 },
 "players": [
  {
   "id": "EXT-4379399",
   "name": "James Cook III",
   "pos": "RB",
   "team": "BUF",
   "opp": "GB",
   "game": "BUF@GB",
   "salary": 7900,
   "fppg": 19.2,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-3918298",
   "name": "Josh Allen",
   "pos": "QB",
   "team": "BUF",
   "opp": "GB",
   "game": "BUF@GB",
   "salary": 7800,
   "fppg": 23.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4248528",
   "name": "Christian Watson",
   "pos": "WR",
   "team": "GB",
   "opp": "BUF",
   "game": "BUF@GB",
   "salary": 7700,
   "fppg": 17.1,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4036378",
   "name": "Jordan Love",
   "pos": "QB",
   "team": "GB",
   "opp": "BUF",
   "game": "BUF@GB",
   "salary": 7600,
   "fppg": 21.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4431452",
   "name": "Drake Maye",
   "pos": "QB",
   "team": "NE",
   "opp": "MIN",
   "game": "MIN@NE",
   "salary": 7500,
   "fppg": 19.9,
   "inj": "O",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4360310",
   "name": "Trevor Lawrence",
   "pos": "QB",
   "team": "JAX",
   "opp": "PIT",
   "game": "PIT@JAX",
   "salary": 7500,
   "fppg": 19.6,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4701936",
   "name": "Matthew Golden",
   "pos": "WR",
   "team": "GB",
   "opp": "BUF",
   "game": "BUF@GB",
   "salary": 7400,
   "fppg": 15.7,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-8439",
   "name": "Aaron Rodgers",
   "pos": "QB",
   "team": "PIT",
   "opp": "JAX",
   "game": "PIT@JAX",
   "salary": 7200,
   "fppg": 15.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4432620",
   "name": "Parker Washington",
   "pos": "WR",
   "team": "JAX",
   "opp": "PIT",
   "game": "PIT@JAX",
   "salary": 7100,
   "fppg": 14.3,
   "inj": "Q",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4882093",
   "name": "Bhayshul Tuten",
   "pos": "RB",
   "team": "JAX",
   "opp": "PIT",
   "game": "PIT@JAX",
   "salary": 7000,
   "fppg": 14.8,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4262921",
   "name": "Justin Jefferson",
   "pos": "WR",
   "team": "MIN",
   "opp": "NE",
   "game": "MIN@NE",
   "salary": 7000,
   "fppg": 13.7,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-3917315",
   "name": "Kyler Murray",
   "pos": "QB",
   "team": "MIN",
   "opp": "NE",
   "game": "MIN@NE",
   "salary": 7000,
   "fppg": 12.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4569987",
   "name": "Jaylen Warren",
   "pos": "RB",
   "team": "PIT",
   "opp": "JAX",
   "game": "PIT@JAX",
   "salary": 6800,
   "fppg": 13.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4569173",
   "name": "Rhamondre Stevenson",
   "pos": "RB",
   "team": "NE",
   "opp": "MIN",
   "game": "MIN@NE",
   "salary": 6700,
   "fppg": 13.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4240391",
   "name": "Tommy DeVito",
   "pos": "QB",
   "team": "NE",
   "opp": "MIN",
   "game": "MIN@NE",
   "salary": 6700,
   "fppg": 9.6,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-2573079",
   "name": "Carson Wentz",
   "pos": "QB",
   "team": "MIN",
   "opp": "NE",
   "game": "MIN@NE",
   "salary": 6500,
   "fppg": 6.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4047365",
   "name": "Josh Jacobs",
   "pos": "RB",
   "team": "GB",
   "opp": "BUF",
   "game": "BUF@GB",
   "salary": 6400,
   "fppg": 11.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-14880",
   "name": "Kirk Cousins",
   "pos": "QB",
   "team": "MIN",
   "opp": "NE",
   "game": "MIN@NE",
   "salary": 6400,
   "fppg": 5.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3116407",
   "name": "Mason Rudolph",
   "pos": "QB",
   "team": "PIT",
   "opp": "JAX",
   "game": "PIT@JAX",
   "salary": 6300,
   "fppg": 4.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3042519",
   "name": "Aaron Jones Sr.",
   "pos": "RB",
   "team": "MIN",
   "opp": "NE",
   "game": "MIN@NE",
   "salary": 6200,
   "fppg": 11,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4573398",
   "name": "Max Brosmer",
   "pos": "QB",
   "team": "MIN",
   "opp": "NE",
   "game": "MIN@NE",
   "salary": 6200,
   "fppg": 2.3,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-3915416",
   "name": "DJ Moore",
   "pos": "WR",
   "team": "BUF",
   "opp": "GB",
   "game": "BUF@GB",
   "salary": 6100,
   "fppg": 9.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4431465",
   "name": "Behren Morton",
   "pos": "QB",
   "team": "NE",
   "opp": "MIN",
   "game": "MIN@NE",
   "salary": 6000,
   "fppg": -0.3,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-3115293",
   "name": "Kyle Allen",
   "pos": "QB",
   "team": "BUF",
   "opp": "GB",
   "game": "BUF@GB",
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
   "team": "JAX",
   "opp": "PIT",
   "game": "PIT@JAX",
   "salary": 6000,
   "fppg": -0.3,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4889929",
   "name": "Quinn Ewers",
   "pos": "QB",
   "team": "JAX",
   "opp": "PIT",
   "game": "PIT@JAX",
   "salary": 6000,
   "fppg": 0.2,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-14163",
   "name": "Tyrod Taylor",
   "pos": "QB",
   "team": "GB",
   "opp": "BUF",
   "game": "BUF@GB",
   "salary": 6000,
   "fppg": 0,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-4373678",
   "name": "Khalil Shakir",
   "pos": "WR",
   "team": "BUF",
   "opp": "GB",
   "game": "BUF@GB",
   "salary": 5900,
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
   "opp": "MIN",
   "game": "MIN@NE",
   "salary": 5800,
   "fppg": 8.2,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4047650",
   "name": "DK Metcalf",
   "pos": "WR",
   "team": "PIT",
   "opp": "JAX",
   "game": "PIT@JAX",
   "salary": 5800,
   "fppg": 8.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3916433",
   "name": "Jakobi Meyers",
   "pos": "WR",
   "team": "JAX",
   "opp": "PIT",
   "game": "PIT@JAX",
   "salary": 5800,
   "fppg": 8.3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-2991662",
   "name": "Mack Hollins",
   "pos": "WR",
   "team": "NE",
   "opp": "MIN",
   "game": "MIN@NE",
   "salary": 5800,
   "fppg": 8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4361432",
   "name": "Romeo Doubs",
   "pos": "WR",
   "team": "NE",
   "opp": "MIN",
   "game": "MIN@NE",
   "salary": 5700,
   "fppg": 7.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4360569",
   "name": "Jordan Mason",
   "pos": "RB",
   "team": "MIN",
   "opp": "NE",
   "game": "MIN@NE",
   "salary": 5600,
   "fppg": 7.6,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4694237",
   "name": "Max Hurleman",
   "pos": "WR",
   "team": "PIT",
   "opp": "JAX",
   "game": "PIT@JAX",
   "salary": 5600,
   "fppg": 7.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4362619",
   "name": "Chris Rodriguez Jr.",
   "pos": "RB",
   "team": "JAX",
   "opp": "PIT",
   "game": "PIT@JAX",
   "salary": 5400,
   "fppg": 6.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4431492",
   "name": "Roman Wilson",
   "pos": "WR",
   "team": "PIT",
   "opp": "JAX",
   "game": "PIT@JAX",
   "salary": 5400,
   "fppg": 6.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4429205",
   "name": "Jordan Addison",
   "pos": "WR",
   "team": "MIN",
   "opp": "NE",
   "game": "MIN@NE",
   "salary": 5300,
   "fppg": 6.1,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4635008",
   "name": "Keon Coleman",
   "pos": "WR",
   "team": "BUF",
   "opp": "GB",
   "game": "BUF@GB",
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
   "opp": "NE",
   "game": "MIN@NE",
   "salary": 5300,
   "fppg": 9.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4385690",
   "name": "Dalton Kincaid",
   "pos": "TE",
   "team": "BUF",
   "opp": "GB",
   "game": "BUF@GB",
   "salary": 5200,
   "fppg": 8.6,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4685261",
   "name": "Germie Bernard",
   "pos": "WR",
   "team": "PIT",
   "opp": "JAX",
   "game": "PIT@JAX",
   "salary": 5200,
   "fppg": 5.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4038815",
   "name": "Rico Dowdle",
   "pos": "RB",
   "team": "PIT",
   "opp": "JAX",
   "game": "PIT@JAX",
   "salary": 5200,
   "fppg": 6,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4879194",
   "name": "Josh Cameron",
   "pos": "WR",
   "team": "JAX",
   "opp": "PIT",
   "game": "PIT@JAX",
   "salary": 5100,
   "fppg": 5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4429023",
   "name": "MarShawn Lloyd",
   "pos": "RB",
   "team": "GB",
   "opp": "BUF",
   "game": "BUF@GB",
   "salary": 5100,
   "fppg": 5.3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4361411",
   "name": "Pat Freiermuth",
   "pos": "TE",
   "team": "PIT",
   "opp": "JAX",
   "game": "PIT@JAX",
   "salary": 5100,
   "fppg": 7.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4431487",
   "name": "Savion Williams",
   "pos": "WR",
   "team": "GB",
   "opp": "BUF",
   "game": "BUF@GB",
   "salary": 5100,
   "fppg": 5.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4430539",
   "name": "Brenton Strange",
   "pos": "TE",
   "team": "JAX",
   "opp": "PIT",
   "game": "PIT@JAX",
   "salary": 5000,
   "fppg": 6.9,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3046439",
   "name": "Hunter Henry",
   "pos": "TE",
   "team": "NE",
   "opp": "MIN",
   "game": "MIN@NE",
   "salary": 5000,
   "fppg": 7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4572680",
   "name": "Tucker Kraft",
   "pos": "TE",
   "team": "GB",
   "opp": "BUF",
   "game": "BUF@GB",
   "salary": 4900,
   "fppg": 6.6,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3915411",
   "name": "Ty Johnson",
   "pos": "RB",
   "team": "BUF",
   "opp": "GB",
   "game": "BUF@GB",
   "salary": 4900,
   "fppg": 4.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4432773",
   "name": "Brian Thomas Jr.",
   "pos": "WR",
   "team": "JAX",
   "opp": "PIT",
   "game": "PIT@JAX",
   "salary": 4800,
   "fppg": 3.6,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4695193",
   "name": "Efton Chism III",
   "pos": "WR",
   "team": "NE",
   "opp": "MIN",
   "game": "MIN@NE",
   "salary": 4800,
   "fppg": 3.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4831959",
   "name": "Eli Raridon",
   "pos": "TE",
   "team": "NE",
   "opp": "MIN",
   "game": "MIN@NE",
   "salary": 4800,
   "fppg": 5.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4035687",
   "name": "Michael Pittman Jr.",
   "pos": "WR",
   "team": "PIT",
   "opp": "JAX",
   "game": "PIT@JAX",
   "salary": 4800,
   "fppg": 3.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4431431",
   "name": "Corey Kiner",
   "pos": "RB",
   "team": "NE",
   "opp": "MIN",
   "game": "MIN@NE",
   "salary": 4700,
   "fppg": 3.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4430802",
   "name": "Darnell Washington",
   "pos": "TE",
   "team": "PIT",
   "opp": "JAX",
   "game": "PIT@JAX",
   "salary": 4700,
   "fppg": 5.3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4819231",
   "name": "Kaleb Johnson",
   "pos": "RB",
   "team": "GB",
   "opp": "BUF",
   "game": "BUF@GB",
   "salary": 4700,
   "fppg": 3.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4249836",
   "name": "Pierre Strong Jr.",
   "pos": "RB",
   "team": "GB",
   "opp": "BUF",
   "game": "BUF@GB",
   "salary": 4700,
   "fppg": 3.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3149687",
   "name": "Chris Brooks",
   "pos": "RB",
   "team": "GB",
   "opp": "BUF",
   "game": "BUF@GB",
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
   "opp": "MIN",
   "game": "MIN@NE",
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
   "opp": "NE",
   "game": "MIN@NE",
   "salary": 4600,
   "fppg": 10.5,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-2576336",
   "name": "Ameer Abdullah",
   "pos": "RB",
   "team": "JAX",
   "opp": "PIT",
   "game": "PIT@JAX",
   "salary": 4500,
   "fppg": 2.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4430656",
   "name": "Myles Price",
   "pos": "WR",
   "team": "MIN",
   "opp": "NE",
   "game": "MIN@NE",
   "salary": 4500,
   "fppg": 2,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4565185",
   "name": "Tai Felton",
   "pos": "WR",
   "team": "MIN",
   "opp": "NE",
   "game": "MIN@NE",
   "salary": 4500,
   "fppg": 2.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4685415",
   "name": "Travis Hunter",
   "pos": "WR",
   "team": "JAX",
   "opp": "PIT",
   "game": "PIT@JAX",
   "salary": 4500,
   "fppg": 2.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3886598",
   "name": "Jauan Jennings",
   "pos": "WR",
   "team": "MIN",
   "opp": "NE",
   "game": "MIN@NE",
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
   "opp": "MIN",
   "game": "MIN@NE",
   "salary": 4400,
   "fppg": 2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4686248",
   "name": "Nate Boerkircher",
   "pos": "TE",
   "team": "JAX",
   "opp": "PIT",
   "game": "PIT@JAX",
   "salary": 4400,
   "fppg": 2.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-DEF-PIT",
   "name": "Pittsburgh Steelers",
   "pos": "D",
   "team": "PIT",
   "opp": "JAX",
   "game": "PIT@JAX",
   "salary": 4400,
   "fppg": 9.4,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4259305",
   "name": "Bo Melton",
   "pos": "WR",
   "team": "GB",
   "opp": "BUF",
   "game": "BUF@GB",
   "salary": 4300,
   "fppg": 1.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4240577",
   "name": "Brandon Smith",
   "pos": "WR",
   "team": "PIT",
   "opp": "JAX",
   "game": "PIT@JAX",
   "salary": 4300,
   "fppg": 1.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3930086",
   "name": "Dawson Knox",
   "pos": "TE",
   "team": "BUF",
   "opp": "GB",
   "game": "BUF@GB",
   "salary": 4300,
   "fppg": 2.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4635009",
   "name": "J. Michael Sturdivant",
   "pos": "WR",
   "team": "GB",
   "opp": "BUF",
   "game": "BUF@GB",
   "salary": 4300,
   "fppg": 1.3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4429501",
   "name": "Ray Davis",
   "pos": "RB",
   "team": "BUF",
   "opp": "GB",
   "game": "BUF@GB",
   "salary": 4300,
   "fppg": 1.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4430191",
   "name": "Skyy Moore",
   "pos": "WR",
   "team": "GB",
   "opp": "BUF",
   "game": "BUF@GB",
   "salary": 4300,
   "fppg": 1.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4240631",
   "name": "DeeJay Dallas",
   "pos": "RB",
   "team": "MIN",
   "opp": "NE",
   "game": "MIN@NE",
   "salary": 4200,
   "fppg": 0.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4708049",
   "name": "Gavin Bartholomew",
   "pos": "TE",
   "team": "MIN",
   "opp": "NE",
   "game": "MIN@NE",
   "salary": 4200,
   "fppg": 1.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4360637",
   "name": "Jeshaun Jones",
   "pos": "WR",
   "team": "MIN",
   "opp": "NE",
   "game": "MIN@NE",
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
   "opp": "BUF",
   "game": "BUF@GB",
   "salary": 4200,
   "fppg": 1.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4433959",
   "name": "Ben Yurosek",
   "pos": "TE",
   "team": "MIN",
   "opp": "NE",
   "game": "MIN@NE",
   "salary": 4100,
   "fppg": 0.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4035198",
   "name": "Brandon Johnson",
   "pos": "WR",
   "team": "PIT",
   "opp": "JAX",
   "game": "PIT@JAX",
   "salary": 4100,
   "fppg": 0.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-DEF-BUF",
   "name": "Buffalo Bills",
   "pos": "D",
   "team": "BUF",
   "opp": "GB",
   "game": "BUF@GB",
   "salary": 4100,
   "fppg": 6.8,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-5085024",
   "name": "CJ Williams",
   "pos": "WR",
   "team": "JAX",
   "opp": "PIT",
   "game": "PIT@JAX",
   "salary": 4100,
   "fppg": 0.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4429805",
   "name": "Frank Gore Jr.",
   "pos": "RB",
   "team": "BUF",
   "opp": "GB",
   "game": "BUF@GB",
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
   "opp": "BUF",
   "game": "BUF@GB",
   "salary": 4100,
   "fppg": 7.2,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-DEF-JAX",
   "name": "Jacksonville Jaguars",
   "pos": "D",
   "team": "JAX",
   "opp": "PIT",
   "game": "PIT@JAX",
   "salary": 4100,
   "fppg": 7,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4688552",
   "name": "Keleki Latu",
   "pos": "TE",
   "team": "BUF",
   "opp": "GB",
   "game": "BUF@GB",
   "salary": 4100,
   "fppg": 1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4911851",
   "name": "LeQuint Allen Jr.",
   "pos": "RB",
   "team": "JAX",
   "opp": "PIT",
   "game": "PIT@JAX",
   "salary": 4100,
   "fppg": 0.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4428119",
   "name": "Lew Nichols",
   "pos": "RB",
   "team": "PIT",
   "opp": "JAX",
   "game": "PIT@JAX",
   "salary": 4100,
   "fppg": 0.6,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4039505",
   "name": "Reggie Gilliam",
   "pos": "RB",
   "team": "NE",
   "opp": "MIN",
   "game": "MIN@NE",
   "salary": 4100,
   "fppg": 0.3,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4917427",
   "name": "Tanner Koziol",
   "pos": "TE",
   "team": "JAX",
   "opp": "PIT",
   "game": "PIT@JAX",
   "salary": 4100,
   "fppg": 0.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4241476",
   "name": "Tyrell Shavers",
   "pos": "WR",
   "team": "BUF",
   "opp": "GB",
   "game": "BUF@GB",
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
   "opp": "MIN",
   "game": "MIN@NE",
   "salary": 4000,
   "fppg": 4.6,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4035656",
   "name": "Ben Skowronek",
   "pos": "WR",
   "team": "PIT",
   "opp": "JAX",
   "game": "PIT@JAX",
   "salary": 4000,
   "fppg": 1.6,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4578436",
   "name": "Coleman Owen",
   "pos": "WR",
   "team": "GB",
   "opp": "BUF",
   "game": "BUF@GB",
   "salary": 4000,
   "fppg": -0.5,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-4832846",
   "name": "Demond Claiborne",
   "pos": "RB",
   "team": "MIN",
   "opp": "NE",
   "game": "MIN@NE",
   "salary": 4000,
   "fppg": 0.8,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4037235",
   "name": "Greg Dortch",
   "pos": "WR",
   "team": "BUF",
   "opp": "GB",
   "game": "BUF@GB",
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
   "opp": "GB",
   "game": "BUF@GB",
   "salary": 4000,
   "fppg": 0.2,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-4362249",
   "name": "Jayden Reed",
   "pos": "WR",
   "team": "GB",
   "opp": "BUF",
   "game": "BUF@GB",
   "salary": 4000,
   "fppg": 2.2,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-3921690",
   "name": "Josh Oliver",
   "pos": "TE",
   "team": "MIN",
   "opp": "NE",
   "game": "MIN@NE",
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
   "opp": "GB",
   "game": "BUF@GB",
   "salary": 4000,
   "fppg": 4.3,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4431346",
   "name": "Mark Redman",
   "pos": "TE",
   "team": "GB",
   "opp": "BUF",
   "game": "BUF@GB",
   "salary": 4000,
   "fppg": 0.2,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-4878695",
   "name": "Max Bredeson",
   "pos": "RB",
   "team": "MIN",
   "opp": "NE",
   "game": "MIN@NE",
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
   "opp": "PIT",
   "game": "PIT@JAX",
   "salary": 4000,
   "fppg": 0.1,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-4693370",
   "name": "Riley Nowakowski",
   "pos": "RB",
   "team": "PIT",
   "opp": "JAX",
   "game": "PIT@JAX",
   "salary": 4000,
   "fppg": 0,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-2975674",
   "name": "Robert Tonyan",
   "pos": "TE",
   "team": "PIT",
   "opp": "JAX",
   "game": "PIT@JAX",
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
   "opp": "GB",
   "game": "BUF@GB",
   "salary": 4000,
   "fppg": 0,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-4037457",
   "name": "Travis Homer",
   "pos": "RB",
   "team": "PIT",
   "opp": "JAX",
   "game": "PIT@JAX",
   "salary": 4000,
   "fppg": 0.1,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-4432710",
   "name": "TreVeyon Henderson",
   "pos": "RB",
   "team": "NE",
   "opp": "MIN",
   "game": "MIN@NE",
   "salary": 4000,
   "fppg": 5.2,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-DEF-NE",
   "name": "New England Patriots",
   "pos": "D",
   "team": "NE",
   "opp": "MIN",
   "game": "MIN@NE",
   "salary": 3900,
   "fppg": 5.7,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  }
 ]
};
window.MFFL_HISTORY_EXTENDED = {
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
  }
 ],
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
 "EXT-8439": [
  {
   "week": 1,
   "pts": 12.54,
   "opp": "ATL"
  },
  {
   "week": 2,
   "pts": 4.98,
   "opp": "NE"
  },
  {
   "week": 3,
   "pts": 23.68,
   "opp": "CIN"
  },
  {
   "week": 4,
   "pts": 23.96,
   "opp": "CLE"
  },
  {
   "week": 5,
   "pts": 22,
   "opp": "IND"
  },
  {
   "week": 6,
   "pts": 17.02,
   "opp": "TB"
  },
  {
   "week": 7,
   "pts": 13.08,
   "opp": "NO"
  },
  {
   "week": 8,
   "pts": 5.88,
   "opp": "CLE"
  },
  {
   "week": 10,
   "pts": 15.62,
   "opp": "CIN"
  },
  {
   "week": 11,
   "pts": 15.98,
   "opp": "PHI"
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
  }
 ],
 "EXT-4569987": [
  {
   "week": 1,
   "pts": 7.8,
   "opp": "ATL"
  },
  {
   "week": 2,
   "pts": 8.7,
   "opp": "NE"
  },
  {
   "week": 3,
   "pts": 22.1,
   "opp": "CIN"
  },
  {
   "week": 4,
   "pts": 14.1,
   "opp": "CLE"
  },
  {
   "week": 5,
   "pts": 36.8,
   "opp": "IND"
  },
  {
   "week": 6,
   "pts": 8.8,
   "opp": "TB"
  },
  {
   "week": 7,
   "pts": 18.2,
   "opp": "NO"
  },
  {
   "week": 8,
   "pts": 23.8,
   "opp": "CLE"
  },
  {
   "week": 10,
   "pts": 6.6,
   "opp": "CIN"
  },
  {
   "week": 11,
   "pts": 3.9,
   "opp": "PHI"
  },
  {
   "week": 12,
   "pts": 5.1,
   "opp": "DEN"
  },
  {
   "week": 13,
   "pts": 10.2,
   "opp": "HOU"
  }
 ],
 "EXT-4038815": [
  {
   "week": 1,
   "pts": 3.1,
   "opp": "ATL"
  },
  {
   "week": 2,
   "pts": 5.4,
   "opp": "NE"
  },
  {
   "week": 6,
   "pts": 6.4,
   "opp": "TB"
  },
  {
   "week": 7,
   "pts": 11.6,
   "opp": "NO"
  },
  {
   "week": 8,
   "pts": 11.6,
   "opp": "CLE"
  },
  {
   "week": 10,
   "pts": 4.4,
   "opp": "CIN"
  },
  {
   "week": 11,
   "pts": 5.4,
   "opp": "PHI"
  },
  {
   "week": 12,
   "pts": 5.9,
   "opp": "DEN"
  },
  {
   "week": 13,
   "pts": -0.2,
   "opp": "HOU"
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
  }
 ],
 "EXT-4035687": [
  {
   "week": 1,
   "pts": 7.3,
   "opp": "ATL"
  },
  {
   "week": 3,
   "pts": 2.6,
   "opp": "CIN"
  },
  {
   "week": 4,
   "pts": 2.5,
   "opp": "CLE"
  },
  {
   "week": 12,
   "pts": 1.2,
   "opp": "DEN"
  },
  {
   "week": 13,
   "pts": 3.9,
   "opp": "HOU"
  }
 ],
 "EXT-4361411": [
  {
   "week": 1,
   "pts": 13.1,
   "opp": "ATL"
  },
  {
   "week": 2,
   "pts": 5.4,
   "opp": "NE"
  },
  {
   "week": 3,
   "pts": 4.1,
   "opp": "CIN"
  },
  {
   "week": 4,
   "pts": 9.2,
   "opp": "CLE"
  },
  {
   "week": 5,
   "pts": 19,
   "opp": "IND"
  },
  {
   "week": 6,
   "pts": 2.1,
   "opp": "TB"
  },
  {
   "week": 7,
   "pts": 3,
   "opp": "NO"
  },
  {
   "week": 8,
   "pts": 10.6,
   "opp": "CLE"
  },
  {
   "week": 10,
   "pts": 10.5,
   "opp": "CIN"
  },
  {
   "week": 11,
   "pts": 6.5,
   "opp": "PHI"
  },
  {
   "week": 12,
   "pts": 0.6,
   "opp": "DEN"
  },
  {
   "week": 13,
   "pts": 10.8,
   "opp": "HOU"
  }
 ],
 "EXT-4431492": [
  {
   "week": 1,
   "pts": 4.1,
   "opp": "ATL"
  },
  {
   "week": 2,
   "pts": 5.3,
   "opp": "NE"
  },
  {
   "week": 3,
   "pts": 13.5,
   "opp": "CIN"
  },
  {
   "week": 4,
   "pts": 14.9,
   "opp": "CLE"
  },
  {
   "week": 5,
   "pts": 0,
   "opp": "IND"
  },
  {
   "week": 11,
   "pts": 5.8,
   "opp": "PHI"
  },
  {
   "week": 12,
   "pts": 4.2,
   "opp": "DEN"
  },
  {
   "week": 13,
   "pts": 3.6,
   "opp": "HOU"
  }
 ],
 "EXT-4047650": [
  {
   "week": 1,
   "pts": 6,
   "opp": "ATL"
  },
  {
   "week": 2,
   "pts": 4.7,
   "opp": "NE"
  },
  {
   "week": 3,
   "pts": 10.6,
   "opp": "CIN"
  },
  {
   "week": 4,
   "pts": 17,
   "opp": "CLE"
  },
  {
   "week": 5,
   "pts": 3.8,
   "opp": "IND"
  },
  {
   "week": 6,
   "pts": 14.8,
   "opp": "TB"
  },
  {
   "week": 7,
   "pts": 6.6,
   "opp": "NO"
  },
  {
   "week": 8,
   "pts": 0.9,
   "opp": "CLE"
  },
  {
   "week": 10,
   "pts": 14.4,
   "opp": "CIN"
  },
  {
   "week": 11,
   "pts": 0.7,
   "opp": "PHI"
  },
  {
   "week": 12,
   "pts": 11.1,
   "opp": "DEN"
  },
  {
   "week": 13,
   "pts": 7.9,
   "opp": "HOU"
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
  }
 ],
 "EXT-4430802": [
  {
   "week": 1,
   "pts": 2.8,
   "opp": "ATL"
  },
  {
   "week": 2,
   "pts": 1.2,
   "opp": "NE"
  },
  {
   "week": 3,
   "pts": 8.2,
   "opp": "CIN"
  },
  {
   "week": 4,
   "pts": 10.2,
   "opp": "CLE"
  },
  {
   "week": 5,
   "pts": 2.2,
   "opp": "IND"
  },
  {
   "week": 6,
   "pts": 10.5,
   "opp": "TB"
  },
  {
   "week": 7,
   "pts": 6.9,
   "opp": "NO"
  },
  {
   "week": 8,
   "pts": 10.9,
   "opp": "CLE"
  },
  {
   "week": 10,
   "pts": 1,
   "opp": "CIN"
  },
  {
   "week": 11,
   "pts": 3.7,
   "opp": "PHI"
  },
  {
   "week": 13,
   "pts": 5.9,
   "opp": "HOU"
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
  }
 ],
 "EXT-3059989": [
  {
   "week": 1,
   "pts": -0.3,
   "opp": "CLE"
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
 "EXT-4037457": [
  {
   "week": 2,
   "pts": 1.6,
   "opp": "NE"
  },
  {
   "week": 3,
   "pts": 0,
   "opp": "CIN"
  },
  {
   "week": 4,
   "pts": -0.1,
   "opp": "CLE"
  },
  {
   "week": 10,
   "pts": 0,
   "opp": "CIN"
  }
 ],
 "EXT-4685261": [
  {
   "week": 2,
   "pts": 5.5,
   "opp": "NE"
  },
  {
   "week": 3,
   "pts": 1.9,
   "opp": "CIN"
  },
  {
   "week": 4,
   "pts": 2.1,
   "opp": "CLE"
  },
  {
   "week": 5,
   "pts": 11.4,
   "opp": "IND"
  },
  {
   "week": 6,
   "pts": 20.2,
   "opp": "TB"
  },
  {
   "week": 7,
   "pts": 4.2,
   "opp": "NO"
  },
  {
   "week": 8,
   "pts": 5.5,
   "opp": "CLE"
  },
  {
   "week": 10,
   "pts": 1,
   "opp": "CIN"
  },
  {
   "week": 11,
   "pts": 7,
   "opp": "PHI"
  },
  {
   "week": 12,
   "pts": 6.3,
   "opp": "DEN"
  },
  {
   "week": 13,
   "pts": 0.8,
   "opp": "HOU"
  }
 ],
 "EXT-4035656": [
  {
   "week": 2,
   "pts": 0.7,
   "opp": "NE"
  },
  {
   "week": 3,
   "pts": 8.8,
   "opp": "CIN"
  },
  {
   "week": 4,
   "pts": 1.2,
   "opp": "CLE"
  },
  {
   "week": 10,
   "pts": 0.5,
   "opp": "CIN"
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
  }
 ],
 "EXT-3116407": [
  {
   "week": 2,
   "pts": 0.3,
   "opp": "NE"
  },
  {
   "week": 5,
   "pts": -0.2,
   "opp": "IND"
  },
  {
   "week": 10,
   "pts": 0.98,
   "opp": "CIN"
  },
  {
   "week": 12,
   "pts": 9.68,
   "opp": "DEN"
  },
  {
   "week": 13,
   "pts": 14.64,
   "opp": "HOU"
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
 "EXT-4428119": [
  {
   "week": 3,
   "pts": 0,
   "opp": "CIN"
  },
  {
   "week": 5,
   "pts": 0.6,
   "opp": "IND"
  },
  {
   "week": 10,
   "pts": 5,
   "opp": "CIN"
  },
  {
   "week": 13,
   "pts": 0.3,
   "opp": "HOU"
  }
 ],
 "EXT-2975674": [
  {
   "week": 3,
   "pts": 0.7,
   "opp": "CIN"
  },
  {
   "week": 10,
   "pts": 0,
   "opp": "CIN"
  },
  {
   "week": 13,
   "pts": 1,
   "opp": "HOU"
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
 "EXT-4240577": [
  {
   "week": 7,
   "pts": 3.4,
   "opp": "NO"
  },
  {
   "week": 10,
   "pts": 2.5,
   "opp": "CIN"
  }
 ],
 "EXT-4578436": [
  {
   "week": 8,
   "pts": -2,
   "opp": "CAR"
  }
 ],
 "EXT-4035198": [
  {
   "week": 8,
   "pts": 1.4,
   "opp": "CLE"
  }
 ],
 "EXT-4889929": [
  {
   "week": 8,
   "pts": 0.32,
   "opp": "IND"
  }
 ],
 "EXT-4693370": [
  {
   "week": 8,
   "pts": 0,
   "opp": "CLE"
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
 "EXT-4694237": [
  {
   "week": 11,
   "pts": 15.1,
   "opp": "PHI"
  },
  {
   "week": 13,
   "pts": 6.6,
   "opp": "HOU"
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
 "EXT-4431465": [
  {
   "week": 12,
   "pts": -0.3,
   "opp": "LAC"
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
  }
 ],
 "EXT-4573398": [
  {
   "week": 9,
   "pts": 2.32,
   "opp": "BUF"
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
  }
 ],
 "EXT-DEF-PIT": [
  {
   "week": 1,
   "pts": 18,
   "opp": "ATL"
  },
  {
   "week": 2,
   "pts": 8,
   "opp": "NE"
  },
  {
   "week": 3,
   "pts": 5,
   "opp": "CIN"
  },
  {
   "week": 4,
   "pts": 6,
   "opp": "CLE"
  },
  {
   "week": 5,
   "pts": 1,
   "opp": "IND"
  },
  {
   "week": 6,
   "pts": 10,
   "opp": "TB"
  },
  {
   "week": 7,
   "pts": 8,
   "opp": "NO"
  },
  {
   "week": 8,
   "pts": 19,
   "opp": "CLE"
  },
  {
   "week": 10,
   "pts": -3,
   "opp": "CIN"
  },
  {
   "week": 11,
   "pts": 6,
   "opp": "PHI"
  },
  {
   "week": 12,
   "pts": 28,
   "opp": "DEN"
  },
  {
   "week": 13,
   "pts": 7,
   "opp": "HOU"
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
  }
 ]
};
