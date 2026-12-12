// 🔊 SOUND BOARD for the GM screen (moved in from App Master Apps' Sound Board).
// Every sound is made right here with Web Audio (tones and filtered noise): nothing to download, no data used.
// Tap a pad to play it; 🔁 sounds keep going until you tap them again.
(function () {
    let audio = null, master = null;
    function ctx() {
      if (!audio) {
        const Maker = window.AudioContext || window.webkitAudioContext;
        audio = new Maker();
        master = audio.createGain();
        master.gain.value = Number(document.getElementById("soundBoardVolume") ? document.getElementById("soundBoardVolume").value : 70) / 100;
        master.connect(audio.destination);
      }
      if (audio.state === "suspended") audio.resume();
      return audio;
    }
    function noiseBuffer(seconds) {
      const a = ctx(), buf = a.createBuffer(1, Math.floor(a.sampleRate * seconds), a.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      return buf;
    }
    // A burst of filtered noise with a volume shape: [[time, volume], ...]
    function noise(when, length, type, freq, shape, endFreq, out) {
      const a = ctx(), src = a.createBufferSource();
      src.buffer = noiseBuffer(length);
      const f = a.createBiquadFilter();
      f.type = type; f.frequency.setValueAtTime(freq, when);
      if (endFreq) f.frequency.exponentialRampToValueAtTime(endFreq, when + length);
      const g = a.createGain();
      g.gain.setValueAtTime(0.0001, when);
      for (const [t, v] of shape) g.gain.linearRampToValueAtTime(v, when + t);
      src.connect(f).connect(g).connect(out || master);
      src.start(when); src.stop(when + length);
    }
    function tone(when, length, type, from, to, loud, out) {
      const a = ctx(), o = a.createOscillator(), g = a.createGain();
      o.type = type; o.frequency.setValueAtTime(from, when); o.frequency.exponentialRampToValueAtTime(Math.max(20, to), when + length);
      g.gain.setValueAtTime(0.0001, when); g.gain.linearRampToValueAtTime(loud, when + Math.min(0.03, length / 4)); g.gain.exponentialRampToValueAtTime(0.0001, when + length);
      o.connect(g).connect(out || master); o.start(when); o.stop(when + length + 0.05);
    }

    const SOUNDS = [
      { key: "1", icon: "⛈️", name: "Thunder", play: function (t) {
        noise(t, 0.15, "highpass", 2000, [[0.01, 0.6], [0.15, 0]]);
        noise(t + 0.05, 3.5, "lowpass", 400, [[0.2, 1], [1.2, 0.6], [3.5, 0]], 80);
      } },
      { key: "2", icon: "🐉", name: "Dragon roar", play: function (t) {
        tone(t, 2.2, "sawtooth", 160, 55, 0.35); tone(t, 2.2, "square", 110, 40, 0.15);
        noise(t, 2.2, "bandpass", 600, [[0.3, 0.7], [1.6, 0.5], [2.2, 0]], 200);
      } },
      { key: "3", icon: "🚪", name: "Creaky door", play: function (t) {
        for (let i = 0; i < 14; i++) tone(t + i * 0.09, 0.1, "sawtooth", 300 + Math.sin(i) * 120 + i * 18, 260 + i * 15, 0.12);
      } },
      { key: "4", icon: "⚔️", name: "Sword clash", play: function (t) {
        for (const f of [2400, 3100, 4300]) tone(t, 1.2, "triangle", f, f * 0.98, 0.15);
        noise(t, 0.12, "highpass", 3000, [[0.005, 0.8], [0.12, 0]]);
      } },
      { key: "5", icon: "💰", name: "Coins", play: function (t) {
        for (let i = 0; i < 7; i++) tone(t + i * 0.06 + Math.random() * 0.03, 0.2, "triangle", 2500 + Math.random() * 1200, 2200, 0.15);
      } },
      { key: "6", icon: "✨", name: "Magic spell", play: function (t) {
        [523, 659, 784, 1047, 1319, 1568].forEach(function (f, i) { tone(t + i * 0.07, 0.6, "sine", f, f * 1.01, 0.14); });
        noise(t, 1.2, "bandpass", 4000, [[0.3, 0.25], [1.2, 0]], 9000);
      } },
      { key: "7", icon: "👣", name: "Footsteps", play: function (t) {
        for (let i = 0; i < 6; i++) noise(t + i * 0.42, 0.12, "lowpass", 500, [[0.01, 0.8], [0.12, 0]]);
      } },
      { key: "8", icon: "🐺", name: "Wolf howl", play: function (t) {
        const a = ctx(), o = a.createOscillator(), g = a.createGain();
        o.type = "sine";
        o.frequency.setValueAtTime(380, t); o.frequency.linearRampToValueAtTime(620, t + 0.6); o.frequency.linearRampToValueAtTime(560, t + 1.8); o.frequency.linearRampToValueAtTime(330, t + 2.6);
        g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.3, t + 0.4); g.gain.linearRampToValueAtTime(0.25, t + 2); g.gain.linearRampToValueAtTime(0.0001, t + 2.7);
        o.connect(g).connect(master); o.start(t); o.stop(t + 2.8);
      } },
      { key: "9", icon: "🥁", name: "Drum roll", play: function (t) {
        for (let i = 0; i < 30; i++) noise(t + i * 0.05, 0.06, "bandpass", 220, [[0.005, 0.3 + i * 0.015], [0.06, 0]]);
        tone(t + 1.55, 0.6, "sine", 120, 50, 0.6); noise(t + 1.55, 0.8, "highpass", 5000, [[0.01, 0.4], [0.8, 0]]);
      } },
      { key: "0", icon: "🎺", name: "Victory!", play: function (t) {
        [[523, 0], [659, 0.15], [784, 0.3], [1047, 0.45], [784, 0.7], [1047, 0.85]].forEach(function ([f, d]) { tone(t + d, d === 0.85 ? 0.9 : 0.2, "square", f, f, 0.12); });
      } },
      { key: "q", icon: "😢", name: "Sad trombone", play: function (t) {
        [[392, 0], [370, 0.4], [349, 0.8], [330, 1.2]].forEach(function ([f, d]) { tone(t + d, d === 1.2 ? 1.2 : 0.42, "sawtooth", f, d === 1.2 ? f * 0.94 : f, 0.12); });
      } },
      { key: "w", icon: "💓", name: "Heartbeat", play: function (t) {
        for (let i = 0; i < 4; i++) { tone(t + i * 0.8, 0.15, "sine", 70, 45, 0.7); tone(t + i * 0.8 + 0.22, 0.15, "sine", 65, 42, 0.5); }
      } },
      // 🔁 sounds that keep going until you tap again
      { key: "e", icon: "🍺", name: "Tavern chatter", loop: function (out) {
        const a = ctx(), src = a.createBufferSource(); src.buffer = noiseBuffer(4); src.loop = true;
        const f = a.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 700; f.Q.value = 0.8;
        const wobble = a.createOscillator(), depth = a.createGain(); wobble.frequency.value = 3.3; depth.gain.value = 0.12;
        const g = a.createGain(); g.gain.value = 0.25; wobble.connect(depth).connect(g.gain);
        src.connect(f).connect(g).connect(out); src.start(); wobble.start();
        const clink = setInterval(function () { if (Math.random() < 0.5) tone(a.currentTime, 0.25, "triangle", 2800 + Math.random() * 800, 2700, 0.05, out); }, 900);
        return function () { src.stop(); wobble.stop(); clearInterval(clink); };
      } },
      { key: "r", icon: "🌧️", name: "Rain", loop: function (out) {
        const a = ctx(), src = a.createBufferSource(); src.buffer = noiseBuffer(4); src.loop = true;
        const f = a.createBiquadFilter(); f.type = "highpass"; f.frequency.value = 1200;
        const g = a.createGain(); g.gain.value = 0.25;
        src.connect(f).connect(g).connect(out); src.start();
        return function () { src.stop(); };
      } },
      { key: "t", icon: "🔥", name: "Campfire", loop: function (out) {
        const a = ctx(), src = a.createBufferSource(); src.buffer = noiseBuffer(4); src.loop = true;
        const f = a.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 500;
        const g = a.createGain(); g.gain.value = 0.3;
        src.connect(f).connect(g).connect(out); src.start();
        const crackle = setInterval(function () { for (let i = 0; i < 1 + Math.random() * 3; i++) noise(a.currentTime + Math.random() * 0.2, 0.03, "highpass", 2000, [[0.002, 0.5], [0.03, 0]], null, out); }, 220);
        return function () { src.stop(); clearInterval(crackle); };
      } },
      { key: "y", icon: "🌬️", name: "Wind", loop: function (out) {
        const a = ctx(), src = a.createBufferSource(); src.buffer = noiseBuffer(4); src.loop = true;
        const f = a.createBiquadFilter(); f.type = "bandpass"; f.Q.value = 3; f.frequency.value = 500;
        const sweep = a.createOscillator(), depth = a.createGain(); sweep.frequency.value = 0.15; depth.gain.value = 300;
        sweep.connect(depth).connect(f.frequency);
        const g = a.createGain(); g.gain.value = 0.35;
        src.connect(f).connect(g).connect(out); src.start(); sweep.start();
        return function () { src.stop(); sweep.stop(); };
      } }
    ];


    const running = {};
    function press(sound, pad) {
      ctx();
      if (sound.loop) {
        if (running[sound.name]) { running[sound.name](); delete running[sound.name]; pad.classList.remove("looping"); return; }
        running[sound.name] = sound.loop(master);
        pad.classList.add("looping");
        return;
      }
      sound.play(audio.currentTime + 0.02);
      pad.classList.add("hit");
      setTimeout(function () { pad.classList.remove("hit"); }, 150);
    }
    function stopAll() {
      for (const name in running) { running[name](); delete running[name]; }
      for (const pad of document.querySelectorAll("#soundPads .sound-pad")) pad.classList.remove("looping");
      if (audio) { audio.close(); audio = null; master = null; }   // also cuts off sounds still ringing
    }
    function build() {
      const box = document.getElementById("soundPads");
      if (!box) return;
      for (const sound of SOUNDS) {
        const pad = document.createElement("button");
        pad.type = "button";
        pad.className = "sound-pad";
        pad.title = sound.loop ? "Keeps going until you tap it again" : "Play once";
        const icon = document.createElement("span"); icon.className = "sound-icon"; icon.textContent = sound.icon;
        const name = document.createElement("span"); name.textContent = sound.name + (sound.loop ? " 🔁" : "");
        pad.append(icon, name);
        pad.addEventListener("click", function () { press(sound, pad); });
        box.append(pad);
      }
      document.getElementById("soundBoardVolume").addEventListener("input", function () { if (master) master.gain.value = Number(this.value) / 100; });
      document.getElementById("soundBoardStop").addEventListener("click", stopAll);
    }
    window.SoundBoard = { sounds: SOUNDS.map(function (s) { return s.name; }), stopAll: stopAll, running: function () { return Object.keys(running); } };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build); else build();
})();
