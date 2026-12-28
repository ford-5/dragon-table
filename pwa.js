// =====================================================================
// INSTALLING DRAGON TABLE AS AN APP (loaded on every page)
//   1. Starts the offline helper (sw.js), so the app works without internet,
//      and keeps the app up to date (the update bar at the bottom of each page).
//   2. On the home page, shows an "Install the app" button or instructions.
// =====================================================================
// 🎉 Holiday themes + seasonal items live in holiday.js: load it on every page (once).
if (!window.DragonHoliday && !document.querySelector('script[src="holiday.js"]')) {
  const holidayScript = document.createElement("script");
  holidayScript.src = "holiday.js";
  document.head.append(holidayScript);
}
(function () {
  // Service workers only run on https:// (or localhost), not on files opened from Finder.
  // ---------------------------------------------------------------------
  // UPDATES: a bar at the bottom of every page (phones, iPads, computers)
  //   * It checks for a new version by itself: when the page opens, every 15 minutes,
  //     and whenever the app comes back to the front (an iPad left open for days).
  //   * A new version installs in the background. Then the page reloads by itself,
  //     EXCEPT on live-game pages or when you've typed something: there you get a
  //     big "Update now" button instead, so nothing you're doing gets cut off.
  // ---------------------------------------------------------------------
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    const hadHelper = !!navigator.serviceWorker.controller;   // an older helper ran this page
    const mainPage = window.parent === window;                 // not a page inside the GM Screen
    // Pages where a reload would cut off a live game, a video call or the AI chat
    const livePage = /(^|\/)(dm|join|in-person|ai-dm|solo)\.html$/.test(location.pathname);
    let typed = false;   // typed into a box on this page? Then never reload by ourselves
    document.addEventListener("input", function () { typed = true; }, true);

    let registration = null;
    navigator.serviceWorker.register("sw.js").then(function (reg) {
      registration = reg;
    }).catch(function () {
      // Couldn't start the offline helper: the app still works online.
    });

    // The version this page is running, from the helper's saved copy ("dragon-table-v59" → 59)
    let myVersion = 0;
    const versionOf = function (text) {
      const match = /dragon-table-v(\d+)/.exec(text || "");
      return match ? Number(match[1]) : 0;
    };
    const readMyVersion = function () {
      if (!window.caches) return Promise.resolve(0);
      return caches.keys().then(function (names) {
        return Math.max.apply(null, [0].concat(names.map(versionOf)));
      }).catch(function () { return 0; });
    };

    // The bar itself (only on the main page, added once the page has loaded)
    let bar = null;
    let barText = null;
    const say = function (text) { if (barText) barText.textContent = text; };
    const makeBar = function () {
      if (!mainPage || document.getElementById("updateBar")) return;
      bar = document.createElement("div");
      bar.id = "updateBar";
      bar.className = "update-bar";
      barText = document.createElement("span");
      const button = document.createElement("button");
      button.className = "small-button";
      button.textContent = "🔄 Check for updates";
      button.addEventListener("click", function () { checkNow(true); });
      bar.append(barText, button);
      document.body.append(bar);
      readMyVersion().then(function (v) {
        myVersion = v;
        say("📲 Dragon Table" + (v ? " v" + v : "") + " · ✅ Up to date · updates itself");
      });
    };

    // A new version has arrived: reload by ourselves if that's safe, otherwise ask
    let announced = false;
    const newVersionReady = function () {
      if (!mainPage || announced) return;
      announced = true;
      if (!livePage && !typed) {
        say("🔄 Updating to the newest version…");
        setTimeout(function () { location.reload(); }, 800);
        return;
      }
      say("✨ A new version is ready.");
      const note = document.createElement("div");
      note.id = "updateNote";
      note.className = "update-note";
      const button = document.createElement("button");
      button.className = "small-button";
      button.textContent = "✨ A new version of Dragon Table is ready: tap to update";
      button.addEventListener("click", function () { location.reload(); });
      const later = document.createElement("button");
      later.className = "small-button";
      later.textContent = "Later";
      later.addEventListener("click", function () { note.remove(); });
      note.append(button, later);
      document.body.append(note);
    };

    navigator.serviceWorker.addEventListener("controllerchange", function () {
      if (hadHelper) newVersionReady();
    });

    // Ask the website which version is newest. byHand: the person pressed the button.
    let checking = false;
    const checkNow = function (byHand) {
      if (checking || announced || !navigator.onLine) {
        if (byHand && !navigator.onLine) say("📴 No internet right now: it will check again when you're back online.");
        return;
      }
      checking = true;
      if (byHand) say("🔎 Checking for updates…");
      fetch("sw.js", { cache: "no-store" }).then(function (response) {
        return response.ok ? response.text() : "";
      }).then(function (text) {
        checking = false;
        const newest = versionOf(text);
        if (newest && myVersion && newest > myVersion) {
          say("⬇️ Getting version " + newest + "…");
          if (registration) registration.update().catch(function () { /* tries again later */ });
          else newVersionReady();
        } else if (byHand) {
          say("📲 Dragon Table" + (myVersion ? " v" + myVersion : "") + " · ✅ You have the newest version");
        }
      }).catch(function () {
        checking = false;
        if (byHand) say("⚠️ Couldn't reach the website. It will try again by itself.");
      });
    };

    const startChecking = function () {
      makeBar();
      readMyVersion().then(function (v) { myVersion = v; checkNow(false); });
      setInterval(function () { checkNow(false); }, 15 * 60 * 1000);   // every 15 minutes
      // Coming back to the app (iPad woken up, switched back from another app)
      document.addEventListener("visibilitychange", function () {
        if (document.visibilityState === "visible") checkNow(false);
      });
      window.addEventListener("online", function () { checkNow(false); });
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", startChecking);
    else startChecking();
  }

  const box = document.getElementById("installBox");   // only the home page has this
  if (!box) return;

  // Already opened as an installed app? Then there's nothing to offer.
  const installed = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  if (installed) return;

  const show = function (parts) {
    box.innerHTML = "";
    for (const part of parts) box.append(part);
    box.classList.remove("hidden");
  };
  const para = function (text, className) {
    const p = document.createElement("p");
    p.textContent = text;
    if (className) p.className = className;
    return p;
  };

  // Chrome, Edge and Android: the browser lets us show our own Install button.
  window.addEventListener("beforeinstallprompt", function (event) {
    event.preventDefault();   // don't show the browser's own banner; we'll ask with our button
    const button = document.createElement("button");
    button.textContent = "📲 Install Dragon Table as an app";
    button.addEventListener("click", function () {
      event.prompt();
      event.userChoice.then(function (choice) {
        if (choice.outcome === "accepted") box.classList.add("hidden");
      });
    });
    show([button, para("Get an app icon, full screen, and the dice, characters and maps work offline.", "hint")]);
  });

  // iPhone and iPad: Safari has no Install button, so explain the two taps.
  const isApple = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);   // iPads say they're Macs
  if (isApple) {
    show([
      para("📲 Put Dragon Table on your home screen:"),
      para("In Safari, tap the Share button (the square with an arrow pointing up), then tap \"Add to Home Screen\"."),
      para("Note: the home-screen app keeps its own saved characters, separate from Safari's.", "hint")
    ]);
  }
})();


// =====================================================================
// 👑 APP MASTER SHORTCUT: on a device unlocked with the App Master's code (am.html),
// every page's top menu gets a "👑 App Master" link. Nobody else sees it.
// =====================================================================
(function addAppMasterLink() {
  let unlocked = false;
  try { unlocked = localStorage.getItem("appMaster") === "unlocked"; } catch (error) { /* storage blocked */ }
  if (!unlocked) return;
  const nav = document.querySelector(".top-nav");
  if (!nav || nav.querySelector(".am-nav-link")) return;
  const link = document.createElement("a");
  link.href = "am.html";
  link.className = "am-nav-link";
  link.textContent = "👑 App Master";
  if (/am\.html$/.test(location.pathname)) link.classList.add("active");
  nav.append(link);
})();
