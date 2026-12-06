// =====================================================================
// DICE EFFECTS: a clatter sound and a tumbling die when someone rolls.
//   DiceFx.reveal(element, text)  the box shows spinning numbers, then lands on the text
//   DiceFx.toss()                 a die tumbles across the screen (for rolls shown elsewhere)
//   DiceFx.soundToggle()          a small "🔊 Dice sounds" button (the choice is remembered)
// The sound is made by the browser (Web Audio): short bursts of noise, like dice on a table.
// No sound files are downloaded. People who ask their device for less motion get no animation.
// =====================================================================
(function () {
  const SOUND_KEY = "diceSound";   // "off" = no sound; anything else = sound on
  let audio = null;                // the sound maker, made on the first roll

  function soundOn() {
    try { return localStorage.getItem(SOUND_KEY) !== "off"; } catch (error) { return true; }
  }

  function setSoundOn(on) {
    try { localStorage.setItem(SOUND_KEY, on ? "on" : "off"); } catch (error) { /* forgotten next time: fine */ }
  }

  function lessMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  // One "clack": a very short burst of noise that fades out fast.
  function clack(when, loudness) {
    const length = Math.floor(audio.sampleRate * 0.05);
    const buffer = audio.createBuffer(1, length, audio.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 4);
    const source = audio.createBufferSource();
    source.buffer = buffer;
    const filter = audio.createBiquadFilter();   // keep the "clicky" middle sounds, like plastic on wood
    filter.type = "bandpass";
    filter.frequency.value = 1800 + Math.random() * 1600;
    const volume = audio.createGain();
    volume.gain.value = loudness;
    source.connect(filter).connect(volume).connect(audio.destination);
    source.start(when);
  }

  // A rattle: several clacks, closer together and quieter as the die settles.
  function sound() {
    if (!soundOn()) return;
    const Maker = window.AudioContext || window.webkitAudioContext;
    if (!Maker) return;
    try {
      if (!audio) audio = new Maker();
      if (audio.state === "suspended") audio.resume();
      let when = audio.currentTime + 0.01;
      for (let i = 0; i < 6; i++) {
        clack(when, 0.5 * Math.pow(0.75, i));
        when += 0.09 * Math.pow(0.8, i) + Math.random() * 0.03;
      }
    } catch (error) {
      // No sound on this device: the roll still works.
    }
  }

  // The box spins through numbers for a moment, then shows the real result.
  function reveal(element, text) {
    sound();
    if (!element) return;
    clearInterval(element.diceTimer);
    if (lessMotion()) {
      element.textContent = text;
      return;
    }
    let ticks = 0;
    element.textContent = "🎲 " + (1 + Math.floor(Math.random() * 20));   // something to see straight away
    element.classList.add("dice-rolling");
    element.diceTimer = setInterval(function () {
      ticks++;
      element.textContent = "🎲 " + (1 + Math.floor(Math.random() * 20));
      if (ticks >= 8) {
        clearInterval(element.diceTimer);
        element.classList.remove("dice-rolling");
        element.textContent = text;
        element.classList.remove("dice-landed");
        void element.offsetWidth;   // restart the "landed" bounce
        element.classList.add("dice-landed");
      }
    }, 70);
  }

  // A die tumbles across the bottom of the screen.
  function toss() {
    sound();
    if (lessMotion()) return;
    const die = document.createElement("div");
    die.className = "dice-toss skin-" + skin();
    die.textContent = "🎲";
    die.setAttribute("aria-hidden", "true");
    document.body.append(die);
    setTimeout(function () { die.remove(); }, 900);
  }

  // 🎨 Dice skins: how the big die (and the tumbling die) look. Saved on this device.
  const SKINS = [
    { key: "classic", name: "🎲 Classic" }, { key: "gold", name: "🥇 Gold" }, { key: "ice", name: "🧊 Ice" },
    { key: "lava", name: "🌋 Lava" }, { key: "galaxy", name: "🌌 Galaxy" }
  ];
  function skin() {
    let saved = "classic";
    try { saved = localStorage.getItem("diceSkin") || "classic"; } catch (error) { /* classic */ }
    return SKINS.some(function (s) { return s.key === saved; }) ? saved : "classic";
  }
  function skinPicker() {
    const label = document.createElement("label");
    label.className = "dice-skin-pick";
    label.textContent = "Dice: ";
    const pick = document.createElement("select");
    for (const s of SKINS) pick.append(new Option(s.name, s.key));
    pick.value = skin();
    pick.addEventListener("change", function () {
      try { localStorage.setItem("diceSkin", pick.value); } catch (error) { /* this visit only */ }
      bigDieStart("A " + pick.options[pick.selectedIndex].text.replace(/^\S+\s/, "").toLowerCase() + " die!");   // a quick preview
      setTimeout(function () { bigDieLand(20, "Looking good!", 0, ""); }, 600);
    });
    label.append(pick);
    return label;
  }

  function soundToggle() {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "small-button dice-sound-btn";
    const draw = function () { button.textContent = soundOn() ? "🔊 Dice sounds" : "🔇 Dice sounds off"; };
    button.addEventListener("click", function () {
      setSoundOn(!soundOn());
      draw();
      if (soundOn()) sound();   // a sample, so you hear what it sounds like
    });
    draw();
    return button;
  }

  // A BIG die in the middle of the screen. start() makes it tumble through numbers (with the
  // clatter); land(number) stops it on the real roll. Used when you tap a weapon or spell.
  //   DiceFx.bigDie.start("Longsword")        -> spinning
  //   DiceFx.bigDie.land(17, "to hit", 7)     -> lands on 17 (gold for a 20, red for a 1), and shows 7 damage
  //   DiceFx.bigDie.hide()                    -> gone (e.g. the action didn't work)
  let bigDieBox = null, bigDieTimer = null, bigDieHide = null;
  function bigDieStart(label) {
    sound();
    bigDieHideNow();
    if (lessMotion()) return;
    bigDieBox = document.createElement("div");
    bigDieBox.className = "big-die rolling skin-" + skin();
    bigDieBox.setAttribute("role", "status");
    const name = document.createElement("div");
    name.className = "big-die-label";
    name.textContent = label || "Rolling…";
    const face = document.createElement("div");
    face.className = "big-die-face";
    face.textContent = String(1 + Math.floor(Math.random() * 20));
    const detail = document.createElement("div");
    detail.className = "big-die-detail";
    const note = document.createElement("div");
    note.className = "big-die-note";
    bigDieBox.append(name, face, detail, note);
    document.body.append(bigDieBox);
    bigDieTimer = setInterval(function () { face.textContent = String(1 + Math.floor(Math.random() * 20)); if (Math.random() < 0.4) sound(); }, 90);
    bigDieHide = setTimeout(bigDieHideNow, 12000);   // never stuck on screen
  }
  // detail (optional): the whole sum, like "17 +5 = 22 vs AC 13"
  function bigDieLand(number, what, damage, detail) {
    if (!bigDieBox) bigDieStart("");   // (a roll that arrived without a tap: show it anyway)
    if (!bigDieBox) return;
    bigDieBox.querySelector(".big-die-detail").textContent = detail || "";
    clearInterval(bigDieTimer);
    const face = bigDieBox.querySelector(".big-die-face");
    const note = bigDieBox.querySelector(".big-die-note");
    bigDieBox.classList.remove("rolling");
    bigDieBox.classList.add("landed");
    if (number === 20) bigDieBox.classList.add("crit");
    if (number === 1) bigDieBox.classList.add("fumble");
    face.textContent = number ? String(number) : "🎲";
    note.textContent = (what || "") + (damage ? "  💥 " + damage + " damage" : "");
    sound();
    clearTimeout(bigDieHide);
    bigDieHide = setTimeout(bigDieHideNow, 2600);
  }
  function bigDieHideNow() {
    clearInterval(bigDieTimer);
    clearTimeout(bigDieHide);
    if (bigDieBox) { bigDieBox.remove(); bigDieBox = null; }
  }

  // A quick full-screen flash, like a red "❌ MISS" when an attack fails.
  function flash(text, kind) {
    if (lessMotion()) return;
    const box = document.createElement("div");
    box.className = "dice-flash " + (kind || "fail");
    box.textContent = text;
    box.setAttribute("aria-hidden", "true");
    document.body.append(box);
    setTimeout(function () { box.remove(); }, 750);
  }

  // Dice streaks: when someone rolls their 3rd (or 5th) natural 20, or their 3rd natural 1, in one game,
  // a fun line pops up. "One game" = this browser tab (sessionStorage forgets when the tab closes).
  //   DiceFx.streak(20)  -> "" most of the time, or the fun line (also shown as a banner) when it's a streak
  const STREAK_LINES = {
    20: { 3: "🔥 THREE natural 20s this game! The dice must really like you today.",
          5: "🌟 FIVE natural 20s! Is that die made of pure luck? (The GM may want to check it… 😄)" },
    1:  { 3: "🙈 Three natural 1s this game… the dice are taking a nap. Next roll is due a big one!",
          5: "🐌 FIVE natural 1s! That die needs a time-out in the dice jail." }
  };
  function streak(d20, who) {
    const n = Number(d20);
    if (n !== 20 && n !== 1) return "";
    let counts = { 20: 0, 1: 0 };
    try { counts = Object.assign(counts, JSON.parse(sessionStorage.getItem("diceStreak") || "{}")); } catch (error) { /* start fresh */ }
    counts[n] = (Number(counts[n]) || 0) + 1;
    try { sessionStorage.setItem("diceStreak", JSON.stringify({ 20: counts[20], 1: counts[1] })); } catch (error) { /* private mode */ }
    let line = STREAK_LINES[n][counts[n]] || "";
    if (!line) return "";
    if (who) line = who + ": " + line;
    const banner = document.createElement("div");
    banner.className = "dice-streak " + (n === 20 ? "lucky" : "unlucky");
    banner.setAttribute("role", "status");
    banner.textContent = line;   // textContent: a hero's name is never treated as HTML
    document.body.append(banner);
    setTimeout(function () { banner.remove(); }, 4500);
    return line;
  }

  window.DiceFx = { reveal: reveal, toss: toss, sound: sound, soundToggle: soundToggle, flash: flash, streak: streak, skinPicker: skinPicker,
                    bigDie: { start: bigDieStart, land: bigDieLand, hide: bigDieHideNow } };
})();
