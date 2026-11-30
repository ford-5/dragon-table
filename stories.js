// =====================================================================
// STORY ADVENTURES FOR ONE PLAYER (Solo Adventures → 📖 Story adventures)
// The four starter adventures, rewritten as "choose what to do" stories.
// Each scene ("node") is read aloud, then the player picks a choice:
//
//   { text, go: "nodeName" }                         just go there
//   { text, check: "Stealth", dc: 12, pass, fail }  roll d20 + the hero's skill bonus
//   { text, check: "save:wis", dc: 12, pass, fail } a saving throw instead (str dex con int wis cha)
//   { text, fight: { map, monsters: [[name, count]] }, win }   a real solo battle on that map
//   tick: true    (on a check) a failure ticks the story's clock
//
// A node can also have:
//   tick: true       arriving ticks the clock (Under the Black Sun's eclipse clock)
//   gain: { gp, items: [...] }   given to the hero the first time they arrive
//   ifClockFull: "nodeName"      go there instead if the clock is full
// A story's clock: { max, label, full: "what it says when it's full" }
//   end: true        the story is over
//
// The stories are original to Dragon Table. Monsters and rules: SRD 5.2.1.
// Fights are sized for ONE hero of level 1 to 2 (Easy mode doubles the hero's HP),
// or level 3 to 5 for stories with minLevel: 3, level 6 to 8 for minLevel: 6, level 9 to 12 for minLevel: 9.
// =====================================================================
const STORY_ADVENTURES = {
  // -------------------------------------------------------------------
  bell: {
    title: "🔔 The Sunken Bell",
    about: "Goblins stole the village bell, and the dead are stirring. Get it back.",
    start: "start",
    nodes: {
      start: {
        scene: "Mossbrook in the fog",
        text: "Thick fog hangs over the village of Mossbrook like wet wool. A dog howls somewhere you can't see. Something is wrong: for the first morning in a hundred years, the great bronze bell called Old Marrow didn't ring. In the market square a woman in a muddy coat waves you over. \"Please,\" she says. \"You look like someone who can help.\"",
        choices: [
          { text: "Ask her what happened", go: "mayor" },
          { text: "Look around the square for clues", check: "Investigation", dc: 10, pass: "clues", fail: "mayor" }
        ]
      },
      clues: {
        scene: "Small muddy footprints",
        text: "By the empty bell tower you find dozens of small, muddy footprints, too small for people, and deep grooves where something very heavy was dragged away. They lead upriver, toward the old chapel. Then the woman catches up with you: she's Mayor Odette Quill.",
        choices: [{ text: "Listen to the mayor", go: "mayor" }]
      },
      mayor: {
        scene: "Mayor Odette Quill",
        text: "\"Goblins stole the bell three nights ago,\" Mayor Odette says. \"Its ring kept the dead asleep in the crypt under the riverside chapel. Since it went quiet, something has been knocking from inside the graveyard hill.\" Young Tam, the bell-ringer, wipes his red eyes. \"Bring it back,\" the mayor says, \"and the town will pay you well.\"",
        choices: [{ text: "Head for the old chapel", go: "chapel" }]
      },
      chapel: {
        scene: "The riverside chapel",
        text: "The old chapel leans over the river, its roof full of holes. Inside, the pews are chewed to splinters, and the floor is moving: giant rats, as big as dogs, are nesting everywhere. Behind the altar you can see a trapdoor leading down.",
        choices: [
          { text: "Sneak past the rats", check: "Stealth", dc: 12, pass: "trapdoor", fail: "ratsWake" },
          { text: "Throw them your lunch to distract them", check: "Animal Handling", dc: 10, pass: "trapdoor", fail: "ratsWake" },
          { text: "Charge in and fight!", fight: { monsters: [["Giant Rat", 3]] }, win: "trapdoor" }
        ]
      },
      ratsWake: {
        scene: "Squeak!",
        text: "A board creaks under your foot. Every rat in the chapel turns at once, whiskers twitching, and three of the biggest come scuttling straight at you.",
        choices: [{ text: "Fight the rats", fight: { monsters: [["Giant Rat", 3]] }, win: "trapdoor" }]
      },
      trapdoor: {
        scene: "Down into the crypt",
        text: "The trapdoor opens onto stone steps slick with river water. At the bottom, a long crypt stretches into the dark. Stone coffins line the walls, and their lids are pushed aside. Somewhere ahead, bones rattle against stone. Two skeletons turn their empty eyes toward your light.",
        gain: { gp: 5 },
        choices: [
          { text: "Hum the bell's old tune to calm them", check: "Performance", dc: 13, pass: "calmDead", fail: "deadFight" },
          { text: "Remember what calms the dead", check: "Religion", dc: 12, pass: "calmDead", fail: "deadFight" },
          { text: "Fight your way through", go: "deadFight" }
        ]
      },
      calmDead: {
        scene: "Back to sleep",
        text: "The skeletons stop. Slowly, almost gently, they climb back into their coffins and lie still. At the far end of the crypt a rough tunnel has been dug through the wall. You can hear goblins arguing on the other side. (You also found 5 gold pieces on the steps.)",
        choices: [{ text: "Creep down the tunnel", go: "hoard" }]
      },
      deadFight: {
        scene: "The restless dead",
        text: "The skeletons lurch toward you, swords raised.",
        choices: [{ text: "Fight the skeletons", fight: { map: "crypt", monsters: [["Skeleton", 2]] }, win: "afterDead" }]
      },
      afterDead: {
        scene: "Quiet again",
        text: "The last skeleton clatters to the floor in a heap. At the far end of the crypt a rough tunnel has been dug through the wall, and on the other side goblins are arguing loudly. (You also found 5 gold pieces on the steps.)",
        choices: [{ text: "Creep down the tunnel", go: "hoard" }]
      },
      hoard: {
        scene: "Snagtooth's hoard",
        text: "The tunnel opens into a cave lit by a smoky fire. Old Marrow, the great bronze bell, hangs from a crossbeam, and goblins are bashing it with picks. On a pile of crates, wearing a stolen mayor's chain that's far too big for him, sits a goblin with one enormous tooth. \"Intruder!\" he squeals. \"Get them!\"",
        choices: [
          { text: "\"Wait! Let's make a deal.\"", check: "Persuasion", dc: 15, pass: "deal", fail: "bossFight" },
          { text: "\"Run, goblins! The town guard is right behind me!\"", check: "Intimidation", dc: 14, pass: "deal", fail: "bossFight" },
          { text: "Draw your weapon!", go: "bossFight" }
        ]
      },
      bossFight: {
        scene: "Get them!",
        text: "Snagtooth jumps off his crates, and his goblins rush forward.",
        choices: [{ text: "Fight Snagtooth's gang", fight: { map: "goblin-cave", monsters: [["Goblin Boss", 1], ["Goblin Minion", 2]] }, win: "won" }]
      },
      deal: {
        scene: "A goblin bargain",
        text: "Snagtooth scratches his huge tooth and thinks hard. \"Fine! Keep your noisy bell,\" he grumbles, tossing you a small sack of coins. \"Somebody with a black sun paid us to take it, and they didn't pay enough.\" The goblins scurry off into the dark.",
        gain: { gp: 30 },
        choices: [{ text: "Bring the bell home", go: "ending" }]
      },
      won: {
        scene: "Victory in the cave",
        text: "Snagtooth flees squealing into the tunnels. In his hoard you find sacks of coins, the mayor's chain, and a note with a black sun drawn on it: \"Bring the bell. We'll pay double.\"",
        gain: { gp: 60 },
        choices: [{ text: "Bring the bell home", go: "ending" }]
      },
      ending: {
        scene: "The bell rings again",
        text: "When Old Marrow is hauled back to the chapel and rung, a deep, warm note rolls out over the village, and the fog begins to thin. Under the hill the old bones settle with a sigh. Tam is laughing and crying at the same time, and Mayor Odette presses a heavy purse into your hands. You did it!",
        gain: { gp: 60 },
        end: true
      }
    }
  },

  // -------------------------------------------------------------------
  lantern: {
    title: "🏮 The Thornwood Lantern",
    about: "The great lantern on the hill went dark. Wolves, a spooky mill, and kobold thieves.",
    start: "start",
    nodes: {
      start: {
        scene: "The Thornwood road",
        text: "The road to the village of Bramblewick winds through the Thornwood, and the trees press close on both sides. The sun is going down. On the hill ahead you can see the great iron lantern standing dark against the sky. Then, from the shadows between the trunks, comes a long, low howl, and another answers it from behind you.",
        choices: [
          { text: "Watch the trees for glowing eyes", check: "Perception", dc: 12, pass: "wolvesSeen", fail: "wolves" },
          { text: "Try to calm the wolves", check: "Animal Handling", dc: 14, pass: "wolvesCalm", fail: "wolves" },
          { text: "Run for the village!", check: "Athletics", dc: 13, pass: "village", fail: "wolves" }
        ]
      },
      wolvesSeen: {
        scene: "Ready for them",
        text: "You spot two pairs of green eyes in the bushes before they spring. You're ready: no wolf will surprise you tonight.",
        choices: [{ text: "Fight the wolves", fight: { map: "thornwood-road", monsters: [["Wolf", 2]] }, win: "village" }]
      },
      wolvesCalm: {
        scene: "Easy, now",
        text: "You crouch low, speak softly, and don't look them in the eye. The biggest wolf sniffs the air, huffs, and slinks off into the trees, and the other follows. That was close.",
        choices: [{ text: "Walk on to the village", go: "village" }]
      },
      wolves: {
        scene: "The pack attacks",
        text: "Two grey wolves burst out of the trees, snarling, and circle you.",
        choices: [{ text: "Fight the wolves", fight: { map: "thornwood-road", monsters: [["Wolf", 2]] }, win: "village" }]
      },
      village: {
        scene: "Bramblewick",
        text: "Bramblewick is a huddle of thatched cottages, every window shuttered. A tiny old woman with a huge walking stick meets you at the well: Elder Mags Fenn. \"The lantern's dark, the wolves are bold, and something in the old mill is drinking our goats dry,\" she says. \"Kobolds stole the lantern's glowing heart-stone. Their tracks lead past the mill and up to the old kiln. Bring it back.\"",
        choices: [{ text: "Take the path past the mill", go: "mill" }]
      },
      mill: {
        scene: "The old mill",
        text: "The path runs past an abandoned watermill. Its wheel creaks in the stream, and dried-up goats lie by the door. From the rafters inside comes a thin, hungry buzzing.",
        choices: [
          { text: "Look closely at the dead goats", check: "Investigation", dc: 10, pass: "goatClue", fail: "stirges" },
          { text: "Sneak past the mill", check: "Stealth", dc: 13, pass: "kiln", fail: "stirges" },
          { text: "Go in and clear it out", go: "stirges" }
        ]
      },
      goatClue: {
        scene: "Tiny bite marks",
        text: "Tiny puncture marks: something with a long, sharp beak drank their blood. Creatures like that hate fire. You light a torch before you step inside, and that gives you an edge.",
        choices: [{ text: "Step into the mill", fight: { map: "old-mill", monsters: [["Stirge", 2]] }, win: "millDone" }]
      },
      stirges: {
        scene: "Stirges!",
        text: "Leathery shapes drop from the rafters: stirges, like bats with mosquito beaks, and they're thirsty.",
        choices: [{ text: "Fight the stirges", fight: { map: "old-mill", monsters: [["Stirge", 3]] }, win: "millDone" }]
      },
      millDone: {
        scene: "The miller's strongbox",
        text: "The mill is quiet. Under a loose floorboard you find the old miller's strongbox with 12 gold pieces inside.",
        gain: { gp: 12 },
        choices: [{ text: "Climb the hill to the kiln", go: "kiln" }]
      },
      kiln: {
        scene: "The kobold kiln",
        text: "The old brick kiln squats at the top of the hill like a sleeping beast. Low clay tunnels dig into the hillside around it. From inside you hear yapping voices, the clink of tools, and a man's bored voice: \"Faster. The cart leaves at dawn.\"",
        choices: [
          { text: "Check the tunnel for traps", check: "Perception", dc: 13, pass: "kilnSneak", fail: "pit" },
          { text: "Offer the kobolds something shinier", check: "Persuasion", dc: 13, pass: "koboldsSwitch", fail: "kilnFight" },
          { text: "Charge in!", go: "kilnFight" }
        ]
      },
      pit: {
        scene: "A hidden pit",
        text: "The straw under your feet gives way! You tumble into a shallow pit full of sharpened sticks, and scramble out scratched and angry. The noise brings everyone running.",
        choices: [{ text: "Fight!", fight: { map: "kobold-kiln", monsters: [["Tough", 1], ["Kobold Warrior", 2]] }, win: "kilnWon" }]
      },
      kilnSneak: {
        scene: "Around the trap",
        text: "You spot a pit hidden under loose straw and step around it. Inside, a big man called Gristle Vane is shouting at a crowd of kobolds loading a glowing stone onto a handcart. He hasn't seen you yet.",
        choices: [{ text: "Attack while they're busy", fight: { map: "kobold-kiln", monsters: [["Tough", 1], ["Kobold Warrior", 2]] }, win: "kilnWon" }]
      },
      koboldsSwitch: {
        scene: "A better deal",
        text: "You jingle your purse at the kobolds. \"He's paying you in BUTTONS?\" you say. The kobolds look at each other, then at Gristle Vane, then drop their tools and run. Only Gristle and one loyal kobold are left.",
        choices: [{ text: "Face Gristle Vane", fight: { map: "kobold-kiln", monsters: [["Tough", 1], ["Kobold Warrior", 1]] }, win: "kilnWon" }]
      },
      kilnFight: {
        scene: "Stop them!",
        text: "Gristle Vane draws a heavy club. \"Get rid of them,\" he snaps, and the kobolds swarm forward.",
        choices: [{ text: "Fight!", fight: { map: "kobold-kiln", monsters: [["Tough", 1], ["Kobold Warrior", 2]] }, win: "kilnWon" }]
      },
      kilnWon: {
        scene: "The heart-stone",
        text: "Gristle Vane gives up. In his purse are 35 gold pieces, and a letter signed with a black sun. The glowing heart-stone sits in the handcart, warm as a loaf of fresh bread.",
        gain: { gp: 35 },
        choices: [{ text: "Carry it up to the lantern", go: "ending" }]
      },
      ending: {
        scene: "The lantern shines",
        text: "As the sky turns grey you set the heart-stone back into the great iron lamp. It flickers, then blazes with warm golden light that spills over the whole valley. Far off in the Thornwood a wolf howls once and goes quiet. Down in Bramblewick, shutters bang open and someone starts to cheer. Elder Mags pays you from the village chest.",
        gain: { gp: 60 },
        end: true
      }
    }
  },

  // -------------------------------------------------------------------
  eclipse: {
    title: "🌑 Under the Black Sun",
    about: "A strange eclipse has stolen a girl's shadow. Save her life before the sun returns.",
    start: "start",
    clock: { max: 6, label: "🌑 Eclipse clock", full: "The eclipse is ending!" },
    nodes: {
      start: {
        scene: "Noon-dark in Dunmere",
        tick: true,
        text: "At noon the sun goes out. A black disc slides across it, ringed with a thin line of white fire, and the market square of Dunmere falls into a strange purple twilight. Your shadow stretches the wrong way, toward the sun instead of away from it. Then someone screams. By the fountain, a big man in a healer's apron is holding a girl whose skin has turned the grey of old ashes. You can see the cobblestones through her hand.",
        choices: [
          { text: "Run over and help", go: "rosa" },
          { text: "Look for what's causing this", check: "Perception", dc: 11, pass: "shadowsSeen", fail: "shadowsAttack", tick: true }
        ]
      },
      rosa: {
        scene: "Rosa Hale",
        text: "\"My daughter, Rosa!\" sobs Healer Bram Hale. Rosa can still whisper. \"Something pulled my shadow up the hill,\" she says, \"like a kite on a string.\" She has no shadow at all, and she's getting fainter.",
        choices: [
          { text: "Examine her", check: "Medicine", dc: 10, pass: "lore", fail: "shadowsAttack" },
          { text: "Remember old stories about eclipses", check: "Arcana", dc: 12, pass: "lore", fail: "shadowsAttack", tick: true }
        ]
      },
      lore: {
        scene: "The black mirror",
        text: "You remember an old story: during an eclipse, a black mirror can catch shadows. If a shadow isn't set free before the sun returns, its owner fades away forever. And now you notice dark shapes sliding across the square against the wind, coming straight for you: shadows that belong to no one.",
        choices: [{ text: "Protect Rosa!", fight: { map: "eclipse-square", monsters: [["Shadow", 1]] }, win: "gorge" }]
      },
      shadowsSeen: {
        scene: "Shadows with no owners",
        text: "You spot them first: dark shapes sliding across the cobbles against the wind, shadows with no one to cast them. They're heading for the grey girl by the fountain. You get between them and her.",
        choices: [{ text: "Fight the shadows", fight: { map: "eclipse-square", monsters: [["Shadow", 1]] }, win: "gorge" }]
      },
      shadowsAttack: {
        scene: "Out of the dark",
        text: "Before you can do anything, cold dark shapes rise out of the fountain's shade. A hungry Shadow, and a giant bat confused by the sudden night, come straight at you.",
        choices: [{ text: "Fight!", fight: { map: "eclipse-square", monsters: [["Shadow", 1], ["Giant Bat", 1]] }, win: "gorge" }]
      },
      gorge: {
        scene: "The bridge that grows",
        tick: true,
        text: "Healer Bram points up the hill. \"The old stone circle! That's where she pointed.\" The path crosses the Dunmere Gorge on a rope bridge you've walked before: twenty steps long. But under the black sun it stretches away in front of you, a hundred steps, two hundred, swaying over a drop full of purple mist.",
        choices: [
          { text: "Keep your eyes on the far end and walk", check: "save:wis", dc: 12, pass: "bridgeOk", fail: "bridgeBats", tick: true },
          { text: "Study the bridge first", check: "Investigation", dc: 11, pass: "bridgeTrick", fail: "bridgeBats", tick: true },
          { text: "Climb along the ropes underneath", check: "Athletics", dc: 13, pass: "bridgeOk", fail: "bridgeBats", tick: true }
        ]
      },
      bridgeTrick: {
        scene: "Eyes closed",
        text: "You notice the near end of the bridge never moves: only the planks in the middle stretch. You close your eyes and walk, counting your steps. Twenty steps later your boot touches solid ground. Then the bats come, thousands of them, woken by the false night.",
        choices: [{ text: "Fight off the bats", fight: { map: "stretching-bridge", monsters: [["Swarm of Bats", 1]] }, win: "pack" }]
      },
      bridgeOk: {
        scene: "Across!",
        text: "Step by step, the bridge shrinks back to its true length under your feet, and you reach the far side. Then the bats come pouring out from under the planks, woken by the false night.",
        choices: [{ text: "Fight off the bats", fight: { map: "stretching-bridge", monsters: [["Swarm of Bats", 1]] }, win: "pack" }]
      },
      bridgeBats: {
        scene: "Lost on the bridge",
        text: "The bridge keeps stretching, and you lose precious time. Halfway across, a storm of bats pours out from under the planks, and a giant bat swoops at your face.",
        choices: [{ text: "Fight!", fight: { map: "stretching-bridge", monsters: [["Swarm of Bats", 1], ["Giant Bat", 1]] }, win: "pack" }]
      },
      pack: {
        scene: "A cultist's pack",
        text: "Tangled in the bridge ropes is a pack someone dropped. Inside is a Potion of Healing and a scrap of paper: \"The mirror breaks if the stones are turned.\"",
        gain: { items: ["Potion of Healing"] },
        choices: [{ text: "Hurry up the hill", go: "circle" }]
      },
      circle: {
        scene: "The Black Sun Circle",
        tick: true,
        ifClockFull: "lastChance",
        text: "On the hilltop, nine standing stones ring a tall black mirror. In the mirror the sun is bright, and dozens of tiny shadows swim in front of it like fish. One is the shape of a girl. Robed cultists chant at the stones, and a woman in a black veil turns to face you. \"Too late,\" says Sister Veyla softly. \"When the sun returns, the light will be ours.\"",
        choices: [
          { text: "Tell the cultists the truth: she's tricking them", check: "Persuasion", dc: 14, pass: "fewCultists", fail: "circleFight" },
          { text: "Rush past them and turn the stones", check: "Athletics", dc: 12, pass: "stonesTurned", fail: "circleFight" },
          { text: "Attack Sister Veyla", go: "circleFight" }
        ]
      },
      lastChance: {
        scene: "The sun is coming back",
        text: "As you reach the hilltop, a sliver of bright sun slips out from behind the black disc. The eclipse is ending! Nine standing stones ring a black mirror, and inside it a small girl-shaped shadow is fading. Sister Veyla and her cultists stand between you and the mirror. There's no time to talk.",
        choices: [{ text: "Break through!", fight: { map: "black-sun-circle", monsters: [["Priest Acolyte", 1], ["Cultist", 2]] }, win: "mirrorBroken" }]
      },
      fewCultists: {
        scene: "Some of them run",
        text: "\"She'll steal YOUR shadows next!\" you shout. Half the cultists look at each other and run down the hill. Sister Veyla hisses and raises her hands. One cultist stays loyal at her side.",
        choices: [{ text: "Fight Sister Veyla", fight: { map: "black-sun-circle", monsters: [["Priest Acolyte", 1], ["Cultist", 1]] }, win: "mirrorBroken" }]
      },
      stonesTurned: {
        scene: "Turning the stones",
        text: "You dodge between the cultists and heave at a standing stone. It grinds around. Then another! A crack zig-zags across the black mirror. Sister Veyla screams in fury and comes at you herself.",
        choices: [{ text: "Fight Sister Veyla", fight: { map: "black-sun-circle", monsters: [["Priest Acolyte", 1]] }, win: "mirrorBroken" }]
      },
      circleFight: {
        scene: "Stop them!",
        text: "\"Keep them away from the stones!\" Sister Veyla cries, and her cultists rush at you.",
        choices: [{ text: "Fight!", fight: { map: "black-sun-circle", monsters: [["Priest Acolyte", 1], ["Cultist", 2]] }, win: "mirrorBroken" }]
      },
      mirrorBroken: {
        scene: "The mirror breaks",
        ifClockFull: "endingSleep",
        text: "The black mirror cracks from top to bottom with a sound like ice on a lake, and every caught shadow pours out of it in a rush of cool air. One small shadow races down the hill toward the town. In Sister Veyla's bag you find 40 gold pieces.",
        gain: { gp: 40 },
        choices: [{ text: "Run back to Rosa", go: "ending" }]
      },
      endingSleep: {
        scene: "Just in time?",
        text: "The black mirror cracks from top to bottom, and the caught shadows pour out, but the sun is already back. When you reach the square, Rosa is lying very still, grey as stone, fast asleep. Her shadow is back, but she won't wake. Healer Bram looks at you with desperate eyes. In Sister Veyla's bag you found 40 gold pieces.",
        gain: { gp: 40 },
        choices: [
          { text: "Use your healing skills to wake her", check: "Medicine", dc: 15, pass: "ending", fail: "endingSleep2" },
          { text: "Call her name, and remind her of home", check: "Persuasion", dc: 13, pass: "ending", fail: "endingSleep2" }
        ]
      },
      endingSleep2: {
        scene: "Keep trying",
        text: "Rosa's fingers twitch, but she doesn't wake. Her father grips your arm. \"Don't stop. Please. I think she can hear you.\"",
        choices: [
          { text: "Try again", check: "Medicine", dc: 12, pass: "ending", fail: "endingSleep2" },
          { text: "Hum the lullaby her father taught you", check: "Performance", dc: 10, pass: "ending", fail: "endingSleep2" }
        ]
      },
      ending: {
        scene: "Rosa's shadow",
        text: "Back in the square, Rosa Hale is sitting up by the fountain, pink-cheeked and solid, and her shadow is at her feet exactly where it should be. She waves at you with both hands. Healer Bram hugs you so hard your feet leave the ground, then gives you every coin he has saved. You saved her life.",
        gain: { gp: 100 },
        end: true
      }
    }
  },

  // -------------------------------------------------------------------
  lighthouse: {
    title: "🌊 The Drowned Lighthouse",
    about: "The lighthouse went dark and a ship wrecked. Find the keeper and the smugglers.",
    start: "start",
    nodes: {
      start: {
        scene: "Gullrock harbour",
        text: "Gullrock smells of salt and tar. Gulls scream over the harbour, and past the point you can see a broken mast sticking out of the rocks. Harbour master Dellan Ruse wrings his hands. \"The lighthouse has been dark for three nights, and nobody's seen Old Nan, the keeper. Last night a ship ran onto the rocks. The quickest way to the lighthouse is along the beach at low tide, but the crabs have been bold this year.\"",
        choices: [
          { text: "Take the beach path", go: "beach" },
          { text: "Ask around the harbour first", check: "Persuasion", dc: 11, pass: "rumour", fail: "beach" }
        ]
      },
      rumour: {
        scene: "Harbour gossip",
        text: "An old fisherwoman mending nets leans close. \"Captain Saltjaw's boat has been out at night,\" she whispers. \"No lights. Rowing toward the cliffs under the lighthouse. You didn't hear it from me.\"",
        choices: [{ text: "Take the beach path", go: "beach" }]
      },
      beach: {
        scene: "The beach at low tide",
        text: "The beach is all rock pools and slippery weed. Boot prints, lots of them, lead from the water's edge up to the cliffs. Then a rock pool moves: two giant crabs, each as big as a cart wheel, rise up clacking their claws.",
        choices: [
          { text: "Back away slowly from their pools", check: "Nature", dc: 12, pass: "crabsAvoided", fail: "crabs" },
          { text: "Fight them", go: "crabs" }
        ]
      },
      crabsAvoided: {
        scene: "Not your pool",
        text: "You know crabs only fight to protect their pools, so you back off slowly and walk wide around them. They clack once and settle down. Among the rocks you find a few coins washed up from the wreck.",
        gain: { gp: 4 },
        choices: [{ text: "Climb up to the lighthouse", go: "lighthouse" }]
      },
      crabs: {
        scene: "Snap, snap!",
        text: "The crabs scuttle sideways toward you, claws snapping.",
        choices: [{ text: "Fight the crabs", fight: { map: "gullrock-beach", monsters: [["Giant Crab", 2]] }, win: "lighthouse" }]
      },
      lighthouse: {
        scene: "The lighthouse",
        text: "The lighthouse door is barred from the inside, but the coal hatch at the back has been forced open. Inside, the keeper's rooms are a mess: chairs knocked over, a cold kettle, a half-eaten fish pie. A spiral stair winds up into the dark, and from above comes a faint, steady tapping: tap, tap-tap, tap. On the stairs something rustles and squeaks.",
        choices: [
          { text: "Listen to the tapping", check: "Insight", dc: 12, pass: "tapping", fail: "stairs" },
          { text: "Climb the OUTSIDE wall instead", check: "Athletics", dc: 14, pass: "nan", fail: "stairs" },
          { text: "Go up the stairs", go: "stairs" }
        ]
      },
      tapping: {
        scene: "A message",
        text: "It's sailors' code: H-E-L-P. Someone is alive up there! You start up the stairs, fast.",
        choices: [{ text: "Up the stairs!", go: "stairs" }]
      },
      stairs: {
        scene: "Things on the stairs",
        text: "Rats pour out of a crack in the wall, a whole squeaking carpet of them, and a giant centipede uncurls from the banister.",
        choices: [{ text: "Fight your way up", fight: { map: "lighthouse-stairs", monsters: [["Swarm of Rats", 1], ["Giant Centipede", 1]] }, win: "nan" }]
      },
      nan: {
        scene: "Old Nan Tidewell",
        text: "At the top, in the lamp room, a small old woman is tied to a chair, tapping her boot on the floor. \"Took you long enough,\" says Old Nan Tidewell. \"Saltjaw and her gang put my light out so ships would wreck, then tied me up. They hide in the sea cave under the cliff: the cellar tunnel goes right down to it.\" She relights the great lamp, then presses two Potions of Healing into your hands.",
        gain: { items: ["Potion of Healing", "Potion of Healing"] },
        choices: [{ text: "Go down the cellar tunnel", go: "cove" }]
      },
      cove: {
        scene: "Smugglers' cove",
        text: "The tunnel slopes down into a huge sea cave. Lanterns hang from a wooden jetty, and crates from the wrecked ship are stacked everywhere. A big woman with a grey braid is counting coins on a barrel. \"Well, well,\" says Captain Saltjaw, without looking up. \"Nan's little rescue party. Lads, show them the way out. The wet way.\"",
        choices: [
          { text: "\"The lamp is lit. The whole town is coming. Give up.\"", check: "Persuasion", dc: 15, pass: "surrender", fail: "coveFight" },
          { text: "Sneak over and cut her boat loose first", check: "Sleight of Hand", dc: 12, pass: "boatCut", fail: "coveFight" },
          { text: "Attack!", go: "coveFight" }
        ]
      },
      boatCut: {
        scene: "No way out",
        text: "Your knife slices the rope, and Saltjaw's boat drifts away into the dark. \"My boat!\" she roars. With no escape, her deckhand runs for it, and Saltjaw faces you alone.",
        choices: [{ text: "Fight Captain Saltjaw", fight: { map: "smugglers-cove", monsters: [["Pirate", 1]] }, win: "won" }]
      },
      coveFight: {
        scene: "On the jetty",
        text: "Saltjaw sighs, puts down her coins and draws a cutlass. Her deckhand grabs a club.",
        choices: [{ text: "Fight!", fight: { map: "smugglers-cove", monsters: [["Pirate", 1], ["Guard", 1]] }, win: "won" }]
      },
      surrender: {
        scene: "A smart smuggler",
        text: "Saltjaw looks at the light glowing down the tunnel, then at you, and laughs. \"Fair enough. I know when I'm beaten.\" She tosses down her cutlass and her purse.",
        gain: { gp: 45 },
        choices: [{ text: "March her back to town", go: "ending" }]
      },
      won: {
        scene: "The cave is yours",
        text: "Captain Saltjaw drops her cutlass and surrenders. Her purse holds 45 gold pieces, and all the stolen cargo is here, ready to go back to its owner.",
        gain: { gp: 45 },
        choices: [{ text: "March her back to town", go: "ending" }]
      },
      ending: {
        scene: "The light on the point",
        text: "That night the whole village gathers on the harbour wall. Up on the point the great lamp blazes out over the water, sweeping across the rocks, and a little fishing boat that waited out at sea turns safely for home. The harbour master pays you, and the ship's owner adds a reward for the cargo. Old Nan, wrapped in three blankets, raises a mug of cocoa in your direction. \"Not bad,\" she shouts. \"For a landlubber.\"",
        gain: { gp: 80 },
        end: true
      }
    }
  },

  // -------------------------------------------------------------------
  frost: {
    title: "❄️ The Frozen Pass",
    about: "A snowed-in village needs its fever medicine. Find the stolen crates in the mountains.",
    start: "start",
    nodes: {
      start: {
        scene: "Highfrost in the snow",
        text: "The mountain village of Highfrost is buried in snow, and a winter fever is spreading. In a cottage full of coughing children, the healer, Granny Wynn, grips your hand. \"Our medicine was coming up from the valley on a wagon,\" she says. \"It's two days late. If it doesn't come soon, the little ones won't get better. Please. Go down Wolfjaw Pass and find it.\"",
        choices: [
          { text: "Borrow a warm cloak and set off", go: "road" },
          { text: "Ask who else knew about the wagon", check: "Insight", dc: 11, pass: "rumour", fail: "road" }
        ]
      },
      rumour: {
        scene: "A friendly trader",
        text: "Granny Wynn frowns. \"Only a trader called Silas Frost. He came through last week, asking how much we'd pay for medicine if ours ran out. Smiled too much, that one.\" You tuck the name away and head into the storm.",
        choices: [{ text: "Head down the pass", go: "road" }]
      },
      road: {
        scene: "Wolfjaw Pass",
        text: "The road down the pass is buried up to your knees, and the wind cuts like a knife. Around a bend you find the wagon lying on its side, its crates smashed open and empty. A young driver with frost in his eyebrows waves at you from behind a boulder and points behind you. Out of the swirling snow come low grey shapes with burning yellow eyes.",
        choices: [
          { text: "Wave a burning torch to scare them", check: "Intimidation", dc: 13, pass: "fewWolves", fail: "wolves" },
          { text: "Dive behind the wagon and get ready", check: "Perception", dc: 12, pass: "wolvesReady", fail: "wolves" },
          { text: "Fight!", go: "wolves" }
        ]
      },
      fewWolves: {
        scene: "Back off!",
        text: "You swing the torch in a wide, roaring arc. The big wolf at the front flinches, growls, and slinks off into the storm. Only one hungry shape keeps coming.",
        choices: [{ text: "Fight it", fight: { map: "wolfjaw-pass", monsters: [["Wolf", 1]] }, win: "pip" }]
      },
      wolvesReady: {
        scene: "Ready",
        text: "You put your back to the wagon just in time. A huge wolf, a worg, stops in front of you and speaks in a growling voice: \"The trader pays us in meat. You will do.\"",
        choices: [{ text: "Fight the worg", fight: { map: "wolfjaw-pass", monsters: [["Worg", 1]] }, win: "pip" }]
      },
      wolves: {
        scene: "Out of the snow",
        text: "A big worg and a grey wolf burst out of the storm, snarling.",
        choices: [{ text: "Fight!", fight: { map: "wolfjaw-pass", monsters: [["Worg", 1], ["Wolf", 1]] }, win: "pip" }]
      },
      pip: {
        scene: "Pip Marlow",
        text: "The driver, Pip Marlow, crawls out shivering. \"A nice trader called Silas Frost met me on the road,\" he says. \"He offered to help, and then the wolves came out of nowhere. He told me to run while he saved the crates. I never saw him again.\" Heavy boot prints lead off the road and uphill.",
        choices: [
          { text: "Follow the boot prints", check: "Survival", dc: 11, pass: "cave", fail: "lost" },
          { text: "Send Pip home with a message and follow", go: "cave" }
        ]
      },
      lost: {
        scene: "Lost in the storm",
        text: "The snow fills the prints faster than you can follow them. You wander for an hour, and the cold bites deep into your bones before you spot a cave mouth fringed with icicles.",
        choices: [{ text: "Shelter in the cave", go: "cave" }]
      },
      cave: {
        scene: "The ice cave",
        text: "The cave walls are glittering blue ice, and the air is so cold it hurts to breathe. Something giggles in the dark, and a voice like tinkling glass sings out: \"Finders keepers! These are OUR boxes now!\" Little winged creatures made of ice perch on a pile of smashed crates and medicine bottles.",
        choices: [
          { text: "Offer them something shiny and tell a joke", check: "Persuasion", dc: 13, pass: "mephitDeal", fail: "mephits" },
          { text: "Grab the bottles and run", check: "Acrobatics", dc: 12, pass: "mephitGrab", fail: "mephits" },
          { text: "Chase them off!", go: "mephits" }
        ]
      },
      mephitDeal: {
        scene: "A silly bargain",
        text: "You tell your very best joke. The ice mephits laugh so hard they fall off the crates. \"Fine, fine, take the boring bottles,\" one squeaks, and tosses you a few coins from its shiny pile too. But there are only half as many bottles as there should be: the rest were carried on uphill.",
        gain: { gp: 8, items: ["Potion of Healing"] },
        choices: [{ text: "Climb on up the mountain", go: "lodge" }]
      },
      mephitGrab: {
        scene: "Slide!",
        text: "You slide across the frozen floor, scoop up an armful of bottles, and skid out the far side before the mephits can stop you. Only half the medicine is here: the rest went on uphill. An ice mephit chases you out, furious.",
        choices: [{ text: "Fight it off", fight: { map: "ice-cave", monsters: [["Ice Mephit", 1]] }, win: "caveDone" }]
      },
      mephits: {
        scene: "Ice mephits!",
        text: "The mephits shriek and swoop at you, spitting freezing frost.",
        choices: [{ text: "Fight!", fight: { map: "ice-cave", monsters: [["Ice Mephit", 1], ["Giant Bat", 1]] }, win: "caveDone" }]
      },
      caveDone: {
        scene: "Half the medicine",
        text: "The cave is quiet. You gather up the unbroken bottles, plus the mephits' collection of shiny things: some coins and a frozen Potion of Healing that will work once it thaws. Only half the medicine is here. The boot prints go on uphill.",
        gain: { gp: 8, items: ["Potion of Healing"] },
        choices: [{ text: "Climb on up the mountain", go: "lodge" }]
      },
      lodge: {
        scene: "The hunter's lodge",
        text: "Above the pass, smoke curls from the chimney of a big log lodge. Through a frosty window you see a warm fire and stacks of medicine crates. A thin man in a fine fur coat is writing a price list. He looks up as you open the door and smiles a very big smile. \"Travellers! Medicine, you say? For you, a special price.\"",
        choices: [
          { text: "\"That medicine belongs to Highfrost. Hand it over.\"", check: "Intimidation", dc: 15, pass: "silasGivesUp", fail: "lodgeFight" },
          { text: "Sneak round the back and block his escape", check: "Stealth", dc: 12, pass: "backDoor", fail: "lodgeFight" },
          { text: "Grab Silas!", go: "lodgeFight" }
        ]
      },
      silasGivesUp: {
        scene: "Not worth it",
        text: "Silas's smile slides off his face. He looks at you, then at his money box, and sighs. \"Fine. Take the boring medicine.\" His hired guard shrugs and walks out into the snow. Silas tosses you his money box as well, hoping you'll let him go.",
        gain: { gp: 50 },
        choices: [{ text: "Carry the medicine home", go: "ending" }]
      },
      backDoor: {
        scene: "Nowhere to run",
        text: "You slip round the back and jam the back door shut with a log. When Silas sees you coming in the front, he dashes for the back, and bounces off it. \"Guard!\" he squeaks. Just one guard comes, while Silas draws a thin, sneaky knife.",
        choices: [{ text: "Fight Silas", fight: { map: "hunters-lodge", monsters: [["Spy", 1]] }, win: "lodgeWon" }]
      },
      lodgeFight: {
        scene: "Silas Frost",
        text: "\"Such a shame,\" says Silas, and snaps his fingers. A big hired guard steps out of the storeroom, and Silas draws a thin, sneaky knife.",
        choices: [{ text: "Fight!", fight: { map: "hunters-lodge", monsters: [["Spy", 1], ["Guard", 1]] }, win: "lodgeWon" }]
      },
      lodgeWon: {
        scene: "The rest of the medicine",
        text: "Silas Frost gives up, shivering, and his guard runs off into the snow. In Silas's money box you find 50 gold pieces, and stacked against the wall is the rest of Highfrost's medicine.",
        gain: { gp: 50 },
        choices: [{ text: "Carry the medicine home", go: "ending" }]
      },
      ending: {
        scene: "Snowballs in Highfrost",
        text: "It's dark when you stamp into Highfrost with the medicine crates on your back. Granny Wynn starts handing out bottles before you've even taken your boots off. By morning, the fevers are breaking. Children who were too sick to stand are throwing snowballs in the square, and one of them hits you right on the back of the head. The whole village laughs, the council pays you, and somebody puts a mug of hot cider in your hands.",
        gain: { gp: 90 },
        end: true
      }
    }
  },

  // -------------------------------------------------------------------
  fair: {
    title: "🎪 The Vanishing Fair",
    about: "A whole travelling fair vanished overnight, children and all. Follow the glittering hoofprints.",
    start: "start",
    nodes: {
      start: {
        scene: "An empty meadow",
        text: "Every summer, Mother Marigold's Travelling Fair stops at the town of Applewick. Last night, the whole fair vanished: tents, wagons, the carousel, and six children who sneaked out to ride it at midnight. Now Applewick's meadow is empty except for a ring of trampled grass and a single dropped toffee apple. Mother Marigold, a big woman in a hat covered in silk flowers, grabs your arm. \"My fair! And the little ones! Please, find them!\"",
        choices: [
          { text: "Search the meadow for clues", check: "Investigation", dc: 10, pass: "hoofprints", fail: "woods" },
          { text: "Ask Mother Marigold about last night", go: "marigold" }
        ]
      },
      marigold: {
        scene: "Mother Marigold",
        text: "\"There was music in the woods at midnight,\" Mother Marigold says. \"A fiddle, the most beautiful tune you ever heard. I fell asleep listening to it, and when I woke up, everything was gone.\" Over her shoulder you see something glitter in the grass.",
        choices: [{ text: "Look at the glittering grass", go: "hoofprints" }]
      },
      hoofprints: {
        scene: "Glittering hoofprints",
        text: "In the trampled grass there's a trail of glittering hoofprints, from one goat-legged creature that was dancing, not walking. Beside them skip the tiny footprints of children. The trail leads straight into the Whispering Woods.",
        choices: [{ text: "Follow the trail into the woods", go: "woods" }]
      },
      woods: {
        scene: "The Whispering Woods",
        text: "The trees here really do whisper, a soft hush that never quite becomes words. Thick webs stretch between the trunks, and under the whispering there's a dry, clicking sound. Something big and hairy shifts in a web just ahead.",
        choices: [
          { text: "Burn a path through the webs with a torch", check: "Survival", dc: 12, pass: "spiderScared", fail: "spiders" },
          { text: "Creep around the webs", check: "Stealth", dc: 12, pass: "ring", fail: "spiders" },
          { text: "Fight your way through", go: "spiders" }
        ]
      },
      spiderScared: {
        scene: "Fire!",
        text: "The webs go up in a whoosh of flame. Most of the spiders scuttle away from the fire, but one big, angry one leaps straight at you.",
        choices: [{ text: "Fight the spider", fight: { map: "whispering-woods", monsters: [["Giant Wolf Spider", 1]] }, win: "ring" }]
      },
      spiders: {
        scene: "Spiders!",
        text: "A giant wolf spider drops out of the trees, and a buzzing cloud of insects rises from the brook.",
        choices: [{ text: "Fight!", fight: { map: "whispering-woods", monsters: [["Giant Wolf Spider", 1], ["Swarm of Insects", 1]] }, win: "ring" }]
      },
      ring: {
        scene: "The Mushroom Ring",
        text: "The hoofprints end in a clearing with a huge ring of mushrooms glowing soft purple in the shade. Faint music drifts out of the empty air in the middle: a fiddle, laughter, and the creak of a carousel. Tiny winged people the size of your hand are perched on the mushrooms, holding even tinier bows. \"Halt!\" squeaks the smallest one. \"Nobody comes to Thistlewick's party without an invitation!\"",
        choices: [
          { text: "\"We've come to invite Thistlewick to a party!\"", check: "Persuasion", dc: 13, pass: "spriteFriends", fail: "sprites" },
          { text: "Work out how the magic ring opens", check: "Arcana", dc: 12, pass: "ringOpen", fail: "sprites" },
          { text: "Push past them", go: "sprites" }
        ]
      },
      spriteFriends: {
        scene: "New friends",
        text: "The sprites gasp, then cheer, then do a tiny dance. \"An invitation! He'll be SO happy!\" The smallest one gives you a pouch of very small coins and a thimble-sized healing potion, \"for the party\", and shows you the way in: walk around the ring three times backwards.",
        gain: { gp: 6, items: ["Potion of Healing"] },
        choices: [{ text: "Walk around the ring backwards", go: "glade" }]
      },
      ringOpen: {
        scene: "Backwards!",
        text: "You recognise it: a fey door. You walk around the ring three times backwards while the sprites squeak in protest. The air in the middle shimmers. But one patch of the glowing mushrooms is moving toward you: violet fungus, its tendrils reaching for your ankles.",
        choices: [{ text: "Fight it off and jump through", fight: { map: "mushroom-ring", monsters: [["Violet Fungus", 1]] }, win: "glade" }]
      },
      sprites: {
        scene: "Tiny arrows",
        text: "\"Get them!\" squeaks the smallest sprite, like a sports commentator. Tiny arrows whizz past your ears, and the purple mushrooms nearby begin to creep toward you.",
        choices: [{ text: "Fight!", fight: { map: "mushroom-ring", monsters: [["Sprite", 1], ["Violet Fungus", 1]] }, win: "ringWon" }]
      },
      ringWon: {
        scene: "We surrender!",
        text: "The sprite throws down its tiny bow. \"We surrender! Here, take our treasure!\" It hands you a pouch of very small coins and a thimble-sized healing potion, then shows you how to open the way: walk around the ring three times backwards.",
        gain: { gp: 6, items: ["Potion of Healing"] },
        choices: [{ text: "Walk around the ring backwards", go: "glade" }]
      },
      glade: {
        scene: "The Twilight Glade",
        text: "The light changes. It's dusk, warm and golden, and it stays dusk. In a glade full of fireflies stands the whole missing fair: tents glowing, the carousel turning by itself, toffee apples hanging from the trees. Six children ride the carousel, laughing, but their eyes are tired, and they keep looking back toward home. On top of the fortune-teller's wagon, a goat-legged man with curly horns is playing a fiddle. \"More guests!\" cries Thistlewick. \"Dance! Nobody leaves, ever!\"",
        choices: [
          { text: "Watch him closely. Why is he doing this?", check: "Insight", dc: 11, pass: "lonely", fail: "revel" },
          { text: "Challenge him to a music contest", check: "Performance", dc: 14, pass: "contestWon", fail: "revel" },
          { text: "Stop the music!", go: "revel" }
        ]
      },
      lonely: {
        scene: "A lonely satyr",
        text: "Behind the big grin, Thistlewick's eyes are sad. Every time he glances at the children, he looks guilty. You understand: for a hundred summers he watched this fair through the trees, and nobody ever invited him.",
        choices: [
          { text: "\"Come to the fair next year. As our guest.\"", check: "Persuasion", dc: 11, pass: "invited", fail: "revel" },
          { text: "Challenge him to a music contest", check: "Performance", dc: 14, pass: "contestWon", fail: "revel" }
        ]
      },
      invited: {
        scene: "An invitation",
        text: "Thistlewick stops playing. His lip wobbles. \"Me? Invited? A real guest?\" Big happy tears roll down his cheeks. \"Nobody ever asked me before.\" He plays one last, gentle tune, and the golden dusk begins to fade into morning. He presses his \"party fund\" into your hands: a bag of gold and a golden fiddle string.",
        gain: { gp: 40 },
        choices: [{ text: "Lead everyone home", go: "ending" }]
      },
      contestWon: {
        scene: "The contest",
        text: "You play, sing and dance like you've never done before. The children clap along, the fireflies spin, and even the carousel horses seem to nod. Thistlewick lowers his fiddle, amazed. \"You win,\" he says, and he means it. \"A satyr always keeps his word.\" He hands over his \"party fund\" and opens the way home.",
        gain: { gp: 40 },
        choices: [{ text: "Lead everyone home", go: "ending" }]
      },
      revel: {
        scene: "The dance turns wild",
        text: "Thistlewick's tune turns fast and wild. \"Nobody stops my party!\" He leaps off the wagon, horns lowered, and a sprite flutters to his side with its tiny bow drawn.",
        choices: [{ text: "Face Thistlewick", fight: { map: "twilight-glade", monsters: [["Satyr", 1], ["Sprite", 1]] }, win: "revelWon" }]
      },
      revelWon: {
        scene: "Thistlewick gives up",
        text: "Thistlewick sits down hard in the grass, his fiddle in his lap. \"I only wanted to be invited,\" he sniffs. \"Just once.\" Then he sighs, hands you his \"party fund\", and opens the way home.",
        gain: { gp: 40 },
        choices: [
          { text: "\"Then come to the fair next year, as our guest.\"", go: "ending" },
          { text: "Lead everyone home", go: "ending" }
        ]
      },
      ending: {
        scene: "Morning in Applewick",
        text: "When you step back through the mushroom ring, it's morning in Applewick, and the whole fair is standing in the meadow exactly where it should be, the carousel still turning. Six sleepy children run into the arms of six very relieved families. Mother Marigold hugs everybody, twice, and pays you with a fat purse and a promise of free toffee apples for life. And at the edge of the woods, a goat-legged figure in a borrowed party hat waves shyly.",
        gain: { gp: 75 },
        end: true
      }
    }
  },
  // -------------------------------------------------------------------
  harpy: {
    title: "🦅 The Harpy's Song",
    about: "A strange song lured a shepherd boy up the mountain. Climb the cliffs and bring him home.",
    start: "start",
    nodes: {
      start: {
        scene: "Cragmoor",
        text: "The village of Cragmoor clings to the side of a mountain like a bird's nest. Old Ada Fell grips your sleeve with knobbly fingers. \"Three days ago a song came down from the peaks,\" she says. \"The most beautiful song. My grandson Tobin walked off after it with a dreamy smile, up the cliff path, and he never came back. Now the goats are going too. Please. Bring him home.\"",
        choices: [
          { text: "Ask what she knows about the song", check: "History", dc: 11, pass: "legend", fail: "path" },
          { text: "Head straight up the cliff path", go: "path" }
        ]
      },
      legend: {
        scene: "An old story",
        text: "\"My granny told stories about it,\" Ada says. \"A harpy: half woman, half vulture. Her song pulls you to her nest. The shepherds used to plug their ears with beeswax when they heard it.\" You make a note: beeswax.",
        choices: [{ text: "Climb the cliff path", go: "path" }]
      },
      path: {
        scene: "The cliff path",
        text: "The path zig-zags up the rock face, barely wide enough for two. The wind tugs at your clothes, and far below the village looks like a toy. A dropped shepherd's crook lies on the path. Then shrill cries echo off the rocks: red-feathered hawks are diving at you out of the sun!",
        choices: [
          { text: "Press your back to the cliff wall", check: "Perception", dc: 11, pass: "hawksReady", fail: "hawks" },
          { text: "Scare them off by shouting and waving", check: "Intimidation", dc: 13, pass: "fewHawks", fail: "hawks" }
        ]
      },
      hawksReady: {
        scene: "Back to the wall",
        text: "You see them coming and put your back to the rock, so they can only come at you from the front.",
        choices: [{ text: "Fight the blood hawks", fight: { map: "cliff-path", monsters: [["Blood Hawk", 2]] }, win: "meadow" }]
      },
      fewHawks: {
        scene: "Shoo!",
        text: "You yell and swing your arms, and most of the flock scatters screeching. One stubborn hawk keeps diving at you.",
        choices: [{ text: "Fight it", fight: { map: "cliff-path", monsters: [["Blood Hawk", 1]] }, win: "meadow" }]
      },
      hawks: {
        scene: "Diving hawks",
        text: "The hawks hit you in a storm of red feathers and sharp beaks. Careful: the edge is very close.",
        choices: [{ text: "Fight!", fight: { map: "cliff-path", monsters: [["Blood Hawk", 3]] }, win: "meadow" }]
      },
      meadow: {
        scene: "The high meadow",
        text: "At the top of the path, the world opens into a windy green meadow with a shepherd's hut and a sparkling stream. Then the song comes, faint and far away from the jagged peak above. It's the most beautiful thing you've ever heard. Every goat in the meadow lifts its head, and the whole herd turns and charges straight at you, eyes glazed, horns down.",
        choices: [
          { text: "Shout and wave to turn the herd", check: "Animal Handling", dc: 13, pass: "herdTurned", fail: "goats" },
          { text: "Dive into the shepherd's hut", check: "Acrobatics", dc: 11, pass: "hut", fail: "goats" },
          { text: "Stand your ground", go: "goats" }
        ]
      },
      herdTurned: {
        scene: "Turned aside",
        text: "You leap up on a boulder, roar and wave your arms. The herd splits around you like water around a rock. Only one big goat, too deep in the song, keeps coming.",
        choices: [{ text: "Stop the goat (gently!)", fight: { map: "goat-meadow", monsters: [["Giant Goat", 1]] }, win: "hut" }]
      },
      goats: {
        scene: "Stampede!",
        text: "A giant goat lowers its horns and charges, and a blood hawk swoops down from the sky behind it.",
        choices: [{ text: "Fight!", fight: { map: "goat-meadow", monsters: [["Giant Goat", 1], ["Blood Hawk", 1]] }, win: "hut" }]
      },
      hut: {
        scene: "The shepherd's hut",
        text: "In the shepherd's hut you find Tobin's pack, with his lucky silver whistle inside, and a pot of beeswax that shepherds use for the goats' hooves. Beeswax! You press a little into each ear, and the song goes quiet.",
        gain: { gp: 5 },
        choices: [{ text: "Climb to the peak", go: "peak" }]
      },
      peak: {
        scene: "Eagle's Tooth",
        text: "The peak is flat and rocky, above the clouds. In the middle sits an enormous nest of branches, bones and stolen cloaks. On its edge sits a boy in a woolly hat, swaying and humming. Above him, on a broken branch, perches a creature with the body of a vulture and the face of a smiling woman. \"A new singer for my choir!\" sings Shriekwind. \"Come closer. Closer!\" Thanks to the wax, her song only tickles.",
        choices: [
          { text: "Tell her that her singing is awful", check: "Deception", dc: 14, pass: "furious", fail: "nestFight" },
          { text: "Sneak to the nest and wake Tobin", check: "Stealth", dc: 12, pass: "tobinSafe", fail: "nestFight" },
          { text: "Attack!", go: "nestFight" }
        ]
      },
      furious: {
        scene: "AWFUL?!",
        text: "\"AWFUL?\" Shriekwind's smile vanishes. She screeches so loudly that her song breaks, and Tobin blinks awake and dives behind a rock. Furious and careless, she swoops at you, claws first.",
        choices: [{ text: "Fight Shriekwind", fight: { map: "harpy-nest", monsters: [["Harpy", 1]] }, win: "won" }]
      },
      tobinSafe: {
        scene: "Tobin wakes up",
        text: "You creep around the back of the nest and press wax into Tobin's ears. He blinks, sees the harpy, sees you, and dives behind a rock with a squeak. Shriekwind shrieks with rage, and her blood hawk dives at you.",
        choices: [{ text: "Fight Shriekwind", fight: { map: "harpy-nest", monsters: [["Harpy", 1], ["Blood Hawk", 1]] }, win: "won" }]
      },
      nestFight: {
        scene: "Shriekwind attacks",
        text: "Shriekwind spreads her ragged wings, and a blood hawk rises from the nest beside her. \"If you won't sing,\" she hisses, \"you'll be dinner!\"",
        choices: [{ text: "Fight!", fight: { map: "harpy-nest", monsters: [["Harpy", 1], ["Blood Hawk", 1]] }, win: "won" }]
      },
      won: {
        scene: "She flies away",
        text: "Badly hurt, Shriekwind flaps up into the clouds, screeching, and flies far away to the east. In her nest, among the bones, you find a pile of coins and a silver hand mirror she loved to look into. Tobin pulls the wax out of his ears and grins up at you. \"Can we go home now?\"",
        gain: { gp: 35 },
        choices: [{ text: "Carry Tobin home", go: "ending" }]
      },
      ending: {
        scene: "Home to Cragmoor",
        text: "It's evening when you come down the cliff path with Tobin on your shoulders and a line of confused goats trotting behind you, bells clanking. Old Ada Fell hugs her grandson so hard his woolly hat falls off, then hugs you too, and the shepherds pay you from their savings. That night they sing in the village square, and it's terrible, and off-key, and the best song you've ever heard.",
        gain: { gp: 70 },
        end: true
      }
    }
  },
  // -------------------------------------------------------------------
  caravan: {
    title: "🐪 The Lost Caravan",
    about: "A caravan carrying fever medicine vanished in the desert. Find it before the town's children get any sicker.",
    start: "start",
    nodes: {
      start: {
        scene: "Palmrest",
        text: "The oasis town of Palmrest is quiet: too quiet. A fever is going round, and the children are getting sicker. Old Tamsin, the town healer, grips your hands. \"A caravan was bringing willowbark medicine from the coast,\" she says. \"Hadiya Sorn's caravan. It's three days late. A goatherd found this by the old dry well, half a day east.\" She gives you a scrap of blue cloth. \"Please. Hurry.\"",
        choices: [
          { text: "Fill every waterskin you can carry first", go: "water" },
          { text: "Set off at once, in the noon heat", check: "save:con", dc: 11, pass: "well", fail: "heat" }
        ]
      },
      water: {
        scene: "Ready for the sand",
        text: "Tamsin's grandson helps you fill four fat waterskins and wraps a cloth around your head against the sun. You set off in the cool of the evening, and walk by the light of the moon.",
        gain: { items: ["Waterskin (full)"] },
        choices: [{ text: "Head east to the dry well", go: "well" }]
      },
      heat: {
        scene: "Sunstruck",
        text: "The sun hammers down like a smith's hammer. By the time you reach the well, your head is pounding and your mouth tastes like sand. You'll have to fight tired.",
        choices: [{ text: "Stagger on to the dry well", go: "well" }]
      },
      well: {
        scene: "The dry well",
        text: "A ring of crumbling stones, a few scraggly palm trees, and a broken crate stamped with Hadiya's sign: a camel inside a circle. A few dried leaves are stuck in the splinters. Willowbark! Then you hear yipping. Thin, hungry jackals slink out from behind the dunes, sniffing at the crate, and at you.",
        choices: [
          { text: "Throw them your dried meat and back away", check: "Animal Handling", dc: 12, pass: "trail", fail: "jackals" },
          { text: "Climb up on the well's stones and fight", fight: { map: "dry-well", monsters: [["Jackal", 3]] }, win: "trail" }
        ]
      },
      jackals: {
        scene: "Hungry jackals",
        text: "They gulp the meat and want more. Much more. They circle you, yipping and snapping.",
        choices: [{ text: "Fight them off", fight: { map: "dry-well", monsters: [["Jackal", 3], ["Giant Lizard", 1]] }, win: "trail" }]
      },
      trail: {
        scene: "Tracks in the sand",
        text: "The jackals are gone. Around the well, half buried by the wind, are camel tracks heading north-east toward a line of broken stone pillars on the horizon.",
        choices: [
          { text: "Follow the tracks carefully", check: "Survival", dc: 11, pass: "templeQuick", fail: "temple" },
          { text: "Head straight for the pillars", go: "temple" }
        ]
      },
      templeQuick: {
        scene: "A shortcut",
        text: "You read the dunes like a map and find a hard, flat path between them. You reach the pillars before the sun is high, fresh and ready.",
        gain: { gp: 5 },
        choices: [{ text: "Go into the ruins", go: "temple" }]
      },
      temple: {
        scene: "The buried temple",
        text: "The pillars are the top of an old temple, almost swallowed by the sand. Inside it's cool and dim. A beam of sunlight falls through a hole in the roof onto a stone altar. Hadiya's caravan sheltered here: there's a saddle blanket and the ashes of a fire. But the dust tells another story: a fight, and big, dog-like footprints leading out of the far door. Something rustles in the dark corners.",
        choices: [
          { text: "Search the altar in the sunbeam", check: "Religion", dc: 12, pass: "altar", fail: "snakes" },
          { text: "Tiptoe past the dark corners", check: "Stealth", dc: 12, pass: "camp", fail: "snakes" },
          { text: "Read the tracks in the dust", check: "Investigation", dc: 11, pass: "tracksRead", fail: "snakes" }
        ]
      },
      altar: {
        scene: "An offering",
        text: "Under the altar is a hidden bowl of old coins, left for a forgotten sun god. As you lift it, a snake as long as you are slides out of the shadows, hissing.",
        gain: { gp: 20 },
        choices: [{ text: "Fight the snake", fight: { map: "sand-temple", monsters: [["Giant Venomous Snake", 1]] }, win: "camp" }]
      },
      tracksRead: {
        scene: "Gnolls",
        text: "Gnolls: big, hyena-headed raiders. Four of them, and their hyenas. They took the camels and the crates north. And you spotted the snakes in the corners before they spotted you: you slip out the far door without a fight.",
        choices: [{ text: "Follow the gnolls north", go: "camp" }]
      },
      snakes: {
        scene: "Things in the dark",
        text: "The rustling becomes a hiss, then a buzzing cloud. A snake and a swarm of biting insects come boiling out of the dark corners!",
        choices: [{ text: "Fight!", fight: { map: "sand-temple", monsters: [["Giant Venomous Snake", 1], ["Swarm of Insects", 1]] }, win: "camp" }]
      },
      camp: {
        scene: "The gnoll camp",
        text: "At sunset you crest a dune and see it: a camp in a ring of red rocks, with a patched tent, a roaring fire and six grumpy camels tied to a stake. Hadiya Sorn sits tied up beside them, scowling. A gnoll with a necklace of teeth is trying to smash a medicine crate with his spear. \"TREASURE!\" he barks. \"Open, open, OPEN!\" That must be Gutterfang.",
        choices: [
          { text: "Shout that the crates are cursed", check: "Deception", dc: 13, pass: "cursed", fail: "campFight" },
          { text: "Sneak round and cut the camels loose", check: "Stealth", dc: 13, pass: "stampede", fail: "campFight" },
          { text: "Charge!", go: "campFight" }
        ]
      },
      cursed: {
        scene: "CURSED?!",
        text: "\"Cursed?\" The gnolls leap back from the crates as if they were on fire. They argue, barking and snapping. One of them grabs a roast leg of something and runs off into the night. Only Gutterfang stands his ground, growling.",
        choices: [{ text: "Fight Gutterfang", fight: { map: "gnoll-camp", monsters: [["Gnoll Warrior", 1]] }, win: "won" }]
      },
      stampede: {
        scene: "Stampede!",
        text: "You slice through the ropes and give the nearest camel a slap. Six angry camels thunder through the camp, scattering the fire and trampling the tent! When the dust settles, only Gutterfang and his hyena are left standing.",
        choices: [{ text: "Fight them", fight: { map: "gnoll-camp", monsters: [["Gnoll Warrior", 1], ["Hyena", 1]] }, win: "won" }]
      },
      campFight: {
        scene: "Gnolls attack",
        text: "Gutterfang spins round and laughs his high, barking laugh. \"More treasure! It walks right to us!\" He and his hyena rush at you.",
        choices: [{ text: "Fight!", fight: { map: "gnoll-camp", monsters: [["Gnoll Warrior", 1], ["Hyena", 2]] }, win: "won" }]
      },
      won: {
        scene: "The crates are safe",
        text: "Gutterfang howls and runs off into the dark dunes. You cut Hadiya loose. \"About time,\" she grumbles, then hugs you so hard your ribs creak. In Gutterfang's tent you find a pouch of coins and a silver bracelet. And the medicine crates? Scratched, dented, and safe.",
        gain: { gp: 45, items: ["Silver bracelet (25 gp)"] },
        choices: [{ text: "Ride back to Palmrest", go: "ending" }]
      },
      ending: {
        scene: "Home to Palmrest",
        text: "You ride into Palmrest at dawn on Hadiya's camels. Old Tamsin grabs a crate and runs without a word. By evening, the fever is breaking, and children who couldn't lift their heads are asking for honey cakes. The whole town feasts under the palm trees, and Hadiya raises her cup. \"To the best caravan guard I never hired!\"",
        gain: { gp: 80 },
        end: true
      }
    }
  },
  // -------------------------------------------------------------------
  ratking: {
    title: "🐀 The Rat King",
    about: "A baker's apprentice vanished into the sewers. Follow the rats to their king and bring him home.",
    start: "start",
    nodes: {
      start: {
        scene: "Bramble's Bakery",
        text: "Bramble's Bakery smells of warm bread and cinnamon, but Mistress Hettie Bramble is in tears, covered in flour. \"My apprentice Pip went down to the cellar last night with a candle and a rolling pin,\" she sobs. \"Bread's been vanishing all over Millhaven, and he wanted to catch the thief. He never came back up.\"",
        choices: [
          { text: "Take a lantern and go down to the cellar", go: "cellar" },
          { text: "Ask the other bakers what they've seen", check: "Persuasion", dc: 11, pass: "gossip", fail: "cellar" }
        ]
      },
      gossip: {
        scene: "Bakers' gossip",
        text: "The baker next door leans in. \"It's rats,\" she whispers. \"Clever rats. Carrying loaves away in a line, like soldiers. And I've heard a man singing down in the drains at night. Something about a king.\" She gives you a bun for luck.",
        gain: { items: ["Potion of Healing"] },
        choices: [{ text: "Go down to the cellar", go: "cellar" }]
      },
      cellar: {
        scene: "The bakery cellar",
        text: "The cellar stairs creak. Down below, sacks of flour are slashed open, and there's a hole in the brick wall big enough to crawl through. Pip's rolling pin lies on the floor. Then you see them: dozens of tiny red eyes in the dark, and a rustling like dry leaves.",
        choices: [
          { text: "Shout: \"Stop! In the name of the King!\"", check: "Intimidation", dc: 13, pass: "frozen", fail: "ratFight" },
          { text: "Wave your lantern and fight", go: "ratFight" }
        ]
      },
      frozen: {
        scene: "They freeze",
        text: "Every rat freezes, ears up, like soldiers hearing an order. Before they realize you're not their king, you've already struck the first blow.",
        choices: [{ text: "Fight the rats", fight: { map: "bakery-cellar", monsters: [["Giant Rat", 2]] }, win: "hole" }]
      },
      ratFight: {
        scene: "Rats!",
        text: "The rats pour out of the flour sacks and the walls in a squeaking, biting wave!",
        choices: [{ text: "Fight!", fight: { map: "bakery-cellar", monsters: [["Giant Rat", 3]] }, win: "hole" }]
      },
      hole: {
        scene: "The hole in the wall",
        text: "The last rat squeaks away through the hole in the wall. Caught on the broken bricks is a scrap of purple velvet: fancy cloth, the kind a rich person would wear. Not a rat. Beyond the hole, you can hear water dripping, and smell something truly awful.",
        choices: [{ text: "Crawl through into the sewer", go: "sewer" }]
      },
      sewer: {
        scene: "The sewer",
        text: "A long brick tunnel with a channel of murky water down the middle. It drips. It echoes. It smells like a hundred years of old socks. Far ahead, someone is singing a tuneless song about how wonderful the King of the Rats is. Above you, a grey damp patch on the ceiling is moving, very slowly.",
        choices: [
          { text: "Look up: is that patch moving?", check: "Perception", dc: 12, pass: "oozeSeen", fail: "oozeDrop" },
          { text: "Hurry along toward the singing", go: "oozeDrop" }
        ]
      },
      oozeSeen: {
        scene: "A grey ooze",
        text: "It's not damp: it's a Gray Ooze, a living puddle of slime that eats metal. You step out of the way just as it drops with a wet SPLAT where you were standing.",
        choices: [
          { text: "Leave it and tiptoe past", check: "Stealth", dc: 10, pass: "grate", fail: "oozeFight" },
          { text: "Fight it", go: "oozeFight" }
        ]
      },
      oozeDrop: {
        scene: "SPLAT",
        text: "The grey patch drops right onto your shoulders with a wet SPLAT. It's cold, it stings, and it's trying to eat your belt buckle!",
        choices: [{ text: "Fight the ooze", go: "oozeFight" }]
      },
      oozeFight: {
        scene: "The Gray Ooze",
        text: "The ooze slides toward you across the bricks, rippling. Wooden things and spells work best on it: it eats metal.",
        choices: [{ text: "Fight!", fight: { map: "sewer-tunnels", monsters: [["Gray Ooze", 1]] }, win: "grate" }]
      },
      grate: {
        scene: "A lost ring",
        text: "In an old drain grate, something glitters: a lost gold ring and a soggy purse. Finders keepers. Ahead, the singing is much louder now, and you can see candlelight.",
        gain: { gp: 18 },
        choices: [{ text: "Follow the candlelight", go: "throne" }]
      },
      throne: {
        scene: "The Rat King",
        text: "The tunnel opens into a huge old cistern lit by hundreds of stolen candles. Bread, cheese and sausages are piled everywhere like a dragon's hoard. On a throne of broken barrels sits a skinny man in a purple velvet cape, wearing a bent saucepan as a crown. Next to him, in a giant birdcage, a boy covered in flour is kneading dough and sniffling. \"Kneel before Varga the First,\" cries the man, \"King of the Rats, Lord of the Drains, Emperor of the Underneath!\"",
        choices: [
          { text: "Bow deeply: \"Your Majesty!\"", check: "Persuasion", dc: 13, pass: "deal", fail: "throneFight" },
          { text: "Sneak behind the throne to Pip's cage", check: "Stealth", dc: 13, pass: "freed", fail: "throneFight" },
          { text: "\"You're not a king. You're a bread thief!\"", go: "throneFight" }
        ]
      },
      deal: {
        scene: "A royal deal",
        text: "Varga beams. Nobody has called him Your Majesty before. \"Such manners!\" he says. \"Very well. The baker boy may go, for a gift worthy of a king.\" You hand over a few shiny coins, and he unlocks the cage himself. Pip runs to you. But as you turn to leave, Varga frowns. \"Wait. That sack. Is that MY bread?\" His rats creep closer.",
        choices: [
          { text: "Give the bread back and leave", go: "peaceEnd" },
          { text: "Keep the bread: the bakers need it", fight: { map: "rat-throne", monsters: [["Spy", 1]] }, win: "won" }
        ]
      },
      freed: {
        scene: "The cage is open",
        text: "While Varga sings to his rats, you creep behind the throne and lift the cage latch. Pip squeezes out without a sound. Then a rat squeaks, and Varga spins round. \"THIEVES! In MY palace!\"",
        choices: [{ text: "Fight the Rat King", fight: { map: "rat-throne", monsters: [["Spy", 1]] }, win: "won" }]
      },
      throneFight: {
        scene: "Off with your head!",
        text: "\"How DARE you!\" shrieks Varga, drawing a thin dagger. \"My loyal subjects: ATTACK!\" Rats pour out from behind the piles of bread.",
        choices: [{ text: "Fight!", fight: { map: "rat-throne", monsters: [["Spy", 1], ["Giant Rat", 1]] }, win: "won" }]
      },
      peaceEnd: {
        scene: "Home without a fight",
        text: "You leave the bread and climb back up with Pip, who talks the whole way. Mistress Bramble screams with joy and covers everyone in flour. The bakers get less bread back than they hoped, but they have their apprentice. And Varga? Rumour says he sends Pip a thank-you note every year, signed by \"the King\".",
        gain: { gp: 60 },
        end: true
      },
      won: {
        scene: "The king surrenders",
        text: "Varga drops his dagger and his saucepan crown and runs squealing into a drain far too small for you to follow. His rats scatter to eat the bread. In the throne room you find a sack of stolen coins and a fine silver bread knife.",
        gain: { gp: 40, items: ["Silver bread knife (15 gp)"] },
        choices: [{ text: "Take Pip home", go: "ending" }]
      },
      ending: {
        scene: "Home to Bramble's Bakery",
        text: "You climb out into the morning light, smelling terrible, with Pip on your shoulders and a sack of stolen bread on your back. Mistress Bramble hugs Pip, then you, then Pip again, flour going everywhere. The Bakers' Guild pays you, and from that day on, whenever you walk past a bakery in Millhaven, someone runs out with a warm bun.",
        gain: { gp: 60 },
        end: true
      }
    }
  },
  // -------------------------------------------------------------------
  egg: {
    title: "🥚 The Dragon Egg",
    about: "A cult stole a copper dragon's egg. Get it back to its mother before it hatches.",
    start: "start",
    clock: { max: 3, label: "🥚 Hatching clock", full: "The egg is hatching!" },
    nodes: {
      start: {
        scene: "Hollowford",
        text: "Hollowford sits under a mountain with a shining copper top. A freckled girl with a slingshot runs up to you. \"They went that way!\" she gasps. \"Men in grey robes with a red hand painted on them. They had a huge shiny egg in a basket. A DRAGON egg. From the nest on Copperpeak!\" Her name is Wren, and she followed them as far as the river.",
        choices: [
          { text: "\"Show us. Quickly!\"", go: "ford" },
          { text: "Ask what she knows about the dragon", check: "History", dc: 10, pass: "brightscale", fail: "ford" }
        ]
      },
      brightscale: {
        scene: "Brightscale",
        text: "\"Brightscale's a copper dragon,\" Wren says proudly. \"She's nice! She tells riddles to the shepherds and once she rescued my uncle from an avalanche. If they've got her egg, she must be searching everywhere. And eggs hatch soon after they're laid. If it hatches with THEM...\" She doesn't finish.",
        choices: [{ text: "Run to the river", go: "ford" }]
      },
      ford: {
        scene: "The ford",
        text: "The river runs shallow and fast over flat stones. Two men in grey robes stand up from behind the bushes on the far bank, clubs ready. \"Turn back,\" one calls. \"The Scaled Hand doesn't like visitors.\"",
        choices: [
          { text: "\"How much are they paying you? It isn't enough.\"", check: "Persuasion", dc: 13, pass: "oneThug", fail: "thugs", tick: true },
          { text: "Wade across and fight", go: "thugs" }
        ]
      },
      oneThug: {
        scene: "One runs",
        text: "One of them looks at his friend, shrugs, and walks off. \"I'm not getting stabbed for five silver.\" The other one sighs and raises his club.",
        choices: [{ text: "Fight him", fight: { map: "river-ford", monsters: [["Cultist", 1]] }, win: "talk" }]
      },
      thugs: {
        scene: "Ambush!",
        text: "They wade into the river to meet you, swinging their clubs.",
        choices: [{ text: "Fight!", fight: { map: "river-ford", monsters: [["Tough", 1]] }, win: "talk" }]
      },
      talk: {
        scene: "Where's the egg?",
        text: "The beaten thug holds up his hands. \"Old Millbrook farm! Past the orchard! They're keeping it warm on hot coals till it hatches. That's all I know, I swear!\"",
        choices: [
          { text: "Cut straight through the orchard", go: "orchard" },
          { text: "Go the long way round, avoiding the orchard", go: "longWay" }
        ]
      },
      longWay: {
        scene: "The long way",
        text: "The long way is safe, but it's long. The sun moves across the sky, and somewhere ahead, an egg is getting warmer.",
        tick: true,
        choices: [{ text: "Hurry on to the farm", go: "farm" }]
      },
      orchard: {
        scene: "The wasp orchard",
        text: "The orchard has gone wild. Rotten apples lie in the long grass, and the buzzing is so loud you feel it in your teeth. Papery grey nests as big as barrels hang between the trees. A torn scrap of grey robe flutters on a branch: the cult came this way, and the wasps didn't like it.",
        tick: true,
        choices: [
          { text: "Make a smoky fire to calm the wasps", check: "Nature", dc: 12, pass: "smoke", fail: "wasps", tick: true },
          { text: "Tiptoe between the nests", check: "Stealth", dc: 12, pass: "pouch", fail: "wasps", tick: true }
        ]
      },
      smoke: {
        scene: "Sleepy wasps",
        text: "You pile damp leaves on a little fire, and thick smoke drifts through the trees. The buzzing goes slow and sleepy. Only one wasp, angrier than the rest, comes for you.",
        choices: [{ text: "Fight it", fight: { map: "wasp-orchard", monsters: [["Giant Wasp", 1]] }, win: "pouch" }]
      },
      wasps: {
        scene: "BZZZZZZ",
        text: "A nest bursts open, and a giant wasp the size of a dog comes at you, stinger first, with a cloud of smaller ones behind it!",
        choices: [{ text: "Fight!", fight: { map: "wasp-orchard", monsters: [["Giant Wasp", 1], ["Swarm of Insects", 1]] }, win: "pouch" }]
      },
      pouch: {
        scene: "A dropped pouch",
        text: "At the edge of the orchard lies a pouch a cultist dropped while running from the wasps. Inside: some coins, and a note. \"Keep the egg warm. The Hand rises when it hatches.\"",
        gain: { gp: 12 },
        choices: [{ text: "Go on to the farm", go: "farm" }]
      },
      farm: {
        scene: "Millbrook farm",
        text: "Smoke curls from a big red barn. Through a crack in the wall you see grey-robed figures kneeling around a brazier of hot coals. On a nest of straw sits the egg: as big as a pumpkin, shining like a new penny, and wobbling. A woman with a red hand on her robe croons, \"Soon, little one. Soon you will open your eyes, and the first thing you see will be us.\"",
        ifClockFull: "hatched",
        choices: [
          { text: "Shout outside: \"BRIGHTSCALE IS COMING!\"", check: "Deception", dc: 13, pass: "panic", fail: "barnFight" },
          { text: "Climb in through the hayloft and grab the egg", check: "Stealth", dc: 13, pass: "grab", fail: "barnFight" },
          { text: "Kick the door open", go: "barnFight" }
        ]
      },
      hatched: {
        scene: "Too late?",
        text: "As you reach the barn, you hear a CRACK and a tiny squeak. The egg has hatched! A baby copper dragon, wet and wobbly, blinks up at the cultists, and the leader laughs with delight. \"It's ours! It saw US first!\" But the baby dragon looks past her, straight at you.",
        choices: [
          { text: "Kneel down and hold out your hand gently", check: "Persuasion", dc: 13, pass: "baby", fail: "barnFight" }
        ]
      },
      baby: {
        scene: "Trust",
        text: "The baby dragon wobbles across the straw and climbs into your arms, purring. It sneezes a puff of smoke at the cultists. Sister Ember shrieks with rage. \"Give it BACK!\"",
        choices: [{ text: "Fight Sister Ember", fight: { map: "cult-barn", monsters: [["Priest Acolyte", 1]] }, win: "won" }]
      },
      panic: {
        scene: "Panic in the barn",
        text: "Inside, the cultists leap up, shouting and bumping into each other. Half of them run out the back door and keep running. Only the leader, Sister Ember, stays, clutching the egg. \"Cowards!\" she screams.",
        choices: [{ text: "Fight Sister Ember", fight: { map: "cult-barn", monsters: [["Priest Acolyte", 1]] }, win: "won" }]
      },
      grab: {
        scene: "Got it!",
        text: "You drop silently from the hayloft, scoop up the egg (it's heavy and warm, and it hums) and head for the door. Then Sister Ember turns round. \"THIEF!\"",
        choices: [{ text: "Fight your way out", fight: { map: "cult-barn", monsters: [["Priest Acolyte", 1]] }, win: "won" }]
      },
      barnFight: {
        scene: "The Scaled Hand",
        text: "\"Protect the egg!\" shrieks Sister Ember. Her cultists jump up and draw their daggers.",
        choices: [{ text: "Fight!", fight: { map: "cult-barn", monsters: [["Priest Acolyte", 1], ["Cultist", 1]] }, win: "won" }]
      },
      won: {
        scene: "Safe",
        text: "Sister Ember flees across the fields, her robe flapping. In her chest you find some coins and a map of Copperpeak, with the dragon's nest marked on it.",
        gain: { gp: 30 },
        choices: [{ text: "Climb Copperpeak", go: "ending" }]
      },
      ending: {
        scene: "Copperpeak",
        text: "You climb the mountain with the dragon wrapped in a blanket. At the top, a shadow falls over you, and a huge copper dragon lands with a crash that shakes the rocks. Brightscale lowers her great head, and her eyes fill with tears. The little one sneezes a puff of smoke and tumbles into her claws. She laughs a laugh like a bell. \"Little friend,\" she rumbles. \"You've given me back my whole world. Now: do you like riddles?\" Hollowford pays you well, and Brightscale gives you a gift from her hoard.",
        gain: { gp: 75, items: ["A copper dragon scale (a gift from Brightscale)"] },
        end: true
      }
    }
  },
  // -------------------------------------------------------------------
  manor: {
    title: "👻 The Ghost of Greywater Manor",
    about: "A sad ghost haunts the old manor on the hill. Find out what she lost, and help her rest.",
    start: "start",
    nodes: {
      start: {
        scene: "Lowmere",
        text: "The town of Lowmere sits by the sea, and above it on a hill stands Greywater Manor, dark and empty for fifty years. Lately its windows glow at night and a piano plays sad songs. The mayor, a nervous man named Cuthbert Plum, offers you a bag of gold. \"Nobody will go near it,\" he says. \"Find out what's going on up there. Please.\"",
        choices: [
          { text: "Ask about the manor's history", check: "History", dc: 11, pass: "history", fail: "gate" },
          { text: "Walk straight up the hill", go: "gate" }
        ]
      },
      history: {
        scene: "Lady Rosalind",
        text: "The mayor's grandmother remembers. \"Lady Rosalind Greywater loved music, and parties. But she argued with her daughter Elsie, and Elsie ran away to sea. She never came back. Lady Rosalind waited at that round attic window every day for the rest of her life.\" You make a note: Elsie.",
        choices: [{ text: "Walk up the hill", go: "gate" }]
      },
      gate: {
        scene: "The wild garden",
        text: "The rusty gate squeals open. The garden has gone wild: roses as tall as you, statues covered in ivy, and a pond that has turned into a swamp. Then the croaking starts, deep and loud, from something much bigger than a normal frog.",
        choices: [
          { text: "Creep around the edge of the garden", check: "Stealth", dc: 11, pass: "statue", fail: "frogs" },
          { text: "Throw a stone into the pond to see what's there", go: "frogs" }
        ]
      },
      frogs: {
        scene: "Big frogs",
        text: "The pond bubbles, and a frog as big as a pony heaves itself out of the water, tongue first!",
        choices: [{ text: "Fight!", fight: { map: "manor-garden", monsters: [["Giant Frog", 2]] }, win: "statue" }]
      },
      statue: {
        scene: "A little statue",
        text: "Among the roses stands a little statue of a girl holding a locket. The name carved below it is ELSIE. The locket on the statue is stone, but someone has carved a tiny heart on it. Up at the house, the front door slowly creaks open by itself.",
        choices: [{ text: "Go inside", go: "hall" }]
      },
      hall: {
        scene: "The dusty hall",
        text: "Everything is covered in dust and white sheets. Portraits line the walls, and their eyes seem to follow you. Upstairs, a piano plays one sad note, again and again. To the left is the music room. Above you, on the ceiling, something black and leathery is unfolding itself.",
        choices: [
          { text: "Hold up your light and look at the ceiling", check: "Perception", dc: 12, pass: "dodged", fail: "darkmantle" },
          { text: "Hurry into the music room", go: "darkmantle" }
        ]
      },
      dodged: {
        scene: "Not today",
        text: "You spot it just in time: a darkmantle, like a squid made of leather. It drops where you were standing a moment ago and flaps angrily.",
        choices: [{ text: "Fight it", fight: { map: "manor-halls", monsters: [["Darkmantle", 1]] }, win: "music" }]
      },
      darkmantle: {
        scene: "Darkness!",
        text: "Something drops onto your head with a wet slap, and all the light goes out. Bats burst from the chandelier, squeaking!",
        choices: [{ text: "Fight!", fight: { map: "manor-halls", monsters: [["Darkmantle", 1], ["Swarm of Bats", 1]] }, win: "music" }]
      },
      music: {
        scene: "The music room",
        text: "The music room is cold. A grand piano stands in the middle, and one of its keys is broken. The sad note seems to come from right here. Silver candlesticks stand on a dusty table.",
        gain: { gp: 20 },
        choices: [
          { text: "Search around the piano", check: "Investigation", dc: 12, pass: "locket", fail: "attic" },
          { text: "Go up to the attic", go: "attic" }
        ]
      },
      locket: {
        scene: "The locket",
        text: "Beneath the broken key, a floorboard is loose. Under it lies a silver locket. Inside is a tiny painting of a smiling girl with freckles. On the back: \"Elsie, my heart.\" The piano stops playing.",
        gain: { items: ["Elsie's silver locket"] },
        choices: [{ text: "Go up to the attic", go: "atticLocket" }]
      },
      atticLocket: {
        scene: "The ghost",
        text: "At the top of the attic stairs, a cold blue glow. By the round window floats a woman in an old gown, pale and see-through. \"Have you seen my Elsie?\" she whispers. \"I lost her picture. I can't remember her face.\" The locket feels warm in your hand.",
        choices: [
          { text: "Hold out the locket", go: "peace" },
          { text: "Attack the ghost", go: "ghostFight" }
        ]
      },
      attic: {
        scene: "The ghost",
        text: "At the top of the attic stairs, a cold blue glow. By the round window floats a woman in an old gown, pale and see-through. \"Have you seen my Elsie?\" she whispers. \"I lost her picture. I can't remember her face.\" Then her eyes narrow. \"Or are you thieves, like all the others?\"",
        choices: [
          { text: "\"We're not thieves. We'll find it for you.\"", check: "Persuasion", dc: 13, pass: "oneChance", fail: "ghostFight" },
          { text: "Attack the ghost", go: "ghostFight" }
        ]
      },
      oneChance: {
        scene: "One chance",
        text: "She tilts her head. \"One chance,\" she whispers, and points down through the floor. You run back to the music room and search it inch by inch. Under the broken piano key, a floorboard is loose, and beneath it lies a silver locket.",
        gain: { items: ["Elsie's silver locket"] },
        choices: [{ text: "Run back up and give it to her", go: "peace" }]
      },
      ghostFight: {
        scene: "The ghost screams",
        text: "She screams, and the round window shatters. The cold glow turns icy, and she sweeps toward you with her hands outstretched.",
        choices: [{ text: "Fight the ghost", fight: { map: "manor-attic", monsters: [["Specter", 1]] }, win: "faded" }]
      },
      faded: {
        scene: "Gone, for now",
        text: "The ghost wails and fades into the walls. The house goes quiet. But it doesn't feel peaceful: it feels like it's waiting. Searching the attic, you find an old music box, and a loose floorboard with a silver locket under it, though she's no longer there to give it to. You leave it on the windowsill, just in case.",
        gain: { gp: 25 },
        choices: [{ text: "Go back to Lowmere", go: "ending" }]
      },
      peace: {
        scene: "Elsie",
        text: "She takes the locket in her see-through hands and opens it. Silver tears roll down her cheeks. \"Elsie,\" she whispers. \"There you are.\" She smiles, and the cold glow turns warm and golden. \"Thank you.\" Then, like mist in the morning sun, she's gone. In an old trunk you find a music box, and a letter from Elsie, never opened. It says sorry, and I love you.",
        gain: { gp: 25, items: ["Lady Rosalind's music box"] },
        choices: [{ text: "Go back to Lowmere", go: "ending" }]
      },
      ending: {
        scene: "Dawn over Greywater",
        text: "Down in Lowmere, Mayor Plum can hardly believe it, and pays you with shaking hands. That evening, when the town goes up to the manor to see for themselves, they find the windows open, the dust gone, and on the piano, a single fresh rose.",
        gain: { gp: 70 },
        end: true
      }
    }
  },
  // -------------------------------------------------------------------
  fire: {
    title: "🌋 The Fire Portal",
    about: "An apprentice wizard opened a door to the Plane of Fire. Close it before the town goes up in smoke.",
    start: "start",
    nodes: {
      start: {
        scene: "Emberfall market",
        text: "Emberfall's market is chaos. Stalls are steaming, a cart of apples has been roasted to mush, and the fountain in the square is boiling. Little creatures made of steam, the size of cats, with bat wings and very rude faces, swoop between the stalls. One blows a raspberry at you. \"Hey, ugly! Wanna see me melt your boots?\"",
        choices: [
          { text: "Grab a bucket from the fountain and throw it", check: "Athletics", dc: 11, pass: "splash", fail: "mephits" },
          { text: "Draw your weapon", go: "mephits" }
        ]
      },
      splash: {
        scene: "SPLASH",
        text: "The hot water hits a mephit with a hiss. It shrieks, \"NOT FAIR!\" and flies off toward the mountain in a puff of steam. Its friend is furious.",
        choices: [{ text: "Fight the other one", fight: { map: "ember-market", monsters: [["Steam Mephit", 1]] }, win: "miner" }]
      },
      mephits: {
        scene: "Rude little mephits",
        text: "Two of them dive at you, cackling and puffing scalding steam.",
        choices: [{ text: "Fight!", fight: { map: "ember-market", monsters: [["Steam Mephit", 2]] }, win: "miner" }]
      },
      miner: {
        scene: "A worried miner",
        text: "A miner with a sooty face runs up. \"They came out of the old mine! And Juniper, the wizard's apprentice, went up there last night with some dusty old scroll. Nobody's seen her since.\" She gives you a miner's lamp and a full waterskin.",
        gain: { items: ["Potion of Healing"] },
        choices: [{ text: "Head up to the old mine", go: "mine" }]
      },
      mine: {
        scene: "The glowing mine",
        text: "It gets hotter with every step. The walls sweat and the air smells of matches. Then you see the glow: beetles as big as dogs, their bellies shining orange like lanterns, crawling over the rocks. Among them, a chubby little figure made of glowing lava hums happily to itself.",
        choices: [
          { text: "Sneak past along the dark wall", check: "Stealth", dc: 12, pass: "pouch", fail: "beetles" },
          { text: "Ask the lava creature what's going on", check: "Persuasion", dc: 14, pass: "magminTalk", fail: "beetles" }
        ]
      },
      magminTalk: {
        scene: "A chatty magmin",
        text: "\"Ooh, visitors!\" it says. \"I'm Spark! A girl opened a door and we all came through! Isn't it LOVELY here? So many things to burn!\" It tells you the way to the portal, then sets fire to a wooden beam out of sheer happiness and wanders off. You hurry on before the beetles notice.",
        choices: [{ text: "Go deeper", go: "pouch" }]
      },
      beetles: {
        scene: "Bright and angry",
        text: "A beetle clicks loudly, and every glowing belly turns toward you. The little lava creature claps. \"Ooh, a fight!\"",
        choices: [{ text: "Fight!", fight: { map: "glow-mine", monsters: [["Giant Fire Beetle", 2], ["Magmin", 1]] }, win: "pouch" }]
      },
      pouch: {
        scene: "Deeper",
        text: "Scorch marks lead deeper into the mountain. Under a loose rock you find a miner's lost pouch. Ahead, the tunnel glows red, and you can hear a crackling roar, like a giant fireplace.",
        gain: { gp: 15 },
        choices: [{ text: "Walk toward the roar", go: "portal" }]
      },
      portal: {
        scene: "The fire portal",
        text: "The main chamber is as hot as an oven. In the middle, a hole in the air spins and crackles: a doorway of fire, getting bigger. Through it you see a world of flames and lava rivers. Beyond a wall of fire stands a girl in singed purple robes, waving an old scroll. \"Hello! I may have made a small mistake! Read this BACKWARDS in front of the portal! Catch!\" She throws it. Then the portal flares, and things start climbing out.",
        choices: [
          { text: "Leap and catch the scroll", check: "Acrobatics", dc: 11, pass: "caught", fail: "dropped" }
        ]
      },
      caught: {
        scene: "Caught it!",
        text: "You snatch the scroll out of the air. Now you just need to stand in front of the portal and read. A lava creature and a mephit stand in the way.",
        choices: [
          { text: "Read the scroll backwards, right now", check: "Arcana", dc: 12, pass: "closed", fail: "portalFight" },
          { text: "Clear the way first", go: "portalFight" }
        ]
      },
      dropped: {
        scene: "It's on the floor",
        text: "The scroll bounces off your fingers and lands right next to the portal. Something made of lava is waddling toward it.",
        choices: [{ text: "Fight your way to it", go: "portalFight" }]
      },
      portalFight: {
        scene: "Things from the fire",
        text: "A cheerful magmin and a sneering magma mephit block your way, and the portal roars behind them.",
        choices: [{ text: "Fight!", fight: { map: "fire-portal", monsters: [["Magmin", 1], ["Magma Mephit", 1]] }, win: "closed" }]
      },
      closed: {
        scene: "POP",
        text: "You read the strange words backwards, tripping over them, and the portal shrinks: a door, a window, a coin, then it winks out with a POP. Every fire creature is sucked back through with a WHOOSH. The wall of fire goes out, and Juniper runs over, coughing and grinning. \"That,\" she says, \"was the most interesting thing that has ever happened to me.\" On the floor where the portal was lie three glowing fire opals.",
        gain: { gp: 60 },
        choices: [{ text: "Go back down to Emberfall", go: "ending" }]
      },
      ending: {
        scene: "Emberfall cools down",
        text: "The fountain stops boiling. The miners cheer and pay you from their savings. That night the town roasts potatoes in the warm ashes, and Juniper's master, a tall woman with a very stern face, makes Juniper wash every pot in Emberfall. Juniper winks at you over the bubbles.",
        gain: { gp: 80 },
        end: true
      }
    }
  },
  // -------------------------------------------------------------------
  pearl: {
    title: "🐚 The Pearl Thieves",
    about: "Sea raiders stole the merfolk's Moon Pearl, and the tides are flooding the village. Get it back.",
    start: "start",
    nodes: {
      start: {
        scene: "Shellby",
        text: "Shellby is a village of crooked, rainbow-painted houses on stilts. But today its streets are ankle-deep in seawater. In the harbour, a girl with blue-green skin and a fish's tail waves to you. \"Please, help! I'm Coral, a scout from the reef. The sahuagin stole our Moon Pearl. It keeps the tides calm. Without it, the sea goes crazy!\" Before you can answer, the water by the dock bubbles.",
        choices: [
          { text: "Watch the bubbles carefully", check: "Perception", dc: 11, pass: "ready", fail: "raid" },
          { text: "Grab a harpoon from a boat", go: "raid" }
        ]
      },
      ready: {
        scene: "Shark teeth",
        text: "A grey, scaly head rises slowly out of the water: a sahuagin, with a mouth full of shark teeth. You're ready for it. It hisses and climbs onto the dock, spear first.",
        choices: [{ text: "Fight it", fight: { map: "shellby-docks", monsters: [["Sahuagin Warrior", 1]] }, win: "coral" }]
      },
      raid: {
        scene: "Raiders!",
        text: "A sahuagin bursts out of the water and lunges at you, and a giant crab scuttles up the dock behind it!",
        choices: [{ text: "Fight!", fight: { map: "shellby-docks", monsters: [["Sahuagin Warrior", 1], ["Giant Crab", 1]] }, win: "coral" }]
      },
      coral: {
        scene: "Coral's plan",
        text: "The last raider dives back into the sea. Coral swims up to the dock, eyes wide. \"You're good at this! They took the pearl to Granny Brine, a sea hag who lives under the cliffs. The only way in is through the tide caves, and the tide is coming in. Follow me!\"",
        choices: [{ text: "Follow Coral along the beach", go: "caves" }]
      },
      caves: {
        scene: "The tide caves",
        text: "Inside the cliffs, the caves twist and drip. The walls are crusted with barnacles, and pools shine like mirrors. The water is already at your knees, and rising. A log floats in a pool ahead. Then it opens its eyes.",
        choices: [
          { text: "Climb up onto the rocks out of reach", check: "Athletics", dc: 12, pass: "chest", fail: "croc" },
          { text: "Ask Coral to lead it away", check: "Persuasion", dc: 11, pass: "decoy", fail: "croc" }
        ]
      },
      decoy: {
        scene: "A clever decoy",
        text: "Coral splashes loudly and flicks her tail. The crocodile turns and chases her into a side tunnel. She's much too fast for it. \"Go!\" she calls, laughing. \"I'll meet you at the grotto!\"",
        choices: [{ text: "Hurry on", go: "chest" }]
      },
      croc: {
        scene: "SNAP",
        text: "The crocodile surges through the water, jaws wide!",
        choices: [{ text: "Fight it", fight: { map: "tide-caves", monsters: [["Crocodile", 1]] }, win: "chest" }]
      },
      chest: {
        scene: "A barnacled chest",
        text: "Wedged between two rocks is an old chest covered in barnacles. Inside: a few coins and a rusty spyglass. The water is at your waist now. Ahead, you see moonlight, and hear a horrible croaky voice singing.",
        gain: { gp: 18 },
        choices: [{ text: "Wade toward the moonlight", go: "grotto" }]
      },
      grotto: {
        scene: "Granny Brine",
        text: "A huge grotto under the cliffs, moonlight shining onto a black pool. In the middle, on a rock covered in shells and fishbones, sits a hunched old woman with seaweed hair. She strokes her cheek with a pearl that glows like the full moon. \"Am I beautiful yet?\" she croons. \"Am I? AM I?\" A sahuagin guard rises out of the pool beside her.",
        choices: [
          { text: "\"That pearl is cursed! It's making you UGLIER!\"", check: "Deception", dc: 13, pass: "tossed", fail: "grottoFight" },
          { text: "\"You're the most beautiful creature in the sea.\"", check: "Deception", dc: 15, pass: "flattered", fail: "grottoFight" },
          { text: "Attack the guard", go: "grottoFight" }
        ]
      },
      tossed: {
        scene: "Race for the pearl",
        text: "Granny Brine shrieks and flings the pearl away. It bounces across the rocks, and you and the sahuagin both dive for it!",
        choices: [{ text: "Fight for it", fight: { map: "hag-grotto", monsters: [["Sahuagin Warrior", 1]] }, win: "won" }]
      },
      flattered: {
        scene: "Flattery",
        text: "Granny Brine's face softens into a horrible smile. \"Ooh, you sweet thing. Then I don't need this silly pearl at all, do I?\" She tosses it to you and sinks happily into the pool, humming. Her guard looks very confused, then swims after her.",
        choices: [{ text: "Grab the pearl and go", go: "won" }]
      },
      grottoFight: {
        scene: "Get them!",
        text: "\"Thieves!\" screeches Granny Brine. \"Get them, my pretties!\" A sahuagin and a giant crab come at you through the shallows.",
        choices: [{ text: "Fight!", fight: { map: "hag-grotto", monsters: [["Sahuagin Warrior", 1], ["Giant Crab", 1]] }, win: "won" }]
      },
      won: {
        scene: "The Moon Pearl",
        text: "Granny Brine dives into the deep with a furious gurgle, and doesn't come back. The Moon Pearl is warm and smooth in your hands, and glows so brightly you can see every shell in the grotto. Among her things you find some old coins. Coral bursts out of the water, grinning. \"You did it!\"",
        gain: { gp: 40 },
        choices: [{ text: "Take the pearl home to the reef", go: "ending" }]
      },
      ending: {
        scene: "The reef at dawn",
        text: "At dawn, the merfolk queen rises from the water, crowned with coral, and takes the pearl in both hands. It flares like a little moon, and the sea goes calm, smooth as glass to the horizon. She gives you a pearl from her treasury. In Shellby the water drains away, the fishers cheer, someone starts playing a fiddle, and the party lasts all day.",
        gain: { gp: 70, items: ["A pearl from the merfolk queen (50 gp)"] },
        end: true
      }
    }
  },
  // -------------------------------------------------------------------
  ogre: {
    title: "🧌 The Hungry Ogre",
    about: "An ogre took over the bridge to market and eats everything. Beat him in a riddle game, or a fight.",
    start: "start",
    nodes: {
      start: {
        scene: "The road to Fairbrook",
        text: "Farmer Maddox is a huge man with a tiny voice. \"An ogre moved under the bridge to market,\" he squeaks, twisting his cap. \"Grumblegut, he calls himself. He takes all our food as toll! And yesterday he took Duchess, my prize pig. He's going to roast her for his birthday TOMORROW!\" He points down the road. There's a gate made of broken carts across it, and a sign: TOLL. PAY FOOD. OR ELSE.",
        choices: [
          { text: "Walk up and say you're the ogre's friends", check: "Deception", dc: 13, pass: "through", fail: "goblins" },
          { text: "March up to the gate", go: "goblins" }
        ]
      },
      through: {
        scene: "Friends of the ogre",
        text: "\"Friends of Grumblegut?\" The goblin squints at you, then shrugs. \"Go on, then. He's in a good mood. He's thinking about pig.\" You walk straight through.",
        choices: [{ text: "Head to the cottage by the bridge", go: "kitchen" }]
      },
      goblins: {
        scene: "Toll goblins",
        text: "Behind the gate, two goblins in mismatched armour are arguing over a basket of eggs. One shrieks, \"CUSTOMERS! Pay food or get stabbed!\"",
        choices: [{ text: "Fight!", fight: { map: "toll-road", monsters: [["Goblin Warrior", 2]] }, win: "kitchen" }]
      },
      kitchen: {
        scene: "The ogre's kitchen",
        text: "Grumblegut has turned the toll-keeper's cottage into a kitchen. A cauldron big enough to bathe in bubbles over the fire. On the wall, a menu: MONDAY: CABBAGE. TUESDAY: CHEESE. WEDNESDAY: PIG!!! (BIRTHDAY). In a pen out back, a fat pink pig with a blue ribbon oinks at you hopefully. Then the guard dogs start barking.",
        choices: [
          { text: "Throw the dogs some of the ogre's sausages", check: "Animal Handling", dc: 12, pass: "duchess", fail: "dogs" },
          { text: "Fight the dogs", go: "dogs" }
        ]
      },
      dogs: {
        scene: "Guard dogs",
        text: "Two huge mastiffs bound out of the cottage, drooling and growling.",
        choices: [{ text: "Fight!", fight: { map: "ogre-kitchen", monsters: [["Mastiff", 2]] }, win: "duchess" }]
      },
      duchess: {
        scene: "Duchess",
        text: "You lift the latch on the pen, and Duchess trots out, oinking with joy, and runs off down the road toward home. On the kitchen table you find a jar of coins and a note in big wobbly letters: \"GRUMBLEGUT LOVE RIDDLES. NEVER ASK HIM ABOUT THE MOUNTAIN.\"",
        gain: { gp: 15 },
        choices: [{ text: "Go to the bridge", go: "bridge" }]
      },
      bridge: {
        scene: "Grumblegut",
        text: "In the middle of the mossy bridge sits the biggest person you've ever seen: twice as tall as a door, with a belly like a barrel and a club made from a whole tree. He's eating a cabbage like an apple. A bugbear with a sack leans next to him. \"Who goes there?\" booms the ogre. \"Grumblegut is HUNGRY! And somebody let my pig out!\"",
        choices: [
          { text: "\"Let's play a riddle game!\"", go: "riddle1" },
          { text: "Attack!", go: "bridgeFight" }
        ]
      },
      riddle1: {
        scene: "Riddle one",
        text: "Grumblegut claps his huge hands. \"RIDDLES! Grumblegut LOVES riddles! Three riddles. You win, Grumblegut goes away. You lose, Grumblegut eats your lunch. And your boots.\" He leans down, breath like old cabbage. \"What has to be broken before you can use it?\"",
        choices: [
          { text: "\"An egg!\"", go: "riddle2" },
          { text: "\"A promise!\"", go: "wrong" },
          { text: "Think hard", check: "save:int", dc: 10, pass: "riddle2", fail: "wrong" }
        ]
      },
      riddle2: {
        scene: "Riddle two",
        text: "\"RIGHT!\" roars Grumblegut, delighted. \"Next one! What has a neck, but no head?\"",
        choices: [
          { text: "\"A giraffe!\"", go: "wrong" },
          { text: "\"A bottle!\"", go: "riddle3" },
          { text: "Think hard", check: "save:int", dc: 12, pass: "riddle3", fail: "wrong" }
        ]
      },
      riddle3: {
        scene: "Your turn",
        text: "\"RIGHT AGAIN!\" Grumblegut scratches his head. \"Now YOU ask Grumblegut one. If Grumblegut can't answer, Grumblegut goes home.\"",
        choices: [
          { text: "\"The more you take, the more you leave behind. What are they?\"", check: "Persuasion", dc: 11, pass: "beaten", fail: "snatch" },
          { text: "\"What's in my pocket?\"", go: "beaten" }
        ]
      },
      wrong: {
        scene: "WRONG!",
        text: "\"WRONG!\" Grumblegut roars with laughter. \"Grumblegut wins! Snatch, get their boots!\" The bugbear grins and comes at you with a club.",
        choices: [{ text: "Fight Snatch", fight: { map: "stone-bridge", monsters: [["Bugbear Warrior", 1]] }, win: "snatchDown" }]
      },
      snatch: {
        scene: "A sore loser",
        text: "Grumblegut thinks so hard his face goes purple. \"...Grumblegut doesn't know.\" He sulks. But his bugbear, Snatch, growls. \"I'M not losing my dinner to a riddle.\" He comes at you.",
        choices: [{ text: "Fight Snatch", fight: { map: "stone-bridge", monsters: [["Bugbear Warrior", 1]] }, win: "beaten" }]
      },
      snatchDown: {
        scene: "Snatch is down",
        text: "Snatch lands in the river with an enormous splash and floats away downstream, spluttering. Grumblegut looks at you with new respect. \"Hmm. Tricky little people. Fine. One more riddle. Grumblegut asks: what has keys but can't open locks?\"",
        choices: [
          { text: "\"A piano!\"", go: "beaten" },
          { text: "Think hard", check: "save:int", dc: 12, pass: "beaten", fail: "beaten" }
        ]
      },
      bridgeFight: {
        scene: "Not a good idea",
        text: "Grumblegut swats you with the back of his hand like a fly, and you tumble across the bridge. \"Snatch!\" he yawns. \"Deal with it.\" The bugbear rushes you while the ogre goes back to his cabbage.",
        choices: [{ text: "Fight Snatch", fight: { map: "stone-bridge", monsters: [["Bugbear Warrior", 1]] }, win: "snatchDown" }]
      },
      beaten: {
        scene: "Grumblegut goes home",
        text: "Grumblegut sighs a huge cabbage-smelling sigh. \"Grumblegut always keeps his word.\" He picks up his sack (you let him keep the cabbages) and stomps off up the mountain, muttering about tricky little people. He leaves behind a pouch of coins and a silver tankard.",
        gain: { gp: 35, items: ["Silver tankard (15 gp)"] },
        choices: [{ text: "Walk back to the market", go: "ending" }]
      },
      ending: {
        scene: "Fairbrook market",
        text: "By the next morning, carts are rolling over the bridge again, and Fairbrook market is full of noise and colour. Farmer Maddox is waiting at the gate with Duchess on a lead, her blue ribbon freshly washed. \"She wants to say thank you,\" he squeaks. Duchess oinks and licks your hand. The farmers pay you, and give you a wheel of the finest cheese in the valley.",
        gain: { gp: 60, items: ["A wheel of prize cheese"] },
        end: true
      }
    }
  },
  // -------------------------------------------------------------------
  grove: {
    title: "🍂 The Withering Grove",
    about: "An angry druid is turning the forest's animals against a village. Stop him, or change his mind.",
    start: "start",
    nodes: {
      start: {
        scene: "Oakhollow",
        text: "As you walk into the village of Oakhollow, you notice the trees nearest the houses have brown, curling leaves, though it's the middle of spring. At the woodcutters' camp, a man with a gold chain and very clean boots is shouting. \"I don't care what's in the woods! Get back to work!\" Then the ground starts to shake. Out of the trees comes a stampede of snorting wild boars!",
        choices: [
          { text: "Wave your arms and steer them aside", check: "Animal Handling", dc: 12, pass: "scared", fail: "boars" },
          { text: "Stand and fight", go: "boars" }
        ]
      },
      scared: {
        scene: "Frightened, not angry",
        text: "Up close, you can see it in their eyes: the boars are terrified, not angry. Most of them swerve around you. One big boar is too panicked to turn.",
        choices: [{ text: "Stop it", fight: { map: "woodcutter-camp", monsters: [["Boar", 1]] }, win: "pike" }]
      },
      boars: {
        scene: "Stampede!",
        text: "A boar charges straight at you, tusks down, and a badger bursts out of the ground beside it!",
        choices: [{ text: "Fight!", fight: { map: "woodcutter-camp", monsters: [["Boar", 1], ["Giant Badger", 1]] }, win: "pike" }]
      },
      pike: {
        scene: "Garrick Pike",
        text: "The animals are gone. The man with the gold chain dusts himself off. \"Garrick Pike, foreman. That's the third attack this week! It's that wild man in the woods. He's sending them!\" Behind him, an old woodcutter mutters, \"I TOLD you we shouldn't have cut the Elder Oak.\"",
        choices: [
          { text: "\"What did you do to the Elder Oak?\"", check: "Intimidation", dc: 12, pass: "confess", fail: "forest" },
          { text: "Head into the forest to find the wild man", go: "forest" }
        ]
      },
      confess: {
        scene: "The truth",
        text: "Garrick goes pale. \"The Elder Oak is the biggest tree in the forest! Its wood is worth a fortune! We only got halfway through it before dark...\" The old woodcutter shakes her head sadly. \"You don't cut the Elder Oak. Everybody knows that.\"",
        choices: [{ text: "Go into the forest", go: "forest" }]
      },
      forest: {
        scene: "The dark hollow",
        text: "The path gets darker as the trees grow close and their branches lace together overhead. You come to a hollow where an old river once ran, full of ferns, fallen trees and long cool shadows. Something long moves along a branch above you. And in the darkest corner, two yellow eyes are watching.",
        choices: [
          { text: "Hold up your light and look carefully", check: "Perception", dc: 12, pass: "clay", fail: "hollowFight" },
          { text: "Walk on quietly", check: "Stealth", dc: 13, pass: "clay", fail: "hollowFight" }
        ]
      },
      hollowFight: {
        scene: "Ambush",
        text: "A snake drops from the branch and wraps around you, squeezing!",
        choices: [{ text: "Fight!", fight: { map: "dark-hollow", monsters: [["Constrictor Snake", 1]] }, win: "clay" }]
      },
      clay: {
        scene: "River clay",
        text: "In the old riverbed you find soft grey clay, the kind that's good for healing hurt trees, and in a hollow log, a lost traveller's pack with some coins and a potion. Bare footprints lead on, and wherever they step, a tiny flower has sprouted.",
        gain: { gp: 20, items: ["Potion of Healing", "A bag of river clay"] },
        choices: [{ text: "Follow the flowers", go: "oak" }]
      },
      oak: {
        scene: "The Elder Oak",
        text: "In the heart of the forest stands the Elder Oak, so huge that ten people couldn't reach around it. A terrible axe wound cuts halfway through its trunk, and sap runs down it like tears. A wild-haired man in a cloak of leaves stands before it with a great brown bear. \"You come from the village,\" he says quietly. \"The village that did THIS.\"",
        choices: [
          { text: "Show him the river clay: \"We came to heal it.\"", check: "Persuasion", dc: 12, pass: "heal", fail: "bear" },
          { text: "\"Call off your animals, or else.\"", go: "bear" }
        ]
      },
      heal: {
        scene: "Healing the oak",
        text: "Thorne stares at the clay. Then, slowly, he nods. Together you pack the wound with clay and moss and bind it with rope. You pour a little healing potion on the roots.",
        choices: [
          { text: "Do your very best work", check: "Nature", dc: 11, pass: "healed", fail: "almost" }
        ]
      },
      almost: {
        scene: "Not quite",
        text: "It's not quite right: the clay keeps slipping. Thorne kneels beside you and shows you how, his hands gentle. \"Like this. Slowly.\" The second time, it holds.",
        choices: [{ text: "Watch the oak", go: "healed" }]
      },
      healed: {
        scene: "Green again",
        text: "For a long moment, nothing happens. Then a single brown leaf turns green. Then another. Then the whole tree shivers, and new leaves burst out all over it like green fireworks. Thorne laughs, and his bear rolls on her back in the moss. \"I'll call off the animals,\" he says. \"But the man who ordered this must come and say sorry. To the tree.\" He gives you an acorn from the Elder Oak.",
        gain: { items: ["An acorn from the Elder Oak"] },
        choices: [{ text: "Go back to Oakhollow", go: "ending" }]
      },
      bear: {
        scene: "Bramble",
        text: "\"Bramble,\" says Thorne. The great bear rises onto her back legs, twice as tall as you, and roars so loudly that leaves fall from the trees.",
        choices: [{ text: "Fight the bear", fight: { map: "elder-oak", monsters: [["Black Bear", 1]] }, win: "surrender" }]
      },
      surrender: {
        scene: "Enough",
        text: "\"Enough! Bramble, stop!\" Thorne runs to his bear and puts his arms around her neck. \"Don't hurt her. I'll stop. I'll call them off.\" He looks up at the dying oak, and his face crumples. \"It doesn't matter now anyway.\"",
        choices: [
          { text: "\"Maybe it does. Let's try to save it together.\"", go: "heal" },
          { text: "Leave him and go back to the village", go: "sadEnd" }
        ]
      },
      sadEnd: {
        scene: "An uneasy peace",
        text: "The animals stop attacking Oakhollow, and the village pays you. But the Elder Oak never turns green again, and on quiet nights, the woodcutters say they can hear the forest grieving.",
        gain: { gp: 70 },
        end: true
      },
      ending: {
        scene: "Peace in Oakhollow",
        text: "By the time you reach Oakhollow, every brown leaf has turned green again. You march Garrick Pike into the forest to apologize to the oak, which he does, red-faced, while the woodcutters try not to laugh. Thorne steps out of the trees, and the oldest woodcutter takes off her hat and bows to him. One by one, the others do the same. The village pays you, and that night, the forest is full of birdsong.",
        gain: { gp: 70 },
        end: true
      }
    }
  },
  // -------------------------------------------------------------------
  griffon: {
    title: "🪶 The Caged Griffon",
    about: "Poachers caught a young griffon, and its family is raiding the town. Free it to make peace.",
    start: "start",
    nodes: {
      start: {
        scene: "Windmere",
        text: "Windmere's roofs have holes in them, and pots and pans hang on strings everywhere to scare the griffons away. The shepherd Bram Tully shows you his smashed sheep pen. \"Every night they come screeching down from the Crag of Talons. A hundred years they've left us alone. Why now?\" A boy tugs your sleeve. \"I saw strangers with nets and cages, camping by the river. They had dogs.\"",
        choices: [
          { text: "Go to the river camp", go: "camp" },
          { text: "Ask the boy what else he saw", check: "Persuasion", dc: 10, pass: "boy", fail: "camp" }
        ]
      },
      boy: {
        scene: "What the boy saw",
        text: "\"One of them had a velvet coat,\" the boy whispers. \"She laughed a lot. And they had a big cage on a wagon, with a blanket over it. Something inside was crying like a bird.\"",
        choices: [{ text: "Hurry to the camp", go: "camp" }]
      },
      camp: {
        scene: "The poachers' camp",
        text: "The camp has been packed up in a hurry. Nets with huge golden-brown feathers stuck in them lie on the ground. Two poachers are loading the last crates, and two big dogs strain at their chains. \"Oi! Clear off!\" one shouts, and unchains them.",
        choices: [
          { text: "Calm the dogs down", check: "Animal Handling", dc: 12, pass: "oneDog", fail: "dogs" },
          { text: "Fight", go: "dogs" }
        ]
      },
      oneDog: {
        scene: "Good dog",
        text: "You crouch, hold out your hand and speak softly. One dog stops, sniffs, and wags its tail. The poacher swears and draws his bow.",
        choices: [{ text: "Fight the poacher", fight: { map: "poacher-camp", monsters: [["Scout", 1]] }, win: "receipt" }]
      },
      dogs: {
        scene: "Dogs!",
        text: "The mastiffs bound toward you, barking!",
        choices: [{ text: "Fight!", fight: { map: "poacher-camp", monsters: [["Mastiff", 2]] }, win: "receipt" }]
      },
      receipt: {
        scene: "A receipt",
        text: "The poachers run off into the woods. In one of the crates you find a receipt: \"One griffon, young, alive: 500 gp on delivery. Lord Ashcombe.\" So that's it. They stole a baby griffon, and its parents think the town did it. Wagon tracks lead up the old cliff road.",
        choices: [{ text: "Follow the tracks up the cliffs", go: "cliffs" }]
      },
      cliffs: {
        scene: "Vulture cliffs",
        text: "The cliff road is a narrow ledge with a long drop on one side. As you climb, dark shapes circle lower and lower: vultures, with bald pink heads and hungry eyes. They've been following the wagon, waiting for something to die. Now they've decided you'll do.",
        choices: [
          { text: "Press on fast up the crumbling road", check: "Athletics", dc: 12, pass: "top", fail: "vultures" },
          { text: "Wave your weapon and shout at them", check: "Intimidation", dc: 11, pass: "top", fail: "vultures" }
        ]
      },
      vultures: {
        scene: "Hungry vultures",
        text: "The flock swoops down, flapping and pecking!",
        choices: [{ text: "Fight!", fight: { map: "vulture-cliffs", monsters: [["Vulture", 2], ["Giant Vulture", 1]] }, win: "top" }]
      },
      top: {
        scene: "The cage wagon",
        text: "At the crossroads on the clifftop, a wagon with an iron cage waits under a lonely tree. Inside, a young griffon the size of a big dog throws himself against the bars, screeching. A woman in a velvet coat counts gold coins and smiles at you. \"Heroes. How tiresome. I'll give you fifty gold to walk away.\" A big man with a club stands beside her.",
        choices: [
          { text: "\"Look up! The griffons are coming!\"", check: "Deception", dc: 12, pass: "distracted", fail: "wagonFight" },
          { text: "Run for the cage and break it open", check: "Athletics", dc: 13, pass: "freed", fail: "wagonFight" },
          { text: "\"Keep your gold. Open the cage.\"", go: "wagonFight" }
        ]
      },
      distracted: {
        scene: "Panic",
        text: "Velvet and her guard look up at the sky in terror, and you're already moving. By the time they look back down, you're right in front of them.",
        choices: [{ text: "Fight the guard", fight: { map: "cage-wagon", monsters: [["Tough", 1]] }, win: "won" }]
      },
      freed: {
        scene: "Skyclaw is free",
        text: "You grab the bars and heave. The old lock snaps! The young griffon bursts out with a screech of joy and leaps at Velvet's guard, wings flapping. \"NO!\" shrieks Velvet. \"Do you know what that's WORTH?\"",
        choices: [{ text: "Fight beside the griffon", fight: { map: "cage-wagon", monsters: [["Tough", 1]] }, win: "won" }]
      },
      wagonFight: {
        scene: "Velvet's guards",
        text: "Velvet sighs. \"Have it your way.\" Her guard comes at you with his club, and an archer steps out from behind the wagon.",
        choices: [{ text: "Fight!", fight: { map: "cage-wagon", monsters: [["Tough", 1], ["Scout", 1]] }, win: "won" }]
      },
      won: {
        scene: "Thunder from the sky",
        text: "Velvet throws down her purse and runs. Then the sky goes dark, and two enormous griffons land on the clifftop with a sound like thunder, golden and fierce. The young griffon tumbles toward them, chirping, and his mother wraps him in her wings. Then she turns her great eagle eyes on you, and stares, and stares. And bows her head.",
        gain: { gp: 45 },
        choices: [{ text: "Walk back down to Windmere", go: "ending" }]
      },
      ending: {
        scene: "Peace in Windmere",
        text: "That night, for the first time in a week, Windmere sleeps in peace. In the morning, the townsfolk find a pile of golden feathers in the square, each one as long as your arm, and a sheep, returned, looking very confused. The town pays you gladly. And high on the Crag of Talons, a young griffon screeches, which you're fairly sure means thank you.",
        gain: { gp: 75, items: ["A golden griffon feather"] },
        end: true
      }
    }
  },
  // -------------------------------------------------------------------
  tower: {
    title: "🧙 The Muddled Wizard's Tower",
    about: "A wizard turned himself into a frog by mistake. Climb his wild tower and find the cure.",
    start: "start",
    nodes: {
      start: {
        scene: "Thistledown",
        text: "In the town square of Thistledown, a small green frog in a tiny pointed hat sits on the fountain, croaking furiously at everyone who walks past. When you get close, it speaks. \"FINALLY! Somebody who LISTENS! I'm Mortimer! The wizard! Of the tower! I've been FROGGED! Pick me up! We haven't got all day!\"",
        choices: [
          { text: "Pick him up gently", go: "pocket" },
          { text: "\"Prove you're a wizard.\"", check: "Arcana", dc: 10, pass: "proof", fail: "pocket" }
        ]
      },
      proof: {
        scene: "Proof",
        text: "You look closely. There's a faint shimmer of magic around the frog: a transformation spell, a messy one. \"Hiccup potion,\" Mortimer mutters. \"Wrong bottle. Don't ask.\"",
        choices: [{ text: "Put him in your pocket and go", go: "pocket" }]
      },
      pocket: {
        scene: "To the tower",
        text: "From your pocket, Mortimer directs you to a crooked purple tower on the hill. \"The cure's at the top. Blue potion. Unfrogging Draught. But my tower's gone a bit wild without me.\" In the overgrown garden, something rusty-red with long feelers is munching on the iron gate.",
        choices: [
          { text: "Throw a handful of nails far away", check: "Athletics", dc: 10, pass: "garden", fail: "rust" },
          { text: "Sneak past it along the bushes", check: "Stealth", dc: 12, pass: "garden", fail: "rust" }
        ]
      },
      rust: {
        scene: "The rust monster",
        text: "It smells your metal and scuttles toward you, feelers waving hungrily! \"Don't let it touch your sword!\" squeaks Mortimer.",
        choices: [{ text: "Fight it (carefully!)", fight: { map: "tower-garden", monsters: [["Rust Monster", 1]] }, win: "garden" }]
      },
      garden: {
        scene: "The garden",
        text: "You make it through the garden. A flying snake hisses at you from a dragon-shaped bush, then loses interest. The tower door creaks open.",
        choices: [{ text: "Go inside", go: "library" }]
      },
      library: {
        scene: "The hungry library",
        text: "The ground floor is one enormous library. Books flap around the room like birds. A little clay creature with wings, no bigger than a cat, is sorting books into piles, muttering, \"Grizzle says sell it all, sell it all...\" Mortimer pokes his head out. \"Pip! It's ME!\" The homunculus looks at the frog, and screams.",
        choices: [
          { text: "\"Quiet in the library!\"", check: "Intimidation", dc: 12, pass: "quiet", fail: "books" },
          { text: "Help Mortimer convince Pip", check: "Persuasion", dc: 12, pass: "pip", fail: "books" }
        ]
      },
      quiet: {
        scene: "Shhh",
        text: "Every flying book stops in mid-air and drops neatly back onto its shelf. Pip the homunculus stares at you, then bows. \"Yes, librarian. Sorry, librarian.\" He shows you the secret stairs.",
        choices: [{ text: "Climb the stairs", go: "desk" }]
      },
      pip: {
        scene: "Pip believes",
        text: "Mortimer recites Pip's birthday, his favourite food (ink) and the name of his teddy bear. Pip bursts into tears and hugs the frog. \"Master! Grizzle's gone mad! He's upstairs!\" He shows you the secret stairs.",
        choices: [{ text: "Climb the stairs", go: "desk" }]
      },
      books: {
        scene: "Bookworms!",
        text: "Pip shrieks for help, and a cloud of tiny magical bookworms rises from the shelves, buzzing and biting!",
        choices: [{ text: "Fight!", fight: { map: "tower-library", monsters: [["Swarm of Insects", 1]] }, win: "desk" }]
      },
      desk: {
        scene: "A reading desk",
        text: "On a reading desk by the stairs, you find a hollow book called NOT MONEY, which is full of money, and a potion. Mortimer coughs. \"That's, er, for emergencies.\"",
        gain: { gp: 20, items: ["Potion of Healing"] },
        choices: [{ text: "Climb to the laboratory", go: "lab" }]
      },
      lab: {
        scene: "Grizzle",
        text: "The laboratory is full of bubbling bottles and stuffed crocodiles hanging from the ceiling. Standing on a stack of books, a little red imp in a wizard's hat far too big for him is packing potions into a wooden chest. \"Grizzle is the wizard now! Grizzle will sell the potions and buy a CASTLE!\" Then he sees the frog. \"Oh. You.\"",
        choices: [
          { text: "Offer Grizzle a deal: a day off a week and a hat that fits", check: "Persuasion", dc: 13, pass: "deal", fail: "labFight" },
          { text: "Grab the blue potions while he's talking", check: "Sleight of Hand", dc: 13, pass: "potions", fail: "labFight" },
          { text: "Attack!", go: "labFight" }
        ]
      },
      deal: {
        scene: "A deal",
        text: "Grizzle's tail stops twitching. \"A day off? Every week? And... a hat that FITS?\" He looks at Mortimer. Mortimer sighs and nods. Grizzle hops down and hands you a tray with three blue potions. \"One of them's the right one,\" he says. \"Grizzle doesn't know which.\"",
        choices: [{ text: "Pick the right blue potion", go: "potions" }]
      },
      labFight: {
        scene: "Grizzle fights",
        text: "\"Grizzle will NOT be un-wizarded!\" The imp vanishes, and something stings you from the empty air!",
        choices: [{ text: "Fight the imp", fight: { map: "tower-lab", monsters: [["Imp", 1]] }, win: "potions" }]
      },
      potions: {
        scene: "Three blue potions",
        text: "Three blue potions in a row. Mortimer squints at them. \"It's, er... one of those.\"",
        choices: [
          { text: "Study them carefully", check: "Investigation", dc: 12, pass: "unfrog", fail: "duck" }
        ]
      },
      duck: {
        scene: "QUACK",
        text: "Mortimer drinks it. There's a POP, and he turns purple. Another POP, and he's a duck. A third POP, and he's a frog again, very cross. \"Wrong one,\" he croaks. You try the next bottle.",
        choices: [{ text: "Try the next one", go: "unfrog" }]
      },
      unfrog: {
        scene: "POP",
        text: "Mortimer gulps it down. POP! A puff of green smoke, and a loud hiccup. When the smoke clears, a tiny old man with a long white beard sits on the table, still wearing the pointed hat. He wiggles his fingers. \"HANDS!\" he shouts. \"Glorious HANDS!\" Then he hiccups, and looks very worried.",
        choices: [{ text: "Celebrate", go: "ending" }]
      },
      ending: {
        scene: "A party in the garden",
        text: "Mortimer pays you with a heavy purse and a potion each, and makes you promise never to let him make potions on his own again. That evening he throws a party in the garden, where the books fly around like happy birds, Pip serves ink-flavoured cake (nobody eats it), and even Grizzle gets a hat that fits.",
        gain: { gp: 80, items: ["Potion of Healing"] },
        end: true
      }
    }
  },
  // -------------------------------------------------------------------
  delve: {
    title: "💎 The Deep Delve",
    about: "Dwarf miners are trapped deep under the mountain, in the caves of the blind grimlocks. Bring them home.",
    start: "start",
    nodes: {
      start: {
        scene: "Stonebeard",
        text: "At the mine entrance of Stonebeard, a crowd of worried dwarves stands around a mine cart that rattled up the rails this morning, empty except for a slate: TRAPPED. DEEP LEVEL. LAMPS LOW. SEND HELP. DAGNA. The guild master, a dwarf with a magnificent red beard, gives you a lamp. \"Five of our best are down there,\" he says. \"And something else, too.\"",
        choices: [
          { text: "Ask what's down there", check: "History", dc: 11, pass: "lore", fail: "lift" },
          { text: "Take the lift down", go: "lift" }
        ]
      },
      lore: {
        scene: "Grimlocks",
        text: "An old dwarf spits. \"Grimlocks. Blind as stones, but they hear a mouse sneeze a mile away. Light means nothing to 'em. Noise brings 'em running.\" She gives you a pair of soft cloth boot-covers. \"For sneaking.\"",
        choices: [{ text: "Take the lift down", go: "lift" }]
      },
      lift: {
        scene: "The deep mine",
        text: "The lift takes you down, down, down. At the bottom, every lamp in the mine has been smashed. Your one lamp makes a small circle of light in a world of black. Then you hear it: clicking, sniffing, coming closer. Grey shapes with no eyes, holding stone clubs.",
        choices: [
          { text: "Freeze, and don't make a sound", check: "Stealth", dc: 12, pass: "past", fail: "grimlocks" },
          { text: "Fight", go: "grimlocks" }
        ]
      },
      past: {
        scene: "Silent as stone",
        text: "You hold your breath. A grimlock walks so close you could touch it, sniffing the air. Its ears twitch. Then it moves on into the dark, and the others follow.",
        choices: [{ text: "Go deeper", go: "cavern" }]
      },
      grimlocks: {
        scene: "Grimlocks!",
        text: "A grimlock's head snaps toward you, and it shrieks. They come at you out of the dark, swinging stone clubs!",
        choices: [{ text: "Fight!", fight: { map: "dwarf-mine", monsters: [["Grimlock", 2]] }, win: "cavern" }]
      },
      cavern: {
        scene: "The slime cavern",
        text: "The tunnel opens into a cave so big your lamplight doesn't reach the ceiling. The floor is wet and slippery. In the middle, a vein of blue gems sparkles in the rock like a river of stars. Somewhere ahead: three taps, a pause, three taps. Dwarf code for \"we're alive\". Then one of the puddles on the floor starts to move.",
        choices: [
          { text: "Jump back from the puddle", check: "Acrobatics", dc: 11, pass: "gems", fail: "ooze" },
          { text: "Stab the puddle", go: "ooze" }
        ]
      },
      ooze: {
        scene: "A living puddle",
        text: "The puddle rises up, grey and glistening: a Gray Ooze! It slides toward you, and your belt buckle starts to fizz.",
        choices: [{ text: "Fight!", fight: { map: "slime-cavern", monsters: [["Gray Ooze", 1]] }, win: "gems" }]
      },
      gems: {
        scene: "Blue gems",
        text: "You chip a few blue gems out of the rock. They're cold and glittering, and worth a small fortune. The tapping is coming from a narrow crack on the far side of the cavern.",
        gain: { gp: 30 },
        choices: [{ text: "Squeeze through the crack", go: "miners" }]
      },
      miners: {
        scene: "The miners",
        text: "Behind an overturned mine cart, five dirty, exhausted dwarves huddle around one last flickering lamp. Old Dagna Ironfist grips your hand. \"Took you long enough.\" But the way out leads through the grimlock den: a cavern of moss beds and bone carvings, where grimlocks sniff the air, and at the back, something huge and see-through glistens.",
        choices: [
          { text: "Tap out a friendly rhythm on the rock", check: "Performance", dc: 13, pass: "peace", fail: "den" },
          { text: "Sneak the miners past", check: "Stealth", dc: 14, pass: "sneak", fail: "den" },
          { text: "Charge through", go: "den" }
        ]
      },
      peace: {
        scene: "Rhythm",
        text: "You tap: three beats, a pause, three beats. The grimlocks go still. Then their chief, an old grimlock with bone beads, taps back. Back and forth you go, until the chief makes a sound like laughing. Dagna promises, solemnly, that the dwarves will never dig into the deep caves again. The chief taps once, steps aside, and presses a pouch of blue gems into your hand.",
        gain: { gp: 40 },
        choices: [{ text: "Lead the miners home", go: "ending" }]
      },
      sneak: {
        scene: "Tiptoe",
        text: "Five dwarves in heavy boots tiptoe through the den behind you, holding their breath, beards tucked into their belts. A grimlock sniffs. Another turns its head. And then you're through, into the tunnel, and running for the lift.",
        choices: [{ text: "Run for the lift", go: "ending" }]
      },
      den: {
        scene: "The den wakes",
        text: "A dwarf's boot scrapes on stone, and every grimlock's head snaps round. They charge, and something leathery drops from the ceiling!",
        choices: [{ text: "Fight!", fight: { map: "grimlock-den", monsters: [["Grimlock", 1], ["Darkmantle", 1]] }, win: "denWon" }]
      },
      denWon: {
        scene: "The way is clear",
        text: "The grimlocks scatter into side tunnels, shrieking. In the moss beds you find some old coins the grimlocks collected, and the way to the lift is clear. Behind you, the huge see-through cube slides slowly after you, but it's far too slow to catch you.",
        gain: { gp: 25 },
        choices: [{ text: "Run for the lift", go: "ending" }]
      },
      ending: {
        scene: "Daylight",
        text: "The lift creaks up into the daylight, and when Dagna Ironfist steps out blinking into the sun, the cheer is so loud it echoes off the mountain three times. There's hugging and beard-pulling and crying. That night the guild throws a feast in the great hall, and Dagna raises her tankard to you: \"To the heroes who came down into the dark for us.\"",
        gain: { gp: 80 },
        end: true
      }
    }
  },
  // -------------------------------------------------------------------
  valley: {
    title: "🦖 The Lost Valley",
    about: "An explorer's balloon crashed in a hidden valley full of dinosaurs. Rescue her before the allosaurus does.",
    start: "start",
    nodes: {
      start: {
        scene: "Into the clouds",
        text: "The note came by carrier pigeon: \"Crashed in a hidden valley. DINOSAURS. Send help. Bring biscuits. P.P.\" Professor Penelope Pickwick, the city's most famous explorer, is lost somewhere in the Misty Mountains. You climb the last ridge, push through a wall of cold cloud, and step out into another world: a steaming green jungle, warm as summer, with ferns as tall as houses. Far away, something roars, and every bird in the valley takes off at once.",
        choices: [
          { text: "Search the edge of the jungle carefully", check: "Investigation", dc: 10, pass: "notebook", fail: "lizards" },
          { text: "Head straight into the ferns", go: "lizards" }
        ]
      },
      notebook: {
        scene: "The professor's notebook",
        text: "Caught in a fern you find a leather notebook. The last page says: \"The great lizard hunts by MOVEMENT and SMELL. Hates smoke. Loves the red fruit of the tall palms. Can't climb.\" You tuck it away. That might be useful.",
        gain: { items: ["Professor Pickwick's notebook"] },
        choices: [{ text: "Go into the jungle", go: "jungle" }]
      },
      jungle: {
        scene: "Giant lizards",
        text: "As you push into the ferns, a lizard the size of a pony turns its head and flicks out its tongue. It doesn't look friendly.",
        choices: [
          { text: "Back away slowly", check: "Animal Handling", dc: 11, pass: "ruins", fail: "lizards" },
          { text: "Fight", go: "lizards" }
        ]
      },
      lizards: {
        scene: "Lizards!",
        text: "Two giant lizards come hissing out of the ferns!",
        choices: [{ text: "Fight!", fight: { map: "jungle-edge", monsters: [["Giant Lizard", 2]] }, win: "ruins" }]
      },
      ruins: {
        scene: "The ape ruins",
        text: "In the middle of the jungle stand the ruins of an ancient city, wrapped in vines. Apes sit on the walls, watching you with clever eyes. One is wearing a pith helmet. Another is eating biscuits from a tin. The biggest one beats its chest and hoots.",
        choices: [
          { text: "Hoot back, politely", check: "Performance", dc: 12, pass: "friends", fail: "apeFight" },
          { text: "Offer them some of your food", check: "Animal Handling", dc: 12, pass: "friends", fail: "apeFight" }
        ]
      },
      friends: {
        scene: "New friends",
        text: "The apes hoot with laughter. The big one waddles down, hands you the professor's hat, and points a long finger toward a giant tree in the distance. Then it follows you, along with three of its friends, curious to see what you'll do.",
        gain: { gp: 20 },
        choices: [{ text: "Go to the giant tree", go: "tree" }]
      },
      apeFight: {
        scene: "Angry apes",
        text: "The big ape screeches and leaps down from the wall!",
        choices: [{ text: "Fight!", fight: { map: "ape-ruins", monsters: [["Ape", 1]] }, win: "treeAlone" }]
      },
      treeAlone: {
        scene: "On your own",
        text: "The ape flees back into the ruins. You find a carved jade frog among the stones, and see a giant tree in the distance, with something red and yellow tangled in its top.",
        gain: { gp: 20 },
        choices: [{ text: "Go to the giant tree", go: "tree" }]
      },
      tree: {
        scene: "The balloon tree",
        text: "A red-and-yellow balloon is tangled high in the branches, and a small woman in goggles peers down. \"HELLO! Professor Pickwick! Did you bring BISCUITS?\" Then the ground trembles. Out of the ferns steps a dinosaur as tall as a house, with a mouth full of teeth like daggers. It sniffs the air. It turns. It looks at you.",
        choices: [
          { text: "Stand absolutely still", check: "Stealth", dc: 13, pass: "still", fail: "chase" },
          { text: "Build a smoky fire, fast", check: "Survival", dc: 12, pass: "smoke", fail: "chase" },
          { text: "Pile up red palm fruit and run the other way", check: "Deception", dc: 13, pass: "lured", fail: "chase" }
        ]
      },
      still: {
        scene: "Still as a stone",
        text: "You freeze. The allosaurus sniffs, its huge nostrils a hand's width from your face. Its hot breath smells of old meat. Then it snorts, turns, and stomps off to sniff somewhere else.",
        choices: [{ text: "Climb the tree, quickly", go: "climb" }]
      },
      smoke: {
        scene: "Smoke",
        text: "You pile wet leaves on a little fire, and thick white smoke billows across the clearing. The allosaurus sneezes, shakes its huge head, and backs away into the ferns, grumbling.",
        choices: [{ text: "Climb the tree", go: "climb" }]
      },
      lured: {
        scene: "Fruit!",
        text: "You throw armfuls of red palm fruit into a pile and sprint the other way, waving your cloak. The allosaurus hesitates, then goes for the fruit, crunching happily.",
        choices: [{ text: "Run back and climb the tree", go: "climb" }]
      },
      chase: {
        scene: "RUN!",
        text: "The allosaurus roars and charges! You dive behind the giant tree trunk as its jaws snap shut where you were standing.",
        choices: [
          { text: "Dodge and weave around the trunk", check: "Acrobatics", dc: 12, pass: "climb", fail: "hurt" }
        ]
      },
      hurt: {
        scene: "Too close",
        text: "Its tail catches you and sends you flying into the ferns. It hurts. But as the allosaurus turns for another charge, its tail smacks the giant tree, and a huge branch crashes down right on its nose. It roars and backs off into the ferns, shaking its head.",
        choices: [{ text: "Climb the tree while it's distracted", go: "climb" }]
      },
      climb: {
        scene: "Up the tree",
        text: "You climb up through the branches to the balloon and cut the professor loose. She hugs you, then hugs her notebook, then demands a biscuit. Getting her down takes a while (she insists on bringing a sack of dinosaur eggshells), but you make it.",
        gain: { items: ["A sack of dinosaur eggshells (25 gp)"] },
        choices: [{ text: "Climb out of the valley", go: "ending" }]
      },
      ending: {
        scene: "Back to Brasshaven",
        text: "You climb out of the valley at sunset. The professor walks backwards most of the way, staring until the mist closes over it. \"Nobody,\" she says, \"is going to believe me.\" Back in Brasshaven, the Explorers' Club throws a dinner in your honour and pays you well, and the professor tells the story nine times. By the ninth time, the allosaurus is as big as a castle, and you fought it with a spoon.",
        gain: { gp: 80 },
        end: true
      }
    }
  },
  // -------------------------------------------------------------------
  ball: {
    title: "🎭 The Masked Ball",
    about: "Jewels vanish at a grand masked party. Chase the thief over the rooftops, and find out why she did it.",
    start: "start",
    nodes: {
      start: {
        scene: "Vane Manor",
        text: "Countess Isadora Vane has hired you as a secret guard at her masked ball, disguised as a guest, because she got a note: \"The stars will fall tonight.\" The ballroom glitters with a thousand candles. The Countess wears the Starfall Necklace, seven sapphires as blue as the night sky. A young woman in a black cat mask keeps glancing at it, and frowning.",
        choices: [
          { text: "Watch the woman in the cat mask", check: "Insight", dc: 12, pass: "suspect", fail: "midnight" },
          { text: "Ask the Countess where the sapphires came from", check: "History", dc: 13, pass: "history", fail: "midnight" }
        ]
      },
      suspect: {
        scene: "The cat mask",
        text: "She's not admiring the necklace. She looks angry, and sad. A servant curtsies to her: \"Lady Wren.\" The Countess's own niece. A minute before midnight, she slips out onto the balcony.",
        choices: [{ text: "Wait for midnight", go: "midnight" }]
      },
      history: {
        scene: "An old story",
        text: "\"Oh, my grandfather found them,\" the Countess says airily, \"in some old mine in Bluehollow.\" An old servant behind her looks at the floor, and his jaw goes tight.",
        choices: [{ text: "Wait for midnight", go: "midnight" }]
      },
      midnight: {
        scene: "Midnight",
        text: "The great clock strikes midnight. On the twelfth stroke, every light goes out. Someone screams. Glass smashes. In the dark, two very large \"guests\" start throwing punches at you!",
        choices: [
          { text: "Find the lamp lever in the dark", check: "Investigation", dc: 12, pass: "lights", fail: "brawl" },
          { text: "Fight in the dark", go: "brawl" }
        ]
      },
      lights: {
        scene: "Let there be light",
        text: "You find the lamp lever by the door and throw it. The chandeliers blaze back to life. One brawler blinks, sees you, and decides he's not paid enough. The other one swings.",
        choices: [{ text: "Fight him", fight: { map: "ballroom", monsters: [["Tough", 1]] }, win: "gone" }]
      },
      brawl: {
        scene: "Brawl in the dark",
        text: "Fists fly in the darkness. You can barely see who you're hitting!",
        choices: [{ text: "Fight!", fight: { map: "ballroom", monsters: [["Tough", 1], ["Warrior Infantry", 1]] }, win: "gone" }]
      },
      gone: {
        scene: "The stars have fallen",
        text: "The brawlers flee. The Countess clutches her bare throat and shrieks: the necklace is gone! On the balcony, you see a slim shape in a cat mask running across the rooftops, something flashing blue in her hand.",
        choices: [{ text: "Chase her over the rooftops", go: "roofs" }]
      },
      roofs: {
        scene: "The rooftop chase",
        text: "The slate roofs are slippery, and the street is a long way down. The thief runs, leaps and swings from chimney to chimney, then turns and gives you a little bow. Ahead is a gap between two houses, much too wide for comfort.",
        choices: [
          { text: "Leap the gap", check: "Athletics", dc: 12, pass: "tower", fail: "lookouts" },
          { text: "Run along the gutter and swing round the chimney", check: "Acrobatics", dc: 12, pass: "tower", fail: "lookouts" }
        ]
      },
      lookouts: {
        scene: "Lookouts",
        text: "You land badly, and while you're catching your breath, the thief's lookout on the next roof raises a bow.",
        choices: [{ text: "Fight the lookout", fight: { map: "rooftops", monsters: [["Scout", 1]] }, win: "tower" }]
      },
      tower: {
        scene: "The clock tower",
        text: "The thief leads you to the old clock tower by the harbour. Inside, brass gears turn slowly and the pendulum swings like a giant's sword. At the top, by a lamp, she stands waiting, the necklace in her hand. She pulls off her mask: Lady Wren Vane. \"Before you do anything,\" she says, \"read those letters on the table. Then decide who the real thief is.\"",
        choices: [
          { text: "Read the letters", go: "letters" },
          { text: "\"Hand it over.\"", go: "towerFight" }
        ]
      },
      letters: {
        scene: "The letters",
        text: "The letters are sixty years old. They prove the Countess's grandfather stole the sapphires from the miners of Bluehollow, then had their mine shut down so nobody could complain. The miners have been poor ever since. Wren looks at you. \"So. What now?\"",
        choices: [
          { text: "\"We'll show the Countess the truth, together.\"", check: "Persuasion", dc: 13, pass: "truth", fail: "towerFight" },
          { text: "Let Wren take the necklace to Bluehollow", go: "miners" },
          { text: "Take the necklace back to the Countess anyway", go: "towerFight" }
        ]
      },
      towerFight: {
        scene: "Swords in the tower",
        text: "Wren sighs and draws a thin sword. \"I hoped you'd be different.\" She moves like a cat between the turning gears.",
        choices: [{ text: "Fight Wren", fight: { map: "clock-tower", monsters: [["Spy", 1]] }, win: "returned" }]
      },
      returned: {
        scene: "The necklace returned",
        text: "Wren yields, panting, and hands over the necklace. The Countess pays you handsomely. But as Wren is led away, she presses the letters into your hand. \"Somebody should know,\" she whispers.",
        gain: { gp: 80, items: ["Wren's letters"] },
        end: true
      },
      miners: {
        scene: "Bluehollow",
        text: "Wren grins and slips out of the window into the night. A week later, a cart rolls into Silverport with a letter for you, from the miners of Bluehollow: they've reopened their mine with the sapphire money, and named it the Hero's Hope. Inside the letter is a share of their first silver. The Countess is furious, but with those letters in the world, there's nothing she can do.",
        gain: { gp: 60 },
        end: true
      },
      truth: {
        scene: "The truth",
        text: "Together you show the Countess the letters. She reads them twice, and goes very pale, then very quiet. \"I didn't know,\" she whispers. \"I truly didn't.\" At dawn she rides to Bluehollow herself, with the necklace and her niece beside her. She pays you the full reward, and Wren winks at you from the carriage window. \"Not bad,\" she says. \"For guards.\"",
        gain: { gp: 80 },
        end: true
      }
    }
  },
  // -------------------------------------------------------------------
  wyrm: {
    title: "🧊 The Frozen Dragon",
    about: "Kobolds are stealing a village's coal to thaw a dragon frozen in the glacier. Stop them before it wakes.",
    start: "start",
    nodes: {
      start: {
        scene: "Snowdrift",
        text: "Snowdrift is a huddle of wooden houses half-buried in snow, with smoke rising from only a few chimneys. Mayor Olga Frost, wrapped in four scarves, shows you the empty coal store. \"Every night, another cart, gone. Little footprints. LOTS of them. Up toward the glacier.\" She gives you a pair of fur mittens. \"You'll need these.\"",
        choices: [
          { text: "Follow the tracks up the mountain", go: "trail" }
        ]
      },
      trail: {
        scene: "The kobold trail",
        text: "The trail up the mountain is steep, white and silent. Too silent. Coal dust is sprinkled in the snow. Then you notice a tripwire. And another. And a little face with horns peeping from behind a rock, grinning.",
        choices: [
          { text: "Spot the traps and step around them", check: "Perception", dc: 12, pass: "trapsSeen", fail: "trapped" },
          { text: "Charge the kobold!", go: "trapped" }
        ]
      },
      trapsSeen: {
        scene: "Traps",
        text: "You step carefully around a snare, a bucket of snow on a rope, and a pit full of pinecones. The kobold behind the rock looks very disappointed. \"Snikket made those!\" it squeaks, and two of them come at you with little spears.",
        choices: [{ text: "Fight!", fight: { map: "kobold-trail", monsters: [["Kobold Warrior", 2]] }, win: "shrine" }]
      },
      trapped: {
        scene: "SPLOOSH",
        text: "A bucket of snow tips over your head with a SPLOOSH, and while you're spluttering, kobolds charge out from behind the rocks, cackling!",
        choices: [{ text: "Fight!", fight: { map: "kobold-trail", monsters: [["Kobold Warrior", 2], ["Giant Weasel", 1]] }, win: "shrine" }]
      },
      shrine: {
        scene: "The ice shrine",
        text: "A cave in the glacier glows blue. The walls are clear ice, scratched with kobold drawings of dragons. Piles of shiny things lie everywhere: buttons, spoons, a doorknob. Little creatures made of ice, with spiky wings, flit around the ceiling giggling. One drawing shows a big fire, a big dragon, and a tiny kobold in a crown sitting on its head.",
        choices: [
          { text: "Tell the ice mephits about the bonfire", check: "Persuasion", dc: 12, pass: "mephitsHelp", fail: "mephits" },
          { text: "Grab the shiny things and go", go: "mephits" }
        ]
      },
      mephitsHelp: {
        scene: "A BONFIRE?",
        text: "\"A BONFIRE?\" the ice mephits shriek. \"In OUR glacier? Disgusting!\" They zoom off down a long ice slide ahead of you, to cause trouble for the kobolds. You help yourself to a few coins from the shiny pile.",
        gain: { gp: 15 },
        choices: [{ text: "Slide down the ice slide", go: "cave" }]
      },
      mephits: {
        scene: "Icy giggles",
        text: "\"Thief! Thief!\" giggles an ice mephit, and swoops at you, breathing frost.",
        choices: [{ text: "Fight it", fight: { map: "ice-shrine", monsters: [["Ice Mephit", 1]] }, win: "slide" }]
      },
      slide: {
        scene: "The ice slide",
        text: "In the shiny pile you find some coins. At the back of the shrine, a long ice slide leads down into the glacier.",
        gain: { gp: 15 },
        choices: [{ text: "Slide down", go: "cave" }]
      },
      cave: {
        scene: "The thawing",
        text: "You whoosh down the slide into a huge cave inside the glacier. In the middle, sealed in a block of ice as big as a house, is a dragon: white as snow, eyes closed. Kobolds are piling coal around it and lighting fires. Water drips and steams. On a crate stands a kobold in a crown made from a tin pot. \"Snikket the Bold welcomes you! Soon Snikket will be SNIKKET THE MIGHTY!\" There's a loud CRACK from the ice.",
        choices: [
          { text: "\"White dragons LOVE the cold, Snikket! It'll be FURIOUS!\"", check: "Persuasion", dc: 13, pass: "doubt", fail: "fires" },
          { text: "Kick snow onto the fires as fast as you can", check: "Athletics", dc: 12, pass: "out", fail: "fires" }
        ]
      },
      doubt: {
        scene: "Snikket thinks",
        text: "Snikket opens his mouth. Closes it. Looks at the dragon. Looks at the fire. \"...Snikket did not think of that.\" The other kobolds start kicking snow onto the fires as fast as they can. Snikket takes off his tin crown and sits down sadly on his crate.",
        choices: [{ text: "Sit down next to him", go: "ending" }]
      },
      out: {
        scene: "Fires out",
        text: "You kick snow onto one fire, then another, then another, until the cave is full of steam and hissing and very annoyed kobolds. The ice stops dripping. Snikket shrieks with rage. \"NO! Snikket's DRAGON!\" He and his guards charge!",
        choices: [{ text: "Fight Snikket", fight: { map: "glacier-cave", monsters: [["Kobold Warrior", 2]] }, win: "ending" }]
      },
      fires: {
        scene: "Too hot",
        text: "Snikket laughs. \"Stop them!\" Kobolds rush at you, and more ice cracks. You have to get past them to the fires!",
        choices: [{ text: "Fight your way through", fight: { map: "glacier-cave", monsters: [["Kobold Warrior", 2], ["Ice Mephit", 1]] }, win: "out2" }]
      },
      out2: {
        scene: "Just in time",
        text: "You kick snow onto the last fire just as a crack runs right across the ice block. Everyone holds their breath. The dragon's eyelid twitches. Then, slowly, it settles back into its icy sleep, and starts to snore. Snikket sits down hard in the snow. \"...Snikket will dig his OWN coal,\" he mutters.",
        choices: [{ text: "Head back down the mountain", go: "ending" }]
      },
      ending: {
        scene: "Warm at last",
        text: "You come down the mountain pulling a cart full of coal, with a line of sulky kobolds behind you who've promised to dig their own coal from now on. That night, every chimney in Snowdrift is smoking. Mayor Frost pays you and pours hot cocoa with marshmallows. And far up on the glacier, if you listen carefully, you can hear a very small dragon snoring.",
        gain: { gp: 75, items: ["Snikket's tin crown"] },
        end: true
      }
    }
  },
  // -------------------------------------------------------------------
  river: {
    title: "⛵ The River Pirates",
    about: "River pirates stole the festival fireworks. Get them back before the big night.",
    start: "start",
    nodes: {
      start: {
        scene: "Willowbend",
        text: "Willowbend is a town of willow trees and wooden bridges, with paper lanterns on every porch for tomorrow's festival. On the dock, a very small, very wet gnome with singed eyebrows is shouting. \"PIRATES! They took my fireworks! Two years of work! Somebody get me a BOAT!\" This is Fizzwick Sparkbottom, the best firework-maker in the land, and he hires you on the spot.",
        choices: [
          { text: "Borrow a barge and pole downriver", go: "barge" },
          { text: "Ask Fizzwick about the pirates", check: "Persuasion", dc: 10, pass: "gills", fail: "barge" }
        ]
      },
      gills: {
        scene: "Captain Gills",
        text: "\"Captain Gilda Marsh,\" Fizzwick spits. \"Calls herself the Terror of the River. Big hat. Eyepatch with a STAR on it. Total show-off.\" He presses a small firework into your hand. \"Light it, throw it. Don't hold it.\"",
        gain: { items: ["A small firework"] },
        choices: [{ text: "Pole downriver", go: "barge" }]
      },
      barge: {
        scene: "On the river",
        text: "You pole the flat barge between the reeds. Dragonflies skim the water. Then the water ripples. Something long and scaly slides under the barge.",
        choices: [
          { text: "Pole hard for the bank", check: "Athletics", dc: 12, pass: "reeds", fail: "croc" },
          { text: "Get ready to fight", go: "croc" }
        ]
      },
      croc: {
        scene: "Crocodile!",
        text: "A crocodile lunges out of the water, jaws wide, and tries to drag you off the barge!",
        choices: [{ text: "Fight!", fight: { map: "river-barge", monsters: [["Crocodile", 1]] }, win: "reeds" }]
      },
      reeds: {
        scene: "Broken reeds",
        text: "A trail of broken reeds leads downstream to an old fishing village on stilts, with pirate flags on the roofs. Two pirates sit on a walkway, feet dangling, singing very badly: \"Oh, we stole the gnome's big bangers, and we'll sell 'em down the river...\"",
        choices: [
          { text: "Sneak along under the walkways", check: "Stealth", dc: 12, pass: "hammock", fail: "pirates" },
          { text: "\"Ahoy! We're new recruits!\"", check: "Deception", dc: 13, pass: "recruits", fail: "pirates" }
        ]
      },
      recruits: {
        scene: "New recruits",
        text: "\"New recruits! Lovely!\" The pirates shake your hands. \"Captain's on the riverboat with the fireworks, at the end. Tell her Bert and Lou say hello!\" You stroll past them, waving.",
        choices: [{ text: "Head to the riverboat", go: "hammock" }]
      },
      pirates: {
        scene: "Spotted!",
        text: "\"Oi! Landlubbers!\" One pirate draws a club. The other grabs a bow.",
        choices: [{ text: "Fight!", fight: { map: "stilt-village", monsters: [["Tough", 1], ["Scout", 1]] }, win: "hammock" }]
      },
      hammock: {
        scene: "A hammock",
        text: "In a pirate's hammock you find a pouch of coins and a parrot, who says one very rude word and flies away. At the end of the village, a red-and-gold riverboat with a paddle wheel is moored, its deck piled with crates stamped FIZZWICK: DO NOT DROP.",
        gain: { gp: 18 },
        choices: [{ text: "Board the riverboat", go: "boat" }]
      },
      boat: {
        scene: "Captain Gills",
        text: "On top of the crates, one boot on a barrel, stands a tall woman in a huge feathered hat and an eyepatch with a star painted on it. \"Ahoy! Captain Gilda Marsh, Terror of the River! And you must be the heroes who've come to ruin my evening. Wonderful! Let's make it DRAMATIC!\"",
        choices: [
          { text: "\"How would you like to light the first firework at the festival?\"", check: "Persuasion", dc: 13, pass: "deal", fail: "duel" },
          { text: "\"Draw your sword, Captain!\"", go: "duel" }
        ]
      },
      deal: {
        scene: "A starring role",
        text: "Gills' eye goes wide. \"Light the FIRST firework? In front of the WHOLE town?\" She thinks about it for exactly two seconds. \"Done! Crew, turn this boat around! We're going to a festival!\" She throws you her strongbox. \"Call it an apology.\"",
        gain: { gp: 40 },
        choices: [{ text: "Sail back to Willowbend", go: "ending" }]
      },
      duel: {
        scene: "A duel on deck",
        text: "Gills sweeps off her hat, draws her sword with a flourish, and bows. \"En garde!\"",
        choices: [{ text: "Duel the captain", fight: { map: "pirate-riverboat", monsters: [["Pirate", 1]] }, win: "won" }]
      },
      won: {
        scene: "The captain bows",
        text: "Gills drops her sword and bows deeply. \"Beaten fair and square! The fireworks are yours.\" She throws you her strongbox, leaps over the side, and swims off laughing. You steer the riverboat home.",
        gain: { gp: 40 },
        choices: [{ text: "Sail back to Willowbend", go: "ending" }]
      },
      ending: {
        scene: "The Lantern Festival",
        text: "The next night, Willowbend glows with a thousand paper lanterns. Fizzwick stands on a little stage with a match and a grin. \"Ladies and gentlemen! The heroes who saved the festival!\" The sky EXPLODES: golden willows, red dragons, blue stars that turn into butterflies, and last of all, a giant glittering picture of YOUR face. The whole town cheers until they're hoarse. The Festival Committee pays you, and Fizzwick gives you a crate of his best fireworks.",
        gain: { gp: 70, items: ["A crate of Fizzwick's fireworks"] },
        end: true
      }
    }
  },
  // -------------------------------------------------------------------
  worg: {
    title: "🐺 The Worg Riders",
    about: "Goblins on giant wolves are stealing horses for a hobgoblin war band. Get the horses back.",
    start: "start",
    nodes: {
      start: {
        scene: "Haybright",
        text: "Haybright is all green paddocks, white fences and red barns. Old Martha Hayes shows you broken fences and huge paw prints in the mud. \"Wolves as big as ponies,\" she says, \"with goblins on their backs. They come every night at moonrise.\" She gives you supper and a hayloft to sleep in. At moonrise, right on time, you hear howling.",
        choices: [
          { text: "Hide in the paddock and wait", check: "Stealth", dc: 11, pass: "ambush", fail: "raid" },
          { text: "Run out and meet them", go: "raid" }
        ]
      },
      ambush: {
        scene: "Ambush!",
        text: "A goblin on a huge wolf leaps the fence right in front of you, grinning, reaching for a horse. It never sees you coming.",
        choices: [{ text: "Leap out and attack", fight: { map: "haybright-farm", monsters: [["Worg", 1]] }, win: "tracks" }]
      },
      raid: {
        scene: "The raid",
        text: "A huge wolf with a goblin on its back crashes through the fence, howling, and the horses scream and bolt!",
        choices: [{ text: "Fight!", fight: { map: "haybright-farm", monsters: [["Worg", 1], ["Goblin Warrior", 1]] }, win: "tracks" }]
      },
      tracks: {
        scene: "Tracks in the mud",
        text: "The raiders flee into the night. The horses are safe, for tonight. Worg tracks lead up into the hills, toward an old stone watchtower on a ridge, flying a red flag with a black iron fist.",
        choices: [{ text: "Head for the watchtower", go: "tower" }]
      },
      tower: {
        scene: "The watchtower",
        text: "As you creep up the ridge, you hear marching: a hobgoblin in red armour, moving in perfect step, with a little goblin scurrying behind carrying his pack. They're heading for the tower.",
        choices: [
          { text: "Wait for them to pass, then sneak in", check: "Stealth", dc: 13, pass: "orders", fail: "patrol" },
          { text: "Shout at the goblin to drop the pack and run", check: "Intimidation", dc: 10, pass: "alone", fail: "patrol" }
        ]
      },
      alone: {
        scene: "Abandoned",
        text: "The goblin squeaks, drops the pack and runs. The hobgoblin turns, draws his sword, and salutes you. \"Then let it be a fair fight.\"",
        choices: [{ text: "Fight the hobgoblin", fight: { map: "old-watchtower", monsters: [["Hobgoblin Warrior", 1]] }, win: "orders" }]
      },
      patrol: {
        scene: "The patrol",
        text: "The hobgoblin spots you. \"Intruders!\" He draws his sword, and his goblin porter grabs a spear.",
        choices: [{ text: "Fight!", fight: { map: "old-watchtower", monsters: [["Hobgoblin Warrior", 1], ["Goblin Minion", 1]] }, win: "orders" }]
      },
      orders: {
        scene: "Orders",
        text: "Inside the tower, nailed to the wall, are orders: \"Fifty horses by the new moon. Then we ride. Captain Grask Ironjaw.\" There's a map of the hobgoblin camp, and a little chest of coins.",
        gain: { gp: 25 },
        choices: [{ text: "Go to the war camp", go: "camp" }]
      },
      camp: {
        scene: "The war camp",
        text: "In a valley among the hills: neat rows of red tents, a big fire, and a fenced paddock full of stolen horses. In the middle, a hobgoblin with an iron jaw (a real one, strapped to his face) shouts, \"Thirty-two horses! Not ENOUGH! I want FIFTY!\"",
        choices: [
          { text: "Sneak to the paddock and open the gate", check: "Stealth", dc: 13, pass: "stampede", fail: "campFight" },
          { text: "Challenge Captain Grask to a duel", check: "Persuasion", dc: 12, pass: "duel", fail: "campFight" }
        ]
      },
      stampede: {
        scene: "Stampede!",
        text: "You lift the latch and give the nearest horse a slap. Thirty-two horses thunder through the camp, trampling tents and scattering hobgoblins! When the dust settles, only Captain Grask is still standing, furious.",
        choices: [{ text: "Fight Grask", fight: { map: "war-camp", monsters: [["Hobgoblin Warrior", 1]] }, win: "won" }]
      },
      duel: {
        scene: "A duel",
        text: "Grask's iron jaw clanks into a grin. \"A duel! Hobgoblins never refuse a fair challenge.\" His soldiers form a ring around you. \"If you win, we leave. If I win... I get your boots.\"",
        choices: [{ text: "Duel Grask", fight: { map: "war-camp", monsters: [["Hobgoblin Warrior", 1]] }, win: "won" }]
      },
      campFight: {
        scene: "Alarm!",
        text: "A horn blows. \"INTRUDERS!\" Grask and a guard come at you, swords drawn.",
        choices: [{ text: "Fight!", fight: { map: "war-camp", monsters: [["Hobgoblin Warrior", 2]] }, win: "won" }]
      },
      won: {
        scene: "The war band breaks",
        text: "Grask goes down on one knee. \"Enough! The horses are yours.\" The hobgoblins pack up their tents in perfect silence and march away over the hills. You find Grask's war chest, and lead the horses out of the paddock.",
        gain: { gp: 50 },
        choices: [{ text: "Ride home to Haybright", go: "ending" }]
      },
      ending: {
        scene: "Home at dawn",
        text: "You ride into Haybright at dawn at the head of a long line of horses, thirty-two of them, every one home. Old Martha Hayes walks along the line, touching each horse's nose and saying its name. Then she turns to you with tears in her eyes. \"Pick one. Any horse you like. You've earned it.\"",
        gain: { gp: 80, items: ["A fine riding horse"] },
        end: true
      }
    }
  },
  // -------------------------------------------------------------------
  post: {
    title: "📮 The Stolen Letters",
    about: "Letters are vanishing from the owl post, and someone is reading everyone's secrets. Catch the thief.",
    start: "start",
    nodes: {
      start: {
        scene: "Featherby",
        text: "In the hilltop town of Featherby, letters are carried by owls. But for two weeks, letters have been vanishing, and horrid notes have been nailed to doors: \"I KNOW what you wrote. Leave 5 gold under the old oak, or EVERYONE will know.\" The postmistress, Hettie Quill, peers at you through spectacles as thick as bottle-bottoms. \"Two hundred letters! Please. Find the thief.\"",
        choices: [
          { text: "Search the owlery for clues", check: "Investigation", dc: 11, pass: "clues", fail: "owlery" },
          { text: "Ask Hettie what her note said", check: "Persuasion", dc: 10, pass: "hettie", fail: "owlery" }
        ]
      },
      clues: {
        scene: "Clues",
        text: "Tiny clawed footprints in spilled ink, too small for a person. A smell of rotten eggs. And a smear of something on the windowsill that smells like brimstone. This thief isn't human.",
        choices: [{ text: "Keep searching", go: "owlery" }]
      },
      hettie: {
        scene: "Hettie's secret",
        text: "Hettie goes pink. \"My note said... it said everyone would find out that I read their postcards. All of them. Every day.\" She sniffs. \"I'm very sorry. They're just so INTERESTING.\"",
        choices: [{ text: "Search the owlery", go: "owlery" }]
      },
      owlery: {
        scene: "Things at the window",
        text: "Suddenly every owl starts screeching. Through the high windows comes a swarm of bats, and worse, little blood-sucking stirges, sent to drive you away!",
        choices: [
          { text: "Fight!", fight: { map: "owlery", monsters: [["Stirge", 2]] }, win: "professor" }
        ]
      },
      professor: {
        scene: "Professor the owl",
        text: "The last stirge flutters away. A big grey owl hops down from a perch, looks at you with huge golden eyes, and hoots. Then it flies to the window and points its beak at an old windmill on the next hill, its broken sails creaking slowly round. To get there, you'll have to go through the old bell tower.",
        choices: [{ text: "Go to the bell tower", go: "tower" }]
      },
      tower: {
        scene: "The bell tower",
        text: "The crumbling bell tower is full of birds, and not the friendly kind. Red-feathered hawks nest in the rafters, and torn envelopes lie everywhere. A great bronze bell hangs in the middle.",
        choices: [
          { text: "Ring the great bell to scare the birds", check: "Athletics", dc: 11, pass: "ring", fail: "hawks" },
          { text: "Tiptoe past the nests", check: "Stealth", dc: 12, pass: "ring", fail: "hawks" }
        ]
      },
      ring: {
        scene: "BONG",
        text: "The hawks scatter into the sky. In one of their nests you find a gold ring that fell out of an envelope. From the top of the tower, you see a light flicker in the windmill's window.",
        gain: { gp: 15 },
        choices: [{ text: "Go to the windmill", go: "windmill" }]
      },
      hawks: {
        scene: "Hawks!",
        text: "The hawks dive at you, screeching!",
        choices: [{ text: "Fight!", fight: { map: "bell-tower", monsters: [["Blood Hawk", 2]] }, win: "ring" }]
      },
      windmill: {
        scene: "Nib",
        text: "The windmill is lit by stolen candles and knee-deep in letters. On a sack of flour sits a tiny green creature with horns and bat wings, reading a letter and giggling. \"Oh, this is GOOD! The mayor is afraid of CHICKENS!\" He sees you, and grins. \"Visitors! Want to know a secret? I know ALL of them!\" Then he vanishes.",
        choices: [
          { text: "\"I know a secret even better than all of those.\"", check: "Deception", dc: 13, pass: "trick", fail: "nibFight" },
          { text: "Throw a handful of flour into the air", check: "Investigation", dc: 10, pass: "flour", fail: "nibFight" }
        ]
      },
      trick: {
        scene: "A secret",
        text: "Nib pops back into sight right in front of your nose, eyes shining. \"Tell me! TELL ME!\" You lean in close, and whisper, \"The secret is... you've been caught.\" And you grab him by the tail. Nib shrieks and wriggles, but you hold on tight. \"All right! ALL RIGHT! You can have the letters back!\"",
        choices: [{ text: "Gather up the letters", go: "won" }]
      },
      flour: {
        scene: "A floury outline",
        text: "The flour hangs in the air, and there he is: a little invisible shape, coughing and sneezing, completely white. \"Not FAIR!\" Nib squeaks, and swipes at you with his claws.",
        choices: [{ text: "Fight Nib", fight: { map: "nib-windmill", monsters: [["Quasit", 1]] }, win: "won" }]
      },
      nibFight: {
        scene: "Invisible claws",
        text: "Something scratches you from the empty air, cackling. Letters fly up around you in a whirlwind.",
        choices: [{ text: "Fight Nib", fight: { map: "nib-windmill", monsters: [["Quasit", 1]] }, win: "won" }]
      },
      won: {
        scene: "Every letter",
        text: "Nib squeezes through a crack in the wall and is gone, wailing, \"I'll know your SECRETS one day!\" Under his flour sack, you find all the gold he blackmailed out of the town, and around you, two hundred letters waiting to go home.",
        gain: { gp: 45 },
        choices: [{ text: "Take the letters back to Featherby", go: "ending" }]
      },
      ending: {
        scene: "Hundreds of owls",
        text: "The next morning, every owl in Featherby takes to the sky at once, carrying two weeks of letters home. The mayor laughs about the chickens (bravely). The baker reads her poetry in the square (it's terrible, and everyone claps). Hettie Quill pays you and promises to stop reading postcards. Mostly. And Professor the owl lands on your shoulder, and refuses to leave.",
        gain: { gp: 70, items: ["Professor, a post owl"] },
        end: true
      }
    }
  },
  // -------------------------------------------------------------------
  lazy: {
    title: "🧟 The Lazy Necromancer",
    about: "A teenage necromancer raised zombies to do his chores, and lost control. Put them back to rest.",
    start: "start",
    nodes: {
      start: {
        scene: "Puddlecombe",
        text: "As you arrive in the sleepy village of Puddlecombe, a woman runs past screaming, chased by a zombie carrying a basket of wet laundry. On the village green, a skeleton is ploughing the grass with its bare bony hands. A gangly boy in a black cloak too big for him runs after them, shouting, \"STOP! I command you! Stop doing chores! No, wait...\"",
        choices: [
          { text: "Grab the boy and ask what's going on", check: "Persuasion", dc: 10, pass: "dorian", fail: "patch" },
          { text: "Rescue the woman from the laundry zombie", go: "patch" }
        ]
      },
      dorian: {
        scene: "Dorian Gloom",
        text: "\"I'm Dorian Gloom,\" the boy says, very fast. \"My family's away and they left me chores and I found Great-Grandmother's spellbook and I raised a FEW zombies to help and now they won't stop and please don't tell my mum.\" He takes a breath. \"Also I think something woke up in the family crypt.\"",
        choices: [{ text: "Deal with the zombies first", go: "patch" }]
      },
      patch: {
        scene: "The cabbage patch",
        text: "In the cabbage patch, zombies shamble up and down the rows, pulling up every cabbage and throwing it over their shoulders. One turns toward you, moaning, holding out a cabbage, as if it wants you to help.",
        choices: [
          { text: "Take the cabbage politely", check: "Insight", dc: 12, pass: "chores", fail: "zombies" },
          { text: "Fight", go: "zombies" }
        ]
      },
      chores: {
        scene: "Chores",
        text: "You take the cabbage and put it in a basket. The zombie looks at it. Then it lies down in the cabbage row, closes its eyes, and goes still, at peace. Its chore is done. The others are still busy, but they ignore you.",
        choices: [{ text: "Go to the graveyard", go: "graveyard" }]
      },
      zombies: {
        scene: "Zombie farmhands",
        text: "The zombies drop their cabbages and shamble toward you, moaning.",
        choices: [{ text: "Fight!", fight: { map: "cabbage-farm", monsters: [["Zombie", 2]] }, win: "graveyard" }]
      },
      graveyard: {
        scene: "The graveyard",
        text: "The graveyard behind the Gloom house is a mess: open graves, toppled gravestones. A skeleton is sweeping a grave with a broom. Rats pour out of the holes. And from the stone crypt on the hill, with GLOOM carved over the door, comes a long, low, hungry moan. Dorian goes white. \"That's not one of mine.\"",
        choices: [
          { text: "Search the open graves", check: "Investigation", dc: 11, pass: "spellbook", fail: "skeletons" },
          { text: "Sneak through the graves to the crypt", check: "Stealth", dc: 12, pass: "spellbook", fail: "skeletons" }
        ]
      },
      skeletons: {
        scene: "Skeletons",
        text: "A skeleton turns round, sees you, and raises its spade!",
        choices: [{ text: "Fight!", fight: { map: "graveyard", monsters: [["Skeleton", 1], ["Swarm of Rats", 1]] }, win: "spellbook" }]
      },
      spellbook: {
        scene: "Great-Grandmother's spellbook",
        text: "In an open grave lies an old leather spellbook: Great-Grandmother Gloom's. A page is marked with a black ribbon: REST. \"Read this aloud in the crypt, and the dead shall sleep.\" Dorian looks at it. \"I skipped that lesson,\" he says.",
        gain: { items: ["Great-Grandmother Gloom's spellbook"] },
        choices: [{ text: "Go to the crypt", go: "crypt" }]
      },
      crypt: {
        scene: "The crypt",
        text: "The crypt is cold and dark. Stone coffins line the walls: Gloom the Grim, Gloom the Gloomier, Gloom the Surprisingly Cheerful. One coffin lid lies smashed. Something crouches over it, grey-skinned, with long claws and a long tongue. A ghoul. The coffin says: Uncle Mortimer Gloom. He was always hungry.",
        choices: [
          { text: "Read the Rest spell aloud", check: "Arcana", dc: 12, pass: "rest", fail: "ghoul" },
          { text: "Fight Uncle Mortimer", go: "ghoul" }
        ]
      },
      ghoul: {
        scene: "Uncle Mortimer",
        text: "The ghoul turns, sniffs, and licks its lips. Then it leaps at you, claws first!",
        choices: [{ text: "Fight!", fight: { map: "gloom-crypt", monsters: [["Ghoul", 1]] }, win: "rest" }]
      },
      rest: {
        scene: "Rest",
        text: "The old words echo round the crypt. All over Puddlecombe, zombies stop what they're doing, walk back to the graveyard, and lie down in their graves with a happy sigh. Uncle Mortimer crumples into his coffin, and starts to snore. In the family treasure niche, you find some coins and a silver candlestick.",
        gain: { gp: 40 },
        choices: [{ text: "Go back to the village", go: "ending" }]
      },
      ending: {
        scene: "Tucked in",
        text: "By evening, every zombie is tucked back in its grave, with the earth patted down neatly (Dorian did that part himself). The cabbage patch is ruined, but the village green has never been so well ploughed, and all the laundry got done. Puddlecombe pays you. And the next day, when Dorian's mother arrives, she looks at the graveyard, then at Dorian, then at you. \"Somebody,\" she says, \"is going to tell me EXACTLY what happened.\"",
        gain: { gp: 70 },
        end: true
      }
    }
  },
  // -------------------------------------------------------------------
  spider: {
    title: "🕷️ The Spider Queen",
    about: "Giant spiders have wrapped an elf village in webs. Cut the elves free and face the Spider Queen.",
    start: "start",
    nodes: {
      start: {
        scene: "The Silverleaf Forest",
        text: "A young elf hunter named Faelan stumbled out of the forest yesterday, half wrapped in sticky silk. \"Spiders,\" he gasped. \"They've taken Willowhome. They wrapped everyone up. My mother...\" Now he leads you into the Silverleaf Forest. The trees are silver and tall as towers, but the further you go, the quieter it gets. No birdsong. Then you see the first web, stretched across the path, as big as a sail.",
        choices: [
          { text: "Find a way around the webs", check: "Survival", dc: 11, pass: "around", fail: "spiders" },
          { text: "Cut straight through", go: "spiders" }
        ]
      },
      around: {
        scene: "A clear path",
        text: "You spot a way through: a dry streambed where the spiders haven't spun yet. Faelan nods, impressed. Only one spider notices you, and it scuttles out of the ferns.",
        choices: [{ text: "Fight it", fight: { map: "web-path", monsters: [["Giant Wolf Spider", 1]] }, win: "grove" }]
      },
      spiders: {
        scene: "Spiders!",
        text: "Your blade catches in the sticky silk, and the web trembles. From its edges, spiders come running!",
        choices: [{ text: "Fight!", fight: { map: "web-path", monsters: [["Giant Wolf Spider", 1], ["Spider", 2]] }, win: "grove" }]
      },
      grove: {
        scene: "The cocoon grove",
        text: "Willowhome hangs above you: round treehouses, rope ladders and bridges high in the giant trees. And everywhere, hanging from the branches like strange white fruit, are cocoons. Elf-sized. They sway in the breeze, and one is snoring. Faelan chokes. \"That's my mother.\"",
        choices: [
          { text: "Climb up and cut the cocoons free", check: "Athletics", dc: 11, pass: "freed", fail: "bees" },
          { text: "Calm Faelan first, then climb together", check: "Persuasion", dc: 11, pass: "freed", fail: "bees" }
        ]
      },
      bees: {
        scene: "Angry bees",
        text: "As you climb, you knock a broken beehive the spiders already damaged, and an angry cloud of bees pours out!",
        choices: [{ text: "Fight the swarm", fight: { map: "cocoon-grove", monsters: [["Swarm of Insects", 1]] }, win: "freed" }]
      },
      freed: {
        scene: "Waking up",
        text: "You cut the cocoons free one by one. The elves wake up groggy and sticky. Faelan's mother hugs him so hard he squeaks. The village healer presses two potions into your hands. \"The council,\" she says. \"They're in the Council Tree. With HER.\"",
        gain: { items: ["Potion of Healing", "Potion of Healing"] },
        choices: [{ text: "Climb to the Council Tree", go: "lair" }]
      },
      lair: {
        scene: "The Spider Queen",
        text: "The great hall of the Council Tree is a cave of silk, glowing silver in the dark. Twelve cocoons hang from the ceiling: the elf council. In the middle of the web, something huge turns toward you. Eight eyes glitter like black jewels. \"Visitors,\" hisses the Spider Queen. \"How kind. My larder was getting empty.\"",
        choices: [
          { text: "Wave a burning torch at her", check: "Intimidation", dc: 13, pass: "torch", fail: "queenFight" },
          { text: "Cut the main strand of the web", check: "Athletics", dc: 12, pass: "fallen", fail: "queenFight" }
        ]
      },
      torch: {
        scene: "Fire!",
        text: "The Spider Queen shrinks back from the flames, hissing. Her smaller spiders scatter. But she's hungry, and she's angry, and she circles, waiting for the torch to go out.",
        choices: [{ text: "Fight her while she's afraid", fight: { map: "queen-lair", monsters: [["Giant Spider", 1]] }, win: "won" }]
      },
      fallen: {
        scene: "The web falls",
        text: "You hack through the thick main strand, and the whole web comes down with a WHUMP, the Spider Queen tangled in her own silk. She thrashes free, furious.",
        choices: [{ text: "Fight her before she climbs back up", fight: { map: "queen-lair", monsters: [["Giant Spider", 1]] }, win: "won" }]
      },
      queenFight: {
        scene: "Eight legs",
        text: "She drops from the web on a silk line, fangs dripping, with a smaller spider scuttling at her side!",
        choices: [{ text: "Fight!", fight: { map: "queen-lair", monsters: [["Giant Spider", 1], ["Spider", 1]] }, win: "won" }]
      },
      won: {
        scene: "The queen flees",
        text: "The Spider Queen shrieks, scuttles to a hole in the wall, and vanishes into the deep forest. You cut down the twelve council cocoons. Tangled in the web, you find coins and treasures the spiders took from travellers.",
        gain: { gp: 45, items: ["A silver flute (20 gp)"] },
        choices: [{ text: "Celebrate with the elves", go: "ending" }]
      },
      ending: {
        scene: "Lanterns in the branches",
        text: "By sunset, every elf in Willowhome is awake. That night they light hundreds of lanterns in the branches and sing songs older than the forest, and you sleep in a treehouse, swaying in the breeze. In the morning, the elf council pays you in elven silver and gives you a cloak of silver-green, woven from moonlight and moss. \"Wear it,\" says the eldest, \"and every elf in the world will know you as a friend.\"",
        gain: { gp: 80, items: ["An elven cloak"] },
        end: true
      }
    }
  },
  // -------------------------------------------------------------------
  gargoyle: {
    title: "🗿 The Stone Watchers",
    about: "Silver vanishes from the city every night. The thief is on the cathedral roof, and he's lonely.",
    start: "start",
    nodes: {
      start: {
        scene: "The night market",
        text: "Greyspire's night market smells of roasted chestnuts and spiced cider. The great cathedral towers over it, its roof bristling with stone gargoyles. Silversmith Ivy Harlow wrings her hands: \"Forty silver spoons! Gone! Every night, something new.\" Then the lanterns sway. A cloud of bats bursts out of the cathedral's bell tower, and with them, stirges, diving at anything that moves!",
        choices: [
          { text: "Duck under a stall and look for clues", check: "Investigation", dc: 11, pass: "clue", fail: "stirges" },
          { text: "Fight the stirges", go: "stirges" }
        ]
      },
      clue: {
        scene: "Stone chips",
        text: "On Ivy's counter: tiny chips of grey stone, and deep claw marks. Something heavy, with claws, made of stone. When the bats are gone, an old woman tells you about the cathedral's famous twin gargoyles, and the one that fell in the winter storm.",
        choices: [{ text: "Go to the cathedral", go: "amos" }]
      },
      stirges: {
        scene: "Stirges!",
        text: "Two stirges dive at you, long noses first!",
        choices: [{ text: "Fight!", fight: { map: "night-market", monsters: [["Stirge", 2]] }, win: "amos" }]
      },
      amos: {
        scene: "Brother Amos",
        text: "Brother Amos, the ancient bell-ringer, lets you into the cathedral. \"I hear something crying on the roof at night,\" he whispers. \"Stone doesn't cry. Does it?\" He points you up a spiral staircase of three hundred and twelve steps.",
        choices: [{ text: "Climb to the bell loft", go: "loft" }]
      },
      loft: {
        scene: "The bell loft",
        text: "The bell loft is cold and dark, with great bronze bells hanging from the beams. The shadows in the corners are too dark. They move when nothing else does. One slides across the floor toward you, reaching out with fingers like smoke.",
        choices: [
          { text: "Ring the great bell", check: "Athletics", dc: 11, pass: "bong", fail: "shadow" },
          { text: "Hold up your light and step forward", go: "shadow" }
        ]
      },
      bong: {
        scene: "BONG",
        text: "The great bell booms so loudly the whole tower shakes. The shadows flinch and shrink back into the corners, and stay there, trembling. On the stairs up to the roof, someone has dropped a trail of silver spoons.",
        choices: [{ text: "Follow the spoons to the roof", go: "roof" }]
      },
      shadow: {
        scene: "A shadow",
        text: "The shadow touches you, and a terrible cold sinks into your bones.",
        choices: [{ text: "Fight it", fight: { map: "bell-loft", monsters: [["Shadow", 1]] }, win: "roof" }]
      },
      roof: {
        scene: "The cathedral roof",
        text: "On the roof, high above the city, rows of stone gargoyles grin at the stars. In the middle is a great glittering pile of silver, stuck together with tar into the rough shape of a creature with wings. Kneeling beside it, pressing a spoon into place, is a gargoyle with a face like a grumpy frog. His stone eyes are wet. \"Go away,\" he rumbles. \"He's nearly finished. He's nearly my friend again.\"",
        choices: [
          { text: "Sit down and ask him what happened", check: "Insight", dc: 11, pass: "grimble", fail: "roofFight" },
          { text: "\"Give back the silver, thief!\"", go: "roofFight" }
        ]
      },
      grimble: {
        scene: "Grimble",
        text: "\"I'm Grimble,\" he says. \"Gristle sat next to me for five hundred years. Then the storm came, and he fell, and broke. I've been alone ever since.\" He touches the silver statue. \"This isn't him. I know it isn't him. But it's all I've got.\"",
        choices: [
          { text: "\"What if the stonemasons rebuilt Gristle from his real pieces?\"", check: "Persuasion", dc: 12, pass: "promise", fail: "sad" }
        ]
      },
      sad: {
        scene: "He doesn't believe you",
        text: "Grimble shakes his heavy head. \"Nobody cares about an old broken gargoyle.\" His sadness grows, and the shadows on the roof gather around him, rising up toward you.",
        choices: [{ text: "Fight the shadows", fight: { map: "cathedral-roof", monsters: [["Shadow", 1]] }, win: "promise" }]
      },
      roofFight: {
        scene: "Grief turns to fury",
        text: "Grimble roars like a rockslide. A shadow rises up from the roof to protect him, and a giant bat swoops down from the spire!",
        choices: [{ text: "Fight!", fight: { map: "cathedral-roof", monsters: [["Shadow", 1], ["Giant Bat", 1]] }, win: "promise" }]
      },
      promise: {
        scene: "A promise",
        text: "Grimble sits down heavily beside his silver statue. \"You'd really do that? Bring him back?\" You promise. Slowly, carefully, he starts pulling the spoons out of the tar, one by one, to give them back. Some of the owners give you a little thank-you when you return them.",
        gain: { gp: 40 },
        choices: [{ text: "Visit the stonemasons", go: "ending" }]
      },
      ending: {
        scene: "Side by side",
        text: "It takes the stonemasons a whole week to fit Gristle's pieces back together. When they lift him onto the roof, half the city comes to watch. They set him down next to Grimble. Then Gristle's stone eyelids open, and he yawns an enormous stone yawn, and Grimble grabs him in a hug so hard that dust flies everywhere. The Silversmiths' Guild pays you. And every night after that, two gargoyles sit side by side on the cathedral roof, grinning.",
        gain: { gp: 75, items: ["A silver spoon from Grimble"] },
        end: true
      }
    }
  },
  // -------------------------------------------------------------------
  circus: {
    title: "🦁 The Runaway Circus",
    about: "Circus animals are loose in town. Catch them safely, and find out why they ran.",
    start: "start",
    nodes: {
      start: {
        scene: "Merriwell",
        text: "Merriwell's town square is chaos. Baboons leap across the rooftops, stealing pies and throwing them at people. One is wearing the mayor's hat. A man in a red coat and tall black hat cracks a whip at the air. \"Catch them, you fools! Gold for every beast! Alive or otherwise!\" That's Ringmaster Crake. Behind him, a sad clown with a red nose catches your eye, and shakes his head.",
        choices: [
          { text: "Grab a pie and offer it to the baboons", check: "Animal Handling", dc: 12, pass: "pies", fail: "baboons" },
          { text: "Talk to the sad clown", check: "Persuasion", dc: 11, pass: "clown", fail: "baboons" }
        ]
      },
      clown: {
        scene: "Bobbin the clown",
        text: "\"The wagons didn't break,\" Bobbin whispers. \"Somebody let the animals out. And good for them. You should see how Crake treats them.\" A baboon lands on your head and steals your hat.",
        choices: [{ text: "Catch the baboons", go: "pies" }]
      },
      pies: {
        scene: "Pie diplomacy",
        text: "You hold out a pie. A baboon looks at it, looks at you, then takes it very politely and sits down to eat it. One by one, the others come down from the roofs. But the big grey ape on the clock tower isn't interested in pie. It wants to keep ringing the bell.",
        choices: [{ text: "Climb up and get the ape down", fight: { map: "town-square", monsters: [["Ape", 1]] }, win: "park" }]
      },
      baboons: {
        scene: "Monkey business",
        text: "A pie hits you in the face. Then another. The baboons shriek with laughter and leap at you!",
        choices: [{ text: "Fight (gently!)", fight: { map: "town-square", monsters: [["Baboon", 3]] }, win: "park" }]
      },
      park: {
        scene: "The park",
        text: "In the town park, under the old trees, something sleek and black waits in the shadows. Then you hear a voice whispering, \"Easy, Midnight. Easy, girl.\" A young woman in a stable-hand's apron crouches in the bushes, holding out a piece of meat toward the darkness. She sees you, and goes white.",
        choices: [
          { text: "\"It's all right. We want to help.\"", check: "Persuasion", dc: 11, pass: "tamsin", fail: "panther" },
          { text: "Draw your weapon", go: "panther" }
        ]
      },
      tamsin: {
        scene: "Tamsin's secret",
        text: "\"I'm Tamsin, the animal keeper,\" she says. \"I let them out. Crake whips them. He starves them. There's a sanctuary in the hills where they'd be free.\" She looks at you, pleading. \"Help me get them there.\" Together, you hold out the meat, and slowly, a black panther slinks out of the shadows and takes it, gently, from Tamsin's hand.",
        choices: [{ text: "Go to the circus tent for the last one", go: "tent" }]
      },
      panther: {
        scene: "Midnight",
        text: "The panther leaps out of the shadows, terrified and snarling!",
        choices: [{ text: "Fight (gently!)", fight: { map: "town-park", monsters: [["Panther", 1]] }, win: "tamsin2" }]
      },
      tamsin2: {
        scene: "Tamsin",
        text: "The panther lies still, knocked out but not hurt badly. The young woman rushes to her side. \"Midnight! Oh, please be all right.\" She tells you everything: she's Tamsin, the animal keeper, and she let them out because Crake mistreats them. There's a sanctuary in the hills where they'd be free.",
        choices: [{ text: "Go to the circus tent", go: "tent" }]
      },
      tent: {
        scene: "The big top",
        text: "The circus tent glows red and gold. In the middle of the ring stands an enormous old lion with a grey mane, roaring at the empty seats. Crake stands in front of him, cracking his whip. \"Back in your cage, you mangy old fleabag!\" The lion's roar is tired, and he's limping.",
        choices: [
          { text: "Step between Crake and the lion", check: "Intimidation", dc: 13, pass: "crake", fail: "lion" },
          { text: "Speak softly to the lion", check: "Animal Handling", dc: 13, pass: "majesty", fail: "lion" }
        ]
      },
      crake: {
        scene: "Crake backs down",
        text: "You stand between Crake and the lion, and so does Tamsin, and Bobbin the clown, and every performer in the circus. Crake looks at you all. He lowers his whip. Then he runs for his wagon, and keeps running.",
        choices: [{ text: "Turn to the lion", go: "majesty" }]
      },
      majesty: {
        scene: "Majesty",
        text: "The old lion looks at you for a long time. Then he lies down in the sawdust with a great sigh, and rests his heavy head on his paws. He's very, very tired. Crake is long gone, slipped away in all the confusion. In his abandoned wagon, you find the wages he never paid his performers. They insist on sharing.",
        gain: { gp: 40 },
        choices: [{ text: "Take the animals to the sanctuary", go: "ending" }]
      },
      lion: {
        scene: "A cornered lion",
        text: "The lion, cornered and frightened, swipes at everyone near him, including you!",
        choices: [{ text: "Calm him down (gently!)", fight: { map: "big-top", monsters: [["Lion", 1]] }, win: "majesty" }]
      },
      ending: {
        scene: "The sanctuary",
        text: "At dawn, a strange procession leaves Merriwell: an ape riding on a wagon, baboons throwing flowers, a black panther beside Tamsin, and at the back, slow and proud, the old lion. The whole town waves. The sanctuary in the hills is green and quiet, with no cages at all. The last thing you see is Majesty lying in a patch of sunlight, purring like a giant cat. The town and the performers pay you well.",
        gain: { gp: 90 },
        end: true
      }
    }
  },
  // -------------------------------------------------------------------
  fortress: {
    title: "🏰 The Iron Fist Fortress",
    about: "Level 3–5: a hobgoblin warlord's army will march in seven days. Get inside her mountain fortress and break the Iron Fist.",
    minLevel: 3,
    start: "start",
    nodes: {
      start: {
        scene: "Crowsnest Peak",
        text: "The hobgoblin scout Grask was only the beginning. His master, Warlord Vexa Ironfist, has rebuilt an old dwarven fortress on Crowsnest Peak, and in seven days, when the snow melts, her army will march into the valley. The valley has no army. It has you. The old dwarven road zig-zags up the mountain to a great stone wall with a gate of black iron, and a red banner with a black fist.",
        choices: [
          { text: "Search for the dwarves' old drain tunnel", check: "Investigation", dc: 14, pass: "tunnel", fail: "gate" },
          { text: "\"Open up! Messenger from Captain Grask!\"", check: "Deception", dc: 15, pass: "inside", fail: "gate" },
          { text: "Storm the gate", go: "gate" }
        ]
      },
      tunnel: {
        scene: "The drain tunnel",
        text: "Behind a frozen waterfall you find it: a narrow stone tunnel, old and dripping. You squeeze through the dark, and come up through a grate into the goblin pens, deep inside the fortress.",
        choices: [{ text: "Look around", go: "pens" }]
      },
      inside: {
        scene: "Through the gate",
        text: "The hobgoblin sentry squints at you, then waves you through. \"Grask's messengers are always late,\" he grumbles. Inside, a goblin carrying a bucket stares at you, then gestures urgently: follow me.",
        choices: [{ text: "Follow the goblin", go: "pens" }]
      },
      gate: {
        scene: "The gate",
        text: "A horn sounds from the battlements, long and low. The black gate grinds open, and hobgoblin soldiers march out in perfect step, with a worg snarling beside them.",
        choices: [{ text: "Fight!", fight: { map: "fortress-gate", monsters: [["Hobgoblin Warrior", 2], ["Worg", 1]] }, win: "pens" }]
      },
      pens: {
        scene: "The goblin pens",
        text: "Below the barracks, in damp stone pens, dozens of goblins in chains sleep on straw. An old goblin with one ear sees you and holds a finger to his lips. \"I'm Nikk,\" he whispers. \"You're here to stop Vexa? Then you're my best friends. The armoury's next door. The keys are on the guard's belt. And Vexa always fights challengers one-on-one: it's hobgoblin law.\"",
        gain: { items: ["Potion of Healing"] },
        choices: [
          { text: "Steal the guard's keys and free the goblins", check: "Sleight of Hand", dc: 14, pass: "freed", fail: "guard" },
          { text: "Sneak into the armoury and set it on fire", check: "Stealth", dc: 14, pass: "armoury", fail: "guard" }
        ]
      },
      guard: {
        scene: "Caught!",
        text: "A huge bugbear guard grabs you by the collar. \"What have we here?\"",
        choices: [{ text: "Fight the bugbear", fight: { map: "fortress-barracks", monsters: [["Bugbear Warrior", 1]] }, win: "freed" }]
      },
      freed: {
        scene: "Free goblins",
        text: "The chains fall away. Dozens of goblins rub their wrists and grin at you with too many teeth. \"We'll make some noise,\" Nikk promises. Soon the whole fortress is full of crashing, banging and goblin war cries. In the barracks, you grab the soldiers' dice pot.",
        gain: { gp: 60 },
        choices: [{ text: "Go to the war hall", go: "hall" }]
      },
      armoury: {
        scene: "The armoury",
        text: "Barrels of oil, crates of arrows, racks of spears. You knock over a lantern and RUN. Behind you, the armoury goes up with a boom that shakes the mountain. Nikk cackles with joy and starts unlocking chains with a stolen key.",
        gain: { gp: 60 },
        choices: [{ text: "Go to the war hall", go: "hall" }]
      },
      hall: {
        scene: "Warlord Vexa",
        text: "The war hall is the old dwarf king's throne room, with pillars carved like giants. A map of the valley is painted on the floor, every town marked in red. Standing on it, in black armour and a red cloak, is a tall hobgoblin with grey in her hair. \"So,\" says Warlord Vexa Ironfist. \"Grask's little problem. By our law, any warrior may challenge the Warlord. Do you?\"",
        choices: [
          { text: "\"I challenge you.\"", go: "duel" },
          { text: "\"Your army is already broken. Go home.\"", check: "Persuasion", dc: 16, pass: "surrender", fail: "duel" }
        ]
      },
      surrender: {
        scene: "The warlord yields",
        text: "Vexa listens to the chaos echoing through her fortress: goblins shrieking, smoke, alarm horns. For a long moment she says nothing. Then she lowers her sword. \"A broken army is no army,\" she says quietly. \"We go north. You have my word.\" She tosses you the key to her war chest.",
        gain: { gp: 250 },
        choices: [{ text: "Go down the mountain", go: "ending" }]
      },
      duel: {
        scene: "The duel",
        text: "The other hobgoblins step back to the pillars. Vexa raises her sword in salute. \"Then let it be fair.\"",
        choices: [{ text: "Duel the Warlord", fight: { map: "war-hall", monsters: [["Hobgoblin Captain", 1]] }, win: "won" }]
      },
      won: {
        scene: "The Iron Fist breaks",
        text: "Vexa drops to one knee, her sword clattering on the painted map. \"By our law,\" she says, \"the army is yours to command. Or to send home.\" You send it home. Her war chest is heavy with gold.",
        gain: { gp: 250, items: ["Vexa's silver warhorn (50 gp)"] },
        choices: [{ text: "Go down the mountain", go: "ending" }]
      },
      ending: {
        scene: "Bells in the valley",
        text: "At sunrise, the red banner is gone. Down the mountain road come the goblins, free, singing a terrible goblin song. Behind them, in silent rows, the hobgoblins march north. In the valley, the bells have been ringing all night. The town councils pay you everything they promised, and every village sends its best cook to the feast, and every one of them insists you try their pie.",
        gain: { gp: 300 },
        end: true
      }
    }
  },
  // -------------------------------------------------------------------
  blacksun: {
    title: "⚫ The Temple of the Black Sun",
    about: "Level 3–5: the cult behind every black sun clue wants an eclipse that never ends. Stop the ritual before the sun goes out for good.",
    minLevel: 3,
    start: "start",
    clock: { max: 3, label: "⚫ Eclipse clock", full: "The sun is almost gone!" },
    nodes: {
      start: {
        scene: "Dunmoor Hill",
        text: "At noon, the sun begins to go dark. A black bite appears in its edge, and the birds fall silent. Rosa, the girl you may have saved from the last eclipse, now a priest's apprentice, grabs your arm. \"I found them. The Cult of the Black Sun. They're under Dunmoor Hill, and they're going to make this eclipse last forever.\" She leads you to a cave where steps carved into the rock spiral down into the earth. On every step is a black sun.",
        choices: [
          { text: "Go down carefully", check: "Perception", dc: 13, pass: "stairsReady", fail: "stairs" },
          { text: "Run down the stairs: there's no time", go: "stairs" }
        ]
      },
      stairsReady: {
        scene: "Shadows",
        text: "Your torch shrinks as you go down, as if something is drinking the light. You see it in time: the shadows on the walls are peeling away from the stone, and they don't belong to anyone.",
        choices: [{ text: "Fight the shadows", fight: { map: "sun-stairs", monsters: [["Shadow", 2]] }, win: "chapel" }]
      },
      stairs: {
        scene: "Ambush in the dark",
        text: "Halfway down, a cold hand touches the back of your neck. Shadows pour off the walls, and a pale specter rises through the steps!",
        tick: true,
        choices: [{ text: "Fight!", fight: { map: "sun-stairs", monsters: [["Shadow", 1], ["Specter", 1]] }, win: "chapel" }]
      },
      chapel: {
        scene: "The chapel",
        text: "At the bottom is a chapel lit by black candles, with rows of stone benches. Cultists in silver sun masks kneel and chant. Their leader, with a black sun painted on his face, stands. \"Mother Umbra said you would come. Kill them.\"",
        tick: true,
        choices: [
          { text: "\"Some of you are only here for the money. RUN!\"", check: "Intimidation", dc: 14, pass: "scatter", fail: "cultFight" },
          { text: "Snuff out the black candles as you fight", check: "Acrobatics", dc: 14, pass: "candles", fail: "cultFight" }
        ]
      },
      scatter: {
        scene: "Most of them run",
        text: "Half the cultists pull off their masks (scared townsfolk!) and flee up the stairs. Only the fanatic with the painted face stands his ground.",
        choices: [{ text: "Fight the fanatic", fight: { map: "sun-chapel", monsters: [["Cultist Fanatic", 1]] }, win: "book" }]
      },
      candles: {
        scene: "Candles out",
        text: "You leap from bench to bench, pinching out black candles. With each one, the chanting falters. The fanatic screams with fury and comes at you.",
        choices: [{ text: "Fight the fanatic", fight: { map: "sun-chapel", monsters: [["Cultist Fanatic", 1], ["Cultist", 1]] }, win: "book" }]
      },
      cultFight: {
        scene: "The cult attacks",
        text: "The cultists draw curved daggers, and their leader raises a hand crackling with dark magic.",
        tick: true,
        choices: [{ text: "Fight!", fight: { map: "sun-chapel", monsters: [["Cultist Fanatic", 1], ["Cultist", 2]] }, win: "book" }]
      },
      book: {
        scene: "The cult's book",
        text: "On the fanatic's lectern is the cult's book and an offering box full of gold. The book says the ritual needs three things: the eclipse, the altar, and the coffin of an ancient king, who will rise when the rite begins. You also find a potion in the leader's robes.",
        gain: { gp: 120, items: ["Potion of Healing"] },
        choices: [{ text: "Hurry to the altar", go: "altar" }]
      },
      altar: {
        scene: "Mother Umbra",
        text: "A great round cave with a shaft up to the sky. Through it, the sun is almost black, with just a thin ring of fire. Beneath it stands a black stone altar shaped like a sun, and an open stone coffin. A pale woman in a robe of black feathers raises her arms, and darkness pours down the shaft toward her. Mother Umbra smiles. \"Watch the last sunrise.\" Something sits up in the coffin.",
        ifClockFull: "late",
        choices: [
          { text: "Charge the altar and smash it", check: "Athletics", dc: 15, pass: "broken", fail: "king" },
          { text: "Read the cult's book backwards at the altar", check: "Arcana", dc: 15, pass: "broken", fail: "king" }
        ]
      },
      late: {
        scene: "Almost too late",
        text: "You burst into the cave just as the last ring of fire around the sun goes out. Darkness pours down the shaft. Mother Umbra laughs. The thing in the coffin climbs out: a dead king in a rusted crown, with eyes like cold stars.",
        choices: [{ text: "Fight the dead king", fight: { map: "black-sun-altar", monsters: [["Wight", 1], ["Shadow", 1]] }, win: "broken" }]
      },
      king: {
        scene: "The dead king",
        text: "Before you can reach the altar, the thing in the coffin climbs out: a dead king in a rusted crown, with eyes like cold stars. He draws a black sword.",
        choices: [{ text: "Fight the dead king", fight: { map: "black-sun-altar", monsters: [["Wight", 1]] }, win: "broken" }]
      },
      broken: {
        scene: "Sunlight",
        text: "CRACK. The black altar splits in two. Sunlight pours down the shaft like a waterfall of gold, and the darkness screams and shrinks and is gone. Mother Umbra shrieks and vanishes down a secret tunnel. The dead king crumbles to dust, leaving only his crown, and the cult's treasury glitters in the corner.",
        gain: { gp: 200, items: ["An ancient king's crown (100 gp)"] },
        choices: [{ text: "Climb back up to the light", go: "ending" }]
      },
      ending: {
        scene: "The sun comes back",
        text: "When you climb out of the cave, the eclipse is over, and the afternoon sun shines on Dunmoor Hill as if nothing ever happened. Except the whole town is standing on the hillside, and when they see you, they cheer so loudly that the birds start singing again. The Temple of the Dawn pays you. Rosa grabs your hand. \"Twice,\" she says. \"That's twice you've saved everyone.\"",
        gain: { gp: 300 },
        end: true
      }
    }
  },
  // -------------------------------------------------------------------
  werewolf: {
    title: "🌕 The Werewolf of Moonbrook",
    about: "Level 3–5: a werewolf stalks Moonbrook every full moon. Find out who it is, and cure them before the night is out.",
    minLevel: 3,
    start: "start",
    nodes: {
      start: {
        scene: "Moonbrook",
        text: "Moonbrook is a quiet village of thatched cottages beside a stream. For three months, on every full moon, something has attacked it: sheep torn apart, doors clawed, a shepherd badly hurt. The villagers whisper about a werewolf. Tonight is the full moon. The sun is already low.",
        choices: [
          { text: "Examine the claw marks on the doors", check: "Investigation", dc: 12, pass: "claws", fail: "thistle" },
          { text: "Talk to Hal, the friendly blacksmith", check: "Insight", dc: 14, pass: "hal", fail: "thistle" }
        ]
      },
      claws: {
        scene: "Claw marks",
        text: "Huge claws, deeper than any wolf's. And every attack started near the forge, at the edge of the village. The blacksmith, Hal Brennick, a big gentle man with a bandaged arm, watches you from his doorway, looking frightened.",
        choices: [{ text: "Go and see the herbalist", go: "thistle" }]
      },
      hal: {
        scene: "Hal the blacksmith",
        text: "Hal is big and kind and very tired, with a bandage on his arm. When you mention wolves, his hands shake. \"Something bit me in the woods,\" he whispers. \"Three months ago. And since then... I wake up with mud on my feet, and I don't know why. Is it me? Is it ME?\"",
        choices: [{ text: "Take him to the herbalist", go: "thistle" }]
      },
      thistle: {
        scene: "Mother Thistle",
        text: "Old Mother Thistle, the herbalist, has a cottage full of drying plants. \"It's Hal,\" she says quietly. \"I've known for a month. But there's a cure. Wolfsbane, which I have, and moonpetal, a silver flower that only blooms under the full moon in the old wolf den, deep in the woods. Bring me moonpetal before the moon is high, and I can brew it.\" She gives you a silver dagger. \"Werewolves fear silver. But don't kill him. Please.\"",
        gain: { items: ["A silver dagger"] },
        choices: [{ text: "Head into the woods", go: "woods" }]
      },
      woods: {
        scene: "The moonlit woods",
        text: "The full moon rises, huge and silver. A howl rises with it, answered by another, and another. Shapes move between the trees, keeping pace with you: wolves, drawn to the moon.",
        choices: [
          { text: "Wave a burning branch and shout", check: "Intimidation", dc: 15, pass: "direOnly", fail: "pack" },
          { text: "Find high ground and fight", go: "pack" }
        ]
      },
      direOnly: {
        scene: "Only the brave ones",
        text: "The smaller wolves scatter from the fire. Only the biggest, a shaggy dire wolf, keeps coming.",
        choices: [{ text: "Fight the dire wolf", fight: { map: "moon-woods", monsters: [["Dire Wolf", 1]] }, win: "den" }]
      },
      pack: {
        scene: "The pack",
        text: "The wolves close in, snarling!",
        choices: [{ text: "Fight!", fight: { map: "moon-woods", monsters: [["Dire Wolf", 1], ["Wolf", 2]] }, win: "den" }]
      },
      den: {
        scene: "The old den",
        text: "Under the roots of a fallen oak, the old wolf den. In front of it, the whole hollow glitters with silver flowers: moonpetal, opening under the full moon. But bones lie around the entrance, and something big is breathing in the dark.",
        choices: [
          { text: "Pick the moonpetal without a sound", check: "Stealth", dc: 15, pass: "petals", fail: "bear" },
          { text: "Pick it fast and run", check: "Nature", dc: 12, pass: "petals", fail: "bear" }
        ]
      },
      bear: {
        scene: "Something wakes",
        text: "A huge brown bear lumbers out of the den, roaring, furious at being woken!",
        choices: [{ text: "Fight the bear", fight: { map: "old-den", monsters: [["Brown Bear", 1]] }, win: "petals" }]
      },
      petals: {
        scene: "Moonpetal",
        text: "You gather a handful of glowing silver moonpetal. Among the bones, you also find an unlucky traveller's purse. Then, from the direction of the village, a terrible howl.",
        gain: { gp: 75 },
        choices: [{ text: "Run back to Moonbrook", go: "square" }]
      },
      square: {
        scene: "Under the full moon",
        text: "Mother Thistle meets you at the edge of the village and brews the cure in seconds. In the square, by the well, a huge grey shape on two legs tears at a door. The head of a wolf. A blacksmith's leather apron tangled in its fur. It turns, and its yellow eyes catch the moonlight. \"Get it to drink this,\" Thistle whispers, pressing the cup into your hands. \"Any way you can.\"",
        choices: [
          { text: "\"Hal! It's us! Remember!\"", check: "Persuasion", dc: 15, pass: "cured", fail: "wolfFight" },
          { text: "Grab the werewolf and pour it in", go: "wolfFight" }
        ]
      },
      wolfFight: {
        scene: "The werewolf",
        text: "The werewolf howls and lunges. You'll have to hold it down long enough to give it the cure, without killing Hal.",
        choices: [{ text: "Fight (to subdue, not to kill)", fight: { map: "moonbrook-square", monsters: [["Werewolf", 1]] }, win: "cured" }]
      },
      cured: {
        scene: "Hal",
        text: "The werewolf freezes, its yellow eyes flickering, and you tip the cup into its mouth. It shudders, whines, and shrinks, the fur falling away like autumn leaves, until Hal Brennick lies on the cobbles, weak and blinking, himself again. Forever.",
        choices: [{ text: "Wait for the dawn", go: "ending" }]
      },
      ending: {
        scene: "Dawn in Moonbrook",
        text: "At sunrise the whole village gathers in the square, where the blacksmith sits on the edge of the well, wrapped in a blanket, staring at his own hands. A small girl walks up and gives him a flower, and the whole village starts to clap, and to cry, and Hal cries hardest of all. Moonbrook pays you, and Hal forges each of you a silvered blade.",
        gain: { gp: 250, items: ["A silvered weapon from Hal's forge"] },
        end: true
      }
    }
  },
  // -------------------------------------------------------------------
  pyramid: {
    title: "🔺 The Mummy Queen's Pyramid",
    about: "Level 3–5: a sandstorm uncovered a buried pyramid, and a boy went inside. Rescue him from the Mummy Queen.",
    minLevel: 3,
    start: "start",
    nodes: {
      start: {
        scene: "Palmrest",
        text: "After a three-day sandstorm, a black pyramid with a golden cap stands where there were only dunes. Hadiya Sorn, the merchant you may remember from the lost caravan, grips your arm. \"My nephew Tariq rode out to see it. He went inside. He hasn't come out. And last night, Palmrest heard a voice on the wind, calling for her servants.\" She has two camels ready.",
        choices: [
          { text: "Ride along the hard ridges of the dunes", check: "Survival", dc: 14, pass: "ridge", fail: "dunes" },
          { text: "Ride straight at the pyramid", go: "dunes" }
        ]
      },
      ridge: {
        scene: "The ridge path",
        text: "You find the firm sand along the dune ridges and make good time. Only one creature notices you: a giant hyena that comes cackling over the sand.",
        choices: [{ text: "Fight the hyena", fight: { map: "dune-sea", monsters: [["Giant Hyena", 1]] }, win: "door" }]
      },
      dunes: {
        scene: "The dune sea",
        text: "The sand starts whirling into shapes with grinning faces: dust mephits! And from behind a dune comes high, mad laughter: a hyena as big as a horse.",
        choices: [{ text: "Fight!", fight: { map: "dune-sea", monsters: [["Giant Hyena", 1], ["Dust Mephit", 1]] }, win: "door" }]
      },
      door: {
        scene: "The pyramid door",
        text: "The pyramid's door stands open. Inside, torches flare to life on their own as you pass. The walls are painted with a queen raising a glowing gem to the sky. Small footprints, a boy's, lead deeper. A stone door blocks the way, carved with words: \"I have a face and two hands, but no arms or legs. What am I?\"",
        choices: [
          { text: "\"A clock.\"", go: "halls" },
          { text: "\"A statue.\"", go: "pit" },
          { text: "Think about it", check: "save:int", dc: 13, pass: "halls", fail: "pit" }
        ]
      },
      pit: {
        scene: "Wrong!",
        text: "The floor tilts, and you slide down a long stone chute into a dark room full of rustling, clicking things. Scarab beetles, thousands of them, and a grey shape with long claws rising from a stone shelf.",
        choices: [{ text: "Fight your way out", fight: { map: "pyramid-halls", monsters: [["Ghoul", 1], ["Swarm of Insects", 1]] }, win: "jars" }]
      },
      halls: {
        scene: "The halls of the dead",
        text: "The door grinds open. The halls beyond are painted with the queen's story. The last painting shows a child lying on an altar, and the gem glowing above him. Then the painted walls start to crack, and something with long claws pushes through.",
        choices: [
          { text: "Hold up a holy symbol or a blazing torch", check: "Religion", dc: 14, pass: "jars", fail: "ghoul" },
          { text: "Fight", go: "ghoul" }
        ]
      },
      ghoul: {
        scene: "Ghouls!",
        text: "A ghoul, one of the queen's buried servants, lunges out of the wall, claws first!",
        choices: [{ text: "Fight!", fight: { map: "pyramid-halls", monsters: [["Ghoul", 1]] }, win: "jars" }]
      },
      jars: {
        scene: "The handmaidens' room",
        text: "In a side chamber you find jewellery boxes full of old gold and two alabaster jars of healing potion. Ahead, a boy's voice echoes: \"Let me GO!\"",
        gain: { gp: 120, items: ["Potion of Healing", "Potion of Healing"] },
        choices: [{ text: "Run toward the voice", go: "queen" }]
      },
      queen: {
        scene: "The Mummy Queen",
        text: "The burial chamber is gold, under a ceiling painted with stars. Tariq is tied to a stone altar. Over him stands a tall figure in ancient bandages and a golden crown, holding a gem that glows like a little sun. \"The Sunstone shall have its heart,\" says Queen Ashara, in a voice like wind through sand, \"and I shall have my life.\" She turns her dead eyes on you. \"Kneel.\"",
        choices: [
          { text: "Leap for the Sunstone", check: "Acrobatics", dc: 15, pass: "sunstone", fail: "queenFight" },
          { text: "Attack!", go: "queenFight" }
        ]
      },
      sunstone: {
        scene: "The Sunstone",
        text: "You snatch the glowing gem right out of her bandaged hand! It's warm, and it hums. The queen shrieks, and her bandages start to unravel. Weakened, furious, she comes at you anyway.",
        choices: [{ text: "Fight the weakened queen", fight: { map: "burial-chamber", monsters: [["Ghoul", 1]] }, win: "won" }]
      },
      queenFight: {
        scene: "The queen's glare",
        text: "Queen Ashara's eyes blaze, and a cold terror runs through you. She raises her bandaged hands and comes for you.",
        choices: [{ text: "Fight the Mummy Queen", fight: { map: "burial-chamber", monsters: [["Mummy", 1]] }, win: "won" }]
      },
      won: {
        scene: "Dust",
        text: "With a long sigh like the desert wind, Queen Ashara crumbles into dust, and her golden crown rolls across the floor. You cut Tariq free. \"I knew someone would come,\" he says, trying very hard not to cry. Around you, the tomb's treasures glitter.",
        gain: { gp: 250, items: ["The Sunstone", "A golden scarab brooch (75 gp)"] },
        choices: [{ text: "Run! The pyramid is shaking!", go: "ending" }]
      },
      ending: {
        scene: "Sinking sands",
        text: "You burst out into the sunset as the black stones slide and settle, and the whole pyramid sinks back into the sand until even its golden cap is gone. Hadiya leaps off her camel and hugs Tariq so hard he squeaks. Then she hugs you. \"You will never pay for anything in my shop again. Ever.\" She pays you anyway, generously.",
        gain: { gp: 300 },
        end: true
      }
    }
  },
  // -------------------------------------------------------------------
  sisters: {
    title: "🧜 The Three Sisters of the Deep",
    about: "Level 3–5: Granny Brine is back, with her two sisters, and they've taken the merfolk queen prisoner.",
    minLevel: 3,
    start: "start",
    nodes: {
      start: {
        scene: "Shellby harbour",
        text: "Coral, the young merfolk scout, swims into Shellby harbour half-drowned with exhaustion. \"Granny Brine came back,\" she gasps. \"With her SISTERS. Three sea hags. They've taken our queen to the sunken palace under the Shipwreck Reef. Please. You helped us once.\" She gives you a Kelp Charm, a woven bracelet of seaweed. \"Wear it, and you can breathe underwater.\"",
        choices: [{ text: "Row out to the Shipwreck Reef", go: "reef" }]
      },
      reef: {
        scene: "The Shipwreck Reef",
        text: "The bones of a hundred old ships stick up out of the waves. Before you can dive, fins cut through the water. Sahuagin raiders climb out onto the broken decks, spears ready.",
        choices: [
          { text: "Stand tall on the wreck and roar at them", check: "Intimidation", dc: 14, pass: "oneRaider", fail: "raiders" },
          { text: "Fight on the wrecks", go: "raiders" }
        ]
      },
      oneRaider: {
        scene: "Not worth it",
        text: "Most of the raiders decide the hags don't pay them enough for this, and dive away. One stubborn sahuagin with a shark-tooth necklace stays.",
        choices: [{ text: "Fight him", fight: { map: "wreck-reef", monsters: [["Sahuagin Warrior", 1]] }, win: "dive" }]
      },
      raiders: {
        scene: "Raiders!",
        text: "The sahuagin leap from wreck to wreck, and a reef shark circles in the water beneath you!",
        choices: [{ text: "Fight!", fight: { map: "wreck-reef", monsters: [["Sahuagin Warrior", 2], ["Reef Shark", 1]] }, win: "dive" }]
      },
      dive: {
        scene: "Into the deep",
        text: "You dive. The Kelp Charm tingles, and you're breathing water, cold and salty and strange. Coral leads you down through a forest of swaying kelp to a drowned city of coral-covered towers. The way in is through the dark kelp caves beneath the palace.",
        choices: [
          { text: "Search for a hidden way in", check: "Investigation", dc: 14, pass: "chest", fail: "octopus" },
          { text: "Swim silently through the caves", check: "Stealth", dc: 15, pass: "chest", fail: "octopus" }
        ]
      },
      octopus: {
        scene: "Eight arms",
        text: "In the darkness between the kelp stems, eight long arms uncurl and wrap around you!",
        choices: [{ text: "Fight the giant octopus", fight: { map: "kelp-caves", monsters: [["Giant Octopus", 1]] }, win: "chest" }]
      },
      chest: {
        scene: "A drowned chest",
        text: "In the ruins you find a drowned noble's chest full of old silver, and carvings that show three hags who drowned this city once before, centuries ago, driven away by a queen with a crown of light.",
        gain: { gp: 150, items: ["Potion of Healing"] },
        choices: [{ text: "Swim into the palace", go: "throne" }]
      },
      throne: {
        scene: "The three sisters",
        text: "In the green throne room, Queen Coralyn, silver-tailed and silver-haired, is chained to the old throne. Three hags float around her, arguing. \"The crown is MINE!\" shrieks Granny Brine. \"You found nothing, fool,\" snaps Auntie Gall. \"Quiet, both of you,\" says Old Mother Murk, softly, turning her milky eyes on you. Granny Brine grins. \"Remember ME?\"",
        choices: [
          { text: "\"Brine told us SHE gets the crown, and you two get nothing.\"", check: "Deception", dc: 15, pass: "bicker", fail: "covenFight" },
          { text: "Swim for the queen's chains", check: "Athletics", dc: 15, pass: "queenFree", fail: "covenFight" }
        ]
      },
      bicker: {
        scene: "Sisters!",
        text: "\"SHE said WHAT?\" Auntie Gall flies at Granny Brine, clawing. Old Mother Murk tries to stop them, and gets clawed too. In a moment, all three hags are screeching and fighting each other. Two of them flee in a fury, leaving only Granny Brine, bruised and furious.",
        choices: [{ text: "Fight Granny Brine", fight: { map: "coven-lair", monsters: [["Sea Hag", 1]] }, win: "won" }]
      },
      queenFree: {
        scene: "A crown of light",
        text: "You wrench the silver chains apart. Queen Coralyn rises from the throne, and her crown blazes with light so bright the hags shriek and cover their eyes. \"Sisters,\" she says. \"Not again.\" Two hags flee from the light. Granny Brine doesn't.",
        choices: [{ text: "Fight beside the queen", fight: { map: "coven-lair", monsters: [["Sea Hag", 1]] }, win: "won" }]
      },
      covenFight: {
        scene: "The coven",
        text: "The three hags join hands and chant. Lightning crackles through the water toward you, and Granny Brine swims at you, cackling, with a huge merrow bodyguard behind her.",
        choices: [{ text: "Fight!", fight: { map: "coven-lair", monsters: [["Sea Hag", 1], ["Merrow", 1]] }, win: "won" }]
      },
      won: {
        scene: "The coven breaks",
        text: "Granny Brine flees into the deep, wailing, and her sisters are long gone. Queen Coralyn's chains fall away, and her crown blazes. In the hags' hoard you find pearls and drowned gold, and the queen presses a coral crown into your hands. \"My spare,\" she says. \"Keep it.\"",
        gain: { gp: 200, items: ["A coral crown (100 gp)"] },
        choices: [{ text: "Rise back to the surface", go: "ending" }]
      },
      ending: {
        scene: "The queen returns",
        text: "Queen Coralyn rises out of the sea at Shellby harbour with her crown of light blazing, and behind her come hundreds of merfolk, leaping and singing. Every fisher in the village drops what they're holding. The queen pays you in pearls from her treasury and bows her head. \"Twice you have saved my people. Whenever you come to the sea, you will be among friends.\"",
        gain: { gp: 300 },
        end: true
      }
    }
  },
  // -------------------------------------------------------------------
  giantfeast: {
    title: "🍖 The Giant's Feast",
    about: "Level 3–5: Grumblegut the ogre needs help. A hill giant stole his cave, and Fairbrook market is on the birthday menu.",
    minLevel: 3,
    start: "start",
    nodes: {
      start: {
        scene: "Fairbrook market",
        text: "An ogre walks into Fairbrook market, and everyone screams. But Grumblegut, the riddle-loving ogre you may remember, is holding his hat in his huge hands. \"Grumblegut is sorry about the cabbages,\" he rumbles. \"Grumblegut needs help. A giant took Grumblegut's cave. Gorm the Gobbler. He eats EVERYTHING. And for his birthday, he wants to eat this market.\"",
        choices: [
          { text: "\"Tell us everything about Gorm.\"", check: "Persuasion", dc: 11, pass: "secrets", fail: "path" },
          { text: "\"Lead the way.\"", go: "path" }
        ]
      },
      secrets: {
        scene: "Gorm's weaknesses",
        text: "Grumblegut counts on his fingers. \"Gorm can't count past ten. Gorm is scared of mice. And Gorm never played riddles. He says riddles are for LITTLE ogres.\" He looks offended about that last one.",
        choices: [{ text: "Climb the mountain", go: "path" }]
      },
      path: {
        scene: "The mountain path",
        text: "The path up the mountain is steep, and there are no birds, no goats, no deer: Gorm has eaten them all. Grumblegut stops and sniffs. \"Wolves. Gorm's hunting wolves.\" Howls echo off the rocks, and shapes come racing down the slope.",
        choices: [
          { text: "Find a narrow gully to fight from", check: "Survival", dc: 13, pass: "gully", fail: "wolves" },
          { text: "Fight in the open, beside Grumblegut", go: "wolves" }
        ]
      },
      gully: {
        scene: "The gully",
        text: "In the narrow gully, the wolves can only come at you one at a time. Grumblegut throws rocks (badly). Only the biggest worg makes it to you.",
        choices: [{ text: "Fight the worg", fight: { map: "giant-path", monsters: [["Worg", 1]] }, win: "cave" }]
      },
      wolves: {
        scene: "The pack",
        text: "A worg and a dire wolf leap at you, snarling!",
        choices: [{ text: "Fight!", fight: { map: "giant-path", monsters: [["Worg", 1], ["Dire Wolf", 1]] }, win: "cave" }]
      },
      cave: {
        scene: "The giant's kitchen",
        text: "The cave's doorway is as tall as a house. Inside, the kitchen is a mess: a cauldron the size of a pond, piles of bones, sacks of stolen flour. An ogre cook stirs the cauldron, shouting \"More GOAT!\" A sack in the corner is squeaking.",
        choices: [
          { text: "\"We're the birthday entertainment!\"", check: "Deception", dc: 14, pass: "mice", fail: "cook" },
          { text: "Sneak past to the squeaking sack", check: "Stealth", dc: 15, pass: "mice", fail: "cook" }
        ]
      },
      cook: {
        scene: "The cook",
        text: "The ogre cook turns round, sees you, and swings a frying pan the size of a cartwheel!",
        choices: [{ text: "Fight the cook", fight: { map: "giant-kitchen", monsters: [["Ogre", 1]] }, win: "mice" }]
      },
      mice: {
        scene: "A sack of mice",
        text: "The squeaking sack is full of very angry mice. Grumblegut grins. \"Gorm is scared of mice.\" You also find a farmer's lost purse among the stolen food.",
        gain: { gp: 80, items: ["A sack of angry mice"] },
        choices: [{ text: "Go into the great hall", go: "hall" }]
      },
      hall: {
        scene: "Gorm the Gobbler",
        text: "On a boulder throne, wearing a cartwheel as a birthday crown, sits a giant three times Grumblegut's size, gnawing on a whole roast goat. \"LITTLE OGRE!\" roars Gorm the Gobbler. \"You came back! And you brought SNACKS!\" He licks his lips and reaches for his club.",
        choices: [
          { text: "Open the sack of mice", go: "mouse" },
          { text: "\"A big giant like you is too scared to play riddles!\"", check: "Persuasion", dc: 14, pass: "riddles", fail: "giantFight" }
        ]
      },
      mouse: {
        scene: "EEEK!",
        text: "A hundred mice pour across the floor. Gorm shrieks like a kettle and leaps onto his throne, clutching his beard. \"GET THEM AWAY! GET THEM AWAY!\" While he's dancing on the throne, you challenge him: play riddles, or the mice stay forever.",
        choices: [{ text: "Play riddles", go: "riddles" }]
      },
      riddles: {
        scene: "The riddle game",
        text: "\"Fine!\" bellows Gorm. \"Gorm will win!\" You ask: \"What has to be broken before you can use it?\" Gorm thinks so hard steam comes out of his ears. \"Is it... a GOAT?\" It is not a goat. You ask two more, and both times he says \"goat\". Grumblegut rolls on the floor laughing. Gorm goes bright red. \"Giants... keep their word,\" he mutters.",
        choices: [{ text: "Watch him go", go: "won" }]
      },
      giantFight: {
        scene: "Snacks fight back",
        text: "\"Riddles are for LITTLE OGRES!\" Gorm swings his club, and his ogre guard charges at you while Grumblegut roars, \"GET OUT OF GRUMBLEGUT'S CAVE!\"",
        choices: [{ text: "Fight the guard while Grumblegut holds off Gorm", fight: { map: "giant-hall", monsters: [["Ogre", 1]] }, win: "mouse" }]
      },
      won: {
        scene: "Gorm goes",
        text: "Gorm stomps away over the mountains with his cartwheel crown on his head, grumbling about \"tricky little people\", which Grumblegut finds very funny. Gorm's hoard is full of coins, stolen boots, and a golden goblet as big as a bucket.",
        gain: { gp: 250, items: ["A golden goblet (100 gp)"] },
        choices: [{ text: "Celebrate", go: "ending" }]
      },
      ending: {
        scene: "A party in the cave",
        text: "Grumblegut sits down on his favourite rock with a happy sigh. That evening, the whole of Fairbrook market climbs the mountain for a party in the cave, with fiddles and fireworks. Farmer Maddox brings Duchess the pig. The farmers pay you. And Grumblegut, for the first time in his life, shares his dinner.",
        gain: { gp: 300 },
        end: true
      }
    }
  },
  // -------------------------------------------------------------------
  poisonwood: {
    title: "🐉 The Poison Wood",
    about: "Level 3–5: three baby green dragons are poisoning the forest for fun. Stop them, or teach them better.",
    minLevel: 3,
    start: "start",
    nodes: {
      start: {
        scene: "The edge of the forest",
        text: "A crow brings a message from Thorne, the druid: his forest is dying again. When you arrive, the trees are grey and curled, the stream runs green, and a sweet, sickly mist hangs in the hollows. \"Follow the grey,\" Thorne says. \"Something young is breathing poison on my forest. For FUN.\"",
        choices: [
          { text: "Tie a wet cloth over your mouth and go in", go: "path" },
          { text: "Walk straight in", check: "save:con", dc: 12, pass: "path", fail: "sick" }
        ]
      },
      sick: {
        scene: "The green mist",
        text: "The mist smells like rotten honey. Your head spins and your stomach churns. You'll be fighting a little queasy.",
        choices: [{ text: "Push on", go: "path" }]
      },
      path: {
        scene: "The poisoned path",
        text: "Dead ferns. Grey leaves. No birdsong. Then a buzz: wasps as big as hawks come droning out of a rotting tree, mad from the poison.",
        choices: [
          { text: "Back away slowly", check: "Stealth", dc: 14, pass: "tracks", fail: "wasps" },
          { text: "Fight them", go: "wasps" }
        ]
      },
      wasps: {
        scene: "Mad wasps",
        text: "The wasps dive at you, stingers dripping!",
        choices: [{ text: "Fight!", fight: { map: "poison-path", monsters: [["Giant Wasp", 2]] }, win: "tracks" }]
      },
      tracks: {
        scene: "Three sizes of claw",
        text: "In the mud: claw prints, three different sizes, all heading toward the old fallen oak at the heart of the forest. The trees ahead are hung with thick grey webs, and something clicks in the branches.",
        choices: [{ text: "Go on into the webs", go: "grove" }]
      },
      grove: {
        scene: "The ettercap",
        text: "Bundles hang in the webs: a deer, birds, a very unhappy badger. Down a silk line comes a spider-shaped creature with long grey fingers and eight glittering eyes. \"Go home,\" it whispers. \"The forest belongs to the little dragons now. And to me.\"",
        choices: [
          { text: "\"You're using them. They're babies.\"", check: "Intimidation", dc: 16, pass: "fled", fail: "ettercap" },
          { text: "Cut the badger free first", go: "badger" }
        ]
      },
      badger: {
        scene: "One angry badger",
        text: "You slash the badger free. It drops to the ground, sees the ettercap, and charges it, biting its ankles. The ettercap shrieks and comes for you.",
        choices: [{ text: "Fight the ettercap", fight: { map: "ettercap-grove", monsters: [["Ettercap", 1]] }, win: "nest" }]
      },
      fled: {
        scene: "A coward",
        text: "The ettercap clicks nervously, then scuttles away up its silk line, hissing, \"The little masters will hear of this!\" It leaves its nest behind.",
        choices: [{ text: "Search the nest", go: "nest" }]
      },
      ettercap: {
        scene: "Webs",
        text: "\"Then you'll be dinner,\" the ettercap hisses, and drops from its web, fangs first!",
        choices: [{ text: "Fight!", fight: { map: "ettercap-grove", monsters: [["Ettercap", 1]] }, win: "nest" }]
      },
      nest: {
        scene: "The ettercap's nest",
        text: "In the nest you find a traveller's pack with coins, a potion and an antidote kit.",
        gain: { gp: 80, items: ["Potion of Healing", "Antidote kit"] },
        choices: [{ text: "Go to the fallen oak", go: "den" }]
      },
      den: {
        scene: "Three hatchlings",
        text: "Under the roots of a giant fallen oak: broken eggshells as big as shields, piles of stolen buttons, and three green dragons the size of ponies, arguing. \"It's MY turn to breathe on the squirrel!\" \"There aren't any squirrels LEFT!\" They see you. \"Ooh,\" says the biggest. \"Something new to poison.\" The smallest, hiding at the back, is holding a daisy.",
        choices: [
          { text: "Offer the little one a flower", go: "bramble" },
          { text: "\"A queen needs a kingdom that's ALIVE.\"", check: "Persuasion", dc: 15, pass: "queen", fail: "dragonFight" },
          { text: "Draw your weapon", go: "dragonFight" }
        ]
      },
      bramble: {
        scene: "Little Bramble",
        text: "You pick a daisy from your pack and hold it out. The smallest dragon creeps forward, sniffs it, and takes it very carefully in her teeth. \"I'm Little Bramble,\" she whispers. \"I don't LIKE poisoning things. They're just so bossy.\" The biggest dragon, Venom, snarls. \"Traitor!\"",
        choices: [
          { text: "\"Your mother's in the Mistfen marshes. Go to her.\"", check: "Persuasion", dc: 13, pass: "leave", fail: "venom" }
        ]
      },
      queen: {
        scene: "Queen Venom",
        text: "The biggest dragon tilts her head. \"A queen... of a LIVING kingdom?\" She looks at the grey trees. \"It is rather ugly now.\" The middle one, Sly, says, \"Our mother lives in the Mistfen marshes. Or she doesn't. I lie a lot.\" But you can tell it's true.",
        choices: [{ text: "\"Go south. Find her. Rule the marsh.\"", go: "leave" }]
      },
      venom: {
        scene: "Venom",
        text: "\"Nobody tells VENOM what to do!\" The biggest hatchling rears up and breathes a cloud of green poison. Little Bramble hides behind you.",
        choices: [{ text: "Fight Venom", fight: { map: "dragon-den", monsters: [["Green Dragon Wyrmling", 1]] }, win: "leave" }]
      },
      dragonFight: {
        scene: "Dragon breath",
        text: "The biggest hatchling rears up and breathes a cloud of green poison at you!",
        choices: [{ text: "Fight the dragon", fight: { map: "dragon-den", monsters: [["Green Dragon Wyrmling", 1]] }, win: "leave" }]
      },
      leave: {
        scene: "South to the marshes",
        text: "The three hatchlings take off, squabbling, and flap away south toward the Mistfen marshes. Little Bramble looks back once, with the daisy still in her teeth. In their den, they've left their hoard behind: coins, a silver locket, a jewelled spoon, and a great many buttons.",
        gain: { gp: 200, items: ["A jewelled spoon (50 gp)"] },
        choices: [{ text: "Go back to Thorne", go: "ending" }]
      },
      ending: {
        scene: "A green leaf",
        text: "As the mist thins, the first birds come back. Thorne puts his hand on a grey oak, and a single green leaf unfurls. \"Twice now,\" he says. \"The forest won't forget.\" The villages pay you. A month later, a parcel arrives: a pressed daisy, and a note in very wobbly handwriting. THANK YOU. LOVE, LITTLE BRAMBLE.",
        gain: { gp: 300 },
        end: true
      }
    }
  },
  // -------------------------------------------------------------------
  honey: {
    title: "🍯 The Honey Thieves",
    about: "Every jar of honey vanished before the Honey Fair, and everyone blames a bear. It wasn't the bear.",
    start: "start",
    nodes: {
      start: {
        scene: "Beeton",
        text: "Beeton is a village of beekeepers, and tomorrow is the Honey Fair. But last night, every jar of honey in the village vanished: three hundred jars! The air is full of furious bees, villagers are running about with pots on their heads, and sticky paw prints lead from the empty honey store toward the woods. \"It was Grumpy Gertrude, the old bear!\" shouts a man in a badger-fur hat. \"Get your pitchforks!\"",
        choices: [
          { text: "Look closely at the paw prints", check: "Investigation", dc: 11, pass: "fakes", fail: "bees" },
          { text: "Light a smoky fire to calm the bees", check: "Nature", dc: 12, pass: "calm", fail: "bees" }
        ]
      },
      fakes: {
        scene: "Fake prints",
        text: "Every print is exactly the same: left foot and right foot identical. And inside each one is the mark of a boot nail. Somebody was WEARING bear paws. When you look up, the man in the badger-fur hat has vanished. Then the bees find you.",
        choices: [{ text: "Fight off the bees", fight: { map: "beeton-green", monsters: [["Swarm of Insects", 1]] }, win: "cave" }]
      },
      calm: {
        scene: "Sleepy bees",
        text: "Damp leaves on a little fire make thick smoke, and the bees drift away, sleepy and calm. A beekeeper thanks you with a little jar of healing honey (it works just like a Potion of Healing). Now: the paw prints.",
        gain: { items: ["Potion of Healing"] },
        choices: [{ text: "Follow the prints to the woods", go: "cave" }]
      },
      bees: {
        scene: "BZZZZ",
        text: "A cloud of furious bees streams toward you, buzzing!",
        choices: [{ text: "Fight off the bees", fight: { map: "beeton-green", monsters: [["Swarm of Insects", 1]] }, win: "cave" }]
      },
      cave: {
        scene: "Grumpy Gertrude",
        text: "The prints lead to a cave in a hillside. Outside it, a big black bear with a grey muzzle is eating berries in the sun while two cubs tumble around her feet. She sees you and stands up on her back legs, very tall, and growls: go away.",
        choices: [
          { text: "Back away slowly and offer her a fish from your pack", check: "Animal Handling", dc: 13, pass: "friend", fail: "bear" },
          { text: "Stand your ground", go: "bear" }
        ]
      },
      friend: {
        scene: "A grumpy friend",
        text: "Gertrude sniffs the fish, snatches it, and sits back down with a satisfied grunt. You peek past her into the cave: no honey, no jars, no sticky fur. Just berries and bones. And right at the cave mouth, the fake paw prints turn into boot prints, heading for the river.",
        choices: [{ text: "Follow the boot prints", go: "barn" }]
      },
      bear: {
        scene: "A mother bear",
        text: "Gertrude charges, roaring, to protect her cubs!",
        choices: [{ text: "Fight (just until she backs off)", fight: { map: "bear-cave", monsters: [["Black Bear", 1]] }, win: "boots" }]
      },
      boots: {
        scene: "Not the bear",
        text: "Gertrude backs into her cave with her cubs, growling. You feel terrible. There's no honey in there at all. And at the cave mouth, the paw prints turn into boot prints, heading for the river.",
        choices: [{ text: "Follow the boot prints", go: "barn" }]
      },
      barn: {
        scene: "The Honey Badger Gang",
        text: "An old barn leans over the river, a sticky cart outside. Through a crack, you see honey jars stacked to the roof, and four crooks in badger-fur hats eating honey with their fingers. Beside them: boots with wooden bear paws nailed to the soles. Their leader, the man from the village green, grins. \"Tomorrow we sell it all at the fair, double price! And the bear gets the blame!\"",
        choices: [
          { text: "Shout: \"THE BEES ARE COMING!\"", check: "Deception", dc: 12, pass: "river", fail: "gang" },
          { text: "Wedge the barn door shut and fetch the village", check: "Athletics", dc: 12, pass: "trapped", fail: "gang" }
        ]
      },
      river: {
        scene: "Into the river!",
        text: "\"BEES?\" The crooks shriek and dive out of the window into the river, all except the leader, who grabs a jar of the Queen's Gold and tries to run past you.",
        choices: [{ text: "Stop him", fight: { map: "gang-barn", monsters: [["Tough", 1]] }, win: "won" }]
      },
      trapped: {
        scene: "Trapped!",
        text: "You jam a plank against the barn door. The crooks bang and shout and kick, but it holds. By the time they break through, the whole village is outside with pitchforks, and the bees, for some reason, are with them. The leader takes one look and sits down. \"Fair cop.\"",
        choices: [{ text: "Take the honey home", go: "won" }]
      },
      gang: {
        scene: "Sticky crooks",
        text: "\"Who's there?\" Two crooks burst out of the barn, sticky fists raised!",
        choices: [{ text: "Fight!", fight: { map: "gang-barn", monsters: [["Tough", 2]] }, win: "won" }]
      },
      won: {
        scene: "Three hundred jars",
        text: "The Honey Badger Gang ends up in the village stocks, with honey on their noses and the bees taking turns to visit them. You cart three hundred jars of honey back to Beeton. The gang's money box has a few coins in it.",
        gain: { gp: 35 },
        choices: [{ text: "Go to the Honey Fair", go: "ending" }]
      },
      ending: {
        scene: "The Honey Fair",
        text: "The Honey Fair is the best one ever. At noon, the whole village walks up to Gertrude's cave with a basket of fish and honeycomb and a note that says SORRY, and a grumpy, happy rumble comes from inside. The Beekeepers' Guild pays you and gives you a jar of the Queen's Gold. And that evening, two bear cubs are seen at the edge of the fair, eating honey cakes that someone left out for them.",
        gain: { gp: 60, items: ["A jar of the Queen's Gold honey"] },
        end: true
      }
    }
  },
  // -------------------------------------------------------------------
  forge: {
    title: "🔥 The Burning Forge",
    about: "Level 3–5: the fire portal opened again under a dwarf forge, and a salamander lord wants to stay forever.",
    minLevel: 3,
    start: "start",
    nodes: {
      start: {
        scene: "The ash road",
        text: "Juniper Wick, the apprentice wizard, walks beside you up the mountain in a new fireproof purple robe, clutching a scroll. \"I'm SO sorry,\" she says. \"The scroll had a second page. A dwarf smith read it out loud. Now there's a fire portal in the Great Forge, and a salamander lord who thinks it's his palace.\" Smoke pours from the dwarf gates ahead. Then the ash at your feet stirs, and little creatures of lava rise out of it, giggling.",
        choices: [
          { text: "Lead Juniper along the cool streams", check: "Survival", dc: 12, pass: "gates", fail: "ash" },
          { text: "Fight your way to the gates", go: "ash" }
        ]
      },
      ash: {
        scene: "Fire creatures",
        text: "A magma mephit and a magmin come bouncing at you, cackling and spitting sparks!",
        choices: [{ text: "Fight!", fight: { map: "ash-road", monsters: [["Magma Mephit", 1], ["Magmin", 1]] }, win: "gates" }]
      },
      gates: {
        scene: "The Great Forge",
        text: "Inside the mountain, the Great Forge glows red with rivers of lava. Dwarves hammer at anvils, beards singed, while magmin waddle among them setting fire to things. Two huge black dogs with smouldering eyes guard the stairs. A dwarf with a burnt beard grabs your arm. \"I'm Brokk. This is all my fault.\"",
        choices: [
          { text: "\"Dwarves of Ironpeak! Put down your hammers!\"", check: "Persuasion", dc: 14, pass: "rally", fail: "hounds" },
          { text: "Sneak past the hounds", check: "Stealth", dc: 16, pass: "gems", fail: "hounds" }
        ]
      },
      rally: {
        scene: "The dwarves rise",
        text: "A hundred dwarves drop their work and charge the fire creatures with hammers and tongs. In the chaos, only one hell hound comes for you.",
        choices: [{ text: "Fight the hell hound", fight: { map: "forge-floor", monsters: [["Hell Hound", 1]] }, win: "gems" }]
      },
      hounds: {
        scene: "Hell hounds",
        text: "The hounds smell you. They turn, smoke pouring from their noses, and the first one breathes a cone of fire!",
        choices: [{ text: "Fight!", fight: { map: "forge-floor", monsters: [["Hell Hound", 1], ["Magmin", 1]] }, win: "gems" }]
      },
      gems: {
        scene: "Brokk's gift",
        text: "Brokk presses a pouch of rough gems and a potion into your hand. \"For fire,\" he says. \"You'll need it upstairs.\"",
        gain: { gp: 100, items: ["Potion of Healing"] },
        choices: [{ text: "Climb to the upper hall", go: "hall" }]
      },
      hall: {
        scene: "Lord Pyrrhax",
        text: "The throne room is an oven. A spinning portal of fire hangs where the throne was. Coiled in front of it on a heap of melted gold is a creature with a man's upper body and a long, burning serpent's tail. \"Ahh,\" hisses Lord Pyrrhax. \"More servants. Kneel.\" Juniper unrolls her scroll. \"Three rounds,\" she whispers. \"Keep him off me.\"",
        choices: [
          { text: "\"My lord! Your crown is ready downstairs!\"", check: "Deception", dc: 16, pass: "distracted", fail: "guard" },
          { text: "Stand in front of Juniper", go: "guard" }
        ]
      },
      distracted: {
        scene: "A crown?",
        text: "Pyrrhax's white-hot eyes swing to the door. \"My crown?\" Juniper reads faster than you've ever heard anyone read. The portal begins to shrink. Pyrrhax realises the trick and lunges, but his hell hound gets there first.",
        choices: [{ text: "Hold off the hound", fight: { map: "salamander-hall", monsters: [["Hell Hound", 1]] }, win: "closed" }]
      },
      guard: {
        scene: "Three rounds",
        text: "Pyrrhax roars and sends his creatures at Juniper. You stand in the way.",
        choices: [{ text: "Protect Juniper", fight: { map: "salamander-hall", monsters: [["Hell Hound", 1], ["Magma Mephit", 1]] }, win: "closed" }]
      },
      closed: {
        scene: "POP",
        text: "Juniper reads the last word. The portal shrinks with a roar and a howl, and every fire creature is sucked back through, Lord Pyrrhax last of all, screaming. The hall goes suddenly, wonderfully cool. The heap of melted gold cools too.",
        gain: { gp: 200 },
        choices: [{ text: "Go down to the dwarves", go: "ending" }]
      },
      ending: {
        scene: "Medals",
        text: "The dwarves bang their hammers on their anvils like a hundred bells. That night they relight their furnaces the old way, and the first thing they forge is a medal for each of you. Juniper's says on the back: FOR CLOSING DOORS. And under it, much smaller: AND NEVER READING SCROLLS OUT LOUD AGAIN. Ironpeak pays you, and each of you may pick a dwarf-forged weapon.",
        gain: { gp: 300, items: ["A dwarf-forged medal"] },
        end: true
      }
    }
  },
  // -------------------------------------------------------------------
  jester: {
    title: "🤡 The Goblin Prince's Birthday",
    about: "Goblins kidnapped the town jester to make their grumpy prince laugh. Rescue him, or out-funny him.",
    start: "start",
    nodes: {
      start: {
        scene: "Merrydale",
        text: "In Merrydale's square, a crowd stands around a squashed juggling ball and a single red shoe with a bell on its toe. \"They took Jasper!\" cries the mayor. \"Our jester! Goblins, with a SACK!\" A trail of dropped juggling balls leads up into the Gristle Hills. Halfway up, a goblin in a paper party hat pops up from behind a rock. \"Oi! No guests without an INVITATION!\"",
        choices: [
          { text: "\"We're the birthday entertainment!\"", check: "Deception", dc: 13, pass: "escort", fail: "road" },
          { text: "Draw your weapon", go: "road" }
        ]
      },
      escort: {
        scene: "VIP guests",
        text: "\"ENTERTAINMENT!\" The goblin claps. \"Prince Snivel will be SO pleased. Or he won't. He never is.\" He leads you up the hill, chattering, straight into the goblin warren.",
        choices: [{ text: "Follow him in", go: "warren" }]
      },
      road: {
        scene: "Party guards",
        text: "Two goblins and a wolf in a little party hat come at you from behind the rocks!",
        choices: [{ text: "Fight!", fight: { map: "goblin-road", monsters: [["Goblin Warrior", 1], ["Wolf", 1]] }, win: "warren" }]
      },
      warren: {
        scene: "The goblin warren",
        text: "Low tunnels decorated with paper chains and a banner: HAPY BURFDAY SNIVEL. It smells of mud cake. Somewhere ahead, a tired voice: \"Why did the chicken cross the road? No? Nothing? Tough crowd.\" Then a goblin shrieks, \"INTRUDERS IN THE CAKE ROOM!\"",
        choices: [
          { text: "Dive under the cake table and hide", check: "Stealth", dc: 13, pass: "cake", fail: "cakeFight" },
          { text: "Fight your way through", go: "cakeFight" }
        ]
      },
      cakeFight: {
        scene: "Cake room chaos",
        text: "Goblins come at you waving forks and spoons, and a giant rat leaps off the cake!",
        choices: [{ text: "Fight!", fight: { map: "goblin-warren", monsters: [["Goblin Warrior", 1], ["Giant Rat", 1]] }, win: "cake" }]
      },
      cake: {
        scene: "The cake",
        text: "The birthday cake is made of mud and beetles. Under it, you find a hidden chest of goblin coins. And a party hat, which you put on, because why not.",
        gain: { gp: 20, items: ["A goblin party hat"] },
        choices: [{ text: "Go to the throne room", go: "throne" }]
      },
      throne: {
        scene: "Prince Snivel",
        text: "In the throne room, goblins in party hats throw food at each other. On a wagon throne sits Queen Grotta, with a crown of spoons. Beside her sits a small goblin with a HUGE frown: Prince Snivel. A tired jester tied to a post juggles sadly. \"BORING!\" screams Snivel. The queen turns to you. \"More entertainers? Make my boy laugh, or join the jester on the post!\"",
        choices: [
          { text: "Tell a joke about smelly feet", check: "Performance", dc: 14, pass: "laugh", fail: "boring" },
          { text: "Fall over on purpose, really dramatically", check: "Acrobatics", dc: 13, pass: "laugh", fail: "boring" },
          { text: "Sneak behind the post and untie Jasper", check: "Sleight of Hand", dc: 12, pass: "jasper", fail: "brawl" }
        ]
      },
      boring: {
        scene: "Not funny",
        text: "Silence. Snivel's frown gets even bigger. \"BORING!\" A goblin throws a cake at you. It hits you right in the face. You stagger, slip on the cake, spin around twice, and sit down hard in a jug of mushroom juice. And then you hear it: a tiny snort.",
        choices: [{ text: "Make it worse, on purpose", go: "laugh" }]
      },
      laugh: {
        scene: "The first laugh",
        text: "Prince Snivel snorts. Then he giggles. Then he falls off his throne laughing, kicking his feet, tears rolling down his cheeks. \"AGAIN! DO IT AGAIN!\" The whole goblin court roars with joy. Queen Grotta wipes her eyes and cuts Jasper free herself. \"Guests of honour!\" she cries. The goblins shower you with birthday presents.",
        gain: { gp: 30 },
        choices: [{ text: "Take Jasper home", go: "ending" }]
      },
      jasper: {
        scene: "A free jester",
        text: "While the goblins argue about cake, you untie Jasper's ropes. He winks, then juggles three goblin daggers right out of their owners' belts, and juggles them so badly that he drops one on the queen's crown. CLANG. Prince Snivel snorts. Then he laughs, and laughs, and can't stop laughing.",
        choices: [{ text: "Bow", go: "laugh" }]
      },
      brawl: {
        scene: "Party brawl!",
        text: "\"THIEVES!\" shrieks the queen. The party turns into a brawl, and Queen Grotta herself comes at you, swinging a giant spoon.",
        choices: [{ text: "Fight the queen", fight: { map: "goblin-throne", monsters: [["Goblin Boss", 1]] }, win: "spoon" }]
      },
      spoon: {
        scene: "CLONK",
        text: "Queen Grotta's crown of spoons falls off and lands on her own head with a CLONK, and she sits down, dazed, with the crown over her eyes. Prince Snivel stares. Then he laughs so hard he falls off his throne.",
        choices: [{ text: "That'll do", go: "laugh" }]
      },
      ending: {
        scene: "The best show ever",
        text: "You come down out of the hills with Jolly Jasper on your shoulders, juggling. That evening he puts on the best show of his life in Merrydale's square, and tells the story of how a goblin prince laughed for the very first time. Everyone laughs. The town pays you. And far away in the Gristle Hills, if you listen carefully, you can still hear a small goblin giggling.",
        gain: { gp: 60 },
        end: true
      }
    }
  },
  // -------------------------------------------------------------------
  ghostship: {
    title: "🏴‍☠️ The Ghost Ship",
    about: "Level 3–5: Captain Gills found a treasure map. It leads to a ship that sank a hundred years ago, and still sails.",
    minLevel: 3,
    start: "start",
    nodes: {
      start: {
        scene: "The full moon",
        text: "Captain Gilda Marsh, the river pirate, rows you out into the dark sea on the night of the full moon. \"Treasure map,\" she says, tapping her hat. \"The Silver Gull. Sank a hundred years ago, full of the king's gold. And every full moon...\" She points. A bank of fog rolls toward you, and in it, a ship with torn sails and seaweed hanging from the rails. A bell rings by itself.",
        choices: [
          { text: "Ask Gills what else she knows", check: "Persuasion", dc: 12, pass: "legend", fail: "deck" },
          { text: "Climb aboard", go: "deck" }
        ]
      },
      legend: {
        scene: "The legend",
        text: "\"Captain Blackwater stole the king's gold,\" Gills whispers. \"The ship sank, and the crew were cursed to sail until the gold is returned. There's a tavern in town with the ship's old figurehead, a silver gull. His daughter carved it.\" She tosses it into the boat: she bought it, just in case. \"I'm not scared. I'm cold.\"",
        gain: { items: ["The silver gull figurehead"] },
        choices: [{ text: "Climb aboard", go: "deck" }]
      },
      deck: {
        scene: "The ghost crew",
        text: "The deck creaks. Out of the fog comes the crew: skeletons in rotting sailor's clothes, shadows that slide along the deck, all singing a sea shanty, very, very slowly.",
        choices: [
          { text: "Sing along with the shanty", check: "Performance", dc: 15, pass: "shadowOnly", fail: "crew" },
          { text: "Fight", go: "crew" }
        ]
      },
      shadowOnly: {
        scene: "In tune",
        text: "The skeletons stop. Then they sing along, happily, clapping their bony hands. They step aside. But one shadow slides out of the fog toward you, hungry.",
        choices: [{ text: "Fight the shadow", fight: { map: "ghost-deck", monsters: [["Shadow", 1]] }, win: "hold" }]
      },
      crew: {
        scene: "The crew attacks",
        text: "The singing stops. Skeletons draw rusty cutlasses, and a shadow slides along the deck toward you.",
        choices: [{ text: "Fight!", fight: { map: "ghost-deck", monsters: [["Skeleton", 2], ["Shadow", 1]] }, win: "hold" }]
      },
      hold: {
        scene: "The flooded hold",
        text: "Below deck, the hold is half flooded with black seawater. Barrels float. Rats swim. Then grey hands reach out of the water: drowned sailors, hungry.",
        choices: [
          { text: "Climb across the floating barrels", check: "Acrobatics", dc: 14, pass: "log", fail: "ghouls" },
          { text: "Wade in and fight", go: "ghouls" }
        ]
      },
      ghouls: {
        scene: "The drowned",
        text: "A ghoul surges out of the water, claws first!",
        choices: [{ text: "Fight!", fight: { map: "ghost-hold", monsters: [["Ghoul", 1]] }, win: "log" }]
      },
      log: {
        scene: "The ship's log",
        text: "In a dry sea chest you find coins, a potion, and the ship's log. The last entry: \"The gold is behind her portrait. Forgive me, my Gull.\"",
        gain: { gp: 60, items: ["Potion of Healing"] },
        choices: [{ text: "Go to the captain's cabin", go: "cabin" }]
      },
      cabin: {
        scene: "Captain Blackwater",
        text: "The cabin is lit by candles. On the wall hangs a portrait of a smiling girl holding a carved silver gull. At the window stands a tall figure in a captain's coat, with a face that is mostly skull. \"Another crew come for my gold,\" he says. \"Nobody ever comes for me.\" He turns. His eyes are cold blue flames. \"Draw your swords, then.\"",
        choices: [
          { text: "Hold out the silver gull figurehead", check: "Insight", dc: 10, pass: "gull", fail: "duel" },
          { text: "\"We'll return the gold to the king's people.\"", check: "Persuasion", dc: 15, pass: "rest", fail: "duel" },
          { text: "Draw your sword", go: "duel" }
        ]
      },
      gull: {
        scene: "My Gull",
        text: "If you brought the figurehead, Blackwater takes it in his bony hands, and his blue eyes flicker. \"She carved this for me,\" he whispers. \"My Gull.\" He shows you the gold behind the portrait. \"Take it home. Let us rest.\" If you didn't bring it, he only stares at your empty hands, and draws his cutlass.",
        choices: [
          { text: "Take the gold home", go: "rest" },
          { text: "(No figurehead?) Fight", go: "duel" }
        ]
      },
      duel: {
        scene: "The cursed captain",
        text: "Captain Blackwater draws a rusted cutlass that glows with cold blue light.",
        choices: [{ text: "Duel the ghost captain", fight: { map: "captain-cabin", monsters: [["Wight", 1]] }, win: "rest" }]
      },
      rest: {
        scene: "The gold",
        text: "Behind the portrait: a hundred-year-old chest of the king's gold. You promise to take it home. Blackwater bows, deeply, and for a moment you see a living man's face. \"Thank you.\"",
        choices: [{ text: "Row away", go: "ending" }]
      },
      ending: {
        scene: "One last song",
        text: "As you row away, the fog lifts, and the Silver Gull sinks slowly into the moonlit sea, its crew standing on deck, waving, singing their shanty one last time, in tune. The ship's bell rings once. Captain Gills holds her hat over her heart and says nothing at all. The king's descendants, a poor fishing family, cry when you bring them the gold, and give you a reward, and Gills pays you too.",
        gain: { gp: 400 },
        end: true
      }
    }
  },
  // -------------------------------------------------------------------
  lamps: {
    title: "🏮 The Night Without Lamps",
    about: "Every night, more lamps go out in the town of Lumen. Find out what's stealing the light.",
    start: "start",
    nodes: {
      start: {
        scene: "Lumen at night",
        text: "Lumen is the town of a thousand lamps, but tonight half its streets are black as ink. Old Grandpa Fennick the lamplighter points up at a lamp. As you watch, its flame shivers, shrinks, and floats out of the glass like a firefly, drifting away over the rooftops. The street goes dark. Something leathery flaps down from the roof above you.",
        choices: [
          { text: "Grab Fennick's ladder and relight the lamp", check: "Athletics", dc: 10, pass: "relit", fail: "mantle" },
          { text: "Fight in the dark", go: "mantle" }
        ]
      },
      relit: {
        scene: "Light!",
        text: "You scramble up the ladder and strike a light. The lamp flares, and something on the roof shrieks and flaps away from the glow. Only one giant bat is brave enough to swoop at you.",
        choices: [{ text: "Fight the bat", fight: { map: "lumen-streets", monsters: [["Giant Bat", 1]] }, win: "follow" }]
      },
      mantle: {
        scene: "In the dark",
        text: "A darkmantle drops onto your head, and the darkness gets even darker!",
        choices: [{ text: "Fight!", fight: { map: "lumen-streets", monsters: [["Darkmantle", 1]] }, win: "follow" }]
      },
      follow: {
        scene: "Floating flames",
        text: "More flames are drifting over the rooftops, all in the same direction: toward the old lamp works at the edge of town. Grandpa Fennick presses a tinderbox into your hand. \"Bring them home,\" he says.",
        gain: { items: ["Potion of Healing"] },
        choices: [{ text: "Follow the flames", go: "works" }]
      },
      works: {
        scene: "The old lamp works",
        text: "Floating flames drift in through the broken windows of the old lamp works and gather in the middle of the floor, like moths. In the corners, the shadows are moving. Not with the light. Against it.",
        choices: [
          { text: "Light an old lantern and hold it high", check: "Religion", dc: 12, pass: "bright", fail: "shadow" },
          { text: "Follow the flames out of the back door", check: "Stealth", dc: 13, pass: "box", fail: "shadow" }
        ]
      },
      bright: {
        scene: "Bright lantern",
        text: "You fill an old glass lantern with oil and light it. It blazes twice as bright as a normal one, and the shadows shrink back into the corners, whispering. You find a box of coins in the old foreman's office.",
        gain: { gp: 25 },
        choices: [{ text: "Follow the flames to the marsh", go: "marsh" }]
      },
      shadow: {
        scene: "A shadow",
        text: "A shadow peels away from the wall and reaches for you with cold, grey fingers.",
        choices: [{ text: "Fight the shadow", fight: { map: "lamp-works", monsters: [["Shadow", 1]] }, win: "box" }]
      },
      box: {
        scene: "The foreman's box",
        text: "In the old foreman's office you find a box of coins. The flames are drifting out of the back door, toward the marsh.",
        gain: { gp: 25 },
        choices: [{ text: "Follow them", go: "marsh" }]
      },
      marsh: {
        scene: "The lantern thief",
        text: "On a little island in the marsh, hundreds of stolen flames hang in the air like golden fireflies. In the middle floats a ball of pale blue light, giggling. \"So many friends,\" it whispers, like wind chimes. \"So bright. You can't have them. They're MINE.\" Shadows slide out of the reeds behind you.",
        choices: [
          { text: "\"You're lonely, aren't you?\"", check: "Persuasion", dc: 14, pass: "friend", fail: "wispFight" },
          { text: "Blow out your own light and stand in the dark, unafraid", check: "save:wis", dc: 12, pass: "unafraid", fail: "wispFight" },
          { text: "Attack", go: "wispFight" }
        ]
      },
      friend: {
        scene: "A friend",
        text: "The little light flickers. \"Everyone runs from me,\" it whispers. You promise it a home: the lamp on top of the town hall, where it can watch the whole town and the lamplighters will say hello every evening. The wisp thinks about it for a long time. Then it giggles, and lets the flames go.",
        choices: [{ text: "Watch the flames fly home", go: "ending" }]
      },
      unafraid: {
        scene: "Not afraid",
        text: "You blow out your light and stand in the dark marsh, and you are not afraid. The wisp flickers, confused. It feeds on fear, and there's none here. The shadows thin and fade like smoke. The little light sinks low. \"...Why aren't you scared?\" it asks, in a very small voice.",
        choices: [{ text: "\"Because you're not scary. You're lonely.\"", go: "friend" }]
      },
      wispFight: {
        scene: "Shadows",
        text: "The wisp shrieks, and its shadows rush at you out of the reeds!",
        choices: [{ text: "Fight!", fight: { map: "wisp-marsh", monsters: [["Shadow", 1], ["Swarm of Bats", 1]] }, win: "freed" }]
      },
      freed: {
        scene: "The flames go free",
        text: "The last shadow fades. The little wisp shrinks, frightened, and the stolen flames slip out of its grasp. Among the reeds you find coins and a silver ring that frightened travellers dropped.",
        gain: { gp: 30 },
        choices: [{ text: "Watch the flames fly home", go: "ending" }]
      },
      ending: {
        scene: "A thousand lamps",
        text: "The stolen flames rise like a flock of golden birds and stream back over the rooftops into the empty lamps of Lumen, one by one, until the whole town glows like a jewel. The townsfolk cheer in the streets. Grandpa Fennick wipes his eyes and pays you from the Lamplighters' Guild. And if you were kind, there's a small blue light living in the lamp on top of the town hall now, and every evening, it giggles.",
        gain: { gp: 60 },
        end: true
      }
    }
  },
  // -------------------------------------------------------------------
  ratrevenge: {
    title: "👑 The Rat King's Revenge",
    about: "Level 3–5: Varga the Rat King is back as a real wererat, and he plans to crash the duke's coronation with an army of rats.",
    minLevel: 3,
    start: "start",
    nodes: {
      start: {
        scene: "Millhaven market",
        text: "Millhaven's market is decorated for tomorrow's coronation. Then a river of rats pours out of a drain, swarming over the stalls. On a fish stall stands a huge figure, half man and half rat, in a purple velvet cape. \"Remember me? VARGA! King of the Rats! Tomorrow, the duke's crown is MINE!\" He leaps down a drain. The rats stay.",
        choices: [
          { text: "Shove market stalls over the drains", check: "Athletics", dc: 12, pass: "fewRats", fail: "market" },
          { text: "Fight the rats", go: "market" }
        ]
      },
      fewRats: {
        scene: "Drains blocked",
        text: "You heave stalls over the drains, cutting off the flood. Only one swarm is left squeaking in the square.",
        choices: [{ text: "Fight the swarm", fight: { map: "rat-market", monsters: [["Swarm of Rats", 1]] }, win: "armoury" }]
      },
      market: {
        scene: "Rat flood",
        text: "Rats everywhere: a swarm, and giant rats the size of dogs!",
        choices: [{ text: "Fight!", fight: { map: "rat-market", monsters: [["Swarm of Rats", 1], ["Giant Rat", 2]] }, win: "armoury" }]
      },
      armoury: {
        scene: "Silver",
        text: "The captain of the palace guard runs up, out of breath. \"Wererats can only be hurt properly by silver,\" she says, and lends you a silvered blade from the palace armoury. \"And there's a kitchen boy, Pip, who says he knows you.\"",
        gain: { items: ["A borrowed silver sword"] },
        choices: [{ text: "Find Pip", go: "pip" }]
      },
      pip: {
        scene: "Pip",
        text: "Pip, the baker's boy you rescued a year ago, is a palace kitchen boy now, in a cook's hat. \"The rats come up through a grate under the pantry,\" he whispers. \"Varga's built a fortress down there.\"",
        choices: [
          { text: "\"Show us a secret way in.\"", check: "Stealth", dc: 14, pass: "secret", fail: "fortress" },
          { text: "Go down through the grate", go: "fortress" }
        ]
      },
      secret: {
        scene: "The pipe",
        text: "Pip shows you an old pipe that comes out right behind the barrel walls. You drop down behind a wererat with whiskers and a long pink tail, who's busy counting stolen sausages.",
        choices: [{ text: "Surprise her", fight: { map: "sewer-fortress", monsters: [["Wererat", 1]] }, win: "plan" }]
      },
      fortress: {
        scene: "The sewer fortress",
        text: "Under the palace, a cavern walled with stolen barrels. Thugs in rat-skin cloaks guard the gate, with a woman who has whiskers and a long pink tail. \"Intruders!\" she squeaks.",
        choices: [{ text: "Fight!", fight: { map: "sewer-fortress", monsters: [["Wererat", 1], ["Tough", 1]] }, win: "plan" }]
      },
      plan: {
        scene: "Varga's plan",
        text: "Scratched on the fortress wall is a map: a tunnel dug right up under the palace's great hall. Varga's going to burst through the floor in the middle of the coronation! There's a strongbox of stolen coins here too.",
        gain: { gp: 150 },
        choices: [{ text: "Run to the great hall", go: "hall" }]
      },
      hall: {
        scene: "The coronation",
        text: "Trumpets play. Young Duke Aldric kneels as the archbishop lifts the golden crown, and the floor bursts open. Rats pour out, followed by Varga, huge and furry in his purple cape. \"STOP! The crown belongs to the King of the Rats!\" Nobles scream. The young duke draws a little ceremonial sword. \"Get out of my hall.\"",
        choices: [
          { text: "\"A REAL king doesn't need a stolen crown!\"", check: "Deception", dc: 16, pass: "mirror", fail: "vargaFight" },
          { text: "Stand beside the duke", go: "vargaFight" }
        ]
      },
      mirror: {
        scene: "Vanity",
        text: "Varga stops. \"A real king...\" He catches sight of himself in a great mirror and turns to admire his cape. \"I DO look rather regal.\" While he's posing, you charge.",
        choices: [{ text: "Fight Varga", fight: { map: "throne-hall", monsters: [["Wererat", 1]] }, win: "caught" }]
      },
      vargaFight: {
        scene: "The Rat King",
        text: "\"GET THEM!\" Varga charges, his rats swarming around his feet.",
        choices: [{ text: "Fight Varga", fight: { map: "throne-hall", monsters: [["Wererat", 1], ["Swarm of Rats", 1]] }, win: "caught" }]
      },
      caught: {
        scene: "Caught at last",
        text: "Varga shrinks into a rat and dives for the hole, but you're standing on it. He ends up tied in a sack in the corner, squeaking very rude words. His velvet cape has coins sewn into the lining.",
        gain: { gp: 50 },
        choices: [{ text: "Let the ceremony go on", go: "ending" }]
      },
      ending: {
        scene: "Long live the duke",
        text: "The trumpets play again (slightly out of tune), and young Duke Aldric is crowned in a hall with a hole in the floor and a very embarrassed rat king in a sack. The new duke bows to you, and the whole hall bows with him, and he pays you from the palace treasury. At the feast, the bread is the best you've ever tasted. The palace has a new head baker. His name is Pip.",
        gain: { gp: 300 },
        end: true
      }
    }
  },
  // -------------------------------------------------------------------
  toothache: {
    title: "🦷 The Dragon's Toothache",
    about: "The baby copper dragon from The Dragon Egg has a toothache, and her sneezes are setting roofs on fire. Find the cure.",
    start: "start",
    nodes: {
      start: {
        scene: "Hollowford",
        text: "Hollowford smells of smoke: two roofs are scorched. From Copperpeak comes a wailing roar, a sneeze, and a puff of fire. Wren, the freckled girl, runs up. \"Penny's got a toothache! You know, the baby dragon! Mother Clove knows a cure, but someone keeps stealing the honey and herbs from her garden!\" In the herb garden, small scaly kobolds are stuffing sacks with honey jars, eating rock-candy.",
        choices: [
          { text: "\"Drop the honey!\"", check: "Intimidation", dc: 12, pass: "notes", fail: "kobolds" },
          { text: "Charge", go: "kobolds" }
        ]
      },
      kobolds: {
        scene: "Kobold raiders",
        text: "The kobolds hiss and throw rock-candy at you, then charge with tiny spears!",
        choices: [{ text: "Fight!", fight: { map: "herb-garden", monsters: [["Kobold Warrior", 2]] }, win: "notes" }]
      },
      notes: {
        scene: "A clue",
        text: "The kobolds flee, dropping a sack. Inside: rock-candy, lots of it, and a note in bad handwriting: FEED DRAGUN SWEETS. DRAGUN LOVE US. DRAGUN BE OUR PET. Mother Clove gasps. \"SWEETS! That's what rotted her tooth!\" She gives you honey and clove oil. \"Now I need dragonmint. It grows in the cave at the foot of the mountain.\"",
        gain: { items: ["Honey and clove oil"] },
        choices: [{ text: "Go to the minty cave", go: "cave" }]
      },
      cave: {
        scene: "The minty cave",
        text: "The cave smells like toothpaste. Silver-leaved plants glow on the walls. But purple mushrooms with long whip-like tentacles sway in the dark, and a mushroom near the entrance starts to SHRIEK.",
        choices: [
          { text: "Grab the right mint and run", check: "Nature", dc: 11, pass: "mint", fail: "fungus" },
          { text: "Tiptoe past the mushrooms", check: "Stealth", dc: 13, pass: "mint", fail: "fungus" }
        ]
      },
      fungus: {
        scene: "Angry mushrooms",
        text: "A violet fungus lashes at you with its tentacles, and a giant centipede drops from the ceiling!",
        choices: [{ text: "Fight!", fight: { map: "mint-cave", monsters: [["Violet Fungus", 1], ["Giant Centipede", 1]] }, win: "mint" }]
      },
      mint: {
        scene: "Dragonmint",
        text: "You pick a big bunch of silver-leaved dragonmint (not the pale green one, which makes you sneeze for an hour). By the stream, you find a lost purse. Mother Clove mixes the cure, and you climb Copperpeak.",
        gain: { gp: 12 },
        choices: [{ text: "Climb to Penny's nest", go: "nest" }]
      },
      nest: {
        scene: "Penny",
        text: "Penny's nest is full of shiny things and rock-candy wrappers. She's curled up in the middle, the size of a pony, one cheek hugely swollen, crying hot tears that sizzle on the rocks. Kobolds bow around her, offering MORE rock-candy. Penny sees you and sneezes fire. She's in pain, and scared.",
        choices: [
          { text: "Sing her a lullaby", check: "Performance", dc: 13, pass: "calm", fail: "grumpy" },
          { text: "Speak softly and hold out your hand", check: "Animal Handling", dc: 13, pass: "calm", fail: "grumpy" },
          { text: "\"Your sweets made her sick!\"", check: "Intimidation", dc: 13, pass: "shoo", fail: "grumpy" }
        ]
      },
      shoo: {
        scene: "Horrified kobolds",
        text: "The kobolds look at each other in horror. \"We... made dragun sick?\" They drop their rock-candy and run away, wailing. Penny is still in pain, though.",
        choices: [{ text: "Sing her a lullaby", check: "Performance", dc: 12, pass: "calm", fail: "grumpy" }]
      },
      grumpy: {
        scene: "OW OW OW",
        text: "Penny roars and snaps at you. She doesn't mean it: it HURTS. You'll have to tire her out without hurting her badly.",
        choices: [{ text: "Hold her off (gently!)", fight: { map: "copperpeak-nest", monsters: [["Copper Dragon Wyrmling", 1]] }, win: "calm" }]
      },
      calm: {
        scene: "Open wide",
        text: "Penny sits down, sniffling, and opens her mouth very wide. One tooth is black and wobbly. You dab on the dragonmint paste.",
        choices: [{ text: "Steady hands", check: "Medicine", dc: 11, pass: "pop", fail: "sneeze" }]
      },
      sneeze: {
        scene: "ACHOO",
        text: "Penny sneezes. Your eyebrows are now slightly shorter. You try again, and this time the paste goes on perfectly.",
        choices: [{ text: "Wiggle the tooth", go: "pop" }]
      },
      pop: {
        scene: "POP!",
        text: "The baby tooth comes out with a POP. Penny stops crying, wiggles her tongue in the gap, then sneezes, and this time it's just a puff of copper sparkles. She knocks you over with the biggest, happiest dragon hug in history, and gives you her tooth to keep.",
        gain: { items: ["Penny's baby dragon tooth (50 gp)"] },
        choices: [{ text: "Go back to Hollowford", go: "ending" }]
      },
      ending: {
        scene: "No more sweets",
        text: "When Brightscale comes home and hears the story, she laughs her bell-like laugh until the mountain shakes. Hollowford pays you, the bakery gives you free sweets for life (everyone finds this very funny), and the village makes a new rule: no feeding the dragon sweets. The kobolds have to make do with feeding her carrots.",
        gain: { gp: 60 },
        end: true
      }
    }
  },
  // -------------------------------------------------------------------
  winter: {
    title: "🌨️ The Endless Winter",
    about: "Level 3–5: spring never came to Snowdrift. An old winter wolf stole the Spring Stone, and the snow won't stop.",
    minLevel: 3,
    start: "start",
    nodes: {
      start: {
        scene: "Snowdrift in May",
        text: "It's the middle of May, and Snowdrift is buried up to its chimneys. Mayor Olga Frost, in seven scarves now, says the Spring Stone has vanished from the stone circle on the mountain. \"Something took it. Something with BIG paws.\" A kobold in a tin crown bounces beside her. \"Snikket comes too! Snikket is OFFICIAL TRAP EXPERT now!\" Up the mountain, in the blizzard, white wolves are moving.",
        choices: [
          { text: "Let Snikket set one of his traps", go: "trap" },
          { text: "Form a ring and wait for the pack", check: "Perception", dc: 14, pass: "ring", fail: "pack" }
        ]
      },
      trap: {
        scene: "Snikket's trap",
        text: "Snikket sets a trap with great ceremony. It catches... a wolf! Snikket is more astonished than anyone. But the rest of the pack comes howling out of the blizzard.",
        choices: [{ text: "Fight the pack", fight: { map: "blizzard-pass", monsters: [["Dire Wolf", 1], ["Wolf", 1]] }, win: "circle" }]
      },
      ring: {
        scene: "Ready",
        text: "You stand back to back as the wolves circle. When the biggest one lunges, you're ready.",
        choices: [{ text: "Fight the dire wolf", fight: { map: "blizzard-pass", monsters: [["Dire Wolf", 1]] }, win: "circle" }]
      },
      pack: {
        scene: "Out of the snow",
        text: "The wolves come out of the blizzard all at once, white on white!",
        choices: [{ text: "Fight!", fight: { map: "blizzard-pass", monsters: [["Dire Wolf", 1], ["Wolf", 2]] }, win: "circle" }]
      },
      circle: {
        scene: "The empty stone",
        text: "At the stone circle, the Spring Stone's stone is empty. Huge paw prints, frosted with ice, lead across a frozen lake toward the glacier. Halfway across the lake, the ice groans, and a polar bear rises on the far shore, woken from its sleep and very hungry.",
        choices: [
          { text: "Throw the bear your rations", check: "Nature", dc: 13, pass: "fed", fail: "bear" },
          { text: "Fight the bear on the ice", go: "bear" }
        ]
      },
      fed: {
        scene: "A full bear",
        text: "You toss your dried fish onto the ice. The bear sniffs it, gobbles it up, and lumbers off to find a quiet place to nap. In the lake shallows, you spot an old explorer's pack frozen in the ice, and chip it out.",
        gain: { gp: 150, items: ["A flask of fire brandy"] },
        choices: [{ text: "Go on to the glacier", go: "den" }]
      },
      bear: {
        scene: "Polar bear",
        text: "The polar bear charges across the ice, roaring!",
        choices: [{ text: "Fight!", fight: { map: "frozen-lake", monsters: [["Polar Bear", 1]] }, win: "pack2" }]
      },
      pack2: {
        scene: "A frozen pack",
        text: "The bear lumbers away, hurt and sulky. In the lake shallows, you spot an old explorer's pack frozen in the ice, and chip it out.",
        gain: { gp: 150 },
        choices: [{ text: "Go on to the glacier", go: "den" }]
      },
      den: {
        scene: "Old Frostfang",
        text: "In a cave of blue ice under the glacier, wolves lie curled together, thin and tired. Pups whimper in a corner. On a ledge lies the biggest wolf you've ever seen, white as new snow, with the Spring Stone glowing faintly between her paws. \"Do you know what spring does to MY pack?\" says Old Frostfang. \"The snow melts. The hunting fails. My pups starve. I will not give it back.\"",
        choices: [
          { text: "\"Then let's find your pack a home where the snow never melts.\"", check: "Persuasion", dc: 15, pass: "peace", fail: "frostfang" },
          { text: "Step between the pups and the fight", check: "Insight", dc: 13, pass: "pups", fail: "frostfang" },
          { text: "Draw your weapon", go: "frostfang" }
        ]
      },
      pups: {
        scene: "The pups",
        text: "You step in front of the pups, sword lowered, so no stray blow could reach them. Frostfang stares at you for a long time. \"You protect MY young?\" Her voice softens. \"Then perhaps you will listen.\"",
        choices: [{ text: "\"The high glacier never melts. Snowdrift's hunters could leave food there in hard months.\"", go: "peace" }]
      },
      peace: {
        scene: "A deal",
        text: "Old Frostfang thinks for a long time. Then she pushes the Spring Stone across the ice toward you with her nose. \"The high glacier,\" she says. \"And food, in the hard months. That is the deal.\" Among the wolves' things you find coins from lost travellers.",
        gain: { gp: 100 },
        choices: [{ text: "Carry the Spring Stone home", go: "ending" }]
      },
      frostfang: {
        scene: "The old wolf",
        text: "Old Frostfang howls, and her breath freezes the air between you.",
        choices: [{ text: "Fight Old Frostfang", fight: { map: "frostfang-den", monsters: [["Winter Wolf", 1]] }, win: "won" }]
      },
      won: {
        scene: "The Stone",
        text: "Frostfang falls back, panting, and her pack gathers around her. You take the Spring Stone. As you leave, you look back at the thin wolves and the whimpering pups, and wonder if there was another way.",
        gain: { gp: 100 },
        choices: [{ text: "Carry the Spring Stone home", go: "ending" }]
      },
      ending: {
        scene: "Spring",
        text: "Back on its stone in the circle, the Spring Stone blazes green. A warm wind rushes down the mountain. By the time you reach Snowdrift, every roof is dripping and a single green shoot is poking up in the square. The children roll in the mud, screaming with joy. Snowdrift pays you everything it has. And high on the glacier, a pack of white wolves howls, and it sounds almost like a thank-you.",
        gain: { gp: 300 },
        end: true
      }
    }
  },
  // -------------------------------------------------------------------
  fishing: {
    title: "🎣 The Great Fishing Contest",
    about: "A cheater's magic lure hooked the lake's ancient monster at the fishing contest. Calm her down, and catch the real culprit.",
    start: "start",
    nodes: {
      start: {
        scene: "Glassmere Lake",
        text: "The Great Fishing Contest! Glassmere Lake sparkles, the whole village of Deeping is cheering on the shore, and you have a rod in your hands. A man in a very expensive hat, Lord Percival Pettigrew, keeps pulling out enormous fish, one after another, and smirking.",
        choices: [
          { text: "Fish!", check: "Survival", dc: 15, pass: "bigfish", fail: "boot" },
          { text: "Watch Pettigrew's line", check: "Perception", dc: 12, pass: "lure", fail: "boot" }
        ]
      },
      bigfish: {
        scene: "A big one!",
        text: "You haul in a big silver fish! The crowd cheers. Then the water near the reeds starts to bubble. Then boil.",
        choices: [{ text: "Uh oh", go: "reeds" }]
      },
      boot: {
        scene: "A boot",
        text: "You catch an old boot. Pettigrew laughs at you. Then the water near the reeds starts to bubble. Then boil.",
        choices: [{ text: "Uh oh", go: "reeds" }]
      },
      lure: {
        scene: "A glowing lure",
        text: "Under the water, Pettigrew's lure is glowing gold. Magic! Every fish in the lake is swimming toward it, and so is everything else: the water near the reeds is starting to boil.",
        choices: [{ text: "Uh oh", go: "reeds" }]
      },
      reeds: {
        scene: "Everything in the lake",
        text: "Frogs as big as dogs leap out of the reeds, and a crocodile slides off a mud bank. They're all heading for Pettigrew's golden lure, and your boat is in the way!",
        choices: [
          { text: "Row hard for the shore", check: "Athletics", dc: 11, pass: "frog", fail: "lakeFight" },
          { text: "Fight them off", go: "lakeFight" }
        ]
      },
      frog: {
        scene: "Almost made it",
        text: "You almost reach the shore, but one giant frog leaps onto the jetty after you.",
        choices: [{ text: "Fight the frog", fight: { map: "lake-reeds", monsters: [["Giant Frog", 1]] }, win: "nessie" }]
      },
      lakeFight: {
        scene: "Frogs and crocodiles",
        text: "A giant frog leaps into your boat, and a crocodile surges out of the water beside it!",
        choices: [{ text: "Fight!", fight: { map: "lake-reeds", monsters: [["Giant Frog", 1], ["Crocodile", 1]] }, win: "nessie" }]
      },
      nessie: {
        scene: "Old Nessie",
        text: "A terrible, sad moan rolls across the lake. A long neck rises out of the water: Old Nessie, the lake's gentle three-hundred-year-old monster, with a golden lure hooked in her lip, thrashing in pain. The villagers gasp. Pettigrew is gone, and his footprints lead to a boathouse across the bay.",
        choices: [
          { text: "Go after Pettigrew first", go: "boathouse" },
          { text: "Row straight out to Nessie", go: "rowout" }
        ]
      },
      boathouse: {
        scene: "The boathouse",
        text: "Two guards in fancy uniforms block the boathouse door. Inside, you can hear Pettigrew packing his trophy case.",
        choices: [
          { text: "\"Your boss just hooked the town's favourite monster.\"", check: "Persuasion", dc: 13, pass: "caught", fail: "guards" },
          { text: "Push past", go: "guards" }
        ]
      },
      guards: {
        scene: "Hired help",
        text: "\"Nobody gets past us!\" A guard swings a club, and an archer behind him draws a bow.",
        choices: [{ text: "Fight!", fight: { map: "boathouse", monsters: [["Tough", 1], ["Scout", 1]] }, win: "caught" }]
      },
      caught: {
        scene: "Caught!",
        text: "You catch Pettigrew halfway out of the back window with his trophy case. \"Do you know who I AM?\" he squeals. In the boathouse you find a receipt for a magic lure (\"WARNING: do not use near large creatures\") and his purse, which the village decides he owes them.",
        gain: { gp: 40 },
        choices: [{ text: "Row out to Nessie", go: "rowout" }]
      },
      rowout: {
        scene: "In the middle of the lake",
        text: "You row out through choppy water. Old Nessie is enormous, with flippers as big as doors and a gentle face crumpled with pain. Crocodiles circle her, drawn by the lure. She sees your boat and roars: not angry, scared.",
        choices: [
          { text: "Speak softly and hold out a fish", check: "Animal Handling", dc: 14, pass: "unhook", fail: "crocs" },
          { text: "Fight off the crocodiles first", go: "crocs" }
        ]
      },
      crocs: {
        scene: "Crocodiles",
        text: "Two crocodiles, crazed by the lure, lunge at your boat!",
        choices: [{ text: "Fight them off", fight: { map: "lake-middle", monsters: [["Crocodile", 2]] }, win: "unhook" }]
      },
      unhook: {
        scene: "Gently does it",
        text: "Nessie lowers her huge head toward you, trembling. The golden lure is hooked deep in her lip.",
        choices: [{ text: "Unhook it, very gently", check: "Medicine", dc: 12, pass: "free", fail: "tug" }]
      },
      tug: {
        scene: "Ouch",
        text: "Nessie flinches and nearly tips the boat over. You take a deep breath, steady your hands, and try again, slowly, slowly...",
        choices: [{ text: "Try again", go: "free" }]
      },
      free: {
        scene: "Free",
        text: "The lure comes out. Nessie gives a long, deep sigh that ripples across the whole lake, and every creature circling her loses interest and swims away. She nuzzles your boat so hard it nearly tips over, then slides under the water with a gentle splash. You drop the lure into the deepest part of the lake.",
        choices: [{ text: "Row back to shore", go: "ending" }]
      },
      ending: {
        scene: "A fair contest",
        text: "The contest is finished properly, with no cheating. Pettigrew spends the night in the stocks in his expensive hat, while children throw small, wet fish at him. Deeping pays you. And when the winner is announced, a long neck rises out of the lake at the end of the jetty, and drops a huge silver fish at your feet. The judges give you the Golden Rod.",
        gain: { gp: 60, items: ["The Golden Rod"] },
        end: true
      }
    }
  },
  // -------------------------------------------------------------------
  menagerie: {
    title: "🦚 Lord Ashcombe's Menagerie",
    about: "Level 3–5: a rich lord keeps a garden of captured magical beasts. Break in at night and set them free.",
    minLevel: 3,
    start: "start",
    nodes: {
      start: {
        scene: "Ashcombe Hall",
        text: "Ashcombe Hall glitters on its hill. Behind it, a high wall hides Lord Ashcombe's private menagerie, and from behind it come a screech, a roar and a long, sad hoot. A woman in a velvet coat steps out of the shadows: Velvet Harrow, the poacher. \"I sold him half of what's in there,\" she says. \"I'd like to un-sell it.\" She hands you a slip of paper with a code on it. Then a dog barks, and a lantern swings along the wall toward you.",
        choices: [
          { text: "Climb the wall in the dark", check: "Stealth", dc: 14, pass: "inside", fail: "guards" },
          { text: "Walk through the gate: \"Party staff, sir!\"", check: "Deception", dc: 14, pass: "inside", fail: "guards" }
        ]
      },
      guards: {
        scene: "Guards!",
        text: "\"Intruders!\" A guard and his dog come running.",
        choices: [{ text: "Fight!", fight: { map: "garden-wall", monsters: [["Tough", 1], ["Mastiff", 1]] }, win: "inside" }]
      },
      inside: {
        scene: "The menagerie",
        text: "Inside: flowering trees, fountains, and iron cages. A young griffon throws itself at the bars. A hippogriff paces in a tiny circle. A black panther watches you with green eyes. Every cage has a brass plate: CAPTURED FOR LORD ASHCOMBE. You punch in Velvet's code, and every cage door swings open at once.",
        choices: [
          { text: "Throw open the back gate so they can escape", check: "Athletics", dc: 13, pass: "escape", fail: "panther" },
          { text: "Calm the frightened panther", check: "Animal Handling", dc: 14, pass: "escape", fail: "panther" }
        ]
      },
      escape: {
        scene: "Free",
        text: "The creatures pour out into the night: the young griffon leaps into the sky screeching with joy, the hippogriff gallops for the hills, and the panther slips into the dark like smoke. In the commotion, lights come on all over the hall.",
        choices: [{ text: "Go to the hall", go: "hall" }]
      },
      panther: {
        scene: "Frightened",
        text: "The panther, too frightened to tell friend from foe, leaps at you!",
        choices: [{ text: "Hold it off (gently)", fight: { map: "menagerie-cages", monsters: [["Panther", 1]] }, win: "escape" }]
      },
      hall: {
        scene: "Lord Ashcombe",
        text: "In the great hall, among stuffed animals and portraits of himself, stands Lord Ashcombe in a silk dressing gown. \"THIEVES! Do you know what those animals COST me?\" He blows a silver whistle, and a massive owlbear in a jewelled collar lumbers out of the shadows.",
        choices: [
          { text: "Break the owlbear's collar", check: "Athletics", dc: 14, pass: "collar", fail: "owlbear" },
          { text: "Fight the owlbear", go: "owlbear" }
        ]
      },
      collar: {
        scene: "A broken collar",
        text: "You grab the jewelled collar and snap it. The owlbear stops, blinks, shakes its huge head, and looks at Ashcombe's whistle. Then it lumbers out of the open door into the night, hooting. Ashcombe dives behind a sofa. \"I surrender! I surrender!\"",
        choices: [{ text: "Find his ledger", go: "won" }]
      },
      owlbear: {
        scene: "The owlbear",
        text: "The owlbear rears up, hooting and roaring, claws like daggers!",
        choices: [{ text: "Fight the owlbear", fight: { map: "ashcombe-hall", monsters: [["Owlbear", 1]] }, win: "won" }]
      },
      won: {
        scene: "The ledger",
        text: "Ashcombe surrenders from behind the sofa. In his study you find his ledger, listing every creature he bought and who sold it, and a strongbox of gold. Velvet Harrow is gone. So is a very valuable painting. She left a note: \"Thanks, partners.\"",
        gain: { gp: 200 },
        choices: [{ text: "Wait for the rangers", go: "ending" }]
      },
      ending: {
        scene: "Dawn",
        text: "The rangers arrive at breakfast and march Lord Ashcombe away in his dressing gown. The Rangers' Lodge pays you. Over the hills, griffons wheel in the sunrise, a young one between its parents. And somewhere in the forest, an owlbear in a broken jewelled collar finds a tree to scratch, and hoots happily for the first time in its life.",
        gain: { gp: 250, items: ["A griffon feather cloak"] },
        end: true
      }
    }
  },
  // -------------------------------------------------------------------
  bakery: {
    title: "🥐 The Kobold Bakery Raid",
    about: "Someone raids the village bakery every night. The thieves are kobolds, baking for their tiny 'dragon god'.",
    start: "start",
    nodes: {
      start: {
        scene: "Puddingstone's Bakery",
        text: "Hilda Puddingstone glares at her empty shelves. \"Every night! Last night they took a whole wedding cake. Seven layers! With little sugar swans!\" Tiny clawed footprints in the spilled flour lead to a crack under the oven. At midnight, the oven door creaks open from the inside, and a small scaly face peers out, sniffing for jam.",
        choices: [
          { text: "Hold out a bun: \"Hungry?\"", check: "Persuasion", dc: 13, pass: "nibbin", fail: "raid" },
          { text: "Pounce on the thief", go: "raid" }
        ]
      },
      raid: {
        scene: "The raid",
        text: "\"Intruders! Grab the jam!\" Two kobolds tumble out of the oven with sacks, a rat at their heels.",
        choices: [{ text: "Fight!", fight: { map: "bakery-night", monsters: [["Kobold Warrior", 1], ["Giant Rat", 1]] }, win: "tunnel" }]
      },
      nibbin: {
        scene: "Nibbin",
        text: "The kobold grabs the bun and stuffs it in his mouth. \"Nibbin is sorry,\" he mumbles. \"But the dragon god wants cake. Always cake. Nibbin shows you?\" He scuttles back into the oven tunnel and waves you after him.",
        choices: [{ text: "Follow Nibbin", go: "tunnel" }]
      },
      tunnel: {
        scene: "The crumb tunnels",
        text: "Behind the oven, a tunnel slopes into the hill. It smells of cinnamon. Chalk arrows with little cake pictures point the way, and glowing beetles crawl on the ceiling. Somewhere ahead, voices chant: \"Cake for the god! Cake for the god!\"",
        choices: [
          { text: "Watch for traps", check: "Perception", dc: 12, pass: "hall", fail: "honeypit" },
          { text: "Hurry after the chanting", go: "honeypit" }
        ]
      },
      honeypit: {
        scene: "The honey pit",
        text: "SPLOOSH. You step into a pit full of sticky honey. As you climb out, a kobold guard and a giant fire beetle come to see what's making all that noise.",
        choices: [{ text: "Fight your way out", fight: { map: "crumb-tunnels", monsters: [["Kobold Warrior", 1], ["Giant Fire Beetle", 1]] }, win: "hall" }]
      },
      hall: {
        scene: "The oven hall",
        text: "The tunnel opens into a kobold temple-kitchen. On a throne of flour sacks sits the dragon god: a cat-sized dragon, very round, wearing a jam-jar lid as a crown, eating the top of a wedding cake. \"Oh, wonderful,\" he says in a small, posh voice. \"More visitors. Have you brought cake? No? Then GUARDS!\"",
        choices: [
          { text: "\"You look bored. Want to go on an adventure?\"", check: "Persuasion", dc: 13, pass: "peace", fail: "throne" },
          { text: "Fight the guards", go: "throne" }
        ]
      },
      throne: {
        scene: "Sir Sprinkles",
        text: "Sir Sprinkles flaps into the air, tail-sting ready, and a kobold guard charges with a rolling pin!",
        choices: [{ text: "Fight!", fight: { map: "oven-hall", monsters: [["Pseudodragon", 1], ["Kobold Warrior", 1]] }, win: "peace" }]
      },
      peace: {
        scene: "A deal",
        text: "Sir Sprinkles sighs. \"Fine. Being a god is DREADFULLY dull anyway.\" The kobolds hand back everything they haven't eaten, including most of a wedding cake. Nibbin asks, very shyly, whether Mrs Puddingstone might need some helpers who are very good at working nights.",
        choices: [{ text: "Take them all back to the bakery", go: "ending" }]
      },
      ending: {
        scene: "Fresh every morning",
        text: "Hilda Puddingstone shouts for a long time. Then she hires the kobolds: they're brilliant at kneading dough. Sir Sprinkles sits on the counter in his jam-jar crown, accepting crumbs from customers like a tiny king. On the window there's a new sign: PUDDINGSTONE & KOBOLDS: DRAGON BUNS, FRESH DAILY.",
        gain: { gp: 50, items: ["The secret recipe for Dragon Buns"] },
        end: true
      }
    }
  },
  // -------------------------------------------------------------------
  labyrinth: {
    title: "🐂 The Labyrinth of Lost Things",
    about: "Level 3–5: under the town of Mislaid is a maze where every lost thing ends up. A girl's lost voice is down there.",
    minLevel: 3,
    start: "start",
    nodes: {
      start: {
        scene: "The well",
        text: "In the town of Mislaid, a girl called Pip has lost her voice: really lost it, it's gone. Granny Fennick leads you to an old well. \"Under the town is the Labyrinth of Lost Things,\" she says. \"Everything lost in Mislaid ends up there. Bring back Pip's voice.\" At the bottom of the well, a gate made of thousands of lost keys blocks the way. Beyond it, hyenas cackle and gruff voices argue over a sack of stolen spoons.",
        choices: [
          { text: "Sneak past", check: "Stealth", dc: 14, pass: "hall", fail: "gnolls" },
          { text: "Listen to what they're saying", check: "Perception", dc: 13, pass: "overheard", fail: "gnolls" }
        ]
      },
      overheard: {
        scene: "Overheard",
        text: "\"The boss says lose MORE gold tonight. Then we pick it up down here. Easy!\" So the gnolls are stealing from the town on purpose, using the labyrinth. They wander off, laughing, and you slip through the gate.",
        choices: [{ text: "Into the labyrinth", go: "hall" }]
      },
      gnolls: {
        scene: "Gnolls!",
        text: "A gnoll spots you and howls. His hyena bares its teeth.",
        choices: [{ text: "Fight!", fight: { map: "lost-gate", monsters: [["Gnoll Warrior", 1], ["Hyena", 1]] }, win: "hall" }]
      },
      hall: {
        scene: "The hall of lost things",
        text: "Corridors of left gloves, unsent letters and forgotten umbrellas lead to a vast hall piled with treasure. Very faintly, you hear a girl singing. On a high shelf is a glass bottle with a voice inside it. Between you and the shelf is a treasure chest that looks... a little too eager.",
        choices: [
          { text: "Poke the chest with a stick first", check: "Investigation", dc: 12, pass: "bottle", fail: "mimic" },
          { text: "Climb straight up to the bottle", go: "mimic" }
        ]
      },
      mimic: {
        scene: "Teeth!",
        text: "The chest opens its lid, and it has teeth. A LOT of teeth.",
        choices: [{ text: "Fight the mimic", fight: { map: "lost-hall", monsters: [["Mimic", 1]] }, win: "bottle" }]
      },
      bottle: {
        scene: "Pip's voice",
        text: "You climb the shelf and take the bottle: inside, a tiny voice sings. And you find something you lost long ago, lying right beside it. Then, from the heart of the maze, comes a deep, sad rumble.",
        choices: [{ text: "Go to the heart of the maze", go: "heart" }]
      },
      heart: {
        scene: "Mossback",
        text: "In a garden of lost flowers under lost stars sits a huge minotaur, sewing the ear back on a lost teddy bear. \"More thieves,\" he rumbles sadly. \"Everything here is LOST. Lost things are mine to keep safe.\" He puts the bear down very gently, and picks up an axe.",
        choices: [
          { text: "\"We're not thieves. The gnolls are.\"", check: "Persuasion", dc: 15, pass: "friend", fail: "fight" },
          { text: "Sing to him", check: "Performance", dc: 14, pass: "friend", fail: "fight" }
        ]
      },
      fight: {
        scene: "The keeper",
        text: "Mossback charges, horns lowered!",
        choices: [{ text: "Fight Mossback", fight: { map: "maze-heart", monsters: [["Minotaur of Baphomet", 1]] }, win: "friend" }]
      },
      friend: {
        scene: "A friend",
        text: "Mossback stops. He sits down heavily among the flowers. \"Nobody ever comes down here to visit,\" he says. \"Only to take.\" He lets you keep Pip's voice, gives you the gnolls' stolen hoard to return to the town, and asks, very quietly, if you'll come back one day.",
        gain: { gp: 150 },
        choices: [{ text: "Promise to visit, and climb back up", go: "ending" }]
      },
      ending: {
        scene: "Pip sings",
        text: "The whole town is waiting at the well. You uncork the bottle, and Pip's voice flies out, finds her, and she SINGS: the best song the spring fair has ever heard. The council pays you. And under the town, on quiet evenings, you can hear a minotaur humming along.",
        gain: { gp: 300, items: ["Something you lost long ago"] },
        end: true
      }
    }
  },
  // -------------------------------------------------------------------
  frogwedding: {
    title: "🐸 The Frog Wizard's Wedding",
    about: "A wizard turned himself into a frog by mistake, and now the Toad Queen wants to marry him. Rescue the groom!",
    start: "start",
    nodes: {
      start: {
        scene: "Reedmere",
        text: "Tobias, the village wizard's nervous apprentice, wrings his hands. \"Master Barnaby sneezed in the middle of a frog spell. Now he's a frog! He hopped into the marsh, and the Toad Queen has fallen in love with him. The wedding is at SUNSET!\" He hands you a soggy map and a jar labelled EMERGENCY FLIES.",
        choices: [
          { text: "Find the dry path through the marsh", check: "Survival", dc: 12, pass: "court", fail: "frog" },
          { text: "Wade straight in", go: "frog" }
        ]
      },
      frog: {
        scene: "The marsh",
        text: "SQUELCH. The reeds part and a frog the size of a pony looks at you, licks its own eyeball, and leaps!",
        choices: [
          { text: "Throw it the jar of flies", check: "Animal Handling", dc: 11, pass: "court", fail: "frogfight" },
          { text: "Fight it", go: "frogfight" }
        ]
      },
      frogfight: {
        scene: "Giant frog!",
        text: "The giant frog's tongue shoots out like a rope!",
        choices: [{ text: "Fight!", fight: { map: "marsh-path", monsters: [["Giant Frog", 1]] }, win: "court" }]
      },
      court: {
        scene: "The Toad Court",
        text: "On a mossy island, frogs practise a wedding song (\"CROAK, croak, CROAK\"). A toad as big as a cart guards a tiny reed cage. Inside sits a small green frog in a pointy hat. \"OH THANK GOODNESS,\" he squeaks. \"She wants me to wear a VEIL!\"",
        choices: [
          { text: "Sneak to the cage", check: "Stealth", dc: 13, pass: "freed", fail: "bodyguard" },
          { text: "Ask the bodyguard nicely", check: "Persuasion", dc: 14, pass: "freed", fail: "bodyguard" }
        ]
      },
      bodyguard: {
        scene: "The bodyguard",
        text: "The giant toad lumbers off its rowing-boat throne and opens its enormous mouth!",
        choices: [{ text: "Fight the bodyguard", fight: { map: "toad-court", monsters: [["Giant Toad", 1]] }, win: "freed" }]
      },
      freed: {
        scene: "Barnaby",
        text: "Barnaby hops onto your shoulder. \"My wand! I need my wand to turn back! The Queen is wearing it as a HAIRPIN!\" Across the marsh, the Lily Chapel glows pink and gold. The sun is setting.",
        choices: [{ text: "Hurry to the wedding", go: "chapel" }]
      },
      chapel: {
        scene: "The Lily Chapel",
        text: "On a lily pad as big as a table sits Queen Glorb: a toad the size of a carriage, crowned with water lilies, Barnaby's wand in her hair. \"WHO DARES INTERRUPT MY WEDDING?\" Her crocodile ring-bearer slides into the water.",
        choices: [
          { text: "\"He doesn't love you, Your Majesty. But someone here does.\"", check: "Persuasion", dc: 14, pass: "wand", fail: "queenfight" },
          { text: "Snatch the wand from her hair", check: "Sleight of Hand", dc: 13, pass: "wand", fail: "queenfight" }
        ]
      },
      queenfight: {
        scene: "Get them!",
        text: "\"GUARDS! CROCODILE! GET THEM!\" The crocodile surges out of the pond!",
        choices: [{ text: "Fight the crocodile", fight: { map: "lily-chapel", monsters: [["Crocodile", 1]] }, win: "wand" }]
      },
      wand: {
        scene: "POP!",
        text: "Barnaby grabs his wand in his little frog mouth and waves it. With a POP and a puff of green smoke, he's a man again: soaking wet, very small hat, smelling strongly of pond. Queen Glorb sniffs sadly. But at the back of the chapel, a shy old toad called Bertram has been gazing at her all evening.",
        choices: [{ text: "Introduce the Queen to Bertram", go: "ending" }]
      },
      ending: {
        scene: "A happy wedding",
        text: "The wedding goes ahead after all, with a different groom, a happy queen, and the whole marsh croaking along. Back in Reedmere, Barnaby pays you from his savings and gives you a potion. \"And if you ever need a frog spell,\" he says, \"please don't ask me.\"",
        gain: { gp: 50, items: ["Potion of Healing", "A wedding invitation from the Toad Queen"] },
        end: true
      }
    }
  },
  // -------------------------------------------------------------------
  rider: {
    title: "🎃 The Headless Rider of Hollow Lane",
    about: "Level 3–5: every autumn night a headless knight gallops down Hollow Lane, searching for something.",
    minLevel: 3,
    start: "start",
    nodes: {
      start: {
        scene: "Hollow Lane",
        text: "Mayor Ophelia Crumb pays you to get rid of \"that dreadful ghost\" before the harvest festival. At midnight you wait in Hollow Lane, between tall hedges and grinning pumpkins. Hoofbeats come, faster and faster, and skeletons climb out of the ditches, swords in their bony hands.",
        choices: [
          { text: "Hide in the hedge", check: "Stealth", dc: 14, pass: "whisper", fail: "skeletons" },
          { text: "Stand your ground", go: "skeletons" }
        ]
      },
      skeletons: {
        scene: "The rider's soldiers",
        text: "The skeletons rattle toward you, and a bony horse follows them!",
        choices: [{ text: "Fight!", fight: { map: "hollow-lane", monsters: [["Skeleton", 2], ["Warhorse Skeleton", 1]] }, win: "whisper" }]
      },
      whisper: {
        scene: "Where is it?",
        text: "The headless rider gallops past in a gust of cold wind. As he goes, you hear a whisper from nowhere: \"Where... is... it...\" He rides up the hill, to the old churchyard.",
        choices: [{ text: "Follow him to the churchyard", go: "churchyard" }]
      },
      churchyard: {
        scene: "The old churchyard",
        text: "Mist curls between leaning gravestones. The oldest grave has been dug open from the inside. Its stone has no name, only words on the back. As you kneel to read them, grey hands push up through the soil around you.",
        choices: [
          { text: "Read the words quickly", check: "Investigation", dc: 12, pass: "clue", fail: "ghouls" },
          { text: "Back away and fight", go: "ghouls" }
        ]
      },
      ghouls: {
        scene: "Hungry things",
        text: "A ghast and a ghoul claw their way out of the graves!",
        choices: [{ text: "Fight!", fight: { map: "old-churchyard", monsters: [["Ghast", 1], ["Ghoul", 1]] }, win: "clue" }]
      },
      clue: {
        scene: "A clue",
        text: "\"What is taken in the dark must be returned in the dark.\" Inside the church, an old record book says Sir Aldric Thorne never came home from the war, and that same year, the Crumb family suddenly became rich.",
        choices: [{ text: "Visit the Crumb house", go: "house" }]
      },
      house: {
        scene: "The stone pumpkin",
        text: "In the Crumb house, a carved stone pumpkin sits on the mantelpiece. It has never been moved. You lift its lid: inside is an old skull. Mayor Ophelia goes white. Then every candle in the house goes out, and outside, in the moonlit pumpkin field, a skeleton horse rears up with a headless knight on its back.",
        choices: [
          { text: "Hold out the skull and explain", check: "Persuasion", dc: 15, pass: "rest", fail: "fight" },
          { text: "Run to him and put it on his shoulders", check: "Athletics", dc: 14, pass: "rest", fail: "fight" }
        ]
      },
      fight: {
        scene: "The Headless Rider",
        text: "Sir Aldric raises his sword and charges, his bony horse's hooves thundering!",
        choices: [{ text: "Fight the Headless Rider", fight: { map: "pumpkin-field", monsters: [["Wight", 1], ["Warhorse Skeleton", 1]] }, win: "rest" }]
      },
      rest: {
        scene: "His head",
        text: "Sir Aldric lifts his head onto his shoulders, and for the first time in two hundred years, he can see. He looks at the village and smiles. He lays his sword at your feet, bows, and rides toward the churchyard, fading as he goes, until there's nothing but hoofbeats, slower and slower, and then silence.",
        choices: [{ text: "Go back to the mayor", go: "ending" }]
      },
      ending: {
        scene: "The harvest festival",
        text: "Mayor Ophelia pays you, and gives the rest of the Crumb fortune to the village's poor, as Sir Aldric meant all along. At the harvest festival, the village carves a new pumpkin: a knight with a head, and a smile.",
        gain: { gp: 250, items: ["Sir Aldric's sword (+1 longsword)"] },
        end: true
      }
    }
  },
  // -------------------------------------------------------------------
  frostgiant: {
    title: "❄️ The Frost Giant's Prisoner",
    about: "Level 6–8: a frost giant jarl has chained a young silver dragon in his ice hall, to make winter last forever.",
    minLevel: 6,
    start: "start",
    nodes: {
      start: {
        scene: "Brightwater",
        text: "Winter hasn't ended in the valley of Brightwater for a whole year. Old Maren, the valley's herald, points to Frostfang Peak. \"Jarl Hrimgar, the frost giant, has chained a young silver dragon up there. Her power keeps the storms raging. Please. Bring back the spring.\" The climb takes all day, through ice and screaming wind.",
        choices: [
          { text: "Climb the ice cliff", check: "Athletics", dc: 15, pass: "pass", fail: "avalanche" },
          { text: "Find a safer path through the blizzard", check: "Survival", dc: 14, pass: "pass", fail: "avalanche" }
        ]
      },
      avalanche: {
        scene: "Avalanche!",
        text: "With a roar, half the mountainside slides toward you. You dive aside just in time, battered and frozen, but alive. The way up is still open.",
        choices: [{ text: "Keep climbing", go: "pass" }]
      },
      pass: {
        scene: "The icy pass",
        text: "In a pass between walls of blue ice, the wind starts to whisper: \"Turn back.\" Then huge white wolves step out of the blizzard, frost steaming from their jaws. \"The jarl's mountain,\" growls their leader. \"The jarl's dinner.\"",
        choices: [
          { text: "Stare down the pack leader", check: "Intimidation", dc: 17, pass: "gate", fail: "wolves" },
          { text: "Fight!", go: "wolves" }
        ]
      },
      wolves: {
        scene: "Winter wolves",
        text: "The winter wolves breathe freezing cold and leap!",
        choices: [{ text: "Fight the winter wolves", fight: { map: "icy-pass", monsters: [["Winter Wolf", 2]] }, win: "gate" }]
      },
      gate: {
        scene: "The ice gate",
        text: "Near the summit, the storm stops. Hrimgar's hall rises ahead, with a gate a hundred feet high. In front of it, a two-headed giant is arguing with itself about whose turn it is to sleep.",
        choices: [
          { text: "\"Gifts for the jarl!\"", check: "Deception", dc: 16, pass: "hall", fail: "ettin" },
          { text: "Sneak past while they argue", check: "Stealth", dc: 16, pass: "hall", fail: "ettin" }
        ]
      },
      ettin: {
        scene: "The ettin",
        text: "Both heads stop arguing at once. \"INTRUDERS!\" they bellow together, and raise two huge clubs.",
        choices: [{ text: "Fight the ettin", fight: { map: "ice-gate", monsters: [["Ettin", 1]] }, win: "hall" }]
      },
      hall: {
        scene: "Jarl Hrimgar",
        text: "The great hall is a cathedral of ice. At the far end, a young silver dragon lies coiled in glowing chains, tied to a pulsing rune-stone. On a throne of ice sits Jarl Hrimgar, twenty feet tall, an axe across his knees. \"Little people,\" he rumbles. \"You climbed all this way to die somewhere beautiful.\"",
        choices: [
          { text: "Break the rune-stone first", check: "Athletics", dc: 17, pass: "freed", fail: "jarl" },
          { text: "Challenge the jarl", go: "jarl" }
        ]
      },
      freed: {
        scene: "Aurelith",
        text: "The rune-stone cracks and shatters. The chains fall away like breaking glass, and the silver dragon rises, eyes blazing. She breathes a storm of cold at the jarl, who staggers back with a roar. \"Now,\" she says. \"Together.\"",
        choices: [{ text: "Fight beside the dragon", fight: { map: "jarl-hall", monsters: [["Frost Giant", 1]] }, win: "ending" }]
      },
      jarl: {
        scene: "The jarl's axe",
        text: "Hrimgar rises from his throne, and the whole hall shakes. His axe comes down like an avalanche!",
        choices: [{ text: "Fight Jarl Hrimgar", fight: { map: "jarl-hall", monsters: [["Frost Giant", 1], ["Winter Wolf", 1]] }, win: "chains" }]
      },
      chains: {
        scene: "The chains",
        text: "The jarl falls with a crash that cracks the floor. You smash the rune-stone, and the dragon's chains fall away like breaking glass.",
        choices: [{ text: "Help the dragon up", go: "ending" }]
      },
      ending: {
        scene: "Spring",
        text: "Aurelith shakes the frost from her wings, shining like the moon on snow, and breathes in deeply. The storm clouds break apart. When you climb down the next morning, the sun is shining on Brightwater for the first time in a year. The river cracks and flows. And high above, a silver dragon circles three times, and flies away into a blue spring sky.",
        gain: { gp: 800, items: ["A silver dragon scale", "Aurelith's promise of help, once"] },
        end: true
      }
    }
  },
  // -------------------------------------------------------------------
  gallery: {
    title: "🗿 The Medusa's Gallery",
    about: "Level 6–8: famous adventurers keep vanishing, and new statues keep appearing in Lady Sythera's gallery.",
    minLevel: 6,
    start: "start",
    nodes: {
      start: {
        scene: "The private viewing",
        text: "Seven famous heroes have vanished this year. The last, Captain Elara Dunmore, had an invitation to Lady Sythera's gallery the night she disappeared. Her brother Rowan has stolen you an invitation to tonight's private viewing. The gallery glitters with rich guests and the most lifelike statues in the world: every one wearing the same look of complete surprise.",
        choices: [
          { text: "Study the statues closely", check: "Investigation", dc: 14, pass: "clue", fail: "tour" },
          { text: "Charm a nervous servant", check: "Persuasion", dc: 15, pass: "clue", fail: "tour" }
        ]
      },
      clue: {
        scene: "A clue",
        text: "Each statue has a brass plate with a name and a date: the missing heroes. The newest says \"Captain Elara Dunmore\". And her stone eyes follow you. A shaking servant whispers: \"There's a cure in the vault. Downstairs. Please, hurry.\"",
        choices: [{ text: "Slip downstairs to the vault", go: "vault" }]
      },
      tour: {
        scene: "A private tour",
        text: "A tall woman in a silver veil appears at your shoulder. \"You seem SO interested in my statues,\" purrs Lady Sythera. \"Let me give you a private tour of my garden.\" In the garden, the stone gargoyles on the walls turn their heads.",
        choices: [{ text: "Fight the gargoyles", fight: { map: "sculpture-garden", monsters: [["Gargoyle", 2]] }, win: "vault" }]
      },
      vault: {
        scene: "The vault",
        text: "Behind three locked doors, Sythera's vault: jars of glittering powder, carving tools, and a silver flask labelled STONE TO FLESH. A huge armoured guardian stands in the middle, Sythera's amulet around its neck. Its eyes glow blue.",
        choices: [
          { text: "Snatch the amulet from its neck", check: "Sleight of Hand", dc: 17, pass: "antidote", fail: "guardian" },
          { text: "Fight the guardian", go: "guardian" }
        ]
      },
      guardian: {
        scene: "The guardian",
        text: "The guardian raises an enormous fist and steps forward, shaking the floor!",
        choices: [{ text: "Fight the guardian", fight: { map: "gallery-vault", monsters: [["Shield Guardian", 1]] }, win: "antidote" }]
      },
      antidote: {
        scene: "Stone to flesh",
        text: "You grab the silver flask. Upstairs, the guests are gone. In the dark gallery, one candle burns, held by Lady Sythera in front of Elara's statue. \"I keep them safe,\" she says. \"I keep them FOREVER.\" Under her veil, something hisses. She lifts it.",
        choices: [
          { text: "Pour the antidote on Elara, now!", check: "Acrobatics", dc: 15, pass: "elara", fail: "medusa" },
          { text: "Look away and fight", go: "medusa" }
        ]
      },
      elara: {
        scene: "Elara wakes",
        text: "The antidote splashes over the statue, and Captain Elara Dunmore gasps back to life. She looks straight at Sythera, unafraid. \"You poor, lonely thing,\" she says. The medusa freezes. Then she pulls down her veil, sinks to the floor and weeps. She surrenders.",
        choices: [{ text: "Free the other heroes", go: "ending" }]
      },
      medusa: {
        scene: "Lady Sythera",
        text: "Snakes writhe and hiss where her hair should be, and her eyes blaze. You look away, and fight half-blind!",
        choices: [{ text: "Fight the medusa", fight: { map: "grand-gallery", monsters: [["Medusa", 1]] }, win: "ending" }]
      },
      ending: {
        scene: "Seven heroes",
        text: "With the antidote recipe from the vault, a temple restores every statue. One by one, seven famous heroes take a shuddering breath and come back to life. Rowan hugs Elara so hard they both fall over. By morning, all of Goldmere is talking about you, and seven heroes want to buy you a drink.",
        gain: { gp: 1000, items: ["A favour from seven famous heroes"] },
        end: true
      }
    }
  },
  // -------------------------------------------------------------------
  greendragon: {
    title: "🐲 The Green Dragon's Bargain",
    about: "Level 6–8: a young green dragon takes one child a year from the town of Thornbury. This year, refuse.",
    minLevel: 6,
    start: "start",
    nodes: {
      start: {
        scene: "Thornbury",
        text: "Every year, the town of Thornbury sends one child into the Elderwood to serve the green dragon Verdaxis for a year. They all come back pale and silent, remembering nothing. This year the chosen child is Wren, the mayor's daughter. \"End it,\" begs the mayor. \"Please.\" Wren walks beside you into the forest, holding a lantern. The trees are grey and rotting, and the air tastes of decay.",
        choices: [
          { text: "Find the old elf path", check: "Survival", dc: 14, pass: "bridge", fail: "mound" },
          { text: "Push straight through the rot", go: "mound" }
        ]
      },
      mound: {
        scene: "The rot rises",
        text: "A heap of rotting leaves in the path rises up, taller than a man, and lurches toward Wren!",
        choices: [{ text: "Protect Wren!", fight: { map: "rotting-wood", monsters: [["Shambling Mound", 1]] }, win: "bridge" }]
      },
      bridge: {
        scene: "The troll bridge",
        text: "A mossy bridge crosses a black river. A huge green troll heaves itself up onto it. \"The dragon says no one crosses,\" it grins. \"The dragon pays Grubnose in sheep. You're better than sheep.\"",
        choices: [
          { text: "Offer Grubnose a better deal", check: "Persuasion", dc: 16, pass: "glade", fail: "troll" },
          { text: "Swim the black river", check: "Athletics", dc: 16, pass: "glade", fail: "troll" }
        ]
      },
      troll: {
        scene: "Grubnose",
        text: "\"DINNER!\" Grubnose lunges. (Remember: trolls heal, unless you use fire or acid.)",
        choices: [{ text: "Fight the troll", fight: { map: "troll-bridge", monsters: [["Troll", 1]] }, win: "glade" }]
      },
      glade: {
        scene: "Verdaxis",
        text: "At the heart of the wood is a dead glade. Coiled around a dead tree as wide as a house lies a dragon with emerald scales and eyes like poisoned honey. \"The new page,\" smiles Verdaxis. \"And friends. Shall we TALK? I'm very, very reasonable.\" Inside the hollow tree, dozens of tiny lights flicker: the children's stolen dreams.",
        choices: [
          { text: "Smash the dead tree to free the dreams", check: "Athletics", dc: 16, pass: "weakened", fail: "dragon" },
          { text: "Lie: \"A bigger dragon is coming for your forest\"", check: "Deception", dc: 20, pass: "flees", fail: "dragon" }
        ]
      },
      weakened: {
        scene: "The dreams go home",
        text: "The dead tree splits open and a hundred tiny lights float up like fireflies, drifting toward Thornbury. Verdaxis SHRIEKS: half her power just flew away. She lunges at you, weaker but furious!",
        choices: [{ text: "Fight the weakened dragon", fight: { map: "dragon-glade", monsters: [["Young Green Dragon", 1]] }, win: "ending" }]
      },
      dragon: {
        scene: "Poison breath",
        text: "\"How DISAPPOINTING.\" Verdaxis rears up and breathes a cloud of green poison across the glade!",
        choices: [{ text: "Fight Verdaxis", fight: { map: "dragon-glade", monsters: [["Young Green Dragon", 1]] }, win: "freedreams" }]
      },
      freedreams: {
        scene: "The dead tree",
        text: "Verdaxis flees, bleeding, into the dark. You break open the dead tree, and a hundred tiny lights float up like fireflies, drifting home toward Thornbury.",
        choices: [{ text: "Take Wren home", go: "ending" }]
      },
      flees: {
        scene: "A bigger dragon",
        text: "Verdaxis's eyes narrow. She sniffs the air, nervous. \"How big?\" You describe it. In great detail. She takes off without another word and is never seen in the Elderwood again. You break open the dead tree, and the children's dreams float home like fireflies.",
        choices: [{ text: "Take Wren home", go: "ending" }]
      },
      ending: {
        scene: "Dreams come home",
        text: "That night in Thornbury, ten young people who came back from the forest pale and silent wake up remembering their dreams, and laugh for the first time in years. The town pays you everything it saved. And in the Elderwood, a single green leaf unfolds on the oldest oak.",
        gain: { gp: 1200, items: ["A healing berry seed from the forest's dryad"] },
        end: true
      }
    }
  },
  // -------------------------------------------------------------------
  reddragon: {
    title: "🌋 The Red Dragon's Return",
    about: "Level 9–12: a red dragon has woken in the volcano above Emberfall and demands the city's gold, or it burns.",
    minLevel: 9,
    start: "start",
    nodes: {
      start: {
        scene: "Emberfall",
        text: "Burning letters are carved into Emberfall's city gate: \"Every coin in the city, by the next full moon. Or I finish what I started.\" Three hundred years ago, the red dragon Ignivra burned this city. Now an earthquake has cracked the rune-stones that sealed her in Mount Cinder. An old dwarf, Brann Ashbeard, knows a lava tube into the mountain. \"Bring back my grandfather's axe from the giant's forge,\" he says, \"and I'll show you the way.\"",
        choices: [
          { text: "Study the old wizard's notes first", check: "Arcana", dc: 16, pass: "notes", fail: "slopes" },
          { text: "Set off at once", go: "slopes" }
        ]
      },
      notes: {
        scene: "The wizard's notes",
        text: "In the dusty archive you find it: the rune-stones can be repaired at the dragon's lair. If the seal closes while Ignivra is inside, she sleeps for another hundred years.",
        choices: [{ text: "Climb the mountain", go: "slopes" }]
      },
      slopes: {
        scene: "The ash slopes",
        text: "Mount Cinder smokes against a red sky. At the mouth of the lava tube, Brann holds up a hand. Out of the smoke comes howling, and hounds of black fur and red fire bound over the ridge.",
        choices: [
          { text: "Slip into the lava tube unseen", check: "Stealth", dc: 17, pass: "forge", fail: "hounds" },
          { text: "Fight!", go: "hounds" }
        ]
      },
      hounds: {
        scene: "Hell hounds",
        text: "The hell hounds open their jaws, and fire pours out!",
        choices: [{ text: "Fight the hell hounds", fight: { map: "ash-slopes", monsters: [["Hell Hound", 2]] }, win: "forge" }]
      },
      forge: {
        scene: "The fire giant's forge",
        text: "Inside the mountain, a forge the size of a castle stands over a river of lava. A fire giant with flaming hair looks up from an anvil as big as a house. \"Dragonslayers,\" smiles Surtha Coalheart. \"Ignivra promised me your armour.\" On the wall behind her hangs an old dwarven axe.",
        choices: [
          { text: "\"She'll burn your forge the moment she doesn't need you.\"", check: "Persuasion", dc: 19, pass: "ally", fail: "giant" },
          { text: "Fight the giant", go: "giant" }
        ]
      },
      giant: {
        scene: "Surtha Coalheart",
        text: "Surtha lifts a hammer glowing red-hot and swings it like a falling tower!",
        choices: [{ text: "Fight the fire giant", fight: { map: "giant-forge", monsters: [["Fire Giant", 1]] }, win: "axe" }]
      },
      ally: {
        scene: "An unlikely ally",
        text: "Surtha's hammer stops in mid-air. She looks up at the ceiling, toward the crater, for a long moment. Then she takes Brann's axe off the wall and hands it to you. \"Go. I never saw you.\"",
        choices: [{ text: "Climb to the crater", go: "caldera" }]
      },
      axe: {
        scene: "The axe",
        text: "Surtha falls with a crash that shakes the forge. You take Brann's grandfather's axe from the wall, still warm.",
        choices: [{ text: "Climb to the crater", go: "caldera" }]
      },
      caldera: {
        scene: "Ignivra",
        text: "In the crater, a lava lake surrounds an island of melted gold, ringed by six cracked rune-stones glowing faintly blue. On the gold lies a dragon the colour of fresh blood. One yellow eye opens. \"Heroes. How sweet. The last ones are in my hoard now.\"",
        choices: [
          { text: "Repair the rune-stones while she talks", check: "Arcana", dc: 17, pass: "sealed", fail: "dragon" },
          { text: "Flatter her, then strike", check: "Persuasion", dc: 18, pass: "dragon", fail: "dragon" }
        ]
      },
      dragon: {
        scene: "Fire!",
        text: "Ignivra rises, wings spread across the crater, and breathes a river of fire!",
        choices: [{ text: "Fight Ignivra", fight: { map: "dragon-caldera", monsters: [["Young Red Dragon", 1]] }, win: "ending" }]
      },
      sealed: {
        scene: "The seal",
        text: "One by one the rune-stones flare bright blue. Ignivra realises too late, and lunges, but the last stone glows and the seal closes. Her eyes droop. \"No... not... again...\" She curls up on her gold and falls into a hundred-year sleep.",
        choices: [{ text: "Take what you can carry, quietly", go: "ending" }]
      },
      ending: {
        scene: "Dragonslayers",
        text: "You climb down Mount Cinder at dawn, carrying more gold than you can lift. Every bell in Emberfall is ringing. Brann Ashbeard walks at the front of the crowd with his grandfather's axe on his shoulder, tears in his beard. That night, they carve your names on the city gate, right where the dragon's burning letters used to be.",
        gain: { gp: 5000, items: ["A dragon-scale shield", "The title: Dragonslayer of Emberfall"] },
        end: true
      }
    }
  },
  // -------------------------------------------------------------------
  cloudcastle: {
    title: "☁️ The Cloud Giant's Castle",
    about: "Level 9–12: a cloud giant's floating castle is stealing all the rain from the city below.",
    minLevel: 9,
    start: "start",
    nodes: {
      start: {
        scene: "Highmarsh",
        text: "It hasn't rained in Highmarsh for three months. Above the city floats a castle on a cloud, and every storm that comes near is sucked into its glowing towers and vanishes. The guilds will pay a fortune to whoever brings the rain back. In the forest, the druids are said to be hiding something that fell from the sky.",
        choices: [
          { text: "Find the druids' hidden grove first", check: "Survival", dc: 17, pass: "druids", fail: "climb" },
          { text: "Go straight up to the castle", go: "climb" }
        ]
      },
      druids: {
        scene: "The fallen giant",
        text: "In the druids' grove you find a young giant girl, the size of a house, weaving flower crowns. \"I'm Stratia,\" she whispers. \"I fell from my father's castle chasing a lightning bird. I've been too ashamed to go home.\" She gives you her silver bracelet. \"Show him this.\"",
        gain: { items: ["Stratia's silver bracelet"] },
        choices: [{ text: "Climb to the castle", go: "climb" }]
      },
      climb: {
        scene: "The sky road",
        text: "A mile up, a road of solid cloud spirals toward a castle of white towers. A shadow falls across you: wyverns, circling, stingers like spears.",
        choices: [
          { text: "Hide in a passing cloud", check: "Stealth", dc: 17, pass: "gate", fail: "wyverns" },
          { text: "Fight on the cloud's edge", go: "wyverns" }
        ]
      },
      wyverns: {
        scene: "Wyverns!",
        text: "The wyverns dive, stingers first! Don't get pushed off the edge.",
        choices: [{ text: "Fight the wyverns", fight: { map: "sky-road", monsters: [["Wyvern", 2]] }, win: "gate" }]
      },
      gate: {
        scene: "The castle gate",
        text: "The marble gate is forty feet tall, carved with a giant family holding hands. Hundreds of glass jars line the walls, each holding a raging storm, each labelled \"Not her.\" A stone giant steps down from its stand, eyes glowing.",
        choices: [
          { text: "Smash a storm jar over the golem", check: "Athletics", dc: 16, pass: "hall", fail: "golem" },
          { text: "Fight the stone golem", go: "golem" }
        ]
      },
      golem: {
        scene: "The stone guardian",
        text: "The golem raises a fist like a boulder and swings!",
        choices: [{ text: "Fight the golem", fight: { map: "castle-gate", monsters: [["Stone Golem", 1]] }, win: "hall" }]
      },
      hall: {
        scene: "Lord Nimbaron",
        text: "In a hall open to the sky, a machine of silver pipes pulls a storm down from the horizon. A tired giant with silver hair stands at its lever. \"Come to take my storms? One of them has my daughter in it. One of them MUST.\" Lightning flashes in his eyes.",
        choices: [
          { text: "Show him Stratia's bracelet", check: "Persuasion", dc: 12, pass: "reunion", fail: "giant" },
          { text: "Throw the machine's lever the other way", check: "Athletics", dc: 20, pass: "reunion", fail: "giant" }
        ]
      },
      giant: {
        scene: "The storm lord",
        text: "\"THIEVES!\" Nimbaron raises his hands and the storm comes down into the hall with him!",
        choices: [{ text: "Fight the cloud giant", fight: { map: "storm-hall", monsters: [["Cloud Giant", 1]] }, win: "reunion" }]
      },
      reunion: {
        scene: "Alive",
        text: "Nimbaron stops. You tell him: Stratia is alive, in the forest below, too ashamed to come home. The great giant sinks to his knees and weeps. Then he pulls the lever, and every jar in the castle cracks open.",
        choices: [{ text: "Watch the storms go home", go: "ending" }]
      },
      ending: {
        scene: "Rain",
        text: "The sky over Highmarsh turns black and rumbles and then, wonderfully, RAINS. People run into the streets laughing, soaked to the skin. At the edge of the forest, a young giant girl waves up at the castle in the sky. A great silver figure leans over the edge of the cloud, and waves back.",
        gain: { gp: 4000, items: ["Cloud-walking boots"] },
        end: true
      }
    }
  },
  // -------------------------------------------------------------------
  vampire: {
    title: "🧛 The Vampire Count of Ravenmoor",
    about: "Level 9–12: a vampire has woken in his castle, and every night in Ravenmoor is longer than the last.",
    minLevel: 9,
    start: "start",
    nodes: {
      start: {
        scene: "Ravenmoor",
        text: "In Ravenmoor, the sun rises later and sets earlier every day. Count Malachai, the vampire a priestess sealed in his coffin two hundred years ago, is awake: a treasure hunter stole the golden holy symbol that kept him asleep. \"Find it,\" begs Mother Grizel, the village elder. \"The thief, Pell, is hiding in the church.\" As the sun sinks, howling rises from the moor.",
        choices: [
          { text: "Run to the church before the wolves", check: "Athletics", dc: 15, pass: "pell", fail: "werewolves" },
          { text: "Stand on the green and face them", go: "werewolves" }
        ]
      },
      werewolves: {
        scene: "The pack",
        text: "Shapes cross the village green on two legs, then four, eyes glowing yellow: the Count's werewolves!",
        choices: [{ text: "Fight the werewolves", fight: { map: "raven-village", monsters: [["Werewolf", 2]] }, win: "pell" }]
      },
      pell: {
        scene: "Pell",
        text: "In the church, a nervous man hides behind the altar. \"I'm sorry! It was GOLD! I sold it to a jeweller in Ashby!\" A day's hard ride later, the jeweller hands back Sister Aveline's holy symbol, glowing faintly in your hands. In her old diary you read: \"His heart is in his coffin. Destroy it in sunlight, and he can never rise again.\"",
        gain: { items: ["Sister Aveline's holy symbol"] },
        choices: [{ text: "Climb to the castle", go: "crypt" }]
      },
      crypt: {
        scene: "The crypt",
        text: "The castle doors open by themselves. Down in the crypt, among rows of cracked coffins, stands the Count's own: black and silver, empty. A cold wind blows, and pale figures drift up through the floor.",
        choices: [
          { text: "Bless the Count's coffin with the holy symbol", check: "Religion", dc: 15, pass: "blessed", fail: "wraiths" },
          { text: "Fight the guardians", go: "wraiths" }
        ]
      },
      wraiths: {
        scene: "The crypt's guardians",
        text: "Wraiths and pale vampire servants rise from the dark!",
        choices: [{ text: "Fight!", fight: { map: "castle-crypt", monsters: [["Wraith", 1], ["Vampire Spawn", 1]] }, win: "blessed" }]
      },
      blessed: {
        scene: "No rest for him",
        text: "The holy symbol blazes as it touches the coffin, and the wood smokes. Somewhere far above, a scream echoes through the castle. The Count can't rest in his coffin any more.",
        choices: [{ text: "Climb to the throne room", go: "throne" }]
      },
      throne: {
        scene: "Count Malachai",
        text: "At the top of the tower, tall windows look out over a starless valley. On a throne carved with ravens sits a pale, handsome man with eyes like red coals. \"Guests,\" smiles Count Malachai. \"It's been two hundred years since anyone came to dinner. Please. Stay.\" The doors slam shut behind you.",
        choices: [
          { text: "Keep him talking while you edge toward the windows", check: "Deception", dc: 18, pass: "dawn", fail: "count" },
          { text: "Hold up the holy symbol and attack", go: "count" }
        ]
      },
      count: {
        scene: "The Count",
        text: "Malachai moves faster than you can see, and his laughter fills the room!",
        choices: [{ text: "Fight Count Malachai", fight: { map: "throne-of-night", monsters: [["Vampire Spawn", 2]] }, win: "dawn" }]
      },
      dawn: {
        scene: "Dawn",
        text: "You smash the tall windows. The Count's spell breaks, and the first light of dawn pours into the tower. Malachai screams, and burns, and is gone: nothing left but a scattering of grey ash on the velvet throne.",
        choices: [{ text: "Walk down into the sunrise", go: "ending" }]
      },
      ending: {
        scene: "Morning",
        text: "The sun rises over Ravenmoor at a quarter past six, exactly when it should. Shutters open. People step out blinking into the sunshine as if they've never seen it before. Two bitten villagers wake up feeling perfectly well. And at the edge of the moor, a pack of ordinary grey wolves trots off into the trees, and never comes back.",
        gain: { gp: 3000, items: ["The Count's velvet cloak"] },
        end: true
      }
    }
  },
  // -------------------------------------------------------------------
  cathedral: {
    title: "🌊 The Drowned Cathedral",
    about: "Level 6–8: the lowest tide in a hundred years reveals a sunken cathedral, and something inside is ringing the bell.",
    minLevel: 6,
    clock: { max: 3, label: "Hours of low tide used", full: "The tide is coming back!" },
    start: "start",
    nodes: {
      start: {
        scene: "The lowest tide",
        text: "At dawn the sea pulls back a whole mile, revealing the black, weed-draped spires of a cathedral that sank three hundred years ago. You have six hours before the tide returns. As you walk out across the sand, the cathedral's bell rings once beneath your feet. From the tidal pools, sea ogres rise with hooked spears.",
        choices: [
          { text: "Sprint past them across the sand", check: "Athletics", dc: 15, pass: "nave", fail: "merrow", tick: true },
          { text: "Fight them on the sand", go: "merrow" }
        ]
      },
      merrow: {
        scene: "Sea ogres",
        text: "The merrow lumber out of the pools, spears raised!",
        choices: [{ text: "Fight!", fight: { map: "tide-flats", monsters: [["Merrow", 2]] }, win: "nave" }]
      },
      nave: {
        scene: "The flooded nave",
        text: "Inside, the nave is knee-deep in seawater, lit green through weed-covered windows. Crabs scuttle across the pews. Under the altar you could search for the priestess's diary. But the water at your feet is swirling.",
        tick: true,
        choices: [
          { text: "Search under the altar", check: "Investigation", dc: 15, pass: "diary", fail: "chuul", tick: true },
          { text: "Head straight for the bell tower stairs", go: "chuul" }
        ]
      },
      diary: {
        scene: "The diary",
        text: "Mother Ysolde's diary: \"If my bell rings again, someone must silence it. Break the clapper, and the bargain breaks.\" Then the water swirls, and something armoured rises from it.",
        choices: [{ text: "Face it", go: "chuul" }]
      },
      chuul: {
        scene: "The chuul",
        text: "A huge armoured creature rises from the water: pincers like a lobster's, a writhing mass of tentacles for a mouth!",
        choices: [{ text: "Fight the chuul", fight: { map: "flooded-nave", monsters: [["Chuul", 1]] }, win: "tower" }]
      },
      tower: {
        scene: "The bell tower",
        text: "At the top of the tower, the great bell swings, pouring water. Coiled around its frame is a sea serpent with the face of an old priestess. \"Pilgrims,\" says Mother Ysolde. \"With your souls, my city rises again.\" She rings the bell, and far out to sea, the waves begin to turn.",
        tick: true,
        ifClockFull: "flood",
        choices: [
          { text: "Break the bell's clapper", check: "Athletics", dc: 17, pass: "silence", fail: "naga" },
          { text: "\"Your people are suffering down there, Mother.\"", check: "Persuasion", dc: 19, pass: "silence", fail: "naga" }
        ]
      },
      flood: {
        scene: "The tide returns!",
        text: "You took too long. The sea is coming back, roaring across the sand. You must silence the bell NOW, while the water climbs the tower!",
        choices: [{ text: "Fight the drowned priestess", fight: { map: "bell-tower", monsters: [["Spirit Naga", 1]] }, win: "silence" }]
      },
      naga: {
        scene: "Mother Ysolde",
        text: "Ysolde rears up, and her spells crash over you like waves!",
        choices: [{ text: "Fight the drowned priestess", fight: { map: "bell-tower", monsters: [["Spirit Naga", 1]] }, win: "silence" }]
      },
      silence: {
        scene: "The last note",
        text: "The bell gives one last note, high and clear, like a sigh of relief. Ysolde looks at her hands, human again for a moment, smiles, and fades like mist. Hundreds of faint shining figures rise through the roof into the morning sky.",
        choices: [{ text: "Run for the shore!", go: "ending" }]
      },
      ending: {
        scene: "Quiet bells",
        text: "You reach the sand just as the sea rushes back and the cathedral's spires sink beneath the waves for another hundred years. This time, they'll be quiet. The harbour guild pays you, and the old offerings you carried out shine in the sun.",
        gain: { gp: 1500, items: ["Mother Ysolde's pearl rosary"] },
        end: true
      }
    }
  },
  // -------------------------------------------------------------------
  lich: {
    title: "💀 The Lich-King's Last Spell",
    about: "Level 13–20: a thousand-year-old lich is casting a spell to turn the whole kingdom into his undead servants.",
    minLevel: 13,
    clock: { max: 2, label: "Nights lost", full: "The Night Unending is almost complete!" },
    start: "start",
    nodes: {
      start: {
        scene: "The Queen's summons",
        text: "Queen Elenna of Valoria looks very tired. \"The lich Malgrath is free. In three nights his spell, the Night Unending, will kill every living thing in my kingdom and raise it as his servant. Every soldier I send against him joins his army. You're all we have left.\" On the first night you ride toward the Ashen Mountains, and meet a silent army of the dead marching on the capital.",
        choices: [
          { text: "Strike at the army's commanders", go: "march" },
          { text: "Slip past them in the dark", check: "Stealth", dc: 20, pass: "vault", fail: "march", tick: true }
        ]
      },
      march: {
        scene: "The dead march",
        text: "Shadowy shapes float at the front of the army, empty faces turning toward you. Destroy the commanders, and the army falls still.",
        choices: [{ text: "Fight the commanders", fight: { map: "dead-march", monsters: [["Wraith", 2]] }, win: "knight" }]
      },
      knight: {
        scene: "An old knight",
        text: "As the army falls still, one old knight in thousand-year-old armour grabs your arm. \"The king's crown,\" he whispers. \"The cold crown…\" Then the light goes out of his eyes.",
        choices: [{ text: "Ride on to the tomb", go: "vault" }]
      },
      vault: {
        scene: "The bone vault",
        text: "On the second night, you reach Malgrath's old tomb: a vault whose walls are carved bones. The pictures show a young king being crowned, a wizard at his shoulder, and in the crown a small dark light. At the far end, a giant figure of metal and stone stands up, runes glowing green.",
        choices: [
          { text: "Study the bone pictures while dodging", check: "Investigation", dc: 18, pass: "golemclue", fail: "golem", tick: true },
          { text: "Fight the guardian", go: "golem" }
        ]
      },
      golemclue: {
        scene: "The secret",
        text: "You understand it: the lich's soul is hidden in the first king's crown. The crown Queen Elenna wears today. But first, the guardian.",
        choices: [{ text: "Fight the guardian", go: "golem" }]
      },
      golem: {
        scene: "The guardian",
        text: "The golem's fist crashes down where you were standing a moment ago!",
        choices: [{ text: "Fight the golem", fight: { map: "bone-vault", monsters: [["Stone Golem", 1]] }, win: "crown" }]
      },
      crown: {
        scene: "The crown",
        text: "You ride back to the capital through the night. The Queen's crown is ice-cold in your hands. \"Take it,\" says Queen Elenna. \"A kingdom is its people, not its crown.\"",
        choices: [{ text: "Climb Malgrath's tower", go: "tower" }]
      },
      tower: {
        scene: "Malgrath the Undying",
        text: "On the third night, the stars go out one by one. At the top of a ruined tower, in a circle of black fire, a figure with a skull for a face turns toward you. \"The heroes,\" says Malgrath. \"In one minute, my spell is finished, and you'll serve me forever.\"",
        ifClockFull: "late",
        choices: [
          { text: "Shatter the crown in front of him", check: "Athletics", dc: 18, pass: "dust", fail: "lich" },
          { text: "Disrupt the spell circle", check: "Arcana", dc: 20, pass: "lich", fail: "lich" }
        ]
      },
      late: {
        scene: "Almost too late",
        text: "You've lost too many nights. The sky is black, the spell nearly done, and the dead are rising all around the tower. You'll have to fight your way to him!",
        choices: [{ text: "Fight Malgrath", fight: { map: "lich-throne", monsters: [["Archmage", 1], ["Wraith", 1]] }, win: "dust" }]
      },
      lich: {
        scene: "The lich",
        text: "Malgrath raises his hands, and death magic pours across the tower top!",
        choices: [{ text: "Fight Malgrath", fight: { map: "lich-throne", monsters: [["Archmage", 1]] }, win: "dust" }]
      },
      dust: {
        scene: "Dust",
        text: "The crown breaks with a sound like a far-away scream. Malgrath freezes, turns toward it, and crumbles into grey dust that blows away on a warm wind. Above you, the stars come back one at a time.",
        choices: [{ text: "Watch the sunrise", go: "ending" }]
      },
      ending: {
        scene: "Valoria lives",
        text: "Across the kingdom, the dead lie down in the fields and are still. In the capital, Queen Elenna, bare-headed, watches the sun rise on a Valoria that will go on living. That evening, she names you Defenders of Valoria.",
        gain: { gp: 20000, items: ["The title: Defender of Valoria", "A castle (slightly haunted)"] },
        end: true
      }
    }
  },
  // -------------------------------------------------------------------
  dragonqueen: {
    title: "🐲 The Dragon Queen's Hoard",
    about: "Level 13–20: a red dragon who calls herself Queen of the South is coming for the last free city. Get its stolen heart-stone back.",
    minLevel: 13,
    start: "start",
    nodes: {
      start: {
        scene: "Lastlight",
        text: "Lastlight is the last free city in the south, protected by a magic shield. But a fire giant spy has stolen its heart, the Tidestone, and carried it to Pyraxis, the red dragon who calls herself Queen of the South. In seven days the shield falls. \"Bring it home,\" begs Lady Seraphine. Between you and the dragon's mountain lies the fire giants' war camp.",
        choices: [
          { text: "Sneak in and sabotage the siege engines", check: "Stealth", dc: 19, pass: "chief", fail: "camp" },
          { text: "\"Messengers from the Queen!\"", check: "Deception", dc: 20, pass: "chief", fail: "camp" }
        ]
      },
      camp: {
        scene: "The war camp",
        text: "\"SPIES!\" Fire giants the height of towers turn toward you, swords glowing red-hot.",
        choices: [{ text: "Fight the fire giants", fight: { map: "war-camp", monsters: [["Fire Giant", 2]] }, win: "burrows" }]
      },
      chief: {
        scene: "The war-chief",
        text: "You reach the war-chief's tent. Fire giants respect strength: you challenge him to single combat for command of the camp.",
        choices: [
          { text: "Wrestle the war-chief", check: "Athletics", dc: 20, pass: "burrows", fail: "duel" },
          { text: "Fight him with everything you've got", go: "duel" }
        ]
      },
      duel: {
        scene: "Single combat",
        text: "The war-chief laughs and draws a sword as long as a tree.",
        choices: [{ text: "Fight the war-chief", fight: { map: "war-camp", monsters: [["Fire Giant", 1]] }, win: "burrows" }]
      },
      burrows: {
        scene: "The burning burrows",
        text: "The camp falls quiet behind you. The way into the mountain is through tunnels melted in the rock, still glowing red. Then the floor shakes, and young red dragons screech from the dark: the Queen's own children, guarding her door.",
        choices: [
          { text: "\"Help us, and you'll be free of her.\"", check: "Persuasion", dc: 22, pass: "children", fail: "young" },
          { text: "Fight your way through", go: "young" }
        ]
      },
      young: {
        scene: "The Queen's children",
        text: "The young dragons dive at you, breathing fire!",
        choices: [{ text: "Fight the young dragons", fight: { map: "burning-burrows", monsters: [["Young Red Dragon", 2]] }, win: "hoard" }]
      },
      children: {
        scene: "Frightened children",
        text: "The young dragons look at each other. \"Mother keeps it under her left claw,\" whispers one. \"She never moves it. Never.\" They slip away into the tunnels.",
        choices: [{ text: "Go to the hoard", go: "hoard" }]
      },
      hoard: {
        scene: "Queen Pyraxis",
        text: "A cavern the size of a cathedral, full of gold. On the highest hill lies the Dragon Queen, as long as a ship, the Tidestone glowing blue at her feet. \"Lastlight sends its little champions,\" she purrs. \"Bow, and you may watch your city burn from my side.\"",
        choices: [
          { text: "Insult her pride, while a friend grabs the stone", check: "Sleight of Hand", dc: 20, pass: "stone", fail: "queen" },
          { text: "Draw your weapons", go: "queen" }
        ]
      },
      queen: {
        scene: "The Dragon Queen",
        text: "Pyraxis rises, wings filling the cavern, and the gold melts where her fire touches it!",
        choices: [{ text: "Fight Queen Pyraxis", fight: { map: "queen-throne", monsters: [["Adult Red Dragon", 1]] }, win: "ending" }]
      },
      stone: {
        scene: "The Tidestone",
        text: "While Pyraxis roars at the insult, your friend's hand closes around the Tidestone. It's cool and humming. You run, through the tunnels, through the camp, and the dragon's furious scream follows you all the way to Lastlight's shining shield.",
        choices: [{ text: "Home", go: "ending" }]
      },
      ending: {
        scene: "Lastlight shines",
        text: "With the Tidestone back in its tower, Lastlight's shield blazes into a dome of pale blue light. Across the south, the burned cities begin to rebuild, and their crowns come home. In the harbour square, Lastlight builds a statue: a group of heroes, standing together.",
        gain: { gp: 15000, items: ["A crown from the Dragon Queen's hoard (to return to its city)"] },
        end: true
      }
    }
  }
};


// ---------------------------------------------------------------------
// A search box and a "Show all" button for a long list of adventure cards
// (Equipment page and Solo Adventures). Shows the first few cards, any card
// marked data-keep="1" (a saved story), and every card that matches the search.
// ---------------------------------------------------------------------
function addStoryListTools(listEl, firstCount) {
  const cards = Array.prototype.slice.call(listEl.children);
  let tools = listEl.previousElementSibling;
  if (!tools || !tools.classList.contains("adv-search")) {
    tools = document.createElement("div");
    tools.className = "adv-search";
    const search = document.createElement("input");
    search.type = "search";
    search.placeholder = "🔎 Find an adventure: dragon, ghost, pirates…";
    search.setAttribute("aria-label", "Find an adventure");
    tools.append(search);
    listEl.parentNode.insertBefore(tools, listEl);
    const more = document.createElement("button");
    more.type = "button";
    more.className = "small-button story-more";
    listEl.parentNode.insertBefore(more, listEl.nextSibling);
    tools.more = more;
    tools.search = search;
    tools.expanded = false;
    search.addEventListener("input", function () { tools.apply(); });
    more.addEventListener("click", function () { tools.expanded = !tools.expanded; tools.apply(); });
  }
  tools.apply = function () {
    const words = tools.search.value.trim().toLowerCase();
    const all = Array.prototype.slice.call(listEl.children);
    let shown = 0;
    all.forEach(function (card, i) {
      const match = !words || card.textContent.toLowerCase().indexOf(words) >= 0;
      const show = words ? match : (tools.expanded || i < firstCount || card.dataset.keep === "1");
      card.classList.toggle("story-folded", !show);
      if (show) shown++;
    });
    tools.more.classList.toggle("hidden", Boolean(words) || all.length <= firstCount);
    tools.more.textContent = tools.expanded ? "▲ Show fewer" : "▼ Show all " + all.length + " adventures";
    if (words && !shown) tools.more.classList.add("hidden");
  };
  tools.apply();
  return cards.length;
}

// "1–2", "3–5" or "6–8": which heroes a story is made for (from its minLevel)
function storyLevelRange(tale) {
  const min = (tale && tale.minLevel) || 1;
  return min >= 13 ? "13–20" : min >= 9 ? "9–12" : min >= 6 ? "6–8" : min >= 3 ? "3–5" : "1–2";
}

// =====================================================================
// READY-MADE CAMPAIGNS (campaign.html): adventures played in story order.
// The Campaign page follows the path, chapter by chapter, and tells you when the
// heroes need a few more levels first (play other adventures for XP meanwhile).
// =====================================================================
const CAMPAIGN_PATHS = [
  { key: "dragons", title: "🐉 The Dragon Saga", levels: "1 → 20",
    about: "From a dragon egg in a village barn to the Dragon Queen's throne: baby dragons, frozen dragons, a lying green dragon and a red dragon queen.",
    path: ["egg", "toothache", "wyrm", "poisonwood", "winter", "greendragon", "frostgiant", "reddragon", "dragonqueen"] },
  { key: "shadow", title: "💀 The Shadow Over Valoria", levels: "1 → 20",
    about: "Something is waking the dead. Ghosts, a black sun, a headless knight and a vampire count all lead to the Lich-King himself.",
    path: ["lazy", "manor", "lamps", "eclipse", "blacksun", "rider", "werewolf", "cathedral", "vampire", "lich"] },
  { key: "giants", title: "🏔️ The Giant Wars", levels: "1 → 20",
    about: "Ogres, hill giants, frost giants, cloud giants and fire giants: the giants are on the march, and only the heroes stand in their way.",
    path: ["ogre", "frost", "giantfeast", "fortress", "frostgiant", "cloudcastle", "dragonqueen"] },
  { key: "wanderers", title: "🧭 The Wanderers", levels: "1 → 12",
    about: "No dark lord, just the road: a sunken bell, a runaway circus, a magical menagerie, a maze of lost things and a castle in the clouds.",
    path: ["bell", "lantern", "caravan", "fair", "circus", "menagerie", "labyrinth", "gallery", "cloudcastle"] },
  { key: "rats", title: "🐀 The Ratcatchers", levels: "1 → 5",
    about: "A short, funny campaign: a rat king, kobold bakers, honey thieves and the rat king's revenge, ending aboard a ghost ship.",
    path: ["ratking", "bakery", "honey", "ratrevenge", "ghostship"] }
];
