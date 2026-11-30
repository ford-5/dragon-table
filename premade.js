// =====================================================================
// PRE-MADE HEROES AND BATTLES (the Create page, the Battle Simulator, the GM Screen)
// Needs rules.js (and spells.js for heroes with spells, monsters.js for battles).
// The heroes and battles are original to Dragon Table; the rules, monsters,
// weapons and spells come from the SRD 5.2.1.
// =====================================================================

// One ready-to-play hero for every class. buildPremadeHero() turns one into a real
// character at the level you pick: ability scores placed for the class (Standard Array
// + background bonus), trained skills, armor, weapons and starter spells, all by the rules.
const PREMADE_HEROES = [
  { key: "brakka", name: "Brakka Stonefist", className: "Barbarian", species: "Goliath", background: "Soldier",
    armor: "none", shield: false, weapons: ["Greataxe", "Handaxe"], item: "Gauntlets of Ogre Power", look: "Huge iron gloves dented from a hundred arm-wrestling matches.",
    about: "A mountain warrior who shouts at thunderstorms." },
  { key: "lyra", name: "Lyra Songwhistle", className: "Bard", species: "Halfling", background: "Criminal",
    armor: "Leather Armor", shield: false, weapons: ["Rapier", "Dagger"], item: "Hat of Disguise", look: "A floppy green hat with a feather that changes color with her mood.",
    about: "A traveling singer who knows everybody's secrets." },
  { key: "tam", name: "Brother Tam", className: "Cleric", species: "Dwarf", background: "Acolyte",
    armor: "Scale Mail", shield: true, weapons: ["Mace"], item: "Periapt of Health", look: "A small silver charm shaped like a loaf of bread.",
    about: "A cheerful healer who hums hymns in battle." },
  { key: "willow", name: "Willow Fernsong", className: "Druid", species: "Elf", background: "Sage",
    armor: "Leather Armor", shield: true, weapons: ["Quarterstaff", "Sickle"], item: "Staff of the Python", look: "A twisted vine staff with a snake's head carved at the top.",
    about: "Talks to trees, and the trees talk back." },
  { key: "rowan", name: "Sir Rowan", className: "Fighter", species: "Human", background: "Soldier",
    armor: "Chain Mail", shield: true, weapons: ["Longsword", "Javelin"], item: "Shield, +1", look: "A blue shield with a silver tree, polished every single morning.",
    about: "A loyal knight with a terrible sense of direction." },
  { key: "kai", name: "Kai Swiftwind", className: "Monk", species: "Human", background: "Acolyte",
    armor: "none", shield: false, weapons: ["Spear", "Dagger"], item: "Boots of Striding and Springing", look: "Light grey boots with tiny wings stitched on the heels.",
    about: "Runs everywhere, even when there's no hurry." },
  { key: "elsa", name: "Dame Elsa Brightscale", className: "Paladin", species: "Dragonborn", background: "Acolyte",
    armor: "Chain Mail", shield: true, weapons: ["Longsword", "Javelin"], item: "Cloak of Protection", look: "A white cloak with a golden scale pattern along the hem.",
    about: "Swore an oath to protect the weak, and takes it very seriously." },
  { key: "fen", name: "Fen Hollowbrook", className: "Ranger", species: "Elf", background: "Soldier",
    armor: "Studded Leather Armor", shield: false, weapons: ["Longbow", "Shortsword"], item: "Bracers of Archery", look: "Leather bracers with leaves pressed into them.",
    about: "A quiet tracker who never misses a footprint." },
  { key: "nim", name: "Nim Quickfingers", className: "Rogue", species: "Halfling", background: "Criminal",
    armor: "Leather Armor", shield: false, weapons: ["Rapier", "Shortbow", "Dagger"], item: "Cloak of Elvenkind", look: "A patched grey cloak that seems to blur at the edges.",
    about: "Small, quick, and always \"just borrowing\" things." },
  { key: "ember", name: "Ember", className: "Sorcerer", species: "Tiefling", background: "Sage",
    armor: "none", shield: false, weapons: ["Dagger"], item: "Pearl of Power", look: "A pearl that glows like a coal when she's angry.",
    about: "Born with fire in her blood, and a temper to match." },
  { key: "vex", name: "Vex Ashgrove", className: "Warlock", species: "Tiefling", background: "Criminal",
    armor: "Leather Armor", shield: false, weapons: ["Dagger"], item: "Eyes of Charming", look: "Purple glass lenses that make his eyes look like a cat's.",
    about: "Made a deal with something strange, and doesn't talk about it." },
  { key: "mira", name: "Mira Inkwell", className: "Wizard", species: "Elf", background: "Sage",
    armor: "none", shield: false, weapons: ["Dagger", "Quarterstaff"], item: "Headband of Intellect", look: "A copper headband engraved with tiny runes and one ink stain.",
    about: "Carries more books than clothes." },
  // A second hero for every class (2026-11-30)
  { key: "grenda", name: "Grenda Tusk", className: "Barbarian", species: "Orc", background: "Criminal",
    armor: "none", shield: false, weapons: ["Greatsword", "Javelin"], item: "Periapt of Health", look: "A carved bone charm that thumps like a second heartbeat.",
    about: "Used to break into castles. Now she breaks out of them." },
  { key: "pip", name: "Pip Tumblefoot", className: "Bard", species: "Gnome", background: "Sage",
    armor: "Leather Armor", shield: false, weapons: ["Shortsword", "Light Crossbow"], item: "Eyes of Charming", look: "Round spectacles with rose-tinted lenses.",
    about: "Writes a song about every adventure, mostly about himself." },
  { key: "ilsa", name: "Sister Ilsa Dawn", className: "Cleric", species: "Human", background: "Soldier",
    armor: "Chain Mail", shield: true, weapons: ["Warhammer"], item: "Brooch of Shielding", look: "A silver sunrise pinned to her cloak.",
    about: "Once an army medic, now she heals anyone who needs it." },
  { key: "bramblefoot", name: "Old Bramblefoot", className: "Druid", species: "Halfling", background: "Acolyte",
    armor: "Leather Armor", shield: true, weapons: ["Sickle", "Sling"], item: "Ring of Jumping", look: "A ring made of a twisted green twig that never dries out.",
    about: "Keeps a frog in his hat, and the frog gives advice." },
  { key: "korra", name: "Korra Ironside", className: "Fighter", species: "Dwarf", background: "Criminal",
    armor: "Splint Armor", shield: true, weapons: ["Battleaxe", "Light Hammer"], item: "Gauntlets of Ogre Power", look: "Iron gauntlets with knuckles worn shiny.",
    about: "A retired smuggler who now protects the people she used to rob." },
  { key: "sefu", name: "Sefu Stillwater", className: "Monk", species: "Elf", background: "Sage",
    armor: "none", shield: false, weapons: ["Quarterstaff", "Dart"], item: "Slippers of Spider Climbing", look: "Soft black slippers that stick gently to walls.",
    about: "Meditates on rooftops. Nobody knows how he gets up there." },
  { key: "tobias", name: "Sir Tobias Thorne", className: "Paladin", species: "Human", background: "Soldier",
    armor: "Chain Mail", shield: true, weapons: ["Warhammer", "Javelin"], item: "Shield, +1", look: "A green shield painted with a thorny rose.",
    about: "A gentle giant who always says please, even to ogres." },
  { key: "ash", name: "Ash Greycloak", className: "Ranger", species: "Halfling", background: "Criminal",
    armor: "Leather Armor", shield: false, weapons: ["Shortbow", "Shortsword"], item: "Cloak of Elvenkind", look: "A grey cloak covered in patches from a hundred journeys.",
    about: "Tracks lost pets for a living. Has never lost one yet." },
  { key: "guilford", name: "Guilford Ashby", className: "Rogue", species: "Elf", background: "Criminal",
    armor: "Leather Armor", shield: false, weapons: ["Shortsword", "Dagger", "Shortbow"], item: "Cloak of Elvenkind", look: "A grey-green elven cloak that blends into shadows and smells of rain.",
    about: "A quiet elf thief who only steals from people who deserve it." },
  { key: "zephyr", name: "Zephyr Stormborn", className: "Sorcerer", species: "Dragonborn", background: "Soldier",
    armor: "none", shield: false, weapons: ["Dagger", "Light Crossbow"], item: "Pearl of Power", look: "A blue pearl that crackles with tiny sparks.",
    about: "Sneezes lightning when he's nervous." },
  { key: "morwen", name: "Morwen Nightingale", className: "Warlock", species: "Human", background: "Sage",
    armor: "Leather Armor", shield: false, weapons: ["Dagger", "Light Crossbow"], item: "Helm of Telepathy", look: "A thin silver circlet with a black opal.",
    about: "A librarian who read the wrong book, and made a deal with what was inside it." },
  { key: "fizz", name: "Fizz Copperpot", className: "Wizard", species: "Gnome", background: "Criminal",
    armor: "none", shield: false, weapons: ["Dagger", "Light Crossbow"], item: "Hat of Disguise", look: "A tall pointy hat with a moth-eaten brim.",
    about: "Was thrown out of wizard school for blowing up the library. Twice." }
];

// Make a real character from a pre-made hero. id: the new character's id.
function buildPremadeHero(def, level, id) {
  const charClass = findByName(CLASSES, def.className);
  const background = findByName(BACKGROUNDS, def.background);
  const order = getAbilityOrder(charClass, null);
  const placed = placeScores(STANDARD_ARRAY, order);
  const abilities = {};
  for (const key in placed) abilities[key] = STANDARD_ARRAY[placed[key]];
  const bonus = pickBackgroundBonus(background.abilities, order);
  abilities[bonus.plusTwo] = Math.min(abilities[bonus.plusTwo] + 2, 20);
  abilities[bonus.plusOne] = Math.min(abilities[bonus.plusOne] + 1, 20);

  // Skills: the background's, then the first ones from the class list that fit the class
  const skills = background.skills.slice();
  for (const skill of charClass.skillOptions) {
    if (skills.length >= background.skills.length + charClass.skillCount) break;
    if (!skills.includes(skill)) skills.push(skill);
  }

  const c = {
    id: id, name: def.name, playerName: "", className: def.className, species: def.species, background: def.background,
    level: level, abilities: abilities, proficientSkills: skills, inventory: def.about,
    armor: def.armor, shield: def.shield, weapons: def.weapons.slice()
  };
  // Spells: the class's starter spells, as many as the rules allow at this level
  for (const entry of getSpellcastingClasses(c)) {
    const limits = getSpellLimits(c, entry.name);
    const starters = STARTER_SPELLS[entry.name] || { cantrips: [], spells: [] };
    const book = { cantrips: [], prepared: [] };
    for (const name of starters.cantrips) {
      const spell = typeof findSpell === "function" ? findSpell(name) : null;
      if (spell && spell.classes.includes(entry.name) && book.cantrips.length < limits.cantrips) book.cantrips.push(name);
    }
    for (const name of starters.spells) {
      const spell = typeof findSpell === "function" ? findSpell(name) : null;
      if (spell && spell.classes.includes(entry.name) && spell.level <= limits.maxLevel && book.prepared.length < limits.prepared) book.prepared.push(name);
    }
    if (!c.spellbook) c.spellbook = {};
    c.spellbook[entry.name] = book;
  }
  // Their special item, from the rules (its bonuses count on the sheet)
  if (def.item) {
    const item = makeSrdItem(def.item, def.look || "");
    if (item) c.specialItem = item;
  }
  c.ac = getAc(c);
  c.hp = getMaxHp(c);
  return c;
}

// Copy a pre-made hero into the saved characters. Returns the new character.
function addPremadeHero(def, level) {
  const list = loadCharacters();
  let highest = 0;
  for (const c of list) if (c.id > highest) highest = c.id;
  const hero = buildPremadeHero(def, level, highest + 1);
  // A different name if you already have one with that name ("Sir Rowan 2")
  let name = hero.name, n = 1;
  while (list.some(function (c) { return c.name === name; })) { n++; name = hero.name + " " + n; }
  hero.name = name;
  list.push(hero);
  saveCharacters(list);
  return hero;
}

// ---------------------------------------------------------------------
// PRE-MADE BATTLES, sized with the rules' XP budget for a party of 4 at that level
// (level: the party's level; the Battle Simulator shows the exact difficulty).
// ---------------------------------------------------------------------
const PREMADE_BATTLES = [
  { key: "goblin-ambush", name: "👺 Goblin Ambush", level: 1, about: "Four goblins jump out of the bushes on a forest road.",
    monsters: [{ n: "Goblin Warrior", count: 4 }] },
  { key: "wolf-pack", name: "🐺 Wolf Pack", level: 1, about: "Hungry wolves circle the campfire at night.",
    monsters: [{ n: "Wolf", count: 4 }] },
  { key: "skeleton-crypt", name: "💀 The Rattling Crypt", level: 2, about: "Skeletons climb out of their stone coffins.",
    monsters: [{ n: "Skeleton", count: 6 }, { n: "Zombie", count: 2 }] },
  { key: "bandit-toll", name: "💰 Bandit Toll Bridge", level: 2, about: "Bandits block a bridge and demand gold.",
    monsters: [{ n: "Tough", count: 3 }, { n: "Scout", count: 1 }] },
  { key: "ogre-bridge", name: "🧌 The Ogre's Bridge", level: 3, about: "An ogre and its goblin helpers guard a river crossing.",
    monsters: [{ n: "Ogre", count: 1 }, { n: "Goblin Warrior", count: 2 }] },
  { key: "owlbear-den", name: "🦉 Owlbear Den", level: 4, about: "The heroes stumble into an owlbear's nest, with wolves nearby.",
    monsters: [{ n: "Owlbear", count: 1 }, { n: "Wolf", count: 2 }] },
  { key: "hobgoblin-patrol", name: "⚔️ Hobgoblin Patrol", level: 5, about: "A disciplined patrol led by a hobgoblin captain.",
    monsters: [{ n: "Hobgoblin Captain", count: 1 }, { n: "Hobgoblin Warrior", count: 4 }, { n: "Bugbear Warrior", count: 2 }] },
  { key: "troll-attack", name: "🌲 Troll Attack", level: 7, about: "A troll and two ogres raid a village at dawn.",
    monsters: [{ n: "Troll", count: 1 }, { n: "Ogre", count: 2 }] },
  // More battles (2026-11-30), several from the newer starter adventures
  { key: "jackal-pack", name: "🐪 Jackals at the Well", level: 1, about: "Hungry jackals and sun-warmed lizards at a desert well (The Lost Caravan).",
    monsters: [{ n: "Jackal", count: 4 }, { n: "Giant Lizard", count: 2 }] },
  { key: "sewer-rats", name: "🐀 Sewer Rats", level: 1, about: "Rats pour out of the walls of a bakery cellar (The Rat King).",
    monsters: [{ n: "Giant Rat", count: 4 }, { n: "Swarm of Rats", count: 2 }] },
  { key: "frog-pond", name: "🐸 The Croaking Pond", level: 1, about: "Frogs as big as ponies in a swampy garden pond (The Ghost of Greywater Manor).",
    monsters: [{ n: "Giant Frog", count: 3 }] },
  { key: "gnoll-raiders", name: "🔥 Gnoll Raiders", level: 2, about: "Gnolls and their hyenas guard a stolen caravan.",
    monsters: [{ n: "Gnoll Warrior", count: 3 }, { n: "Hyena", count: 2 }] },
  { key: "scaled-hand", name: "🕯️ The Scaled Hand", level: 2, about: "A cult leader and her followers, guarding a stolen dragon egg.",
    monsters: [{ n: "Cultist Fanatic", count: 1 }, { n: "Cultist", count: 3 }] },
  { key: "darkmantle-cave", name: "🦇 Darkmantle Cave", level: 2, about: "Things that hang from the ceiling and put out your lights.",
    monsters: [{ n: "Darkmantle", count: 3 }, { n: "Swarm of Bats", count: 2 }] },
  { key: "wasp-nest", name: "🐝 The Wasp Nest", level: 3, about: "Giant wasps defend a nest the size of a cart.",
    monsters: [{ n: "Giant Wasp", count: 4 }, { n: "Swarm of Insects", count: 2 }] },
  { key: "haunted-hall", name: "👻 The Haunted Hall", level: 3, about: "Specters and shadows in a dark, dusty ballroom.",
    monsters: [{ n: "Specter", count: 2 }, { n: "Shadow", count: 2 }, { n: "Skeleton", count: 2 }] },
  { key: "werewolf-night", name: "🐺 Werewolf Night", level: 4, about: "Under the full moon, a werewolf leads its wolf pack.",
    monsters: [{ n: "Werewolf", count: 1 }, { n: "Wolf", count: 4 }] },
  { key: "hag-hut", name: "🧙 The Hag's Hut", level: 4, about: "A green hag in her swamp hut, with her pet toads.",
    monsters: [{ n: "Green Hag", count: 1 }, { n: "Giant Toad", count: 2 }] },
  { key: "desert-scorpions", name: "🦂 Desert Ambush", level: 4, about: "Two giant scorpions burst up out of the sand.",
    monsters: [{ n: "Giant Scorpion", count: 2 }] },
  { key: "mummy-tomb", name: "🧟 The Mummy's Tomb", level: 5, about: "Mummies rise from their coffins, with zombie servants.",
    monsters: [{ n: "Mummy", count: 3 }, { n: "Zombie", count: 4 }] },
  { key: "copper-dragon", name: "🐉 The Young Copper Dragon", level: 6, about: "A young copper dragon who has decided the heroes are thieves.",
    monsters: [{ n: "Young Copper Dragon", count: 1 }] },
  { key: "medusa-garden", name: "🗿 Medusa's Garden", level: 7, about: "A garden of stone statues, a medusa, and gargoyles on the walls.",
    monsters: [{ n: "Medusa", count: 1 }, { n: "Gargoyle", count: 2 }] },
  { key: "wyvern-peak", name: "🐲 Wyvern Peak", level: 8, about: "Two wyverns nest on a windy mountain top.",
    monsters: [{ n: "Wyvern", count: 2 }] },
  { key: "vampire-crypt", name: "🧛 The Vampire's Crypt", level: 9, about: "Vampire spawn and wights guard their sleeping master.",
    monsters: [{ n: "Vampire Spawn", count: 2 }, { n: "Wight", count: 2 }] },
  { key: "hydra-lake", name: "🐍 Hydra Lake", level: 10, about: "A many-headed hydra and a giant crocodile in a misty lake.",
    monsters: [{ n: "Hydra", count: 1 }, { n: "Giant Crocodile", count: 1 }] },
  // Auto mode, 30 November 2026
  { key: "kobold-bakery", name: "🥐 Kobold Bakery Raid", level: 1, about: "Kobolds and their rats raid a bakery at midnight. Their tiny dragon god watches.",
    monsters: [{ n: "Kobold Warrior", count: 3 }, { n: "Giant Rat", count: 2 }, { n: "Pseudodragon", count: 1 }] },
  { key: "stirge-cave", name: "🦟 The Stirge Cave", level: 1, about: "A dark cave full of bats and blood-sucking stirges.",
    monsters: [{ n: "Stirge", count: 4 }, { n: "Swarm of Bats", count: 1 }] },
  { key: "ghoul-graveyard", name: "🪦 The Hungry Graveyard", level: 2, about: "Ghouls dig their way out of fresh graves at midnight.",
    monsters: [{ n: "Ghoul", count: 2 }, { n: "Zombie", count: 2 }] },
  { key: "harpy-cliffs", name: "🪶 Harpy Cliffs", level: 3, about: "Harpies sing from the cliffs, luring travellers to the edge.",
    monsters: [{ n: "Harpy", count: 3 }] },
  { key: "bugbear-ambush", name: "🐻 Bugbear Ambush", level: 3, about: "Bugbears and goblins wait in the trees above a narrow road.",
    monsters: [{ n: "Bugbear Warrior", count: 2 }, { n: "Goblin Warrior", count: 3 }] },
  { key: "spider-forest", name: "🕸️ The Webbed Forest", level: 4, about: "An ettercap and its giant spiders have webbed a whole forest.",
    monsters: [{ n: "Ettercap", count: 1 }, { n: "Giant Spider", count: 2 }] },
  { key: "worg-riders", name: "🐺 Worg Riders", level: 4, about: "Goblins on huge, clever wolves charge across a moor.",
    monsters: [{ n: "Worg", count: 3 }, { n: "Goblin Boss", count: 1 }] },
  { key: "minotaur-maze", name: "🐂 The Minotaur's Maze", level: 5, about: "A bull-headed minotaur hunts in a stone maze.",
    monsters: [{ n: "Minotaur of Baphomet", count: 1 }, { n: "Gnoll Warrior", count: 2 }] },
  // Auto mode: high-level battles (30 November 2026)
  { key: "two-trolls", name: "🌉 Two Trolls and a Bridge", level: 6, about: "Two trolls guard a mossy bridge. Bring fire.",
    monsters: [{ n: "Troll", count: 2 }] },
  { key: "wraith-host", name: "👻 The Wraith Host", level: 7, about: "Wraiths and the shadows of their victims sweep across a battlefield at midnight.",
    monsters: [{ n: "Wraith", count: 2 }, { n: "Shadow", count: 4 }] },
  { key: "frost-giant", name: "❄️ The Frost Giant's Hall", level: 8, about: "A frost giant and his winter wolves in a hall of ice.",
    monsters: [{ n: "Frost Giant", count: 1 }, { n: "Winter Wolf", count: 2 }] },
  { key: "fire-giant-forge", name: "⚒️ The Fire Giant's Forge", level: 9, about: "A fire giant smith and her salamanders over a river of lava.",
    monsters: [{ n: "Fire Giant", count: 1 }, { n: "Salamander", count: 2 }] },
  { key: "stone-golem", name: "🗿 The Golem Gate", level: 9, about: "Two stone golems guard a wizard's tower door.",
    monsters: [{ n: "Stone Golem", count: 2 }] },
  { key: "young-red-dragon", name: "🌋 The Young Red Dragon", level: 10, about: "A young red dragon on a hill of melted gold, with hell hounds.",
    monsters: [{ n: "Young Red Dragon", count: 1 }, { n: "Hell Hound", count: 2 }] },
  { key: "cloud-giant", name: "☁️ The Cloud Giant's Hall", level: 11, about: "A cloud giant and his djinni servant, a mile up in the sky.",
    monsters: [{ n: "Cloud Giant", count: 1 }, { n: "Djinni", count: 1 }] },
  { key: "vampire-count", name: "🧛 The Vampire Count", level: 12, about: "A vampire lord and his spawn in a tower throne room.",
    monsters: [{ n: "Vampire", count: 1 }, { n: "Vampire Spawn", count: 2 }] }
];

// Battles the GM saved in the Battle Simulator (localStorage "savedBattles").
function loadSavedBattles() {
  try {
    const list = JSON.parse(localStorage.getItem("savedBattles") || "[]");
    return Array.isArray(list) ? list.filter(function (b) { return b && b.name && Array.isArray(b.monsters); }) : [];
  } catch (error) {
    return [];
  }
}

function storeSavedBattles(list) {
  try {
    localStorage.setItem("savedBattles", JSON.stringify(list));
    return true;
  } catch (error) {
    return false;
  }
}

// Total XP of a battle's monsters (MONSTERS from monsters.js).
function battleXp(battle) {
  return battle.monsters.reduce(function (sum, entry) {
    const m = MONSTERS.find(function (x) { return x.n === entry.n; });
    return sum + (m ? m.xp * entry.count : 0);
  }, 0);
}
