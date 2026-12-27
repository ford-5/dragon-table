// =====================================================================
// GAME RULES DATA + RULE CALCULATIONS
// Based on the System Reference Document 5.2.1 (the 2024 rules) by
// Wizards of the Coast LLC, available at https://www.dndbeyond.com/srd,
// licensed under the Creative Commons Attribution 4.0 International License.
//
// PROOFREAD on 2026-11-21 against the official SRD 5.2.1 PDF
// (https://media.dndbeyond.com/compendium-images/srd/5.2/SRD_CC_v5.2.1.pdf):
// hit dice, saving throws, skill lists, level 1 features, Unarmored Defense,
// species sizes/speeds/traits, backgrounds, Standard Array, level 1 HP,
// fixed HP per level, and the proficiency bonus table all match.
//
// This file is DATA about the game, kept separate from the page code.
// To add or fix a class, species or background, change it here and
// every page that loads rules.js gets the update.
// =====================================================================

// ---------- The six abilities ----------
const ABILITIES = [
  { key: "str", name: "Strength" },
  { key: "dex", name: "Dexterity" },
  { key: "con", name: "Constitution" },
  { key: "int", name: "Intelligence" },
  { key: "wis", name: "Wisdom" },
  { key: "cha", name: "Charisma" }
];

// ---------- Skills, and which ability each one uses ----------
const SKILLS = [
  { name: "Acrobatics",      ability: "dex" },
  { name: "Animal Handling", ability: "wis" },
  { name: "Arcana",          ability: "int" },
  { name: "Athletics",       ability: "str" },
  { name: "Deception",       ability: "cha" },
  { name: "History",         ability: "int" },
  { name: "Insight",         ability: "wis" },
  { name: "Intimidation",    ability: "cha" },
  { name: "Investigation",   ability: "int" },
  { name: "Medicine",        ability: "wis" },
  { name: "Nature",          ability: "int" },
  { name: "Perception",      ability: "wis" },
  { name: "Performance",     ability: "cha" },
  { name: "Persuasion",      ability: "cha" },
  { name: "Religion",        ability: "int" },
  { name: "Sleight of Hand", ability: "dex" },
  { name: "Stealth",         ability: "dex" },
  { name: "Survival",        ability: "wis" }
];

// A list of just the skill names, e.g. for the Bard and Human, who can pick any skill.
const ALL_SKILL_NAMES = SKILLS.map(function (skill) {
  return skill.name;
});

// ---------- Classes ----------
//   hitDie:       the die you roll for HP (d12 = 12)
//   saves:        the two saving throws you're proficient in
//   skillCount:   how many skills you choose...
//   skillOptions: ...from this list
//   unarmoredDefense: (optional) the ability added to AC when not wearing armor
//   primary:      the class's Primary Ability. To MULTICLASS into or out of a class you
//                 need 13 or more in it (SRD "Multiclassing"). primaryAnyOne: true means
//                 13 in EITHER ability is enough (Fighter: Strength or Dexterity).
//   multiclassSkill: true if taking this as a SECOND class gives one skill from its list
//                 (Bard: any skill; Ranger and Rogue: one from their own lists).
const CLASSES = [
  {
    name: "Barbarian", primary: ["str"], hitDie: 12, saves: ["str", "con"], skillCount: 2,
    skillOptions: ["Animal Handling", "Athletics", "Intimidation", "Nature", "Perception", "Survival"],
    unarmoredDefense: "con",
    features: ["Rage", "Unarmored Defense", "Weapon Mastery"]
  },
  {
    name: "Bard", primary: ["cha"], multiclassSkill: true, hitDie: 8, saves: ["dex", "cha"], skillCount: 3,
    skillOptions: ALL_SKILL_NAMES,
    features: ["Bardic Inspiration", "Spellcasting"]
  },
  {
    name: "Cleric", primary: ["wis"], hitDie: 8, saves: ["wis", "cha"], skillCount: 2,
    skillOptions: ["History", "Insight", "Medicine", "Persuasion", "Religion"],
    features: ["Spellcasting", "Divine Order"]
  },
  {
    name: "Druid", primary: ["wis"], hitDie: 8, saves: ["int", "wis"], skillCount: 2,
    skillOptions: ["Arcana", "Animal Handling", "Insight", "Medicine", "Nature", "Perception", "Religion", "Survival"],
    features: ["Spellcasting", "Druidic", "Primal Order"]
  },
  {
    name: "Fighter", primary: ["str", "dex"], primaryAnyOne: true, hitDie: 10, saves: ["str", "con"], skillCount: 2,
    skillOptions: ["Acrobatics", "Animal Handling", "Athletics", "History", "Insight", "Intimidation", "Persuasion", "Perception", "Survival"],
    features: ["Fighting Style", "Second Wind", "Weapon Mastery"]
  },
  {
    name: "Monk", primary: ["dex", "wis"], hitDie: 8, saves: ["str", "dex"], skillCount: 2,
    skillOptions: ["Acrobatics", "Athletics", "History", "Insight", "Religion", "Stealth"],
    unarmoredDefense: "wis",
    features: ["Martial Arts", "Unarmored Defense"]
  },
  {
    name: "Paladin", primary: ["str", "cha"], hitDie: 10, saves: ["wis", "cha"], skillCount: 2,
    skillOptions: ["Athletics", "Insight", "Intimidation", "Medicine", "Persuasion", "Religion"],
    features: ["Lay On Hands", "Spellcasting", "Weapon Mastery"]
  },
  {
    name: "Ranger", primary: ["dex", "wis"], multiclassSkill: true, hitDie: 10, saves: ["str", "dex"], skillCount: 3,
    skillOptions: ["Animal Handling", "Athletics", "Insight", "Investigation", "Nature", "Perception", "Stealth", "Survival"],
    features: ["Spellcasting", "Favored Enemy", "Weapon Mastery"]
  },
  {
    name: "Rogue", primary: ["dex"], multiclassSkill: true, hitDie: 8, saves: ["dex", "int"], skillCount: 4,
    skillOptions: ["Acrobatics", "Athletics", "Deception", "Insight", "Intimidation", "Investigation", "Perception", "Persuasion", "Sleight of Hand", "Stealth"],
    features: ["Expertise", "Sneak Attack", "Thieves' Cant", "Weapon Mastery"]
  },
  {
    name: "Sorcerer", primary: ["cha"], hitDie: 6, saves: ["con", "cha"], skillCount: 2,
    skillOptions: ["Arcana", "Deception", "Insight", "Intimidation", "Persuasion", "Religion"],
    features: ["Spellcasting", "Innate Sorcery"]
  },
  {
    name: "Warlock", primary: ["cha"], hitDie: 8, saves: ["wis", "cha"], skillCount: 2,
    skillOptions: ["Arcana", "Deception", "History", "Intimidation", "Investigation", "Nature", "Religion"],
    features: ["Eldritch Invocations", "Pact Magic"]
  },
  {
    name: "Wizard", primary: ["int"], hitDie: 6, saves: ["int", "wis"], skillCount: 2,
    skillOptions: ["Arcana", "History", "Insight", "Investigation", "Medicine", "Nature", "Religion"],
    features: ["Spellcasting", "Ritual Adept", "Arcane Recovery"]
  }
];

// ---------- Species ----------
//   bonusHpPerLevel: (optional) extra HP every level (Dwarven Toughness)
//   skillChoice:     (optional) an extra skill to pick
const SPECIES = [
  { name: "Dragonborn", size: "Medium", speed: 30,
    traits: ["Draconic Ancestry", "Breath Weapon", "Damage Resistance", "Darkvision (60 ft)", "Draconic Flight (level 5)"] },
  { name: "Dwarf", size: "Medium", speed: 30, bonusHpPerLevel: 1,
    traits: ["Darkvision (120 ft)", "Dwarven Resilience", "Dwarven Toughness", "Stonecunning"] },
  { name: "Elf", size: "Medium", speed: 30,
    skillChoice: { count: 1, options: ["Insight", "Perception", "Survival"] },
    traits: ["Darkvision (60 ft)", "Elven Lineage", "Fey Ancestry", "Keen Senses", "Trance"] },
  { name: "Gnome", size: "Small", speed: 30,
    traits: ["Darkvision (60 ft)", "Gnomish Cunning", "Gnomish Lineage"] },
  { name: "Goliath", size: "Medium", speed: 35,
    traits: ["Giant Ancestry", "Large Form (level 5)", "Powerful Build"] },
  { name: "Halfling", size: "Small", speed: 30,
    traits: ["Brave", "Halfling Nimbleness", "Luck", "Naturally Stealthy"] },
  { name: "Human", size: "Medium or Small", speed: 30,
    skillChoice: { count: 1, options: ALL_SKILL_NAMES },
    traits: ["Resourceful", "Skillful", "Versatile"] },
  { name: "Orc", size: "Medium", speed: 30,
    traits: ["Adrenaline Rush", "Darkvision (120 ft)", "Relentless Endurance"] },
  { name: "Tiefling", size: "Medium or Small", speed: 30,
    traits: ["Darkvision (60 ft)", "Fiendish Legacy", "Otherworldly Presence"] }
];

// ---------- Backgrounds ----------
// In the 2024 rules your BACKGROUND raises your ability scores:
// pick +2 and +1 among its three abilities, or +1 to all three.
// "tool" is the one tool proficiency each background gives.
const BACKGROUNDS = [
  { name: "Acolyte",  abilities: ["int", "wis", "cha"], skills: ["Insight", "Religion"],        feat: "Magic Initiate (Cleric)", tool: "Calligrapher's Supplies" },
  { name: "Criminal", abilities: ["dex", "con", "int"], skills: ["Sleight of Hand", "Stealth"], feat: "Alert",                   tool: "Thieves' Tools" },
  { name: "Sage",     abilities: ["con", "int", "wis"], skills: ["Arcana", "History"],          feat: "Magic Initiate (Wizard)", tool: "Calligrapher's Supplies" },
  { name: "Soldier",  abilities: ["str", "dex", "con"], skills: ["Athletics", "Intimidation"],  feat: "Savage Attacker",         tool: "One kind of Gaming Set (your choice)" }
];

// What each background starts with (SRD 5.2.1 background equipment, option A), plus a
// little extra that fits the story: a criminal has a stolen purse, a soldier their last pay,
// an acolyte a few coins from the offering box, a sage some coppers between book pages.
// cp: starting coins in copper. Given once per hero (character.startKit), see applyBackgroundStart.
const BACKGROUND_STARTS = {
  Acolyte:  { cp: 850,  note: "8 gp from the temple, and 5 sp from the offering box",
              items: ["Holy Symbol", "Book (prayers)", "Calligrapher's Supplies", "Parchment (10 sheets)", "Robe"] },
  Criminal: { cp: 4147, note: "16 gp, and a stolen purse with 25 gp, 4 sp and 7 cp in it (best not to ask whose)",
              items: ["Dagger", "Dagger", "Thieves' Tools", "Crowbar", "Pouch", "Pouch", "Traveler's Clothes"] },
  Sage:     { cp: 830,  note: "8 gp, and 3 sp found between the pages of an old book",
              items: ["Quarterstaff", "Calligrapher's Supplies", "Book (history)", "Parchment (8 sheets)", "Robe"] },
  Soldier:  { cp: 2000, note: "14 gp, and 6 gp of last month's army pay",
              items: ["Spear", "Shortbow", "Arrows (20)", "Quiver", "Gaming Set", "Healer's Kit", "Traveler's Clothes"] }
};
// Give a hero their background's starting coins and kit, once. Returns a message, or "" if nothing changed.
function applyBackgroundStart(c) {
  const start = c && !c.startKit ? BACKGROUND_STARTS[c.background] : null;
  if (!start) return "";
  c.startKit = true;
  c.coins = coinsOf(c) + start.cp;
  const have = String(c.inventory || "").trim();
  const missing = start.items.filter(function (item) { return have.toLowerCase().indexOf(item.toLowerCase()) < 0; });
  if (missing.length) c.inventory = (have ? have + "\n" : "") + missing.join("\n");
  return "🎒 " + c.name + " starts with their " + c.background + " kit: " + start.note + ".";
}

// ---------- Special items ----------
// Magic items from the SRD 5.2.1 "Magic Items A-Z" chapter. These are Common and
// Uncommon ones (the kind a new adventurer might plausibly own), with the powers
// summarized in plain words. The SRD gives powers but not looks, so players
// describe what their item looks like themselves.
//   attunement: "" if none, otherwise the note shown on the sheet. Attuned items
//   only work after a Short Rest spent bonding with them (SRD "Attunement").
//   effects: (optional) the numbers an item changes on the character sheet:
//     ac: +N Armor Class                saves: +N to every saving throw
//     setAbility: { str: 19 }           an ability becomes at least this high
//     advantageSkills: ["Stealth"]      Advantage on these skill checks
//     climbSpeed: true                  gain a Climb Speed equal to your Speed
//     minSpeed: 30                      Speed is at least this
//     weaponBonus: 1                    +N to attack and damage with the weapon marked as magic
//     archery: 2                        proficiency with Longbow and Shortbow, +N damage with them
//   Items with no "effects" are described in words only (spells, charges, and
//   so on are for the player and GM to run at the table).
const MAGIC_ITEMS = [
  { name: "Weapon, +1", type: "Weapon", rarity: "Uncommon", attunement: "", effects: { weaponBonus: 1 },
    powers: "A magic weapon of any simple or martial kind. You get +1 to attack rolls and +1 to damage rolls made with it." },
  { name: "Shield, +1", type: "Armor (Shield)", rarity: "Uncommon", attunement: "", effects: { ac: 1 },
    powers: "While you hold it, you get +1 Armor Class on top of the shield's normal bonus." },
  { name: "Cloak of Protection", type: "Wondrous Item", rarity: "Uncommon", attunement: "Requires attunement", effects: { ac: 1, saves: 1 },
    powers: "While you wear it, you get +1 to Armor Class and +1 to all saving throws." },
  { name: "Cloak of Elvenkind", type: "Wondrous Item", rarity: "Uncommon", attunement: "Requires attunement", effects: { advantageSkills: ["Stealth"] },
    powers: "Creatures have Disadvantage on Wisdom (Perception) checks to notice you, and you have Advantage on Dexterity (Stealth) checks." },
  { name: "Gauntlets of Ogre Power", type: "Wondrous Item", rarity: "Uncommon", attunement: "Requires attunement", effects: { setAbility: { str: 19 } },
    powers: "Your Strength is 19 while you wear them. They do nothing if your Strength is already 19 or higher." },
  { name: "Headband of Intellect", type: "Wondrous Item", rarity: "Uncommon", attunement: "Requires attunement", effects: { setAbility: { int: 19 } },
    powers: "Your Intelligence is 19 while you wear it. It does nothing if your Intelligence is already 19 or higher." },
  { name: "Bracers of Archery", type: "Wondrous Item", rarity: "Uncommon", attunement: "Requires attunement", effects: { archery: 2 },
    powers: "While you wear them, you are proficient with the longbow and shortbow, and you get +2 to damage rolls with those weapons." },
  { name: "Brooch of Shielding", type: "Wondrous Item", rarity: "Uncommon", attunement: "Requires attunement",
    powers: "While you wear it, you have Resistance to Force damage and you are immune to damage from the Magic Missile spell." },
  { name: "Broom of Flying", type: "Wondrous Item", rarity: "Uncommon", attunement: "Requires attunement",
    powers: "An ordinary-looking broom until you stand astride it and use a Magic action to make it hover. It flies at 50 feet per round (30 if carrying over 200 pounds) and can carry up to 400 pounds." },
  { name: "Ring of Jumping", type: "Ring", rarity: "Uncommon", attunement: "Requires attunement",
    powers: "While you wear it, you can cast the Jump spell from it, but only on yourself." },
  { name: "Ring of Mind Shielding", type: "Ring", rarity: "Uncommon", attunement: "Requires attunement",
    powers: "You are immune to magic that reads your thoughts, tells whether you are lying, or reveals your alignment or creature type. Others can speak to your mind only if you allow it. You can make the ring invisible." },
  { name: "Hat of Disguise", type: "Wondrous Item", rarity: "Uncommon", attunement: "Requires attunement",
    powers: "While you wear it, you can cast the Disguise Self spell from it. The spell ends if you take the hat off." },
  { name: "Eyes of Charming", type: "Wondrous Item", rarity: "Uncommon", attunement: "Requires attunement",
    powers: "Crystal lenses with 3 charges. While you wear them, you can spend charges to cast Charm Person (save DC 13); each extra charge raises the spell's level by one. All charges return at dawn." },
  { name: "Pearl of Power", type: "Wondrous Item", rarity: "Uncommon", attunement: "Requires attunement by a spellcaster",
    powers: "Use a Magic action to regain one spent spell slot of level 3 or lower. Once used, it can't be used again until the next dawn." },
  { name: "Periapt of Health", type: "Wondrous Item", rarity: "Uncommon", attunement: "Requires attunement",
    powers: "While you wear it, you can use a Magic action to regain 2d4 + 2 Hit Points (once, then again after the next dawn). You also have Advantage on saves against the Poisoned condition." },
  { name: "Staff of the Python", type: "Staff", rarity: "Uncommon", attunement: "Requires attunement",
    powers: "Use a Magic action to throw the staff: it becomes a Giant Constrictor Snake that you control. It acts right after you in the initiative order." },
  { name: "Slippers of Spider Climbing", type: "Wondrous Item", rarity: "Uncommon", attunement: "Requires attunement", effects: { climbSpeed: true },
    powers: "You can climb walls and ceilings with your hands free, at a Climb Speed equal to your Speed. It doesn't work on slippery surfaces such as ice or oil." },
  { name: "Boots of Striding and Springing", type: "Wondrous Item", rarity: "Uncommon", attunement: "Requires attunement", effects: { minSpeed: 30 },
    powers: "Your Speed is at least 30 feet and isn't slowed by heavy armor or carrying too much. Once on each of your turns, you can jump up to 30 feet by spending only 10 feet of movement." },
  { name: "Helm of Telepathy", type: "Wondrous Item", rarity: "Uncommon", attunement: "Requires attunement",
    powers: "You have telepathy with a range of 30 feet. You can also cast Detect Thoughts or Suggestion (save DC 13) from it; each spell can be cast once, then not again until the next dawn." }
];

// Make the object saved as character.specialItem (used by the character sheet
// and the AI Game Master's setup, so both save items the same way).
function makeSrdItem(itemName, appearance) {
  const chosen = findByName(MAGIC_ITEMS, itemName);
  if (!chosen) return null;
  return {
    source: "srd",
    name: chosen.name,
    type: chosen.type,
    rarity: chosen.rarity,
    attunement: chosen.attunement,
    attuned: true,   // the character starts out bonded to it; they can untick this on the sheet
    powers: chosen.powers,
    appearance: appearance
  };
}

function makeCustomItem(itemName, type, powers, appearance) {
  return { source: "custom", name: itemName, type: type, rarity: "", attunement: "", powers: powers, appearance: appearance };
}

// The kinds of item a player can pick for a custom item.
const ITEM_TYPES = ["Weapon", "Armor or shield", "Ring", "Staff", "Wand", "Rod", "Wondrous item", "Potion or scroll", "Other"];

// ---------- Spellcasting (SRD 5.2.1: each class's features table, and "Multiclassing") ----------
//   ability:  the spellcasting ability     kind: "full", "half" (Paladin, Ranger) or "pact" (Warlock)
//   cantrips / prepared: how many you know / prepare, by CLASS level (index 0 = level 1)
//   pactSlots / pactLevel: a Warlock's slots and their level, by class level
// Spell slots for everyone but Warlocks come from MULTICLASS_SLOTS (below), because the
// SRD's single-class tables match it: full casters use their level, half casters half their
// level rounded up (checked against every class table when this data was made).
const SPELLCASTING = {
  Bard: {
    ability: "cha", kind: "full",
    cantrips: [2, 2, 2, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4],
    prepared: [4, 5, 6, 7, 9, 10, 11, 12, 14, 15, 16, 16, 17, 17, 18, 18, 19, 20, 21, 22],
  },
  Cleric: {
    ability: "wis", kind: "full",
    cantrips: [3, 3, 3, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5],
    prepared: [4, 5, 6, 7, 9, 10, 11, 12, 14, 15, 16, 16, 17, 17, 18, 18, 19, 20, 21, 22],
  },
  Druid: {
    ability: "wis", kind: "full",
    cantrips: [2, 2, 2, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4],
    prepared: [4, 5, 6, 7, 9, 10, 11, 12, 14, 15, 16, 16, 17, 17, 18, 18, 19, 20, 21, 22],
  },
  Paladin: {
    ability: "cha", kind: "half",
    cantrips: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    prepared: [2, 3, 4, 5, 6, 6, 7, 7, 9, 9, 10, 10, 11, 11, 12, 12, 14, 14, 15, 15],
  },
  Ranger: {
    ability: "wis", kind: "half",
    cantrips: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    prepared: [2, 3, 4, 5, 6, 6, 7, 7, 9, 9, 10, 10, 11, 11, 12, 12, 14, 14, 15, 15],
  },
  Sorcerer: {
    ability: "cha", kind: "full",
    cantrips: [4, 4, 4, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6],
    prepared: [2, 4, 6, 7, 9, 10, 11, 12, 14, 15, 16, 16, 17, 17, 18, 18, 19, 20, 21, 22],
  },
  Warlock: {
    ability: "cha", kind: "pact",
    cantrips: [2, 2, 2, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4],
    prepared: [2, 3, 4, 5, 6, 7, 8, 9, 10, 10, 11, 11, 12, 12, 13, 13, 14, 14, 15, 15],
    pactSlots: [1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4],
    pactLevel: [1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5],
  },
  Wizard: {
    ability: "int", kind: "full",
    cantrips: [3, 3, 3, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5],
    prepared: [4, 5, 6, 7, 9, 10, 11, 12, 14, 15, 16, 16, 17, 18, 19, 21, 22, 23, 24, 25],
  }
};

// Spell slots by "caster level" 1-20: [level 1 slots, level 2 slots, ... level 9 slots].
// (SRD "Multiclass Spellcaster" table)
const MULTICLASS_SLOTS = [
  [2, 0, 0, 0, 0, 0, 0, 0, 0],
  [3, 0, 0, 0, 0, 0, 0, 0, 0],
  [4, 2, 0, 0, 0, 0, 0, 0, 0],
  [4, 3, 0, 0, 0, 0, 0, 0, 0],
  [4, 3, 2, 0, 0, 0, 0, 0, 0],
  [4, 3, 3, 0, 0, 0, 0, 0, 0],
  [4, 3, 3, 1, 0, 0, 0, 0, 0],
  [4, 3, 3, 2, 0, 0, 0, 0, 0],
  [4, 3, 3, 3, 1, 0, 0, 0, 0],
  [4, 3, 3, 3, 2, 0, 0, 0, 0],
  [4, 3, 3, 3, 2, 1, 0, 0, 0],
  [4, 3, 3, 3, 2, 1, 0, 0, 0],
  [4, 3, 3, 3, 2, 1, 1, 0, 0],
  [4, 3, 3, 3, 2, 1, 1, 0, 0],
  [4, 3, 3, 3, 2, 1, 1, 1, 0],
  [4, 3, 3, 3, 2, 1, 1, 1, 0],
  [4, 3, 3, 3, 2, 1, 1, 1, 1],
  [4, 3, 3, 3, 3, 1, 1, 1, 1],
  [4, 3, 3, 3, 3, 2, 1, 1, 1],
  [4, 3, 3, 3, 3, 2, 2, 1, 1]
];

// ---------- Weapons (SRD 5.2.1 "Weapons" table) ----------
//   damage: the die rolled     type: damage type     props: weapon properties
//   range: for thrown and ammunition weapons (normal/long, in feet)
//   versatile: the bigger die when used with two hands     mastery: its Weapon Mastery property
const WEAPONS = [
  // Simple melee
  { name: "Club",          category: "Simple",  kind: "Melee",  damage: "1d4",  type: "Bludgeoning", props: ["Light"], mastery: "Slow" },
  { name: "Dagger",        category: "Simple",  kind: "Melee",  damage: "1d4",  type: "Piercing",    props: ["Finesse", "Light", "Thrown"], range: "20/60", mastery: "Nick" },
  { name: "Greatclub",     category: "Simple",  kind: "Melee",  damage: "1d8",  type: "Bludgeoning", props: ["Two-Handed"], mastery: "Push" },
  { name: "Handaxe",       category: "Simple",  kind: "Melee",  damage: "1d6",  type: "Slashing",    props: ["Light", "Thrown"], range: "20/60", mastery: "Vex" },
  { name: "Javelin",       category: "Simple",  kind: "Melee",  damage: "1d6",  type: "Piercing",    props: ["Thrown"], range: "30/120", mastery: "Slow" },
  { name: "Light Hammer",  category: "Simple",  kind: "Melee",  damage: "1d4",  type: "Bludgeoning", props: ["Light", "Thrown"], range: "20/60", mastery: "Nick" },
  { name: "Mace",          category: "Simple",  kind: "Melee",  damage: "1d6",  type: "Bludgeoning", props: [], mastery: "Sap" },
  { name: "Quarterstaff",  category: "Simple",  kind: "Melee",  damage: "1d6",  type: "Bludgeoning", props: ["Versatile"], versatile: "1d8", mastery: "Topple" },
  { name: "Sickle",        category: "Simple",  kind: "Melee",  damage: "1d4",  type: "Slashing",    props: ["Light"], mastery: "Nick" },
  { name: "Spear",         category: "Simple",  kind: "Melee",  damage: "1d6",  type: "Piercing",    props: ["Thrown", "Versatile"], range: "20/60", versatile: "1d8", mastery: "Sap" },
  // Simple ranged
  { name: "Dart",          category: "Simple",  kind: "Ranged", damage: "1d4",  type: "Piercing",    props: ["Finesse", "Thrown"], range: "20/60", mastery: "Vex" },
  { name: "Light Crossbow", category: "Simple", kind: "Ranged", damage: "1d8",  type: "Piercing",    props: ["Ammunition", "Loading", "Two-Handed"], range: "80/320", mastery: "Slow" },
  { name: "Shortbow",      category: "Simple",  kind: "Ranged", damage: "1d6",  type: "Piercing",    props: ["Ammunition", "Two-Handed"], range: "80/320", mastery: "Vex" },
  { name: "Sling",         category: "Simple",  kind: "Ranged", damage: "1d4",  type: "Bludgeoning", props: ["Ammunition"], range: "30/120", mastery: "Slow" },
  // Martial melee
  { name: "Battleaxe",     category: "Martial", kind: "Melee",  damage: "1d8",  type: "Slashing",    props: ["Versatile"], versatile: "1d10", mastery: "Topple" },
  { name: "Flail",         category: "Martial", kind: "Melee",  damage: "1d8",  type: "Bludgeoning", props: [], mastery: "Sap" },
  { name: "Glaive",        category: "Martial", kind: "Melee",  damage: "1d10", type: "Slashing",    props: ["Heavy", "Reach", "Two-Handed"], mastery: "Graze" },
  { name: "Greataxe",      category: "Martial", kind: "Melee",  damage: "1d12", type: "Slashing",    props: ["Heavy", "Two-Handed"], mastery: "Cleave" },
  { name: "Greatsword",    category: "Martial", kind: "Melee",  damage: "2d6",  type: "Slashing",    props: ["Heavy", "Two-Handed"], mastery: "Graze" },
  { name: "Halberd",       category: "Martial", kind: "Melee",  damage: "1d10", type: "Slashing",    props: ["Heavy", "Reach", "Two-Handed"], mastery: "Cleave" },
  { name: "Lance",         category: "Martial", kind: "Melee",  damage: "1d10", type: "Piercing",    props: ["Heavy", "Reach", "Two-Handed (unless mounted)"], mastery: "Topple" },
  { name: "Longsword",     category: "Martial", kind: "Melee",  damage: "1d8",  type: "Slashing",    props: ["Versatile"], versatile: "1d10", mastery: "Sap" },
  { name: "Maul",          category: "Martial", kind: "Melee",  damage: "2d6",  type: "Bludgeoning", props: ["Heavy", "Two-Handed"], mastery: "Topple" },
  { name: "Morningstar",   category: "Martial", kind: "Melee",  damage: "1d8",  type: "Piercing",    props: [], mastery: "Sap" },
  { name: "Pike",          category: "Martial", kind: "Melee",  damage: "1d10", type: "Piercing",    props: ["Heavy", "Reach", "Two-Handed"], mastery: "Push" },
  { name: "Rapier",        category: "Martial", kind: "Melee",  damage: "1d8",  type: "Piercing",    props: ["Finesse"], mastery: "Vex" },
  { name: "Scimitar",      category: "Martial", kind: "Melee",  damage: "1d6",  type: "Slashing",    props: ["Finesse", "Light"], mastery: "Nick" },
  { name: "Shortsword",    category: "Martial", kind: "Melee",  damage: "1d6",  type: "Piercing",    props: ["Finesse", "Light"], mastery: "Vex" },
  { name: "Trident",       category: "Martial", kind: "Melee",  damage: "1d8",  type: "Piercing",    props: ["Thrown", "Versatile"], range: "20/60", versatile: "1d10", mastery: "Topple" },
  { name: "Warhammer",     category: "Martial", kind: "Melee",  damage: "1d8",  type: "Bludgeoning", props: ["Versatile"], versatile: "1d10", mastery: "Push" },
  { name: "War Pick",      category: "Martial", kind: "Melee",  damage: "1d8",  type: "Piercing",    props: ["Versatile"], versatile: "1d10", mastery: "Sap" },
  { name: "Whip",          category: "Martial", kind: "Melee",  damage: "1d4",  type: "Slashing",    props: ["Finesse", "Reach"], mastery: "Slow" },
  // Martial ranged
  { name: "Blowgun",       category: "Martial", kind: "Ranged", damage: "1",    type: "Piercing",    props: ["Ammunition", "Loading"], range: "25/100", mastery: "Vex" },
  { name: "Hand Crossbow", category: "Martial", kind: "Ranged", damage: "1d6",  type: "Piercing",    props: ["Ammunition", "Light", "Loading"], range: "30/120", mastery: "Vex" },
  { name: "Heavy Crossbow", category: "Martial", kind: "Ranged", damage: "1d10", type: "Piercing",   props: ["Ammunition", "Heavy", "Loading", "Two-Handed"], range: "100/400", mastery: "Push" },
  { name: "Longbow",       category: "Martial", kind: "Ranged", damage: "1d8",  type: "Piercing",    props: ["Ammunition", "Heavy", "Two-Handed"], range: "150/600", mastery: "Slow" },
  { name: "Musket",        category: "Martial", kind: "Ranged", damage: "1d12", type: "Piercing",    props: ["Ammunition", "Loading", "Two-Handed"], range: "40/120", mastery: "Slow" },
  { name: "Pistol",        category: "Martial", kind: "Ranged", damage: "1d10", type: "Piercing",    props: ["Ammunition", "Loading"], range: "30/90", mastery: "Vex" }
];

// ---------- Armor (SRD 5.2.1 "Armor" table) ----------
//   base: the AC number     dexMax: how much Dex can add (null = all of it, 0 = none)
//   strength: the Strength score needed, or your Speed drops by 10 ft
//   stealth: true = Disadvantage on Dexterity (Stealth) checks
const ARMOR = [
  { name: "Padded Armor",          category: "Light",  base: 11, dexMax: null, stealth: true },
  { name: "Leather Armor",         category: "Light",  base: 11, dexMax: null },
  { name: "Studded Leather Armor", category: "Light",  base: 12, dexMax: null },
  { name: "Hide Armor",            category: "Medium", base: 12, dexMax: 2 },
  { name: "Chain Shirt",           category: "Medium", base: 13, dexMax: 2 },
  { name: "Scale Mail",            category: "Medium", base: 14, dexMax: 2, stealth: true },
  { name: "Breastplate",           category: "Medium", base: 14, dexMax: 2 },
  { name: "Half Plate Armor",      category: "Medium", base: 15, dexMax: 2, stealth: true },
  { name: "Ring Mail",             category: "Heavy",  base: 14, dexMax: 0, stealth: true },
  { name: "Chain Mail",            category: "Heavy",  base: 16, dexMax: 0, strength: 13, stealth: true },
  { name: "Splint Armor",          category: "Heavy",  base: 17, dexMax: 0, strength: 15, stealth: true },
  { name: "Plate Armor",           category: "Heavy",  base: 18, dexMax: 0, strength: 15, stealth: true }
];
const SHIELD_BONUS = 2;

// ---------- Weapon and armor training, by class (SRD "Core ... Traits") ----------
//   weapons: "simple", "martial", "martialLight" (Monk), "martialFinesseOrLight" (Rogue)
//   armor: "light", "medium", "heavy", "shield"
// A SECOND class (multiclassing) only gives part of this: see "multiclass".
const CLASS_TRAINING = {
  Barbarian: { weapons: ["simple", "martial"], armor: ["light", "medium", "shield"], multiclass: { weapons: ["martial"], armor: ["shield"] } },
  Bard:      { weapons: ["simple"], armor: ["light"], multiclass: { weapons: [], armor: ["light"] } },
  Cleric:    { weapons: ["simple"], armor: ["light", "medium", "shield"], multiclass: { weapons: [], armor: ["light", "medium", "shield"] } },
  Druid:     { weapons: ["simple"], armor: ["light", "shield"], multiclass: { weapons: [], armor: ["light", "shield"] } },
  Fighter:   { weapons: ["simple", "martial"], armor: ["light", "medium", "heavy", "shield"], multiclass: { weapons: ["martial"], armor: ["light", "medium", "shield"] } },
  Monk:      { weapons: ["simple", "martialLight"], armor: [], multiclass: { weapons: [], armor: [] } },
  Paladin:   { weapons: ["simple", "martial"], armor: ["light", "medium", "heavy", "shield"], multiclass: { weapons: ["martial"], armor: ["light", "medium", "shield"] } },
  Ranger:    { weapons: ["simple", "martial"], armor: ["light", "medium", "shield"], multiclass: { weapons: ["martial"], armor: ["light", "medium", "shield"] } },
  Rogue:     { weapons: ["simple", "martialFinesseOrLight"], armor: ["light"], multiclass: { weapons: [], armor: ["light"] } },
  Sorcerer:  { weapons: ["simple"], armor: [], multiclass: { weapons: [], armor: [] } },
  Warlock:   { weapons: ["simple"], armor: ["light"], multiclass: { weapons: [], armor: ["light"] } },
  Wizard:    { weapons: ["simple"], armor: [], multiclass: { weapons: [], armor: [] } }
};

// The six scores everyone can use instead of rolling.
const STANDARD_ARRAY = [15, 14, 13, 12, 10, 8];

// Where each class wants its scores, best first. The class's Primary Ability
// always comes first, then usually Constitution (more HP). This is our own
// suggestion for beginners; players can still move any number by hand.
const ABILITY_ORDER_BY_CLASS = {
  Barbarian: ["str", "con", "dex", "wis", "cha", "int"],
  Bard:      ["cha", "dex", "con", "wis", "int", "str"],
  Cleric:    ["wis", "con", "str", "cha", "int", "dex"],
  Druid:     ["wis", "con", "dex", "int", "cha", "str"],
  Fighter:   ["str", "con", "dex", "wis", "cha", "int"],
  Monk:      ["dex", "wis", "con", "str", "int", "cha"],
  Paladin:   ["str", "cha", "con", "wis", "dex", "int"],
  Ranger:    ["dex", "wis", "con", "str", "int", "cha"],
  Rogue:     ["dex", "con", "int", "wis", "cha", "str"],
  Sorcerer:  ["cha", "con", "dex", "wis", "int", "str"],
  Warlock:   ["cha", "con", "dex", "wis", "int", "str"],
  Wizard:    ["int", "con", "dex", "wis", "cha", "str"]
};

// The best order for a hero. With a second class, that class's Primary
// Ability moves up right after the first class's, because multiclassing
// needs 13 or more in both.
function getAbilityOrder(firstClass, secondClass) {
  const order = (firstClass && ABILITY_ORDER_BY_CLASS[firstClass.name] ||
                 ["str", "dex", "con", "int", "wis", "cha"]).slice();
  if (!secondClass) return order;

  let mustBeHigh = [];
  if (firstClass) mustBeHigh = firstClass.primaryAnyOne ? [order[0]] : firstClass.primary.slice();
  // Fighter needs only ONE of Str/Dex, so their first choice is enough.
  const secondNeeds = secondClass.primaryAnyOne ? [secondClass.primary[0]] : secondClass.primary;
  for (const key of secondNeeds) {
    if (!mustBeHigh.includes(key)) mustBeHigh.push(key);
  }
  const rest = order.filter(function (key) { return !mustBeHigh.includes(key); });
  return mustBeHigh.concat(rest);
}

// Pair the numbers with the order: the biggest number goes to the most
// important ability. Returns { str: positionInList, dex: ..., ... }.
function placeScores(numbers, order) {
  const positions = numbers.map(function (number, index) { return index; });
  positions.sort(function (a, b) { return numbers[b] - numbers[a]; });   // biggest first
  const assignments = {};
  order.forEach(function (key, rank) {
    assignments[key] = positions[rank];
  });
  return assignments;
}

// The background's +2 and +1 go to its two abilities that matter most.
function pickBackgroundBonus(backgroundAbilities, order) {
  const ranked = backgroundAbilities.slice().sort(function (a, b) {
    return order.indexOf(a) - order.indexOf(b);
  });
  return { plusTwo: ranked[0], plusOne: ranked[1] };
}

// Point Cost method (SRD "Ability Score Point Costs"): every ability starts at 8
// and you have 27 points to spend. Scores can only be 8 to 15 this way.
const POINT_BUY_BUDGET = 27;
const POINT_COSTS = { 8: 0, 9: 1, 10: 2, 11: 3, 12: 4, 13: 5, 14: 7, 15: 9 };
const POINT_BUY_MIN = 8;
const POINT_BUY_MAX = 15;

// Total points spent on a set of scores like { str: 15, dex: 14, ... }.
function getPointCost(scores) {
  let total = 0;
  for (const key in scores) {
    total = total + POINT_COSTS[scores[key]];
  }
  return total;
}

// ---------- Conditions (paraphrased from the SRD 5.2.1 "Rules Glossary") ----------
// "Rules in brief": a quick refresher in our own words (Library and the GM Screen's books).
const RULES_BRIEF = [
  { title: "How a turn works", lines: [
    "Fights are played in rounds of about 6 seconds. At the start, everyone rolls Initiative (a Dexterity check) to set the turn order.",
    "On your turn you can move up to your Speed and take one action. Some features add a bonus action. You also get one reaction per round, such as an opportunity attack when an enemy leaves your reach." ] },
  { title: "Ability checks, saves and Difficulty Classes", lines: [
    "To try something risky, roll a d20 and add the right ability modifier (and your proficiency bonus if you're trained). Meet or beat the Difficulty Class (DC) to succeed.",
    "Typical DCs: Very easy 5, Easy 10, Medium 15, Hard 20, Very hard 25, Nearly impossible 30.",
    "A saving throw works the same way: you roll to resist something, like a fireball or poison. Your Passive Perception is 10 plus your Perception bonus." ] },
  { title: "Advantage and Disadvantage", lines: [
    "With Advantage you roll two d20s and take the higher. With Disadvantage you take the lower.",
    "Several sources of Advantage still only give you one extra die, and if you have both Advantage and Disadvantage they cancel out." ] },
  { title: "Attacks, damage and Armor Class", lines: [
    "To attack, roll a d20 and add your attack bonus. If the total meets or beats the target's Armor Class (AC), you hit and roll damage.",
    "A natural 20 always hits and is a critical hit: roll the damage dice twice. A natural 1 always misses." ] },
  { title: "Actions you can take", lines: [
    "Attack: make an attack. Dash: gain extra movement equal to your Speed. Disengage: your movement doesn't provoke opportunity attacks. Dodge: attacks against you are at a disadvantage until your next turn.",
    "Help: give an ally Advantage on a check or attack. Hide: try to slip out of sight. Influence: persuade or scare someone. Magic: cast a spell or use a magic item.",
    "Ready: prepare a reaction to a trigger. Search: look for something. Study: recall lore or investigate. Utilize: use an object." ] },
  { title: "Hit Points, resting and dying", lines: [
    "Damage lowers your Hit Points (HP). At 0 HP you fall unconscious and make death saving throws on your turns: roll a d20, 10 or more is a success, and three successes make you stable. Three failures mean death. A natural 20 brings you back with 1 HP, and a natural 1 counts as two failures.",
    "A Short Rest (about an hour) lets you spend Hit Point Dice to heal. A Long Rest (about 8 hours) restores all your HP, some Hit Dice, and your spell slots." ] },
  { title: "Moving on a grid", lines: [
    "Each square is 5 feet. Moving costs 1 square per step, including diagonals. Difficult terrain costs 2 squares to enter. You can't cut the corner of a wall diagonally.",
    "To measure the range between two creatures, count the squares between them by the shortest route." ] }
];

const CONDITIONS = [
  { name: "Blinded",       text: "Can't see, and automatically fails any check that needs sight. Attacks against it have advantage; its attacks have disadvantage." },
  { name: "Charmed",       text: "Can't attack the charmer or target them with harmful abilities or magic. The charmer has advantage on social checks against it." },
  { name: "Deafened",      text: "Can't hear, and automatically fails any check that needs hearing." },
  { name: "Exhaustion",    text: "Stacks in levels 1–6. Each level gives −2 to every d20 test and −5 ft of speed. Level 6 means death. A long rest removes one level." },
  { name: "Frightened",    text: "Disadvantage on ability checks and attacks while the source of fear is in sight. Can't willingly move closer to it." },
  { name: "Grappled",      text: "Speed is 0. Disadvantage on attacks against anyone except the grappler. The grappler can drag it along (at extra movement cost)." },
  { name: "Incapacitated", text: "Can't take actions, bonus actions or reactions. Concentration ends, and it can't speak." },
  { name: "Invisible",     text: "Can't be seen without special senses. Attacks against it have disadvantage; its attacks have advantage. Advantage on initiative." },
  { name: "Paralyzed",     text: "Incapacitated, speed 0. Automatically fails Strength and Dexterity saves. Attacks against it have advantage, and hits from within 5 ft are critical hits." },
  { name: "Petrified",     text: "Turned to stone: incapacitated, speed 0. Automatically fails Strength and Dexterity saves; attacks against it have advantage. Resistant to all damage and immune to poison." },
  { name: "Poisoned",      text: "Disadvantage on attack rolls and ability checks." },
  { name: "Prone",         text: "Can only crawl, or spend half its speed to stand up. Its attacks have disadvantage. Attacks against it have advantage within 5 ft, disadvantage from farther away." },
  { name: "Restrained",    text: "Speed 0. Attacks against it have advantage; its attacks have disadvantage. Disadvantage on Dexterity saves." },
  { name: "Stunned",       text: "Incapacitated. Automatically fails Strength and Dexterity saves. Attacks against it have advantage." },
  { name: "Unconscious",   text: "Incapacitated and prone, drops what it's holding, unaware of its surroundings. Speed 0, fails Strength and Dexterity saves. Attacks against it have advantage, and hits from within 5 ft are critical hits." }
];

// ---------- Encounter difficulty (SRD 5.2.1 "Combat Encounters": XP Budget per Character) ----------
// By the party's level: [Low, Moderate, High] XP for EACH character. Multiply by the number of heroes.
const XP_BUDGET = {
  1: [50, 75, 100], 2: [100, 150, 200], 3: [150, 225, 400], 4: [250, 375, 500], 5: [500, 750, 1100],
  6: [600, 1000, 1400], 7: [750, 1300, 1700], 8: [1000, 1700, 2100], 9: [1300, 2000, 2600], 10: [1600, 2300, 3100],
  11: [1900, 2900, 4100], 12: [2200, 3700, 4700], 13: [2600, 4200, 5400], 14: [2900, 4900, 6200], 15: [3300, 5400, 7800],
  16: [3800, 6100, 9800], 17: [4500, 7200, 11700], 18: [5000, 8700, 14200], 19: [5500, 10700, 17200], 20: [6400, 13200, 22000]
};

// The three budgets for a whole party: { low, moderate, high }.
function getEncounterBudgets(level, partySize) {
  const row = XP_BUDGET[Math.min(Math.max(Math.round(level), 1), 20)];
  return { low: row[0] * partySize, moderate: row[1] * partySize, high: row[2] * partySize };
}

// "Low", "Moderate" or "High" for this much monster XP (or "Over High", or "Below Low").
function describeEncounterXp(xp, level, partySize) {
  const budgets = getEncounterBudgets(level, partySize);
  if (xp > budgets.high) return "Over High";
  if (xp > budgets.moderate) return "High";
  if (xp > budgets.low) return "Moderate";
  return xp > 0 ? "Low" : "None";
}

// =====================================================================
// LOOKUP HELPERS
// =====================================================================

// Find an item in a list by its name, e.g. findByName(CLASSES, "Wizard").
function findByName(list, name) {
  return list.find(function (item) {
    return item.name === name;
  });
}

// Turn "str" into "Strength".
function abilityName(key) {
  const ability = ABILITIES.find(function (a) {
    return a.key === key;
  });
  return ability.name;
}

// =====================================================================
// RULE CALCULATIONS
// Everything a character sheet can work out from the rules.
// =====================================================================

// Score 10-11 -> +0, 12-13 -> +1, 8-9 -> -1, 16 -> +3, and so on.
function getModifier(score) {
  return Math.floor((score - 10) / 2);
}

// ---------- Special item effects ----------

// The effects of the character's special item, but ONLY if it is working right now.
// Rules (SRD "Attunement"): an item that requires attunement only gives its magical
// benefits while you are attuned to it. A custom item has no automatic effects.
// =====================================================================
// 🌱 ITEM GROWTH: special items level up with their owner. A hero's "item level" is 1 at
// levels 1-4, 2 at level 5, 3 at level 11 and 4 at level 17. As it grows, an item's numbers get
// stronger: a +1 weapon becomes +2 (item level 3) and +3 (item level 4), and +1 Armor Class or
// +1 to saving throws becomes +2 at item level 4. (The most a weapon gets is +3, like the rules.)
// =====================================================================
const ITEM_GROWTH_LEVELS = [5, 11, 17];
function itemLevelFor(character) {
  const level = Number(character && character.level) || 1;
  return 1 + ITEM_GROWTH_LEVELS.filter(function (l) { return level >= l; }).length;
}
function growItemEffects(effects, itemLevel) {
  const out = Object.assign({}, effects);
  if (out.weaponBonus) out.weaponBonus = Math.min(3, out.weaponBonus + Math.max(0, itemLevel - 2));
  if (out.ac) out.ac = out.ac + (itemLevel >= 4 ? 1 : 0);
  if (out.saves) out.saves = out.saves + (itemLevel >= 4 ? 1 : 0);
  return out;
}
// One line about how the hero's items have grown, for the sheet (and the level-up message)
function describeItemGrowth(character) {
  const level = itemLevelFor(character);
  const next = ITEM_GROWTH_LEVELS.find(function (l) { return (Number(character.level) || 1) < l; });
  return "🌱 Item level " + level + " of 4: your special items grow stronger as you level up (at levels 5, 11 and 17)." +
    (next ? " Next growth at level " + next + "." : " They're fully grown!");
}

function getActiveItemEffects(character) {
  // The main item (an SRD item counts only while attuned), plus every item made in the
  // Special Item Workshop (its powers come from ITEM_POWERS, never from typed text)
  let total = {};
  const item = character.specialItem;
  if (item && item.source === "srd") {
    const data = findByName(MAGIC_ITEMS, item.name);
    if (data && data.effects && !(data.attunement && item.attuned === false)) total = mergeItemEffects(total, growItemEffects(data.effects, itemLevelFor(character)));
  }
  for (const each of getSpecialItems(character)) {
    if (each.source === "shop") total = mergeItemEffects(total, growItemEffects(shopItemEffects(each), itemLevelFor(character)));
  }
  return total;
}

// Add two items' effects together: numbers add up, lists join, the best score wins
function mergeItemEffects(a, b) {
  const out = Object.assign({}, a);
  for (const key in b) {
    const v = b[key];
    if (typeof v === "number" && key !== "minSpeed") out[key] = (out[key] || 0) + v;
    else if (key === "minSpeed") out[key] = Math.max(out[key] || 0, v);
    else if (Array.isArray(v)) out[key] = (out[key] || []).concat(v.filter(function (x) { return !(out[key] || []).includes(x); }));
    else if (key === "setAbility") {
      out.setAbility = Object.assign({}, out.setAbility || {});
      for (const k in v) out.setAbility[k] = Math.max(out.setAbility[k] || 0, v[k]);
    } else out[key] = v;
  }
  return out;
}

// All of a hero's special items: the main one first, then any more (character.moreItems)
function getSpecialItems(character) {
  return [character.specialItem].concat(Array.isArray(character.moreItems) ? character.moreItems : []).filter(function (i) {
    return i && typeof i === "object" && i.name;
  });
}

// ---------------------------------------------------------------------
// Special items show up everywhere the hero looks: every special item is
// written in the inventory (as "✨ Name"), and a special WEAPON is also on
// the weapon list, so it's one of the hero's attacks straight away.
// ---------------------------------------------------------------------
// Words in a weapon's name or looks → the ordinary weapon it's built on (longest words first).
const SPECIAL_WEAPON_WORDS = [
  ["hand crossbow", "Hand Crossbow"], ["heavy crossbow", "Heavy Crossbow"], ["light hammer", "Light Hammer"], ["war pick", "War Pick"],
  ["greatsword", "Greatsword"], ["longsword", "Longsword"], ["shortsword", "Shortsword"], ["greataxe", "Greataxe"], ["battleaxe", "Battleaxe"],
  ["handaxe", "Handaxe"], ["warhammer", "Warhammer"], ["greatclub", "Greatclub"], ["quarterstaff", "Quarterstaff"], ["morningstar", "Morningstar"],
  ["longbow", "Longbow"], ["shortbow", "Shortbow"], ["crossbow", "Light Crossbow"], ["blowgun", "Blowgun"],
  ["rapier", "Rapier"], ["scimitar", "Scimitar"], ["cutlass", "Scimitar"], ["sabre", "Scimitar"], ["saber", "Scimitar"],
  ["glaive", "Glaive"], ["halberd", "Halberd"], ["pike", "Pike"], ["lance", "Lance"], ["trident", "Trident"], ["javelin", "Javelin"],
  ["spear", "Spear"], ["maul", "Maul"], ["mace", "Mace"], ["flail", "Flail"], ["sickle", "Sickle"], ["whip", "Whip"], ["club", "Club"],
  ["sling", "Sling"], ["dart", "Dart"], ["dagger", "Dagger"], ["knife", "Dagger"], ["musket", "Musket"], ["pistol", "Pistol"],
  ["hammer", "Warhammer"], ["axe", "Battleaxe"], ["staff", "Quarterstaff"], ["bow", "Longbow"], ["sword", "Longsword"], ["blade", "Longsword"]
];

function isSpecialWeapon(item) {
  return Boolean(item && /^weapon/i.test(String(item.type || "")));
}

// Which ordinary weapon a special weapon fights like (its dice, range and so on).
function specialWeaponBase(item) {
  if (!isSpecialWeapon(item)) return null;
  const chosen = item.baseWeapon && findByName(WEAPONS, item.baseWeapon);
  if (chosen) return chosen;
  const words = (String(item.name || "") + " " + String(item.appearance || "")).toLowerCase();
  for (const pair of SPECIAL_WEAPON_WORDS) {
    if (new RegExp("\\b" + pair[0]).test(words)) return findByName(WEAPONS, pair[1]);
  }
  return findByName(WEAPONS, "Longsword");
}

// The hero's special weapon with this name, if any.
function findSpecialWeapon(character, name) {
  return getSpecialItems(character).find(function (item) { return item.name === name && isSpecialWeapon(item); }) || null;
}

// Put every special item in the inventory (and special weapons on the weapon list),
// and take out the ones the hero no longer has. character.itemGear remembers what was added.
function syncSpecialItemGear(character) {
  if (!character || typeof character !== "object") return character;
  const items = getSpecialItems(character);
  const names = items.map(function (item) { return item.name; });
  const before = Array.isArray(character.itemGear) ? character.itemGear : [];
  let lines = String(character.inventory || "").split("\n");
  let weapons = Array.isArray(character.weapons) ? character.weapons.slice() : [];

  for (const old of before) {
    if (names.includes(old)) continue;
    lines = lines.filter(function (line) { return line.trim() !== "✨ " + old; });
    weapons = weapons.filter(function (w) { return w !== old; });
    if (character.magicWeapon === old) character.magicWeapon = "";
  }
  for (const item of items) {
    if (!lines.some(function (line) { return line.trim() === "✨ " + item.name; })) lines.push("✨ " + item.name);
    if (isSpecialWeapon(item) && !weapons.includes(item.name)) {
      weapons.unshift(item.name);   // first on the list: it's the hero's best weapon now
      const powers = Array.isArray(item.picks) ? item.picks.map(function (p) { return p.key; }) : [];
      if (powers.includes("weapon") && !character.magicWeapon) character.magicWeapon = item.name;
    }
  }
  character.inventory = lines.filter(function (line, i) { return line.trim() || i < lines.length - 1; }).join("\n").replace(/^\n+/, "");
  character.weapons = weapons;
  character.itemGear = names;
  return character;
}

// =====================================================================
// THE SPECIAL ITEM WORKSHOP (Equipment page → In-game gear → ✨ Special items)
// Pick powers from this list and the shop works out a (hefty) price and a rarity.
// Prices are based on the SRD 5.2.1 "Magic Item Rarity" values: Common 100 gp,
// Uncommon 400 gp, Rare 4,000 gp, Very Rare 40,000 gp. Powers that change the sheet's
// numbers have "effects"; the others are for the player and GM to run at the table.
// =====================================================================
const ITEM_POWERS = [
  { key: "trinket",    gp: 25,   label: "A small, harmless magic trick (describe it)", pick: "text" },
  { key: "light",      gp: 50,   label: "Glows like a torch whenever you want" },
  { key: "returning",  gp: 300,  label: "Flies back to your hand when thrown" },
  { key: "heal",       gp: 300,  label: "Heals 2d4 + 2 Hit Points, once a day" },
  { key: "darkvision", gp: 400,  label: "See in the dark (Darkvision 60 ft)" },
  { key: "water",      gp: 400,  label: "Breathe underwater" },
  { key: "stride",     gp: 500,  label: "Speed at least 30 ft, never slowed by heavy armor", effects: { minSpeed: 30 } },
  { key: "skill",      gp: 500,  label: "Advantage on one skill", pick: "skill" },
  { key: "climb",      gp: 600,  label: "Climb walls and ceilings like a spider", effects: { climbSpeed: true } },
  { key: "own",        gp: 750,  label: "Your own idea (your GM decides how it works)", pick: "text" },
  { key: "telepathy",  gp: 900,  label: "Talk mind to mind with someone up to 30 ft away" },
  { key: "weapon",     gp: 1000, label: "+1 to attack and damage rolls with weapons", effects: { weaponBonus: 1 } },
  { key: "spell1",     gp: 1200, label: "Cast a level 1 spell once a day", pick: "spell1" },
  { key: "ac",         gp: 1500, label: "+1 to Armor Class", effects: { ac: 1 } },
  { key: "saves",      gp: 2000, label: "+1 to every saving throw", effects: { saves: 1 } },
  { key: "resist",     gp: 2500, label: "Resistance to one kind of damage (take half)", pick: "damage" },
  { key: "spell2",     gp: 3000, label: "Cast a level 2 spell once a day", pick: "spell2" }
];
const DAMAGE_KINDS = ["Acid", "Bludgeoning", "Cold", "Fire", "Force", "Lightning", "Necrotic", "Piercing", "Poison", "Psychic", "Radiant", "Slashing", "Thunder"];

// picks: [{ key, choice }] → a clean list (known powers only, each once, at most 4)
function cleanItemPicks(picks) {
  const out = [];
  for (const p of Array.isArray(picks) ? picks : []) {
    const power = p && ITEM_POWERS.find(function (x) { return x.key === p.key; });
    if (!power || out.some(function (o) { return o.key === power.key; }) || out.length >= 4) continue;
    let choice = String(p.choice || "").replace(/[\u0000-\u001f]/g, " ").trim().slice(0, 120);
    if (power.pick === "skill" && !SKILLS.some(function (sk) { return sk.name === choice; })) choice = SKILLS[0].name;
    if (power.pick === "damage" && !DAMAGE_KINDS.includes(choice)) choice = "Fire";
    out.push({ key: power.key, choice: power.pick ? choice : "" });
  }
  return out;
}

// The price: every power adds up, each extra power makes it 25% dearer (combining magic is hard),
// and magic is never cheap: 20% on top, rounded to 10 gp.
function priceSpecialItem(picks) {
  const list = cleanItemPicks(picks);
  if (!list.length) return 0;
  let gp = list.reduce(function (sum, p) { return sum + ITEM_POWERS.find(function (x) { return x.key === p.key; }).gp; }, 0);
  gp = gp * (1 + 0.25 * (list.length - 1)) * 1.2;
  return Math.round(gp / 10) * 10;
}
function rarityForPrice(gp) {
  if (gp <= 100) return "Common";
  if (gp <= 500) return "Uncommon";
  if (gp <= 5000) return "Rare";
  if (gp <= 50000) return "Very Rare";
  return "Legendary";
}
// What the powers say, in words: "Advantage on one skill: Stealth; +1 to Armor Class"
function describeItemPicks(picks) {
  return cleanItemPicks(picks).map(function (p) {
    const power = ITEM_POWERS.find(function (x) { return x.key === p.key; });
    if (power.pick === "text") return p.choice || power.label;   // "own" and "trinket": the player's own words
    if (power.pick === "skill") return "Advantage on " + p.choice + " checks";
    if (power.pick === "damage") return "Resistance to " + p.choice.toLowerCase() + " damage (take half)";
    if (power.pick === "spell1" || power.pick === "spell2") return "Cast " + (p.choice || "a spell") + " once a day";
    return power.label;
  }).join("; ");
}
function shopItemEffects(item) {
  let total = {};
  for (const p of cleanItemPicks(item.picks)) {
    const power = ITEM_POWERS.find(function (x) { return x.key === p.key; });
    if (power.effects) total = mergeItemEffects(total, power.effects);
    if (power.pick === "skill") total = mergeItemEffects(total, { advantageSkills: [p.choice] });
  }
  return total;
}
function makeShopItem(name, type, picks, appearance) {
  const list = cleanItemPicks(picks);
  const gp = priceSpecialItem(list);
  return {
    source: "shop", name: String(name || "").trim().slice(0, 60) || "Mystery Item",
    type: ITEM_TYPES.includes(type) ? type : "Wondrous item",
    rarity: rarityForPrice(gp), attunement: "", gp: gp, picks: list,
    powers: describeItemPicks(list), appearance: String(appearance || "").trim().slice(0, 300)
  };
}
// Give a hero a new special item: the first one becomes the main item, the rest go in moreItems
function addSpecialItem(character, item) {
  if (!character.specialItem) character.specialItem = item;
  else character.moreItems = (Array.isArray(character.moreItems) ? character.moreItems : []).concat([item]).slice(0, 12);
  syncSpecialItemGear(character);
}
// 🔨 ITEM CRAFTING (a Dragon Table rule, not from the rulebook): melt two special items into one new,
// better ready-made item. It's worth at least as much as the better of the two, and at most a bit more than both
// together. Both old items are used up. A list item counts as 400 gp, a made-up one as 100 gp.
function craftValue(item) {
  if (item && Number(item.gp) > 0) return Number(item.gp);
  return item && item.source === "srd" ? 400 : 100;
}
function craftItems(character, first, second) {
  const items = getSpecialItems(character);
  const a = items[first], b = items[second];
  if (!a || !b || first === second) return { ok: false, message: "Pick two different special items to melt together." };
  const low = Math.max(craftValue(a), craftValue(b)), high = (craftValue(a) + craftValue(b)) * 1.2;
  const owned = items.map(function (it) { return it.name; });
  const all = readyMadeItems().filter(function (it) { return !owned.includes(it.name) && it.gp <= high; });
  let choices = all.filter(function (it) { return it.gp >= low; });
  if (!choices.length) choices = all.sort(function (x, y) { return y.gp - x.gp; }).slice(0, 5);   // nothing in the range: the best few below it
  if (!choices.length) return { ok: false, message: "The forge sputters: nothing new can be made from these two." };
  const made = choices[rollOneDie(choices.length) - 1];
  const keep = items.filter(function (it) { return it !== a && it !== b; });
  delete character.specialItem;
  character.moreItems = [];
  for (const it of keep) addSpecialItem(character, it);
  addSpecialItem(character, made);
  syncSpecialItemGear(character);
  return { ok: true, item: made, message: "🔨 " + a.name + " + " + b.name + " melt in the forge... and out comes " + made.name + " (" + made.rarity + ")! " + describeItemPicks(made.picks) };
}

function buySpecialItem(character, item, free) {
  const cp = item.gp * 100;
  if (!item.picks.length) return { ok: false, message: "Pick at least one power first." };
  if (!free && cp > coinsOf(character)) {
    return { ok: false, message: "Not enough coins: " + item.name + " costs " + formatCoins(cp) + ", and the purse has " + formatCoins(coinsOf(character)) + ". Save up, or ask your GM about a cheaper version." };
  }
  if (!free) character.coins = coinsOf(character) - cp;
  addSpecialItem(character, item);
  return { ok: true, message: "✨ " + character.name + " now carries " + item.name + "!" + (free ? " (Free: creator mode.)" : " Left in the purse: " + formatCoins(coinsOf(character)) + ".") };
}

// Item ideas that suit a hero's class: [name, type, picks, how it looks]. {N} = the hero's name.
const ITEM_IDEAS = {
  Barbarian: [["{N}'s Thunder Totem", "Wondrous item", [["resist", "Bludgeoning"], ["heal"]], "A bear-tooth necklace that hums before a storm"],
              ["Stormbreaker", "Weapon", [["weapon"], ["returning"]], "A heavy axe with lightning patterns down the blade"],
              ["{N}'s Wolfskin Mantle", "Wondrous item", [["stride"], ["darkvision"]], "A grey wolf pelt worn over the shoulders"],
              ["Bracers of the Mountain", "Wondrous item", [["saves"], ["skill", "Athletics"]], "Stone-studded bracers heavy as boulders"]],
  Bard:      [["{N}'s Silver Lute", "Wondrous item", [["skill", "Performance"], ["spell1", "Charm Person"]], "A lute with strings that glitter like moonlight"],
              ["Mask of a Thousand Smiles", "Wondrous item", [["skill", "Deception"], ["telepathy"]], "A painted mask that seems to wink"],
              ["{N}'s Golden Tuning Fork", "Wondrous item", [["spell1", "Thunderwave"]], "A fork that rings a note only friends can hear"],
              ["Ribbon of Applause", "Wondrous item", [["saves"], ["skill", "Persuasion"]], "A red silk ribbon that flutters when people clap"]],
  Cleric:    [["{N}'s Dawn Pendant", "Wondrous item", [["heal"], ["light"], ["resist", "Necrotic"]], "A golden sun on a chain, always warm"],
              ["Shield of the Faithful", "Armor or shield", [["ac"]], "A white shield with a holy symbol that glows faintly"],
              ["{N}'s Bell of Waking", "Wondrous item", [["spell1", "Healing Word"], ["skill", "Insight"]], "A little silver bell with a soft, clear chime"],
              ["Censer of Holy Smoke", "Wondrous item", [["spell1", "Bless"], ["resist", "Radiant"]], "A brass censer that smells of cedar and honey"]],
  Druid:     [["{N}'s Living Staff", "Staff", [["spell1", "Entangle"], ["climb"]], "A twisted branch that still grows leaves"],
              ["Seashell of the Tides", "Wondrous item", [["water"], ["skill", "Nature"]], "A spiral shell that always sounds like the sea"],
              ["{N}'s Acorn of Sleep", "Wondrous item", [["spell1", "Sleep"], ["trinket", "Smells of fresh forest after rain"]], "A golden acorn on a leather cord"],
              ["Antler Crown", "Wondrous item", [["telepathy"], ["skill", "Animal Handling"]], "A circlet of small deer antlers wrapped in ivy"]],
  Fighter:   [["{N}'s Oathblade", "Weapon", [["weapon"], ["light"]], "A sword with a name engraved in old letters"],
              ["Shield of the Last Stand", "Armor or shield", [["ac"], ["heal"]], "A battered shield that has never broken"],
              ["{N}'s Commander's Cloak", "Wondrous item", [["saves"], ["skill", "Intimidation"]], "A red cloak with a golden lion clasp"],
              ["Gauntlets of the Iron Grip", "Wondrous item", [["weapon"], ["skill", "Athletics"]], "Steel gauntlets that never let go"]],
  Monk:      [["{N}'s Wind-Step Sandals", "Wondrous item", [["stride"], ["climb"]], "Light straw sandals that never wear out"],
              ["Prayer Beads of Calm", "Wondrous item", [["saves"]], "Smooth wooden beads that click softly"],
              ["{N}'s Lotus Wraps", "Wondrous item", [["ac"]], "Simple cloth hand-wraps embroidered with white lotuses"],
              ["Gourd of Still Water", "Wondrous item", [["water"], ["heal"]], "A dried gourd that's always full of cool water"]],
  Paladin:   [["{N}'s Sunsteel Sword", "Weapon", [["weapon"], ["light"], ["resist", "Necrotic"]], "A sword that shines like dawn"],
              ["Helm of the Vow", "Armor or shield", [["saves"]], "A shining helmet with wings on the sides"],
              ["{N}'s Lion Banner", "Wondrous item", [["saves"], ["light"]], "A small banner with a golden lion that shines in the dark"],
              ["Gauntlet of Mercy", "Wondrous item", [["heal"], ["spell1", "Cure Wounds"]], "A white gauntlet with a heart engraved on the palm"]],
  Ranger:    [["{N}'s Hawk-Eye Bow", "Weapon", [["weapon"], ["darkvision"]], "A longbow carved with flying hawks"],
              ["Cloak of the Wild", "Wondrous item", [["skill", "Stealth"], ["climb"]], "A mossy green cloak that smells of pine"],
              ["{N}'s Hunting Horn", "Wondrous item", [["spell1", "Hunter's Mark"], ["skill", "Survival"]], "A carved ox horn that echoes far across the hills"],
              ["Boots of the Silent Trail", "Wondrous item", [["stride"], ["skill", "Stealth"]], "Soft boots that leave no tracks"]],
  Rogue:     [["{N}'s Shadow Dagger", "Weapon", [["weapon"], ["returning"]], "A black dagger that's hard to look at directly"],
              ["Gloves of Quiet Fingers", "Wondrous item", [["skill", "Sleight of Hand"], ["climb"]], "Thin grey gloves that make no sound"],
              ["{N}'s Moonleaf Cloak", "Wondrous item", [["skill", "Stealth"], ["climb"]], "A grey-green cloak that blends into shadows and smells of rain"],
              ["The Whisperwind Ring", "Ring", [["spell2", "Misty Step"], ["telepathy"]], "A thin silver ring shaped like a curl of wind"]],
  Sorcerer:  [["{N}'s Ember Heart", "Wondrous item", [["spell1", "Burning Hands"], ["resist", "Fire"]], "A red crystal that beats like a heart"],
              ["Crown of Sparks", "Wondrous item", [["spell2", "Scorching Ray"]], "A thin copper circlet crackling with sparks"],
              ["{N}'s Storm Pearl", "Wondrous item", [["resist", "Lightning"], ["spell1", "Thunderwave"]], "A pearl with a tiny storm swirling inside"],
              ["Scarf of Drifting", "Wondrous item", [["spell1", "Jump"], ["stride"]], "A long blue scarf that floats as if underwater"]],
  Warlock:   [["{N}'s Whispering Ring", "Ring", [["telepathy"], ["darkvision"]], "A black ring that whispers secrets at night"],
              ["Lantern of the Pact", "Wondrous item", [["light"], ["spell1", "Shield"]], "A lantern with a purple flame"],
              ["{N}'s Eye of Shadows", "Wondrous item", [["spell2", "Darkness"], ["darkvision"]], "A black glass eye on a chain that blinks on its own"],
              ["Contract of Ashes", "Wondrous item", [["resist", "Fire"], ["skill", "Deception"]], "A scorched scroll signed in glowing ink"]],
  Wizard:    [["{N}'s Star-Map Spellbook", "Wondrous item", [["spell1", "Magic Missile"], ["skill", "Arcana"]], "A spellbook whose pages show the night sky"],
              ["Owl-Eyed Spectacles", "Wondrous item", [["darkvision"], ["skill", "Investigation"]], "Round spectacles with golden owl frames"],
              ["{N}'s Pocket Familiar Bell", "Wondrous item", [["trinket", "Rings to call a tiny paper bird that carries notes"], ["skill", "History"]], "A brass bell no bigger than a thimble"],
              ["Robe of the Starry Night", "Wondrous item", [["spell1", "Shield"], ["saves"]], "A deep blue robe stitched with silver stars that twinkle"]]
};
// THE READY-MADE SHELF: special items anyone can buy in the Workshop.
// [name, kind, powers [[key, choice]], how it looks, who it suits]
const ITEM_CATALOG = [
  ["Lantern of the Lost", "Wondrous item", [["light"], ["darkvision"]], "A little brass lantern whose flame burns blue near danger", "Explorers"],
  ["Boots of the Long Road", "Wondrous item", [["stride"]], "Worn leather boots that never get blisters", "Travellers"],
  ["Frog-Song Amulet", "Wondrous item", [["water"], ["skill", "Athletics"]], "A green stone frog on a string that croaks in the rain", "Sailors and swimmers"],
  ["The Spider's Gloves", "Wondrous item", [["climb"], ["skill", "Sleight of Hand"]], "Black silk gloves with tiny hooks on the fingertips", "Thieves and climbers"],
  ["Healer's Satchel", "Wondrous item", [["heal"], ["skill", "Medicine"]], "A leather bag that always has one more bandage", "Anyone who looks after friends"],
  ["Shield of Many Battles", "Armor or shield", [["ac"]], "A dented old shield covered in scratched names", "Front-line fighters"],
  ["Ring of Quiet Thoughts", "Ring", [["telepathy"]], "A plain grey ring that feels cool when someone is thinking of you", "Spies and best friends"],
  ["Flame-Kissed Gauntlets", "Wondrous item", [["resist", "Fire"], ["light"]], "Red leather gauntlets that are always warm", "Dragon hunters"],
  ["Frostward Cloak", "Wondrous item", [["resist", "Cold"], ["stride"]], "A white fur cloak that sheds snow", "Mountain travellers"],
  ["Thunderstone Hammer", "Weapon", [["weapon"], ["returning"]], "A stone-headed hammer that rumbles when thrown", "Dwarves and fighters"],
  ["Wand of Sparks", "Wand", [["spell1", "Burning Hands"]], "A crooked wand that smells of matches", "Young wizards"],
  ["Staff of the Gentle Healer", "Staff", [["spell1", "Cure Wounds"], ["heal"]], "A white wooden staff with a sprig of mint growing from the top", "Clerics and druids"],
  ["Mirror of Many Faces", "Wondrous item", [["skill", "Deception"], ["spell1", "Disguise Self"]], "A silver hand mirror that never shows your real face", "Tricksters"],
  ["Owlfeather Quill", "Wondrous item", [["skill", "Investigation"], ["skill2", ""]], "A grey owl feather that writes by itself when you're asleep", "Scholars"],
  ["Amulet of the Brave", "Wondrous item", [["saves"]], "A bronze lion's head on a chain", "Anyone who needs courage"],
  ["Bracers of the Swift Arrow", "Wondrous item", [["weapon"], ["skill", "Perception"]], "Leather bracers stamped with feathers", "Archers and rangers"],
  ["Cloak of the Mist", "Wondrous item", [["spell2", "Misty Step"], ["skill", "Stealth"]], "A cloak that leaves wisps of fog behind you", "Rogues and escape artists"],
  ["Sunstone Pendant", "Wondrous item", [["light"], ["resist", "Necrotic"], ["heal"]], "A golden stone that glows like a tiny sunrise", "Monster hunters"],
  ["Crown of Whispers", "Wondrous item", [["telepathy"], ["spell1", "Charm Person"]], "A thin silver circlet that hums very quietly", "Leaders and bards"],
  ["Dragonscale Shield", "Armor or shield", [["ac"], ["resist", "Fire"]], "A shield of overlapping red scales, warm to the touch", "Brave knights"],
  ["Seven-League Sandals", "Wondrous item", [["stride"], ["climb"], ["spell1", "Jump"]], "Sandals with tiny wings stitched on the heels", "Monks and messengers"],
  ["The Everwarm Mug", "Wondrous item", [["trinket", "Any drink poured into it stays hot (or cold) forever"]], "A chunky clay mug with a smiling face", "Everyone (it's mostly for cocoa)"],
  ["Stormcaller's Horn", "Wondrous item", [["spell2", "Shatter"], ["resist", "Thunder"]], "A huge curved horn wrapped in copper wire", "Barbarians and storm lovers"],
  ["Ring of the Deep", "Ring", [["water"], ["resist", "Cold"], ["darkvision"]], "A ring of blue coral that is always a little damp", "Sea adventurers"],
  // Batch 2 (auto mode)
  ["Pocket Rainbow", "Wondrous item", [["trinket", "Throws a tiny rainbow across the room whenever you smile"]], "A glass marble with colours swirling inside", "Anyone who needs cheering up"],
  ["The Talking Hat", "Wondrous item", [["trinket", "Gives terrible advice in a posh voice"], ["skill", "History"]], "A floppy purple hat with a face stitched on the brim", "Wizards with a sense of humour"],
  ["Snowfall Snowglobe", "Wondrous item", [["resist", "Cold"], ["trinket", "Shake it and a little snow falls around you"]], "A snowglobe with a tiny mountain village inside", "Winter travellers"],
  ["Ghostlight Candle", "Wondrous item", [["light"], ["resist", "Necrotic"]], "A white candle whose flame never flickers, even in wind", "Ghost hunters"],
  ["Compass of True North", "Wondrous item", [["skill", "Survival"], ["trinket", "Always points to where you most want to go"]], "A brass compass with a needle shaped like a tiny arrow", "Explorers who get lost a lot"],
  ["Gloves of the Gentle Touch", "Wondrous item", [["skill", "Animal Handling"], ["heal"]], "Soft fawn-coloured gloves that animals love", "Animal lovers"],
  ["Helm of the Watchful Owl", "Armor or shield", [["darkvision"], ["skill", "Perception"]], "A bronze helmet shaped like an owl's face", "Night guards"],
  ["Anchor Pendant", "Wondrous item", [["saves"], ["water"]], "A silver anchor on a sailor's cord", "Sailors and captains"],
  ["Quickstep Anklet", "Wondrous item", [["stride"], ["skill", "Acrobatics"]], "A chain of tiny silver bells that never jingle", "Dancers and acrobats"],
  ["Storm-Iron Spear", "Weapon", [["weapon"], ["resist", "Lightning"]], "A black iron spear that crackles before a storm", "Warriors who like the weather"],
  ["Book of a Thousand Recipes", "Wondrous item", [["trinket", "Turns any plain food into a delicious meal"], ["skill", "Persuasion"]], "A gravy-stained cookbook that smells of cinnamon", "Cooks, and anyone who has to make friends with an ogre"],
  ["Shield of the Sunrise", "Armor or shield", [["ac"], ["light"], ["resist", "Radiant"]], "A gold shield painted with a rising sun", "Paladins and clerics"],
  // Batch 3 (auto mode): the big treasures, for heroes who've saved up
  ["Crown of the Dragon King", "Wondrous item", [["saves"], ["resist", "Fire"], ["telepathy"], ["skill", "Intimidation"]], "A crown of red-gold dragon scales with ruby eyes", "Rulers and very brave heroes"],
  ["Armor of the Last Knight", "Armor or shield", [["ac"], ["saves"], ["resist", "Slashing"]], "Silver plate armour with a knight's crest that glows faintly", "Knights who never give up"],
  ["Staff of the Four Winds", "Staff", [["spell2", "Gust of Wind"], ["resist", "Lightning"], ["stride"]], "A twisted grey staff that whistles in still air", "Wizards and druids"],
  ["Blade of the Endless Night", "Weapon", [["weapon"], ["spell2", "Darkness"], ["darkvision"], ["skill", "Stealth"]], "A black sword that drinks the light around it", "Rogues and warlocks"],
  ["Heart of the Mountain", "Wondrous item", [["ac"], ["resist", "Bludgeoning"], ["saves"]], "A fist-sized stone that beats very, very slowly", "Dwarves and goliaths"],
  ["Wings of the Phoenix Cloak", "Wondrous item", [["resist", "Fire"], ["heal"], ["spell2", "Misty Step"]], "A cloak of red and gold feathers that warms like a hearth", "Anyone who gets knocked down a lot"],
  ["Trident of the Deep King", "Weapon", [["weapon"], ["water"], ["resist", "Cold"], ["telepathy"]], "A coral trident set with pearls that glow under water", "Sea heroes and merfolk friends"],
  ["The Starlight Lute", "Wondrous item", [["spell1", "Sleep"], ["spell2", "Invisibility"], ["skill", "Performance"]], "A lute strung with threads of starlight", "Bards"],
  ["Gauntlets of the Storm Giant", "Wondrous item", [["weapon"], ["resist", "Thunder"], ["skill", "Athletics"]], "Huge blue gauntlets that crackle with tiny lightning", "Barbarians and fighters"],
  ["Mirror of the Moon", "Wondrous item", [["spell1", "Faerie Fire"], ["darkvision"], ["resist", "Necrotic"]], "A silver mirror that shows only moonlight", "Night watchers and ghost hunters"],
  ["Boots of the Wind Walker", "Wondrous item", [["stride"], ["climb"], ["spell2", "Misty Step"], ["skill", "Acrobatics"]], "Feather-light boots that leave no footprints", "Monks and scouts"],
  ["Amulet of the Hundred Lives", "Wondrous item", [["saves"], ["heal"], ["resist", "Poison"]], "A gold amulet with a hundred tiny hearts engraved on it", "Heroes who want to come home"],
  // Batch 4 (auto mode): keepsakes from the starter adventures
  ["Brightscale's Copper Scale", "Wondrous item", [["resist", "Acid"], ["skill", "Persuasion"]], "A copper dragon scale that's always warm and slightly giggly", "Friends of The Dragon Egg"],
  ["Professor Pickwick's Compass", "Wondrous item", [["skill", "Survival"], ["trinket", "Always points to the nearest water"]], "A battered brass compass with a dinosaur scratched on the lid", "Explorers of The Lost Valley"],
  ["Elsie's Silver Locket", "Wondrous item", [["resist", "Necrotic"], ["saves"]], "A silver locket with a tiny painted portrait inside", "Heroes of Greywater Manor"],
  ["Snikket's Tin Crown", "Wondrous item", [["resist", "Cold"], ["trinket", "Makes kobolds bow to you (mostly as a joke)"]], "A battered tin pot, worn as a crown", "Veterans of The Frozen Dragon"],
  ["Grumblegut's Riddle Stone", "Wondrous item", [["skill", "Investigation"], ["trinket", "Whispers a riddle when you're bored"]], "A smooth grey pebble with a question mark scratched on it", "Riddle lovers"],
  ["The Moon Pearl's Twin", "Wondrous item", [["water"], ["light"], ["telepathy"]], "A pearl that glows like a little full moon", "Friends of the merfolk"],
  ["Juniper's Spare Robe", "Wondrous item", [["resist", "Fire"], ["trinket", "Sparks harmlessly when you sneeze"]], "A slightly singed purple robe, fireproof (mostly)", "Survivors of The Fire Portal"],
  ["Mortimer's Unfrogging Draught", "Potion or scroll", [["trinket", "Undoes being turned into an animal, once"], ["heal"]], "A bottle of bright blue potion. NOT the green one.", "Anyone who might get frogged"],
  ["Varga's Saucepan Crown", "Wondrous item", [["skill", "Animal Handling"], ["trinket", "Rats think you're royalty"]], "A bent saucepan with a purple velvet lining", "Heroes of The Rat King"],
  ["The Queen's Gold Honey Jar", "Wondrous item", [["heal"], ["trinket", "Never runs out of honey"]], "A small golden jar of honey with a bee painted on the lid", "Friends of Beeton"],
  ["Jasper's Juggling Balls", "Wondrous item", [["skill", "Performance"], ["skill2", ""], ["trinket", "Always come back to your hands"]], "Three colourful balls with tiny bells inside", "Jesters and show-offs"],
  ["Skyclaw's Golden Feather", "Wondrous item", [["stride"], ["skill", "Perception"]], "A golden griffon feather as long as your arm", "Friends of The Caged Griffon"],
  // Batch 5 (auto mode): animal friends and companions
  ["Whistle of the Loyal Hound", "Wondrous item", [["trinket", "A friendly ghost-dog appears and fetches small things"], ["skill", "Animal Handling"]], "A bone whistle carved like a dog's head", "Dog lovers"],
  ["Collar of the Brave Cat", "Wondrous item", [["climb"], ["skill", "Stealth"]], "A tiny velvet collar that fits on your wrist", "Cat people"],
  ["Saddle of the Swift Pony", "Wondrous item", [["stride"], ["trinket", "Any horse wearing it never gets tired"]], "A small leather saddle stamped with running ponies", "Riders"],
  ["Owl's Eye Brooch", "Wondrous item", [["darkvision"], ["trinket", "An owl lands on your shoulder at dusk"]], "A brooch with two big amber eyes", "Night-time explorers"],
  ["Frog Prince's Crown", "Wondrous item", [["water"], ["spell1", "Jump"]], "A tiny golden crown that fits on a frog (or your little finger)", "Swimmers and jumpers"],
  ["Beekeeper's Veil", "Wondrous item", [["resist", "Poison"], ["trinket", "Bees never sting you"]], "A fine white veil that hums softly", "Gardeners and honey lovers"],
  ["Bear-Hug Gauntlets", "Wondrous item", [["skill", "Athletics"], ["heal"]], "Furry brown gauntlets with claws", "Strong, kind heroes"],
  ["Hawk-Wing Cloak", "Wondrous item", [["skill", "Perception"], ["spell1", "Feather Fall"]], "A brown cloak patterned like hawk feathers", "Climbers and cliff-walkers"],
  ["Snake-Charmer's Flute", "Wondrous item", [["resist", "Poison"], ["skill", "Performance"]], "A reed flute that makes snakes sway and sleep", "Bards and desert travellers"],
  ["Wolf-Pack Pendant", "Wondrous item", [["telepathy"], ["skill", "Survival"]], "A silver wolf's head on a leather cord", "Rangers and scouts"],
  ["The Turtle Shield", "Armor or shield", [["ac"], ["water"]], "A round shield made from an old sea turtle's shell", "Careful fighters"],
  ["Pocket Dragon Egg", "Wondrous item", [["resist", "Fire"], ["trinket", "Hatches into a tiny dragon friend made of light, once a day"]], "A warm copper egg the size of a walnut", "Anyone who wants a dragon (a tiny one)"],
  // Batch 6 (auto mode): cheap Common items a new hero can afford
  ["Candle of Never-Out", "Wondrous item", [["trinket", "Its flame never goes out in wind or rain"]], "A stubby white candle that never gets shorter", "New adventurers"],
  ["The Polite Spoon", "Wondrous item", [["trinket", "Tells you if food is poisoned by turning black"]], "A silver teaspoon with a tiny face on the handle", "Careful eaters"],
  ["Boots of Dry Feet", "Wondrous item", [["trinket", "Your feet stay dry in any weather"]], "Brown leather boots that smell faintly of sunshine", "Travellers"],
  ["Coin of Heads and Tails", "Wondrous item", [["trinket", "Always lands the way you call it, once a day"]], "An old copper coin with a smiling sun on both sides", "Gamblers and lucky people"],
  ["Cloak of the Cosy Night", "Wondrous item", [["trinket", "Keeps you warm enough to sleep anywhere"]], "A thick woolly cloak patterned with sleepy moons", "Campers"],
  ["Pen of Perfect Copies", "Wondrous item", [["trinket", "Copies any page you touch it to, in a minute"]], "A black quill that never needs ink", "Scholars and spies"],
  ["Bell of Finding", "Wondrous item", [["trinket", "Rings softly when you're close to something you lost"]], "A tiny brass bell on a ribbon", "Forgetful heroes"],
  ["Ever-Full Waterskin", "Wondrous item", [["trinket", "Refills with fresh water every morning"]], "A battered leather waterskin with a blue stopper", "Desert travellers"],
  ["Lantern Beetle Jar", "Wondrous item", [["light"]], "A glass jar with a friendly glowing beetle inside", "Cave explorers"],
  ["Hat of Many Feathers", "Wondrous item", [["trinket", "Grows a different feather every day"]], "A floppy green hat", "Bards and show-offs"],
  ["The Snack Pouch", "Wondrous item", [["trinket", "Always has one warm biscuit inside"]], "A little cloth pouch that smells of baking", "Halflings and hungry heroes"],
  ["Thimble of Mending", "Wondrous item", [["trinket", "Mends a small tear or crack when you tap it"]], "A silver thimble with tiny stars on it", "Tailors and clumsy adventurers"],
  // Batch 7 (auto mode): treasures from the newest adventures
  ["Griffon Feather Cloak", "Wondrous item", [["spell1", "Feather Fall"], ["skill", "Perception"]], "A cloak of golden moulted griffon feathers, given freely", "Heroes who freed the menagerie"],
  ["Ashcombe's Silver Whistle", "Wondrous item", [["skill", "Animal Handling"], ["trinket", "Any tame animal that hears it comes to you"]], "A silver whistle with a lord's crest, now used kindly", "Animal rescuers"],
  ["The Broken Jewelled Collar", "Wondrous item", [["skill", "Intimidation"], ["heal"]], "A snapped collar of rubies, worn as a bracelet", "Anyone who stands up to bullies"],
  ["Mittens of the Endless Winter", "Wondrous item", [["resist", "Cold"], ["trinket", "Snowflakes land on them and never melt"]], "Thick white mittens stitched with icicles", "Northern travellers"],
  ["The Prize-Winning Rod", "Wondrous item", [["skill", "Survival"], ["trinket", "Always catches one fish for supper"]], "A fishing rod with a gold ribbon tied on it", "Patient anglers"],
  ["Forge-Heart Hammer", "Weapon", [["weapon"], ["resist", "Fire"]], "A smith's hammer that's always warm to the touch", "Dwarves and blacksmiths"],
  ["Lamp of the Long Night", "Wondrous item", [["light"], ["darkvision"]], "A brass lamp that glows even when it's out of oil", "Heroes who fear the dark"],
  ["Ghost Ship Compass", "Wondrous item", [["skill", "Survival"], ["water"]], "A compass whose needle points to drowned things", "Sailors and treasure hunters"],
  ["Honeycomb Amulet", "Wondrous item", [["heal"], ["trinket", "Tastes of honey when you lick it"]], "A golden amulet shaped like six-sided cells", "Kind healers"],
  ["Toothache Charm", "Wondrous item", [["resist", "Fire"], ["skill", "Medicine"]], "A huge dragon's tooth on a chain, thankfully not painful", "Brave dentists"],
  ["Rat King's Crown", "Wondrous item", [["skill", "Stealth"], ["trinket", "Rats bow and leave you alone"]], "A tiny crooked crown of copper wire", "Sewer explorers"],
  ["The Birthday Goblet", "Wondrous item", [["trinket", "Fills with any drink you name, once a day"], ["skill", "Persuasion"]], "A goblin-sized gold goblet covered in candles", "Party lovers"],
  // Batch 8 (auto mode): kitchen magic and travelling gear
  ["Sir Sprinkles' Jam-Jar Crown", "Wondrous item", [["skill", "Persuasion"], ["trinket", "Small dragons think you're royalty"]], "A jam-jar lid bent into a crown, still a bit sticky", "Friends of tiny dragons"],
  ["Dragon Bun Basket", "Wondrous item", [["heal"], ["trinket", "Smells of warm bread whenever it's opened"]], "A wicker basket with a red cloth and a dragon stitched on it", "Hungry parties"],
  ["The Rolling Pin of Justice", "Weapon", [["weapon"], ["skill", "Intimidation"]], "A heavy oak rolling pin with iron ends", "Bakers who have had ENOUGH"],
  ["Apron of a Hundred Pockets", "Wondrous item", [["trinket", "Whatever small thing you need is in one of the pockets (your GM decides)"], ["skill", "Sleight of Hand"]], "A flour-dusted apron covered in pockets", "Rogues and cooks"],
  ["Kettle of Calm", "Wondrous item", [["spell2", "Calm Emotions"], ["trinket", "Makes a perfect cup of tea in one minute"]], "A copper kettle that whistles a lullaby", "Peacemakers"],
  ["Pathfinder's Boots", "Wondrous item", [["stride"], ["skill", "Survival"]], "Mud-coloured boots with compass roses on the heels", "Rangers and long walkers"],
  ["The Never-Lost Map Case", "Wondrous item", [["skill", "Survival"], ["trinket", "Draws a map of everywhere you've walked today"]], "A leather tube that hums when you're near home", "Explorers"],
  ["Tent of the Starry Sky", "Wondrous item", [["trinket", "Its roof shows the night sky, even indoors"], ["heal"]], "A small blue tent that packs into a pouch", "Campers who need a good night's sleep"],
  ["Lantern of True Shadows", "Wondrous item", [["light"], ["skill", "Investigation"]], "An iron lantern whose light shows footprints and fingerprints", "Detectives"],
  ["Rope of the Patient Climber", "Wondrous item", [["climb"], ["trinket", "Ties and unties itself when you ask"]], "Fifty feet of silky rope with a brass hook", "Climbers"],
  ["Cloak of the Sea Wind", "Wondrous item", [["water"], ["resist", "Cold"]], "A grey-green cloak that smells of salt", "Sailors and swimmers"],
  ["Shield of the Brave Baker", "Armor or shield", [["ac"], ["trinket", "Can be used as a tray (it never spills)"]], "A round shield shaped like a pie, with a crust pattern", "Defenders with a sense of humour"],
  // Batch 9 (auto mode): treasures for high-level heroes (from the level 6-12 adventures)
  ["Aurelith's Silver Scale", "Wondrous item", [["resist", "Cold"], ["saves"], ["telepathy"]], "A silver dragon scale as big as a dinner plate, cool to the touch", "Friends of dragons"],
  ["The Jarl's Frost Axe", "Weapon", [["weapon"], ["resist", "Cold"], ["skill", "Intimidation"]], "A giant's axe reforged for human hands, rimed with frost", "Mighty warriors"],
  ["Mirror Shield of Goldmere", "Armor or shield", [["ac"], ["resist", "Psychic"], ["trinket", "Shows a medusa her own reflection"]], "A polished silver shield that never fogs", "Monster hunters"],
  ["Stone-to-Flesh Flask", "Wondrous item", [["heal"], ["spell2", "Lesser Restoration"]], "A small silver flask that is never quite empty", "Healers"],
  ["Verdaxis's Jade Crown", "Wondrous item", [["resist", "Poison"], ["skill", "Deception"], ["skill2", "Insight"]], "A crown of green jade carved like coiled dragons", "Clever talkers"],
  ["Dragonslayer's Cloak of Embers", "Wondrous item", [["resist", "Fire"], ["ac"], ["saves"]], "A cloak of red dragon leather that glows faintly at the hem", "Dragonslayers"],
  ["Surtha's Forge Hammer", "Weapon", [["weapon"], ["resist", "Fire"], ["skill", "Athletics"]], "A smith's hammer forged in a volcano, always warm", "Smiths and warriors"],
  ["Cloud-Walking Boots", "Wondrous item", [["stride"], ["spell1", "Feather Fall"], ["trinket", "You can walk on clouds as if they were solid ground"]], "Soft white boots that weigh almost nothing", "Sky explorers"],
  ["Storm in a Bottle", "Wondrous item", [["spell2", "Gust of Wind"], ["resist", "Lightning"]], "A glass bottle with a tiny thundercloud trapped inside", "Weather wizards"],
  ["Sister Aveline's Holy Symbol", "Wondrous item", [["resist", "Necrotic"], ["saves"], ["light"]], "A golden sun on a chain, warm even in the dark", "Vampire hunters"],
  ["The Count's Velvet Cloak", "Wondrous item", [["ac"], ["saves"], ["skill", "Persuasion"]], "A midnight-blue velvet cloak with a raven clasp", "Charming heroes with nerves of steel"],
  ["Ring of Two Hundred Years", "Ring", [["resist", "Necrotic"], ["darkvision"], ["trinket", "You never need to sleep more than 4 hours"]], "A plain silver ring with a tiny ruby, found in a vampire's crypt", "Night watchers"],
  // Batch 10 (auto mode): treasure-hunter's gear, for loot chests and barriers
  ["The Chest-Sniffer's Nose Ring", "Ring", [["spell2", "Find Traps"], ["skill", "Investigation"]], "A tiny copper ring shaped like a curled-up mouse", "Anyone who opens chests"],
  ["Lucky Lockpick", "Wondrous item", [["spell2", "Knock"], ["skill", "Sleight of Hand"]], "A golden lockpick with a four-leaf clover on the handle", "Rogues and treasure hunters"],
  ["Mimic-Tooth Charm", "Wondrous item", [["resist", "Acid"], ["trinket", "Tingles when a mimic is nearby"]], "A sharp white tooth on a leather cord", "Careful chest-openers"],
  ["The Glassmaker's Gloves", "Wondrous item", [["trinket", "Turns a pane of glass clear or frosted with a touch"], ["skill", "Perception"]], "Thin grey gloves that leave no fingerprints", "Spies and window-watchers"],
  ["Fence-Hopper Boots", "Wondrous item", [["spell1", "Jump"], ["stride"]], "Springy green boots with tiny wings at the heels", "Anyone stuck behind a fence"],
  ["Wand of the Bright Circle", "Wondrous item", [["light"], ["spell1", "Detect Magic"]], "A short wand that draws a glowing circle on the ground", "Spellcasters who like to aim"],
  ["Treasure Map Locket", "Wondrous item", [["skill", "Survival"], ["spell1", "Identify"]], "A locket with a tiny map inside that changes every week", "Explorers"],
  ["Cloak of the Narrow Escape", "Wondrous item", [["spell2", "Misty Step"], ["saves"]], "A cloak that's a slightly different colour every time you look", "Heroes in tight spots"],
  ["Shield of the Second Chance", "Armor or shield", [["ac"], ["spell1", "Shield"]], "A battered round shield with a silver patch shaped like a star", "Front-line fighters"],
  ["Spider-Silk Gloves", "Wondrous item", [["climb"], ["resist", "Poison"]], "Soft white gloves that stick to walls (and to webs)", "Climbers and cave explorers"],
  ["The Quiet Bell", "Wondrous item", [["spell2", "Silence"], ["skill", "Stealth"]], "A bell with no clapper that makes the room go hush", "Sneaky heroes"],
  ["Dice of the Dragon's Hoard", "Wondrous item", [["trinket", "Always lands on its highest number when you roll it for fun"], ["skill", "Persuasion"]], "A golden d20 that's warm in your hand", "Gamblers and storytellers"],
  // Batch 11 (auto mode): the travelling show, for bards, performers and party talkers
  ["The Laughing Lute", "Wondrous item", [["spell1", "Hideous Laughter"], ["skill", "Performance"]], "A cherry-red lute with a grinning face carved on the back", "Bards who love a joke"],
  ["Ringmaster's Top Hat", "Wondrous item", [["spell1", "Silent Image"], ["skill", "Persuasion"]], "A tall black hat with a gold band that shows tiny moving pictures", "Show-offs and storytellers"],
  ["Lullaby Music Box", "Wondrous item", [["spell1", "Sleep"], ["trinket", "Plays any tune you hum to it"]], "A small wooden box with a twirling silver dragon inside", "Heroes who'd rather not fight"],
  ["Drum of Brave Hearts", "Wondrous item", [["spell1", "Heroism"], ["saves"]], "A painted war drum that beats along with your heart", "Party leaders"],
  ["The Peacemaker's Flute", "Wondrous item", [["spell2", "Calm Emotions"], ["skill", "Insight"]], "A white wooden flute with a dove carved at the end", "Healers and peacemakers"],
  ["Mask of a Hundred Faces", "Wondrous item", [["spell1", "Disguise Self"], ["skill", "Deception"]], "A blank porcelain mask that copies the face of whoever you think of", "Spies and actors"],
  ["Tightrope Slippers", "Wondrous item", [["skill", "Acrobatics"], ["spell1", "Feather Fall"]], "Soft pink slippers that never slip, even on ice", "Acrobats and climbers"],
  ["The Jester's Mirror Bells", "Wondrous item", [["spell2", "Mirror Image"], ["trinket", "Jingles a little tune when someone lies to you"]], "A ring of tiny silver bells on a jester's stick", "Tricksters"],
  ["Thunder-Clap Cymbals", "Wondrous item", [["spell1", "Thunderwave"], ["resist", "Thunder"]], "Two brass cymbals that are surprisingly heavy", "Loud heroes"],
  ["Earmuffs of Quiet Thoughts", "Wondrous item", [["resist", "Psychic"], ["saves"]], "Fluffy purple earmuffs that block out other people's voices in your head", "Anyone tired of being charmed"],
  ["Animal Trainer's Whistle", "Wondrous item", [["spell1", "Animal Friendship"], ["skill", "Animal Handling"]], "A tin whistle that only animals can hear", "Circus folk and rangers"],
  ["The Encore Cape", "Wondrous item", [["spell1", "Healing Word"], ["skill", "Performance"]], "A sparkly red cape that flutters when the crowd cheers", "Bards who keep the party standing"]
];
// The shelf, as items ready to buy (the "skill2" placeholder above is just a second skill pick)
function readyMadeItems() {
  return ITEM_CATALOG.map(function (row) {
    const picks = row[2].filter(function (p) { return p[0] !== "skill2"; }).map(function (p) { return { key: p[0], choice: p[1] || "" }; });
    const item = makeShopItem(row[0], row[1], picks, row[3]);
    item.suits = row[4];
    return item;
  });
}

// One idea that fits each species (used after the class ideas)
// =====================================================================
// 🎁 LOOT CHESTS after a battle. One roll (d100) decides what's inside:
//   1-10   🪤 Trapped!   a monster ambushes the hero: another attack (a low chance)
//   11-50  📦 Small      some gold
//   51-80  🎁 Medium     more gold and a healing potion
//   81-95  💎 Rare       lots of gold and better potions
//   96-100 ✨ Magical    a special item that fits the hero's level (really rare)
// Gold grows with the hero's level, and so does the price of the magic item.
// =====================================================================
const CHEST_AMBUSHERS = [
  { from: 1,  monsters: ["Giant Rat", "Stirge"] },
  { from: 3,  monsters: ["Mimic", "Giant Spider"] },
  { from: 6,  monsters: ["Gargoyle", "Phase Spider"] },
  { from: 10, monsters: ["Wraith", "Hell Hound"] },
  { from: 15, monsters: ["Vampire Spawn", "Mummy"] }
];
function chestDice(count, sides) {
  let total = 0;
  for (let i = 0; i < count; i++) total += rollOneDie(sides);
  return total;
}
// The ambush: a monster attacks the hero (their Armor Class: heroAc). Returns { monster, text, damage, hit }.
function rollChestAmbush(level, heroAc) {
  let group = CHEST_AMBUSHERS[0];
  for (const g of CHEST_AMBUSHERS) if (level >= g.from) group = g;
  const name = group.monsters[rollOneDie(group.monsters.length) - 1];
  const monster = typeof MONSTERS !== "undefined" ? MONSTERS.find(function (m) { return m.n === name; }) : null;
  const attack = monster && monster.atk && monster.atk[0];
  const bonus = attack ? attack.hit : 4;
  const d20 = rollOneDie(20);
  const hit = d20 === 20 || (d20 !== 1 && d20 + bonus >= (heroAc || 10));
  let damage = 0;
  if (hit) damage = attack ? rollDiceText(attack.dice, d20 === 20).total : chestDice(1, 6) + 2;
  return {
    monster: name, hit: hit, damage: damage,
    text: "🪤 It's a trap! A " + name + " jumps out and attacks: 🎲 " + d20 + (bonus >= 0 ? " +" : " ") + bonus + " vs AC " + (heroAc || 10) +
          (hit ? " → hit! " + damage + " damage." : " → miss!")
  };
}
// Roll a chest for a hero of this level. ownedNames: special items they already have (not given twice).
// Returns { tier, icon, title, gp, potions: [names], special: item|null, ambush: {...}|null, lines: [text] }
function rollChest(level, ownedNames, heroAc) {
  level = Math.min(Math.max(Math.round(level) || 1, 1), 20);
  const d = rollOneDie(100);
  const out = { tier: "small", icon: "📦", title: "A small chest", gp: 0, potions: [], special: null, ambush: null, lines: [] };
  if (d <= 10) {
    out.tier = "trap"; out.icon = "🪤"; out.title = "A trapped chest!";
    out.ambush = rollChestAmbush(level, heroAc);
    out.lines.push(out.ambush.text);
    return out;
  }
  if (d <= 50) {
    out.gp = Math.max(5, chestDice(2, 6) * level);
  } else if (d <= 80) {
    out.tier = "medium"; out.icon = "🎁"; out.title = "A medium chest";
    out.gp = (chestDice(4, 6) + 10) * level;
    out.potions.push("Potion of Healing");
  } else if (d <= 95) {
    out.tier = "rare"; out.icon = "💎"; out.title = "A RARE chest!";
    out.gp = (chestDice(6, 6) + 30) * level;
    out.potions.push(level >= 5 ? "Potion of Greater Healing" : "Potion of Healing", "Potion of Healing");
  } else {
    // A magic item that fits this level: the price cap grows with the hero
    const cap = 150 * Math.pow(level, 1.6);
    const owned = ownedNames || [];
    const all = typeof readyMadeItems === "function" ? readyMadeItems().filter(function (it) { return it.gp <= cap && !owned.includes(it.name); }) : [];
    const grand = all.filter(function (it) { return it.gp >= cap * 0.1; });   // close to the hero's level, not a 30 gp candle at level 20
    const choices = grand.length ? grand : all;
    if (choices.length) {
      out.tier = "magic"; out.icon = "✨"; out.title = "A MAGICAL chest!!";
      out.special = choices[rollOneDie(choices.length) - 1];
      out.gp = chestDice(2, 6) * level;
    } else {
      out.tier = "rare"; out.icon = "💎"; out.title = "A RARE chest!";   // nothing fitting: gold instead
      out.gp = (chestDice(6, 6) + 30) * level;
    }
  }
  out.lines.push(out.icon + " " + out.title);
  if (out.gp) out.lines.push("💰 " + out.gp + " gp");
  for (const p of out.potions) out.lines.push("🧪 " + p);
  if (out.special) out.lines.push("✨ " + out.special.name + " (" + out.special.rarity + "): " + describeItemPicks(out.special.picks));
  return out;
}
// Put a chest's loot on a hero's sheet. share: what part of the gold this hero gets (1 = all of it).
// Returns the lines to show. (The ambush's damage is the page's job: Solo and the GM handle HP.)
function giveChestLoot(hero, chest, share) {
  const gp = Math.floor((chest.gp || 0) * (share || 1));
  if (gp) hero.coins = coinsOf(hero) + gp * 100;
  if (chest.potions && chest.potions.length) {
    hero.inventory = (hero.inventory && hero.inventory.trim() ? hero.inventory.trim() + "\n" : "") + chest.potions.join("\n");
  }
  if (chest.special) addSpecialItem(hero, chest.special);
  return gp;
}

// =====================================================================
// 🪤 CHEST TRAPS and 🎁 CHESTS THE GM MAKES (Create → 🎁 Chest maker)
// A trap: the hero makes a saving throw (the trap's DC). Fail = full damage
// (and maybe a condition), pass = half damage. Damage and DC grow with the
// hero's tier, like the SRD's trap examples (levels 1-4, 5-10, 11-16, 17-20).
// "Big" traps (a chest that's ONLY a trap) hit harder and catch everyone near it.
// Dragon Table table rule: a chest never knocks a hero out (they stay on 1 HP).
// =====================================================================
const CHEST_TRAPS = [
  { key: "needle",    icon: "💉", name: "Poison needle",  save: "con", type: "poison",    text: "A tiny needle jabs out of the lock!" },
  { key: "fire",      icon: "🔥", name: "Fire burst",     save: "dex", type: "fire",      text: "Flames roar out of the chest!" },
  { key: "blades",    icon: "🗡️", name: "Spring blades",  save: "dex", type: "slashing",  text: "Blades snap out of the lid!" },
  { key: "lightning", icon: "⚡", name: "Lightning rune", save: "dex", type: "lightning", text: "A glowing rune on the lid crackles with lightning!" },
  { key: "frost",     icon: "❄️", name: "Frost glyph",    save: "con", type: "cold",      text: "Freezing mist bursts out!" },
  { key: "gas",       icon: "💤", name: "Sleeping gas",   save: "con", type: "",          text: "Sweet-smelling gas puffs out!", condition: "Poisoned until the end of your next turn" },
  { key: "net",       icon: "🕸️", name: "Falling net",    save: "dex", type: "",          text: "A heavy net drops from above!", condition: "Restrained (an action and a DC 12 Strength check to get free)" },
  { key: "ambush",    icon: "👾", name: "Monster inside", save: "",    type: "",          text: "Something was hiding in the chest!" }
];
const CHEST_KINDS = {
  loot:     { icon: "🎁", name: "Loot chest",       hint: "Just treasure." },
  lootTrap: { icon: "🪤", name: "Trapped loot chest", hint: "Treasure, but opening it sets off a trap." },
  trap:     { icon: "💥", name: "Trap chest",       hint: "No treasure at all: a big trap that hits everyone nearby." }
};
function chestTier(level) { return level >= 17 ? 3 : level >= 11 ? 2 : level >= 5 ? 1 : 0; }

// Roll a trap. saveBonus(abilityKey) gives the opener's saving throw bonus.
// Returns { key, icon, name, text, damage, condition, saved, big }.
function rollChestTrap(trapKey, level, saveBonus, heroAc, big) {
  level = Math.min(Math.max(Math.round(level) || 1, 1), 20);
  let trap = CHEST_TRAPS.find(function (t) { return t.key === trapKey; });
  if (!trap) trap = CHEST_TRAPS[rollOneDie(CHEST_TRAPS.length) - 1];   // "random"
  if (trap.key === "ambush") {
    const a = rollChestAmbush(level, heroAc);
    return { key: trap.key, icon: trap.icon, name: trap.name + ": " + a.monster, text: a.text, damage: a.damage * (big ? 2 : 1), condition: "", saved: !a.hit, big: Boolean(big) };
  }
  const tier = chestTier(level);
  const dc = (big ? 14 : 12) + tier * 2;
  const dice = (big ? [2, 4, 10, 18] : [1, 2, 4, 6])[tier];
  const bonus = trap.save && saveBonus ? Number(saveBonus(trap.save)) || 0 : 0;
  const d20 = rollOneDie(20);
  const saved = Boolean(trap.save) && d20 + bonus >= dc;
  let damage = trap.type ? chestDice(dice, 10) : 0;
  if (saved) damage = Math.floor(damage / 2);
  const abilityName = { dex: "Dexterity", con: "Constitution", str: "Strength", wis: "Wisdom" }[trap.save] || "";
  let text = trap.icon + " " + trap.name + (big ? " (a BIG trap!)" : "") + ": " + trap.text + " " + abilityName + " save: 🎲 " + d20 + formatBonus(bonus) +
    " vs DC " + dc + (saved ? " → saved!" : " → failed!");
  if (damage) text += (saved ? " Only half: " : " ") + damage + " " + trap.type + " damage" + (big ? " to everyone nearby" : "") + ".";
  const condition = !saved && trap.condition ? trap.condition : "";
  if (condition) text += " " + condition + ".";
  if (!damage && !condition) text += " Nothing happens.";
  return { key: trap.key, icon: trap.icon, name: trap.name, text: text, damage: damage, condition: condition, saved: saved, big: Boolean(big) };
}

// Treasure only (rollChest, but never its surprise ambush).
function rollLootOnly(level, ownedNames, heroAc) {
  let chest = rollChest(level, ownedNames, heroAc);
  for (let i = 0; i < 12 && chest.tier === "trap"; i++) chest = rollChest(level, ownedNames, heroAc);
  if (chest.tier === "trap") chest = { tier: "small", icon: "📦", title: "A small chest", gp: 5 * level, potions: [], special: null, ambush: null, lines: ["📦 A small chest", "💰 " + 5 * level + " gp"] };
  return chest;
}

// A chest the GM made: { id, name, kind: "loot" | "lootTrap" | "trap", trap: key or "random",
//   loot: "random" or { gp, potions: number, item: name of a ready-made special item } }.
function cleanMadeChest(raw) {
  if (!raw || typeof raw !== "object") return null;
  const kind = CHEST_KINDS[raw.kind] ? raw.kind : "loot";
  const trap = raw.trap === "random" || CHEST_TRAPS.some(function (t) { return t.key === raw.trap; }) ? raw.trap : "random";
  let loot = "random";
  if (raw.loot && typeof raw.loot === "object") {
    const itemName = typeof raw.loot.item === "string" && readyMadeItems().some(function (it) { return it.name === raw.loot.item; }) ? raw.loot.item : "";
    loot = { gp: Math.min(Math.max(Math.round(Number(raw.loot.gp)) || 0, 0), 100000), potions: Math.min(Math.max(Math.round(Number(raw.loot.potions)) || 0, 0), 5), item: itemName };
  }
  return { id: String(raw.id || ("c" + Date.now().toString(36))).slice(0, 20), name: String(raw.name || "").trim().slice(0, 50) || CHEST_KINDS[kind].name,
           kind: kind, trap: trap, loot: loot, note: String(raw.note || "").slice(0, 300) };
}
function loadMadeChests() {
  try {
    const list = JSON.parse(localStorage.getItem("gmChests") || "[]");
    return (Array.isArray(list) ? list : []).map(cleanMadeChest).filter(Boolean);
  } catch (error) {
    return [];
  }
}
// ⭐ CHEST OF THE WEEK: a ready-made chest that changes every week (the same for everyone).
const WEEKLY_CHESTS = [
  { name: "The Dragon's Spare Change", kind: "lootTrap", trap: "fire", loot: { gp: 250, potions: 1, item: "" } },
  { name: "The Giggling Box", kind: "loot", loot: "random" },
  { name: "A Suspiciously Nice Chest", kind: "trap", trap: "ambush" },
  { name: "The Captain's Sea Chest", kind: "lootTrap", trap: "needle", loot: { gp: 120, potions: 2, item: "" } },
  { name: "The Frosty Coffer", kind: "lootTrap", trap: "frost", loot: "random" },
  { name: "Grandma's Biscuit Tin", kind: "loot", loot: { gp: 15, potions: 3, item: "" } },
  { name: "The Box That Hums", kind: "lootTrap", trap: "lightning", loot: "random" },
  { name: "Totally Not a Mimic", kind: "trap", trap: "ambush" },
  { name: "The Wizard's Lost Luggage", kind: "loot", loot: { gp: 60, potions: 1, item: "Wand of the Bright Circle" } },
  { name: "The Sleepy Chest", kind: "lootTrap", trap: "gas", loot: "random" },
  { name: "The Spider's Pantry", kind: "lootTrap", trap: "net", loot: "random" },
  { name: "The Treasure Hunter's Prize", kind: "loot", loot: { gp: 100, potions: 1, item: "Lucky Lockpick" } }
];
function chestOfTheWeek(date) {
  const week = Math.floor((date || new Date()).getTime() / (7 * 24 * 3600 * 1000));
  const chest = cleanMadeChest(Object.assign({ id: "weekly" }, WEEKLY_CHESTS[week % WEEKLY_CHESTS.length]));
  chest.name = "⭐ " + chest.name;
  return chest;
}

function saveMadeChests(list) {
  try { localStorage.setItem("gmChests", JSON.stringify(list)); return true; } catch (error) { return false; }
}

// Open a chest the GM made. Same shape as rollChest, plus trap: {...} (its text is also in ambush.text,
// so older players' screens still show it) and lootToo: true when there's treasure AND a trap.
function openMadeChest(made, level, ownedNames, heroAc, saveBonus) {
  const chest = cleanMadeChest(made);
  level = Math.min(Math.max(Math.round(level) || 1, 1), 20);
  let out;
  if (chest.kind === "trap") {
    out = { tier: "trap", icon: "💥", title: chest.name, gp: 0, potions: [], special: null, ambush: null, lines: [] };
  } else if (chest.loot === "random") {
    out = rollLootOnly(level, ownedNames, heroAc);
    out.title = chest.name + " (" + out.title.replace(/^A /, "a ") + ")";
    out.lines[0] = out.icon + " " + out.title;
  } else {
    const special = chest.loot.item ? readyMadeItems().find(function (it) { return it.name === chest.loot.item && !(ownedNames || []).includes(it.name); }) : null;
    out = { tier: special ? "magic" : "medium", icon: special ? "✨" : "🎁", title: chest.name, gp: chest.loot.gp, potions: [], special: special || null, ambush: null, lines: [] };
    for (let i = 0; i < chest.loot.potions; i++) out.potions.push("Potion of Healing");
    out.lines.push(out.icon + " " + out.title);
    if (out.gp) out.lines.push("💰 " + out.gp + " gp");
    for (const p of out.potions) out.lines.push("🧪 " + p);
    if (out.special) out.lines.push("✨ " + out.special.name + " (" + out.special.rarity + "): " + describeItemPicks(out.special.picks));
  }
  if (chest.kind !== "loot") {
    const trap = rollChestTrap(chest.trap, level, saveBonus, heroAc, chest.kind === "trap");
    out.trap = trap;
    out.ambush = { text: trap.text, damage: trap.damage, monster: trap.name, hit: !trap.saved };
    out.lootToo = chest.kind === "lootTrap";
    out.lines.push(trap.text);
    if (chest.kind === "trap") out.lines.unshift("💥 " + chest.name + ": it's a trap chest, there's no treasure!");
  }
  return out;
}

// =====================================================================
// OBSTACLES ON THE BATTLE MAP (one list for the map, the players' map and line of sight)
//   blocks:      nothing can enter it (walls, fences, glass...), and nobody cuts its corner
//   blocksSight: you can't see through it (a pane of glass or a fence lets you see)
//   difficult:   costs 2 squares of movement to enter
//   cover:       you can walk into it, or stand on it (a tree, a bush): it gives cover
// =====================================================================
const TERRAIN_INFO = {
  wall:   { name: "Wall",                           icon: "🧱", blocks: true, blocksSight: true },
  fence:  { name: "Fence (you can see through it)", icon: "🚧", blocks: true },
  glass:  { name: "Glass window or pane",           icon: "🪟", blocks: true },
  force:  { name: "Magic force wall",               icon: "✨", blocks: true },
  door:   { name: "Closed door",                    icon: "🚪", blocks: true, blocksSight: true },
  opendoor:   { name: "Open door (walk through)",   icon: "🚪" },
  lockeddoor: { name: "Locked door",                icon: "🔒", blocks: true, blocksSight: true },
  tree:   { name: "Tree (walk in or on it: cover)", icon: "🌳", cover: true },
  bush:   { name: "Bush (cover)",                   icon: "🌿", cover: true },
  rubble: { name: "Rocks (difficult)",              icon: "🪨", difficult: true },
  crate:  { name: "Crates and barrels (difficult)", icon: "📦", difficult: true },
  web:    { name: "Spider web (difficult)",         icon: "🕸️", difficult: true },
  water:  { name: "Water (difficult)",              icon: "🌊", difficult: true },
  // 🎨 Map stickers (things in a room): furniture is difficult terrain, a statue blocks the way
  table:    { name: "Table (difficult)",            icon: "🪑", difficult: true, sticker: true },
  bed:      { name: "Bed (difficult)",              icon: "🛏️", difficult: true, sticker: true },
  campfire: { name: "Campfire (difficult)",         icon: "🏕️", difficult: true, sticker: true },
  statue:   { name: "Statue (blocks the way)",      icon: "🗿", blocks: true, sticker: true },
  altar:    { name: "Altar (difficult)",            icon: "🕯️", difficult: true, sticker: true },
  treasure: { name: "Treasure pile",                icon: "💰", sticker: true },
  throne:   { name: "Throne (difficult)",           icon: "👑", difficult: true, sticker: true },
  bones:    { name: "Old bones",                    icon: "🦴", sticker: true }
};
// The kinds of barrier you can draw between two points on the map
const BARRIER_KINDS = ["wall", "fence", "glass", "force", "door"];

// =====================================================================
// ACHIEVEMENTS: badges a hero earns (character.achievements = { key: "2026-11-30" })
// Some are earned by doing something (a natural 20, finishing a story, winning a fight),
// others just by how the hero is (their level, their gold): checkAchievements finds those.
// =====================================================================
const ACHIEVEMENTS = [
  { key: "nat20", icon: "🎉", name: "Natural 20", how: "Roll a natural 20 on the character sheet." },
  { key: "tower5", icon: "🗼", name: "Tower Climber", how: "Clear floor 5 of the Tower." },
  { key: "tower10", icon: "🏯", name: "Halfway Up", how: "Clear floor 10 of the Tower." },
  { key: "tower15", icon: "🌩️", name: "Above the Clouds", how: "Clear floor 15 of the Tower." },
  { key: "tower20", icon: "👑", name: "Master of the Tower", how: "Clear the top floor (20) of the Tower." },
  { key: "towerNoPotion", icon: "💪", name: "No Potions Needed", how: "Clear a Tower boss floor without drinking a potion." },
  { key: "nat1", icon: "💀", name: "Oops!", how: "Roll a natural 1 (it happens to everyone)." },
  { key: "firstwin", icon: "⚔️", name: "First Victory", how: "Win a fight in Solo Adventures." },
  { key: "wins10", icon: "🛡️", name: "Seasoned Fighter", how: "Win 10 Solo fights." },
  { key: "dragonslayer", icon: "🐉", name: "Dragonslayer", how: "Defeat a dragon in a Solo fight." },
  { key: "giantslayer", icon: "🏔️", name: "Giant Slayer", how: "Defeat a giant in a Solo fight." },
  { key: "undead", icon: "🧛", name: "Light in the Dark", how: "Defeat a vampire, mummy, wight or wraith." },
  { key: "story1", icon: "📖", name: "Storyteller", how: "Finish a Solo story." },
  { key: "story5", icon: "📚", name: "Bookworm", how: "Finish 5 different Solo stories." },
  { key: "story10", icon: "🏛️", name: "Living Legend", how: "Finish 10 different Solo stories." },
  { key: "peacemaker", icon: "🕊️", name: "Peacemaker", how: "Finish a story without a single fight." },
  { key: "toadqueen", icon: "🐸", name: "Talked the Toad Queen Round", how: "Finish The Frog Wizard's Wedding without a fight." },
  { key: "campaign1", icon: "🗺️", name: "Adventurer", how: "Finish an adventure in a campaign." },
  { key: "campaign5", icon: "🧭", name: "Veteran", how: "Finish 5 adventures in a campaign." },
  { key: "campaign10", icon: "👑", name: "Hero of the Realm", how: "Finish 10 adventures in a campaign." },
  { key: "level2", icon: "⬆️", name: "Level Up!", how: "Reach level 2." },
  { key: "level5", icon: "⭐", name: "Rising Star", how: "Reach level 5." },
  { key: "level10", icon: "🌟", name: "Champion", how: "Reach level 10." },
  { key: "level20", icon: "💫", name: "Legend", how: "Reach level 20." },
  { key: "rich", icon: "💰", name: "Treasure Hoarder", how: "Have 1,000 gp at once." },
  { key: "magic", icon: "✨", name: "Magic Touch", how: "Own a special item." },
  { key: "collector", icon: "🎒", name: "Collector", how: "Own 3 special items." }
];

// Give a hero a badge. Returns the badge if it's NEW (so the page can celebrate), otherwise null.
function awardAchievement(character, key) {
  const badge = ACHIEVEMENTS.find(function (a) { return a.key === key; });
  if (!character || !badge) return null;
  if (!character.achievements || typeof character.achievements !== "object") character.achievements = {};
  if (character.achievements[key]) return null;
  character.achievements[key] = new Date().toISOString().slice(0, 10);
  return badge;
}

// Badges that come from how the hero is right now. Returns the list of NEW badges.
function checkAchievements(character) {
  const fresh = [];
  const give = function (key, yes) { if (yes) { const b = awardAchievement(character, key); if (b) fresh.push(b); } };
  const level = Number(character.level) || 1;
  give("level2", level >= 2);
  give("level5", level >= 5);
  give("level10", level >= 10);
  give("level20", level >= 20);
  give("rich", typeof coinsOf === "function" && coinsOf(character) >= 100000 && !character.creatorPurse);   // not the App Master's free purse
  const items = typeof getSpecialItems === "function" ? getSpecialItems(character).length : 0;
  give("magic", items >= 1);
  give("collector", items >= 3);
  const stories = Array.isArray(character.storiesFinished) ? character.storiesFinished.length : 0;
  give("story1", stories >= 1);
  give("story5", stories >= 5);
  give("story10", stories >= 10);
  const wins = Number(character.soloWins) || 0;
  give("firstwin", wins >= 1);
  give("wins10", wins >= 10);
  const adventures = Number(character.campaignAdventures) || 0;
  give("campaign1", adventures >= 1);
  give("campaign5", adventures >= 5);
  give("campaign10", adventures >= 10);
  return fresh;
}

// After a won fight: which badges do these defeated monsters give? (names from monsters.js)
function achievementsForMonsters(names) {
  const keys = [];
  const all = (names || []).join(" | ");
  if (/Dragon/.test(all)) keys.push("dragonslayer");
  if (/(Hill|Stone|Frost|Fire|Cloud|Storm) Giant|Ettin/.test(all)) keys.push("giantslayer");   // real giants, not giant rats
  if (/Vampire|Mummy|Wight|Wraith|Lich|Ghost|Specter/.test(all)) keys.push("undead");
  return keys.filter(function (k, i) { return keys.indexOf(k) === i; });
}

// =====================================================================
// CLASS AND SPECIES GUIDE (written for Dragon Table, in plain words)
// Shown in the character creator: what each one is like, who will enjoy it,
// how easy it is to play, and what goes well with it.
// =====================================================================
const CLASS_GUIDE = {
  Barbarian: { about: "A fierce warrior who flies into a rage in battle: hits hard, shrugs off damage and laughs at danger.",
    likes: "charging in, being tough, simple and powerful turns", difficulty: "Easy", species: ["Goliath", "Orc", "Dragonborn", "Dwarf"],
    tip: "Rage at the start of every big fight. Your huge Hit Points mean you can stand at the front." },
  Bard: { about: "A musician and storyteller whose songs and words are magic: helps friends, confuses enemies and talks their way out of anything.",
    likes: "talking to people, helping the party, a bit of everything", difficulty: "Medium", species: ["Halfling", "Elf", "Tiefling", "Human"],
    tip: "Give your Bardic Inspiration away often: a friend's roll is worth more than saving it." },
  Cleric: { about: "A champion of a god, wearing armour and casting holy magic: heals friends, protects them and smites the undead.",
    likes: "keeping friends alive, being sturdy, holy magic", difficulty: "Medium", species: ["Dwarf", "Human", "Goliath", "Dragonborn"],
    tip: "You don't have to only heal. Your attack spells are strong too: heal when it really matters." },
  Druid: { about: "A guardian of nature who casts the magic of storms, plants and beasts, and can turn into an animal.",
    likes: "animals, nature, changing shape, clever magic", difficulty: "Hard", species: ["Elf", "Gnome", "Halfling", "Human"],
    tip: "Wild Shape is a great way to scout, or to have extra Hit Points in a fight." },
  Fighter: { about: "A master of weapons and armour: steady, strong, and good at almost every kind of fight.",
    likes: "weapons, armour, being reliable, simple turns", difficulty: "Easy", species: ["Human", "Dwarf", "Orc", "Goliath"],
    tip: "Second Wind heals you as a bonus action. Action Surge gives you a whole extra turn: save it for the boss." },
  Monk: { about: "A martial artist who fights with fists and feet, moves incredibly fast and uses inner energy for amazing moves.",
    likes: "being fast, kung-fu moves, dodging and darting", difficulty: "Medium", species: ["Elf", "Halfling", "Human", "Tiefling"],
    tip: "You get an extra punch as a bonus action every turn. Use your speed to reach the enemies others can't." },
  Paladin: { about: "A holy knight sworn to an oath: heavy armour, a big weapon and divine power to heal and smite.",
    likes: "being the hero, protecting others, big damage hits", difficulty: "Medium", species: ["Dragonborn", "Human", "Dwarf", "Goliath"],
    tip: "Lay on Hands can heal anyone you touch. Divine Smite turns one hit into a huge one." },
  Ranger: { about: "A hunter and tracker of the wild, deadly with a bow, at home in any forest and helped by a little nature magic.",
    likes: "bows, exploring, tracking, nature", difficulty: "Easy", species: ["Elf", "Halfling", "Human", "Orc"],
    tip: "Hunter's Mark adds damage to every hit on one target. Stay back and shoot." },
  Rogue: { about: "A sneaky expert: picks locks, finds traps, talks fast and strikes from the shadows for huge damage.",
    likes: "sneaking, tricks, being clever, big surprise hits", difficulty: "Easy", species: ["Halfling", "Elf", "Tiefling", "Gnome"],
    tip: "Sneak Attack works when an ally is next to your target, or when you attack from hiding." },
  Sorcerer: { about: "Born with magic in their blood: fewer spells than a wizard, but they can twist and power them up.",
    likes: "big flashy spells, being a natural, blasting enemies", difficulty: "Medium", species: ["Dragonborn", "Tiefling", "Human", "Elf"],
    tip: "Pick spells you'll use every fight. Fire Bolt is free and never runs out." },
  Warlock: { about: "Made a bargain with a mysterious, powerful being, and got strange magic in return. Short rests bring their power back.",
    likes: "mysterious powers, a strong magic blast, dark stories", difficulty: "Medium", species: ["Tiefling", "Human", "Elf", "Dragonborn"],
    tip: "Eldritch Blast is your best friend. Your spell slots come back after a short rest." },
  Wizard: { about: "A scholar of magic who learns spells from a spellbook: the biggest choice of spells in the game.",
    likes: "lots of spells, solving problems, being the clever one", difficulty: "Hard", species: ["Gnome", "Elf", "Human", "Tiefling"],
    tip: "Stay at the back. Shield and Mage Armor keep you alive; Sleep and Magic Missile win early fights." }
};

const SPECIES_GUIDE = {
  Dragonborn: { about: "Proud, dragon-like people who can breathe a blast of fire, ice, lightning or acid.",
    likes: "a breath attack, looking like a dragon, being bold", classes: ["Paladin", "Sorcerer", "Fighter", "Barbarian"] },
  Dwarf: { about: "Short, sturdy and stubborn: tough as stone, hard to poison and able to see in the dark.",
    likes: "being tough, mountains and mines, never giving up", classes: ["Cleric", "Fighter", "Barbarian", "Paladin"] },
  Elf: { about: "Graceful, long-lived people with sharp senses, who don't need to sleep: they rest in a trance.",
    likes: "sharp senses, magic, the forest", classes: ["Ranger", "Wizard", "Rogue", "Druid"] },
  Gnome: { about: "Small, curious and clever, with a knack for magic and a mind that's hard to trick.",
    likes: "inventing, curiosity, being small and clever", classes: ["Wizard", "Rogue", "Druid", "Bard"] },
  Goliath: { about: "Huge mountain folk descended from giants: very strong, and they can grow even bigger.",
    likes: "being big and strong, climbing, challenges", classes: ["Barbarian", "Fighter", "Paladin", "Cleric"] },
  Halfling: { about: "Small, cheerful and amazingly lucky: they can reroll a 1 and slip past bigger creatures.",
    likes: "luck, being small and sneaky, good food", classes: ["Rogue", "Bard", "Ranger", "Monk"] },
  Human: { about: "Found everywhere and good at everything: humans learn fast and get an extra skill and talent.",
    likes: "being flexible, any class, a classic hero", classes: ["Fighter", "Cleric", "Wizard", "Paladin"] },
  Orc: { about: "Strong, determined people who can push on when badly hurt and dash across the battlefield.",
    likes: "strength, never going down, speed in a fight", classes: ["Barbarian", "Fighter", "Ranger", "Paladin"] },
  Tiefling: { about: "People touched by fiendish magic, with horns and a tail, who know a few spells from birth.",
    likes: "a bit of magic, standing out, a mysterious past", classes: ["Warlock", "Sorcerer", "Bard", "Rogue"] }
};

// THE QUICK HERO: "How do you want to play?" -> a whole character.
// Each answer picks a class, a background, a species and the skills to choose first.
const PLAY_STYLES = [
  { key: "smash", label: "💪 Hit hard up close", className: "Barbarian", background: "Soldier", species: "Goliath",
    skills: ["Athletics", "Perception", "Intimidation", "Survival"] },
  { key: "knight", label: "🛡️ Wear armour and protect my friends", className: "Fighter", background: "Soldier", species: "Human",
    skills: ["Perception", "Athletics", "Insight", "Survival"] },
  { key: "holy", label: "⚔️ A holy knight with healing powers", className: "Paladin", background: "Acolyte", species: "Dragonborn",
    skills: ["Athletics", "Persuasion", "Insight", "Medicine"] },
  { key: "archer", label: "🏹 Shoot from far away and explore the wild", className: "Ranger", background: "Soldier", species: "Elf",
    skills: ["Stealth", "Survival", "Perception", "Nature"] },
  { key: "sneak", label: "🗡️ Sneak, pick locks and strike from the shadows", className: "Rogue", background: "Criminal", species: "Halfling",
    skills: ["Perception", "Acrobatics", "Investigation", "Deception", "Insight"] },
  { key: "fists", label: "🥋 Super fast kung-fu moves", className: "Monk", background: "Criminal", species: "Elf",
    skills: ["Acrobatics", "Insight", "Perception"] },
  { key: "blast", label: "🔥 Cast big, flashy spells", className: "Sorcerer", background: "Acolyte", species: "Tiefling",
    skills: ["Arcana", "Persuasion", "Insight", "Deception"] },
  { key: "spellbook", label: "📖 Know LOTS of spells and be the clever one", className: "Wizard", background: "Sage", species: "Gnome",
    skills: ["Investigation", "Insight", "Medicine", "Religion"] },
  { key: "pact", label: "🌑 Mysterious powers from a secret bargain", className: "Warlock", background: "Acolyte", species: "Tiefling",
    skills: ["Deception", "Intimidation", "Investigation", "Arcana"] },
  { key: "heal", label: "✨ Heal and protect with holy magic", className: "Cleric", background: "Acolyte", species: "Dwarf",
    skills: ["Medicine", "Persuasion", "Insight", "History"] },
  { key: "nature", label: "🐺 Nature magic, and turn into animals", className: "Druid", background: "Sage", species: "Elf",
    skills: ["Nature", "Animal Handling", "Perception", "Survival"] },
  { key: "music", label: "🎵 Talk, sing and help my friends with magic", className: "Bard", background: "Acolyte", species: "Halfling",
    skills: ["Persuasion", "Performance", "Insight", "Deception", "Perception"] }
];
// "What's your hero like?" can swap the species for one that fits the class AND the feel.
const HERO_FEELS = [
  { key: "any", label: "🎲 Surprise me (the best fit)" },
  { key: "big", label: "🏔️ Big and strong", species: ["Goliath", "Orc", "Dragonborn", "Dwarf"] },
  { key: "small", label: "🍀 Small and quick", species: ["Halfling", "Gnome"] },
  { key: "magic", label: "🌙 Mysterious and magical", species: ["Tiefling", "Elf", "Dragonborn"] },
  { key: "classic", label: "🙂 A classic hero", species: ["Human", "Elf", "Dwarf"] }
];
// Name ideas for each species (original, for the 🎲 button)
const HERO_NAMES = {
  Dragonborn: ["Kava Emberscale", "Torrin Ashwing", "Mira Brightclaw", "Drax Stormhide"],
  Dwarf: ["Thora Ironfist", "Brom Stonebeard", "Hilda Deepdelver", "Durn Coppervein"],
  Elf: ["Elowen Leafsong", "Thalion Starwhisper", "Nyra Moonbrook", "Aelar Swiftbow"],
  Gnome: ["Pip Gearwhistle", "Nim Tinkerspark", "Bimble Quickwit", "Fizz Copperpot"],
  Goliath: ["Kuri Stonehorn", "Agar Skyreach", "Vala Peakstrider", "Thane Boulderborn"],
  Halfling: ["Rosie Underbough", "Milo Tealeaf", "Tansy Goodbarrel", "Finn Brightfoot"],
  Human: ["Rowan Hale", "Clara Westwood", "Tomas Reed", "Ada Blackthorn"],
  Orc: ["Grakka Ironjaw", "Ulma Swiftaxe", "Dorn Redtusk", "Shara Bonecrusher"],
  Tiefling: ["Vex Ashgrove", "Nyx Emberly", "Zariel Thorn", "Lilith Duskmoor"]
};
// The quick hero's choices, from the two answers. Returns { className, background, species, skills }.
function suggestHero(styleKey, feelKey) {
  const style = PLAY_STYLES.find(function (s) { return s.key === styleKey; }) || PLAY_STYLES[1];
  const feel = HERO_FEELS.find(function (f) { return f.key === feelKey; });
  let species = style.species;
  if (feel && feel.species) {
    // The first species that fits this feel AND is recommended for the class; otherwise the feel's first.
    const good = (CLASS_GUIDE[style.className] || {}).species || [];
    species = feel.species.find(function (sp) { return good.includes(sp); }) || feel.species[0];
  }
  return { className: style.className, background: style.background, species: species, skills: style.skills };
}

const SPECIES_ITEM_IDEAS = {
  Dragonborn: ["{N}'s Scale of the Ancestors", "Wondrous item", [["resist", "Fire"], ["saves"]], "A single great scale from an ancestor, polished like a mirror"],
  Dwarf:      ["{N}'s Rune Hammer", "Weapon", [["weapon"], ["returning"]], "A stout hammer carved with glowing dwarven runes"],
  Elf:        ["{N}'s Moonleaf Cloak", "Wondrous item", [["skill", "Stealth"], ["climb"]], "A grey-green elven cloak that blends into shadows and smells of rain"],
  Gnome:      ["{N}'s Clockwork Pocket Watch", "Wondrous item", [["trinket", "Ticks louder when danger is near"], ["skill", "Investigation"]], "A brass watch full of tiny whirring gears"],
  Goliath:    ["{N}'s Mountain Belt", "Wondrous item", [["stride"], ["resist", "Cold"]], "A wide leather belt with a stone buckle from a mountain peak"],
  Halfling:   ["{N}'s Lucky Acorn", "Wondrous item", [["saves"], ["trinket", "Always finds a snack in your pocket"]], "A smooth acorn on a string, warm from being held"],
  Human:      ["{N}'s Heirloom Sword", "Weapon", [["weapon"], ["skill", "Persuasion"]], "An old family sword with a worn leather grip"],
  Orc:        ["{N}'s Tusk Amulet", "Wondrous item", [["heal"], ["skill", "Intimidation"]], "A carved tusk on a cord, warm as a heartbeat"],
  Tiefling:   ["{N}'s Ember Locket", "Wondrous item", [["resist", "Fire"], ["spell1", "Burning Hands"]], "A black locket with a flame that never goes out inside"]
};

// Ideas for this hero: four for their class (and one for a second class), one for their species, then one for any adventurer
function recommendSpecialItems(character) {
  const first = String(character.name || "Hero").split(" ")[0];
  const ideas = (ITEM_IDEAS[character.className] || ITEM_IDEAS.Fighter).slice(0, 4).concat(
    character.secondClass && ITEM_IDEAS[character.secondClass] ? [ITEM_IDEAS[character.secondClass][0]] : [],
    SPECIES_ITEM_IDEAS[character.species] ? [SPECIES_ITEM_IDEAS[character.species]] : [],
    [["{N}'s Lucky Charm", "Wondrous item", [["heal"], ["light"]], "A little charm from home that has never let them down"]]);
  const seen = {};
  return ideas.filter(function (idea) {   // no doubles (an Elf Rogue already has the Moonleaf Cloak)
    const key = idea[0].replace("{N}", first);
    if (seen[key]) return false;
    seen[key] = true;
    return true;
  }).slice(0, 6).map(function (idea) {
    return makeShopItem(idea[0].replace("{N}", first), idea[1], idea[2].map(function (p) { return { key: p[0], choice: p[1] || "" }; }), idea[3]);
  });
}

// An ability score with item effects applied. A "setAbility" item (Gauntlets of Ogre
// Power, Headband of Intellect) makes the score AT LEAST that high, never lower.
function getAbilityScore(character, abilityKey) {
  let score = character.abilities[abilityKey];
  const set = getActiveItemEffects(character).setAbility;
  if (set && set[abilityKey]) {
    score = Math.max(score, set[abilityKey]);
  }
  return score;
}

// Armor Class: from the armor the character wears (worked out by the rules), or, for
// characters from before armor could be chosen, the number the player typed in.
// Then bonuses from the special item are added on top.
function getAc(character) {
  const base = usesArmorRules(character) ? getArmorAc(character) : character.ac;
  return base + (getActiveItemEffects(character).ac || 0);
}

// Speed in feet: the species' speed, raised by an item that sets a minimum.
function getSpeed(character) {
  const species = findByName(SPECIES, character.species);
  let speed = species ? species.speed : 30;
  // Heavy armor without enough Strength: Speed drops by 10 ft (SRD "Armor").
  const armor = wornArmor(character);
  if (armor && armor.strength && character.abilities.str < armor.strength) speed = speed - 10;
  const minSpeed = getActiveItemEffects(character).minSpeed;
  if (minSpeed) speed = Math.max(speed, minSpeed);
  return speed;
}

// Does the item give Advantage on this skill? (Cloak of Elvenkind and Stealth.)
function itemGivesAdvantage(character, skillName) {
  const list = getActiveItemEffects(character).advantageSkills;
  return Boolean(list) && list.includes(skillName);
}

// A plain-words list of what the item changes, for showing on the sheet.
function describeItemEffects(effects) {
  const lines = [];
  if (effects.ac)    lines.push("+" + effects.ac + " Armor Class");
  if (effects.saves) lines.push("+" + effects.saves + " to every saving throw");
  if (effects.setAbility) {
    for (const key in effects.setAbility) {
      lines.push(abilityName(key) + " becomes " + effects.setAbility[key] + " (if it was lower)");
    }
  }
  if (effects.advantageSkills) lines.push("Advantage on " + effects.advantageSkills.join(" and ") + " checks (rolled for you)");
  if (effects.climbSpeed)      lines.push("Climb Speed equal to your Speed");
  if (effects.minSpeed)        lines.push("Speed is at least " + effects.minSpeed + " ft");
  if (effects.weaponBonus)     lines.push("+" + effects.weaponBonus + " to attack and damage with the weapon you mark ✨ in Weapons & Armor");
  if (effects.archery)         lines.push("Proficient with Longbow and Shortbow, +" + effects.archery + " damage with them");
  return lines;
}

// Levels 1-4 -> +2, 5-8 -> +3, 9-12 -> +4, 13-16 -> +5, 17-20 -> +6.
function getProficiencyBonus(level) {
  return Math.floor((level - 1) / 4) + 2;
}

// ---------- Multiclassing (SRD "Multiclassing") ----------
// A character can have a SECOND class: c.secondClass ("Rogue") and c.secondClassLevel (2).
// c.level is always the TOTAL level; the first class has the rest of the levels.

// [{ name, data, levels }] for each class the character has, first class first.
function getClassLevels(character) {
  const second = character.secondClass ? findByName(CLASSES, character.secondClass) : null;
  let secondLevels = second ? Number(character.secondClassLevel) || 0 : 0;
  secondLevels = Math.min(Math.max(secondLevels, 0), character.level - 1);   // the first class keeps at least 1 level

  const list = [{ name: character.className, data: findByName(CLASSES, character.className), levels: character.level - secondLevels }];
  if (second && secondLevels > 0) list.push({ name: second.name, data: second, levels: secondLevels });
  return list;
}

// How many attacks a character makes when they take the Attack action (SRD 5.2.1 class
// features): Extra Attack at level 5 for Barbarians, Fighters, Monks, Paladins and Rangers
// (2 attacks); a Fighter gets 3 at level 11 and 4 at level 20. With two classes they
// don't add up: you use the best one.
const EXTRA_ATTACK_CLASSES = ["Barbarian", "Fighter", "Monk", "Paladin", "Ranger"];
function getAttacksPerAction(character) {
  let best = 1;
  for (const entry of getClassLevels(character)) {
    if (!EXTRA_ATTACK_CLASSES.includes(entry.name)) continue;
    let n = entry.levels >= 5 ? 2 : 1;
    if (entry.name === "Fighter" && entry.levels >= 11) n = 3;
    if (entry.name === "Fighter" && entry.levels >= 20) n = 4;
    best = Math.max(best, n);
  }
  return best;
}

// =====================================================================
// CLASS FEATURES BY LEVEL (SRD 5.2.1 class tables; the descriptions are short and
// in our own words, so read the SRD for the full rules). "Subclass feature" levels
// depend on the subclass the player picks.
// Each entry: [level, name, what it does]
// =====================================================================
const ASI = "Ability Score Improvement: raise your scores (or take a feat instead).";
const CLASS_FEATURES = {
  Barbarian: [
    [1, "Rage", "A Bonus Action: hit harder with Strength attacks and take half damage from weapons."],
    [1, "Unarmored Defense", "Without armor, your AC is 10 + Dexterity + Constitution."],
    [1, "Weapon Mastery", "Use the special mastery property of some weapons you know."],
    [2, "Danger Sense", "Advantage on Dexterity saves against things you can see."],
    [2, "Reckless Attack", "Attack with Advantage, but enemies get Advantage against you too."],
    [3, "Barbarian Subclass", "Choose your Path (the SRD has the Path of the Berserker)."],
    [3, "Primal Knowledge", "Learn one more skill, and use Strength for some skills while raging."],
    [4, ASI.split(":")[0], ASI],
    [5, "Extra Attack", "Attack twice when you take the Attack action."],
    [5, "Fast Movement", "Your Speed goes up by 10 feet without heavy armor."],
    [6, "Subclass feature", "A new power from your Path."],
    [7, "Feral Instinct", "Advantage on Initiative rolls."],
    [7, "Instinctive Pounce", "Move up to half your Speed when you start a Rage."],
    [8, ASI.split(":")[0], ASI],
    [9, "Brutal Strike", "Give up Advantage from Reckless Attack for extra damage and a special effect."],
    [10, "Subclass feature", "A new power from your Path."],
    [11, "Relentless Rage", "While raging, a Constitution save can keep you on your feet at 0 HP."],
    [12, ASI.split(":")[0], ASI],
    [13, "Improved Brutal Strike", "More Brutal Strike effects."],
    [14, "Subclass feature", "A new power from your Path."],
    [15, "Persistent Rage", "Your Rage lasts longer and only ends when you choose."],
    [16, ASI.split(":")[0], ASI],
    [17, "Improved Brutal Strike", "Brutal Strike gets even stronger."],
    [18, "Indomitable Might", "Strength checks can't roll lower than your Strength score."],
    [19, "Epic Boon", "A powerful feat for legendary heroes."],
    [20, "Primal Champion", "Strength and Constitution go up by 4 (to a maximum of 25)."]
  ],
  Bard: [
    [1, "Bardic Inspiration", "A Bonus Action: give a friend a die to add to a roll."],
    [1, "Spellcasting", "Cast bard spells using Charisma."],
    [2, "Expertise", "Double your proficiency bonus for two skills."],
    [2, "Jack of All Trades", "Add half your proficiency bonus to checks you aren't trained in."],
    [3, "Bard Subclass", "Choose your College (the SRD has the College of Lore)."],
    [4, ASI.split(":")[0], ASI],
    [5, "Font of Inspiration", "Bardic Inspiration comes back after a Short Rest too."],
    [6, "Subclass feature", "A new power from your College."],
    [7, "Countercharm", "Help a friend reroll a failed save against being charmed or frightened."],
    [8, ASI.split(":")[0], ASI],
    [9, "Expertise", "Double proficiency for two more skills."],
    [10, "Magical Secrets", "Learn spells from other classes' lists."],
    [12, ASI.split(":")[0], ASI],
    [14, "Subclass feature", "A new power from your College."],
    [16, ASI.split(":")[0], ASI],
    [18, "Superior Inspiration", "Regain Bardic Inspiration when you roll Initiative."],
    [19, "Epic Boon", "A powerful feat for legendary heroes."],
    [20, "Words of Creation", "Two famous spells are always ready, and can affect two creatures."]
  ],
  Cleric: [
    [1, "Spellcasting", "Cast cleric spells using Wisdom."],
    [1, "Divine Order", "Choose to be a Protector (armor and weapons) or a Thaumaturge (extra magic)."],
    [2, "Channel Divinity", "Divine power a few times per rest: turn undead or a domain power."],
    [3, "Cleric Subclass", "Choose your Domain (the SRD has the Life Domain)."],
    [4, ASI.split(":")[0], ASI],
    [5, "Sear Undead", "Turning undead also burns them with radiant damage."],
    [6, "Subclass feature", "A new power from your Domain."],
    [7, "Blessed Strikes", "Extra radiant damage on hits, or stronger cantrips."],
    [8, ASI.split(":")[0], ASI],
    [10, "Divine Intervention", "Ask your god to cast a spell for you."],
    [12, ASI.split(":")[0], ASI],
    [14, "Improved Blessed Strikes", "Blessed Strikes gets stronger."],
    [16, ASI.split(":")[0], ASI],
    [17, "Subclass feature", "A new power from your Domain."],
    [19, "Epic Boon", "A powerful feat for legendary heroes."],
    [20, "Greater Divine Intervention", "Divine Intervention can even cast Wish."]
  ],
  Druid: [
    [1, "Spellcasting", "Cast druid spells using Wisdom."],
    [1, "Druidic", "The secret language of druids."],
    [1, "Primal Order", "Choose to be a Magician (extra cantrip) or a Warden (armor and weapons)."],
    [2, "Wild Shape", "Turn into an animal for a while."],
    [2, "Wild Companion", "Summon a spirit animal friend."],
    [3, "Druid Subclass", "Choose your Circle (the SRD has the Circle of the Land)."],
    [4, ASI.split(":")[0], ASI],
    [5, "Wild Resurgence", "Trade spell slots and Wild Shape uses."],
    [6, "Subclass feature", "A new power from your Circle."],
    [7, "Elemental Fury", "Extra elemental damage on hits, or stronger cantrips."],
    [8, ASI.split(":")[0], ASI],
    [10, "Subclass feature", "A new power from your Circle."],
    [12, ASI.split(":")[0], ASI],
    [14, "Subclass feature", "A new power from your Circle."],
    [15, "Improved Elemental Fury", "Elemental Fury gets stronger."],
    [16, ASI.split(":")[0], ASI],
    [18, "Beast Spells", "Cast spells while in Wild Shape."],
    [19, "Epic Boon", "A powerful feat for legendary heroes."],
    [20, "Archdruid", "Wild Shape almost never runs out."]
  ],
  Fighter: [
    [1, "Fighting Style", "A fighting specialty, like a bonus with bows or with a shield."],
    [1, "Second Wind", "A Bonus Action: heal 1d10 + your fighter level."],
    [1, "Weapon Mastery", "Use the special mastery property of some weapons you know."],
    [2, "Action Surge", "Once per rest, take one extra action on your turn."],
    [2, "Tactical Mind", "Spend a Second Wind to add 1d10 to a failed check."],
    [3, "Fighter Subclass", "Choose your path (the SRD has the Champion)."],
    [4, ASI.split(":")[0], ASI],
    [5, "Extra Attack", "Attack twice when you take the Attack action."],
    [5, "Tactical Shift", "Second Wind also lets you move without provoking attacks."],
    [6, ASI.split(":")[0], ASI],
    [7, "Subclass feature", "A new power from your subclass."],
    [8, ASI.split(":")[0], ASI],
    [9, "Indomitable", "Reroll a failed saving throw (with a bonus)."],
    [9, "Tactical Master", "Change a weapon's mastery property for an attack."],
    [10, "Subclass feature", "A new power from your subclass."],
    [11, "Two Extra Attacks", "Attack three times when you take the Attack action."],
    [12, ASI.split(":")[0], ASI],
    [13, "Indomitable (two uses)", "Use Indomitable twice per rest."],
    [13, "Studied Attacks", "After a miss, your next attack on that target has Advantage."],
    [14, ASI.split(":")[0], ASI],
    [15, "Subclass feature", "A new power from your subclass."],
    [16, ASI.split(":")[0], ASI],
    [17, "Action Surge (two uses)", "Use Action Surge twice per rest (once per turn)."],
    [17, "Indomitable (three uses)", "Use Indomitable three times per rest."],
    [18, "Subclass feature", "A new power from your subclass."],
    [19, "Epic Boon", "A powerful feat for legendary heroes."],
    [20, "Three Extra Attacks", "Attack four times when you take the Attack action."]
  ],
  Monk: [
    [1, "Martial Arts", "Use Dexterity and a Martial Arts die with unarmed strikes and monk weapons."],
    [1, "Unarmored Defense", "Without armor, your AC is 10 + Dexterity + Wisdom."],
    [2, "Monk's Focus", "Focus Points for Flurry of Blows (two quick strikes), Patient Defense and Step of the Wind."],
    [2, "Unarmored Movement", "Your Speed goes up without armor."],
    [2, "Uncanny Metabolism", "When you roll Initiative, regain Focus and some HP once per rest."],
    [3, "Deflect Attacks", "Use your Reaction to reduce damage from an attack."],
    [3, "Monk Subclass", "Choose your Warrior path (the SRD has the Warrior of the Open Hand)."],
    [4, ASI.split(":")[0], ASI],
    [4, "Slow Fall", "Take less damage from falling."],
    [5, "Extra Attack", "Attack twice when you take the Attack action."],
    [5, "Stunning Strike", "Spend Focus to try to stun a creature you hit."],
    [6, "Empowered Strikes", "Your unarmed strikes can deal force damage."],
    [6, "Subclass feature", "A new power from your subclass."],
    [7, "Evasion", "Take no damage (or half) from many area effects."],
    [8, ASI.split(":")[0], ASI],
    [9, "Acrobatic Movement", "Run along walls and across water."],
    [10, "Heightened Focus", "Flurry of Blows and your other Focus moves get stronger."],
    [10, "Self-Restoration", "End being charmed, frightened or poisoned on yourself."],
    [11, "Subclass feature", "A new power from your subclass."],
    [12, ASI.split(":")[0], ASI],
    [13, "Deflect Energy", "Deflect Attacks works against any damage type."],
    [14, "Disciplined Survivor", "Proficiency in all saving throws, and spend Focus to reroll one."],
    [15, "Perfect Focus", "Regain Focus when you roll Initiative."],
    [16, ASI.split(":")[0], ASI],
    [17, "Subclass feature", "A new power from your subclass."],
    [18, "Superior Defense", "Spend Focus to resist all damage except force for a minute."],
    [19, "Epic Boon", "A powerful feat for legendary heroes."],
    [20, "Body and Mind", "Dexterity and Wisdom go up by 4 (to a maximum of 25)."]
  ],
  Paladin: [
    [1, "Lay On Hands", "A Bonus Action: heal someone from a pool of 5 HP per paladin level."],
    [1, "Spellcasting", "Cast paladin spells using Charisma."],
    [1, "Weapon Mastery", "Use the special mastery property of some weapons you know."],
    [2, "Fighting Style", "A fighting specialty, like a bonus with a shield or two hands."],
    [2, "Paladin's Smite", "You always have Divine Smite ready: extra radiant damage right after a hit."],
    [3, "Channel Divinity", "Divine power a few times per rest."],
    [3, "Paladin Subclass", "Swear your Oath (the SRD has the Oath of Devotion)."],
    [4, ASI.split(":")[0], ASI],
    [5, "Extra Attack", "Attack twice when you take the Attack action."],
    [5, "Faithful Steed", "Find Steed is always ready, and once per day costs no slot."],
    [6, "Aura of Protection", "You and nearby friends add your Charisma to saving throws."],
    [7, "Subclass feature", "A new power from your Oath."],
    [8, ASI.split(":")[0], ASI],
    [9, "Abjure Foes", "Use Channel Divinity to frighten enemies."],
    [10, "Aura of Courage", "You and nearby friends can't be frightened."],
    [11, "Radiant Strikes", "Your melee weapon hits deal an extra 1d8 radiant damage."],
    [12, ASI.split(":")[0], ASI],
    [14, "Restoring Touch", "Lay On Hands can also end conditions."],
    [15, "Subclass feature", "A new power from your Oath."],
    [16, ASI.split(":")[0], ASI],
    [18, "Aura Expansion", "Your auras reach farther."],
    [19, "Epic Boon", "A powerful feat for legendary heroes."],
    [20, "Subclass feature", "The greatest power of your Oath."]
  ],
  Ranger: [
    [1, "Spellcasting", "Cast ranger spells using Wisdom."],
    [1, "Favored Enemy", "Hunter's Mark is always ready, and some casts cost no slot."],
    [1, "Weapon Mastery", "Use the special mastery property of some weapons you know."],
    [2, "Deft Explorer", "Expertise in a skill, and more languages."],
    [2, "Fighting Style", "A fighting specialty, like a bonus with bows."],
    [3, "Ranger Subclass", "Choose your path (the SRD has the Hunter)."],
    [4, ASI.split(":")[0], ASI],
    [5, "Extra Attack", "Attack twice when you take the Attack action."],
    [6, "Roving", "Your Speed goes up, and you can climb and swim."],
    [7, "Subclass feature", "A new power from your subclass."],
    [8, ASI.split(":")[0], ASI],
    [9, "Expertise", "Double your proficiency bonus for two skills."],
    [10, "Tireless", "Gain temporary HP and shake off exhaustion."],
    [11, "Subclass feature", "A new power from your subclass."],
    [12, ASI.split(":")[0], ASI],
    [13, "Relentless Hunter", "Damage can't break your concentration on Hunter's Mark."],
    [14, "Nature's Veil", "Turn invisible for a moment."],
    [15, "Subclass feature", "A new power from your subclass."],
    [16, ASI.split(":")[0], ASI],
    [17, "Precise Hunter", "Advantage on attacks against your Hunter's Mark target."],
    [18, "Feral Senses", "Sense nearby creatures even when you can't see them."],
    [19, "Epic Boon", "A powerful feat for legendary heroes."],
    [20, "Foe Slayer", "Hunter's Mark deals more damage."]
  ],
  Rogue: [
    [1, "Expertise", "Double your proficiency bonus for two skills."],
    [1, "Sneak Attack", "Once per turn, extra damage (1d6 per two rogue levels) with a finesse or ranged weapon when you have Advantage or a friend is next to the target."],
    [1, "Thieves' Cant", "The secret language of rogues."],
    [1, "Weapon Mastery", "Use the special mastery property of some weapons you know."],
    [2, "Cunning Action", "A Bonus Action to Dash, Disengage or Hide."],
    [3, "Rogue Subclass", "Choose your path (the SRD has the Thief)."],
    [3, "Steady Aim", "A Bonus Action: if you haven't moved, gain Advantage on your next attack."],
    [4, ASI.split(":")[0], ASI],
    [5, "Cunning Strike", "Trade Sneak Attack dice for tricks like tripping or poisoning."],
    [5, "Uncanny Dodge", "Use your Reaction to halve the damage of an attack."],
    [6, "Expertise", "Double proficiency for two more skills."],
    [7, "Evasion", "Take no damage (or half) from many area effects."],
    [7, "Reliable Talent", "Trained skill checks can't roll lower than 10."],
    [8, ASI.split(":")[0], ASI],
    [9, "Subclass feature", "A new power from your subclass."],
    [10, ASI.split(":")[0], ASI],
    [11, "Improved Cunning Strike", "Use two Cunning Strike tricks at once."],
    [12, ASI.split(":")[0], ASI],
    [13, "Subclass feature", "A new power from your subclass."],
    [14, "Devious Strikes", "New, stronger Cunning Strike tricks."],
    [15, "Slippery Mind", "Proficiency in Wisdom and Charisma saves."],
    [16, ASI.split(":")[0], ASI],
    [17, "Subclass feature", "A new power from your subclass."],
    [18, "Elusive", "Attacks can't have Advantage against you."],
    [19, "Epic Boon", "A powerful feat for legendary heroes."],
    [20, "Stroke of Luck", "Turn a failed d20 roll into a 20, once per rest."]
  ],
  Sorcerer: [
    [1, "Spellcasting", "Cast sorcerer spells using Charisma."],
    [1, "Innate Sorcery", "A Bonus Action: for a minute your spells are harder to resist and hit more often."],
    [2, "Font of Magic", "Sorcery Points to make spell slots (and the other way round)."],
    [2, "Metamagic", "Change how your spells work, like casting them silently or farther."],
    [3, "Sorcerer Subclass", "Choose your origin (the SRD has Draconic Sorcery)."],
    [4, ASI.split(":")[0], ASI],
    [5, "Sorcerous Restoration", "Regain some Sorcery Points on a Short Rest."],
    [6, "Subclass feature", "A new power from your origin."],
    [7, "Sorcery Incarnate", "Use Innate Sorcery more often, with two Metamagic options at once."],
    [8, ASI.split(":")[0], ASI],
    [10, "Metamagic", "Learn more Metamagic options."],
    [12, ASI.split(":")[0], ASI],
    [14, "Subclass feature", "A new power from your origin."],
    [16, ASI.split(":")[0], ASI],
    [17, "Metamagic", "Learn more Metamagic options."],
    [18, "Subclass feature", "A new power from your origin."],
    [19, "Epic Boon", "A powerful feat for legendary heroes."],
    [20, "Arcane Apotheosis", "Use one Metamagic option per turn for free while Innate Sorcery is on."]
  ],
  Warlock: [
    [1, "Eldritch Invocations", "Special magical gifts from your patron."],
    [1, "Pact Magic", "A few spell slots that come back after a Short Rest."],
    [2, "Magical Cunning", "Regain some Pact Magic slots once per day."],
    [3, "Warlock Subclass", "Choose your Patron (the SRD has the Fiend)."],
    [4, ASI.split(":")[0], ASI],
    [6, "Subclass feature", "A new power from your Patron."],
    [8, ASI.split(":")[0], ASI],
    [9, "Contact Patron", "Speak with your patron to ask questions."],
    [10, "Subclass feature", "A new power from your Patron."],
    [11, "Mystic Arcanum (level 6 spell)", "Cast one level 6 spell once per day."],
    [12, ASI.split(":")[0], ASI],
    [13, "Mystic Arcanum (level 7 spell)", "Cast one level 7 spell once per day."],
    [14, "Subclass feature", "A new power from your Patron."],
    [15, "Mystic Arcanum (level 8 spell)", "Cast one level 8 spell once per day."],
    [16, ASI.split(":")[0], ASI],
    [17, "Mystic Arcanum (level 9 spell)", "Cast one level 9 spell once per day."],
    [19, "Epic Boon", "A powerful feat for legendary heroes."],
    [20, "Eldritch Master", "Magical Cunning brings back all your Pact Magic slots."]
  ],
  Wizard: [
    [1, "Spellcasting", "Cast wizard spells from your spellbook, using Intelligence."],
    [1, "Ritual Adept", "Cast ritual spells straight from your spellbook."],
    [1, "Arcane Recovery", "Once a day, regain some spell slots on a Short Rest."],
    [2, "Scholar", "Expertise in one knowledge skill."],
    [3, "Wizard Subclass", "Choose your school (the SRD has the Evoker)."],
    [4, ASI.split(":")[0], ASI],
    [5, "Memorize Spell", "Swap one prepared spell after a Short Rest."],
    [6, "Subclass feature", "A new power from your school."],
    [8, ASI.split(":")[0], ASI],
    [10, "Subclass feature", "A new power from your school."],
    [12, ASI.split(":")[0], ASI],
    [14, "Subclass feature", "A new power from your school."],
    [16, ASI.split(":")[0], ASI],
    [18, "Spell Mastery", "Cast one level 1 and one level 2 spell at will."],
    [19, "Epic Boon", "A powerful feat for legendary heroes."],
    [20, "Signature Spells", "Two level 3 spells are always ready, and free once per rest."]
  ]
};

// The features a character has, class by class: [{ className, levels, features: [[level, name, text]] }]
function getClassFeatures(character) {
  return getClassLevels(character).map(function (entry) {
    const all = CLASS_FEATURES[entry.name] || [];
    return {
      className: entry.name,
      levels: entry.levels,
      features: all.filter(function (f) { return f[0] <= entry.levels; })
    };
  });
}

// ---------------------------------------------------------------------
// The numbers behind the features that matter in a fight. Worked out from the
// class levels (a two-class hero uses each class's own levels).
//   secondWind: { uses, heal }          (Fighter) Bonus Action, heal 1d10 + fighter level
//   actionSurge: uses                   (Fighter 2+) one extra action, once per turn
//   sneakDice: number of d6             (Rogue) once per turn
//   steadyAim: true                     (Rogue 3+) Bonus Action: Advantage on your next attack if you haven't moved
//   rage: { uses, bonus }               (Barbarian) Bonus Action; + damage on Strength weapon hits; half weapon damage
//   layOnHands: pool of HP              (Paladin) Bonus Action, heal from the pool
//   radiantStrikes: true                (Paladin 11+) +1d8 radiant on melee weapon hits
//   focus: points                       (Monk 2+) Flurry of Blows costs 1: two unarmed strikes as a Bonus Action
// ---------------------------------------------------------------------
function getCombatFeatures(character) {
  const f = {};
  for (const entry of getClassLevels(character)) {
    const n = entry.levels;
    if (entry.name === "Fighter") {
      f.secondWind = { uses: n >= 10 ? 4 : n >= 4 ? 3 : 2, heal: "1d10+" + n };
      if (n >= 2) f.actionSurge = n >= 17 ? 2 : 1;
    }
    if (entry.name === "Rogue") {
      f.sneakDice = Math.ceil(n / 2);
      if (n >= 2) f.cunningAction = true;   // Dash, Disengage or Hide as a bonus action
      if (n >= 3) f.steadyAim = true;
    }
    if (entry.name === "Barbarian") {
      f.rage = { uses: n >= 17 ? 6 : n >= 12 ? 5 : n >= 6 ? 4 : n >= 3 ? 3 : 2, bonus: n >= 16 ? 4 : n >= 9 ? 3 : 2 };
    }
    if (entry.name === "Paladin") {
      f.layOnHands = 5 * n;
      if (n >= 11) f.radiantStrikes = true;
    }
    if (entry.name === "Monk" && n >= 2) f.focus = n;
  }
  return f;
}

// "Fighter" or "Fighter 2 / Rogue 1"
function classSummary(character) {
  const list = getClassLevels(character);
  if (list.length === 1) return character.className || "";
  return list.map(function (entry) {
    return entry.name + " " + entry.levels;
  }).join(" / ");
}

// "Strength or Dexterity" / "Dexterity and Wisdom"
function describePrimary(charClass) {
  return charClass.primary.map(abilityName).join(charClass.primaryAnyOne ? " or " : " and ");
}

// Does this set of scores have 13+ in the class's Primary Ability?
function meetsPrimary(abilities, charClass) {
  const checks = charClass.primary.map(function (key) {
    return abilities[key] >= 13;
  });
  return charClass.primaryAnyOne ? checks.includes(true) : !checks.includes(false);
}

// To multiclass you need 13+ in the Primary Ability of BOTH classes.
// Returns a list of problems (empty = allowed).
function getMulticlassProblems(abilities, firstClass, secondClass) {
  const problems = [];
  if (!firstClass || !secondClass) return problems;
  if (firstClass.name === secondClass.name) problems.push("Your second class must be different from your first.");
  if (!meetsPrimary(abilities, firstClass))  problems.push("To multiclass, a " + firstClass.name + " needs 13+ in " + describePrimary(firstClass) + ".");
  if (!meetsPrimary(abilities, secondClass)) problems.push("To become a " + secondClass.name + " you need 13+ in " + describePrimary(secondClass) + ".");
  return problems;
}

// Hit Dice: "3d10" or "2d10 + 1d8" (dice of the same size are pooled together).
function getHitDiceText(character) {
  const pool = {};
  for (const entry of getClassLevels(character)) {
    const die = entry.data ? entry.data.hitDie : 8;
    pool[die] = (pool[die] || 0) + entry.levels;
  }
  return Object.keys(pool).sort(function (a, b) {
    return b - a;
  }).map(function (die) {
    return pool[die] + "d" + die;
  }).join(" + ");
}

// Max HP: at level 1, your FIRST class's hit die's highest number + Con modifier.
// Every level after that (in either class): that class's hit die average (rounded up) + Con modifier.
function getMaxHp(character) {
  const species = findByName(SPECIES, character.species);
  const conMod = getModifier(getAbilityScore(character, "con"));
  const classes = getClassLevels(character);

  let hp = 0;
  classes.forEach(function (entry, index) {
    const hitDie = entry.data ? entry.data.hitDie : 8;
    let levels = entry.levels;
    if (index === 0) {
      hp = hp + hitDie + conMod;   // level 1 is always in the first class
      levels = levels - 1;
    }
    hp = hp + levels * (hitDie / 2 + 1 + conMod);
  });

  if (species && species.bonusHpPerLevel) {
    hp = hp + species.bonusHpPerLevel * character.level;
  }
  return Math.max(hp, 1);   // you always have at least 1 HP
}

// AC without armor: 10 + Dex modifier.
// Barbarians and Monks (Unarmored Defense) also add another ability.
// A multiclass Barbarian/Monk can only use ONE Unarmored Defense (SRD "Armor Class");
// we use the first class's.
function getUnarmoredAc(character) {
  let ac = 10 + getModifier(getAbilityScore(character, "dex"));
  const withDefense = getClassLevels(character).find(function (entry) {
    return entry.data && entry.data.unarmoredDefense;
  });
  if (withDefense) {
    ac = ac + getModifier(getAbilityScore(character, withDefense.data.unarmoredDefense));
  }
  return ac;
}

// =====================================================================
// WEAPONS AND ARMOR: the rules
// =====================================================================

// Characters made before armor could be chosen have no "armor" property: they keep
// the AC number typed on their sheet until the player picks their armor.
function usesArmorRules(character) {
  return typeof character.armor === "string";
}

// The armor the character is wearing (the ARMOR entry), or null for none.
function wornArmor(character) {
  return usesArmorRules(character) ? findByName(ARMOR, character.armor) || null : null;
}

// Which weapon and armor training a character has, from all their classes.
function getTraining(character) {
  const weapons = new Set(), armor = new Set();
  getClassLevels(character).forEach(function (entry, index) {
    const training = CLASS_TRAINING[entry.name];
    if (!training) return;
    const part = index === 0 ? training : training.multiclass;   // a second class gives less
    for (const w of part.weapons) weapons.add(w);
    for (const a of part.armor) armor.add(a);
  });
  return { weapons: weapons, armor: armor };
}

function isWeaponProficient(character, weapon) {
  const w = getTraining(character).weapons;
  if (weapon.category === "Simple" && w.has("simple")) return true;
  if (weapon.category === "Martial") {
    if (w.has("martial")) return true;
    if (w.has("martialLight") && weapon.props.includes("Light")) return true;
    if (w.has("martialFinesseOrLight") && (weapon.props.includes("Light") || weapon.props.includes("Finesse"))) return true;
  }
  // Bracers of Archery: proficiency with the Longbow and Shortbow.
  if (getActiveItemEffects(character).archery && (weapon.name === "Longbow" || weapon.name === "Shortbow")) return true;
  return false;
}

function isArmorTrained(character, armor) {
  return getTraining(character).armor.has(armor.category.toLowerCase());
}

function isShieldTrained(character) {
  return getTraining(character).armor.has("shield");
}

// Is the character a Monk (for Martial Arts)? A Monk weapon is a Simple Melee weapon,
// or a Martial Melee weapon with the Light property.
function monkLevel(character) {
  const entry = getClassLevels(character).find(function (e) { return e.name === "Monk"; });
  return entry ? entry.levels : 0;
}
function isMonkWeapon(weapon) {
  return weapon.kind === "Melee" && (weapon.category === "Simple" || weapon.props.includes("Light"));
}
// Martial Arts die by Monk level: d6, d8 at 5, d10 at 11, d12 at 17.
function martialArtsDie(level) {
  return level >= 17 ? 12 : level >= 11 ? 10 : level >= 5 ? 8 : 6;
}

// Armor Class from what the character is wearing (SRD "Armor"):
//   no armor: 10 + Dex (or Unarmored Defense)     light: base + Dex
//   medium: base + Dex, at most +2               heavy: base only
//   a Shield adds +2, but only with Shield training. A Monk's Unarmored Defense needs no Shield.
function getArmorAc(character) {
  const dex = getModifier(getAbilityScore(character, "dex"));
  const armor = wornArmor(character);
  const shield = character.shield === true;
  let ac;
  if (!armor) {
    const withDefense = getClassLevels(character).find(function (entry) {
      return entry.data && entry.data.unarmoredDefense && !(entry.name === "Monk" && shield);
    });
    ac = 10 + dex + (withDefense ? getModifier(getAbilityScore(character, withDefense.data.unarmoredDefense)) : 0);
  } else {
    const dexPart = armor.dexMax === null ? dex : Math.min(dex, armor.dexMax);
    ac = armor.base + dexPart;
  }
  if (shield && isShieldTrained(character)) ac = ac + SHIELD_BONUS;
  return ac;
}

// Problems with the character's armor, in plain words (empty list = all fine).
function getArmorWarnings(character) {
  const warnings = [];
  const armor = wornArmor(character);
  if (armor && !isArmorTrained(character, armor)) {
    warnings.push("Not trained with " + armor.category.toLowerCase() + " armor: Disadvantage on every d20 roll using Strength or Dexterity, and no spellcasting.");
  }
  if (character.shield && !isShieldTrained(character)) {
    warnings.push("Not trained with Shields: the Shield gives no AC.");
  }
  if (armor && armor.strength && character.abilities.str < armor.strength) {
    warnings.push(armor.name + " needs Strength " + armor.strength + ": Speed is 10 ft slower.");
  }
  if (armor && armor.stealth) warnings.push(armor.name + ": Disadvantage on Stealth checks (rolled for you).");
  return warnings;
}

// Everything about one weapon attack, worked out by the rules:
//   { name, toHit, damage: "1d8+3", twoHanded: "1d10+3" (Versatile), type, proficient, notes }
// Melee weapons use Strength, ranged use Dexterity, Finesse uses the better of the two.
// A Monk can use Dexterity with Monk weapons and roll the Martial Arts die instead.
function getWeaponAttack(character, weaponName) {
  // An ordinary weapon, or one of the hero's special weapons (it fights like the weapon it's built on)
  const special = findByName(WEAPONS, weaponName) ? null : findSpecialWeapon(character, weaponName);
  const weapon = special ? specialWeaponBase(special) : findByName(WEAPONS, weaponName);
  if (!weapon) return null;
  const shownName = special ? special.name : weapon.name;
  const str = getModifier(getAbilityScore(character, "str"));
  const dex = getModifier(getAbilityScore(character, "dex"));
  const monk = monkLevel(character) > 0 && isMonkWeapon(weapon);

  let mod = weapon.kind === "Ranged" ? dex : str;
  if (weapon.props.includes("Finesse") || monk) mod = Math.max(str, dex);

  const proficient = isWeaponProficient(character, weapon);
  const effects = getActiveItemEffects(character);
  const magic = effects.weaponBonus && character.magicWeapon === shownName ? effects.weaponBonus : 0;
  const archery = effects.archery && (weapon.name === "Longbow" || weapon.name === "Shortbow") ? effects.archery : 0;

  let die = weapon.damage;
  const notes = [];
  if (monk) {
    const maDie = martialArtsDie(monkLevel(character));
    const sides = Number((die.split("d")[1]) || 0);
    if (maDie > sides && !die.startsWith("2")) {
      die = "1d" + maDie;
      notes.push("Martial Arts die");
    }
  }
  const bonus = mod + magic + archery;
  const withBonus = function (dice) {
    return dice + (bonus ? formatBonus(bonus) : "");   // "1d8" + "+3" = "1d8+3"
  };

  if (!proficient) notes.push("not proficient: no proficiency bonus");
  if (magic) notes.push("✨ +" + magic + " magic weapon");
  if (archery) notes.push("+" + archery + " damage from Bracers of Archery");
  if (weapon.range) notes.push((weapon.props.includes("Thrown") ? "thrown " : "range ") + weapon.range + " ft");
  if (weapon.props.includes("Reach")) notes.push("reach 10 ft");

  if (special) notes.unshift("✨ special weapon (based on: " + weapon.name + ")");
  return {
    name: shownName,
    weapon: weapon,
    toHit: mod + (proficient ? getProficiencyBonus(character.level) : 0) + magic,
    damage: withBonus(die),
    twoHanded: weapon.versatile ? withBonus(weapon.versatile) : null,
    type: weapon.type,
    proficient: proficient,
    ability: mod === str && !(weapon.kind === "Ranged") ? "str" : "dex",
    notes: notes
  };
}

// An Unarmed Strike: 1 + Strength modifier (a Monk uses the Martial Arts die and can use Dex).
function getUnarmedAttack(character) {
  const str = getModifier(getAbilityScore(character, "str"));
  const dex = getModifier(getAbilityScore(character, "dex"));
  const level = monkLevel(character);
  const mod = level ? Math.max(str, dex) : str;
  const damage = level ? "1d" + martialArtsDie(level) + (mod ? formatBonus(mod) : "") : String(Math.max(1 + str, 1));
  return {
    name: "Unarmed Strike", toHit: mod + getProficiencyBonus(character.level), damage: damage, twoHanded: null,
    type: "Bludgeoning", proficient: true, ability: mod === str ? "str" : "dex", notes: level ? ["Martial Arts"] : []
  };
}

// Every attack the character can make: their weapons, then an Unarmed Strike.
function getAttacks(character) {
  const list = [];
  for (const name of character.weapons || []) {
    const attack = getWeaponAttack(character, name);
    if (attack) list.push(attack);
  }
  list.push(getUnarmedAttack(character));
  return list;
}

// Average damage of dice like "1d8+3" (for picking someone's best attack).
function averageDamage(text) {
  let total = 0;
  for (const part of String(text).replace(/\s+/g, "").match(/[+-]?[^+-]+/g) || []) {
    const sign = part.startsWith("-") ? -1 : 1;
    const body = part.replace(/^[+-]/, "");
    if (body.includes("d")) {
      const [count, sides] = body.split("d").map(Number);
      total += sign * count * (sides + 1) / 2;
    } else {
      total += sign * Number(body);
    }
  }
  return total;
}

// =====================================================================
// SPELLCASTING: the rules (SRD 5.2.1 "Spells", class features, and "Multiclassing")
// =====================================================================
// A character's spells are saved on the character like this:
//   spellbook: { "Wizard": { cantrips: ["Fire Bolt"], prepared: ["Shield", "Fireball"] } }
//   slotsUsed: [0, 1, 0, ...]  (spell slots spent, for levels 1-9)      pactUsed: 0  (a Warlock's spent slots)
// A character with two spellcasting classes has a section for each. The spells data
// itself (SPELLS) is in spells.js, loaded only by the pages that show spells.

// The classes this character has that cast spells: [{ name, levels, table }].
function getSpellcastingClasses(character) {
  return getClassLevels(character).filter(function (entry) {
    return Boolean(SPELLCASTING[entry.name]);
  }).map(function (entry) {
    return { name: entry.name, levels: entry.levels, table: SPELLCASTING[entry.name] };
  });
}

function isSpellcaster(character) {
  return getSpellcastingClasses(character).length > 0;
}

function getSpellModifier(character, className) {
  return getModifier(getAbilityScore(character, SPELLCASTING[className].ability));
}

// Spell save DC = 8 + proficiency bonus + spellcasting ability modifier.
function getSpellSaveDc(character, className) {
  return 8 + getProficiencyBonus(character.level) + getSpellModifier(character, className);
}

// Spell attack bonus = proficiency bonus + spellcasting ability modifier.
function getSpellAttackBonus(character, className) {
  return getProficiencyBonus(character.level) + getSpellModifier(character, className);
}

// The slots a class could have on its own (full casters: their level; half casters: half, rounded up).
function classOwnSlots(entry) {
  const level = entry.table.kind === "half" ? Math.ceil(entry.levels / 2) : entry.levels;
  return MULTICLASS_SLOTS[Math.min(Math.max(level, 1), 20) - 1];
}

// How many cantrips the character knows, how many spells they prepare, and the highest spell
// level they may prepare, for ONE class (each class counts as if it were their only class).
function getSpellLimits(character, className) {
  const entry = getSpellcastingClasses(character).find(function (e) { return e.name === className; });
  if (!entry) return { cantrips: 0, prepared: 0, maxLevel: 0 };
  const index = Math.min(Math.max(entry.levels, 1), 20) - 1;
  let maxLevel = 0;
  if (entry.table.kind === "pact") {
    maxLevel = entry.table.pactLevel[index];
  } else {
    classOwnSlots(entry).forEach(function (count, i) {
      if (count > 0) maxLevel = i + 1;
    });
  }
  return { cantrips: entry.table.cantrips[index], prepared: entry.table.prepared[index], maxLevel: maxLevel };
}

// The spell slots that aren't a Warlock's: [level 1 total, ..., level 9 total].
// Add all levels in full-caster classes and half of each half-caster class (rounded up),
// then look that total up in the Multiclass Spellcaster table.
function getSpellSlotTotals(character) {
  let casterLevel = 0;
  for (const entry of getSpellcastingClasses(character)) {
    if (entry.table.kind === "full") casterLevel += entry.levels;
    if (entry.table.kind === "half") casterLevel += Math.ceil(entry.levels / 2);
  }
  if (casterLevel < 1) return [0, 0, 0, 0, 0, 0, 0, 0, 0];
  return MULTICLASS_SLOTS[Math.min(casterLevel, 20) - 1].slice();
}

// A Warlock's Pact Magic slots: { count, level } (all the same level), or null.
function getPactSlots(character) {
  const entry = getSpellcastingClasses(character).find(function (e) { return e.table.kind === "pact"; });
  if (!entry) return null;
  const index = Math.min(Math.max(entry.levels, 1), 20) - 1;
  return { count: entry.table.pactSlots[index], level: entry.table.pactLevel[index] };
}

// Slots still unspent: [level 1 left, ..., level 9 left].
function getSpellSlotsLeft(character) {
  const used = character.slotsUsed || [];
  return getSpellSlotTotals(character).map(function (total, i) {
    return Math.max(total - (used[i] || 0), 0);
  });
}

function getPactSlotsLeft(character) {
  const pact = getPactSlots(character);
  return pact ? Math.max(pact.count - (character.pactUsed || 0), 0) : 0;
}

// The slots that could cast this spell (its level or higher, with some left):
// [{ kind: "slot" | "pact", level, left }]. Cantrips need no slot.
function getSlotChoices(character, spell) {
  const choices = [];
  getSpellSlotsLeft(character).forEach(function (left, i) {
    if (i + 1 >= spell.level && left > 0) choices.push({ kind: "slot", level: i + 1, left: left });
  });
  const pact = getPactSlots(character);
  const pactLeft = getPactSlotsLeft(character);
  if (pact && pact.level >= spell.level && pactLeft > 0) choices.push({ kind: "pact", level: pact.level, left: pactLeft });
  return choices;
}

// Spend one slot (kind "slot" at a level, or "pact"). Returns false if there isn't one.
function spendSpellSlot(character, kind, level) {
  if (kind === "pact") {
    if (getPactSlotsLeft(character) < 1) return false;
    character.pactUsed = (character.pactUsed || 0) + 1;
    return true;
  }
  if (getSpellSlotsLeft(character)[level - 1] < 1) return false;
  if (!Array.isArray(character.slotsUsed)) character.slotsUsed = [0, 0, 0, 0, 0, 0, 0, 0, 0];
  character.slotsUsed[level - 1] = (character.slotsUsed[level - 1] || 0) + 1;
  return true;
}

// Undo a spent slot (the GM's ↩️ Undo in auto mode)
function giveSlotBack(character, slot) {
  if (!slot) return;
  if (slot.kind === "pact") { character.pactUsed = Math.max((character.pactUsed || 0) - 1, 0); return; }
  const i = Math.min(Math.max((Number(slot.level) || 1) - 1, 0), 8);
  if (Array.isArray(character.slotsUsed)) character.slotsUsed[i] = Math.max((character.slotsUsed[i] || 0) - 1, 0);
}

// A Long Rest restores every slot; a Short Rest restores a Warlock's Pact Magic slots.
function takeLongRest(character) {
  character.slotsUsed = [0, 0, 0, 0, 0, 0, 0, 0, 0];
  character.pactUsed = 0;
}
function takeShortRest(character) {
  character.pactUsed = 0;
}

// What the character has chosen for one class: { cantrips: [names], prepared: [names] }.
function getSpellbook(character, className) {
  const book = (character.spellbook && character.spellbook[className]) || {};
  return {
    cantrips: Array.isArray(book.cantrips) ? book.cantrips : [],
    prepared: Array.isArray(book.prepared) ? book.prepared : []
  };
}

function findSpell(name) {
  if (typeof SPELLS === "undefined") return null;
  return SPELLS.find(function (spell) { return spell.n === name; }) || null;
}

// Every spell a class can learn (level 0 = cantrips), sorted by level then name.
function getClassSpellList(className) {
  if (typeof SPELLS === "undefined") return [];
  return SPELLS.filter(function (spell) { return spell.classes.includes(className); });
}

// ---------- Dice that grow ----------
// "8d6" plus "1d6" three times is "11d6". Dice of the same size are combined.
function addDice(baseText, extraText, times) {
  const parse = function (text) {
    const terms = [];
    let bonus = 0;
    for (const part of String(text).replace(/\s+/g, "").match(/[+-]?[^+-]+/g) || []) {
      const sign = part.startsWith("-") ? -1 : 1;
      const body = part.replace(/^[+-]/, "");
      if (body.includes("d")) {
        const pieces = body.split("d");
        terms.push({ count: sign * Number(pieces[0]), sides: Number(pieces[1]) });
      } else {
        bonus += sign * Number(body);
      }
    }
    return { terms: terms, bonus: bonus };
  };
  const base = parse(baseText), extra = parse(extraText);
  for (const term of extra.terms) {
    const same = base.terms.find(function (t) { return t.sides === term.sides; });
    if (same) same.count += term.count * times;
    else base.terms.push({ count: term.count * times, sides: term.sides });
  }
  base.bonus += extra.bonus * times;
  let text = base.terms.map(function (t) { return t.count + "d" + t.sides; }).join("+");
  if (base.bonus) text += (base.bonus > 0 ? "+" : "") + base.bonus;
  return text;
}

// A cantrip is stronger at character levels 5, 11 and 17 (counting ALL your levels).
function cantripTier(character) {
  return 1 + (character.level >= 5 ? 1 : 0) + (character.level >= 11 ? 1 : 0) + (character.level >= 17 ? 1 : 0);
}

// The damage dice for a spell cast at a slot level ({ dice, beams }), or null if it has none.
// Cantrips grow with your level; leveled spells grow with the slot ("Using a Higher-Level Spell Slot").
function getSpellDamage(spell, character, slotLevel) {
  if (!spell.dmg) return null;
  if (spell.level === 0) {
    const tier = cantripTier(character);
    if (spell.tiers === "beams") return { dice: spell.dmg, beams: tier };
    if (spell.tiers) return { dice: addDice(spell.dmg, spell.tiers, tier - 1), beams: 1 };
    return { dice: spell.dmg, beams: 1 };
  }
  const slot = Math.max(slotLevel || spell.level, spell.level);
  let dice = spell.dmg;
  if (spell.up && slot > spell.up[1]) dice = addDice(dice, spell.up[0], slot - spell.up[1]);
  return { dice: dice, beams: 1 };
}

// The healing dice, with the spellcasting modifier added when the spell says so.
function getSpellHealing(spell, character, className, slotLevel) {
  if (!spell.heal) return null;
  const slot = Math.max(slotLevel || spell.level, spell.level);
  let dice = spell.heal;
  if (spell.up && !spell.dmg && slot > spell.up[1]) dice = addDice(dice, spell.up[0], slot - spell.up[1]);
  if (spell.healMod) {
    const mod = getSpellModifier(character, className);
    if (mod) dice += (mod > 0 ? "+" : "") + mod;
  }
  return dice;
}

// Good first spells for each class, in the order to pick them. "Fill with starter spells"
// uses these. (They're suggestions: easy to use and useful at a table.)
const STARTER_SPELLS = {
  Bard:     { cantrips: ["Vicious Mockery", "Minor Illusion", "Mage Hand", "Prestidigitation"], spells: ["Healing Word", "Faerie Fire", "Dissonant Whispers", "Charm Person", "Thunderwave", "Cure Wounds", "Heroism", "Sleep", "Hold Person", "Invisibility", "Suggestion", "Hypnotic Pattern"] },
  Cleric:   { cantrips: ["Sacred Flame", "Guidance", "Light", "Thaumaturgy"], spells: ["Cure Wounds", "Bless", "Guiding Bolt", "Shield of Faith", "Healing Word", "Command", "Spiritual Weapon", "Aid", "Hold Person", "Spirit Guardians", "Revivify", "Dispel Magic"] },
  Druid:    { cantrips: ["Produce Flame", "Guidance", "Druidcraft", "Shillelagh"], spells: ["Cure Wounds", "Entangle", "Faerie Fire", "Healing Word", "Thunderwave", "Goodberry", "Moonbeam", "Flaming Sphere", "Call Lightning", "Dispel Magic", "Plant Growth", "Conjure Animals"] },
  Paladin:  { cantrips: [], spells: ["Divine Smite", "Bless", "Cure Wounds", "Shield of Faith", "Command", "Heroism", "Aid", "Find Steed", "Revivify", "Dispel Magic", "Banishment", "Death Ward"] },
  Ranger:   { cantrips: [], spells: ["Hunter's Mark", "Cure Wounds", "Goodberry", "Fog Cloud", "Ensnaring Strike", "Longstrider", "Pass without Trace", "Spike Growth", "Conjure Animals", "Plant Growth", "Revivify", "Dispel Magic"] },
  Sorcerer: { cantrips: ["Fire Bolt", "Mage Hand", "Prestidigitation", "Ray of Frost", "Minor Illusion", "Light"], spells: ["Magic Missile", "Shield", "Sleep", "Burning Hands", "Mage Armor", "Chromatic Orb", "Misty Step", "Scorching Ray", "Fireball", "Counterspell", "Haste", "Fly"] },
  Warlock:  { cantrips: ["Eldritch Blast", "Prestidigitation", "Minor Illusion", "Mage Hand"], spells: ["Hex", "Charm Person", "Hellish Rebuke", "Misty Step", "Hold Person", "Counterspell", "Fly", "Hypnotic Pattern", "Banishment", "Dimension Door", "Dispel Magic", "Fear"] },
  Wizard:   { cantrips: ["Fire Bolt", "Mage Hand", "Prestidigitation", "Light", "Ray of Frost", "Minor Illusion"], spells: ["Magic Missile", "Shield", "Sleep", "Mage Armor", "Burning Hands", "Misty Step", "Scorching Ray", "Fireball", "Counterspell", "Detect Magic", "Find Familiar", "Thunderwave", "Invisibility", "Fly", "Haste", "Dispel Magic"] }
};

// =====================================================================
// WORKING OUT NORMAL / ADVANTAGE / DISADVANTAGE FOR A d20 ROLL
// =====================================================================
// Combines what the player picked with automatic effects:
//   - a magic item can give Advantage (Cloak of Elvenkind on Stealth)
//   - armor can give Disadvantage on Stealth
//   - armor without training gives Disadvantage on Strength or Dexterity rolls
// SRD rule: if a roll has both Advantage and Disadvantage, they cancel out.
// test: { skill: "Stealth" (optional), ability: "dex" (optional) }. Returns { mode, note }.
function resolveRollMode(character, chosen, test) {
  const ups = [], downs = [];
  if (chosen === "advantage") ups.push("your choice");
  if (chosen === "disadvantage") downs.push("your choice");
  if (test.skill && itemGivesAdvantage(character, test.skill)) ups.push(character.specialItem.name);
  const armor = wornArmor(character);
  if (armor && armor.stealth && test.skill === "Stealth") downs.push(armor.name);
  if (armor && !isArmorTrained(character, armor) && (test.ability === "str" || test.ability === "dex")) {
    downs.push("armor without training");
  }

  const automatic = ups.concat(downs).filter(function (x) { return x !== "your choice"; });
  if (ups.length && downs.length) {
    return { mode: "normal", note: automatic.length ? " (Advantage and Disadvantage cancel: " + automatic.join(", ") + ")" : "" };
  }
  if (ups.length) return { mode: "advantage", note: automatic.length ? " from " + automatic.join(", ") : "" };
  if (downs.length) return { mode: "disadvantage", note: automatic.length ? " from " + automatic.join(", ") : "" };
  return { mode: "normal", note: "" };
}

function getSkillBonus(character, skill) {
  let bonus = getModifier(getAbilityScore(character, skill.ability));
  if (character.proficientSkills.includes(skill.name)) {
    bonus = bonus + getProficiencyBonus(character.level);
  }
  return bonus;
}

// Saving throws come from your FIRST class only (a second class doesn't add any).
function isSaveProficient(character, abilityKey) {
  const charClass = findByName(CLASSES, character.className);
  return Boolean(charClass) && charClass.saves.includes(abilityKey);
}

function getSaveBonus(character, abilityKey) {
  let bonus = getModifier(getAbilityScore(character, abilityKey));
  if (isSaveProficient(character, abilityKey)) {
    bonus = bonus + getProficiencyBonus(character.level);
  }
  bonus = bonus + (getActiveItemEffects(character).saves || 0);   // e.g. Cloak of Protection
  return bonus;
}

// Passive Perception: 10 + your Perception bonus. The GM uses it to see
// whether you notice hidden things without rolling.
function getPassivePerception(character) {
  return 10 + getSkillBonus(character, findByName(SKILLS, "Perception"));
}

// =====================================================================
// SAVED CHARACTERS (shared by the character page and the GM page)
// =====================================================================
function loadCharacters() {
  try {
    const savedText = localStorage.getItem("characters");
    if (savedText) {
      const list = JSON.parse(savedText);
      // Special items always show in the inventory (and special weapons in the attacks)
      return Array.isArray(list) ? list.map(syncSpecialItemGear) : list;
    }
  } catch (error) {
    // Storage blocked: start with an empty list.
  }
  return [];
}

function saveCharacters(characters) {
  if (Array.isArray(characters)) characters.forEach(syncSpecialItemGear);
  try {
    localStorage.setItem("characters", JSON.stringify(characters));
    return true;
  } catch (error) {
    return false;
  }
}

// A hero's picture (character.portrait): a small JPEG made on the character page, kept as a
// "data:" address (the picture itself, written as text). Only that exact shape is accepted,
// so nothing else can sneak into a page or a style.
// 🐾 Hero pets: small animals from the SRD 5.2.1 (their AC, HP and speed come from its stat blocks).
// The "trick" lines are our own words. character.pet = { kind, name }.
const HERO_PETS = [
  { key: "cat",     icon: "🐱", srd: "Cat",          ac: 12, hp: 2,  speed: "40 ft., climb 40 ft.", trick: "Sneaks into tiny places and always lands on its feet." },
  { key: "dog",     icon: "🐶", srd: "Mastiff",      ac: 12, hp: 5,  speed: "40 ft.",               trick: "Sniffs out hidden things and barks at danger." },
  { key: "owl",     icon: "🦉", srd: "Owl",          ac: 11, hp: 1,  speed: "5 ft., fly 60 ft.",    trick: "Sees in the dark and flies without a sound." },
  { key: "hawk",    icon: "🦅", srd: "Hawk",         ac: 13, hp: 1,  speed: "10 ft., fly 60 ft.",   trick: "Spots things far away from high in the sky." },
  { key: "bat",     icon: "🦇", srd: "Bat",          ac: 12, hp: 1,  speed: "5 ft., fly 30 ft.",    trick: "Finds its way in total darkness by listening." },
  { key: "weasel",  icon: "🦦", srd: "Weasel",       ac: 13, hp: 1,  speed: "30 ft., climb 30 ft.", trick: "Quick, sneaky and very good at stealing snacks." },
  { key: "rat",     icon: "🐀", srd: "Rat",          ac: 10, hp: 1,  speed: "20 ft., climb 20 ft.", trick: "Squeezes through any crack and smells everything." },
  { key: "frog",    icon: "🐸", srd: "Frog",         ac: 11, hp: 1,  speed: "20 ft., swim 20 ft.",  trick: "Hops far and breathes underwater." },
  { key: "lizard",  icon: "🦎", srd: "Lizard",       ac: 10, hp: 2,  speed: "20 ft., climb 20 ft.", trick: "Climbs walls and loves sunny rocks." },
  { key: "crab",    icon: "🦀", srd: "Crab",         ac: 11, hp: 3,  speed: "20 ft., swim 20 ft.",  trick: "Pinches anyone who bothers you." },
  { key: "badger",  icon: "🦡", srd: "Badger",       ac: 11, hp: 5,  speed: "20 ft., burrow 5 ft.", trick: "Digs holes and is braver than it looks." },
  { key: "pony",    icon: "🐴", srd: "Pony",         ac: 10, hp: 11, speed: "40 ft.",               trick: "Carries your heavy bags (and sometimes you)." },
  { key: "dragon",  icon: "🐉", srd: "Pseudodragon", ac: 14, hp: 10, speed: "15 ft., fly 60 ft.",   trick: "A tiny dragon that can talk to you without words." }
];
function heroPet(character) {
  const pet = character && character.pet;
  if (!pet || typeof pet !== "object") return null;
  const kind = HERO_PETS.find(function (p) { return p.key === pet.kind; });
  if (!kind) return null;
  return Object.assign({ name: String(pet.name || "").trim().slice(0, 30) || kind.srd }, kind);
}

// 🤝 HIRING A HERO: any hero (yours, or a ready-made one) can be hired to travel with a party.
// The SRD 5.2.1 says a skilled hireling costs 2 gp a day. A real adventurer costs that for
// every level (Dragon Table's price), plus 5 gp a day if they bring a magic item.
const HIRE_GP_PER_LEVEL = 2;
function hirePricePerDay(character) {
  const level = Math.min(Math.max(Math.round(Number(character && character.level)) || 1, 1), 20);
  const magic = character && typeof getSpecialItems === "function" && getSpecialItems(character).length ? 5 : 0;
  return level * HIRE_GP_PER_LEVEL + magic;
}
// Split a price fairly between the players: everyone pays the same, rounded up to whole gold.
function hireSplit(totalGp, people) {
  const n = Math.max(1, Math.round(Number(people)) || 1);
  const each = Math.ceil(Math.max(0, Number(totalGp) || 0) / n);
  return { each: each, people: n };
}

// 🎨 Outfit colors: a hero's own color, used on their map token (Solo) and their hero card.
// Only colors from this list are allowed (a shared sheet can't sneak in anything else).
const HERO_COLORS = [
  { key: "gold", name: "Gold", hex: "#e8c25a" }, { key: "red", name: "Red", hex: "#d9534f" }, { key: "orange", name: "Orange", hex: "#f0883e" },
  { key: "green", name: "Green", hex: "#5cb85c" }, { key: "teal", name: "Teal", hex: "#2fb3a6" }, { key: "blue", name: "Blue", hex: "#4a8fe0" },
  { key: "purple", name: "Purple", hex: "#9b6bd6" }, { key: "pink", name: "Pink", hex: "#e87fb8" }, { key: "silver", name: "Silver", hex: "#c9ced6" },
  { key: "black", name: "Black", hex: "#3b3b46" }
];
function heroColor(character) {
  const found = HERO_COLORS.find(function (h) { return character && h.key === character.color; });
  return found ? found.hex : "";
}

function heroPortrait(character) {
  const picture = character && character.portrait;
  return typeof picture === "string" && picture.length < 200000 &&
    /^data:image\/(jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(picture) ? picture : "";
}

// =====================================================================
// MONEY AND PRICES (SRD 5.2.1 equipment tables). Coins are counted in copper pieces (cp)
// so there are no fractions: 1 gold piece (gp) = 10 silver pieces (sp) = 100 cp.
// A hero's purse is character.coins (a whole number of cp).
// =====================================================================
const GEAR_PRICES_CP = {
  // Simple weapons
  "Club": 10, "Dagger": 200, "Greatclub": 20, "Handaxe": 500, "Javelin": 50, "Light Hammer": 200,
  "Mace": 500, "Quarterstaff": 20, "Sickle": 100, "Spear": 100, "Dart": 5, "Light Crossbow": 2500,
  "Shortbow": 2500, "Sling": 10,
  // Martial weapons
  "Battleaxe": 1000, "Flail": 1000, "Glaive": 2000, "Greataxe": 3000, "Greatsword": 5000, "Halberd": 2000,
  "Lance": 1000, "Longsword": 1500, "Maul": 1000, "Morningstar": 1500, "Pike": 500, "Rapier": 2500,
  "Scimitar": 2500, "Shortsword": 1000, "Trident": 500, "Warhammer": 1500, "War Pick": 500, "Whip": 200,
  "Blowgun": 1000, "Hand Crossbow": 7500, "Heavy Crossbow": 5000, "Longbow": 5000, "Musket": 50000, "Pistol": 25000,
  // Armor and the shield
  "Padded Armor": 500, "Leather Armor": 1000, "Studded Leather Armor": 4500, "Hide Armor": 1000,
  "Chain Shirt": 5000, "Scale Mail": 5000, "Breastplate": 40000, "Half Plate Armor": 75000,
  "Ring Mail": 3000, "Chain Mail": 7500, "Splint Armor": 20000, "Plate Armor": 150000, "Shield": 1000
};

// 🎒 What common gear does, in a few plain words (the rules are SRD 5.2.1 "Adventuring Gear").
// Matched by the start of a backpack line, so "Rope (50 feet)" or "2 Torches" still find it.
const GEAR_WHAT = {
  "potion of healing": "Drink it (a Bonus Action) to get back 2d4 + 2 Hit Points.",
  "healer's kit": "10 uses. Use one to stabilize a friend at 0 HP without a Wisdom (Medicine) check.",
  "rope": "Climb, tie things up, or pull a friend out of a pit. Can be burst with a DC 20 Strength check.",
  "torch": "Burns 1 hour: Bright Light 20 feet, Dim Light 20 feet more. Can be used as a weapon for 1 Fire damage.",
  "lantern": "Burns oil for 6 hours: Bright Light 30 feet, Dim Light 30 feet more.",
  "candle": "Burns 1 hour: Bright Light 5 feet, Dim Light 5 feet more.",
  "ration": "One day of food. Each hero eats one a day on a journey.",
  "waterskin": "Holds a day of water.",
  "bedroll": "Sleep comfortably on a long rest outdoors.",
  "backpack": "Holds your gear.",
  "crowbar": "Gives Advantage on Strength checks to pry things open.",
  "grappling hook": "Tie it to a rope and throw it up to catch a ledge.",
  "caltrops": "Spread them on the floor: anyone who walks in must save or take 1 Piercing damage and slow down.",
  "ball bearings": "Spill them: anyone who walks in must save or fall Prone.",
  "chalk": "Mark walls so you don't get lost.",
  "tinderbox": "Lights a fire, torch or candle.",
  "thieves' tools": "Pick locks and disarm traps.",
  "holy water": "Throw it at a fiend or undead for 2d8 Radiant damage.",
  "antitoxin": "Drink it for Advantage on saves against poison for 1 hour.",
  "climber's kit": "Anchor yourself while climbing so you can't fall more than 25 feet.",
  "component pouch": "Holds the little things spells need, so a caster can cast them.",
  "arcane focus": "A wizard's or sorcerer's tool for casting spells.",
  "holy symbol": "A cleric's or paladin's tool for casting spells.",
  "druidic focus": "A druid's tool for casting spells.",
  "arrows": "Ammunition for bows.",
  "crossbow bolts": "Ammunition for crossbows.",
  "quiver": "Holds 20 arrows.",
  "bell": "Rings loudly. Tie it to a door or a string as an alarm.",
  "chain": "Strong chain to tie something up.",
  "mirror": "Look around corners, or signal with the sun.",
  "spyglass": "Makes far things look twice as close.",
  "net": "Throw it to catch a creature: it's Restrained until it gets out.",
  "oil": "Pour it and light it for a fire on the ground, or fill a lantern.",
  "shovel": "Dig.",
  "manacles": "Lock someone's hands together.",
  "lock": "Lock a door or chest. Comes with a key.",
  "traveler's clothes": "Clothes for the road.",
  "gaming set": "Play a game of dice or cards.",
  "musical instrument": "Play music (bards can use it to cast spells)."
};
function gearWhatItDoes(line) {
  const name = String(line).toLowerCase().replace(/^\s*(\d+\s*x?\s*|a |an )/, "").trim();
  for (const key in GEAR_WHAT) {
    if (name.startsWith(key) || name.startsWith(key + "s") || name.startsWith(key.replace(/y$/, "ies"))) return GEAR_WHAT[key];
  }
  if (/^potion of healing|^healing potion/.test(name)) return GEAR_WHAT["potion of healing"];
  return "";
}

// 🧳 WHAT'S IN YOUR PACK? Weights in pounds for common things (from the SRD 5.2.1 equipment lists).
// Matched by words in each inventory line; anything not on the list counts as 1 lb (shown as "guessed").
// Carrying capacity (SRD 5.2.1): Strength score × 15 lb for a Small or Medium hero.
const ITEM_WEIGHT_LB = {
  // armor and shields
  "padded armor": 8, "leather armor": 10, "studded leather": 13, "hide armor": 12, "chain shirt": 20, "scale mail": 45,
  "breastplate": 20, "half plate": 40, "ring mail": 40, "chain mail": 55, "splint armor": 60, "plate armor": 65, "shield": 6,
  // weapons
  "club": 2, "dagger": 1, "greatclub": 10, "handaxe": 2, "javelin": 2, "light hammer": 2, "mace": 4, "quarterstaff": 4,
  "sickle": 2, "spear": 3, "dart": 0.25, "light crossbow": 5, "shortbow": 2, "sling": 0, "battleaxe": 4, "flail": 2,
  "glaive": 6, "greataxe": 7, "greatsword": 6, "halberd": 6, "lance": 6, "longsword": 3, "maul": 10, "morningstar": 4,
  "pike": 18, "rapier": 2, "scimitar": 3, "shortsword": 2, "trident": 4, "warhammer": 5, "war pick": 2, "whip": 3,
  "blowgun": 1, "hand crossbow": 3, "heavy crossbow": 18, "longbow": 2, "musket": 10, "pistol": 3,
  // gear
  "arrows": 1, "crossbow bolts": 1.5, "backpack": 5, "ball bearings": 2, "bedroll": 7, "bell": 0, "caltrops": 2, "candle": 0,
  "chain (10": 10, "chalk": 0, "climber's kit": 12, "component pouch": 2, "crowbar": 5, "grappling hook": 4, "healer's kit": 3,
  "holy symbol": 1, "holy water": 1, "hooded lantern": 2, "lantern": 2, "hunting trap": 25, "lamp": 1, "manacles": 6, "mirror": 0.5,
  "bagpipes": 6, "drum": 3, "dulcimer": 10, "flute": 1, "horn": 2, "lute": 2, "lyre": 2, "pan flute": 2, "shawm": 1, "viol": 1,
  "oil": 1, "poisoner's kit": 2, "potion": 0.5, "ration": 2, "rope": 5, "shovel": 5, "spellbook": 3, "tent": 20,
  "thieves' tools": 1, "tinderbox": 1, "torch": 1, "waterskin": 5, "pouch": 1, "orb": 3, "crystal": 1, "wand": 1, "rod": 2,
  "staff": 4, "mistletoe": 0, "clothes": 4, "blanket": 3, "book": 5, "lock": 1, "quiver": 1, "ladder": 25, "pole": 7,
  "iron pot": 10, "pot": 10, "flask": 1, "vial": 0, "map": 0, "ink": 0, "paper": 0, "parchment": 0, "sack": 0.5, "net": 3
};
function itemWeight(line) {
  const text = String(line || "").toLowerCase().replace(/^[\s•✨\-*]+/, "");
  let qty = 1;
  const lead = text.match(/^(\d{1,3})\s*[x×]?\s+/);
  const tail = text.match(/\s[x×]\s*(\d{1,3})\s*$/);
  if (lead) qty = Number(lead[1]); else if (tail) qty = Number(tail[1]);
  let best = "";
  for (const key in ITEM_WEIGHT_LB) if (text.indexOf(key) >= 0 && key.length > best.length) best = key;
  if (!best) return { lb: qty, known: false };
  return { lb: ITEM_WEIGHT_LB[best] * qty, known: true };
}
function packWeight(character) {
  const lines = [];
  if (character && typeof character.armor === "string" && character.armor) lines.push(character.armor);
  if (character && character.shield === true) lines.push("Shield");
  for (const w of (character && Array.isArray(character.weapons) ? character.weapons : [])) lines.push(String(w));
  for (const line of String(character && character.inventory || "").split("\n")) if (line.trim()) lines.push(line.trim());
  let total = 0, guessed = 0;
  for (const line of lines) { const w = itemWeight(line); total += w.lb; if (!w.known) guessed++; }
  const str = getAbilityScore(character, "str");
  return { total: Math.round(total * 10) / 10, guessed: guessed, items: lines.length, capacity: str * 15, push: str * 30 };
}

// Adventuring gear: bought items go into the hero's inventory notes
const ADVENTURING_GEAR = [
  { name: "Arcane Focus: Crystal", cp: 1000 }, { name: "Arcane Focus: Orb", cp: 2000 }, { name: "Arcane Focus: Rod", cp: 1000 },
  { name: "Arcane Focus: Staff", cp: 500 }, { name: "Arcane Focus: Wand", cp: 1000 },
  { name: "Arrows (20)", cp: 100 }, { name: "Crossbow Bolts (20)", cp: 100 }, { name: "Antitoxin", cp: 5000 },
  { name: "Backpack", cp: 200 }, { name: "Ball Bearings", cp: 100 }, { name: "Bedroll", cp: 100 },
  { name: "Bell", cp: 100 }, { name: "Caltrops", cp: 100 }, { name: "Candle", cp: 1 }, { name: "Chain (10 feet)", cp: 500 },
  { name: "Chalk", cp: 1 }, { name: "Climber's Kit", cp: 2500 }, { name: "Component Pouch", cp: 2500 }, { name: "Crowbar", cp: 200 },
  { name: "Druidic Focus: Sprig of Mistletoe", cp: 100 }, { name: "Druidic Focus: Wooden Staff", cp: 500 }, { name: "Druidic Focus: Yew Wand", cp: 1000 },
  { name: "Grappling Hook", cp: 200 }, { name: "Healer's Kit", cp: 500 }, { name: "Holy Symbol", cp: 500 }, { name: "Holy Water", cp: 2500 },
  { name: "Hooded Lantern", cp: 500 }, { name: "Hunting Trap", cp: 500 }, { name: "Lamp", cp: 50 },
  { name: "Manacles", cp: 200 }, { name: "Mirror", cp: 500 },
  { name: "Musical Instrument: Bagpipes", cp: 3000 }, { name: "Musical Instrument: Drum", cp: 600 }, { name: "Musical Instrument: Dulcimer", cp: 2500 },
  { name: "Musical Instrument: Flute", cp: 200 }, { name: "Musical Instrument: Horn", cp: 300 }, { name: "Musical Instrument: Lute", cp: 3500 },
  { name: "Musical Instrument: Lyre", cp: 3000 }, { name: "Musical Instrument: Pan Flute", cp: 1200 }, { name: "Musical Instrument: Shawm", cp: 200 },
  { name: "Musical Instrument: Viol", cp: 3000 }, { name: "Oil (flask)", cp: 10 }, { name: "Poisoner's Kit", cp: 5000 },
  { name: "Potion of Healing", cp: 5000 }, { name: "Rations (1 day)", cp: 50 }, { name: "Rope (50 feet)", cp: 100 },
  { name: "Shovel", cp: 200 }, { name: "Spellbook", cp: 5000 }, { name: "Tent", cp: 200 }, { name: "Thieves' Tools", cp: 2500 }, { name: "Tinderbox", cp: 50 }, { name: "Torch", cp: 1 },
  { name: "Waterskin", cp: 20 }
];

// How many copper pieces a hero has (0 if nothing has been saved yet)
// THE CREATOR'S PURSE. In creator mode (username "AM") shopping isn't free any more:
// instead, every one of the creator's heroes is given a huge purse, once (1,000,000 gp),
// and the shop has a "top up" button. It only happens on the creator's own device.
const CREATOR_PURSE_GP = 1000000;
function creatorModeOn() {
  try { return localStorage.getItem("appMaster") === "unlocked"; } catch (error) { return false; }   // unlocked on am.html
}
// Give each hero who hasn't had it yet the creator's purse. Returns true if anything changed (then save).
function fillCreatorPurses(heroes) {
  if (!creatorModeOn()) return false;
  let changed = false;
  for (const c of heroes || []) {
    if (c && !c.creatorPurse) {
      c.coins = coinsOf(c) + CREATOR_PURSE_GP * 100;
      c.creatorPurse = true;
      changed = true;
    }
  }
  return changed;
}

function coinsOf(character) {
  const n = Math.round(Number(character && character.coins));
  return n > 0 ? Math.min(n, 1e9) : 0;
}

// 1234 cp -> "12 gp 3 sp 4 cp"
function formatCoins(cp) {
  const gp = Math.floor(cp / 100), sp = Math.floor((cp % 100) / 10), copper = cp % 10;
  const parts = [];
  if (gp) parts.push(gp.toLocaleString() + " gp");
  if (sp) parts.push(sp + " sp");
  if (copper || !parts.length) parts.push(copper + " cp");
  return parts.join(" ");
}

// What the shop sells, by kind: "weapon", "armor" or "gear". Each is { name, cp }.
// Used by the hero sheet's shop day and the Equipment page's in-game gear section.
function shopChoices(kind) {
  const priced = function (thing) { return { name: thing.name, cp: GEAR_PRICES_CP[thing.name] }; };
  if (kind === "weapon") return WEAPONS.map(priced).filter(function (item) { return item.cp; });
  if (kind === "armor") return ARMOR.map(priced).concat([{ name: "Shield", cp: GEAR_PRICES_CP.Shield }]).filter(function (item) { return item.cp; });
  return ADVENTURING_GEAR;
}

// Buy one thing for a hero. free = creator mode (the endless purse).
// Changes the character and returns { ok, message }; the page then saves it.
function buyGear(c, kind, itemName, free) {
  const item = shopChoices(kind).find(function (i) { return i.name === itemName; });
  if (!item || !item.cp) return { ok: false, message: "That isn't in the shop." };
  if (kind === "armor" && item.name === "Shield" && c.shield === true) return { ok: false, message: c.name + " already carries a shield." };
  if (kind === "armor" && item.name !== "Shield" && c.armor === item.name) return { ok: false, message: c.name + " is already wearing " + item.name + "." };
  if (!free && item.cp > coinsOf(c)) {
    return { ok: false, message: "Not enough coins: " + item.name + " costs " + formatCoins(item.cp) + ", and the purse has " + formatCoins(coinsOf(c)) + "." };
  }
  if (!free) c.coins = coinsOf(c) - item.cp;
  if (kind === "weapon") {
    c.weapons = (c.weapons || []).concat([item.name]);
  } else if (kind === "armor" && item.name === "Shield") {
    c.shield = true;
    if (typeof c.armor !== "string") c.armor = "none";   // AC is now worked out by the rules
  } else if (kind === "armor") {
    c.armor = item.name;   // worn straight away; AC is worked out by the rules
    if (typeof c.shield !== "boolean") c.shield = false;
  } else {
    c.inventory = (c.inventory && c.inventory.trim() ? c.inventory.trim() + "\n" : "") + item.name;
  }
  return { ok: true, message: free
    ? "🪙 Bought " + item.name + ". The purse is still endless (creator mode)."
    : "🪙 Bought " + item.name + " for " + formatCoins(item.cp) + ". Left in the purse: " + formatCoins(coinsOf(c)) + "." };
}

// The picture of a saved hero, found by name (the map and the GM's cards only know names)
// 🖌️ PAINTED MINIS from Print Forge (same website, localStorage "paintedMinis"): [{ id, name, img }].
// Only small checked data: pictures are used.
function paintedMinis() {
  let list = [];
  try { list = JSON.parse(localStorage.getItem("paintedMinis") || "[]"); } catch (error) { list = []; }
  if (!Array.isArray(list)) return [];
  return list.filter(function (m) {
    return m && typeof m.id === "string" && m.id.length < 30 && typeof m.img === "string" && m.img.length < 200000 &&
      /^data:image\/(jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(m.img);
  }).map(function (m) { return { id: m.id, name: String(m.name || "My mini").slice(0, 40), img: m.img }; }).slice(-12);
}
function miniPicture(id) {
  if (!id) return "";
  const m = paintedMinis().find(function (x) { return x.id === id; });
  return m ? m.img : "";
}

function portraitByName(name) {
  const hero = loadCharacters().find(function (c) { return c.name === name; });
  return hero ? heroPortrait(hero) : "";
}


// ---------------------------------------------------------------------
// VISION AND LIGHT on the battle maps (SRD 5.2.1 "Vision and Light")
// A square is shown as one of three plain shades, or not shaded at all:
//   0 = normal, 1 = light shade (a shadow: Dim Light), 2 = dark shade (Darkness),
//   3 = really dark (pitch black: nothing sees in it without magic).
// The time of day shades the whole map: dusk = light shade, night = dark shade.
// A lit square ("bright": a lamp, a fire, a sunbeam) is never shaded.
// ---------------------------------------------------------------------
const LIGHT_LEVELS = { bright: 0, dim: 1, dark: 2, black: 3 };
const TIME_OF_DAY = { day: 0, dusk: 1, night: 2 };
const SHADE_NAMES = ["Normal light", "Light shade: a shadow (Dim Light)", "Dark shade: darkness", "Really dark: pitch black"];
function mapShadeAt(lightKind, time) {
  if (lightKind === "bright") return 0;
  return Math.max(LIGHT_LEVELS[lightKind] || 0, TIME_OF_DAY[time] || 0);
}
