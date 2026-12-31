// =====================================================================
// 🖼️ SCENE BACKGROUNDS (scenes.js)
// The page background changes to match where the story is: a forest, a
// cave, the sea, snow, a desert, a town, a castle, a swamp, a crypt or fire.
// Everything is drawn here with CSS colors and small SVG shapes: no pictures
// are downloaded. The story text stays on its solid panel, so it stays easy
// to read, and a dark veil sits over the picture.
//
// Used by solo.html (story mode and fights) and ai-dm.html (the AI Game Master chat).
//   DragonScene.fromText(text)  → the best scene for that text, or "" if none fits
//   DragonScene.show(key)       → show that scene ("" = the plain table again)
//   DragonScene.isOn() / setOn(true or false)  → the off switch (localStorage "dtScenes")
// Animations (falling snow, fireflies...) stop when the device asks for reduced motion.
// =====================================================================
(function () {
  // Words that point to each place. Each word found in the text scores 1 point; the most points wins.
  const SCENE_WORDS = {
    forest: ["forest", "woods", "wood", "tree", "trees", "grove", "oak", "pine", "leaves", "glade", "thicket", "branches", "elves", "orchard", "meadow"],
    cave:   ["cave", "cavern", "tunnel", "underground", "mine", "dungeon", "stalactite", "deep delve", "burrow", "lair", "underdark", "trapdoor", "cellar"],
    sea:    ["sea", "ocean", "ship", "boat", "waves", "shore", "beach", "harbor", "harbour", "river", "lake", "pirate", "pirates", "lighthouse", "dock", "island", "underwater", "mermaid", "fishing"],
    snow:   ["snow", "ice", "icy", "frozen", "frost", "winter", "blizzard", "glacier", "cold", "mountain pass", "frost giant", "sled", "yeti"],
    desert: ["desert", "sand", "dune", "dunes", "pyramid", "oasis", "caravan", "sun-baked", "scorching", "mummy", "camel"],
    town:   ["town", "village", "market", "square", "tavern", "inn", "street", "shop", "mayor", "fair", "circus", "bakery", "city", "festival"],
    castle: ["castle", "fortress", "throne", "king", "queen", "tower", "keep", "palace", "hall", "knight", "manor", "ballroom", "court", "gate"],
    swamp:  ["swamp", "marsh", "bog", "mud", "muddy", "fen", "frog", "frogs", "toad", "reeds", "mire", "lizardfolk"],
    crypt:  ["crypt", "grave", "graveyard", "tomb", "ghost", "ghosts", "skeleton", "skeletons", "zombie", "undead", "haunted", "vampire", "lich", "chapel", "necromancer", "bones"],
    fire:   ["fire", "lava", "volcano", "forge", "flames", "burning", "embers", "inferno", "magma", "red dragon", "smoke"]
  };
  const LABELS = { forest: "🌲 Forest", cave: "🪨 Cave", sea: "🌊 Sea", snow: "❄️ Snow", desert: "🏜️ Desert", town: "🏘️ Town",
                   castle: "🏰 Castle", swamp: "🐸 Swamp", crypt: "🪦 Crypt", fire: "🔥 Fire" };

  // The shapes along the bottom of the screen (our own SVG, 1200 × 300). Colors are dark, so text stays readable.
  const SHAPES = {
    forest: '<path d="M0 300V200l40-70 40 70 30-110 35 110 40-90 40 90 30-120 45 120 35-80 40 80 40-130 40 130 35-90 35 90 45-110 40 110 30-70 40 70 45-120 40 120 35-90 35 90 40-110 45 110 40-80 40 80 40-120 40 120 30-70 V300Z" fill="#0d2414"/>' +
            '<path d="M0 300v-50l60-60 50 60 70-90 60 90 80-70 70 70 60-100 70 100 80-80 60 80 90-90 60 90 70-60 60 60 80-90 70 90 50-40 V300Z" fill="#071a0d"/>',
    cave:   '<path d="M0 300v-60l50-40 40 40 40-70 40 70 60-30 50 30 40-60 50 60 60-20 50 20 40-80 40 80 60-40 50 40 40-50 60 50 50-30 40 30 50-70 50 70 40-30 50 30V300Z" fill="#100c09"/>',
    sea:    '<path d="M0 220q50-30 100 0t100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0V300H0Z" fill="#0c2c40"/>' +
            '<path d="M0 255q60-25 120 0t120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0V300H0Z" fill="#081d2c"/>' +
            '<path d="M880 215l10-90h6l2 90zM850 150h80l-38-60z" fill="#081d2c"/>',
    snow:   '<path d="M0 300V190l120-130 90 90 110-140 130 150 80-70 120 120 140-160 120 130 90-60 110 110 90-80V300Z" fill="#203347"/>' +
            '<path d="M320 20l-50 58 28-14 22 20 20-30 28 18zM740 10l-56 70 30-14 26 22 24-28 30 16z" fill="#c9dbe8" opacity="0.5"/>' +
            '<path d="M0 300v-40q300-40 600 0t600 0V300Z" fill="#d6e4ee" opacity="0.18"/>',
    desert: '<circle cx="950" cy="90" r="55" fill="#e0a050" opacity="0.35"/>' +
            '<path d="M0 300V230q200-80 420-10 220 70 420-20 200-80 360 10V300Z" fill="#5a3518"/>' +
            '<path d="M560 210l90-110 90 110z" fill="#4a2b12"/><path d="M0 300v-30q300-60 600 0t600-10V300Z" fill="#3d2410"/>',
    town:   '<path d="M0 300V210h60v-40l30-30 30 30v40h50v-70l40-40 40 40v70h40v-50h70v-40l25-30 25 30v40h40v80h60v-100l50-50 50 50v100h40v-60h80v-30l30-30 30 30v30h50v70h60v-90l40-40 40 40v90h70v-50h60V300Z" fill="#1c140e"/>' +
            '<path d="M95 200h14v14H95zM265 180h14v14h-14zM555 150h14v14h-14zM905 170h14v14h-14z" fill="#e8b85a" opacity="0.7"/>',
    castle: '<path d="M200 300V120h20v-20h20v20h20v-20h20v20h20V300h80V170h20v-20h20v20h20v-20h20v20h20v-20h20v20h20V300h80V80h20V60h20v20h20V60h20v20h20V300h80V170h20v-20h20v20h20v-20h20v20h20V300h80V130h20v-20h20v20h20v-20h20v20h20V300Z" fill="#17131c"/>' +
            '<path d="M0 300v-30h1200v30Z" fill="#0f0c12"/><path d="M580 300v-60a20 20 0 0 1 40 0v60z" fill="#d9a441" opacity="0.4"/>',
    swamp:  '<path d="M0 240q150-20 300 0t300 0 300 0 300 0V300H0Z" fill="#1d2a12"/>' +
            '<path d="M100 240v-120M108 240v-90M600 240v-140M612 240v-100M1000 240v-110" stroke="#13200c" stroke-width="5"/>' +
            '<path d="M180 240c10-140 30-140 40-180 20 50 0 120 20 180zM820 240c10-120 40-150 50-170 10 60-10 120 10 170z" fill="#13200c"/>' +
            '<path d="M0 270q300-15 600 0t600 0V300H0Z" fill="#101a08"/>',
    crypt:  '<circle cx="980" cy="80" r="40" fill="#c8c8e0" opacity="0.25"/>' +
            '<path d="M150 300v-80a30 30 0 0 1 60 0v80zM340 300v-60a25 25 0 0 1 50 0v60zM520 300v-110h10v-20h20v20h10v110zM760 300v-70a28 28 0 0 1 56 0v70zM980 300v-55a22 22 0 0 1 44 0v55z" fill="#16131d"/>' +
            '<path d="M60 300V140l40-40 20 30 30-50 30 60 20 40v120z" fill="#100e15"/><path d="M0 300v-25h1200v25Z" fill="#0d0b12"/>',
    fire:   '<path d="M0 300V200l150-60 120 50 180-140 160 120 140-60 150 90 150-60 150 70V300Z" fill="#2a0f08"/>' +
            '<path d="M430 50l20-40 25 45z" fill="#ff7a2a" opacity="0.4"/><path d="M0 300v-30q300-30 600 0t600 0V300Z" fill="#5a1a08" opacity="0.8"/>'
  };
  // Shapes hanging from the TOP of the screen (cave rocks), same 1200 × 300 box
  const TOP_SHAPES = {
    cave: '<path d="M0 0h1200v30l-40 60-30-60-50 90-40-90-60 50-40-50-50 110-50-110-40 70-60-70-30 40-50-40-60 100-40-100-50 60-50-60-40 80-50-80-40 50-60-50-50 120-40-120-40 70-50-70V0Z" fill="#14100c"/>'
  };
  // Little moving things (CSS animates them; none at all with reduced motion)
  const SPECKS = { snow: "❄", forest: "•", swamp: "•", sea: "·", desert: "·", fire: "•", crypt: "·", cave: "·" };

  function isOn() {
    try { return localStorage.getItem("dtScenes") !== "off"; } catch (error) { return true; }
  }
  function setOn(on) {
    try { localStorage.setItem("dtScenes", on ? "on" : "off"); } catch (error) { /* this visit only */ }
    draw();
  }

  // prefer (optional): the place we're already in; it wins a tie, so the picture doesn't flip on one word
  function fromText(text, prefer) {
    const words = " " + String(text || "").toLowerCase().replace(/[^a-z\- ]+/g, " ") + " ";
    let best = "";
    let bestScore = 0;
    for (const key of Object.keys(SCENE_WORDS)) {
      let score = 0;
      for (const word of SCENE_WORDS[key]) if (words.includes(" " + word + " ")) score++;
      if (score > bestScore || (score === bestScore && score > 0 && key === prefer)) { best = key; bestScore = score; }
    }
    return best;
  }

  let current = "";   // the scene the story is in (kept even while the switch is off)
  function show(key) {
    current = SHAPES[key] ? key : "";
    draw();
  }
  function draw() {
    const shown = isOn() ? current : "";
    let back = document.getElementById("sceneBackdrop");
    if (!shown) {
      document.body.removeAttribute("data-scene");
      if (back) back.remove();
      return;
    }
    if (back && back.dataset.scene === shown) return;   // already showing it
    if (!back) {
      back = document.createElement("div");
      back.id = "sceneBackdrop";
      back.setAttribute("aria-hidden", "true");   // a picture only: screen readers skip it
      document.body.prepend(back);
    }
    back.dataset.scene = shown;
    document.body.setAttribute("data-scene", shown);
    // Our own fixed SVG (never text from the story), so innerHTML is safe here.
    back.innerHTML = '<svg class="scene-shapes" viewBox="0 0 1200 300" preserveAspectRatio="xMidYMax slice">' + SHAPES[shown] + "</svg>" +
      (TOP_SHAPES[shown] ? '<svg class="scene-shapes scene-top" viewBox="0 0 1200 300" preserveAspectRatio="xMidYMin slice">' + TOP_SHAPES[shown] + "</svg>" : "");
    if (SPECKS[shown]) {
      const specks = document.createElement("div");
      specks.className = "scene-specks";
      for (let i = 0; i < 18; i++) {
        const s = document.createElement("span");
        s.textContent = SPECKS[shown];
        s.style.left = ((i * 37) % 100) + "%";
        s.style.animationDelay = -((i * 1.7) % 12) + "s";
        s.style.animationDuration = (9 + (i % 5) * 2) + "s";
        specks.append(s);
      }
      back.append(specks);
    }
  }

  // Every "🖼️ Background that matches the scene" checkbox (class "scene-toggle") is the off switch
  function wireSwitches() {
    for (const box of document.querySelectorAll(".scene-toggle")) {
      box.checked = isOn();
      box.addEventListener("change", function () {
        setOn(box.checked);
        for (const other of document.querySelectorAll(".scene-toggle")) other.checked = box.checked;
      });
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", wireSwitches); else wireSwitches();

  window.DragonScene = { fromText: fromText, show: show, isOn: isOn, setOn: setOn, labels: LABELS,
                         current: function () { return current; } };
})();
