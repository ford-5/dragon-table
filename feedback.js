// =====================================================================
// "SEND FEEDBACK" LINK — added to the bottom of every page.
// It opens the feedback Google Form with the page's name already filled in.
// Until FEEDBACK_FORM.url is set, nothing is shown.
// =====================================================================
const FEEDBACK_FORM = {
  url: "https://docs.google.com/forms/d/e/1FAIpQLSc6mzEOC7KGhhMYi9wMsypieXHVu5UJA6Y-HbZ07Kzs-N1s1Q/viewform",
  pageField: "entry.1084252444"    // the form's "Which page?" question
};

// 🎨 THEMES: switch the whole app between looks (style.css has the colors for each one).
const APP_THEMES = [["tavern", "🍺 Tavern brown"], ["forest", "🌲 Forest green"], ["night", "🌙 Night purple"], ["sea", "🌊 Sea blue"]];
const APP_THEME_BARS = { tavern: "#2b1d14", forest: "#14261a", night: "#17132a", sea: "#0f1f2b" };   // the phone's top bar color (same as --table)
function applyAppTheme(name) {
  const known = APP_THEMES.some(function (t) { return t[0] === name; });
  if (known && name !== "tavern") document.documentElement.setAttribute("data-theme", name);
  else document.documentElement.removeAttribute("data-theme");
  const bar = document.querySelector('meta[name="theme-color"]');
  if (bar) bar.setAttribute("content", APP_THEME_BARS[known ? name : "tavern"]);
}
(function addThemePicker() {
  let saved = "tavern";
  try { saved = localStorage.getItem("appTheme") || "tavern"; } catch (error) { /* private mode: keep the default */ }
  applyAppTheme(saved);
  const p = document.createElement("p");
  p.className = "theme-picker no-print";
  const label = document.createElement("label");
  label.textContent = "🎨 Look: ";
  const pick = document.createElement("select");
  pick.setAttribute("aria-label", "App colors");
  for (const [value, text] of APP_THEMES) pick.append(new Option(text, value));
  pick.value = APP_THEMES.some(function (t) { return t[0] === saved; }) ? saved : "tavern";
  pick.addEventListener("change", function () {
    applyAppTheme(pick.value);
    try { localStorage.setItem("appTheme", pick.value); } catch (error) { /* it still works for this page */ }
  });
  label.append(pick);
  p.append(label);
  document.body.append(p);
})();

(function addFeedbackLink() {
  const ready = /^https:\/\/docs\.google\.com\/forms\/d\/e\/[\w-]+\/viewform$/.test(FEEDBACK_FORM.url) &&
    /^entry\.\d+$/.test(FEEDBACK_FORM.pageField);
  if (!ready) return;

  // A pre-filled link: the form opens with this page's title in "Which page?".
  const link = new URL(FEEDBACK_FORM.url);
  link.searchParams.set("usp", "pp_url");
  link.searchParams.set(FEEDBACK_FORM.pageField, document.title + " (" + location.pathname.split("/").pop() + ")");

  const p = document.createElement("p");
  p.className = "feedback-link";
  const a = document.createElement("a");
  a.href = link.href;
  a.target = "_blank";
  a.rel = "noopener";
  a.textContent = "💬 Report a problem or an idea";
  p.append(a);

  // First tap: pick what kind of report it is. That choice is COUNTED (numbers only,
  // see DragonCount below) so the App Master screen can chart it, then the form opens
  // for the details. The written report itself goes to the Google Form, as before.
  const kinds = [["broken", "🐞 Something's broken"], ["confusing", "😕 Something's confusing"], ["idea", "💡 I have an idea"], ["love", "❤️ I love something"]];
  const page = (location.pathname.split("/").pop() || "index.html").replace(/\.html$/, "").toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 20) || "index";
  const chooser = document.createElement("span");
  chooser.className = "feedback-kinds hidden";
  for (const [kind, label] of kinds) {
    const choice = document.createElement("a");
    choice.href = link.href;
    choice.target = "_blank";
    choice.rel = "noopener";
    choice.className = "feedback-kind";
    choice.textContent = label;
    choice.addEventListener("click", function () {
      if (window.DragonCount) {
        DragonCount.hit("reports");
        DragonCount.hit("report-" + kind);
        DragonCount.hit("report-page-" + page);
        DragonCount.hit("reports-" + DragonCount.today());
      }
      chooser.classList.add("hidden");
    });
    chooser.append(choice);
  }
  a.addEventListener("click", function (event) {
    event.preventDefault();
    chooser.classList.toggle("hidden");
  });
  p.append(chooser);
  document.body.append(p);
})();

// =====================================================================
// ERRORS AND PAGE VISITS FOR THE APP MASTER SCREEN (am.html)
// When something breaks on a page, the error is noted in THIS browser only
// (localStorage "appErrors", the last 20). Page opens are counted the same way
// ("pageVisits"). Nothing is sent anywhere; the App Master screen just reads them.
// =====================================================================
(function noteForAppMaster() {
  const page = location.pathname.split("/").pop() || "index.html";
  function read(key, fallback) {
    try { const v = JSON.parse(localStorage.getItem(key)); return v && typeof v === "object" ? v : fallback; } catch (error) { return fallback; }
  }
  function write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (error) { /* storage blocked: fine */ }
  }
  const visits = read("pageVisits", {});
  visits[page] = (Number(visits[page]) || 0) + 1;
  write("pageVisits", visits);

  function noteError(text) {
    const list = Array.isArray(read("appErrors", [])) ? read("appErrors", []) : [];
    list.push({ page: page, text: String(text || "Unknown error").replace(/[\u0000-\u001f]/g, " ").slice(0, 200), at: Date.now() });
    write("appErrors", list.slice(-20));
  }
  window.addEventListener("error", function (event) {
    noteError((event.message || "Error") + (event.lineno ? " (line " + event.lineno + ")" : ""));
  });
  window.addEventListener("unhandledrejection", function (event) {
    noteError("Promise: " + (event.reason && event.reason.message ? event.reason.message : event.reason));
  });
})();

// =====================================================================
// APP-WIDE COUNTERS for the App Master screen (am.html): how many people use Dragon Table.
// Uses Abacus (abacus.jasoncameron.dev), a free counting service with no account.
// Only numbers go up: no names, usernames, heroes or anything typed is ever sent.
// (Like any website, the service sees the internet address the request comes from.)
//   visits / visits-<day>     every page opened (all time / today)
//   devices / devices-<day>   each device once (ever / per day), remembered in localStorage
//   online-<10 min slot>      each device once per 10 minutes while a page is open = "online now"
//   games, joins              games opened on the GM Screen, players who joined one
// Only the real website counts (not test copies on this computer).
// =====================================================================
window.DragonCount = (function () {
  const BASE = "https://abacus.jasoncameron.dev";
  const SPACE = "dragon-table-app";
  const counting = location.hostname === "ford-5.github.io";
  const SLOT_MS = 10 * 60 * 1000;

  function today() { return new Date().toISOString().slice(0, 10); }   // e.g. "2026-11-30" (UTC)
  function slot(offset) { return "online-" + (Math.floor(Date.now() / SLOT_MS) - (offset || 0)); }
  function remembered(key) { try { return localStorage.getItem(key); } catch (error) { return "blocked"; } }
  function remember(key, value) { try { localStorage.setItem(key, value); } catch (error) { /* fine */ } }

  function hit(key) {
    if (!counting || !/^[a-z0-9-]{1,40}$/.test(key)) return;
    fetch(BASE + "/hit/" + SPACE + "/" + key, { mode: "cors", credentials: "omit", referrerPolicy: "no-referrer" }).catch(function () { /* offline: fine */ });
  }
  // Read a number (0 if it was never counted). Used by am.html, which works anywhere.
  async function get(key) {
    try {
      const reply = await fetch(BASE + "/get/" + SPACE + "/" + key, { mode: "cors", credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store" });
      const data = await reply.json();
      const n = Math.round(Number(data && data.value));
      return n > 0 ? n : 0;
    } catch (error) {
      return null;   // couldn't reach the service
    }
  }

  // CLAIM a one-time thing: the first device in the world to ask gets 1 back and wins; everyone after
  // gets a bigger number and loses. (Used for one-time codes.) On test copies it always wins.
  async function claim(key) {
    if (!/^[a-z0-9-]{1,40}$/.test(key)) return { ok: false, error: true };
    if (!counting) return { ok: true, test: true };
    try {
      const reply = await fetch(BASE + "/hit/" + SPACE + "/" + key, { mode: "cors", credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store" });
      const data = await reply.json();
      const n = Math.round(Number(data && data.value));
      return n === 1 ? { ok: true } : { ok: false, used: true };
    } catch (error) {
      return { ok: false, error: true };
    }
  }

  // This page was opened
  hit("visits");
  hit("visits-" + today());
  if (remembered("countedDevice") !== "yes") { remember("countedDevice", "yes"); hit("devices"); }
  if (remembered("countedDay") !== today()) { remember("countedDay", today()); hit("devices-" + today()); }

  // "Online now": once per device per 10-minute slot, while a page is open and showing
  function markOnline() {
    if (document.visibilityState === "hidden") return;
    if (remembered("countedSlot") === slot()) return;
    remember("countedSlot", slot());
    hit(slot());
  }
  markOnline();
  setInterval(markOnline, 60 * 1000);
  document.addEventListener("visibilitychange", markOnline);

  return { hit: hit, get: get, today: today, slot: slot, claim: claim };
})();

// =====================================================================
// 🏆 NEW ACHIEVEMENT pop-up (rules.js ACHIEVEMENTS). Any page can call
//   DragonBadge.show([badge, badge...])
// =====================================================================
window.DragonBadge = {
  show: function (badges) {
    (badges || []).forEach(function (badge, i) {
      if (!badge) return;
      setTimeout(function () {
        const note = document.createElement("div");
        note.className = "badge-toast";
        note.setAttribute("role", "status");
        const title = document.createElement("strong");
        title.textContent = "🏆 New achievement!";
        const what = document.createElement("div");
        what.textContent = badge.icon + " " + badge.name;
        note.append(title, what);
        document.body.append(note);
        if (window.DiceFx && DiceFx.sound) { try { DiceFx.sound(); } catch (error) { /* quiet */ } }
        setTimeout(function () { note.classList.add("going"); }, 4000);
        setTimeout(function () { note.remove(); }, 4800);
      }, i * 1200);   // one after another, not all at once
    });
  }
};

// ---------------------------------------------------------------------
// EDIT MODE: only on your own computer, when the helper server was started
// with "ruby server.rb --edit". Then the Claude bar (editmode.js) is added.
// On the real website this does nothing.
// ---------------------------------------------------------------------
(function loadEditMode() {
  if (!/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) return;
  fetch("/api/status", { cache: "no-store" })
    .then(function (response) { return response.ok ? response.json() : {}; })
    .then(function (status) {
      if (!status || status.edit !== true) return;
      const script = document.createElement("script");
      script.src = "editmode.js";
      document.body.append(script);
    })
    .catch(function () { /* no helper server: no edit mode */ });
})();

// ---------------------------------------------------------------------
// 🎥 VIDEO MODE: a clean, big-text look for recording videos (for the App
// Master channel). A small switch in the bottom-left corner of every page;
// the choice is remembered in this browser (localStorage "videoMode").
// ---------------------------------------------------------------------
(function videoMode() {
  if (window.top !== window) return;   // not inside the GM Screen's frames
  let on = false;
  try { on = localStorage.getItem("videoMode") === "on"; } catch (error) { /* off */ }
  const button = document.createElement("button");
  button.type = "button";
  button.className = "video-mode-btn";
  const apply = function () {
    document.body.classList.toggle("video-mode", on);
    button.textContent = on ? "🎥 Video mode: ON" : "🎥";
    button.title = on ? "Turn video mode off" : "Video mode: big, clean text for recording";
  };
  button.addEventListener("click", function () {
    on = !on;
    try { localStorage.setItem("videoMode", on ? "on" : "off"); } catch (error) { /* this visit only */ }
    apply();
  });
  document.body.append(button);
  apply();
})();
