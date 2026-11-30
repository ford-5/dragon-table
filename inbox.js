// =====================================================================
// USERNAME + GAME-CODE INBOX
// Your username lives in this browser (localStorage "username").
// While the home page (or the Player pages) is open, this file "listens" under
// that username on PeerJS, the same free matchmaking service live games use.
// A Game Master can then type your username and send you their game code:
// a box pops up with a Join button.
//
// Everything is inside one function (an "IIFE") so none of these names can
// clash with names in other shared files. Pages use window.DragonInbox.
// =====================================================================
(function () {
  const NAME_PREFIX = "dndname-";   // live games use "dndtable-", the video room "dndroom-"
  const PEERJS_URL = "https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js";

  // Usernames: 3–20 letters, numbers, - or _. Stored lowercase so "Ford_5" and "ford_5" are the same person.
  function cleanUsername(text) {
    return String(text || "").trim().toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 20);
  }
  function isValidUsername(name) {
    // 2 to 20 characters. PeerJS ids must start and end with a letter or number.
    return /^[a-z0-9][a-z0-9_-]{0,18}[a-z0-9]$/.test(name);
  }

  // THE APP MASTER (the app's creator). Only a device unlocked with the secret
  // unlock code on am.html is the App Master's (localStorage "appMaster" = "unlocked").
  // There's no public switch any more: no ?creator=on link, and nobody can type "AM"
  // or "App Master" as a name (isReservedName below). Old "creatorMode" saves are ignored.
  const CREATOR_USERNAME = "am";
  const CREATOR_NAME = "AM (App Master)";
  const APP_MASTER_KEY = "appMaster";
  try { localStorage.removeItem("creatorMode"); } catch (error) { /* fine */ }
  function isCreator() {
    try { return localStorage.getItem(APP_MASTER_KEY) === "unlocked"; } catch (error) { return false; }
  }
  // Names nobody else may use: "AM", "A.M.", "App Master", "appmaster", "admin"...
  function isReservedName(text) {
    const lower = String(text || "").toLowerCase();
    const squashed = lower.replace(/[^a-z]/g, "");                        // "A.M." -> "am", "App-Master" -> "appmaster"
    const words = lower.split(/[^a-z]+/).filter(Boolean);                 // "AM the Great" -> ["am", "the", "great"]
    return squashed === "am" || squashed.indexOf("appmaster") >= 0 || squashed.indexOf("admin") >= 0 || words[0] === "am";
  }
  function displayName() {
    return isCreator() ? CREATOR_NAME : getUsername();
  }

  function getUsername() {
    if (isCreator()) return CREATOR_USERNAME;
    try {
      const saved = cleanUsername(localStorage.getItem("username"));
      return isReservedName(saved) ? "" : saved;   // an old "am" from before the lock: pick a new name
    } catch (error) { return ""; }
  }
  function setUsername(text) {
    const name = cleanUsername(text);
    if (!isValidUsername(name) || isReservedName(name)) return "";   // "am", "appmaster"... are taken
    try { localStorage.setItem("username", name); } catch (error) { /* storage blocked */ }
    return name;
  }

  // PeerJS is only on the live-game pages; elsewhere we add it when needed.
  function loadPeerJs() {
    if (typeof Peer !== "undefined") return Promise.resolve();
    return new Promise(function (resolve, reject) {
      const script = document.createElement("script");
      script.src = PEERJS_URL;
      script.onload = resolve;
      script.onerror = reject;
      document.head.append(script);
    });
  }

  // ---------- LISTENING (the player's side) ----------
  let inboxPeer = null;
  let statusListener = function () {};
  let popupOpen = false;

  function setStatus(text) { statusListener(text); }

  async function listen(onStatus) {
    if (onStatus) statusListener = onStatus;
    const name = getUsername();
    if (inboxPeer) { inboxPeer.destroy(); inboxPeer = null; }
    if (!name) { setStatus(""); return; }
    try { await loadPeerJs(); } catch (error) { setStatus("📭 Offline: no inbox right now."); return; }

    setStatus("📬 Connecting your inbox…");
    const me = new Peer(NAME_PREFIX + name);
    inboxPeer = me;
    me.on("open", function () {
      setStatus("📬 Inbox open: a Game Master can send you a game code while this page is open.");
    });
    me.on("connection", function (connection) {
      connection.on("data", function (data) {
        // "📞 Sam wants to talk" (from Just talk on the Meet in person page)
        if (data && data.type === "talk") {
          const caller = String(data.from || "A friend").replace(/[\u0000-\u001f]/g, "").slice(0, 40);
          const user = cleanUsername(data.user);
          connection.send({ type: "got" });
          showTalk(caller, user);
          setTimeout(function () { connection.close(); }, 1000);
          return;
        }
        if (!data || data.type !== "invite") return;
        // Clean everything that came from someone else before showing it.
        const code = String(data.code || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6);
        const from = String(data.from || "A Game Master").replace(/[\u0000-\u001f]/g, "").slice(0, 40);
        const game = String(data.game || "").replace(/[\u0000-\u001f]/g, "").slice(0, 40);
        if (code.length !== 6) return;
        connection.send({ type: "got" });   // tell the GM it arrived
        showInvite(from, game, code);
        setTimeout(function () { connection.close(); }, 1000);
      });
    });
    me.on("error", function (error) {
      if (error.type === "unavailable-id") {
        setStatus("📭 That username's inbox is already open: in another tab, or someone else is using \"" + name + "\" right now. Try closing other tabs, or pick a different name.");
      } else if (error.type === "network" || error.type === "server-error" || error.type === "socket-error") {
        setStatus("📭 Can't reach the internet, so the inbox is closed for now.");
      }
    });
    me.on("disconnected", function () {
      if (inboxPeer === me && !me.destroyed) me.reconnect();
    });
  }

  // The pop-up: "AM invited you to a game!"  [Join] [Not now]
  function showInvite(from, game, code) {
    if (popupOpen) return;   // one at a time
    popupOpen = true;
    const box = document.createElement("div");
    box.className = "invite-popup";
    box.setAttribute("role", "alertdialog");

    const title = document.createElement("strong");
    title.textContent = "🎲 " + from + " invited you to a game!";
    const text = document.createElement("p");
    text.textContent = (game ? "\"" + game + "\" · " : "") + "Game code: " + code;
    const join = document.createElement("a");
    join.className = "plain-button";
    join.href = "join.html?code=" + code;
    join.textContent = "🚪 Join the game";
    const later = document.createElement("button");
    later.className = "small-button";
    later.textContent = "Not now";
    later.addEventListener("click", function () { box.remove(); popupOpen = false; });

    box.append(title, text, join, " ", later);
    document.body.append(box);
    if (window.DiceFx && DiceFx.sound) { try { DiceFx.sound(); } catch (error) { /* no sound: fine */ } }
  }

  // The pop-up: "📞 Sam wants to talk!"  [Talk] [Not now]
  function showTalk(caller, user) {
    if (popupOpen) return;
    popupOpen = true;
    const box = document.createElement("div");
    box.className = "invite-popup";
    box.setAttribute("role", "alertdialog");
    const title = document.createElement("strong");
    title.textContent = "📞 " + caller + " wants to talk!";
    const text = document.createElement("p");
    text.textContent = "Open Just talk on the Meet in person page, then press Call.";
    const go = document.createElement("a");
    go.className = "plain-button";
    go.href = "in-person.html" + (isValidUsername(user) ? "?talk=" + encodeURIComponent(user) : "") + "#talk";
    go.textContent = "📞 Talk";
    const later = document.createElement("button");
    later.className = "small-button";
    later.textContent = "Not now";
    later.addEventListener("click", function () { box.remove(); popupOpen = false; });
    box.append(title, text, go, " ", later);
    document.body.append(box);
    if (window.DiceFx && DiceFx.sound) { try { DiceFx.sound(); } catch (error) { /* no sound: fine */ } }
  }

  // Ring someone's inbox to say "I want to talk". Resolves with a message to show.
  function sendTalkRing(fromPeer, username, details) {
    const name = cleanUsername(username);
    return new Promise(function (resolve) {
      if (!isValidUsername(name) || !fromPeer || fromPeer.destroyed) { resolve("Couldn't ring " + name + "."); return; }
      let done = false;
      function finish(message) { if (!done) { done = true; resolve(message); } }
      const connection = fromPeer.connect(NAME_PREFIX + name, { reliable: true });
      connection.on("open", function () {
        connection.send({ type: "talk", from: details.from, user: details.user });
      });
      connection.on("data", function (data) {
        if (data && data.type === "got") { finish("🔔 " + name + "'s Dragon Table rang. When they open Just talk, press Call again (or they can call you)."); connection.close(); }
      });
      setTimeout(function () {
        finish("📭 " + name + " isn't online right now. They need Dragon Table open (the home page, or Meet in person).");
        connection.close();
      }, 8000);
    });
  }

  // ---------- SENDING (the Game Master's side) ----------
  // fromPeer: the GM's open game connection. Resolves with a message to show.
  function sendCode(fromPeer, username, details) {
    const name = cleanUsername(username);
    return new Promise(function (resolve) {
      if (!isValidUsername(name)) { resolve("Usernames are 2 to 20 letters or numbers (- and _ are fine too)."); return; }
      if (!fromPeer || fromPeer.destroyed) { resolve("Open a game first."); return; }
      let done = false;
      function finish(message) { if (!done) { done = true; resolve(message); } }

      const connection = fromPeer.connect(NAME_PREFIX + name, { reliable: true });
      connection.on("open", function () {
        connection.send({ type: "invite", from: details.from, game: details.game, code: details.code });
      });
      connection.on("data", function (data) {
        if (data && data.type === "got") { finish("✅ Sent! " + name + " got your code."); connection.close(); }
      });
      // PeerJS reports "nobody with that id" as an error on the whole peer, so we time out instead.
      setTimeout(function () {
        finish("📭 " + name + " isn't online right now. They need Dragon Table's home page open. You can also copy the code and send it another way.");
        connection.close();
      }, 8000);
    });
  }

  // =====================================================================
  // "I'M HERE" FOR THE APP MASTER SCREEN (am.html)
  // Every page with this file, for a player who has a username, tells the App
  // Master's screen once a minute: "@username is on solo.html". It goes straight
  // to the App Master's browser over PeerJS (the same free service live games use),
  // only works while that screen is open, and sends nothing else: no heroes,
  // no messages, nothing typed. The App Master's own pages don't send it.
  // =====================================================================
  const PRESENCE_HUB = "dndam-presence-v1";   // the App Master screen listens under this name
  let presencePeer = null;
  let presenceLine = null;
  let presenceMisses = 0;                       // App Master not there: try less often
  let presenceWait = 0;

  function presencePage() {
    return (location.pathname.split("/").pop() || "index.html").toLowerCase().replace(/[^a-z0-9.-]/g, "").slice(0, 30) || "index.html";
  }
  function sendPresence() {
    const name = getUsername();
    if (!name || isCreator() || document.visibilityState === "hidden") return;
    if (presenceWait > 0) { presenceWait--; return; }   // backing off while the App Master is away
    const message = { type: "here", user: name, page: presencePage() };
    if (presenceLine && presenceLine.open) { presenceLine.send(message); return; }
    if (!presencePeer || presencePeer.destroyed) {
      if (typeof Peer === "undefined") return;
      presencePeer = new Peer();   // a random, nameless id: just for this
      presencePeer.on("error", function (error) {
        if (error.type === "peer-unavailable") {   // the App Master screen isn't open: fine
          presenceMisses = Math.min(presenceMisses + 1, 5);
          presenceWait = presenceMisses;           // wait 1, 2, ... 5 minutes before trying again
        }
      });
      presencePeer.on("disconnected", function () { if (presencePeer && !presencePeer.destroyed) presencePeer.reconnect(); });
      presencePeer.on("open", function () { sendPresence(); });
      return;
    }
    if (!presencePeer.open) return;
    const line = presencePeer.connect(PRESENCE_HUB, { reliable: true });
    presenceLine = line;
    line.on("open", function () { presenceMisses = 0; line.send(message); });
    line.on("close", function () { if (presenceLine === line) presenceLine = null; });
  }
  function startPresence() {
    if (!getUsername() || isCreator()) return;
    loadPeerJs().then(function () {
      sendPresence();
      setInterval(sendPresence, 60 * 1000);
      document.addEventListener("visibilitychange", function () { if (document.visibilityState === "visible") sendPresence(); });
    }).catch(function () { /* offline: fine */ });
  }
  setTimeout(startPresence, 3000);   // after the page has settled

  window.DragonInbox = { getUsername, displayName, isCreator, isReservedName, setUsername, cleanUsername, isValidUsername, listen, sendCode, sendTalkRing, PRESENCE_HUB };
})();
