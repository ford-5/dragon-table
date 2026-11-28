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
    die.className = "dice-toss";
    die.textContent = "🎲";
    die.setAttribute("aria-hidden", "true");
    document.body.append(die);
    setTimeout(function () { die.remove(); }, 900);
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

  window.DiceFx = { reveal: reveal, toss: toss, sound: sound, soundToggle: soundToggle };
})();
