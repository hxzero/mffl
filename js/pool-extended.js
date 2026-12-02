/* MFFL Week 13 DERIVED player pool extension — producers only (Option 2).
   Source: ESPN rosters / game summaries, computed 2026-12-01 by
   pool-roll-week13 build-pool-extended-week13.mjs per pool-extension-investigation.md.
   These players are NOT in FanDuel's Week 13 Sunday-main contest pool:
   they are the producers (Weeks 1-12 stat lines) of the 6 teams in the
   3 non-main-slate games (KC@LAR, HOU@PIT, DAL@SEA), plus the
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
 "week": 13,
 "cap": 60000,
 "source": "espn-derived",
 "games": {
  "KC@LAR": "2026-12-04T01:15Z",
  "HOU@PIT": "2026-12-07T01:20Z",
  "DAL@SEA": "2026-12-08T01:15Z"
 },
 "players": [
  {
   "id": "EXT-4430878",
   "name": "Jaxon Smith-Njigba",
   "pos": "WR",
   "team": "SEA",
   "opp": "DAL",
   "game": "DAL@SEA",
   "salary": 9400,
   "fppg": 24.9,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4567048",
   "name": "Kenneth Walker III",
   "pos": "RB",
   "team": "KC",
   "opp": "LAR",
   "game": "KC@LAR",
   "salary": 9000,
   "fppg": 24.8,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4241389",
   "name": "CeeDee Lamb",
   "pos": "WR",
   "team": "DAL",
   "opp": "SEA",
   "game": "DAL@SEA",
   "salary": 8400,
   "fppg": 20.3,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-2577417",
   "name": "Dak Prescott",
   "pos": "QB",
   "team": "DAL",
   "opp": "SEA",
   "game": "DAL@SEA",
   "salary": 7800,
   "fppg": 23.8,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4432577",
   "name": "C.J. Stroud",
   "pos": "QB",
   "team": "HOU",
   "opp": "PIT",
   "game": "HOU@PIT",
   "salary": 7700,
   "fppg": 22.6,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4361579",
   "name": "Javonte Williams",
   "pos": "RB",
   "team": "DAL",
   "opp": "SEA",
   "game": "DAL@SEA",
   "salary": 7700,
   "fppg": 18.2,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-3139477",
   "name": "Patrick Mahomes",
   "pos": "QB",
   "team": "KC",
   "opp": "LAR",
   "game": "KC@LAR",
   "salary": 7600,
   "fppg": 20.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-12483",
   "name": "Matthew Stafford",
   "pos": "QB",
   "team": "LAR",
   "opp": "KC",
   "game": "KC@LAR",
   "salary": 7300,
   "fppg": 17.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-8439",
   "name": "Aaron Rodgers",
   "pos": "QB",
   "team": "PIT",
   "opp": "HOU",
   "game": "HOU@PIT",
   "salary": 7200,
   "fppg": 15.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3924327",
   "name": "Drew Lock",
   "pos": "QB",
   "team": "SEA",
   "opp": "DAL",
   "game": "DAL@SEA",
   "salary": 7200,
   "fppg": 15.6,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4426354",
   "name": "George Pickens",
   "pos": "WR",
   "team": "DAL",
   "opp": "SEA",
   "game": "DAL@SEA",
   "salary": 7200,
   "fppg": 14.7,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-3912547",
   "name": "Sam Darnold",
   "pos": "QB",
   "team": "SEA",
   "opp": "DAL",
   "game": "DAL@SEA",
   "salary": 7200,
   "fppg": 15.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4258173",
   "name": "Nico Collins",
   "pos": "WR",
   "team": "HOU",
   "opp": "PIT",
   "game": "HOU@PIT",
   "salary": 7100,
   "fppg": 14.4,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4569987",
   "name": "Jaylen Warren",
   "pos": "RB",
   "team": "PIT",
   "opp": "HOU",
   "game": "HOU@PIT",
   "salary": 6900,
   "fppg": 14.2,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4430737",
   "name": "Kyren Williams",
   "pos": "RB",
   "team": "LAR",
   "opp": "KC",
   "game": "KC@LAR",
   "salary": 6900,
   "fppg": 14.5,
   "inj": "Q",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4429096",
   "name": "Blake Corum",
   "pos": "RB",
   "team": "LAR",
   "opp": "KC",
   "game": "KC@LAR",
   "salary": 6600,
   "fppg": 13,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4832955",
   "name": "Emmett Johnson",
   "pos": "RB",
   "team": "KC",
   "opp": "LAR",
   "game": "KC@LAR",
   "salary": 6500,
   "fppg": 12.3,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4429939",
   "name": "Jawhar Jordan",
   "pos": "RB",
   "team": "HOU",
   "opp": "PIT",
   "game": "HOU@PIT",
   "salary": 6300,
   "fppg": 11.5,
   "inj": "O",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-3116407",
   "name": "Mason Rudolph",
   "pos": "QB",
   "team": "PIT",
   "opp": "HOU",
   "game": "HOU@PIT",
   "salary": 6200,
   "fppg": 2.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4242546",
   "name": "Davis Mills",
   "pos": "QB",
   "team": "HOU",
   "opp": "PIT",
   "game": "HOU@PIT",
   "salary": 6000,
   "fppg": 0.1,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4362887",
   "name": "Justin Fields",
   "pos": "QB",
   "team": "KC",
   "opp": "LAR",
   "game": "KC@LAR",
   "salary": 6000,
   "fppg": -0.6,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-4259553",
   "name": "Stetson Bennett IV",
   "pos": "QB",
   "team": "LAR",
   "opp": "KC",
   "game": "KC@LAR",
   "salary": 6000,
   "fppg": 0.7,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4035538",
   "name": "David Montgomery",
   "pos": "RB",
   "team": "HOU",
   "opp": "PIT",
   "game": "HOU@PIT",
   "salary": 5900,
   "fppg": 9.3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4887558",
   "name": "Emanuel Wilson",
   "pos": "RB",
   "team": "SEA",
   "opp": "DAL",
   "game": "DAL@SEA",
   "salary": 5900,
   "fppg": 9.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4366031",
   "name": "Tank Dell",
   "pos": "WR",
   "team": "HOU",
   "opp": "PIT",
   "game": "HOU@PIT",
   "salary": 5900,
   "fppg": 8.5,
   "inj": "O",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4047650",
   "name": "DK Metcalf",
   "pos": "WR",
   "team": "PIT",
   "opp": "HOU",
   "game": "HOU@PIT",
   "salary": 5800,
   "fppg": 8.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4428331",
   "name": "Rashee Rice",
   "pos": "WR",
   "team": "KC",
   "opp": "LAR",
   "game": "KC@LAR",
   "salary": 5800,
   "fppg": 8.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4694237",
   "name": "Max Hurleman",
   "pos": "WR",
   "team": "PIT",
   "opp": "HOU",
   "game": "HOU@PIT",
   "salary": 5700,
   "fppg": 7.6,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-5083754",
   "name": "Ryan Flournoy",
   "pos": "WR",
   "team": "DAL",
   "opp": "SEA",
   "game": "DAL@SEA",
   "salary": 5600,
   "fppg": 7.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4429059",
   "name": "Woody Marks",
   "pos": "RB",
   "team": "HOU",
   "opp": "PIT",
   "game": "HOU@PIT",
   "salary": 5600,
   "fppg": 7.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4426385",
   "name": "Zach Charbonnet",
   "pos": "RB",
   "team": "SEA",
   "opp": "DAL",
   "game": "DAL@SEA",
   "salary": 5600,
   "fppg": 7.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4429022",
   "name": "Kayshon Boutte",
   "pos": "WR",
   "team": "HOU",
   "opp": "PIT",
   "game": "HOU@PIT",
   "salary": 5500,
   "fppg": 6.7,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4431492",
   "name": "Roman Wilson",
   "pos": "WR",
   "team": "PIT",
   "opp": "HOU",
   "game": "HOU@PIT",
   "salary": 5500,
   "fppg": 6.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-15847",
   "name": "Travis Kelce",
   "pos": "TE",
   "team": "KC",
   "opp": "LAR",
   "game": "KC@LAR",
   "salary": 5500,
   "fppg": 11,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-2977187",
   "name": "Cooper Kupp",
   "pos": "WR",
   "team": "SEA",
   "opp": "DAL",
   "game": "DAL@SEA",
   "salary": 5400,
   "fppg": 6.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4038815",
   "name": "Rico Dowdle",
   "pos": "RB",
   "team": "PIT",
   "opp": "HOU",
   "game": "HOU@PIT",
   "salary": 5400,
   "fppg": 6.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4686422",
   "name": "Xavier Hutchinson",
   "pos": "WR",
   "team": "HOU",
   "opp": "PIT",
   "game": "HOU@PIT",
   "salary": 5400,
   "fppg": 6.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4685261",
   "name": "Germie Bernard",
   "pos": "WR",
   "team": "PIT",
   "opp": "HOU",
   "game": "HOU@PIT",
   "salary": 5300,
   "fppg": 5.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4685512",
   "name": "Jadarian Price",
   "pos": "RB",
   "team": "SEA",
   "opp": "DAL",
   "game": "DAL@SEA",
   "salary": 5200,
   "fppg": 5.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4683062",
   "name": "Xavier Worthy",
   "pos": "WR",
   "team": "KC",
   "opp": "LAR",
   "game": "KC@LAR",
   "salary": 5200,
   "fppg": 5.6,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4361411",
   "name": "Pat Freiermuth",
   "pos": "TE",
   "team": "PIT",
   "opp": "HOU",
   "game": "HOU@PIT",
   "salary": 5100,
   "fppg": 7.6,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3117256",
   "name": "Dalton Schultz",
   "pos": "TE",
   "team": "HOU",
   "opp": "PIT",
   "game": "HOU@PIT",
   "salary": 5000,
   "fppg": 6.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4710855",
   "name": "Konata Mumpfield",
   "pos": "WR",
   "team": "LAR",
   "opp": "KC",
   "game": "KC@LAR",
   "salary": 4900,
   "fppg": 4.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4032473",
   "name": "Rashid Shaheed",
   "pos": "WR",
   "team": "SEA",
   "opp": "DAL",
   "game": "DAL@SEA",
   "salary": 4900,
   "fppg": 3.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3676833",
   "name": "KaVontae Turpin",
   "pos": "WR",
   "team": "DAL",
   "opp": "SEA",
   "game": "DAL@SEA",
   "salary": 4800,
   "fppg": 3.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4432708",
   "name": "Marvin Harrison Jr.",
   "pos": "WR",
   "team": "HOU",
   "opp": "PIT",
   "game": "HOU@PIT",
   "salary": 4800,
   "fppg": 3.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4035687",
   "name": "Michael Pittman Jr.",
   "pos": "WR",
   "team": "PIT",
   "opp": "HOU",
   "game": "HOU@PIT",
   "salary": 4800,
   "fppg": 3.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4576297",
   "name": "AJ Barner",
   "pos": "TE",
   "team": "SEA",
   "opp": "DAL",
   "game": "DAL@SEA",
   "salary": 4700,
   "fppg": 5.3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4430802",
   "name": "Darnell Washington",
   "pos": "TE",
   "team": "PIT",
   "opp": "HOU",
   "game": "HOU@PIT",
   "salary": 4700,
   "fppg": 5.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4242355",
   "name": "Jake Ferguson",
   "pos": "TE",
   "team": "DAL",
   "opp": "SEA",
   "game": "DAL@SEA",
   "salary": 4700,
   "fppg": 5,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4372519",
   "name": "Jashaun Corbin",
   "pos": "RB",
   "team": "DAL",
   "opp": "SEA",
   "game": "DAL@SEA",
   "salary": 4700,
   "fppg": 3.2,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-2573401",
   "name": "Tyler Higbee",
   "pos": "TE",
   "team": "LAR",
   "opp": "KC",
   "game": "KC@LAR",
   "salary": 4700,
   "fppg": 5.1,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4912218",
   "name": "Cyrus Allen",
   "pos": "WR",
   "team": "KC",
   "opp": "LAR",
   "game": "KC@LAR",
   "salary": 4600,
   "fppg": 2.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4597703",
   "name": "Tory Horton",
   "pos": "WR",
   "team": "SEA",
   "opp": "DAL",
   "game": "DAL@SEA",
   "salary": 4600,
   "fppg": 2.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4386544",
   "name": "Xavier Smith",
   "pos": "WR",
   "team": "LAR",
   "opp": "KC",
   "game": "KC@LAR",
   "salary": 4600,
   "fppg": 2.6,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4242557",
   "name": "Colby Parkinson",
   "pos": "TE",
   "team": "LAR",
   "opp": "KC",
   "game": "KC@LAR",
   "salary": 4500,
   "fppg": 3.3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4688813",
   "name": "Josh Downs",
   "pos": "WR",
   "team": "KC",
   "opp": "LAR",
   "game": "KC@LAR",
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
   "opp": "LAR",
   "game": "KC@LAR",
   "salary": 4500,
   "fppg": 3.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-DEF-PIT",
   "name": "Pittsburgh Steelers",
   "pos": "D",
   "team": "PIT",
   "opp": "HOU",
   "game": "HOU@PIT",
   "salary": 4500,
   "fppg": 9.6,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4243003",
   "name": "Ronnie Rivers",
   "pos": "RB",
   "team": "LAR",
   "opp": "KC",
   "game": "KC@LAR",
   "salary": 4500,
   "fppg": 2.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4360797",
   "name": "Tutu Atwell",
   "pos": "WR",
   "team": "LAR",
   "opp": "KC",
   "game": "KC@LAR",
   "salary": 4500,
   "fppg": 2.1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-5093923",
   "name": "Andrew Armstrong",
   "pos": "WR",
   "team": "KC",
   "opp": "LAR",
   "game": "KC@LAR",
   "salary": 4400,
   "fppg": 1.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4360967",
   "name": "Brevyn Spann-Ford",
   "pos": "TE",
   "team": "DAL",
   "opp": "SEA",
   "game": "DAL@SEA",
   "salary": 4400,
   "fppg": 2.8,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4362478",
   "name": "Emari Demercado",
   "pos": "RB",
   "team": "HOU",
   "opp": "PIT",
   "game": "HOU@PIT",
   "salary": 4400,
   "fppg": 1.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3843945",
   "name": "Foster Moreau",
   "pos": "TE",
   "team": "HOU",
   "opp": "PIT",
   "game": "HOU@PIT",
   "salary": 4400,
   "fppg": 2.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-5082630",
   "name": "Jalen Royals",
   "pos": "WR",
   "team": "KC",
   "opp": "LAR",
   "game": "KC@LAR",
   "salary": 4400,
   "fppg": 1.6,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4240577",
   "name": "Brandon Smith",
   "pos": "WR",
   "team": "PIT",
   "opp": "HOU",
   "game": "HOU@PIT",
   "salary": 4300,
   "fppg": 1.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4429202",
   "name": "Israel Abanikanda",
   "pos": "RB",
   "team": "DAL",
   "opp": "SEA",
   "game": "DAL@SEA",
   "salary": 4300,
   "fppg": 1.5,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4430681",
   "name": "Jared Wayne",
   "pos": "WR",
   "team": "HOU",
   "opp": "PIT",
   "game": "HOU@PIT",
   "salary": 4300,
   "fppg": 1.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4695705",
   "name": "Marlin Klein",
   "pos": "TE",
   "team": "HOU",
   "opp": "PIT",
   "game": "HOU@PIT",
   "salary": 4300,
   "fppg": 2.3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-DEF-SEA",
   "name": "Seattle Seahawks",
   "pos": "D",
   "team": "SEA",
   "opp": "DAL",
   "game": "DAL@SEA",
   "salary": 4300,
   "fppg": 8.1,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4426485",
   "name": "Jonathan Mingo",
   "pos": "WR",
   "team": "DAL",
   "opp": "SEA",
   "game": "DAL@SEA",
   "salary": 4200,
   "fppg": 0.8,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-3118892",
   "name": "Justin Watson",
   "pos": "WR",
   "team": "KC",
   "opp": "LAR",
   "game": "KC@LAR",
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
   "opp": "LAR",
   "game": "KC@LAR",
   "salary": 4200,
   "fppg": 7.5,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4243176",
   "name": "Brady Russell",
   "pos": "RB",
   "team": "SEA",
   "opp": "DAL",
   "game": "DAL@SEA",
   "salary": 4100,
   "fppg": 0.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4035198",
   "name": "Brandon Johnson",
   "pos": "WR",
   "team": "PIT",
   "opp": "HOU",
   "game": "HOU@PIT",
   "salary": 4100,
   "fppg": 0.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4362504",
   "name": "Brevin Jordan",
   "pos": "TE",
   "team": "HOU",
   "opp": "PIT",
   "game": "HOU@PIT",
   "salary": 4100,
   "fppg": 0.4,
   "inj": "Q",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4426496",
   "name": "Cade Stover",
   "pos": "TE",
   "team": "HOU",
   "opp": "PIT",
   "game": "HOU@PIT",
   "salary": 4100,
   "fppg": 0.6,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4808759",
   "name": "Camden Brown",
   "pos": "WR",
   "team": "DAL",
   "opp": "SEA",
   "game": "DAL@SEA",
   "salary": 4100,
   "fppg": 0.4,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4605951",
   "name": "CJ Daniels",
   "pos": "WR",
   "team": "LAR",
   "opp": "KC",
   "game": "KC@LAR",
   "salary": 4100,
   "fppg": 0.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-2983509",
   "name": "Dare Ogunbowale",
   "pos": "RB",
   "team": "HOU",
   "opp": "PIT",
   "game": "HOU@PIT",
   "salary": 4100,
   "fppg": 0.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-2975863",
   "name": "Eric Saubert",
   "pos": "TE",
   "team": "SEA",
   "opp": "DAL",
   "game": "DAL@SEA",
   "salary": 4100,
   "fppg": 0.9,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-DEF-HOU",
   "name": "Houston Texans",
   "pos": "D",
   "team": "HOU",
   "opp": "PIT",
   "game": "HOU@PIT",
   "salary": 4100,
   "fppg": 6.6,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4383396",
   "name": "Hunter Luepke",
   "pos": "RB",
   "team": "DAL",
   "opp": "SEA",
   "game": "DAL@SEA",
   "salary": 4100,
   "fppg": 0.6,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4431196",
   "name": "Jake Briningstool",
   "pos": "TE",
   "team": "KC",
   "opp": "LAR",
   "game": "KC@LAR",
   "salary": 4100,
   "fppg": 0.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4361988",
   "name": "James Mitchell",
   "pos": "TE",
   "team": "DAL",
   "opp": "SEA",
   "game": "DAL@SEA",
   "salary": 4100,
   "fppg": 1,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4685489",
   "name": "Jaydn Ott",
   "pos": "RB",
   "team": "KC",
   "opp": "LAR",
   "game": "KC@LAR",
   "salary": 4100,
   "fppg": 0.6,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4428119",
   "name": "Lew Nichols",
   "pos": "RB",
   "team": "PIT",
   "opp": "HOU",
   "game": "HOU@PIT",
   "salary": 4100,
   "fppg": 0.6,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-DEF-LAR",
   "name": "Los Angeles Rams",
   "pos": "D",
   "team": "LAR",
   "opp": "KC",
   "game": "KC@LAR",
   "salary": 4100,
   "fppg": 6.9,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4372096",
   "name": "Luke Schoonmaker",
   "pos": "TE",
   "team": "DAL",
   "opp": "SEA",
   "game": "DAL@SEA",
   "salary": 4100,
   "fppg": 0.7,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4605841",
   "name": "Nate Carter",
   "pos": "RB",
   "team": "KC",
   "opp": "LAR",
   "game": "KC@LAR",
   "salary": 4100,
   "fppg": 0.3,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4037457",
   "name": "Travis Homer",
   "pos": "RB",
   "team": "PIT",
   "opp": "HOU",
   "game": "HOU@PIT",
   "salary": 4100,
   "fppg": 0.2,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4035693",
   "name": "Velus Jones Jr.",
   "pos": "RB",
   "team": "SEA",
   "opp": "DAL",
   "game": "DAL@SEA",
   "salary": 4100,
   "fppg": 0.5,
   "inj": "",
   "derived": true,
   "priceTier": "model"
  },
  {
   "id": "EXT-4035656",
   "name": "Ben Skowronek",
   "pos": "WR",
   "team": "PIT",
   "opp": "HOU",
   "game": "HOU@PIT",
   "salary": 4000,
   "fppg": 1.6,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4596602",
   "name": "Brashard Smith",
   "pos": "RB",
   "team": "KC",
   "opp": "LAR",
   "game": "KC@LAR",
   "salary": 4000,
   "fppg": 0.2,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-16800",
   "name": "Davante Adams",
   "pos": "WR",
   "team": "LAR",
   "opp": "KC",
   "game": "KC@LAR",
   "salary": 4000,
   "fppg": 15.5,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4426553",
   "name": "Davis Allen",
   "pos": "TE",
   "team": "LAR",
   "opp": "KC",
   "game": "KC@LAR",
   "salary": 4000,
   "fppg": 3.4,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4678006",
   "name": "Elijah Arroyo",
   "pos": "TE",
   "team": "SEA",
   "opp": "DAL",
   "game": "DAL@SEA",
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
   "opp": "DAL",
   "game": "DAL@SEA",
   "salary": 4000,
   "fppg": 3.1,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4586312",
   "name": "Jaylin Noel",
   "pos": "WR",
   "team": "HOU",
   "opp": "PIT",
   "game": "HOU@PIT",
   "salary": 4000,
   "fppg": 8.6,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4685409",
   "name": "Jordan Hudson",
   "pos": "WR",
   "team": "DAL",
   "opp": "SEA",
   "game": "DAL@SEA",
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
   "opp": "KC",
   "game": "KC@LAR",
   "salary": 4000,
   "fppg": 0.3,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4683159",
   "name": "Lewis Bond",
   "pos": "WR",
   "team": "HOU",
   "opp": "PIT",
   "game": "HOU@PIT",
   "salary": 4000,
   "fppg": 0,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4372716",
   "name": "Nikko Remigio",
   "pos": "WR",
   "team": "HOU",
   "opp": "PIT",
   "game": "HOU@PIT",
   "salary": 4000,
   "fppg": -0.1,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-4426515",
   "name": "Puka Nacua",
   "pos": "WR",
   "team": "LAR",
   "opp": "KC",
   "game": "KC@LAR",
   "salary": 4000,
   "fppg": 21.1,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4693370",
   "name": "Riley Nowakowski",
   "pos": "RB",
   "team": "PIT",
   "opp": "HOU",
   "game": "HOU@PIT",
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
   "opp": "HOU",
   "game": "HOU@PIT",
   "salary": 4000,
   "fppg": 0.1,
   "inj": "",
   "derived": true,
   "priceTier": "floor"
  },
  {
   "id": "EXT-4570037",
   "name": "Terrance Ferguson",
   "pos": "TE",
   "team": "LAR",
   "opp": "KC",
   "game": "KC@LAR",
   "salary": 4000,
   "fppg": 5.3,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4429676",
   "name": "Tyler Goodson",
   "pos": "RB",
   "team": "DAL",
   "opp": "SEA",
   "game": "DAL@SEA",
   "salary": 4000,
   "fppg": 2.9,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-4362921",
   "name": "Tyquan Thornton",
   "pos": "WR",
   "team": "KC",
   "opp": "LAR",
   "game": "KC@LAR",
   "salary": 4000,
   "fppg": 10.6,
   "inj": "IR",
   "derived": true,
   "priceTier": "flagged"
  },
  {
   "id": "EXT-DEF-DAL",
   "name": "Dallas Cowboys",
   "pos": "D",
   "team": "DAL",
   "opp": "SEA",
   "game": "DAL@SEA",
   "salary": 3700,
   "fppg": 4,
   "inj": "",
   "derived": true,
   "priceTier": "flagged"
  }
 ]
};
window.MFFL_HISTORY_EXTENDED = {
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
  }
 ],
 "EXT-4259553": [
  {
   "week": 1,
   "pts": 1.42,
   "opp": "SF"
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
 "EXT-4596602": [
  {
   "week": 3,
   "pts": 0.9,
   "opp": "MIA"
  }
 ],
 "EXT-4683159": [
  {
   "week": 3,
   "pts": 0,
   "opp": "IND"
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
  }
 ],
 "EXT-4429939": [
  {
   "week": 6,
   "pts": 11.5,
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
 "EXT-3118892": [
  {
   "week": 7,
   "pts": 1.2,
   "opp": "SEA"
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
  }
 ],
 "EXT-4035198": [
  {
   "week": 8,
   "pts": 1.4,
   "opp": "CLE"
  }
 ],
 "EXT-4693370": [
  {
   "week": 8,
   "pts": 0,
   "opp": "CLE"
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
 "EXT-4685409": [
  {
   "week": 9,
   "pts": 0,
   "opp": "IND"
  }
 ],
 "EXT-4242546": [
  {
   "week": 9,
   "pts": 0.08,
   "opp": "LAC"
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
 "EXT-4605951": [
  {
   "week": 10,
   "pts": 2.7,
   "opp": "ARI"
  }
 ],
 "EXT-4429202": [
  {
   "week": 10,
   "pts": 1.5,
   "opp": "SF"
  }
 ],
 "EXT-4694237": [
  {
   "week": 11,
   "pts": 15.1,
   "opp": "PHI"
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
  }
 ]
};
