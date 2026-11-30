// =====================================================================
// PRE-MADE MAPS AND DUNGEONS for the Battle Map (map.html)
// =====================================================================
// Each map is DRAWN with letters, one string per row (20 letters wide).
// It's a little picture: read it like a treasure map.
//
//   .  open floor or ground        #  wall (blocks movement)
//   T  big tree or boulder         :  rubble (difficult terrain)
//   ~  water (difficult terrain)   S  where the heroes start
//   any other letter = a monster, listed in that map's "monsters"
//
// "light" (optional) marks shadows and light, as boxes: ["dim" | "dark" | "black" | "bright", x, y, width, height]
//   dim    = light shade: shadows (Dim Light: Lightly Obscured)
//   dark   = dark shade: darkness (Heavily Obscured: you can't see into it without Darkvision)
//   black  = really dark shade: pitch black (nothing sees in it without magic)
//   bright = a lamp, fire or sunbeam: never shaded, even at night
// "time" (optional): "day", "dusk" or "night" shades the whole map (rules.js mapShadeAt)
// Walls never get light marks.
//
// "fog: true" covers the map in fog of war except near the start, so the
// players discover the dungeon as they explore.
// The monsters are from the SRD 5.2.1 (monsters.js). The maps themselves are
// original to Dragon Table.
//
// Want to make your own? Copy one, change the letters, and give it a new name.
// =====================================================================
const PREMADE_MAPS = [
  {
    key: "goblin-cave",
    name: "🕳️ Goblin Cave",
    about: "A twisting cave with a goblin camp at the back. Dungeon: starts in fog.",
    level: "Level 1–2, 3–5 heroes",
    ground: "stone",
    fog: true,
    light: [["dim", 6, 5, 8, 5], ["bright", 15, 6, 4, 4], ["dark", 1, 8, 4, 4]],
    monsters: { g: "Goblin Warrior", m: "Goblin Minion", B: "Goblin Boss" },
    rows: [
      "####################",
      "#S....#####.....####",
      "#.....##...:....g.##",
      "#..:.......#.......#",
      "##....####.##..m...#",
      "###..##..#..#......#",
      "##...#...:..###..###",
      "#....#.g.....##...##",
      "#..~~#.......:#...B#",
      "#..~~##..:.......g.#",
      "#...~###.....###...#",
      "##..m....#######..##",
      "####...######....###",
      "####################"
    ]
  },
  {
    key: "crypt",
    name: "⚰️ The Old Crypt",
    about: "Four burial rooms joined by narrow halls. The dead don't rest here. Dungeon: starts in fog.",
    level: "Level 1–2, 3–5 heroes",
    ground: "stone",
    fog: true,
    light: [["dim", 1, 1, 18, 12], ["dark", 13, 8, 6, 5]],
    monsters: { s: "Skeleton", z: "Zombie" },
    rows: [
      "####################",
      "#.....#######.....s#",
      "#..S..#######..:...#",
      "#.............:....#",
      "#.....#######.....s#",
      "###.###########.####",
      "###.###########.####",
      "###.###########.####",
      "#.....#######......#",
      "#..z..#######..:...#",
      "#.................z#",
      "#..:..#######......#",
      "#....z#######..s...#",
      "####################"
    ]
  },
  {
    key: "forest-ambush",
    name: "🌲 Forest Ambush",
    about: "A road through thick woods, with a stream. Wolves wait in the trees.",
    level: "Level 1–2, 3–5 heroes",
    ground: "grass",
    fog: false,
    monsters: { w: "Wolf" },
    rows: [
      "TT..T....~~...T..TTT",
      "T.....T..~~.......TT",
      "..T......~~..T..w..T",
      "S.........~~.......T",
      "S.........~~........",
      "S..T......~~..w.....",
      "..........~~........",
      ".T...T.....~~....T..",
      "...........~~.......",
      "TT....T....~~..w..T.",
      "T..........~~.......",
      "TT..T...T...~~...TTT",
      "TTT.........~~..TTTT",
      "TTTT..TT....~~TTTTTT"
    ]
  },
  {
    key: "tavern-brawl",
    name: "🍺 Tavern Brawl",
    about: "A crowded inn: overturned tables (rubble) everywhere and a bar along the wall.",
    level: "Level 1–3, 3–5 heroes",
    ground: "wood",
    fog: false,
    monsters: { t: "Tough", B: "Tough Boss" },
    rows: [
      "####################",
      "#..................#",
      "#.####......:...t..#",
      "#.#....:.......:...#",
      "#.#..B.....:.......#",
      "#.####...t.....:...#",
      "#......:......t....#",
      "#...:......:.......#",
      "#........:.....:...#",
      "#..:..........:....#",
      "#.....:...:........#",
      "#...........S......#",
      "#........S...S.....#",
      "#########...########"
    ]
  },
  {
    key: "river-crossing",
    name: "🌉 River Crossing",
    about: "A wide river with one narrow bridge. Something lurks in the water.",
    level: "Level 2–3, 3–5 heroes",
    ground: "grass",
    fog: false,
    monsters: { f: "Giant Frog", c: "Crocodile" },
    rows: [
      "..T.......T.....T...",
      "......T......T......",
      "..S.....T.........T.",
      "..S...........T.....",
      "~~~~~~~~~..~~~~~~~~~",
      "~~f~~~~~~..~~~~~c~~~",
      "~~~~~~~~~..~~~~~~~~~",
      "~~~~~c~~~..~~~~f~~~~",
      "~~~~~~~~~..~~~~~~~~~",
      "......T.............",
      "..T.........T....T..",
      ".....T..............",
      "T.........T.....T...",
      "...T..............T."
    ]
  },
  // ---- Maps for "The Thornwood Lantern" (adventure.html?story=lantern). No monsters drawn in:
  // the adventure sends monsters sized to the party when you press "Put this fight on the Battle Map".
  {
    key: "thornwood-road",
    name: "🌲 Thornwood Road",
    about: "A forest road at dusk, trees close on both sides. For the Thornwood Lantern's wolf fight.",
    level: "The Thornwood Lantern, scene 1",
    ground: "grass",
    fog: false,
    monsters: {},
    rows: [
      "TT..T....T...TT..T",
      "T......T.......T.T",
      "..S...............",
      "......:...........",
      "..................",
      "..................",
      "...T......:.......",
      "T......T......T...",
      "TT...T....T....TTT",
      "TTT..TT..TTT..TTTT"
    ]
  },
  {
    key: "old-mill",
    name: "🌾 The Old Mill",
    about: "A broken watermill: two rooms, fallen beams, the millrace along the south wall.",
    level: "The Thornwood Lantern, scene 2",
    ground: "wood",
    fog: false,
    monsters: {},
    rows: [
      "################",
      "#S.....#.......#",
      "#......#..::...#",
      "#..............#",
      "#......#.......#",
      "###.####...:...#",
      "#.....:........#",
      "#..............#",
      "~~~~~~~~~~~~~~~~",
      "~~~~~~~~~~~~~~~~"
    ]
  },
  {
    key: "kobold-kiln",
    name: "🔥 The Kobold Kiln",
    about: "Clay tunnels under the hill around an old brick kiln. Dungeon: starts in fog.",
    level: "The Thornwood Lantern, scene 3",
    ground: "stone",
    fog: true,
    monsters: {},
    rows: [
      "################",
      "#S..#######....#",
      "#...#.....#....#",
      "#.........:....#",
      "##..#.....#....#",
      "###.###.###.:..#",
      "#......:.......#",
      "#..###....###..#",
      "#..#~~.....#...#",
      "#......:.......#",
      "################"
    ]
  },

  // ---- Maps for "Under the Black Sun" (adventure.html?story=eclipse) ----
  {
    key: "eclipse-square",
    name: "🌑 Dunmere Square at Noon-Dark",
    about: "A market square under the eclipse: stalls, a fountain, long wrong-way shadows.",
    level: "Under the Black Sun, scene 1",
    ground: "stone",
    fog: false,
    monsters: {},
    rows: [
      "####################",
      "#..S......#........#",
      "#...:..........T...#",
      "#..##.......:......#",
      "#.......~~~~.......#",
      "#..T....~~~~...##..#",
      "#.......~~~~.......#",
      "#..:...........:...#",
      "#......##......T...#",
      "#..##.........:....#",
      "#..................#",
      "####################"
    ]
  },
  {
    key: "stretching-bridge",
    name: "🌉 The Bridge That Grows",
    about: "A rope bridge over a gorge that stretches longer while the eclipse lasts.",
    level: "Under the Black Sun, scene 2",
    ground: "grass",
    fog: false,
    monsters: {},
    rows: [
      "TT.....~~~~~~~~...TT",
      "T......~~~~~~~~....T",
      "..S....~~~~~~~~.....",
      "...........:........",
      "......:.............",
      "T......~~~~~~~~....T",
      "TT.....~~~~~~~~...TT",
      "TTT....~~~~~~~~..TTT"
    ]
  },
  {
    key: "black-sun-circle",
    name: "⭕ The Black Sun Circle",
    about: "A ring of standing stones on a hilltop, a black mirror in the middle. Starts in fog.",
    level: "Under the Black Sun, scene 3",
    ground: "grass",
    fog: true,
    light: [["dim", 4, 2, 12, 7], ["dark", 8, 4, 5, 3]],
    monsters: {},
    rows: [
      "TT................TT",
      "T......T....T......T",
      "....T..........T....",
      "..S.................",
      "...T......#.....T...",
      ".........#:#........",
      "...T......#.....T...",
      "....................",
      "....T..........T....",
      "T......T....T......T",
      "TT................TT"
    ]
  },

  // ---- Maps for "The Drowned Lighthouse" (adventure.html?story=lighthouse) ----
  {
    key: "gullrock-beach",
    name: "🦀 Gullrock Beach",
    about: "A rocky beach at low tide, rock pools and a wrecked rowing boat.",
    level: "The Drowned Lighthouse, scene 1",
    ground: "sand",
    fog: false,
    monsters: {},
    rows: [
      "TT..T......T....TTTT",
      "..S........:.....TTT",
      "......~~.........T..",
      "...:..~~.....##.....",
      "..............:.....",
      ".....T....~~........",
      "..........~~....:...",
      "~~~~~.............~~",
      "~~~~~~~~~.....~~~~~~",
      "~~~~~~~~~~~~~~~~~~~~"
    ]
  },
  {
    key: "lighthouse-stairs",
    name: "🗼 The Lighthouse Stairs",
    about: "The keeper's rooms and a winding stair, damp and full of things that scuttle. Starts in fog.",
    level: "The Drowned Lighthouse, scene 2",
    ground: "wood",
    fog: true,
    light: [["bright", 8, 1, 7, 3], ["dim", 1, 5, 14, 3], ["dark", 1, 9, 14, 1]],
    monsters: {},
    rows: [
      "################",
      "#S.....#.......#",
      "#......#..:....#",
      "#..:...........#",
      "####.####.######",
      "#......#.......#",
      "#..##..:..##...#",
      "#......#.......#",
      "######.####.####",
      "#..............#",
      "################"
    ]
  },
  {
    key: "smugglers-cove",
    name: "⚓ Smugglers' Cove",
    about: "A sea cave under the cliffs: a jetty, crates and a little boat. Starts in fog.",
    level: "The Drowned Lighthouse, scene 3",
    ground: "stone",
    fog: true,
    light: [["dim", 1, 1, 18, 6], ["dark", 12, 2, 7, 3]],
    monsters: {},
    rows: [
      "####################",
      "#S...##.....########",
      "#....##..:.....#####",
      "#..........##....###",
      "##..:..##........:.#",
      "###....##..##......#",
      "#.................##",
      "#..~~~~~~~~~~~~~...#",
      "#~~~~~~~~~~~~~~~~..#",
      "#~~~~~~~~~~~~~~~~~~#",
      "####################"
    ]
  },

  // ---- Maps for "The Frozen Pass" (adventure.html?story=frost) ----
  {
    key: "wolfjaw-pass",
    name: "❄️ Wolfjaw Pass",
    about: "A narrow mountain road in deep snow, an overturned wagon, boulders and a frozen stream.",
    level: "The Frozen Pass, scene 1",
    ground: "sand",
    fog: false,
    monsters: {},
    rows: [
      "TTTT.......TTTTTTTTT",
      "TT..........:...TTTT",
      "..S.....##.......TTT",
      ".......:##..........",
      "....................",
      "..T......:.....T....",
      "~~~~~~..........~~~~",
      "TTT~~~~~~~~~~~~~~TTT"
    ]
  },
  {
    key: "ice-cave",
    name: "🧊 The Ice Cave",
    about: "A glittering cave of blue ice, with frozen pools and icicle pillars. Starts in fog.",
    level: "The Frozen Pass, scene 2",
    ground: "stone",
    fog: true,
    light: [["bright", 8, 1, 7, 3], ["dim", 1, 5, 14, 4]],
    monsters: {},
    rows: [
      "################",
      "#S...##........#",
      "#.....#..~~....#",
      "#..:......~~...#",
      "##....T........#",
      "###..###...:..##",
      "#.......T......#",
      "#..~~.......T..#",
      "#..~~..:.......#",
      "################"
    ]
  },
  {
    key: "hunters-lodge",
    name: "🪵 The Hunter's Lodge",
    about: "A big log lodge: a hall with a fire, a storeroom and a back door. Starts in fog.",
    level: "The Frozen Pass, scene 3",
    ground: "wood",
    fog: true,
    monsters: {},
    rows: [
      "##################",
      "#S......#........#",
      "#.......#...::...#",
      "#..............#.#",
      "#.......#......#.#",
      "####.####..##..#.#",
      "#..............#.#",
      "#..:....#........#",
      "##################"
    ]
  },

  // ---- Maps for "The Vanishing Fair" (adventure.html?story=fair) ----
  {
    key: "whispering-woods",
    name: "🌳 The Whispering Woods",
    about: "A tangled wood with thick webs between the trees and a little brook.",
    level: "The Vanishing Fair, scene 1",
    ground: "grass",
    time: "dusk",
    fog: false,
    light: [["dim", 0, 0, 20, 2], ["dim", 14, 5, 6, 3]],
    monsters: {},
    rows: [
      "TTT..T....TT...T..TT",
      "T..S.....:....T....T",
      "......T.....T.......",
      "..T.......:.....T...",
      "~~~~.........T......",
      "..~~~~...T.......:..",
      "T....~~~~~.....T...T",
      "TT..T....~~~~..T..TT"
    ]
  },
  {
    key: "mushroom-ring",
    name: "🍄 The Mushroom Ring",
    about: "A clearing with a huge ring of glowing mushrooms, and strange stones inside it.",
    level: "The Vanishing Fair, scene 2",
    ground: "grass",
    fog: false,
    monsters: {},
    rows: [
      "TTTT............TTTT",
      "TT.S...:::::.......T",
      "T....::.....::.....T",
      "....:....T....:.....",
      "....:..........:....",
      "....:....T....:.....",
      "T....::.....::.....T",
      "TT.....:::::......TT",
      "TTTT............TTTT"
    ]
  },
  {
    key: "twilight-glade",
    name: "🎪 The Twilight Glade",
    about: "The stolen fair, glowing in a glade of endless dusk: tents, stalls and a carousel. Starts in fog.",
    level: "The Vanishing Fair, scene 3",
    ground: "grass",
    fog: true,
    monsters: {},
    rows: [
      "TTTTTTTTTTTTTTTTTTTT",
      "T.S......##.......TT",
      "T........##..:.....T",
      "T..##..........##..T",
      "T..##....T.T...##..T",
      "T........T.T.......T",
      "T..:.............:.T",
      "T..##..........##..T",
      "TT.##....:.....##.TT",
      "TTTTTTTTTTTTTTTTTTTT"
    ]
  },

  // ---- Maps for "The Harpy's Song" (adventure.html?story=harpy) ----
  {
    key: "cliff-path",
    name: "🏔️ The Cliff Path",
    about: "A narrow path zig-zagging up a cliff, with a long drop on one side.",
    level: "The Harpy's Song, scene 1",
    ground: "stone",
    fog: false,
    monsters: {},
    rows: [
      "####################",
      "#S......:......#####",
      "#..............:####",
      "######.....T.......#",
      "#######............#",
      "####.......:...#####",
      "###..T..........####",
      "###.......##########",
      "####################"
    ]
  },
  {
    key: "goat-meadow",
    name: "🐐 The High Meadow",
    about: "A windy mountain meadow with boulders, a shepherd's hut and a stream.",
    level: "The Harpy's Song, scene 2",
    ground: "grass",
    fog: false,
    monsters: {},
    rows: [
      "TT......T.......TTTT",
      "T.S..........:....TT",
      "......##...........T",
      "......##....T.......",
      "..T.........~~~.....",
      "...........~~~...T..",
      "....:.....~~~.......",
      "T........~~~.....:.T",
      "TT......~~~......TTT"
    ]
  },
  {
    key: "harpy-nest",
    name: "🪺 The Harpy Nest",
    about: "A flat rocky peak with a huge nest of branches and bones, and a drop on every side.",
    level: "The Harpy's Song, scene 3",
    ground: "stone",
    fog: false,
    monsters: {},
    rows: [
      "####################",
      "####............####",
      "###..S......:....###",
      "##.......::.......##",
      "##......::::......##",
      "##.......::.....T.##",
      "###..T...........###",
      "####............####",
      "####################"
    ]
  },
  // ---- Maps for "The Lost Caravan" (adventure.html?story=caravan) ----
  {
    key: "dry-well",
    name: "🌴 The Dry Well",
    about: "A ring of old stones around a dried-up well, with a few palms for shade.",
    level: "The Lost Caravan, scene 1",
    ground: "sand",
    fog: false,
    light: [["dim", 5, 1, 4, 4], ["dim", 12, 7, 4, 4]],
    monsters: {},
    rows: [
      "TT.......::.......TT",
      "T..S..............TT",
      "......TT...........T",
      "......TT.....::.....",
      "..........##........",
      "....:....#~~#....T..",
      "..........##........",
      "..T.............:...",
      ".......:.....TT.....",
      "T............TT....T",
      "TT......::........TT"
    ]
  },
  {
    key: "sand-temple",
    name: "🏛️ The Buried Temple",
    about: "An old sun temple half swallowed by the sand: dim halls, a sunbeam and dark corners. Starts in fog.",
    level: "The Lost Caravan, scene 2",
    ground: "stone",
    fog: true,
    light: [["dim", 1, 1, 18, 10], ["dark", 14, 1, 5, 3], ["dark", 1, 9, 4, 2], ["bright", 8, 5, 4, 3]],
    monsters: {},
    rows: [
      "####################",
      "#S...#.......#.....#",
      "#....#..:....#..:..#",
      "#..........:.......#",
      "###.####....####.###",
      "#.......T..T.......#",
      "#..:....T..T....:..#",
      "#..................#",
      "###.####....####.###",
      "#.......:......:...#",
      "#...~~.......~~....#",
      "####################"
    ]
  },
  {
    key: "gnoll-camp",
    name: "🔥 The Gnoll Camp",
    about: "A camp in a ring of red rocks: a big tent, a bonfire, and camels tied to a stake.",
    level: "The Lost Caravan, scene 3",
    ground: "sand",
    fog: false,
    light: [["dim", 7, 3, 3, 2], ["bright", 7, 6, 5, 4]],
    monsters: {},
    rows: [
      "TTT....::.....TTT...",
      "T.S..........::...TT",
      "......#####........T",
      "......#...#....:....",
      "..T...#...#.........",
      "..........:....###..",
      ".....:..........#...",
      "........TT......#...",
      "..T.....TT..:.......",
      "T..................T",
      "TT....::........TTTT"
    ]
  },
  // ---- Maps for "The Rat King" (adventure.html?story=ratking) ----
  {
    key: "bakery-cellar",
    name: "🥖 The Bakery Cellar",
    about: "A cellar full of flour sacks and barrels, with a hole broken through the wall.",
    level: "The Rat King, scene 1",
    ground: "wood",
    fog: false,
    light: [["bright", 1, 1, 3, 3], ["dim", 4, 1, 11, 8], ["dark", 14, 5, 5, 4]],
    monsters: {},
    rows: [
      "####################",
      "#S......::......:..#",
      "#...TT.......TT....#",
      "#...TT.......TT....#",
      "#........::........#",
      "#..::..........::...",
      "#.......TT.........#",
      "#..:....TT.....::..#",
      "#..............:...#",
      "####################"
    ]
  },
  {
    key: "sewer-tunnels",
    name: "🚰 The Sewer Tunnels",
    about: "Brick tunnels with a murky water channel down the middle and dark side passages. Starts in fog.",
    level: "The Rat King, scene 2",
    ground: "stone",
    fog: true,
    light: [["dim", 1, 1, 18, 9], ["dark", 6, 1, 3, 2], ["dark", 13, 8, 3, 2]],
    monsters: {},
    rows: [
      "####################",
      "#S...#...#######...#",
      "#....#...#######...#",
      "#..................#",
      "#~~~~~~~~~~~~~~~~~~#",
      "#~~~~~~~~~~~~~~~~~~#",
      "#........:.........#",
      "#####.#######.###..#",
      "#####.#######...#..#",
      "#####.#######...#..#",
      "####################"
    ]
  },
  {
    key: "rat-throne",
    name: "👑 The Rat King's Throne",
    about: "A huge old cistern lit by stolen candles, piled with stolen food, with a throne of barrels.",
    level: "The Rat King, scene 3",
    ground: "stone",
    fog: false,
    light: [["dim", 1, 1, 18, 10], ["bright", 7, 1, 6, 4]],
    monsters: {},
    rows: [
      "####################",
      "#......::TT::......#",
      "#..::.........::...#",
      "#..................#",
      "#.TT....~~~~....TT.#",
      "#.TT....~~~~....TT.#",
      "#..................#",
      "#..::..........::..#",
      "#........S.........#",
      "#..................#",
      "#######......#######"
    ]
  },
  // ---- Maps for "The Dragon Egg" (adventure.html?story=egg) ----
  {
    key: "river-ford",
    name: "🌊 The River Ford",
    about: "A shallow, fast river crossing with bushes on both banks.",
    level: "The Dragon Egg, scene 1",
    ground: "grass",
    fog: false,
    light: [["dim", 14, 0, 6, 3]],
    monsters: {},
    rows: [
      "TT......~~~~....TTTT",
      "T.......~~~~.....TTT",
      "..S......~~~~.......",
      ".........~~~~....T..",
      "..T.......:~~~......",
      "..........~~~~......",
      "....T....~~~~...T...",
      ".........~~~~.......",
      "TT......~~~~......TT",
      "TTT.....~~~~.....TTT"
    ]
  },
  {
    key: "wasp-orchard",
    name: "🍎 The Wasp Orchard",
    about: "An old orchard gone wild, with rows of apple trees and huge papery wasp nests.",
    level: "The Dragon Egg, scene 2",
    ground: "grass",
    fog: false,
    light: [["dim", 7, 3, 5, 4], ["dim", 14, 0, 4, 3]],
    monsters: {},
    rows: [
      "T...T...T...T...T...",
      "....................",
      "S.T...T...T...T...T.",
      "..........:.........",
      "T...T...T...T...T...",
      ".......:............",
      "..T...T...T...T...T.",
      "....................",
      "T...T...T...T...T..."
    ]
  },
  {
    key: "cult-barn",
    name: "🛖 The Scaled Hand's Barn",
    about: "A big old barn: a brazier in the middle, a straw nest, and a dim hayloft.",
    level: "The Dragon Egg, scene 3",
    ground: "wood",
    fog: false,
    light: [["dim", 1, 1, 18, 8], ["bright", 7, 3, 6, 4]],
    monsters: {},
    rows: [
      "####################",
      "#::....#......#..::#",
      "#::...............:#",
      "#........:::.......#",
      "S........:::.......#",
      "#........:::.......#",
      "#..................#",
      "#::...#.......#..::#",
      "#::..............::#",
      "#########..#########"
    ]
  },
  // ---- Maps for "The Ghost of Greywater Manor" (adventure.html?story=manor) ----
  {
    key: "manor-garden",
    name: "🌹 The Manor Garden",
    about: "A wild garden: tall hedges, ivy-covered statues and a pond gone swampy.",
    level: "The Ghost of Greywater Manor, scene 1",
    ground: "grass",
    fog: false,
    light: [["dim", 0, 0, 20, 2], ["dim", 15, 6, 5, 4]],
    monsters: {},
    rows: [
      "TTTTTTTT....TTTTTTTT",
      "T..................T",
      "T..T....~~~~....T..T",
      "T......~~~~~~......T",
      "S.....~~~~~~~~.....T",
      "T......~~~~~~......T",
      "T..T....~~~~....T..T",
      "T...:...........:..T",
      "T..................T",
      "TTTTTTTTT..TTTTTTTTT"
    ]
  },
  {
    key: "manor-halls",
    name: "🕯️ The Manor Halls",
    about: "A dusty hallway, a dining room and a music room, with dark corners everywhere. Starts in fog.",
    level: "The Ghost of Greywater Manor, scene 2",
    ground: "wood",
    fog: true,
    light: [["dim", 1, 1, 18, 9], ["dark", 13, 1, 6, 4], ["dark", 1, 7, 5, 3]],
    monsters: {},
    rows: [
      "####################",
      "#S......#....#.....#",
      "#.......#....#..T..#",
      "#..::...........T..#",
      "#.......#....#.....#",
      "####.####....###.###",
      "#.........:........#",
      "#..TT.......:...TT.#",
      "#..TT..............#",
      "#.......#....#.....#",
      "####################"
    ]
  },
  {
    key: "manor-attic",
    name: "🪟 The Manor Attic",
    about: "A long attic full of old trunks and a rocking horse, with a round window over the sea.",
    level: "The Ghost of Greywater Manor, scene 3",
    ground: "wood",
    fog: false,
    light: [["dim", 1, 1, 18, 7], ["bright", 15, 2, 4, 4]],
    monsters: {},
    rows: [
      "####################",
      "#::..T.......T..:..#",
      "#..................#",
      "S.........::.......#",
      "#..................#",
      "#..T.....::....T...#",
      "#::..............::#",
      "#..................#",
      "####################"
    ]
  },
  // ---- Maps for "The Fire Portal" (adventure.html?story=fire) ----
  {
    key: "ember-market",
    name: "🏮 Emberfall Market",
    about: "A town square full of market stalls, with a boiling fountain in the middle.",
    level: "The Fire Portal, scene 1",
    ground: "stone",
    fog: false,
    light: [["bright", 8, 4, 4, 3]],
    monsters: {},
    rows: [
      "####################",
      "#S.....T.....T.....#",
      "#..T.........:..T..#",
      "#..................#",
      "#.....T..::..T.....#",
      "#.........~~.......#",
      "#.....T......T.....#",
      "#..:...............#",
      "#..T.....T.....T...#",
      "#..................#",
      "########....########"
    ]
  },
  {
    key: "glow-mine",
    name: "⛏️ The Glowing Mine",
    about: "Twisting mine tunnels, dark except where lava glows in the cracks. Starts in fog.",
    level: "The Fire Portal, scene 2",
    ground: "stone",
    fog: true,
    light: [["dark", 1, 1, 18, 9], ["bright", 8, 4, 4, 2], ["bright", 15, 7, 3, 2]],
    monsters: {},
    rows: [
      "####################",
      "#S...###.......#####",
      "#.....##..:.....####",
      "##...........##..###",
      "###..###.....##...##",
      "#.....##..:.......##",
      "#..:.......###.....#",
      "##....###..###.....#",
      "###...####.....::..#",
      "####..........######",
      "####################"
    ]
  },
  {
    key: "fire-portal",
    name: "🔥 The Fire Portal",
    about: "A huge hot cave with a crackling portal to the Plane of Fire in the middle.",
    level: "The Fire Portal, scene 3",
    ground: "stone",
    fog: false,
    light: [["dim", 1, 1, 18, 9], ["bright", 7, 3, 6, 5]],
    monsters: {},
    rows: [
      "####################",
      "#S......:......#...#",
      "#..............#...#",
      "#..T...........:...#",
      "#........##........#",
      "#........##........#",
      "#..:............T..#",
      "#.....T............#",
      "#..........:.......#",
      "#...#..........#...#",
      "####################"
    ]
  },
  // ---- Maps for "The Pearl Thieves" (adventure.html?story=pearl) ----
  {
    key: "shellby-docks",
    name: "⚓ Shellby Docks",
    about: "Wooden docks over the harbour, stacked with crates and lobster pots.",
    level: "The Pearl Thieves, scene 1",
    ground: "wood",
    fog: false,
    light: [],
    monsters: {},
    rows: [
      "S.....T......T......",
      "..T.......:.......T.",
      "....................",
      "...~~~..T.....~~~...",
      "~~~~~~......~~~~~~~~",
      "~~~~~~~....~~~~~~~~~",
      "~~~~~~~....~~~~~~~~~",
      "~~~~~~~~..~~~~~~~~~~",
      "~~~~~~~~~~~~~~~~~~~~"
    ]
  },
  {
    key: "tide-caves",
    name: "🌊 The Tide Caves",
    about: "Twisting sea caves full of rock pools, with dark side tunnels. Starts in fog.",
    level: "The Pearl Thieves, scene 2",
    ground: "stone",
    fog: true,
    light: [["dim", 1, 1, 18, 8], ["dark", 14, 1, 5, 3], ["dark", 1, 7, 4, 2]],
    monsters: {},
    rows: [
      "####################",
      "#S...##.....~~~....#",
      "#.....#....~~~~....#",
      "#..~~....:..~~..T..#",
      "##.~~~.........#####",
      "##..~~~~...:.......#",
      "#.......~~~~.....:.#",
      "#..T......~~~~.....#",
      "#...........~~~....#",
      "####################"
    ]
  },
  {
    key: "hag-grotto",
    name: "🦪 Granny Brine's Grotto",
    about: "A huge sea grotto with a black pool in the middle and a rock nest of shells.",
    level: "The Pearl Thieves, scene 3",
    ground: "stone",
    fog: false,
    light: [["dim", 1, 1, 18, 9], ["bright", 8, 4, 4, 3]],
    monsters: {},
    rows: [
      "####################",
      "#S.......:.........#",
      "#.....~~~~~~~~.....#",
      "#...~~~~~~~~~~~~...#",
      "#..~~~~~::~~~~~~~..#",
      "#..~~~~~::~~~~~~~..#",
      "#...~~~~~~~~~~~~...#",
      "#.....~~~~~~~~.....#",
      "#..T.........:..T..#",
      "#..................#",
      "####################"
    ]
  },
  // ---- Maps for "The Hungry Ogre" (adventure.html?story=ogre) ----
  {
    key: "toll-road",
    name: "🚧 The Toll Road",
    about: "A country road blocked by a gate made of broken carts, between fields and hedges.",
    level: "The Hungry Ogre, scene 1",
    ground: "grass",
    fog: false,
    light: [],
    monsters: {},
    rows: [
      "TTTTTTTTTTTTTTTTTTTT",
      "T......:......T....T",
      "S.........T.T.......",
      "..........T.T.......",
      "....:.....T.T...:...",
      "..........T.T.......",
      "T..........:.......T",
      "TTTTTTTTTTTTTTTTTTTT"
    ]
  },
  {
    key: "ogre-kitchen",
    name: "🍲 The Ogre's Kitchen",
    about: "A cottage turned into a giant's kitchen, with a huge cauldron and a pig pen out back.",
    level: "The Hungry Ogre, scene 2",
    ground: "wood",
    fog: false,
    light: [["dim", 1, 1, 18, 7], ["bright", 8, 3, 4, 3]],
    monsters: {},
    rows: [
      "####################",
      "#::......#.......::#",
      "#........#.........#",
      "S.........~~.......#",
      "#.........~~....T..#",
      "#..T...............#",
      "#........#.......::#",
      "#::......#.........#",
      "#########...########"
    ]
  },
  {
    key: "stone-bridge",
    name: "🌉 The Stone Bridge",
    about: "An old mossy bridge over a fast river, with rocky banks on both sides.",
    level: "The Hungry Ogre, scene 3",
    ground: "grass",
    fog: false,
    light: [],
    monsters: {},
    rows: [
      "TT.......~~~.......T",
      "T........~~~........",
      "S...:....~~~....T...",
      "....................",
      "..........:.........",
      "....................",
      "T........~~~.....:..",
      "TT.......~~~......TT",
      "TTT......~~~.....TTT"
    ]
  },
  // ---- Maps for "The Withering Grove" (adventure.html?story=grove) ----
  {
    key: "woodcutter-camp",
    name: "🪓 The Woodcutters' Camp",
    about: "A clearing full of tents, sawhorses and stacked logs, at the edge of the forest.",
    level: "The Withering Grove, scene 1",
    ground: "grass",
    fog: false,
    light: [["dim", 0, 0, 20, 2]],
    monsters: {},
    rows: [
      "TTTTTTTTTTTTTTTTTTTT",
      "TTT..T.....TT...TTTT",
      "T.....:............T",
      "...TT.....TT....:...",
      "S...........T.......",
      "...TT....:.....TT...",
      "......TT............",
      "..:...........:.....",
      "...................."
    ]
  },
  {
    key: "dark-hollow",
    name: "🌿 The Dark Hollow",
    about: "An old riverbed under thick trees: ferns, fallen logs and deep shadows.",
    level: "The Withering Grove, scene 2",
    ground: "grass",
    fog: false,
    light: [["dim", 0, 0, 20, 10], ["dark", 14, 6, 6, 4], ["dark", 0, 0, 4, 3]],
    monsters: {},
    rows: [
      "TTTTTTTTTTTTTTTTTTTT",
      "T....T.......T.....T",
      "S.......:.........TT",
      "T..T.....::....T...T",
      "T......:::::.......T",
      "T...T...:::.....T..T",
      "T.........:........T",
      "TT...T.........T...T",
      "T.......T..........T",
      "TTTTTTTTTTTTTTTTTTTT"
    ]
  },
  {
    key: "elder-oak",
    name: "🌳 The Elder Oak",
    about: "A huge ancient oak in a circle of mossy standing stones.",
    level: "The Withering Grove, scene 3",
    ground: "grass",
    fog: false,
    light: [["dim", 5, 2, 10, 6]],
    monsters: {},
    rows: [
      "TTTTTTTT....TTTTTTTT",
      "T..................T",
      "T....T........T....T",
      "T........##........T",
      "S.......####.......T",
      "T.......####.......T",
      "T........##........T",
      "T....T........T....T",
      "T..................T",
      "TTTTTTTTTTTTTTTTTTTT"
    ]
  },
  // ---- Maps for "The Caged Griffon" (adventure.html?story=griffon) ----
  {
    key: "poacher-camp",
    name: "🏕️ The Poachers' Camp",
    about: "A camp in the woods by a river, half packed up, with crates, nets and trees.",
    level: "The Caged Griffon, scene 1",
    ground: "grass",
    fog: false,
    light: [["dim", 0, 0, 7, 4], ["dim", 13, 5, 7, 4]],
    monsters: {},
    rows: [
      "TTTT..T.....T....~~~",
      "T.......:.........~~",
      "S...T......TT.....~~",
      "..........:TT......~",
      "...T...............~",
      "......::.......T...~",
      "..T........T......~~",
      "T.....T.........T.~~",
      "TT.......T.....TT~~~"
    ]
  },
  {
    key: "vulture-cliffs",
    name: "🦅 Vulture Cliffs",
    about: "A narrow, crumbling road cut into a cliff face, with a long drop on one side.",
    level: "The Caged Griffon, scene 2",
    ground: "stone",
    fog: false,
    light: [],
    monsters: {},
    rows: [
      "####################",
      "####################",
      "S......:.......:....",
      "....................",
      "....:.....##........",
      "...........#...:....",
      "#######.......######",
      "####################"
    ]
  },
  {
    key: "cage-wagon",
    name: "🛞 The Cage Wagon",
    about: "A windy crossroads on top of the cliffs, with a lonely tree and a wagon with a cage.",
    level: "The Caged Griffon, scene 3",
    ground: "grass",
    fog: false,
    light: [["dim", 13, 1, 3, 3]],
    monsters: {},
    rows: [
      ".........::.........",
      "..............T.....",
      "S...:...............",
      "...........##.......",
      "...........##..:....",
      "....................",
      "..:.....:...........",
      "...................."
    ]
  },
  // ---- Maps for "The Muddled Wizard's Tower" (adventure.html?story=tower) ----
  {
    key: "tower-garden",
    name: "🌸 The Tower Garden",
    about: "An overgrown wizard's garden with glowing flowers, dragon-shaped bushes and an iron gate.",
    level: "The Muddled Wizard's Tower, scene 1",
    ground: "grass",
    fog: false,
    light: [["bright", 8, 6, 4, 2]],
    monsters: {},
    rows: [
      "TTTTTTTT####TTTTTTTT",
      "T.......####.......T",
      "T..TT..........TT..T",
      "T..TT...::.....TT..T",
      "T..........:.......T",
      "T...T..........T...T",
      "T......:....:......T",
      "T..TT..........TT..T",
      "T..................T",
      "TTTTTTTTT.STTTTTTTTT"
    ]
  },
  {
    key: "tower-library",
    name: "📚 The Hungry Library",
    about: "A round library with tall shelves, wheeled ladders and books flying everywhere.",
    level: "The Muddled Wizard's Tower, scene 2",
    ground: "wood",
    fog: false,
    light: [["dim", 1, 1, 18, 8], ["bright", 8, 4, 4, 2]],
    monsters: {},
    rows: [
      "####################",
      "#..TTTT......TTTT..#",
      "#..................#",
      "#.TT....:....:..TT.#",
      "S.TT............TT.#",
      "#.TT....::......TT.#",
      "#..................#",
      "#..TTTT......TTTT..#",
      "#..................#",
      "####################"
    ]
  },
  {
    key: "tower-lab",
    name: "⚗️ The Laboratory",
    about: "A round room at the top of the tower: bubbling bottles, a big table and star charts.",
    level: "The Muddled Wizard's Tower, scene 3",
    ground: "stone",
    fog: false,
    light: [["dim", 1, 1, 18, 8], ["bright", 7, 3, 6, 4]],
    monsters: {},
    rows: [
      "####################",
      "####..::....::..####",
      "##..............:.##",
      "#........TT........#",
      "S........TT........#",
      "#..................#",
      "##..:...........:.##",
      "####............####",
      "####################"
    ]
  },
  // ---- Maps for "The Deep Delve" (adventure.html?story=delve) ----
  {
    key: "dwarf-mine",
    name: "⛏️ The Dwarf Mine",
    about: "Dark mine tunnels with rails and pillars, every lamp smashed. Starts in fog.",
    level: "The Deep Delve, scene 1",
    ground: "stone",
    fog: true,
    light: [["dark", 1, 1, 18, 8], ["dim", 1, 1, 3, 3]],
    monsters: {},
    rows: [
      "####################",
      "#S......#......#...#",
      "#.......#..:...#...#",
      "#..T.......T.......#",
      "#.......#......#..:#",
      "##.######.######.###",
      "#......:...........#",
      "#..T......T.....T..#",
      "#..................#",
      "####################"
    ]
  },
  {
    key: "slime-cavern",
    name: "🫧 The Slime Cavern",
    about: "A huge dark cave with stalactites, slime pools and a glittering vein of blue gems.",
    level: "The Deep Delve, scene 2",
    ground: "stone",
    fog: false,
    light: [["dark", 1, 1, 18, 9], ["bright", 8, 4, 5, 2]],
    monsters: {},
    rows: [
      "####################",
      "#S....T......T.....#",
      "#.....~~.........T.#",
      "#..T..~~~....:.....#",
      "#.......::::::.....#",
      "#......:::::::..~~.#",
      "#..~~..........~~~.#",
      "#..~~...T.....T....#",
      "#.....T............#",
      "#..................#",
      "####################"
    ]
  },
  {
    key: "grimlock-den",
    name: "🦴 The Grimlock Den",
    about: "A cavern of moss beds and bone carvings, with the miners' barricade on one side.",
    level: "The Deep Delve, scene 3",
    ground: "stone",
    fog: false,
    light: [["dark", 1, 1, 18, 8], ["dim", 1, 3, 4, 4]],
    monsters: {},
    rows: [
      "####################",
      "#######......::....#",
      "#####..............#",
      "#..::......T.......#",
      "#S.::......:...::..#",
      "#..::.......T......#",
      "#####..............#",
      "#######.......::...#",
      "####################"
    ]
  },
  // ---- Maps for "The Lost Valley" (adventure.html?story=valley) ----
  {
    key: "jungle-edge",
    name: "🌴 The Jungle's Edge",
    about: "Steaming jungle with giant ferns, tree trunks and hot pools.",
    level: "The Lost Valley, scene 1",
    ground: "grass",
    fog: false,
    light: [["dim", 0, 0, 20, 3], ["dim", 12, 5, 8, 4]],
    monsters: {},
    rows: [
      "TTT..TT....TT..TTTTT",
      "T.....T.........TTTT",
      "S.......~~.....T...T",
      "...T...~~~~........T",
      ".......~~~....T.....",
      "..T.........T....~~.",
      "......:........~~~~.",
      "T.....T....T....~~..",
      "TT..T.....TT.......T"
    ]
  },
  {
    key: "ape-ruins",
    name: "🏛️ The Ape Ruins",
    about: "An ancient ruined city in the jungle: stone steps, pillars and fallen statues.",
    level: "The Lost Valley, scene 2",
    ground: "stone",
    fog: false,
    light: [["dim", 0, 0, 4, 9], ["dim", 16, 0, 4, 9]],
    monsters: {},
    rows: [
      "TTTT##.....:...##TTT",
      "T...#..........#...T",
      "S.....##....##.....T",
      "......#..::..#......",
      "..:......::.........",
      "......#......#..:...",
      "T.....##....##.....T",
      "T...#..........#...T",
      "TTTT##....:....##TTT"
    ]
  },
  {
    key: "balloon-clearing",
    name: "🎈 The Balloon Tree",
    about: "A jungle clearing around one enormous tree, with a crashed balloon in its branches.",
    level: "The Lost Valley, scene 3",
    ground: "grass",
    fog: false,
    light: [["dim", 7, 2, 6, 6]],
    monsters: {},
    rows: [
      "TTTTTT........TTTTTT",
      "TT................TT",
      "T......:......:....T",
      "S........##........T",
      ".........##.........",
      "T........##........T",
      "T....:.........:...T",
      "TT................TT",
      "TTTTTT........TTTTTT"
    ]
  },
  // ---- Maps for "The Masked Ball" (adventure.html?story=ball) ----
  {
    key: "ballroom",
    name: "💃 The Ballroom",
    about: "A grand ballroom with banquet tables, a band platform and three chandeliers.",
    level: "The Masked Ball, scene 1",
    ground: "wood",
    fog: false,
    light: [["dark", 1, 1, 18, 8], ["bright", 4, 3, 2, 2], ["bright", 9, 3, 2, 2], ["bright", 14, 3, 2, 2]],
    monsters: {},
    rows: [
      "####################",
      "#TTT............TTT#",
      "#..................#",
      "#..................#",
      "S..................#",
      "#..................#",
      "#..TT....TT....TT..#",
      "#..................#",
      "#........TTT.......#",
      "##########..########"
    ]
  },
  {
    key: "rooftops",
    name: "🏠 The Rooftops",
    about: "Slate rooftops at night, with chimneys and long drops between the houses.",
    level: "The Masked Ball, scene 2",
    ground: "stone",
    time: "night",
    fog: false,
    light: [["dim", 0, 0, 20, 8]],
    monsters: {},
    rows: [
      "......#.......#.....",
      "S..T..#...T...#..T..",
      "......#.......#.....",
      "....................",
      "..T...#...:...#.....",
      "......#.......#..T..",
      "......#...T...#.....",
      "......#.......#....."
    ]
  },
  {
    key: "clock-tower",
    name: "🕰️ The Clock Tower",
    about: "The top of an old clock tower, full of turning brass gears and a swinging pendulum.",
    level: "The Masked Ball, scene 3",
    ground: "wood",
    fog: false,
    light: [["dim", 1, 1, 18, 8], ["bright", 15, 1, 3, 2]],
    monsters: {},
    rows: [
      "####################",
      "#.....::.......T...#",
      "#..##......##......#",
      "#..##......##..:...#",
      "S..................#",
      "#......##......##..#",
      "#..:...##......##..#",
      "#.............::...#",
      "####################"
    ]
  },
  // ---- Maps for "The Frozen Dragon" (adventure.html?story=wyrm) ----
  {
    key: "kobold-trail",
    name: "🌲 The Kobold Trail",
    about: "A steep snowy mountain trail between pine trees, full of kobold traps.",
    level: "The Frozen Dragon, scene 1",
    ground: "stone",
    fog: false,
    light: [["dim", 0, 0, 5, 9], ["dim", 15, 0, 5, 9]],
    monsters: {},
    rows: [
      "TTTT....::....TTTTTT",
      "TT.......::.....TTTT",
      "S....:......:.....TT",
      "...T....::.....T....",
      "......:....::.......",
      "..::......T....:....",
      "T......::.......::.T",
      "TT..T........T....TT",
      "TTTT....::.....TTTTT"
    ]
  },
  {
    key: "ice-shrine",
    name: "💠 The Ice Shrine",
    about: "A cave of clear blue ice, scratched with kobold dragon drawings and piled with shiny things.",
    level: "The Frozen Dragon, scene 2",
    ground: "stone",
    fog: false,
    light: [["dim", 1, 1, 18, 8], ["bright", 7, 3, 6, 3]],
    monsters: {},
    rows: [
      "####################",
      "####....~~~~....####",
      "##...:.......:.....#",
      "#.......~~~~.......#",
      "S......~~~~~~......#",
      "#.......~~~~.....::#",
      "##..:...........:..#",
      "####....~~~~....####",
      "####################"
    ]
  },
  {
    key: "glacier-cave",
    name: "🐉 The Glacier Cave",
    about: "A huge cave inside a glacier, with a dragon frozen in a block of ice and bonfires all around.",
    level: "The Frozen Dragon, scene 3",
    ground: "stone",
    fog: false,
    light: [["dim", 1, 1, 18, 9], ["bright", 6, 2, 8, 6]],
    monsters: {},
    rows: [
      "####################",
      "#S...~~.......~~...#",
      "#....~..:...:..~...#",
      "#.......####.......#",
      "#..:....####....:..#",
      "#.......####.......#",
      "#....~..:...:..~...#",
      "#...~~.........~~..#",
      "#..................#",
      "####################"
    ]
  },
  // ---- Maps for "The River Pirates" (adventure.html?story=river) ----
  {
    key: "river-barge",
    name: "🛶 The River Barge",
    about: "A flat-bottomed barge in the middle of a reedy river, with crates on deck.",
    level: "The River Pirates, scene 1",
    ground: "wood",
    fog: false,
    light: [],
    monsters: {},
    rows: [
      "~~~~~~~~~~~~~~~~~~~~",
      "~~:::~~~~~~~~~~~::~~",
      "~~~~~..........~~~~~",
      "~~~~~S..T..T...~~~~~",
      "~~~~~..........~~~~~",
      "~~~~~..T....T..~~~~~",
      "~~~~~..........~~~~~",
      "~~::~~~~~~~~~~~~:::~",
      "~~~~~~~~~~~~~~~~~~~~"
    ]
  },
  {
    key: "stilt-village",
    name: "🏚️ The Stilt Village",
    about: "An abandoned fishing village on stilts over the river, joined by walkways and rope bridges.",
    level: "The River Pirates, scene 2",
    ground: "wood",
    fog: false,
    light: [["dim", 7, 1, 3, 3], ["dim", 14, 5, 3, 3]],
    monsters: {},
    rows: [
      "~~~~~~~~~~~~~~~~~~~~",
      "~S.....###~~~~~~~~~~",
      "~~~~~~.###.....~~~~~",
      "~~~~~~.###~~~~.~~~~~",
      "~~~~~~......~~.~~~~~",
      "~~~~~~~~~~.~~~.###~~",
      "~~~~###.......####~~",
      "~~~~###~~~~~~~.###~~",
      "~~~~~~~~~~~~~~~~~~~~"
    ]
  },
  {
    key: "pirate-riverboat",
    name: "🚢 The Pirate Riverboat",
    about: "A red-and-gold paddle-wheel riverboat, its deck piled with crates of fireworks.",
    level: "The River Pirates, scene 3",
    ground: "wood",
    fog: false,
    light: [["bright", 3, 3, 4, 3]],
    monsters: {},
    rows: [
      "~~~~~~~~~~~~~~~~~~~~",
      "~~................~~",
      "~S....T.T....###..##",
      "~~...T...T...###..##",
      "~~....T.T.........##",
      "~~...........###..##",
      "~~................~~",
      "~~~~~~~~~~~~~~~~~~~~"
    ]
  },
  // ---- Maps for "The Worg Riders" (adventure.html?story=worg) ----
  {
    key: "haybright-farm",
    name: "🐴 Haybright Farm",
    about: "A farm at night: paddocks, white fences, hay bales and a red barn.",
    level: "The Worg Riders, scene 1",
    ground: "grass",
    time: "night",
    fog: false,
    light: [["dim", 0, 0, 20, 9], ["bright", 1, 1, 3, 2]],
    monsters: {},
    rows: [
      "....................",
      ".S..TTT.............",
      "....TTT....#########",
      "...........#.......#",
      "..:..T.....#.......#",
      "...........#.......#",
      "....:......#########",
      "..T....:............",
      "...................."
    ]
  },
  {
    key: "old-watchtower",
    name: "🗼 The Old Watchtower",
    about: "A crumbling stone watchtower on a bare ridge, flying a hobgoblin flag.",
    level: "The Worg Riders, scene 2",
    ground: "grass",
    fog: false,
    light: [["dim", 8, 2, 4, 4]],
    monsters: {},
    rows: [
      "TT..................",
      "T.......####........",
      "S......#....#....:..",
      ".......#....#.......",
      "..:....#.....:......",
      ".......#....#.......",
      "........####.....T..",
      "T.....:.............",
      "TT...............TTT"
    ]
  },
  {
    key: "war-camp",
    name: "⛺ The War Camp",
    about: "Neat rows of red tents, a campfire and a fenced paddock of stolen horses.",
    level: "The Worg Riders, scene 3",
    ground: "grass",
    fog: false,
    light: [["dim", 0, 0, 20, 10], ["bright", 8, 4, 4, 3]],
    monsters: {},
    rows: [
      "TTTTTTTT....TTTTTTTT",
      "T..TT...TT......####",
      "S.................:#",
      "...TT...TT.......:.#",
      "....................",
      "..........::.......#",
      "...TT...TT.........#",
      "T...............####",
      "T..TT...TT........TT",
      "TTTTTTTT....TTTTTTTT"
    ]
  },
  // ---- Maps for "The Stolen Letters" (adventure.html?story=post) ----
  {
    key: "owlery",
    name: "🦉 The Owlery",
    about: "A tall round post office full of perches, pigeonholes and sorting tables.",
    level: "The Stolen Letters, scene 1",
    ground: "wood",
    fog: false,
    light: [["dim", 1, 1, 18, 8]],
    monsters: {},
    rows: [
      "####################",
      "###TT....TT....TT###",
      "##................##",
      "#....TT......TT....#",
      "S..................#",
      "#....TT......TT....#",
      "##................##",
      "###TT....TT....TT###",
      "####################"
    ]
  },
  {
    key: "bell-tower",
    name: "🔔 The Bell Tower",
    about: "The crumbling top of an old bell tower, with a great bell in the middle and birds' nests everywhere.",
    level: "The Stolen Letters, scene 2",
    ground: "stone",
    fog: false,
    light: [["dim", 1, 1, 18, 7]],
    monsters: {},
    rows: [
      "####################",
      "#..:.........:.....#",
      "#..................#",
      "S.......####.......#",
      "#.......####.......#",
      "#..................#",
      "#.:..............:.#",
      "####################"
    ]
  },
  {
    key: "nib-windmill",
    name: "🌬️ Nib's Windmill",
    about: "An old windmill, lit by stolen candles and knee-deep in stolen letters.",
    level: "The Stolen Letters, scene 3",
    ground: "wood",
    fog: false,
    light: [["dim", 1, 1, 18, 8], ["bright", 8, 3, 4, 3]],
    monsters: {},
    rows: [
      "####################",
      "####..::....::..####",
      "##..::........::..##",
      "#.......:..:.......#",
      "S.......:TT:.......#",
      "#.......:..:.......#",
      "##..::........::..##",
      "####..::....::..####",
      "####################"
    ]
  },
  // ---- Maps for "The Lazy Necromancer" (adventure.html?story=lazy) ----
  {
    key: "cabbage-farm",
    name: "🥬 The Cabbage Farm",
    about: "A cabbage patch with dug-up rows, haystacks and a duck pond.",
    level: "The Lazy Necromancer, scene 1",
    ground: "grass",
    fog: false,
    light: [],
    monsters: {},
    rows: [
      "TT..................",
      "S...::::::::::......",
      "....................",
      "....::::::::::..~~..",
      "..T............~~~~.",
      "....::::::::::..~~..",
      "....................",
      "..T.::::::::::....T.",
      "TT................TT"
    ]
  },
  {
    key: "graveyard",
    name: "⚰️ The Graveyard",
    about: "An old graveyard full of open graves and toppled gravestones, under a big yew tree.",
    level: "The Lazy Necromancer, scene 2",
    ground: "grass",
    fog: false,
    light: [["dim", 7, 2, 6, 5]],
    monsters: {},
    rows: [
      "TTTTTTTTTTTTTTTTTTTT",
      "T..T..:...T..:...T.T",
      "S.......TTT........T",
      "T..:..T.TTT.T..:...T",
      "T.......TTT........T",
      "T..T..:......:..T..T",
      "T..................T",
      "T..:..T..:...T..:..T",
      "TTTTTTTT....TTTTTTTT"
    ]
  },
  {
    key: "gloom-crypt",
    name: "🪦 The Gloom Family Crypt",
    about: "A cold stone crypt lined with family coffins, dark except by the doorway.",
    level: "The Lazy Necromancer, scene 3",
    ground: "stone",
    fog: false,
    light: [["dark", 4, 1, 15, 7], ["bright", 1, 3, 3, 3]],
    monsters: {},
    rows: [
      "####################",
      "#..TT..TT..TT..TT..#",
      "#..................#",
      "S..................#",
      "#........::........#",
      "#..................#",
      "#..TT..TT..TT..TT..#",
      "####################"
    ]
  },
  // ---- Maps for "The Spider Queen" (adventure.html?story=spider) ----
  {
    key: "web-path",
    name: "🕸️ The Webbed Path",
    about: "A forest path between giant silver trees, draped in huge spider webs.",
    level: "The Spider Queen, scene 1",
    ground: "grass",
    fog: false,
    light: [["dim", 0, 0, 20, 9]],
    monsters: {},
    rows: [
      "TTTTT.....TTTTTTTTTT",
      "T....:::.....T....TT",
      "S.......:.........::",
      "....T.......::......",
      "...::......T...:....",
      "......::............",
      ".T........::....T...",
      "TT...:........:...TT",
      "TTTTTTTT.....TTTTTTT"
    ]
  },
  {
    key: "cocoon-grove",
    name: "🌳 The Cocoon Grove",
    about: "Under the treehouse village: giant trunks, rope ladders and cocoons hanging from the branches.",
    level: "The Spider Queen, scene 2",
    ground: "grass",
    fog: false,
    light: [["dim", 0, 0, 20, 10], ["dark", 6, 3, 8, 4]],
    monsters: {},
    rows: [
      "TTTTTTTTTTTTTTTTTTTT",
      "T..................T",
      "S...TT....::....TT.T",
      "T...TT...:::....TT.T",
      "T.......::.::......T",
      "T..::....:::....::.T",
      "T...TT....::....TT.T",
      "T...TT..........TT.T",
      "T..................T",
      "TTTTTTTTT..TTTTTTTTT"
    ]
  },
  {
    key: "queen-lair",
    name: "🕷️ The Spider Queen's Lair",
    about: "The council hall of a treehouse village, turned into a cave of glowing silk.",
    level: "The Spider Queen, scene 3",
    ground: "wood",
    fog: false,
    light: [["dark", 1, 1, 18, 8], ["bright", 2, 2, 2, 2], ["bright", 15, 6, 2, 2]],
    monsters: {},
    rows: [
      "####################",
      "#::..............::#",
      "#..::..........::..#",
      "S.....::....::.....#",
      "#.......::::.......#",
      "#.....::....::.....#",
      "#..::..........::..#",
      "#::..............::#",
      "####################"
    ]
  },
  // ---- Maps for "The Stone Watchers" (adventure.html?story=gargoyle) ----
  {
    key: "night-market",
    name: "🏮 The Night Market",
    about: "A market square at night, full of stalls and paper lanterns, under the cathedral.",
    level: "The Stone Watchers, scene 1",
    ground: "stone",
    time: "dusk",
    fog: false,
    light: [["dim", 0, 0, 20, 9], ["bright", 3, 2, 2, 2], ["bright", 10, 4, 2, 2], ["bright", 15, 1, 2, 2]],
    monsters: {},
    rows: [
      "####################",
      "S...T....T....T....#",
      "....................",
      "..T....T....T....T..",
      "....................",
      "..T....T....T....T..",
      "....................",
      "#...T....T....T....#",
      "####################"
    ]
  },
  {
    key: "bell-loft",
    name: "🔔 The Bell Loft",
    about: "A dusty wooden loft with great bronze bells hanging from beams and arches open to the night.",
    level: "The Stone Watchers, scene 2",
    ground: "wood",
    fog: false,
    light: [["dark", 1, 1, 18, 7], ["dim", 1, 1, 2, 7], ["dim", 17, 1, 2, 7]],
    monsters: {},
    rows: [
      "####################",
      "#..................#",
      "#....##......##....#",
      "S....##......##....#",
      "#........::........#",
      "#....##......##....#",
      "#..................#",
      "####################"
    ]
  },
  {
    key: "cathedral-roof",
    name: "⛪ The Cathedral Roof",
    about: "The high roof of a cathedral: spires, grinning gargoyles, and a pile of silver in the middle.",
    level: "The Stone Watchers, scene 3",
    ground: "stone",
    fog: false,
    light: [["dim", 0, 0, 20, 9], ["bright", 8, 3, 4, 3]],
    monsters: {},
    rows: [
      "####################",
      "#T....T......T....T#",
      "#..................#",
      "S..##....::....##..#",
      "#.......####.......#",
      "#..##....::....##..#",
      "#..................#",
      "#T....T......T....T#",
      "####################"
    ]
  },
  // ---- Maps for "The Runaway Circus" (adventure.html?story=circus) ----
  {
    key: "town-square",
    name: "🏛️ The Town Square",
    about: "A busy town square with market stalls, a fountain and a clock tower.",
    level: "The Runaway Circus, scene 1",
    ground: "stone",
    fog: false,
    light: [],
    monsters: {},
    rows: [
      "####################",
      "#S......###........#",
      "#.......###...T....#",
      "#..T...............#",
      "#........~~........#",
      "#........~~....T...#",
      "#..T...............#",
      "#.......T....:.....#",
      "########....########"
    ]
  },
  {
    key: "town-park",
    name: "🌳 The Park",
    about: "An old town park: big trees, flower beds and a duck pond, deep in shadow.",
    level: "The Runaway Circus, scene 2",
    ground: "grass",
    fog: false,
    light: [["dim", 0, 0, 20, 9], ["dark", 13, 1, 5, 3]],
    monsters: {},
    rows: [
      "TTTTTTTTTTTTTTTTTTTT",
      "T.....T......TT....T",
      "S...........TTT....T",
      "T..T....~~~........T",
      "T......~~~~~...T...T",
      "T...:...~~~........T",
      "T........:....T....T",
      "T..T..........:....T",
      "TTTTTTTTT..TTTTTTTTT"
    ]
  },
  {
    key: "big-top",
    name: "🎪 The Big Top",
    about: "Inside the circus tent: rows of seats around a lantern-lit ring.",
    level: "The Runaway Circus, scene 3",
    ground: "sand",
    fog: false,
    light: [["dim", 1, 1, 18, 8], ["bright", 6, 3, 8, 4]],
    monsters: {},
    rows: [
      "####################",
      "#::::::::::::::::::#",
      "#::..............::#",
      "S.....#......#.....#",
      "#..................#",
      "#..................#",
      "#.....#......#.....#",
      "#::..............::#",
      "#::::::::::::::::::#",
      "####################"
    ]
  },
  // ---- Maps for "The Iron Fist Fortress" (adventure.html?story=fortress), levels 3-5 ----
  {
    key: "fortress-gate",
    name: "🏰 The Fortress Gate",
    about: "A stone wall carved into a mountain, a black iron gate, and a courtyard behind it.",
    level: "The Iron Fist Fortress, scene 1",
    ground: "stone",
    fog: false,
    light: [["dim", 0, 0, 20, 4]],
    monsters: {},
    rows: [
      "####################",
      "#..T......:.....T..#",
      "#..................#",
      "#....:........:....#",
      "########....########",
      "....................",
      "..:..........:......",
      "S...................",
      "....T.........T....."
    ]
  },
  {
    key: "fortress-barracks",
    name: "🛏️ The Barracks",
    about: "Long stone barracks with bunks and weapon racks, and goblin pens below.",
    level: "The Iron Fist Fortress, scene 2",
    ground: "stone",
    fog: false,
    light: [["dim", 1, 1, 18, 8], ["bright", 9, 4, 2, 2]],
    monsters: {},
    rows: [
      "####################",
      "#TT.TT.TT..TT.TT.TT#",
      "#..................#",
      "#..................#",
      "S.......:..:.......#",
      "#..................#",
      "####.###....###.####",
      "#.:..#........#..:.#",
      "#....#..::....#....#",
      "####################"
    ]
  },
  {
    key: "war-hall",
    name: "⚔️ The War Hall",
    about: "An old dwarf king's throne room: giant pillars and a war map painted on the floor.",
    level: "The Iron Fist Fortress, scene 3",
    ground: "stone",
    fog: false,
    light: [["dim", 1, 1, 18, 9], ["bright", 6, 3, 8, 4]],
    monsters: {},
    rows: [
      "####################",
      "#..................#",
      "#..##..........##..#",
      "#..................#",
      "S..................#",
      "#..................#",
      "#..##..........##..#",
      "#..................#",
      "#.......####.......#",
      "####################"
    ]
  },
  // ---- Maps for "The Temple of the Black Sun" (adventure.html?story=blacksun), levels 3-5 ----
  {
    key: "sun-stairs",
    name: "🌀 The Stairs of Shadow",
    about: "Spiral steps carved down into a hill, painted with black suns, in deep darkness. Starts in fog.",
    level: "The Temple of the Black Sun, scene 1",
    ground: "stone",
    fog: true,
    light: [["dark", 1, 1, 18, 8]],
    monsters: {},
    rows: [
      "####################",
      "#S.....#.......:...#",
      "#......#...........#",
      "#..:...#...####....#",
      "#......:...#..#....#",
      "#..........#..#..:.#",
      "######.....#..#....#",
      "#..........#.......#",
      "#....:.....#.......#",
      "####################"
    ]
  },
  {
    key: "sun-chapel",
    name: "🕯️ The Chapel of the Eclipse",
    about: "An underground chapel lit by black candles, with rows of stone benches.",
    level: "The Temple of the Black Sun, scene 2",
    ground: "stone",
    fog: false,
    light: [["dim", 1, 1, 18, 8], ["bright", 1, 1, 2, 2], ["bright", 17, 1, 2, 2], ["bright", 8, 7, 4, 1]],
    monsters: {},
    rows: [
      "####################",
      "#..................#",
      "#..TTT..TTT..TTT...#",
      "S..................#",
      "#..TTT..TTT..TTT...#",
      "#..................#",
      "#..TTT..TTT..TTT...#",
      "#..................#",
      "#######......#######"
    ]
  },
  {
    key: "black-sun-altar",
    name: "⚫ The Black Sun Altar",
    about: "A great round cave with a black stone altar under a shaft open to the sky.",
    level: "The Temple of the Black Sun, scene 3",
    ground: "stone",
    fog: false,
    light: [["dark", 1, 1, 18, 9], ["bright", 9, 4, 2, 2]],
    monsters: {},
    rows: [
      "####################",
      "######........######",
      "###..............###",
      "#........::........#",
      "S.......:..:.......#",
      "#........::........#",
      "#...T..........T...#",
      "###..............###",
      "######........######",
      "####################"
    ]
  },
  // ---- Maps for "The Werewolf of Moonbrook" (adventure.html?story=werewolf), levels 3-5 ----
  {
    key: "moon-woods",
    name: "🌲 The Moonlit Woods",
    about: "Old twisted woods under the full moon, with deep shadows between the trees.",
    level: "The Werewolf of Moonbrook, scene 1",
    ground: "grass",
    time: "night",
    fog: false,
    light: [["dim", 0, 0, 20, 10], ["dark", 0, 0, 5, 4], ["dark", 14, 6, 6, 4]],
    monsters: {},
    rows: [
      "TTTTTT....TTTTTTTTTT",
      "T....T........T....T",
      "S.........:........T",
      "T..T....TT.....T....",
      "T.......TT..........",
      "T...:.........:..T.T",
      "TT.....T...........T",
      "T..........T....T..T",
      "T...T..:...........T",
      "TTTTTTTT.....TTTTTTT"
    ]
  },
  {
    key: "old-den",
    name: "🐾 The Old Den",
    about: "A cave under the roots of a fallen oak, with silver moonpetal flowers glowing in front of it.",
    level: "The Werewolf of Moonbrook, scene 2",
    ground: "grass",
    fog: false,
    light: [["dim", 0, 0, 20, 9], ["bright", 6, 5, 3, 2], ["bright", 12, 6, 3, 2], ["dark", 7, 0, 6, 3]],
    monsters: {},
    rows: [
      "TTTTTT########TTTTTT",
      "T....TT......TT....T",
      "T.....T......T.....T",
      "S......TT..TT......T",
      "T..................T",
      "T..T..............TT",
      "T.......:......T...T",
      "TT................TT",
      "TTTTTTTT....TTTTTTTT"
    ]
  },
  {
    key: "moonbrook-square",
    name: "🌕 Moonbrook Square",
    about: "A small village square by moonlight: a well, cottages, carts and barrels.",
    level: "The Werewolf of Moonbrook, scene 3",
    ground: "grass",
    time: "night",
    fog: false,
    light: [["dim", 0, 0, 20, 10]],
    monsters: {},
    rows: [
      "###.####....####.###",
      "#..................#",
      "#..T...........T...#",
      "S........~~........#",
      ".........~~.........",
      "#....:.........:...#",
      "#..T...........T...#",
      "#..................#",
      "###.####....####.###"
    ]
  },
  // ---- Maps for "The Mummy Queen's Pyramid" (adventure.html?story=pyramid), levels 3-5 ----
  {
    key: "dune-sea",
    name: "🏜️ The Dune Sea",
    about: "Rolling sand dunes with rock outcrops, under a blazing sun.",
    level: "The Mummy Queen's Pyramid, scene 1",
    ground: "sand",
    fog: false,
    light: [["bright", 0, 0, 20, 9]],
    monsters: {},
    rows: [
      "....::::.......::::.",
      ".S...::.....T....::.",
      "......::..........::",
      "..T....::::......:..",
      ".........::.....T...",
      "::.........::.......",
      ".::..T.......::.....",
      "..::...........::.T.",
      "....::.....T.....:::"
    ]
  },
  {
    key: "pyramid-halls",
    name: "🔺 The Halls of the Dead",
    about: "Painted stone halls inside a pyramid, full of traps and sealed doors. Starts in fog.",
    level: "The Mummy Queen's Pyramid, scene 2",
    ground: "sand",
    fog: true,
    light: [["dark", 1, 1, 18, 9]],
    monsters: {},
    rows: [
      "####################",
      "#S......#......#...#",
      "#.......#..:...#...#",
      "#..:...........#...#",
      "###.#####...####.###",
      "#.......#......:...#",
      "#..:....#..........#",
      "#.........###......#",
      "#.......#.###..:...#",
      "#.......#..........#",
      "####################"
    ]
  },
  {
    key: "burial-chamber",
    name: "⚱️ The Burial Chamber",
    about: "A golden room under a starry painted ceiling, with a sarcophagus and an altar.",
    level: "The Mummy Queen's Pyramid, scene 3",
    ground: "sand",
    fog: false,
    light: [["dim", 1, 1, 18, 8], ["bright", 8, 3, 5, 3]],
    monsters: {},
    rows: [
      "####################",
      "#T......:..:......T#",
      "#..................#",
      "#.........##.......#",
      "S.........##.......#",
      "#........:..:......#",
      "#..................#",
      "#T................T#",
      "####################"
    ]
  },
  // ---- Maps for "The Three Sisters of the Deep" (adventure.html?story=sisters), levels 3-5 ----
  {
    key: "wreck-reef",
    name: "⚓ The Shipwreck Reef",
    about: "Broken ships sticking out of the waves on a rocky reef.",
    level: "The Three Sisters of the Deep, scene 1",
    ground: "wood",
    fog: false,
    light: [],
    monsters: {},
    rows: [
      "~~~~~~~~~~~~~~~~~~~~",
      "~S....~~~~~~.....~~~",
      "~.....~~~~~~..T..~~~",
      "~~~..~~~....~~...~~~",
      "~~~~~~~.....~~~~~~~~",
      "~~~...~~~..~~~~...~~",
      "~~~.T..~~~~~~....T.~",
      "~~~.....~~~~~~.....~",
      "~~~~~~~~~~~~~~~~~~~~"
    ]
  },
  {
    key: "kelp-caves",
    name: "🌿 The Kelp Caves",
    about: "Dark underwater caves full of swaying kelp, under a drowned city.",
    level: "The Three Sisters of the Deep, scene 2",
    ground: "stone",
    fog: false,
    light: [["dark", 1, 1, 18, 8], ["dim", 1, 3, 3, 3]],
    monsters: {},
    rows: [
      "####################",
      "#....TT.......TT...#",
      "#..T......TT.......#",
      "S......T.......T...#",
      "#..TT......T.......#",
      "#.......TT.....TT..#",
      "#..T...........T...#",
      "#......TT..T.......#",
      "####################"
    ]
  },
  {
    key: "coven-lair",
    name: "🔱 The Coven's Lair",
    about: "The green, drowned throne room of a sunken palace, with an old throne in the middle.",
    level: "The Three Sisters of the Deep, scene 3",
    ground: "stone",
    fog: false,
    light: [["dim", 1, 1, 18, 8], ["bright", 8, 3, 4, 3]],
    monsters: {},
    rows: [
      "####################",
      "#..##..........##..#",
      "#..................#",
      "#.........#........#",
      "S........###.......#",
      "#..................#",
      "#..................#",
      "#..##..........##..#",
      "####################"
    ]
  },
  // ---- Maps for "The Giant's Feast" (adventure.html?story=giantfeast), levels 3-5 ----
  {
    key: "giant-path",
    name: "⛰️ The Mountain Path",
    about: "A steep stony mountain path between cliffs, with loose scree and bones.",
    level: "The Giant's Feast, scene 1",
    ground: "stone",
    fog: false,
    light: [],
    monsters: {},
    rows: [
      "####################",
      "###.......:::...####",
      "##S.....:.......:.##",
      "#........T.........#",
      "#..::..........::..#",
      "#.......T.....T....#",
      "##...:.............#",
      "###.......::.....###",
      "####################"
    ]
  },
  {
    key: "giant-kitchen",
    name: "🍲 The Giant's Kitchen",
    about: "A huge cave kitchen with a pond-sized cauldron, cooking fires and piles of stolen food.",
    level: "The Giant's Feast, scene 2",
    ground: "stone",
    fog: false,
    light: [["dim", 1, 1, 18, 8], ["bright", 7, 3, 6, 4]],
    monsters: {},
    rows: [
      "####################",
      "#TT..............TT#",
      "#..................#",
      "S.......~~~~.......#",
      "#.......~~~~....T..#",
      "#..T....~~~~.......#",
      "#..................#",
      "#TT....:....:....TT#",
      "####################"
    ]
  },
  {
    key: "giant-hall",
    name: "👑 The Giant's Hall",
    about: "A great cave hall with a bonfire made from a whole tree and a boulder throne.",
    level: "The Giant's Feast, scene 3",
    ground: "stone",
    fog: false,
    light: [["dim", 1, 1, 18, 9], ["bright", 7, 4, 5, 3]],
    monsters: {},
    rows: [
      "####################",
      "#..................#",
      "#...........###....#",
      "#...........###....#",
      "S........::........#",
      "#........::........#",
      "#..T.............T.#",
      "#..................#",
      "#..:...........:...#",
      "####################"
    ]
  },
  // ---- Maps for "The Poison Wood" (adventure.html?story=poisonwood), levels 3-5 ----
  {
    key: "poison-path",
    name: "☠️ The Poisoned Path",
    about: "A forest path of dead ferns and grey trees, with poison mist in the hollows.",
    level: "The Poison Wood, scene 1",
    ground: "grass",
    fog: false,
    light: [["dim", 0, 0, 20, 9]],
    monsters: {},
    rows: [
      "TTTTTTT......TTTTTTT",
      "T.....T..::.....T..T",
      "S.........::........",
      "...T..::......T.....",
      "......::...........T",
      "..T.......T...::....",
      "T.....::......::...T",
      "TT...........T....TT",
      "TTTTTTT......TTTTTTT"
    ]
  },
  {
    key: "ettercap-grove",
    name: "🕸️ The Ettercap's Grove",
    about: "A grove of trees hung with thick grey webs and wrapped-up bundles.",
    level: "The Poison Wood, scene 2",
    ground: "grass",
    fog: false,
    light: [["dim", 0, 0, 20, 9], ["dark", 13, 2, 5, 4]],
    monsters: {},
    rows: [
      "TTTTTTTTTTTTTTTTTTTT",
      "T..::......::....T.T",
      "S....T..::....T....T",
      "T..::......T..::...T",
      "T......::.........::",
      "T..T.......::..T...T",
      "T....::.T......::..T",
      "T..........::......T",
      "TTTTTTTT....TTTTTTTT"
    ]
  },
  {
    key: "dragon-den",
    name: "🐉 The Hatchlings' Den",
    about: "A hollow under the roots of a giant fallen oak, full of eggshells and a baby dragon hoard.",
    level: "The Poison Wood, scene 3",
    ground: "grass",
    fog: false,
    light: [["dim", 0, 0, 20, 9], ["dark", 6, 1, 8, 3]],
    monsters: {},
    rows: [
      "TTTTT##########TTTTT",
      "TT....##....##....TT",
      "T........::........T",
      "S....:.........:...T",
      "T........::........T",
      "T...##........##...T",
      "T..................T",
      "TT.......TT.......TT",
      "TTTTTTTT....TTTTTTTT"
    ]
  },
  // ---- Maps for "The Honey Thieves" (adventure.html?story=honey) ----
  {
    key: "beeton-green",
    name: "🐝 Beeton Green",
    about: "A village green with round cottages, beehives and a duck pond.",
    level: "The Honey Thieves, scene 1",
    ground: "grass",
    fog: false,
    light: [],
    monsters: {},
    rows: [
      "##..##....##....##..",
      "##..##....##....##..",
      "S.....T.......T.....",
      "...T.......~~....T..",
      "..........~~~~......",
      "...T.......~~....T..",
      ".....T.......T......",
      "##....##....##....##",
      "##....##....##....##"
    ]
  },
  {
    key: "bear-cave",
    name: "🐻 The Bear's Cave",
    about: "A cave in a hillside, half hidden by brambles, with a sunny clearing in front.",
    level: "The Honey Thieves, scene 2",
    ground: "grass",
    fog: false,
    light: [["dark", 6, 0, 8, 3]],
    monsters: {},
    rows: [
      "#####........#######",
      "####..........######",
      "###............#####",
      "T..T....:.......T..T",
      "S...................",
      "T....T.....:....T...",
      "TT.......T........TT",
      "TTT....TT.....T..TTT"
    ]
  },
  {
    key: "gang-barn",
    name: "🛖 The Gang's Barn",
    about: "An old barn by the river, stacked high with stolen honey jars.",
    level: "The Honey Thieves, scene 3",
    ground: "wood",
    fog: false,
    light: [["dim", 1, 1, 13, 6]],
    monsters: {},
    rows: [
      "###############~~~~~",
      "#TT....TT....T#~~~~~",
      "#............T#~~~~~",
      "S......::......~~~~~",
      "#.............#.~~~~",
      "#TT....TT.....#~~~~~",
      "#TT...........#~~~~~",
      "###############~~~~~"
    ]
  },
  // ---- Maps for "The Burning Forge" (adventure.html?story=forge), levels 3-5 ----
  {
    key: "ash-road",
    name: "🌫️ The Ash Road",
    about: "A mountain road grey with ash, with steaming streams of melted snow.",
    level: "The Burning Forge, scene 1",
    ground: "stone",
    fog: false,
    light: [["dim", 0, 0, 20, 9]],
    monsters: {},
    rows: [
      "####....~~....######",
      "###.....~~.........#",
      "S.......~~...:......",
      "....:....~~.........",
      ".........~~....T....",
      "...T......~~........",
      "......:...~~...:....",
      "#.........~~.......#",
      "##........~~......##"
    ]
  },
  {
    key: "forge-floor",
    name: "⚒️ The Forge Floor",
    about: "A huge forge cavern lit by rivers of lava, full of anvils and coal heaps.",
    level: "The Burning Forge, scene 2",
    ground: "stone",
    fog: false,
    light: [["dim", 1, 1, 18, 8], ["bright", 6, 1, 2, 8], ["bright", 12, 1, 2, 8]],
    monsters: {},
    rows: [
      "####################",
      "#..T...::....::..T.#",
      "#......::....::....#",
      "S..T...::....::..T.#",
      "#..................#",
      "#..T...::....::..T.#",
      "#......::....::....#",
      "#..T...::....::..T.#",
      "#..................#",
      "#########..#########"
    ]
  },
  {
    key: "salamander-hall",
    name: "🔥 The Salamander's Hall",
    about: "An old dwarf throne room turned into an oven, with a portal of fire where the throne was.",
    level: "The Burning Forge, scene 3",
    ground: "stone",
    fog: false,
    light: [["bright", 12, 2, 6, 5]],
    monsters: {},
    rows: [
      "####################",
      "#..##..........##..#",
      "#..................#",
      "#...........::.....#",
      "S..........:##:....#",
      "#...........::.....#",
      "#..................#",
      "#..##..........##..#",
      "####################"
    ]
  },
  // ---- Maps for "The Goblin Prince's Birthday" (adventure.html?story=jester) ----
  {
    key: "goblin-road",
    name: "🪨 The Goblin Road",
    about: "A hill path between boulders and thorn bushes, scattered with dropped juggling balls.",
    level: "The Goblin Prince's Birthday, scene 1",
    ground: "grass",
    fog: false,
    light: [],
    monsters: {},
    rows: [
      "TT...T.......T...TTT",
      "T.......:..........T",
      "S....T.....T.....T..",
      "......:.............",
      "..T........:...T....",
      ".......T............",
      "T...........T.....:T",
      "TT...:...T.......TTT"
    ]
  },
  {
    key: "goblin-warren",
    name: "🕳️ The Goblin Warren",
    about: "Low twisty tunnels decorated for a goblin party. Starts in fog.",
    level: "The Goblin Prince's Birthday, scene 2",
    ground: "stone",
    fog: true,
    light: [["dim", 1, 1, 18, 8]],
    monsters: {},
    rows: [
      "####################",
      "#S..#....:...#.....#",
      "#...#........#..:..#",
      "#.......##.........#",
      "###.#...##...###.###",
      "#...#........#.....#",
      "#.:......:.........#",
      "#...#....##..#..:..#",
      "#...#....##..#.....#",
      "####################"
    ]
  },
  {
    key: "goblin-throne",
    name: "🎉 The Goblin Throne Room",
    about: "A big cave decorated for a goblin birthday, with a wagon throne and a post for the jester.",
    level: "The Goblin Prince's Birthday, scene 3",
    ground: "stone",
    fog: false,
    light: [["dim", 1, 1, 18, 7], ["bright", 13, 2, 5, 3]],
    monsters: {},
    rows: [
      "####################",
      "#..::..........##..#",
      "#..............##..#",
      "S.......T..........#",
      "#..::..............#",
      "#..........::......#",
      "#..::..............#",
      "#..................#",
      "####################"
    ]
  },
  // ---- Maps for "The Ghost Ship" (adventure.html?story=ghostship), levels 3-5 ----
  {
    key: "ghost-deck",
    name: "⛵ The Ghost Ship's Deck",
    about: "The deck of a cursed ship in the fog: broken masts, torn sails and a cabin at the back.",
    level: "The Ghost Ship, scene 1",
    ground: "wood",
    time: "night",
    fog: false,
    light: [["bright", 16, 3, 1, 3]],
    monsters: {},
    rows: [
      "~~~~~~~~~~~~~~~~~~~~",
      "~~~..............~~~",
      "~~....#.....#.....##",
      "S.....#.....#.....##",
      "..........::......##",
      "~~....#.....#.....##",
      "~~~..............~~~",
      "~~~~~~~~~~~~~~~~~~~~"
    ]
  },
  {
    key: "ghost-hold",
    name: "🛢️ The Flooded Hold",
    about: "A ship's hold half full of black seawater, with floating barrels and crates.",
    level: "The Ghost Ship, scene 2",
    ground: "wood",
    fog: false,
    light: [["dark", 1, 1, 18, 7], ["dim", 1, 3, 3, 3]],
    monsters: {},
    rows: [
      "####################",
      "#..T..~~~~~~~~..T..#",
      "#....~~~~T~~~~~....#",
      "S...~~~~~~~~~~~~~..#",
      "#....~~T~~~~~~T....#",
      "#...~~~~~~~~~~~~...#",
      "#..T..~~~~~~~~..T..#",
      "####################"
    ]
  },
  {
    key: "captain-cabin",
    name: "🕯️ The Captain's Cabin",
    about: "A ship's cabin with a chart table, candles and a portrait on the wall.",
    level: "The Ghost Ship, scene 3",
    ground: "wood",
    fog: false,
    light: [["dim", 1, 1, 16, 6], ["bright", 7, 2, 4, 3]],
    monsters: {},
    rows: [
      "##################",
      "#..::........::..#",
      "#................#",
      "S.......TT.......#",
      "#.......TT.......#",
      "#................#",
      "#..::........::..#",
      "##################"
    ]
  },
  // ---- Maps for "The Night Without Lamps" (adventure.html?story=lamps) ----
  {
    key: "lumen-streets",
    name: "🏮 Lumen's Dark Streets",
    about: "Town streets at night, with most of the street lamps gone dark.",
    level: "The Night Without Lamps, scene 1",
    ground: "stone",
    time: "night",
    fog: false,
    light: [["bright", 3, 2, 2, 2], ["bright", 15, 5, 2, 2]],
    monsters: {},
    rows: [
      "###.####....####.###",
      "###.####....####.###",
      "S...................",
      "...T.....:.......T..",
      "....................",
      "###.####....####.###",
      "###.####....####.###",
      "###.####....####.###"
    ]
  },
  {
    key: "lamp-works",
    name: "🏭 The Old Lamp Works",
    about: "An old workshop full of rusty machines and dusty glass, where stolen flames gather.",
    level: "The Night Without Lamps, scene 2",
    ground: "wood",
    time: "night",
    fog: false,
    light: [["bright", 8, 3, 3, 2], ["black", 1, 6, 3, 2]],
    monsters: {},
    rows: [
      "####################",
      "#..##....::....##..#",
      "#..##..........##..#",
      "S.........::.......#",
      "#..##..........##..#",
      "#..##....::....##..#",
      "#..................#",
      "#..::..........::..#",
      "####################"
    ]
  },
  {
    key: "wisp-marsh",
    name: "🌾 The Wisp's Marsh",
    about: "A dark marsh of reeds and black water, with a little island full of floating stolen flames.",
    level: "The Night Without Lamps, scene 3",
    ground: "grass",
    time: "night",
    fog: false,
    light: [["bright", 9, 3, 3, 3]],
    monsters: {},
    rows: [
      "TT~~~~..TT..~~~~~~TT",
      "T~~~......~~~....~~T",
      "S.....~~~~......~~~T",
      "..~~.~~.....~~~...~~",
      "~~..~~...:....~~..~~",
      "..~~~~.......~~...~T",
      "T~~......~~~~....~~T",
      "TT~~~~..TT..~~~~~~TT"
    ]
  },
  // ---- Maps for "The Rat King's Revenge" (adventure.html?story=ratrevenge), levels 3-5 ----
  {
    key: "rat-market",
    name: "🧀 The Rat Market",
    about: "A busy market square with stalls and bunting, and drains in the cobbles.",
    level: "The Rat King's Revenge, scene 1",
    ground: "stone",
    fog: false,
    light: [],
    monsters: {},
    rows: [
      "####################",
      "#..T...T...T...T...#",
      "S......:...........#",
      "#..T.......T...:...#",
      "#......:...........#",
      "#..T...T...T...T...#",
      "#..:...........:...#",
      "########....########"
    ]
  },
  {
    key: "sewer-fortress",
    name: "🏰 The Sewer Fortress",
    about: "A cavern under the palace walled with stolen barrels and crates. Starts in fog.",
    level: "The Rat King's Revenge, scene 2",
    ground: "stone",
    fog: true,
    light: [["dark", 1, 1, 18, 8], ["bright", 9, 4, 2, 2]],
    monsters: {},
    rows: [
      "####################",
      "#S..~~~~~~~~~~~~...#",
      "#...~~~~~~~~~~~~...#",
      "#......TTTTTTT.....#",
      "#......T.....T.....#",
      "#......T.....T..:..#",
      "#......TTT.TTT.....#",
      "#..:...............#",
      "#..................#",
      "####################"
    ]
  },
  {
    key: "throne-hall",
    name: "👑 The Throne Hall",
    about: "A grand palace hall with pillars, a throne, and a big hole in the floor.",
    level: "The Rat King's Revenge, scene 3",
    ground: "stone",
    fog: false,
    light: [["bright", 4, 2, 2, 2], ["bright", 14, 2, 2, 2], ["bright", 9, 6, 2, 2]],
    monsters: {},
    rows: [
      "####################",
      "#..#....######..#..#",
      "#.......##..##.....#",
      "#..#............#..#",
      "S........::........#",
      "#..#.....::.....#..#",
      "#..................#",
      "#..#............#..#",
      "####################"
    ]
  },
  // ---- Maps for "The Dragon's Toothache" (adventure.html?story=toothache) ----
  {
    key: "herb-garden",
    name: "🌿 Mother Clove's Herb Garden",
    about: "A cottage herb garden with vegetable beds, bushes and beehives.",
    level: "The Dragon's Toothache, scene 1",
    ground: "grass",
    fog: false,
    light: [],
    monsters: {},
    rows: [
      "########.....TTTTTTT",
      "########.......T...T",
      "S......::...::......",
      "..T....::...::...T..",
      "...............:....",
      "..::...::...::...::.",
      "..::...::...::...::.",
      "T....T........T....T"
    ]
  },
  {
    key: "mint-cave",
    name: "🌱 The Minty Cave",
    about: "A cool cave by a stream, its walls covered in glowing silver mint.",
    level: "The Dragon's Toothache, scene 2",
    ground: "stone",
    fog: false,
    light: [["dim", 1, 1, 18, 7]],
    monsters: {},
    rows: [
      "####################",
      "#S....:.......:....#",
      "#.....~~~..........#",
      "#..:...~~~~....:...#",
      "#........~~~.......#",
      "#..:........~~~..:.#",
      "#....:.........~~~.#",
      "#..............:~~~#",
      "####################"
    ]
  },
  {
    key: "copperpeak-nest",
    name: "🪙 Penny's Nest",
    about: "A sunny hollow high on a mountain, piled with shiny things a baby dragon collected.",
    level: "The Dragon's Toothache, scene 3",
    ground: "stone",
    fog: false,
    light: [["bright", 6, 2, 8, 4]],
    monsters: {},
    rows: [
      "####################",
      "###..............###",
      "##..:..........:..##",
      "S.......:::........#",
      "#......::::::......#",
      "#.......:::........#",
      "##..:..........:..##",
      "###..............###",
      "####################"
    ]
  },
  // ---- Maps for "The Endless Winter" (adventure.html?story=winter), levels 3-5 ----
  {
    key: "blizzard-pass",
    name: "🌨️ The Blizzard Pass",
    about: "A mountain path in a blizzard, with deep snowdrifts and frozen pine trees.",
    level: "The Endless Winter, scene 1",
    ground: "stone",
    fog: false,
    light: [["dim", 0, 0, 20, 9]],
    monsters: {},
    rows: [
      "TTTT....::....TTTTTT",
      "TT....::...::....TTT",
      "S......:.......:...T",
      "..::.....T.........:",
      "......::....::......",
      "..T........:....::..",
      "T....::.........T..T",
      "TT.......::.......TT",
      "TTTT..........TTTTTT"
    ]
  },
  {
    key: "frozen-lake",
    name: "🧊 The Frozen Lake",
    about: "A wide frozen lake of clear blue ice between snowy shores.",
    level: "The Endless Winter, scene 2",
    ground: "stone",
    fog: false,
    light: [],
    monsters: {},
    rows: [
      "TT..::........::..TT",
      "T.~~~~~~~~~~~~~~~~.T",
      "S~~~~~~~T~~~~~~~~~~.",
      "~~~~~~~~~~~~~~T~~~~~",
      "~~~~T~~~~~~~~~~~~~~~",
      "~~~~~~~~~~~T~~~~~~~.",
      "T.~~~~~~~~~~~~~~~~.T",
      "TT..::........::..TT"
    ]
  },
  {
    key: "frostfang-den",
    name: "🐺 Frostfang's Den",
    about: "A cave of blue ice under a glacier, with an ice ledge where the old wolf lies.",
    level: "The Endless Winter, scene 3",
    ground: "stone",
    fog: false,
    light: [["dim", 1, 1, 18, 8], ["bright", 15, 4, 1, 1]],
    monsters: {},
    rows: [
      "####################",
      "####..~~.....~~.####",
      "##.....~~.......:.##",
      "#..............###.#",
      "S..:.............#.#",
      "#..............###.#",
      "##.....~~.......:.##",
      "####..~~.....~~.####",
      "####################"
    ]
  },
  // ---- Maps for "The Great Fishing Contest" (adventure.html?story=fishing) ----
  {
    key: "lake-reeds",
    name: "🎣 The Lake Shore",
    about: "A sunny lake shore with a jetty, boats and reed beds.",
    level: "The Great Fishing Contest, scene 1",
    ground: "grass",
    fog: false,
    light: [],
    monsters: {},
    rows: [
      "TT......::....T.....",
      "S........:::........",
      "....T...........::..",
      "..........T.T.......",
      "~~~~~~~...T.T..~~~~~",
      "~~~~~~~~~.T.T.~~~~~~",
      "~~::~~~~~~~~~~~~~::~",
      "~~~~~~~~~~~~~~~~~~~~"
    ]
  },
  {
    key: "boathouse",
    name: "🛶 The Boathouse",
    about: "A rich man's private boathouse, with boats on racks and water inside.",
    level: "The Great Fishing Contest, scene 2",
    ground: "wood",
    fog: false,
    light: [["dim", 1, 1, 18, 6]],
    monsters: {},
    rows: [
      "####################",
      "#TT....TT....TT....#",
      "S..................#",
      "#....~~~~~~~~~~....#",
      "#....~~~~~~~~~~....#",
      "#..................#",
      "#TT....TT....TT....#",
      "#########~~#########"
    ]
  },
  {
    key: "lake-middle",
    name: "🌊 The Middle of the Lake",
    about: "Open water in the middle of a lake, with a few boats bobbing on it.",
    level: "The Great Fishing Contest, scene 3",
    ground: "wood",
    fog: false,
    light: [],
    monsters: {},
    rows: [
      "~~~~~~~~~~~~~~~~~~~~",
      "~~...~~~~~~~~~~...~~",
      "~S...~~~~~~~~~~...~~",
      "~~~~~~~~~~~~~~~~~~~~",
      "~~~~~~~~...~~~~~~~~~",
      "~~~~~~~~...~~~~~~~~~",
      "~~...~~~~~~~~~~...~~",
      "~~~~~~~~~~~~~~~~~~~~"
    ]
  },
  // ---- Maps for "Lord Ashcombe's Menagerie" (adventure.html?story=menagerie), levels 3-5 ----
  {
    key: "garden-wall",
    name: "🧱 The Garden Wall",
    about: "The high wall and gatehouse of a rich lord's estate, at night, with lanterns in the trees.",
    level: "Lord Ashcombe's Menagerie, scene 1",
    ground: "grass",
    time: "night",
    fog: false,
    light: [["bright", 4, 1, 2, 2], ["bright", 14, 1, 2, 2], ["bright", 9, 5, 2, 2]],
    monsters: {},
    rows: [
      "T..T.......T.....T.T",
      "S..................T",
      "....T.........T.....",
      "########....########",
      "#..................#",
      "#....T.......T.....#",
      "#..........:.......#",
      "#..T.............T.#"
    ]
  },
  {
    key: "menagerie-cages",
    name: "🦁 The Menagerie",
    about: "A garden of flowering trees and fountains, lined with iron cages.",
    level: "Lord Ashcombe's Menagerie, scene 2",
    ground: "grass",
    time: "night",
    fog: false,
    light: [["bright", 9, 3, 2, 2]],
    monsters: {},
    rows: [
      "####################",
      "#.##..##..##..##..##",
      "#..................#",
      "S...T.....~~....T..#",
      "#.........~~.......#",
      "#..T.............T.#",
      "#.##..##..##..##..##",
      "####################"
    ]
  },
  {
    key: "ashcombe-hall",
    name: "🏛️ Ashcombe Hall",
    about: "A grand hall full of display cases and portraits, lit by a great chandelier.",
    level: "Lord Ashcombe's Menagerie, scene 3",
    ground: "wood",
    fog: false,
    light: [["dim", 1, 1, 18, 7], ["bright", 8, 3, 4, 3]],
    monsters: {},
    rows: [
      "####################",
      "#T..T..T....T..T..T#",
      "#..................#",
      "S..................#",
      "#........::........#",
      "#..................#",
      "#T..T..T....T..T..T#",
      "#########..#########"
    ]
  },
  // ---- Maps for "The Kobold Bakery Raid" (adventure.html?story=bakery) ----
  {
    key: "bakery-night",
    name: "🥐 The Bakery at Night",
    about: "A village bakery at midnight: counters, ovens and flour everywhere.",
    level: "The Kobold Bakery Raid, scene 1",
    ground: "wood",
    time: "night",
    fog: false,
    light: [["dark", 0, 0, 20, 8], ["bright", 16, 1, 3, 3]],
    monsters: {},
    rows: [
      "####################",
      "#..T.....T.....##..#",
      "#..T.....T.....##..#",
      "S..................#",
      "#....TTTT..........#",
      "#..............:...#",
      "#..T...........:...#",
      "####################"
    ]
  },
  {
    key: "crumb-tunnels",
    name: "🕳️ The Crumb Tunnels",
    about: "Old mine tunnels under the hill, marked with chalk cake drawings.",
    level: "The Kobold Bakery Raid, scene 2",
    ground: "stone",
    fog: true,
    light: [["dark", 0, 0, 20, 8], ["dim", 6, 2, 2, 2], ["dim", 13, 4, 2, 2]],
    monsters: {},
    rows: [
      "####################",
      "S.....####.........#",
      "#.....####...##....#",
      "#..........:.##....#",
      "###...##...........#",
      "###...##....###....#",
      "#.........:.###....#",
      "####################"
    ]
  },
  {
    key: "oven-hall",
    name: "🎂 The Oven Hall",
    about: "A kobold temple-kitchen with a stolen oven and a throne of flour sacks.",
    level: "The Kobold Bakery Raid, scene 3",
    ground: "stone",
    fog: false,
    light: [["dim", 0, 0, 20, 8], ["bright", 15, 1, 4, 3]],
    monsters: {},
    rows: [
      "####################",
      "#..T...........##..#",
      "#..............##..#",
      "S.....T....T.......#",
      "#........::........#",
      "#.....T....T.......#",
      "#..T...........TT..#",
      "####################"
    ]
  },
  // ---- Maps for "The Labyrinth of Lost Things" (adventure.html?story=labyrinth), levels 3-5 ----
  {
    key: "lost-gate",
    name: "🗝️ The Gate of Lost Keys",
    about: "A gate made of thousands of lost keys, with walls of umbrellas and boots.",
    level: "The Labyrinth of Lost Things, scene 1",
    ground: "stone",
    fog: false,
    light: [["dark", 0, 0, 20, 8], ["dim", 8, 2, 4, 4]],
    monsters: {},
    rows: [
      "####################",
      "#......#....#......#",
      "#..##..#....#..##..#",
      "S..##...........##.#",
      "#.........::.......#",
      "#..##..#....#..##..#",
      "#......#....#......#",
      "####################"
    ]
  },
  {
    key: "lost-hall",
    name: "👑 The Hall of Lost Things",
    about: "A vast hall piled with lost treasure: crowns, chests, lamps and swords.",
    level: "The Labyrinth of Lost Things, scene 2",
    ground: "stone",
    fog: false,
    light: [["dim", 0, 0, 20, 8], ["bright", 4, 2, 2, 2], ["bright", 14, 4, 2, 2]],
    monsters: {},
    rows: [
      "####################",
      "#.TT.....TT.....TT.#",
      "#..................#",
      "S....T.......T.....#",
      "#.........:........#",
      "#..T.....TT.....T..#",
      "#.TT............TT.#",
      "####################"
    ]
  },
  {
    key: "maze-heart",
    name: "🌸 The Heart of the Maze",
    about: "A secret garden of lost flowers under a ceiling of lost stars.",
    level: "The Labyrinth of Lost Things, scene 3",
    ground: "grass",
    fog: false,
    light: [["dim", 0, 0, 20, 8]],
    monsters: {},
    rows: [
      "####################",
      "#T..T....##....T..T#",
      "#..................#",
      "S....TT......TT....#",
      "#........::........#",
      "#....TT......TT....#",
      "#T..T....##....T..T#",
      "####################"
    ]
  },
  // ---- Maps for "The Frog Wizard's Wedding" (adventure.html?story=frogwedding) ----
  {
    key: "marsh-path",
    name: "🌾 The Marsh Path",
    about: "A narrow, squelchy path through tall reeds and deep pools.",
    level: "The Frog Wizard's Wedding, scene 1",
    ground: "grass",
    fog: false,
    light: [],
    monsters: {},
    rows: [
      "TT~~~TTT....TT~~~TTT",
      "T~~~~....:...~~~~..T",
      "S....::......~~....T",
      "T..:.....~~.....:...",
      "TT.....~~~~...::...T",
      "T~~..:..~~.........T",
      "T~~~......:...TT~~~T",
      "TTTT~~TTTTT~~TTTTTTT"
    ]
  },
  {
    key: "toad-court",
    name: "🍄 The Toad Court",
    about: "A mossy island ringed with lily pads and giant mushrooms.",
    level: "The Frog Wizard's Wedding, scene 2",
    ground: "grass",
    fog: false,
    light: [],
    monsters: {},
    rows: [
      "~~~~~~~~~~~~~~~~~~~~",
      "~~~....T....T...~~~~",
      "~~..............:.~~",
      "S.......T..T.......~",
      "~~..:.............~~",
      "~~~....T....T....~~~",
      "~~~~~..........~~~~~",
      "~~~~~~~~~~~~~~~~~~~~"
    ]
  },
  {
    key: "lily-chapel",
    name: "🪷 The Lily Chapel",
    about: "A ring of giant glowing lilies at sunset, full of fireflies.",
    level: "The Frog Wizard's Wedding, scene 3",
    ground: "grass",
    time: "dusk",
    fog: false,
    light: [["bright", 8, 3, 4, 2]],
    monsters: {},
    rows: [
      "~~~~TT~~~~~~~~TT~~~~",
      "~~......~~~~......~~",
      "~..T............T..~",
      "S.......:..:.......~",
      "~..T............T..~",
      "~~......~~~~......~~",
      "~~~~TT~~~~~~~~TT~~~~",
      "~~~~~~~~~~~~~~~~~~~~"
    ]
  },
  // ---- Maps for "The Headless Rider of Hollow Lane" (adventure.html?story=rider), levels 3-5 ----
  {
    key: "hollow-lane",
    name: "🎃 Hollow Lane",
    about: "A narrow lane between tall hedges, lit by pumpkin lanterns at midnight.",
    level: "The Headless Rider of Hollow Lane, scene 1",
    ground: "grass",
    time: "night",
    fog: false,
    light: [["bright", 3, 1, 1, 1], ["bright", 10, 1, 1, 1], ["bright", 16, 6, 1, 1]],
    monsters: {},
    rows: [
      "TTTTTTTTTTTTTTTTTTTT",
      "T..T......T.....TTTT",
      "....................",
      "S.......:...........",
      "..........:.........",
      "....................",
      "TT....T.......T..T.T",
      "TTTTTTTTTTTTTTTTTTTT"
    ]
  },
  {
    key: "old-churchyard",
    name: "🪦 The Old Churchyard",
    about: "Leaning gravestones in the mist, behind an old stone church.",
    level: "The Headless Rider of Hollow Lane, scene 2",
    ground: "grass",
    time: "night",
    fog: true,
    light: [["dim", 0, 0, 20, 8]],
    monsters: {},
    rows: [
      "TTTTTTTTT######TTTTT",
      "T..T..T..######..T.T",
      "T................T.T",
      "S..T..T..T...T.....T",
      "T.........:........T",
      "T..T..T..T...T..T..T",
      "T..................T",
      "TTTTTTTTTTTTTTTTTTTT"
    ]
  },
  {
    key: "pumpkin-field",
    name: "🌕 The Pumpkin Field",
    about: "A moonlit field of giant pumpkins behind the mayor's house.",
    level: "The Headless Rider of Hollow Lane, scene 3",
    ground: "grass",
    time: "night",
    fog: false,
    light: [["dim", 0, 0, 20, 8]],
    monsters: {},
    rows: [
      "####......TTTTTTTTTT",
      "S#..........T.....TT",
      "S....T...T....T....T",
      "....................",
      "...T....T....T...T..",
      "......:.............",
      "T..T.....T....T....T",
      "TTTTTTTTTTTTTTTTTTTT"
    ]
  },
  // ---- Maps for "The Frost Giant's Prisoner" (adventure.html?story=frostgiant), levels 6-8 ----
  {
    key: "icy-pass",
    name: "🌨️ The Icy Pass",
    about: "A narrow pass between walls of blue ice, in a howling blizzard.",
    level: "The Frost Giant's Prisoner, scene 1",
    ground: "sand",
    fog: false,
    light: [["dim", 0, 0, 20, 8]],
    monsters: {},
    rows: [
      "####################",
      "####......:...######",
      "S.....::......:....#",
      "#...:.......::.....#",
      "#.......::.........S",
      "##.....:.....::...##",
      "#####......:.....###",
      "####################"
    ]
  },
  {
    key: "ice-gate",
    name: "🏔️ The Ice Gate",
    about: "A gate a hundred feet high, carved into the mountain, with blue fire braziers.",
    level: "The Frost Giant's Prisoner, scene 2",
    ground: "sand",
    fog: false,
    light: [["bright", 7, 1, 1, 1], ["bright", 12, 1, 1, 1]],
    monsters: {},
    rows: [
      "########....########",
      "#######......#######",
      "....................",
      "S.....:.......:.....",
      "....................",
      "...::.........::....",
      "....................",
      "...................."
    ]
  },
  {
    key: "jarl-hall",
    name: "🧊 Jarl Hrimgar's Hall",
    about: "A cathedral of ice with frozen-waterfall pillars, a blue fire pit and a chained dragon.",
    level: "The Frost Giant's Prisoner, scene 3",
    ground: "stone",
    fog: false,
    light: [["dim", 0, 0, 20, 8], ["bright", 8, 3, 4, 2]],
    monsters: {},
    rows: [
      "####################",
      "#..##....##....##..#",
      "#..................#",
      "S.......::::.......#",
      "#.......::::.......#",
      "#..................#",
      "#..##....##....##..#",
      "####################"
    ]
  },
  // ---- Maps for "The Medusa's Gallery" (adventure.html?story=gallery), levels 6-8 ----
  {
    key: "sculpture-garden",
    name: "🗿 The Sculpture Garden",
    about: "A lantern-lit garden of fountains and very lifelike statues.",
    level: "The Medusa's Gallery, scene 1",
    ground: "grass",
    time: "night",
    fog: false,
    light: [["bright", 4, 2, 2, 1], ["bright", 14, 5, 2, 1]],
    monsters: {},
    rows: [
      "####################",
      "#..T....T....T...T.#",
      "#..................#",
      "S....T...~~...T....#",
      "#........~~........#",
      "#..T...........T...#",
      "#.....T....T.......#",
      "####################"
    ]
  },
  {
    key: "gallery-vault",
    name: "🔐 The Vault",
    about: "A cold vault of shelves and carving tools, guarded by a giant construct.",
    level: "The Medusa's Gallery, scene 2",
    ground: "stone",
    fog: false,
    light: [["dim", 0, 0, 20, 8]],
    monsters: {},
    rows: [
      "####################",
      "#.##.##.##..##.##..#",
      "#..................#",
      "S.................##",
      "#........::.......##",
      "#..................#",
      "#.##.##.##..##.##..#",
      "####################"
    ]
  },
  {
    key: "grand-gallery",
    name: "🖼️ The Grand Gallery",
    about: "A long dark gallery of statues and display stands, under a glass roof.",
    level: "The Medusa's Gallery, scene 3",
    ground: "wood",
    fog: false,
    light: [["dark", 0, 0, 20, 8], ["bright", 15, 3, 2, 2]],
    monsters: {},
    rows: [
      "####################",
      "#.T..T..T..T..T..T.#",
      "#..................#",
      "S.....T......T.....#",
      "#..................#",
      "#.....T......T.....#",
      "#.T..T..T..T..T..T.#",
      "####################"
    ]
  },
  // ---- Maps for "The Green Dragon's Bargain" (adventure.html?story=greendragon), levels 6-8 ----
  {
    key: "rotting-wood",
    name: "🍄 The Rotting Wood",
    about: "A dying forest of grey trees, glowing mushrooms and rotting undergrowth.",
    level: "The Green Dragon's Bargain, scene 1",
    ground: "grass",
    fog: true,
    light: [["dim", 0, 0, 20, 8]],
    monsters: {},
    rows: [
      "TTTTTTTTTTTTTTTTTTTT",
      "T...T....::...T....T",
      "S......T.....:...T.T",
      "T..::......T.......T",
      "T....T...::....T...T",
      "T.T.....T.....::...T",
      "T....:......T......T",
      "TTTTTTTTTTTTTTTTTTTT"
    ]
  },
  {
    key: "troll-bridge",
    name: "🌉 The Troll Bridge",
    about: "A mossy stone bridge over a slow black river in the forest.",
    level: "The Green Dragon's Bargain, scene 2",
    ground: "grass",
    fog: false,
    light: [["dim", 0, 0, 20, 8]],
    monsters: {},
    rows: [
      "TTT...~~~~~~~~...TTT",
      "T.....~~~~~~~~.....T",
      "T.....########.....T",
      "S..................T",
      "T..................T",
      "T.....########.....T",
      "T.....~~~~~~~~.....T",
      "TTT...~~~~~~~~...TTT"
    ]
  },
  {
    key: "dragon-glade",
    name: "🐉 The Dragon's Glade",
    about: "A dead glade at the forest's heart, around a dead tree as wide as a house.",
    level: "The Green Dragon's Bargain, scene 3",
    ground: "grass",
    fog: false,
    light: [["dim", 0, 0, 20, 8]],
    monsters: {},
    rows: [
      "TTTTTTTTTTTTTTTTTTTT",
      "TT......:.......TTTT",
      "T..................T",
      "S........TT........T",
      "T........TT........T",
      "T...:..........:...T",
      "TT................TT",
      "TTTTTTTTTTTTTTTTTTTT"
    ]
  },
  // ---- Maps for "The Red Dragon's Return" (adventure.html?story=reddragon), levels 9-12 ----
  {
    key: "ash-slopes",
    name: "🌋 The Ash Slopes",
    about: "Black ash slopes of a volcano, cracked with glowing lava veins.",
    level: "The Red Dragon's Return, scene 1",
    ground: "stone",
    time: "dusk",
    fog: false,
    light: [["bright", 5, 3, 2, 1], ["bright", 12, 5, 3, 1], ["bright", 16, 1, 2, 1]],
    monsters: {},
    rows: [
      "####...:......#.....",
      "##.....:..:.........",
      "#..:........::......",
      "S.....::..........##",
      "#........:.....:..##",
      "##...:.......::...##",
      "###.......:......###",
      "####################"
    ]
  },
  {
    key: "giant-forge",
    name: "⚒️ The Fire Giant's Forge",
    about: "A forge the size of a castle over a river of lava, with anvils as big as houses.",
    level: "The Red Dragon's Return, scene 2",
    ground: "stone",
    fog: false,
    light: [["bright", 0, 0, 20, 8]],
    monsters: {},
    rows: [
      "####################",
      "#..##.....~~.....###",
      "#.........~~.......#",
      "S.........~~.......#",
      "#....##...~~...##..#",
      "#.........~~.......#",
      "#..##.....~~.......#",
      "####################"
    ]
  },
  {
    key: "dragon-caldera",
    name: "🐉 The Dragon's Caldera",
    about: "A lava lake in a volcano's crater, around an island of melted gold.",
    level: "The Red Dragon's Return, scene 3",
    ground: "stone",
    fog: false,
    light: [["dim", 0, 0, 20, 8], ["bright", 3, 1, 14, 6]],
    monsters: {},
    rows: [
      "####################",
      "#..#....~~~~....#..#",
      "#.....~~~..~~~.....#",
      "S....~~......~~....#",
      "#....~~......~~....#",
      "#.....~~~..~~~.....#",
      "#..#....~~~~....#..#",
      "####################"
    ]
  },
  // ---- Maps for "The Cloud Giant's Castle" (adventure.html?story=cloudcastle), levels 9-12 ----
  {
    key: "sky-road",
    name: "🌤️ The Sky Road",
    about: "A spiralling road of solid cloud, a mile above the ground.",
    level: "The Cloud Giant's Castle, scene 1",
    ground: "sand",
    fog: false,
    light: [],
    monsters: {},
    rows: [
      "~~~~~~~~~~~~~~~~~~~~",
      "~~~~......~~~~~....~",
      "~~...........~~....~",
      "S.......:..........~",
      "~~................~~",
      "~~~....:.....~~..~~~",
      "~~~~~~.....~~~~~~~~~",
      "~~~~~~~~~~~~~~~~~~~~"
    ]
  },
  {
    key: "castle-gate",
    name: "🏰 The Castle Gate",
    about: "A forty-foot marble gate lined with glass jars of bottled storms.",
    level: "The Cloud Giant's Castle, scene 2",
    ground: "stone",
    fog: false,
    light: [],
    monsters: {},
    rows: [
      "####################",
      "#T.T.T.T....T.T.T.T#",
      "#..................#",
      "S..................#",
      "#..................#",
      "#..................#",
      "#T.T.T.T....T.T.T.T#",
      "########....########"
    ]
  },
  {
    key: "storm-hall",
    name: "⛈️ The Storm Hall",
    about: "A great hall open to the sky, with a humming storm machine of silver pipes.",
    level: "The Cloud Giant's Castle, scene 3",
    ground: "stone",
    fog: false,
    light: [["dim", 0, 0, 20, 8]],
    monsters: {},
    rows: [
      "~~~~~~~~~~~~~~~~~~~~",
      "~..................~",
      "~.......####.......~",
      "S.......#..#.......~",
      "~.......####.......~",
      "~..................~",
      "~..................~",
      "~~~~~~~~~~~~~~~~~~~~"
    ]
  },
  // ---- Maps for "The Vampire Count of Ravenmoor" (adventure.html?story=vampire), levels 9-12 ----
  {
    key: "raven-village",
    name: "🏚️ Ravenmoor Village",
    about: "A village of crooked, shuttered houses around a green, with a church at one end.",
    level: "The Vampire Count of Ravenmoor, scene 1",
    ground: "grass",
    time: "night",
    fog: false,
    light: [["bright", 3, 1, 1, 1], ["bright", 9, 6, 1, 1], ["bright", 15, 1, 1, 1]],
    monsters: {},
    rows: [
      "TT###..TT...###..TTT",
      "T.###.......###....T",
      "T..................T",
      "S.......:..........#",
      "T..........:.......#",
      "T.###.......###....T",
      "T.###..T....###..T.T",
      "TTTTTTTTTTTTTTTTTTTT"
    ]
  },
  {
    key: "castle-crypt",
    name: "⚰️ The Castle Crypt",
    about: "Rows of stone coffins under the castle, around the Count's black coffin.",
    level: "The Vampire Count of Ravenmoor, scene 2",
    ground: "stone",
    fog: true,
    light: [["black", 0, 0, 20, 8]],
    monsters: {},
    rows: [
      "####################",
      "#.T.T.T.T..T.T.T.T.#",
      "#..................#",
      "S........TT........#",
      "#........TT........#",
      "#..................#",
      "#.T.T.T.T..T.T.T.T.#",
      "####################"
    ]
  },
  {
    key: "throne-of-night",
    name: "🦇 The Throne of Night",
    about: "A tower throne room with tall windows over the valley and cold blue candles.",
    level: "The Vampire Count of Ravenmoor, scene 3",
    ground: "stone",
    time: "night",
    fog: false,
    light: [["dark", 0, 0, 20, 8], ["dim", 6, 2, 8, 4], ["bright", 9, 3, 2, 2]],
    monsters: {},
    rows: [
      "#..##..##..##..##..#",
      "#..................#",
      "#...T..........T...#",
      "S..................#",
      "#..................#",
      "#...T..........T...#",
      "#..................#",
      "####################"
    ]
  },
  // ---- Maps for "The Drowned Cathedral" (adventure.html?story=cathedral), levels 6-8 ----
  {
    key: "tide-flats",
    name: "🏖️ The Tide Flats",
    about: "A mile of wet sand at the lowest tide, cut by channels and tidal pools.",
    level: "The Drowned Cathedral, scene 1",
    ground: "sand",
    fog: false,
    light: [],
    monsters: {},
    rows: [
      "....~~~.......~~~...",
      "...~~~~~.:...~~~~...",
      "S......~~.......~~..",
      "..::....~~~.....~~..",
      "........~~~~..::....",
      "...~~~....~~........",
      "..~~~~~....~~~..:...",
      "...~~~......~~~....."
    ]
  },
  {
    key: "flooded-nave",
    name: "⛪ The Flooded Nave",
    about: "A cathedral nave knee-deep in seawater, lit green through weed-covered windows.",
    level: "The Drowned Cathedral, scene 2",
    ground: "stone",
    fog: false,
    light: [["dim", 0, 0, 20, 8]],
    monsters: {},
    rows: [
      "####################",
      "#..................#",
      "#.TT.TT.TT..TT.TT..#",
      "S........~~........#",
      "#........~~........#",
      "#.TT.TT.TT..TT.TT..#",
      "#..................#",
      "####################"
    ]
  },
  {
    key: "bell-tower",
    name: "🔔 The Bell Tower",
    about: "The top of a bell tower open to the sky, with a great bronze bell and the sea far below.",
    level: "The Drowned Cathedral, scene 3",
    ground: "stone",
    fog: false,
    light: [],
    monsters: {},
    rows: [
      "~~~~~~~~~~~~~~~~~~~~",
      "~..................~",
      "~.......#..#.......~",
      "S..................~",
      "~.......#..#.......~",
      "~..................~",
      "~..................~",
      "~~~~~~~~~~~~~~~~~~~~"
    ]
  },
  // ---- Maps for "The Lich-King's Last Spell" (adventure.html?story=lich), levels 13-20 ----
  {
    key: "dead-march",
    name: "💀 The Dead March",
    about: "A muddy road at night, with a silent army of the dead marching along it.",
    level: "The Lich-King's Last Spell, scene 1",
    ground: "grass",
    time: "night",
    fog: false,
    light: [["dim", 0, 0, 20, 8]],
    monsters: {},
    rows: [
      "TTT.....TTTT.....TTT",
      "T..................T",
      "S.....::::::::.....T",
      "......::::::::......",
      "......::::::::......",
      "T.....::::::::.....T",
      "T..................T",
      "TTT.....TTTT.....TTT"
    ]
  },
  {
    key: "bone-vault",
    name: "🦴 The Bone Vault",
    about: "A vault whose walls are built from carved bones, lit by green runes.",
    level: "The Lich-King's Last Spell, scene 2",
    ground: "stone",
    fog: true,
    light: [["black", 0, 0, 20, 8], ["bright", 15, 2, 3, 4]],
    monsters: {},
    rows: [
      "####################",
      "#...##....##....#..#",
      "#..................#",
      "S.....##.....##....#",
      "#.....##.....##....#",
      "#..................#",
      "#...##....##....#..#",
      "####################"
    ]
  },
  {
    key: "lich-throne",
    name: "🌑 The Lich's Tower",
    about: "The top of a ruined tower under a starless sky, around a circle of black fire.",
    level: "The Lich-King's Last Spell, scene 3",
    ground: "stone",
    time: "night",
    fog: false,
    light: [["dim", 0, 0, 20, 8]],
    monsters: {},
    rows: [
      "####################",
      "#..................#",
      "#.......####.......#",
      "S......#....#......#",
      "#......#....#......#",
      "#.......####.......#",
      "#..................#",
      "####################"
    ]
  },
  // ---- Maps for "The Dragon Queen's Hoard" (adventure.html?story=dragonqueen), levels 13-20 ----
  {
    key: "war-camp",
    name: "⛺ The War Camp",
    about: "A fire giant war camp of iron tents, roaring forges and siege engines.",
    level: "The Dragon Queen's Hoard, scene 1",
    ground: "stone",
    time: "dusk",
    fog: false,
    light: [["bright", 0, 0, 20, 8]],
    monsters: {},
    rows: [
      "....##.......##.....",
      "....##...~~..##.....",
      "S........~~.........",
      ".........~~....##...",
      "...##....~~....##...",
      "...##...............",
      ".........:..........",
      "...................."
    ]
  },
  {
    key: "burning-burrows",
    name: "🔥 The Burning Burrows",
    about: "Tunnels melted through the rock, still glowing red, littered with old bones.",
    level: "The Dragon Queen's Hoard, scene 2",
    ground: "stone",
    fog: true,
    light: [["dim", 0, 0, 20, 8], ["bright", 5, 3, 2, 1], ["bright", 13, 5, 2, 1]],
    monsters: {},
    rows: [
      "####################",
      "S.....###......#####",
      "#.....###..........#",
      "#..........###.....#",
      "###........###.....#",
      "#.....:............#",
      "#...####.....:.....#",
      "####################"
    ]
  },
  {
    key: "queen-throne",
    name: "👑 The Dragon Queen's Hoard",
    about: "A cavern as big as a cathedral, full of hills of gold around a lava pool.",
    level: "The Dragon Queen's Hoard, scene 3",
    ground: "stone",
    fog: false,
    light: [["bright", 0, 0, 20, 8]],
    monsters: {},
    rows: [
      "####################",
      "#.TT.....~~.....TT.#",
      "#.......~~~~.......#",
      "S..T....~~~~....T..#",
      "#.......~~~~.......#",
      "#.TT.....~~.....TT.#",
      "#..................#",
      "####################"
    ]
  }
];

// =====================================================================
// SOLO DUNGEONS: made for ONE hero (Solo Adventures page). minLevel / maxLevel: the
// hero levels each one is made for (levels 1–2 first, then stronger ones up to level 10).
// Each fight is ONE monster, at or under the rules' "Low" XP budget for one hero of
// that level (level 1: 50 XP; level 5: 500 XP; level 9: 1,300 XP; a boss can be a bit more). The rooms are apart so you meet one fight at a time, and
// "+" is a Potion of Healing (2d4 + 2 HP), "*" a Potion of Greater Healing (4d4 + 4) and
// "%" a Potion of Superior Healing (8d4 + 8). Drinking one is a Bonus Action.
// Between fights you can take a Short Rest and spend Hit Dice to heal.
// =====================================================================
const SOLO_MAPS = [
  {
    key: "rat-cellar", name: "🐀 The Rat Cellar", ground: "stone", fog: true, minLevel: 1, maxLevel: 1,
    about: "Rats in the inn's cellar: lots of small fights, and a whole swarm behind the barrels.",
    level: "Level 1, one hero",
    monsters: { r: "Giant Rat", R: "Swarm of Rats" },
    rows: [
      "################",
      "#S..#.....r.#..#",
      "#...#.......#..#",
      "#..+..........R#",
      "#...#.......#..#",
      "##.##########.##",
      "#.....#........#",
      "#.r...#..~~.+..#",
      "#.....+..~~..r.#",
      "################"
    ]
  },
  {
    key: "quiet-tomb", name: "🦴 The Quiet Tomb", ground: "stone", fog: true, minLevel: 1, maxLevel: 2,
    about: "A small family tomb where the dead have started to wander. Zombies are tough, but easy to hit.",
    level: "Level 1–2, one hero",
    monsters: { z: "Zombie", r: "Giant Rat" },
    rows: [
      "################",
      "#S.....#.....z.#",
      "#......#.......#",
      "#...+..........#",
      "#......#.......#",
      "####.#######.###",
      "#.r....#.......#",
      "#......+....z..#",
      "#......#.......#",
      "################"
    ]
  },
  {
    key: "wolf-den", name: "🐺 The Wolf Den", ground: "grass", fog: false, minLevel: 1, maxLevel: 2,
    about: "A wooded valley where wild animals have been scaring the sheep.",
    level: "Level 1–2, one hero",
    monsters: { w: "Wolf", b: "Giant Badger", m: "Mastiff" },
    rows: [
      "TTTTTTTTTTTTTTTTTT",
      "TS.....TTT.......T",
      "T......TTT...m...T",
      "T..+...TTT.......T",
      "T................T",
      "TTTTT..TTTTTTT..TT",
      "TTTTT..TTTTTTT..TT",
      "T......TT........T",
      "T..w...TT.....b..T",
      "T.........+......T",
      "T......TT........T",
      "TTTTTTTTTTTTTTTTTT"
    ]
  },
  {
    key: "goblin-lookout", name: "👺 The Goblin Lookout", ground: "stone", fog: true, minLevel: 1, maxLevel: 2,
    about: "A few goblins guard an old watch post. Their leader has a bow.",
    level: "Level 1–2, one hero",
    monsters: { g: "Goblin Minion", G: "Goblin Warrior" },
    rows: [
      "################",
      "#S...#.....g...#",
      "#....#.........#",
      "#..+.....:.....#",
      "#....#.........#",
      "###.######.#####",
      "#....#.....G...#",
      "#.g..+.........#",
      "#....#....:....#",
      "################"
    ]
  },
  {
    key: "cultist-hideout", name: "🕯️ The Cultist Hideout", ground: "stone", fog: true, minLevel: 2, maxLevel: 2,
    about: "A hooded cultist, a giant centipede, and a priest who throws radiant fire.",
    level: "Level 2, one hero",
    monsters: { c: "Cultist", C: "Giant Centipede", p: "Priest Acolyte" },
    rows: [
      "################",
      "#S..#......c...#",
      "#...#..........#",
      "#.+.....:......#",
      "#...#..........#",
      "##.#####.#######",
      "#.....#........#",
      "#..C..+...p....#",
      "#.....#........#",
      "################"
    ]
  },
  {
    key: "spider-woods", name: "🕸️ The Spider Woods", ground: "grass", fog: true, minLevel: 3, maxLevel: 4,
    about: "A dark wood at night, where a giant wasp, a worg and a huge spider hunt.",
    level: "Level 3–4, one hero",
    monsters: { a: "Giant Wasp", W: "Worg", P: "Giant Spider" },
    rows: [
      "TTTTTTTTTTTTTTTTTTTT",
      "TS.....TTTT........T",
      "T......TTTT...a....T",
      "T..+...TTTT........T",
      "T..................T",
      "T..................T",
      "TTTTTT..TTTTTTT..TTT",
      "TTTTTT..TTTTTTT..TTT",
      "T...........TT.....T",
      "T..W........TT...P.T",
      "T......+...........T",
      "T..............TT..T",
      "TTTTTTTTTTTTTTTTTTTT"
    ]
  },
  {
    key: "bandit-fort", name: "🏚️ The Bandit Fort", ground: "stone", fog: true, minLevel: 4, maxLevel: 5,
    about: "Bandits hold an old fort: a bruiser, a scout with a longbow, and their bugbear boss.",
    level: "Level 4–5, one hero",
    monsters: { t: "Tough", s: "Scout", B: "Bugbear Warrior" },
    rows: [
      "####################",
      "#S...#.......#.....#",
      "#....#...t...#..s..#",
      "#.+.........:#.....#",
      "#....#.......#.....#",
      "###.#####..#####.###",
      "#.......#.........##",
      "#...+...#....B....##",
      "#...............:.##",
      "#.......#.........##",
      "#.......#.........##",
      "####################"
    ]
  },
  {
    key: "ghoul-crypt", name: "💀 The Ghoul Crypt", ground: "stone", fog: true, minLevel: 5, maxLevel: 6,
    about: "Hungry undead: a ghoul, a cold specter, and a ghast that smells of the grave.",
    level: "Level 5–6, one hero",
    monsters: { g: "Ghoul", p: "Specter", G: "Ghast" },
    rows: [
      "####################",
      "#S.....#......g....#",
      "#......#...........#",
      "#..*.........:.....#",
      "#......#...........#",
      "####.#######.#######",
      "#.p....#..........##",
      "#......*.....G....##",
      "#......#..........##",
      "####################"
    ]
  },
  {
    key: "owlbear-hollow", name: "🦉 The Owlbear Hollow", ground: "grass", fog: true, minLevel: 6, maxLevel: 7,
    about: "A wild valley at dusk, with a dire wolf, a giant boar, and an owlbear's nest.",
    level: "Level 6–7, one hero",
    monsters: { d: "Dire Wolf", b: "Giant Boar", O: "Owlbear" },
    rows: [
      "TTTTTTTTTTTTTTTTTTTTTT",
      "TS......TTTT.........T",
      "T.......TTTT....d....T",
      "T..*....TTTT.........T",
      "T....................T",
      "T....................T",
      "TTTTTT...TTTTTTTT...TT",
      "TTTTTT...TTTTTTTT...TT",
      "T..........TTT.......T",
      "T..b.......TTT.......T",
      "T..........*.....O...T",
      "T....................T",
      "TTTTTTTTTTTTTTTTTTTTTT"
    ]
  },
  {
    key: "hellhound-forge", name: "🔥 The Hell Hound Forge", ground: "stone", fog: true, minLevel: 7, maxLevel: 8,
    about: "An old forge: a stone gargoyle, a minotaur in the great hall, and a fire-breathing hound by the furnace.",
    level: "Level 7–8, one hero",
    monsters: { G: "Gargoyle", h: "Hell Hound", M: "Minotaur of Baphomet" },
    rows: [
      "######################",
      "#S....#.......#......#",
      "#.....#...G...#...h..#",
      "#..*..........#......#",
      "#.............#......#",
      "#######..######..#####",
      "#....................#",
      "#..M.................#",
      "#.............*......#",
      "#....................#",
      "######################"
    ]
  },
  {
    key: "troll-river", name: "🌊 The Giant's River", ground: "grass", fog: true, minLevel: 9, maxLevel: 10,
    about: "Cross the river by moonlight, past an ogre and a winter wolf, to the two-headed ettin who rules the far bank.",
    level: "Level 9–10, one hero",
    monsters: { o: "Ogre", w: "Winter Wolf", R: "Ettin" },
    rows: [
      "TTTTTTTTTTTTTTTTTTTTTT",
      "TS.......~~~~.......TT",
      "T........~~~~...o...TT",
      "T..%.....~~~~.......TT",
      "T........~~~~TTTTTTTTT",
      "T...TT..............TT",
      "T...TT..............TT",
      "T........~~~~TTTTTTTTT",
      "T..w.....~~~~....R..TT",
      "T........~~~~.......TT",
      "T....%...~~~~.......TT",
      "TTTTTTTTTTTTTTTTTTTTTT"
    ]
  },
  // More solo dungeons (2026-11-30)
  {
    key: "snake-temple", name: "🐍 The Snake Temple", ground: "stone", fog: true, minLevel: 3, maxLevel: 3,
    about: "A jungle temple full of snakes, with a giant constrictor coiled around the altar.",
    level: "Level 3, one hero",
    monsters: { s: "Giant Venomous Snake", v: "Venomous Snake", C: "Giant Constrictor Snake" },
    light: [["dim", 1, 1, 18, 10], ["bright", 13, 6, 5, 3]],
    rows: [
      "####################",
      "#S...#.....s.#.....#",
      "#....#.......#..v..#",
      "#.+....:.....#.....#",
      "#....#.......#..v..#",
      "###.####...######.##",
      "#.......#.........##",
      "#..s....#...:.....##",
      "#.......#....C..+.##",
      "#...:.............##",
      "#.......#.........##",
      "####################"
    ]
  },
  {
    key: "werewolf-woods", name: "🌕 The Werewolf Woods", ground: "grass", fog: true, minLevel: 4, maxLevel: 5,
    about: "A moonlit forest where a wolf pack runs with something much worse.",
    level: "Level 4–5, one hero",
    monsters: { w: "Wolf", d: "Dire Wolf", W: "Werewolf" },
    light: [["dim", 0, 0, 20, 12], ["bright", 14, 7, 4, 3]],
    rows: [
      "TTTTTTTTTTTTTTTTTTTT",
      "TS....T.......T....T",
      "T..........w.......T",
      "T.+..T....T....w...T",
      "T.......:.....T....T",
      "TTT.TTTTT..TTTTT.TTT",
      "T....T.........T...T",
      "T..d.......:.......T",
      "T......T.....W...+.T",
      "T..:.........T.....T",
      "T....T.............T",
      "TTTTTTTTTTTTTTTTTTTT"
    ]
  },
  {
    key: "mummy-pyramid", name: "🔺 The Mummy's Pyramid", ground: "sand", fog: true, minLevel: 5, maxLevel: 6,
    about: "Dusty halls under the desert, skeleton guards, and a mummy who wakes when you touch the gold.",
    level: "Level 5–6, one hero",
    monsters: { k: "Skeleton", z: "Zombie", g: "Ghoul", M: "Mummy" },
    light: [["dim", 1, 1, 18, 10], ["dark", 13, 6, 6, 5]],
    rows: [
      "####################",
      "#S...#...k...#.....#",
      "#....#.......#..g..#",
      "#.+.....:..........#",
      "#....#...k...#..z..#",
      "###.##########.#####",
      "#.......#..........#",
      "#..z....#...:....M.#",
      "#.......#..........#",
      "#..g.........%.....#",
      "#.......#..........#",
      "####################"
    ]
  },
  {
    key: "wyvern-peak", name: "🐲 Wyvern Peak", ground: "stone", fog: false, minLevel: 8, maxLevel: 9,
    about: "Climb a windy peak past harpies and gargoyles to the wyvern's nest.",
    level: "Level 8–9, one hero",
    monsters: { h: "Harpy", g: "Gargoyle", W: "Wyvern" },
    light: [["bright", 12, 1, 7, 4]],
    rows: [
      "####################",
      "###.....h.....:..###",
      "##......#.........##",
      "#..S...###...W....##",
      "#.......#.........##",
      "#..%...........:...#",
      "##....g....###.....#",
      "###.......#####..h.#",
      "####.......###...%##",
      "####################"
    ]
  },
  {
    key: "vampire-crypt", name: "🧛 The Vampire's Crypt", ground: "stone", fog: true, minLevel: 10, maxLevel: 10,
    about: "A noble family's crypt, where wights stand guard and a vampire spawn waits in the dark.",
    level: "Level 10, one hero",
    monsters: { w: "Wight", s: "Shadow", V: "Vampire Spawn" },
    light: [["dark", 1, 1, 18, 10], ["dim", 1, 1, 5, 4]],
    rows: [
      "####################",
      "#S...#.....s.#.....#",
      "#....#.......#..w..#",
      "#.%....:...........#",
      "#....#...s...#.....#",
      "###.#####.####.#####",
      "#.......#..........#",
      "#..w....#...:...V..#",
      "#..........:.......#",
      "#...%...#.......%..#",
      "#.......#..........#",
      "####################"
    ]
  },
  // Auto mode, 30 November 2026
  {
    key: "kobold-warren", name: "🥐 The Kobold Warren", ground: "stone", fog: true, minLevel: 1, maxLevel: 1,
    about: "Twisty kobold tunnels that smell of stolen bread, with a tiny dragon at the end.",
    level: "Level 1, one hero",
    monsters: { k: "Kobold Warrior", r: "Giant Rat", P: "Pseudodragon" },
    light: [["dark", 1, 1, 18, 8], ["dim", 1, 1, 4, 3], ["bright", 15, 6, 4, 3]],
    rows: [
      "####################",
      "#S...#......r......#",
      "#....#..####...k...#",
      "#..+....####.......#",
      "###.#####.....######",
      "#.........:...#....#",
      "#..k...####...#..P.#",
      "#......####.......+#",
      "#...:..............#",
      "####################"
    ]
  },
  {
    key: "owlbear-wood", name: "🦉 The Owlbear Wood", ground: "grass", fog: true, minLevel: 3, maxLevel: 3,
    about: "A dark wood where an owlbear hunts and wolves follow it for scraps.",
    level: "Level 3, one hero",
    monsters: { w: "Wolf", O: "Owlbear" },
    time: "dusk",
    light: [["dim", 0, 0, 20, 10]],
    rows: [
      "TTTTTTTTTTTTTTTTTTTT",
      "TS....T.....T....TTT",
      "T..+.....w.......T.T",
      "T....TT.....TT.....T",
      "TT.......:.........T",
      "T......TTT.........T",
      "T......TTT.........T",
      "T.T..........TT..O.T",
      "T.....:.....TT...*.T",
      "TTTTTTTTTTTTTTTTTTTT"
    ]
  },
  {
    key: "ettin-cave", name: "👹 The Ettin's Cave", ground: "stone", fog: true, minLevel: 6, maxLevel: 6,
    about: "A two-headed giant's cave, full of bones and arguing.",
    level: "Level 6, one hero",
    monsters: { E: "Ettin", d: "Dire Wolf" },
    light: [["dark", 1, 1, 18, 8], ["dim", 14, 5, 5, 4]],
    rows: [
      "####################",
      "#S....#.......######",
      "#..+..#..:.........#",
      "#.........###..d...#",
      "###..:....###......#",
      "#.....##.......:...#",
      "#..*..##........E..#",
      "#..........:.......#",
      "#...:..............#",
      "####################"
    ]
  },
  {
    key: "medusa-lair", name: "🗿 The Medusa's Garden", ground: "grass", fog: true, minLevel: 8, maxLevel: 8,
    about: "A ruined garden full of statues of heroes who looked the wrong way.",
    level: "Level 8, one hero",
    monsters: { M: "Medusa", c: "Cockatrice" },
    time: "dusk",
    light: [["dim", 0, 0, 20, 10]],
    rows: [
      "TTTTTTTTTTTTTTTTTTTT",
      "TS..T....T....T....T",
      "T..+...........c...T",
      "T....T....T........T",
      "T.......:.....T....T",
      "TT..T.........:..T.T",
      "T......T...........T",
      "T..%......T....M...T",
      "T....:.........T...T",
      "TTTTTTTTTTTTTTTTTTTT"
    ]
  },
  {
    key: "fire-giant-solo", name: "⚒️ The Fire Giant's Forge", ground: "stone", fog: true, minLevel: 12, maxLevel: 12,
    about: "A fire giant smith's forge inside a volcano, over a river of lava.",
    level: "Level 12, one hero",
    monsters: { F: "Fire Giant" },
    light: [["bright", 0, 0, 20, 10]],
    rows: [
      "####################",
      "#S.....~~......##..#",
      "#..%...~~..........#",
      "#......~~..........#",
      "##.....~~......##..#",
      "#..........:.......#",
      "#..##..~~..........#",
      "#......~~......F...#",
      "#..%...~~..........#",
      "####################"
    ]
  }
];

// Turn a drawn map into its parts (used by the Solo Adventures page):
// { cols, rows, ground, terrain: { "x,y": "wall" ... }, start: { x, y }, monsters: [{ name, x, y }], potions: [{ x, y }] }
const MAP_LETTER_TERRAIN = { "#": "wall", "T": "tree", ":": "rubble", "~": "water" };
const POTION_LETTERS = { "+": "healing", "*": "greater", "%": "superior" };
// The "light" boxes of a drawn map as squares: { "x,y": "dim" | "dark" | "bright" }
function premadeLightSquares(preset) {
  const squares = {};
  for (const box of preset.light || []) {
    const [kind, x0, y0, w, h] = box;
    if (!["dim", "dark", "black", "bright"].includes(kind)) continue;
    for (let y = y0; y < y0 + h && y < preset.rows.length; y++) {
      for (let x = x0; x < x0 + w && x < preset.rows[y].length; x++) {
        if (preset.rows[y][x] !== "#") squares[x + "," + y] = kind;
      }
    }
  }
  return squares;
}

function parsePremade(preset) {
  const result = { cols: preset.rows[0].length, rows: preset.rows.length, ground: preset.ground,
                   terrain: {}, light: premadeLightSquares(preset), time: preset.time || "day", start: null, monsters: [], potions: [] };
  preset.rows.forEach(function (row, y) {
    for (let x = 0; x < row.length; x++) {
      const letter = row[x];
      if (MAP_LETTER_TERRAIN[letter]) result.terrain[x + "," + y] = MAP_LETTER_TERRAIN[letter];
      else if (letter === "S") { if (!result.start) result.start = { x: x, y: y }; }
      else if (POTION_LETTERS[letter]) result.potions.push({ x: x, y: y, kind: POTION_LETTERS[letter] });
      else if (preset.monsters[letter]) result.monsters.push({ name: preset.monsters[letter], x: x, y: y });
    }
  });
  result.start = result.start || { x: 1, y: 1 };
  return result;
}
