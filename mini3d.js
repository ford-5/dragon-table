// =====================================================================
// MINI MAKER: builds a 3D-printable miniature of a hero, out of simple
// shapes (cylinders, cones, spheres, boxes), and saves it as an STL file,
// the file type every 3D printer's software opens.
//
// How 3D models work here:
//   - A 3D model is a big list of TRIANGLES. Each triangle is 3 points,
//     and each point is [x, y, z] in millimeters.
//   - z is UP (the printer builds from z = 0 upward). The front of the
//     figure faces -y.
//   - Each shape is a closed "skin" of triangles. Shapes are allowed to
//     overlap: printer software (the "slicer") merges them when it prints.
//   - The order of a triangle's 3 points matters: going counter-clockwise
//     when seen from OUTSIDE tells the printer which side is the outside.
//
// PRINTABLE BY DESIGN: a printer can't print in mid-air, so every part
// either grows up from the base or leans on something below it (swords are
// planted on the ground, shields rest on the base, hands rest on hips).
// =====================================================================

// ---------------------------------------------------------------------
// Small vector helpers
// ---------------------------------------------------------------------
function vAdd(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
function vSub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
function vScale(a, s) { return [a[0] * s, a[1] * s, a[2] * s]; }
function vDot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
function vCross(a, b) {
  return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
}
function vLength(a) { return Math.sqrt(vDot(a, a)); }
function vNormalize(a) {
  const length = vLength(a) || 1;
  return vScale(a, 1 / length);
}

// ---------------------------------------------------------------------
// Basic shapes, built around the origin
// ---------------------------------------------------------------------

// A cylinder (r0 = r1) or a cone-like "frustum" (r0 ≠ r1) from z = 0 up to z = h.
// squash < 1 flattens it front-to-back (its y direction).
function makeFrustum(r0, r1, h, seg, squash) {
  seg = seg || 24;
  squash = squash || 1;
  const tris = [];
  const ring = function (r, z, i) {
    // "% seg" makes the last point exactly the first, so the shape closes with no hairline gap.
    const a = ((i % seg) / seg) * Math.PI * 2;
    return [r * Math.cos(a), r * Math.sin(a) * squash, z];
  };
  for (let i = 0; i < seg; i++) {
    const p0 = ring(r0, 0, i), p1 = ring(r0, 0, i + 1);
    const q0 = ring(r1, h, i), q1 = ring(r1, h, i + 1);
    // The side is a strip of 4-cornered pieces, each cut into 2 triangles.
    // A pointed end (radius 0) squeezes one of the two triangles to nothing, so it's skipped.
    if (r0 > 0) tris.push([p0, p1, q1]);
    if (r1 > 0) tris.push([p0, q1, q0]);
    if (r0 > 0) tris.push([[0, 0, 0], p1, p0]);   // bottom cap (faces down)
    if (r1 > 0) tris.push([[0, 0, h], q0, q1]);   // top cap (faces up)
  }
  return tris;
}

// An egg/ball shape with radii rx, ry, rz, centered on the origin.
function makeEllipsoid(rx, ry, rz, seg, rings) {
  seg = seg || 20;
  rings = rings || 12;
  const point = function (i, j) {
    // The poles are single exact points, and "% seg" closes each ring exactly (watertight).
    if (i === 0) return [0, 0, -rz];
    if (i === rings) return [0, 0, rz];
    const lat = -Math.PI / 2 + (i / rings) * Math.PI;   // from the bottom pole to the top pole
    const lon = ((j % seg) / seg) * Math.PI * 2;
    return [rx * Math.cos(lat) * Math.cos(lon), ry * Math.cos(lat) * Math.sin(lon), rz * Math.sin(lat)];
  };
  const tris = [];
  for (let i = 0; i < rings; i++) {
    for (let j = 0; j < seg; j++) {
      const a = point(i, j), b = point(i, j + 1), c = point(i + 1, j + 1), d = point(i + 1, j);
      if (i > 0) tris.push([a, b, c]);            // skip the squashed triangles at the poles
      if (i < rings - 1) tris.push([a, c, d]);
    }
  }
  return tris;
}

// A box sx wide (x), sy deep (y), sz tall (z), centered on the origin.
function makeBox(sx, sy, sz) {
  const x = sx / 2, y = sy / 2, z = sz / 2;
  const P = function (a, b, c) { return [a * x, b * y, c * z]; };
  const quads = [
    [P(-1, -1, 1), P(1, -1, 1), P(1, 1, 1), P(-1, 1, 1)],      // top
    [P(-1, -1, -1), P(-1, 1, -1), P(1, 1, -1), P(1, -1, -1)],  // bottom
    [P(1, -1, -1), P(1, 1, -1), P(1, 1, 1), P(1, -1, 1)],      // right (+x)
    [P(-1, -1, -1), P(-1, -1, 1), P(-1, 1, 1), P(-1, 1, -1)],  // left (-x)
    [P(1, 1, -1), P(-1, 1, -1), P(-1, 1, 1), P(1, 1, 1)],      // back (+y)
    [P(1, -1, -1), P(1, -1, 1), P(-1, -1, 1), P(-1, -1, -1)]   // front (-y)
  ];
  const tris = [];
  for (const q of quads) {
    tris.push([q[0], q[1], q[2]], [q[0], q[2], q[3]]);
  }
  return tris;
}

// ---------------------------------------------------------------------
// Moving shapes into place
// ---------------------------------------------------------------------

// Move every point: new point = origin + x·u + y·v + z·w.
// (u, v, w must be at right angles and "right-handed", so outsides stay outside.)
function placeInBasis(tris, origin, u, v, w) {
  return tris.map(function (t) {
    return t.map(function (p) {
      return vAdd(origin, vAdd(vScale(u, p[0]), vAdd(vScale(v, p[1]), vScale(w, p[2]))));
    });
  });
}

// Just slide a shape somewhere.
function moveTo(tris, at) {
  return placeInBasis(tris, at, [1, 0, 0], [0, 1, 0], [0, 0, 1]);
}

// A rod from point p to point q: radius r0 at p, r1 at q.
// "side" picks which way a squashed (flat) rod is flat: flat faces point along "side".
function makeRod(p, q, r0, r1, options) {
  options = options || {};
  const along = vSub(q, p);
  const w = vNormalize(along);
  let side = options.side || [0, -1, 0];
  if (Math.abs(vDot(vNormalize(side), w)) > 0.95) side = [1, 0, 0];   // side can't point along the rod
  // u: at right angles to the rod; v: the flat direction (close to "side").
  const v0 = vNormalize(vSub(side, vScale(w, vDot(side, w))));
  const u = vCross(v0, w);
  const v = vCross(w, u);
  const shape = makeFrustum(r0, r1, vLength(along), options.seg || 16, options.squash || 1);
  return placeInBasis(shape, p, u, v, w);
}

// ---------------------------------------------------------------------
// THE HERO FIGURE
// ---------------------------------------------------------------------
// A figure is built like a real body: hips, thighs, knees, shins and feet; a
// belly and chest; shoulders, upper arms, elbows, forearms and hands; a neck,
// a head with a nose, brow, chin, ears and hair. Every piece is a closed solid
// shape, and the pieces overlap, so the slicer joins them into one solid
// figure. It prints in ONE color (paint it afterwards if you like).
//
// Sizes are in millimeters at the usual 32 mm tabletop scale.
//   legs: hip height above the base   torso: hip to shoulder   W: body width
//   head: head radius                 hair: the hair style     feet: "boots", "bare" or "claws"
const MINI_SPECIES = {
  "Human":      { legs: 11,   torso: 8,   W: 1,    head: 3.0, hair: "short", ears: "round" },
  "Elf":        { legs: 11.5, torso: 8,   W: 0.9,  head: 2.9, hair: "long", ears: "long" },
  "Dwarf":      { legs: 6.5,  torso: 7.5, W: 1.3,  head: 3.1, hair: "short", ears: "round", beard: "big" },
  "Halfling":   { legs: 6.3,  torso: 5.8, W: 0.9,  head: 2.45, hair: "curly", ears: "small", feet: "bare" },
  "Gnome":      { legs: 5.6,  torso: 5.5, W: 0.88, head: 2.6, hair: "short", ears: "point", nose: "big" },
  "Orc":        { legs: 11.5, torso: 8.5, W: 1.18, head: 3.2, hair: "topknot", ears: "point", tusks: true, brow: "heavy" },
  "Tiefling":   { legs: 11,   torso: 8,   W: 1,    head: 3.0, hair: "long", ears: "point", horns: "curly", tail: "thin" },
  "Dragonborn": { legs: 11.5, torso: 8.5, W: 1.15, head: 3.0, hair: "none", snout: true, horns: "back", tail: "thick", feet: "claws" },
  "Goliath":    { legs: 12.5, torso: 9,   W: 1.25, head: 3.1, hair: "none", ears: "round", brow: "heavy" }
};

// Each class's clothes, and the gear it starts with when no saved hero is picked
// (the SRD 5.2.1 starting equipment, shortened).
const MINI_CLASSES = {
  "Barbarian": { kit: { armor: "", shield: false, weapons: ["Greataxe", "Handaxe"] }, fur: true },
  "Bard":      { kit: { armor: "Leather Armor", shield: false, weapons: ["Dagger"] }, lute: true },
  "Cleric":    { kit: { armor: "Chain Shirt", shield: true, weapons: ["Mace"] }, holy: true },
  "Druid":     { kit: { armor: "Leather Armor", shield: true, weapons: ["Quarterstaff", "Sickle"] } },
  "Fighter":   { kit: { armor: "Chain Mail", shield: true, weapons: ["Longsword"] } },
  "Monk":      { kit: { armor: "", shield: false, weapons: ["Spear", "Dagger"] }, sash: true },
  "Paladin":   { kit: { armor: "Chain Mail", shield: true, weapons: ["Longsword"] }, cape: true, holy: true },
  "Ranger":    { kit: { armor: "Studded Leather Armor", shield: false, weapons: ["Scimitar", "Longbow", "Shortsword"] }, cape: true, hood: true },
  "Rogue":     { kit: { armor: "Leather Armor", shield: false, weapons: ["Shortsword", "Dagger", "Shortbow"] }, cape: true, hood: true },
  "Sorcerer":  { kit: { armor: "", shield: false, weapons: ["Dagger"] }, robe: true, focus: "orb" },
  "Warlock":   { kit: { armor: "Leather Armor", shield: false, weapons: ["Sickle", "Dagger"] }, cape: true, hood: true, focus: "book" },
  "Wizard":    { kit: { armor: "", shield: false, weapons: ["Quarterstaff", "Dagger"] }, robe: true, hat: true }
};

// What each weapon looks like as a tiny, blunt, chunky model part.
//   two: needs both hands (planted on the base beside the figure)
const MINI_WEAPON_SHAPES = {
  "Dagger": "dagger", "Dart": "dagger", "Sickle": "sickle",
  "Shortsword": "sword", "Scimitar": "sword", "Rapier": "sword", "Longsword": "sword", "Greatsword": "greatsword",
  "Handaxe": "axe", "Battleaxe": "axe", "Greataxe": "greataxe",
  "Club": "club", "Greatclub": "club", "Mace": "mace", "Morningstar": "mace", "Flail": "mace",
  "Light Hammer": "hammer", "Warhammer": "hammer", "War Pick": "hammer", "Maul": "maul",
  "Quarterstaff": "staff", "Spear": "spear", "Javelin": "spear", "Trident": "trident", "Pike": "spear", "Lance": "spear",
  "Glaive": "glaive", "Halberd": "glaive",
  "Shortbow": "bow", "Longbow": "bow", "Light Crossbow": "crossbow", "Heavy Crossbow": "crossbow", "Hand Crossbow": "crossbow",
  "Sling": "belt", "Whip": "belt", "Blowgun": "belt", "Net": "belt"
};
const MINI_TWO_HANDED = ["greatsword", "greataxe", "maul", "staff", "spear", "trident", "glaive"];
const MINI_NO_GUNS = ["Musket", "Pistol"];

// How each kind of armor is shown.
function miniArmorLook(armorName) {
  const name = String(armorName || "");
  if (/Plate|Splint/.test(name)) return /Half/.test(name) ? "halfplate" : "plate";
  if (/Breastplate/.test(name)) return "breastplate";
  if (/Chain|Ring|Scale/.test(name)) return /Shirt/.test(name) ? "chainshirt" : (/Scale/.test(name) ? "scale" : "mail");
  if (/Hide/.test(name)) return "hide";
  if (/Studded/.test(name)) return "studded";
  if (/Leather|Padded/.test(name)) return "leather";
  return "";
}

const MINI_BASE_RADIUS = 12.5;   // a 25 mm round base, the usual size for Medium and Small heroes
const MINI_BASE_HEIGHT = 3;

// Builds the whole figure. Returns { tris, parts, notes, gear }.
//   speciesName, className: names from rules.js     big: true = 1.5 times bigger
//   gear (optional): { armor, shield, weapons, inventory } from a saved hero's sheet;
//                    without it, the class's starting gear is used.
function buildHeroMini(speciesName, className, big, gear) {
  const sp = MINI_SPECIES[speciesName] || MINI_SPECIES.Human;
  const cl = MINI_CLASSES[className] || MINI_CLASSES.Fighter;
  const kit = gear || cl.kit;
  const notes = [];
  const parts = [];
  const add = function (tris) { if (tris && tris.length) parts.push(tris); };
  const ball = function (rx, ry, rz, at, seg) { add(moveTo(makeEllipsoid(rx, ry, rz, seg || 14, Math.max(6, Math.round((seg || 14) / 2))), at)); };
  const rod = function (p, q, r0, r1, options) { add(makeRod(p, q, r0, r1, options)); };

  // ----- The gear: sort the weapons into hands, belt and back -----
  const look = miniArmorLook(kit.armor);
  const heavy = look === "plate" || look === "halfplate";
  const weapons = [];
  for (const name of (Array.isArray(kit.weapons) ? kit.weapons : [])) {
    if (MINI_NO_GUNS.indexOf(name) !== -1) { notes.push(name + " left off (no guns on minis)."); continue; }
    const shape = MINI_WEAPON_SHAPES[name];
    if (shape && !weapons.some(function (w) { return w.name === name; })) weapons.push({ name: name, shape: shape });
  }
  const isRanged = function (w) { return w.shape === "bow" || w.shape === "crossbow"; };
  const melee = weapons.filter(function (w) { return !isRanged(w) && w.shape !== "belt"; });
  const ranged = weapons.filter(isRanged);
  let mainHand = melee[0] || ranged[0] || null;
  let offHand = null;            // a weapon, "shield", "bow", "orb", "book" or "hip"
  if (kit.shield) offHand = "shield";
  else if (mainHand && MINI_TWO_HANDED.indexOf(mainHand.shape) === -1) {
    const second = melee.find(function (w) { return w !== mainHand && ["dagger", "sword", "axe", "club", "mace", "hammer", "sickle"].indexOf(w.shape) !== -1; });
    const bow = ranged.find(function (w) { return w !== mainHand && w.shape === "bow"; });
    if (bow) offHand = bow;
    else if (second) offHand = second;
  }
  if (!offHand) offHand = cl.focus || "hip";
  const inHands = [mainHand, offHand].filter(function (x) { return x && typeof x === "object"; });
  const leftOver = weapons.filter(function (w) { return inHands.indexOf(w) === -1; });
  const stowed = leftOver.slice(0, 1);                       // one more weapon fits on the belt or back
  for (const w of leftOver.slice(1)) notes.push(w.name + " left off (a 32 mm figure has room for the weapons in its hands and one more on its belt or back).");
  const hasQuiver = weapons.some(isRanged);

  // ----- Where everything goes -----
  const W = sp.W;
  const feet = MINI_BASE_HEIGHT;
  const hipZ = feet + sp.legs;
  const shoulderZ = hipZ + sp.torso;
  const chestZ = hipZ + sp.torso * 0.62;
  const hr = sp.head;
  const headZ = shoulderZ + 1.0 + hr * 0.95;
  const shoulderX = 3.4 * W;
  const chestFront = -2.35 * W;                 // how far the chest sticks out in front (front is −y)
  const robe = !!cl.robe && !look;

  // ----- The base: a round disc with a gently sloped edge, flat underneath -----
  add(makeFrustum(MINI_BASE_RADIUS, MINI_BASE_RADIUS - 1, MINI_BASE_HEIGHT, 48));

  // ----- Legs (or a long robe) and feet -----
  // A relaxed stance: the right foot a little forward, the left a little back.
  for (const side of [1, -1]) {
    const x = side * 1.55 * W;
    const footY = side === 1 ? -0.9 : 0.5;
    const ankle = [x * 1.08, footY, feet + 1.1];
    const knee = [x * 1.04, footY * 0.5 - 0.35, feet + sp.legs * 0.48];
    const hipPoint = [x, 0, hipZ];
    const greave = look === "plate" || look === "halfplate" ? 0.3 : 0;
    if (!robe) {
      rod(hipPoint, knee, 1.55 * W, 1.2 * W, { seg: 14 });               // thigh
      ball(1.2 * W + greave, 1.2 * W + greave, 1.15 * W, knee, 12);      // knee
      rod(knee, ankle, 1.15 * W + greave, 0.85 * W + greave, { seg: 14 }); // shin
    } else {
      rod(hipPoint, ankle, 1.3 * W, 0.9 * W, { seg: 12 });               // hidden under the robe, holds it up
    }
    // The foot: a rounded shoe pointing forward, sunk a little into the base so it joins.
    if (sp.feet === "bare") {
      ball(1.15 * W, 2.3, 0.85, [x * 1.1, footY - 1.0, feet + 0.55], 14);   // big bare feet
      ball(1.0 * W, 0.9, 0.7, [x * 1.1, footY - 2.6, feet + 0.45], 10);      // toes
    } else {
      ball(1.05 * W, 2.0, 0.95, [x * 1.08, footY - 0.85, feet + 0.6], 14);
      if (sp.feet === "claws") {
        for (const t of [-1, 0, 1]) ball(0.4, 0.75, 0.4, [x * 1.08 + t * 0.6, footY - 2.7, feet + 0.35], 8);
      } else if (!robe) {
        rod([ankle[0], ankle[1], feet + 0.3], [ankle[0], ankle[1], feet + 2.4], 1.05 * W + greave, 1.0 * W + greave, { seg: 14 });   // boot top
      }
    }
  }

  // ----- Hips, belly, chest, shoulders, neck -----
  ball(2.9 * W, 2.0 * W, 2.0, [0, 0, hipZ + 0.3], 18);                                   // hips
  add(moveTo(makeFrustum(2.6 * W, 3.2 * W, chestZ - hipZ, 22, 0.72), [0, 0, hipZ]));     // belly
  ball(3.45 * W, 2.35 * W, sp.torso * 0.42, [0, 0, chestZ], 20);                         // chest
  for (const side of [1, -1]) ball(1.25 * W, 1.25 * W, 1.2 * W, [side * shoulderX, 0.1, shoulderZ - 0.75], 12);   // shoulders
  rod([0, 0.1, shoulderZ - 1.2], [0, 0.05, shoulderZ + 1.3], 1.15 * Math.max(W, 0.95), 1.0 * Math.max(W, 0.95), { seg: 12 });   // neck

  // ----- Clothes and armor -----
  const skirt = function (r0, r1, top, length) {
    add(moveTo(makeFrustum(r0, r1, length, 26, 0.76), [0, 0, top - length]));
  };
  if (robe) {
    add(moveTo(makeFrustum(4.6 * W, 2.9 * W, hipZ - feet + 1.2, 28, 0.8), [0, 0, feet - 0.01]));   // robe down to the base
  } else if (look === "mail" || look === "scale") {
    skirt(3.6 * W, 3.0 * W, hipZ + 1, sp.legs * 0.55);                                             // a long mail skirt
  } else if (look === "chainshirt" || look === "leather" || look === "studded" || look === "hide" || look === "breastplate") {
    skirt(3.35 * W, 2.95 * W, hipZ + 0.8, Math.min(3.2, sp.legs * 0.3));                          // tunic hem
  } else if (heavy) {
    skirt(3.5 * W, 3.0 * W, hipZ + 0.8, Math.min(3.6, sp.legs * 0.34));                           // plate skirt (tassets)
  } else {
    skirt(3.1 * W, 2.85 * W, hipZ + 0.6, Math.min(2.4, sp.legs * 0.22));                          // a plain tunic
  }
  add(moveTo(makeFrustum(2.95 * W, 2.95 * W, 1.1, 24, 0.74), [0, 0, hipZ + 0.7]));               // belt
  ball(0.75, 0.45, 0.6, [0, -2.15 * W, hipZ + 1.25], 10);                                          // buckle
  if (look === "breastplate" || heavy) {
    ball(3.65 * W, 2.65 * W, sp.torso * 0.4, [0, -0.15, chestZ + 0.2], 22);                       // a smooth breastplate
  }
  if (heavy || look === "scale") {
    for (const side of [1, -1]) ball(1.6 * W, 1.5 * W, 1.05 * W, [side * (shoulderX + 0.15), 0.1, shoulderZ - 0.45], 14);   // pauldrons
  }
  if (look === "scale") {
    for (let i = 0; i < 3; i++) add(moveTo(makeFrustum(3.3 * W, 3.3 * W, 0.5, 24, 0.74), [0, 0, hipZ + 2.2 + i * 1.3]));   // rows of scales
  }
  if (look === "studded") {
    // Studs sit on the curve of the chest (worked out from the chest's egg shape, so none float).
    for (const sx of [-1.4, 0, 1.4]) for (const sz of [-0.6, 0.8]) {
      const curve = 1 - Math.pow(sx / 3.45, 2) - Math.pow(sz / (sp.torso * 0.42), 2);
      ball(0.4, 0.4, 0.4, [sx * W, -2.35 * W * Math.sqrt(Math.max(0, curve)) + 0.1, chestZ + sz], 8);
    }
  }
  if (look === "hide" || cl.fur) {
    for (let i = 0; i < 12; i++) {                                                               // a fur collar
      const a = (i / 12) * Math.PI * 2;
      ball(1.0, 1.0, 0.8, [Math.cos(a) * 2.8 * W, Math.sin(a) * 1.9 * W, shoulderZ - 0.2], 8);
    }
  }
  if (cl.sash) rod([-2.8 * W, -1.3 * W, hipZ + 1], [2.3 * W, -2.0 * W, shoulderZ - 0.6], 0.7, 0.7, { seg: 10 });
  if (cl.holy) add(makeRod([0, chestFront + 0.5, chestZ + 0.2], [0, chestFront - 0.6, chestZ + 0.2], 0.95, 0.95, { seg: 14 }));   // holy symbol

  // ----- Head: skull, chin, brow, nose, ears -----
  ball(hr * 0.86, hr * 0.95, hr, [0, 0, headZ], 22);
  ball(hr * 0.6, hr * 0.55, hr * 0.45, [0, -hr * 0.38, headZ - hr * 0.55], 14);                // chin and jaw
  const browSize = sp.brow === "heavy" ? 0.32 : 0.22;
  ball(hr * 0.66, hr * browSize, hr * 0.2, [0, -hr * 0.78, headZ + hr * 0.28], 14);            // brow
  if (sp.snout) {
    ball(1.6, 2.4, 1.35, [0, -hr * 0.95, headZ - 0.5], 16);                                     // a dragon snout
    rod([0, -hr * 0.4, headZ - hr * 0.55], [0, -hr * 1.15, headZ - 1.1], 1.3, 1.1, { seg: 12 }); // propped from below
  } else {
    const big = sp.nose === "big" ? 1.45 : 1;
    rod([0, -hr * 0.8, headZ + 0.1], [0, -hr * 0.98 - 0.35 * big, headZ - hr * 0.22], 0.42 * big, 0.38 * big, { seg: 10 });   // nose
  }
  if (sp.ears === "round" || sp.ears === "small") {
    const r = sp.ears === "small" ? 0.55 : 0.65;
    for (const side of [1, -1]) ball(0.45, r, r * 1.3, [side * hr * 0.86, 0.1, headZ - 0.1], 10);
  } else if (sp.ears === "long" || sp.ears === "point") {
    const length = sp.ears === "long" ? 2.0 : 0.9;
    const rise = sp.ears === "long" ? 0.7 : 0.35;
    for (const side of [1, -1]) rod([side * hr * 0.7, 0.2, headZ - 0.2], [side * (hr * 0.86 + length), 0.6 + length * 0.3, headZ + length * rise], 0.8, 0.5, { seg: 10 });
  }
  if (sp.tusks) {
    for (const side of [1, -1]) rod([side * 1.0, -hr * 0.72, headZ - hr * 0.55], [side * 1.3, -hr * 0.92, headZ - hr * 0.1], 0.55, 0.48, { seg: 8 });
  }

  // ----- Hair, helmet, hood or hat -----
  const helmet = heavy;
  if (helmet) {
    ball(hr * 0.98, hr * 1.06, hr * 0.92, [0, 0.15, headZ + hr * 0.22], 22);                    // helmet dome
    for (const side of [1, -1]) ball(0.55, hr * 0.55, hr * 0.62, [side * hr * 0.8, -hr * 0.35, headZ - hr * 0.25], 10);   // cheek guards
  } else {
    if (sp.hair !== "none") ball(hr * 0.92, hr * 1.0, hr * 0.88, [0, 0.35, headZ + hr * 0.2], 20);   // hair over the top and back
    if (sp.hair === "long") {
      rod([0, hr * 0.55, headZ], [0, hr * 0.75, shoulderZ - 0.8], hr * 0.78, hr * 0.62, { seg: 14, squash: 0.55, side: [0, 1, 0] });
    }
    if (sp.hair === "curly") {
      for (let i = 0; i < 7; i++) {
        const a = Math.PI * 0.1 + (i / 6) * Math.PI * 0.8;
        ball(0.9, 0.9, 0.9, [Math.cos(a) * hr * 0.85, 0.25 + Math.sin(a) * 0.5, headZ + hr * 0.35 + Math.sin(a) * hr * 0.4], 8);
      }
    }
    if (sp.hair === "topknot") ball(1.1, 1.1, 1.3, [0, hr * 0.35, headZ + hr * 1.05], 12);
  }
  if (sp.beard) {
    rod([0, -hr * 0.55, headZ - hr * 0.45], [0, chestFront - 0.5, chestZ - 1.2], hr * 0.72, hr * 0.42, { seg: 16, squash: 0.65, side: [0, 1, 0] });
    ball(hr * 0.42, hr * 0.3, hr * 0.42, [0, chestFront - 0.5, chestZ - 1.2], 12);                // rounded beard tip
    ball(hr * 0.5, 0.5, 0.42, [0, -hr * 0.98, headZ - hr * 0.32], 10);                           // moustache
  }
  if (sp.horns === "curly") {
    for (const side of [1, -1]) {
      const a = [side * 1.3, -0.3, headZ + hr * 0.7], b = [side * 2.4, 0.6, headZ + hr + 1.2], c = [side * 2.8, 1.8, headZ + hr + 1.5];
      rod(a, b, 0.75, 0.6, { seg: 10 });
      rod(b, c, 0.6, 0.45, { seg: 10 });
      ball(0.45, 0.45, 0.45, c, 8);   // blunt tips
    }
  }
  if (sp.horns === "back") {
    for (const side of [1, -1]) {
      rod([side * 1.2, 0.6, headZ + hr * 0.55], [side * 1.6, 3.9, headZ + hr * 0.75], 0.8, 0.5, { seg: 10 });   // swept back, not up
      ball(0.5, 0.5, 0.5, [side * 1.6, 3.9, headZ + hr * 0.75], 8);
    }
  }
  if (cl.hood && !helmet) ball(hr + 0.55, hr + 0.4, hr + 0.45, [0, 1.25, headZ + 0.3], 22);   // set back, so the face shows
  if (cl.hat && !helmet) {
    add(moveTo(makeFrustum(hr + 2.0, hr - 0.2, 1.6, 28), [0, 0, headZ + hr * 0.45]));            // a sloping brim (prints without support)
    add(moveTo(makeFrustum(hr * 0.92, 0.45, 7.5, 22), [0, 0.4, headZ + hr * 0.45 + 1.4]));      // a pointed top with a blunt tip
  }

  // ----- Tail -----
  if (sp.tail) {
    const thick = sp.tail === "thick" ? 1.3 : 0.75;
    const pts = [[0, 1.8, hipZ + 0.3], [0, 3.8, hipZ - 3], [0, 5.8, feet + 2.4], [0, 7.6, feet + 0.4]];
    for (let i = 0; i < pts.length - 1; i++) {
      const r0 = thick * (1 - i * 0.2), r1 = thick * (1 - (i + 1) * 0.2);
      rod(pts[i], pts[i + 1], r0, r1, { seg: 12 });
      ball(r1, r1, r1, pts[i + 1], 10);
    }
  }

  // ----- Cape -----
  if (cl.cape) add(moveTo(makeFrustum(5.2 * W, shoulderX * 1.02, shoulderZ - feet + 0.2, 26, 0.32), [0, 2.4, feet - 0.01]));

  // ----- Arms, hands and what they hold -----
  // Where each hand goes: on a weapon planted on the base, on a shield, on the hip...
  const holds = function (job) {
    if (!job || job === "hip") return "hip";
    if (typeof job === "string") return job;
    if (job.shape === "bow") return "bow";
    if (job.shape === "crossbow") return "crossbow";
    if (MINI_TWO_HANDED.indexOf(job.shape) !== -1) return "tall";
    if (job.shape === "dagger" || job.shape === "sickle") return "small";
    return "planted";
  };
  const handAt = function (side, kind) {
    if (kind === "hip") return [side * (2.9 * W + 0.9), -0.3, hipZ + 0.9];
    if (kind === "tall") return [side * (shoulderX + 2.0), -1.4, hipZ + 3.2];
    if (kind === "bow") return [side * 6.6, -0.4, hipZ + 0.6];
    if (kind === "shield") return [side * (shoulderX + 0.9), -1.2, hipZ + 1.5];
    if (kind === "orb" || kind === "book") return [side * 1.5, chestFront - 1.6, hipZ + 3.0];
    if (kind === "small") return [side * (shoulderX + 0.8), -1.6, hipZ + 1.2];
    return [side * (shoulderX + 1.0), -1.0, hipZ + 0.3];   // "planted": resting on a weapon that stands on the base
  };
  for (const side of [-1, 1]) {   // −1 = the figure's right hand: it faces −y, so its right is the −x side
    const job = side === -1 ? mainHand : offHand;
    const kind = holds(job);
    const hand = handAt(side, kind);
    const shoulder = [side * shoulderX, 0.1, shoulderZ - 0.75];
    // The elbow bends out and back a little, like a real arm.
    const elbow = [side * (Math.abs(hand[0]) * 0.5 + shoulderX * 0.5 + 0.9), Math.max(hand[1], 0) * 0.5 + 0.7, (shoulder[2] + hand[2]) / 2 + 0.4];
    const sleeve = robe ? 0.35 : 0;
    rod(shoulder, elbow, 1.15 * W, 1.0 * W, { seg: 12 });
    ball(1.0 * W, 1.0 * W, 1.0 * W, elbow, 10);
    rod(elbow, hand, 1.0 * W + sleeve * 0.5, 0.85 * W + sleeve, { seg: 12 });
    if (heavy) rod(vAdd(elbow, vScale(vSub(hand, elbow), 0.35)), vAdd(elbow, vScale(vSub(hand, elbow), 0.8)), 1.2 * W, 1.1 * W, { seg: 12 });   // vambrace
    ball(0.95 * W * (heavy ? 1.15 : 1), 0.8 * W, 1.15 * W, hand, 12);                             // a closed hand
    ball(0.38, 0.38, 0.5, vAdd(hand, [-side * 0.5, -0.65, 0.35]), 8);                            // thumb

    const hx = hand[0], hy = hand[1], hz = hand[2];
    const shape = job && typeof job === "object" ? job.shape : job;
    if (shape === "sword") {
      // Point down on the base, hand resting on the hilt.
      add(moveTo(makeBox(1.6, 1.0, hz - 1.4 - feet), [hx, hy - 0.2, feet + (hz - 1.4 - feet) / 2]));
      add(moveTo(makeBox(4.0, 1.2, 1.0), [hx, hy - 0.2, hz - 1.3]));                                  // crossguard
      rod([hx, hy - 0.2, hz - 1.0], [hx, hy - 0.2, hz + 1.5], 0.6, 0.6, { seg: 10 });                  // grip
      ball(0.85, 0.85, 0.85, [hx, hy - 0.2, hz + 1.8], 10);                                           // pommel
    } else if (shape === "axe") {
      rod([hx, hy, feet - 0.01], [hx, hy, hz + 1.4], 0.65, 0.65, { seg: 10 });                        // haft on the base
      rod([hx, hy, feet + 1.0], [hx + side * 2.6, hy, feet + 3.6], 0.7, 2.0, { seg: 14, squash: 0.4, side: [0, 1, 0] });   // the blade, near the ground
    } else if (shape === "mace" || shape === "club") {
      ball(1.7, 1.7, 1.7, [hx, hy, feet + 1.5], 14);                                                   // head down on the base
      rod([hx, hy, feet + 2.5], [hx, hy, hz + 1.4], shape === "club" ? 1.0 : 0.65, 0.65, { seg: 10 });
    } else if (shape === "hammer") {
      add(moveTo(makeBox(3.6, 1.8, 1.8), [hx, hy, feet + 0.9]));
      rod([hx, hy, feet + 1.6], [hx, hy, hz + 1.4], 0.65, 0.65, { seg: 10 });
    } else if (shape === "dagger" || shape === "sickle") {
      // A short, thick, blunt blade held point-down along the leg.
      rod([hx, hy, hz + 0.9], [hx, hy, hz - 0.8], 0.55, 0.55, { seg: 10 });                          // handle
      add(moveTo(makeBox(2.4, 0.9, 0.8), [hx, hy, hz - 0.9]));                                         // small guard
      rod([hx, hy, hz - 1.2], [hx + side * (shape === "sickle" ? 0.9 : 0.2), hy - 0.3, hz - 4.2], 0.9, 0.65, { seg: 12, squash: 0.75, side: [1, 0, 0] });
      ball(0.65, 0.55, 0.65, [hx + side * (shape === "sickle" ? 0.9 : 0.2), hy - 0.3, hz - 4.2], 8);      // a rounded tip
    } else if (kind === "tall") {
      // Two-handed weapons stand on the base beside the figure, held high.
      const top = Math.min(headZ + hr + 3, feet + 34);
      rod([hx, hy, feet - 0.01], [hx, hy, top], 0.75, 0.75, { seg: 12 });
      if (shape === "spear") { rod([hx, hy, top], [hx, hy, top + 2.6], 1.1, 0.55, { seg: 12, squash: 0.75, side: [1, 0, 0] }); ball(0.55, 0.55, 0.55, [hx, hy, top + 2.6], 8); }
      if (shape === "trident") {
        add(moveTo(makeBox(3.4, 1.0, 0.9), [hx, hy, top]));
        for (const t of [-1, 0, 1]) { rod([hx + t * 1.3, hy, top], [hx + t * 1.3, hy, top + 2.2], 0.5, 0.45, { seg: 8 }); ball(0.45, 0.45, 0.45, [hx + t * 1.3, hy, top + 2.2], 8); }
      }
      if (shape === "glaive") rod([hx, hy, top - 3.5], [hx + side * 1.2, hy, top + 1.5], 1.0, 1.6, { seg: 14, squash: 0.4, side: [0, 1, 0] });
      if (shape === "greataxe") rod([hx, hy, top - 5], [hx + side * 2.8, hy, top - 1], 0.7, 2.5, { seg: 14, squash: 0.35, side: [0, 1, 0] });
      if (shape === "maul") add(moveTo(makeBox(4.0, 2.2, 2.4), [hx, hy, top - 0.4]));
      if (shape === "greatsword") {
        add(moveTo(makeBox(1.9, 1.1, hz - 1.6 - feet), [hx, hy, feet + (hz - 1.6 - feet) / 2]));      // blade down to the base
        add(moveTo(makeBox(4.6, 1.3, 1.1), [hx, hy, hz - 1.4]));                                        // crossguard
        rod([hx, hy, hz - 1.0], [hx, hy, Math.min(top, hz + 3.0)], 0.65, 0.65, { seg: 10 });
        ball(0.9, 0.9, 0.9, [hx, hy, Math.min(top, hz + 3.0) + 0.3], 10);
      }
      if (shape === "staff" && className === "Wizard") ball(1.5, 1.5, 1.5, [hx, hy, top + 0.9], 14);
      if (shape === "staff" && className === "Druid") {
        ball(1.2, 1.2, 1.2, [hx - 0.7, hy, top + 0.4], 10);
        ball(1.1, 1.1, 1.1, [hx + 0.7, hy - 0.3, top + 0.7], 10);
        ball(1.0, 1.0, 1.0, [hx, hy + 0.5, top + 1.3], 10);
      }
    } else if (kind === "bow") {
      // A bow standing on the base beside the figure, held in the middle.
      const steps = 8, bottom = feet - 0.01, top = hz + 9.5;
      let previous = null;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const point = [side * (6.0 + 0.9 * Math.sin(Math.PI * t)), -0.4, bottom + t * (top - bottom)];
        if (previous) rod(previous, point, 0.65, 0.65, { seg: 10 });
        previous = point;
      }
      ball(0.65, 0.65, 0.65, previous, 8);
      rod([side * 6.0, -0.4, bottom + 0.3], [side * 6.0, -0.4, top], 0.5, 0.5, { seg: 8 });           // the string, thick enough to print
    } else if (kind === "crossbow") {
      rod([hx, hy, feet - 0.01], [hx, hy, hz + 1.2], 0.8, 0.8, { seg: 10 });                         // stock, standing on the base
      rod([hx - 2.8, hy - 0.4, hz + 1.0], [hx + 2.8, hy - 0.4, hz + 1.0], 0.6, 0.6, { seg: 10 });   // the bow part across the top
    } else if (kind === "shield") {
      const round = !(heavy || look === "mail");
      const cx = hx + side * 1.0, cy = hy - 1.0;
      if (round) {
        const r = Math.min(4.4, (hz - feet) * 0.55 + 0.6);
        const center = [cx, cy, feet + r - 0.2];
        rod(vAdd(center, [0, 0.6, 0]), vAdd(center, [0, -0.6, 0]), r, r - 0.3, { seg: 32 });             // a round shield, edge on the base
        ball(0.9, 0.9, 0.9, vAdd(center, [0, -0.7, 0]), 10);                                            // boss
        rod(hand, vAdd(center, [0, 0, r - 1.0]), 0.9, 0.9, { seg: 8 });                                  // strap to the hand
      } else {
        // A heater shield: a flat top, straight sides, and a blunt point standing on the base.
        const height = Math.min(10, hz - feet + 2.5);
        const upper = height * 0.45;
        add(moveTo(makeBox(6.4, 1.2, upper), [cx, cy, feet + height - upper / 2]));
        rod([cx, cy, feet - 0.01], [cx, cy, feet + height - upper + 0.05], 1.0, 3.2, { seg: 24, squash: 0.37, side: [0, 1, 0] });
        ball(0.8, 0.6, 0.8, [cx, cy - 0.6, feet + height - upper * 0.6], 10);                          // boss
        rod(hand, [cx, cy, Math.min(hz, feet + height - 1)], 0.9, 0.9, { seg: 8 });
      }
    } else if (kind === "orb") {
      ball(1.9, 1.9, 1.9, [hx, hy - 1.4, hz + 1.2], 16);
    } else if (kind === "book") {
      add(moveTo(makeBox(3.4, 1.4, 4.0), [hx, hy - 1.1, hz + 1.2]));
    }
  }

  // ----- On the belt and back -----
  for (const w of stowed) {
    if (w.shape === "bow") rod([-2.6 * W, 2.8 * W, hipZ - 1.5], [2.6 * W, 2.9 * W, shoulderZ + 3.5], 0.6, 0.6, { seg: 10 });   // across the back
    else if (w.shape === "crossbow") add(moveTo(makeBox(4.5, 1.2, 1.4), [0, 2.6 * W, shoulderZ - 1.5]));
    else if (MINI_TWO_HANDED.indexOf(w.shape) !== -1) rod([-3.0 * W, 2.5 * W, hipZ - 2], [3.0 * W, 2.7 * W, shoulderZ + 4], 0.65, 0.65, { seg: 10 });
    else rod([3.0 * W, -0.6, hipZ + 1.2], [3.4 * W, -1.6, hipZ - Math.min(5.5, sp.legs * 0.55)], 0.85, 0.75, { seg: 10, squash: 0.7 });   // in a sheath on the left hip (+x)
  }
  if (hasQuiver) rod([2.0 * W, 2.7 * W, hipZ - 0.5], [2.8 * W, 2.4 * W, shoulderZ + 2.2], 1.2, 1.3, { seg: 12 });
  if (weapons.some(function (w) { return w.shape === "belt"; })) ball(1.1, 0.8, 1.0, [2.7 * W, -1.2 * W, hipZ + 0.4], 10);   // whip, sling or blowgun in a belt bag
  const inventory = String(kit.inventory || "");
  if (/backpack|explorer|pack\b/i.test(inventory)) add(moveTo(makeBox(4.2 * W, 2.2, 4.6), [0, 2.4 * W + 0.4, chestZ]));
  if (cl.lute) {
    ball(1.4, 2.4, 2.8, [-1.2 * W, 2.6 * W, chestZ - 0.5], 14);                                     // a lute on the back
    rod([-1.0 * W, 2.4 * W, chestZ + 1.5], [1.8 * W, 2.4 * W, shoulderZ + 3.2], 0.55, 0.5, { seg: 8 });
  }

  // ----- Join every part into one list, and scale for the "big" option -----
  const scale = big ? 1.5 : 1;
  const scaled = parts.map(function (part) {
    return scale === 1 ? part : part.map(function (t) { return t.map(function (p) { return vScale(p, scale); }); });
  });
  const tris = [];
  for (const part of scaled) for (const t of part) tris.push(t);
  if (!MINI_SPECIES[speciesName]) notes.push("Unknown species: built as a Human.");
  if (!MINI_CLASSES[className]) notes.push("Unknown class: built with a Fighter's clothes.");
  return {
    tris: tris, parts: scaled, notes: notes,
    gear: { armor: kit.armor || "", shield: !!kit.shield, inHands: inHands.map(function (w) { return w.name; }), stowed: stowed.map(function (w) { return w.name; }) }
  };
}

// ---------------------------------------------------------------------
// CHECKING THE MODEL BEFORE PRINTING
//   1. Every piece must be closed: each edge of each triangle is shared by
//      exactly one other triangle, going the other way (no holes).
//   2. Every piece must touch the rest: following overlaps from the base must
//      reach all pieces, so nothing floats and the file is one figure.
//   3. Nothing goes below the flat bottom of the base.
// ---------------------------------------------------------------------
function checkMini(parts) {
  const key = function (p) { return p[0].toFixed(4) + "," + p[1].toFixed(4) + "," + p[2].toFixed(4); };
  let openEdges = 0;
  for (const part of parts) {
    const edges = new Map();
    for (const t of part) {
      for (let i = 0; i < 3; i++) {
        const e = key(t[i]) + ">" + key(t[(i + 1) % 3]);
        edges.set(e, (edges.get(e) || 0) + 1);
      }
    }
    for (const [e, count] of edges) {
      const half = e.split(">");
      if (count !== 1 || edges.get(half[1] + ">" + half[0]) !== 1) openEdges++;
    }
  }
  // Each piece is a convex shape, so "inside" means behind every one of its faces.
  const boxes = parts.map(measureMini);
  const planes = parts.map(function (part) {
    return part.map(function (t) {
      const n = vCross(vSub(t[1], t[0]), vSub(t[2], t[0]));
      const len = vLength(n);
      return len > 1e-9 ? { n: vScale(n, 1 / len), a: t[0] } : null;
    }).filter(Boolean);
  });
  const inside = function (p, j) {
    const b = boxes[j];
    for (let k = 0; k < 3; k++) if (p[k] < b.min[k] - 0.01 || p[k] > b.max[k] + 0.01) return false;
    for (const f of planes[j]) if (vDot(f.n, vSub(p, f.a)) > 0.02) return false;
    return true;
  };
  const touches = function (i, j) {
    const a = boxes[i], b = boxes[j];
    for (let k = 0; k < 3; k++) if (a.max[k] < b.min[k] - 0.01 || b.max[k] < a.min[k] - 0.01) return false;
    for (const t of parts[i]) {
      if (inside(t[0], j)) return true;
      if (inside([(t[0][0] + t[1][0] + t[2][0]) / 3, (t[0][1] + t[1][1] + t[2][1]) / 3, (t[0][2] + t[1][2] + t[2][2]) / 3], j)) return true;
    }
    for (const t of parts[j]) if (inside(t[0], i)) return true;
    return false;
  };
  const reached = [0];
  const seen = new Set([0]);
  while (reached.length) {
    const i = reached.pop();
    for (let j = 0; j < parts.length; j++) {
      if (!seen.has(j) && touches(i, j)) { seen.add(j); reached.push(j); }
    }
  }
  const floating = [];
  for (let j = 0; j < parts.length; j++) if (!seen.has(j)) floating.push(j);
  let lowest = Infinity;
  for (const b of boxes) lowest = Math.min(lowest, b.min[2]);
  return { pieces: parts.length, openEdges: openEdges, floating: floating, lowest: lowest, ok: openEdges === 0 && floating.length === 0 && lowest > -0.02 };
}

// ---------------------------------------------------------------------
// Measuring the model
// ---------------------------------------------------------------------
function measureMini(tris) {
  const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
  for (const t of tris) {
    for (const p of t) {
      for (let k = 0; k < 3; k++) {
        if (p[k] < min[k]) min[k] = p[k];
        if (p[k] > max[k]) max[k] = p[k];
      }
    }
  }
  return { min: min, max: max, size: vSub(max, min) };
}

// ---------------------------------------------------------------------
// SAVING AS STL (binary): the standard 3D-printing file format.
//   80 bytes of header text, then the number of triangles, then for each
//   triangle: its normal (which way it faces) and its 3 corners, as numbers.
// ---------------------------------------------------------------------
function makeStl(tris, title) {
  const buffer = new ArrayBuffer(84 + tris.length * 50);
  const view = new DataView(buffer);
  const header = String(title || "Dragon Table mini").slice(0, 79);
  for (let i = 0; i < header.length; i++) view.setUint8(i, header.charCodeAt(i) & 0x7f);
  view.setUint32(80, tris.length, true);

  let offset = 84;
  for (const t of tris) {
    const n = vNormalize(vCross(vSub(t[1], t[0]), vSub(t[2], t[0])));
    for (const value of [n, t[0], t[1], t[2]]) {
      view.setFloat32(offset, value[0], true);
      view.setFloat32(offset + 4, value[1], true);
      view.setFloat32(offset + 8, value[2], true);
      offset += 12;
    }
    view.setUint16(offset, 0, true);
    offset += 2;
  }
  return new Blob([buffer], { type: "model/stl" });
}

// ---------------------------------------------------------------------
// A SIMPLE 3D PREVIEW on a <canvas> (no extra library needed).
// Turns the model, flattens it onto the screen, and paints the triangles
// from back to front, darker where they face away from the light.
// ---------------------------------------------------------------------
function drawMini(canvas, tris, angle) {
  const ctx = canvas.getContext("2d");
  const w = canvas.width, h = canvas.height;
  ctx.clearRect(0, 0, w, h);
  if (!tris.length) return;

  const box = measureMini(tris);
  const center = [(box.min[0] + box.max[0]) / 2, (box.min[1] + box.max[1]) / 2, (box.min[2] + box.max[2]) / 2];
  const extent = Math.max(box.size[0], box.size[1], box.size[2]) || 1;
  const zoom = (Math.min(w, h) * 0.85) / extent;

  const tilt = 0.32;   // look down on the model a little
  const cosA = Math.cos(angle), sinA = Math.sin(angle);
  const cosT = Math.cos(tilt), sinT = Math.sin(tilt);
  const project = function (p) {
    const x = p[0] - center[0], y = p[1] - center[1], z = p[2] - center[2];
    const rx = x * cosA - y * sinA;
    const ry = x * sinA + y * cosA;                // depth before tilting (+ = farther away)
    return [rx, z * cosT + ry * sinT, ry * cosT - z * sinT];   // [screen x, screen up, depth]
  };

  // The light comes from the upper left, in front: [right, up, toward the viewer].
  const light = vNormalize([-0.4, 0.6, 0.8]);
  const faces = [];
  for (const t of tris) {
    const a = project(t[0]), b = project(t[1]), c = project(t[2]);
    // Which way does it face? Screen coordinates are [right, up, away], which is
    // mirror-image compared to the model's, so the cross product is taken the other
    // way round to keep "outside" pointing outside.
    const n = vNormalize(vCross(vSub(c, a), vSub(b, a)));
    if (n[2] > 0.0001) continue;                    // facing away: hidden behind the model
    const brightness = 0.35 + 0.65 * Math.max(0, vDot([n[0], n[1], -n[2]], light));
    faces.push({ a: a, b: b, c: c, depth: (a[2] + b[2] + c[2]) / 3, brightness: brightness });
  }
  faces.sort(function (f, g) { return g.depth - f.depth; });   // far ones first

  for (const f of faces) {
    const shade = Math.round(70 + 160 * f.brightness);
    ctx.fillStyle = "rgb(" + shade + "," + Math.round(shade * 0.93) + "," + Math.round(shade * 0.82) + ")";
    ctx.beginPath();
    ctx.moveTo(w / 2 + f.a[0] * zoom, h / 2 - f.a[1] * zoom);
    ctx.lineTo(w / 2 + f.b[0] * zoom, h / 2 - f.b[1] * zoom);
    ctx.lineTo(w / 2 + f.c[0] * zoom, h / 2 - f.c[1] * zoom);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = ctx.fillStyle;   // hides hairline gaps between triangles
    ctx.stroke();
  }
}
