// =====================================================================
// JUST TALK (Meet in person page, the "📞 Just talk" section)
// Call a friend by their Dragon Table username: voice, plus a little text chat.
// No camera and no room code.
//
// How it works:
//   * While the Meet in person page is open, you "listen" on PeerJS (the free
//     matchmaking service live games use) under the name "dndtalk-<your username>".
//   * Calling someone connects to "dndtalk-<their username>". If they aren't on
//     this page, we ring their username inbox instead (inbox.js): a pop-up on
//     their Dragon Table home page says "📞 Sam wants to talk" with a link here.
//   * Your voice goes straight to their browser. Nothing is recorded or stored.
// Everything is inside one function so none of these names clash with other files.
// =====================================================================
(function () {
  const TALK_PREFIX = "dndtalk-";
  const el = function (id) { return document.getElementById(id); };
  if (!el("talk")) return;   // only the Meet in person page has the section

  let peer = null;            // my PeerJS connection
  let micStream = null;       // my microphone (null if not allowed)
  let conn = null;            // the text line to the other person (also says "answer", "hang up")
  let call = null;            // the voice call
  let pendingConn = null;     // someone ringing me, not answered yet
  let pendingCall = null;
  let talkingTo = "";         // their username
  let talking = false;
  let dialing = "";           // the username I'm calling right now
  let rangInbox = false;

  // Anything from another person is cleaned and shown with textContent (never as HTML)
  function clean(text, max) {
    return String(text || "").replace(/[\u0000-\u001f]/g, " ").trim().slice(0, max);
  }
  function status(text) { el("talkStatus").textContent = text; }
  function show(id, on) { el(id).classList.toggle("hidden", !on); }
  function addLine(who, text) {
    const line = document.createElement("p");
    const name = document.createElement("strong");
    name.textContent = who + ": ";
    line.append(name, document.createTextNode(text));
    el("talkLog").append(line);
    el("talkLog").scrollTop = el("talkLog").scrollHeight;
  }

  async function getMic() {
    if (micStream) return micStream;
    try {
      micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (error) {
      micStream = null;
      addLine("📞", "Your browser didn't let us use the microphone, so you can only type. (Allow the microphone in the browser's settings and call again.)");
    }
    return micStream;
  }

  // ---------- My username ----------
  function renderMe() {
    const me = DragonInbox.getUsername();
    el("talkMe").textContent = me ? "Your username: " + DragonInbox.displayName() + ". Friends type it to call you while this page is open." : "";
    show("talkNameBox", !me);
    el("talkCallBtn").disabled = !me;
  }

  el("talkSaveName").addEventListener("click", function () {
    const name = DragonInbox.setUsername(el("talkMyName").value);
    if (!name) { status("Usernames are 2 to 20 letters or numbers (- and _ are fine too)."); return; }
    status("");
    renderMe();
    listen();
  });

  // ---------- Listening for calls ----------
  function listen() {
    const me = DragonInbox.getUsername();
    if (!me) return;
    if (typeof Peer === "undefined") { status("📴 Can't reach the internet right now, so calls are off."); return; }
    if (peer) peer.destroy();
    peer = new Peer(TALK_PREFIX + me);
    peer.on("open", function () {
      if (!talking && !dialing) status("🟢 Ready. Anyone who types your username here can call you.");
    });
    peer.on("connection", function (incoming) {
      incoming.on("open", function () {
        if (talking || pendingConn) { incoming.send({ type: "busy" }); setTimeout(function () { incoming.close(); }, 500); return; }
        pendingConn = incoming;
        const from = clean(incoming.metadata && incoming.metadata.from, 40) || "Someone";
        talkingTo = DragonInbox.cleanUsername(incoming.metadata && incoming.metadata.user);
        el("talkRingText").textContent = "📞 " + from + " wants to talk!";
        show("talkRinging", true);
        if (window.DiceFx && DiceFx.sound) { try { DiceFx.sound(); } catch (error) { /* fine */ } }
      });
      incoming.on("data", function (data) { handleData(incoming, data); });
      incoming.on("close", function () {
        if (incoming === pendingConn) { pendingConn = null; pendingCall = null; show("talkRinging", false); status("📴 They stopped calling."); }
        if (incoming === conn) endTalk("📴 The call ended.");
      });
    });
    peer.on("call", function (incoming) {
      if (talking && conn && !call) { answerCall(incoming); return; }   // their voice arrived after I answered
      pendingCall = incoming;
    });
    peer.on("error", function (error) {
      const text = String(error.message || "");
      if (error.type === "peer-unavailable") {
        if (text.indexOf(TALK_PREFIX) >= 0 && dialing) ringInbox(dialing);
        return;   // nobody under that name: normal
      }
      if (error.type === "unavailable-id") status("📴 \"Just talk\" is already open in another tab for your username. Use that tab, or close it and reload this page.");
      else if (error.type === "network" || error.type === "server-error" || error.type === "socket-error") status("📴 Can't reach the internet right now.");
    });
    peer.on("disconnected", function () { if (peer && !peer.destroyed) peer.reconnect(); });
  }

  // =====================================================================
  // 🎁 THE GOLD CODE. Typing the secret code in the "Their username" box (not case-sensitive)
  // unlocks the gold power, ONE time: the first device in the world to type it wins and the
  // code is used up for everyone else (DragonCount.claim). Once unlocked on a device it stays:
  // that player can give themselves 50 gp as often as they like, and offer 50 gp to the friend
  // they're talking to (who must press Accept). The offer is always exactly 50 gp.
  // =====================================================================
  const GOLD_CODE = "amg";
  const GOLD_GIFT_CP = 50 * 100;   // 50 gp in copper pieces
  let giftCooldown = 0;
  function goldPowerOn() { try { return localStorage.getItem("amgPower") === "on"; } catch (error) { return false; } }
  function giveGold(heroId) {
    const heroes = loadCharacters();
    const hero = heroes.find(function (h) { return h.id === Number(heroId); });
    if (!hero) return null;
    hero.coins = coinsOf(hero) + GOLD_GIFT_CP;
    saveCharacters(heroes);
    return hero;
  }
  function fillGoldHeroes(select) {
    const keep = select.value;
    select.innerHTML = "";
    for (const hero of loadCharacters()) select.append(new Option(hero.name + " (level " + (hero.level || 1) + ")", String(hero.id)));
    if (keep) select.value = keep;
  }
  function renderGold() {
    const on = goldPowerOn();
    show("talkGold", on);
    show("talkGiveGold", on && talking);
    if (on) fillGoldHeroes(el("talkGoldHero"));
  }
  async function tryGoldCode() {
    if (goldPowerOn()) { status("🎁 You already unlocked the gold power. It's right below."); renderGold(); return; }
    status("🔑 Checking the code…");
    const result = await DragonCount.claim("code-amg");
    if (result.ok) {
      try { localStorage.setItem("amgPower", "on"); } catch (error) { /* can't remember: it lasts until the page closes */ }
      el("talkTo").value = "";
      status("🎉 Code accepted! It's used up now: nobody else can use it. Your gold power is unlocked.");
      renderGold();
    } else {
      status(result.used ? "That code was already used." : "Couldn't check the code right now. Try again in a moment.");
    }
  }
  el("talkGoldSelf").addEventListener("click", function () {
    if (!goldPowerOn()) return;
    const hero = giveGold(el("talkGoldHero").value);
    el("talkGoldStatus").textContent = hero ? "💰 " + hero.name + " now has " + formatCoins(coinsOf(hero)) + "." : "Pick a hero first (make one on the Characters page).";
  });
  el("talkGiveGold").addEventListener("click", function () {
    if (!goldPowerOn() || !talking || !conn || Date.now() < giftCooldown) return;
    giftCooldown = Date.now() + 3000;
    conn.send({ type: "gold-offer" });
    addLine("🎁", "You offered " + (talkingTo || "them") + " 50 gp. Waiting for them to accept…");
  });

  // Someone offers ME 50 gp: I choose a hero and press Accept, or say no
  function showGoldOffer() {
    const box = el("talkGift");
    box.innerHTML = "";
    box.append(Object.assign(document.createElement("strong"), { textContent: "🎁 " + (talkingTo || "Your friend") + " wants to give you 50 gp!" }));
    const pick = document.createElement("select");
    fillGoldHeroes(pick);
    const yes = Object.assign(document.createElement("button"), { className: "small-button", textContent: "✅ Accept" });
    const no = Object.assign(document.createElement("button"), { className: "small-button", textContent: "No thanks" });
    const done = function (accepted) {
      box.classList.add("hidden");
      let hero = null;
      if (accepted) hero = giveGold(pick.value);
      if (accepted && !hero) { addLine("🎁", "You need a hero first (make one on the Characters page)."); }
      else addLine("🎁", accepted ? "You accepted: " + hero.name + " now has " + formatCoins(coinsOf(hero)) + "." : "You said no thanks.");
      if (conn && conn.open) conn.send({ type: "gold-answer", ok: Boolean(accepted && hero) });
    };
    yes.addEventListener("click", function () { done(true); });
    no.addEventListener("click", function () { done(false); });
    box.append(" ", pick, " ", yes, no);
    box.classList.remove("hidden");
  }

  // ---------- Calling someone ----------
  el("talkTo").addEventListener("keydown", function (event) { if (event.key === "Enter") el("talkCallBtn").click(); });
  el("talkCallBtn").addEventListener("click", async function () {
    if (el("talkTo").value.trim().toLowerCase() === GOLD_CODE) { tryGoldCode(); return; }   // the secret code
    const name = DragonInbox.cleanUsername(el("talkTo").value);
    if (!DragonInbox.isValidUsername(name)) { status("Type their username: 2 to 20 letters or numbers."); return; }
    if (name === DragonInbox.getUsername()) { status("That's you! Type a friend's username."); return; }
    if (!peer || peer.destroyed || !peer.open) { status("Still connecting… try again in a moment."); return; }
    if (talking || dialing) return;
    dialing = name;
    rangInbox = false;
    talkingTo = name;
    status("📞 Calling " + name + "…");
    const meta = { from: DragonInbox.displayName(), user: DragonInbox.getUsername() };
    const line = peer.connect(TALK_PREFIX + name, { reliable: true, metadata: meta });
    conn = line;
    line.on("data", function (data) { handleData(line, data); });
    line.on("close", function () { if (line === conn) endTalk(talking ? "📴 The call ended." : ""); });
    const stream = await getMic();
    if (stream && dialing === name) {
      const voice = peer.call(TALK_PREFIX + name, stream, { metadata: meta });
      setupVoice(voice);
    }
    // No answer in 30 seconds: stop ringing
    setTimeout(function () {
      if (dialing === name && !talking) endTalk(rangInbox ? "" : "📭 No answer from " + name + ". Try again later.");
    }, 30000);
  });

  // They're not on the Meet in person page: ring their home page instead
  function ringInbox(name) {
    if (rangInbox) return;
    rangInbox = true;
    status("📭 " + name + " isn't on this page. Ringing their Dragon Table home page…");
    DragonInbox.sendTalkRing(peer, name, { from: DragonInbox.displayName(), user: DragonInbox.getUsername() }).then(function (message) {
      if (dialing === name && !talking) {
        endTalk(message);
      }
    });
  }

  // ---------- Answering ----------
  el("talkAnswer").addEventListener("click", async function () {
    if (!pendingConn) return;
    conn = pendingConn;
    pendingConn = null;
    show("talkRinging", false);
    startTalk();
    conn.send({ type: "answer" });
    if (pendingCall) { answerCall(pendingCall); pendingCall = null; }
  });
  el("talkDecline").addEventListener("click", function () {
    if (pendingConn) { pendingConn.send({ type: "decline" }); const c = pendingConn; setTimeout(function () { c.close(); }, 500); }
    if (pendingCall) pendingCall.close();
    pendingConn = null;
    pendingCall = null;
    show("talkRinging", false);
    status("🟢 Ready.");
  });

  async function answerCall(incoming) {
    const stream = await getMic();
    if (stream) incoming.answer(stream); else incoming.answer();
    setupVoice(incoming);
  }

  function setupVoice(voice) {
    call = voice;
    voice.on("stream", function (theirs) {
      el("talkAudio").srcObject = theirs;
      el("talkAudio").play().catch(function () { addLine("📞", "Tap anywhere on the page to hear them."); });
    });
    voice.on("close", function () { if (voice === call) call = null; });
  }

  // Messages on the text line
  function handleData(line, data) {
    if (!data || typeof data !== "object") return;
    if (data.type === "answer" && line === conn && dialing) startTalk();
    else if (data.type === "decline" && line === conn) endTalk("🙅 " + talkingTo + " can't talk right now.");
    else if (data.type === "busy" && line === conn) endTalk("📵 " + talkingTo + " is already talking to someone.");
    else if (data.type === "hangup" && line === conn) endTalk("📴 " + talkingTo + " hung up.");
    else if (data.type === "gold-offer" && line === conn && talking) {
      if (Date.now() < giftCooldown) return;   // not too many offers at once
      giftCooldown = Date.now() + 3000;
      showGoldOffer();
    }
    else if (data.type === "gold-answer" && line === conn && talking) {
      addLine("🎁", data.ok ? (talkingTo || "They") + " accepted your 50 gp!" : (talkingTo || "They") + " didn't take the gold.");
    }
    else if (data.type === "text" && line === conn && talking) {
      const text = clean(data.text, 300);
      if (text) addLine(talkingTo || "Them", text);
    }
  }

  function startTalk() {
    talking = true;
    dialing = "";
    el("talkWith").textContent = "🟢 Talking with " + (talkingTo || "your friend");
    el("talkLog").innerHTML = "";
    if (!micStream) addLine("🎤", "No microphone on your side, so you can only type (they can still talk to you).");
    show("talkLive", true);
    renderGold();
    status("");
    el("talkMute").textContent = "🔇 Mute";
  }

  function endTalk(message) {
    if (conn && conn.open) { try { conn.send({ type: "hangup" }); } catch (error) { /* closing anyway */ } }
    const c = conn, v = call;
    conn = null;
    call = null;
    if (c) setTimeout(function () { c.close(); }, 300);
    if (v) v.close();
    if (micStream) { micStream.getTracks().forEach(function (track) { track.stop(); }); micStream = null; }
    el("talkAudio").srcObject = null;
    talking = false;
    dialing = "";
    show("talkLive", false);
    el("talkGift").classList.add("hidden");
    renderGold();
    status(message || "🟢 Ready.");
  }

  el("talkHang").addEventListener("click", function () { endTalk("📴 You hung up."); });
  el("talkMute").addEventListener("click", function () {
    if (!micStream) return;
    const track = micStream.getAudioTracks()[0];
    track.enabled = !track.enabled;
    el("talkMute").textContent = track.enabled ? "🔇 Mute" : "🎤 Unmute";
  });
  function sendText() {
    const text = clean(el("talkText").value, 300);
    if (!text || !conn || !talking) return;
    conn.send({ type: "text", text: text });
    addLine("You", text);
    el("talkText").value = "";
  }
  el("talkSend").addEventListener("click", sendText);
  el("talkText").addEventListener("keydown", function (event) { if (event.key === "Enter") sendText(); });

  // in-person.html?talk=sam (from the "📞 Sam wants to talk" pop-up) fills in their name
  {
    const asked = DragonInbox.cleanUsername(new URLSearchParams(location.search).get("talk"));
    if (asked) el("talkTo").value = asked;
  }
  renderMe();
  renderGold();
  listen();
  window.DragonTalk = { listen: listen, showGoldOffer: showGoldOffer, giveGold: giveGold };   // for testing
})();
