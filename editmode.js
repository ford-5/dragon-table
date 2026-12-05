// =====================================================================
// EDIT MODE: change Dragon Table by pointing at it.
// Only appears when the app runs on your own computer with
//   ruby server.rb --edit
// (feedback.js asks the server, and loads this file only then).
//
//   - ONE click highlights a part of the page (nothing else happens).
//   - A DOUBLE click uses it as normal (press the button, open the link…).
//   - Type what you want changed in the Claude bar at the bottom.
//   - Undo puts the last change back; Publish puts your changes online.
// =====================================================================
(function editMode() {
  if (window.__editModeLoaded) return;
  window.__editModeLoaded = true;

  const STORE = "editModeOn";
  let on = true;
  try { on = sessionStorage.getItem(STORE) !== "off"; } catch (error) { /* private window */ }
  let selected = null;
  let bypass = false;     // true while a double-click is "replayed" as a normal click
  let busy = false;

  // ----- the look (kept in this file so the app's style.css stays untouched) -----
  const style = document.createElement("style");
  style.textContent = `
    #em-bar { position: fixed; left: 0; right: 0; bottom: 0; z-index: 2147483000; padding: 10px 12px calc(10px + env(safe-area-inset-bottom));
      background: rgba(22, 16, 12, 0.96); color: #f4e9d8; font: 15px/1.4 system-ui, -apple-system, sans-serif;
      border-top: 2px solid #d9a441; box-shadow: 0 -6px 24px rgba(0,0,0,0.35); }
    #em-bar * { box-sizing: border-box; font: inherit; }
    #em-bar .em-row { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; max-width: 1100px; margin: 0 auto; }
    #em-bar .em-row + .em-row { margin-top: 8px; }
    #em-bar input[type=text] { flex: 1; min-width: 180px; padding: 10px 12px; border-radius: 10px; border: 1px solid #6b5640;
      background: #2c2119; color: #fff; }
    #em-bar button { padding: 8px 12px; border-radius: 10px; border: 1px solid #6b5640; background: #3a2b20; color: #f4e9d8; cursor: pointer; }
    #em-bar button.em-go { background: #d9a441; color: #2b1d14; border-color: #d9a441; font-weight: 700; }
    #em-bar button:disabled { opacity: 0.5; cursor: wait; }
    #em-bar .em-chip { background: #3a2b20; border-radius: 999px; padding: 4px 10px; font-size: 13px; max-width: 46ch;
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    #em-bar .em-reply { font-size: 14px; color: #ffd98a; flex: 1; min-width: 200px; }
    #em-bar .em-title { font-weight: 800; color: #d9a441; }
    #em-bar.em-off .em-hide-off { display: none; }
    #em-hover, #em-pick { position: fixed; pointer-events: none; z-index: 2147482999; border-radius: 4px; display: none; }
    #em-hover { outline: 2px dashed rgba(217, 164, 65, 0.8); }
    #em-pick { outline: 3px solid #ff8a3d; background: rgba(255, 138, 61, 0.12); box-shadow: 0 0 0 4px rgba(255, 138, 61, 0.25); }
    body.em-on { padding-bottom: 140px !important; }
    @media (max-width: 600px) {
      #em-bar { padding: 6px 8px calc(6px + env(safe-area-inset-bottom)); font-size: 14px; }
      #em-bar .em-row { gap: 5px; }
      #em-bar .em-row + .em-row { margin-top: 5px; }
      #em-bar button { padding: 6px 8px; }
      #em-bar .em-chip { max-width: 100%; order: 9; flex-basis: 100%; }
      #em-bar input[type=text] { flex-basis: 100%; padding: 8px 10px; }
      #em-bar .em-title { display: none; }
    }
  `;
  document.head.append(style);

  // ----- the Claude bar -----
  const bar = document.createElement("div");
  bar.id = "em-bar";
  bar.innerHTML = `
    <div class="em-row">
      <span class="em-title">✏️ Edit mode</span>
      <button type="button" data-em="toggle"></button>
      <span class="em-chip em-hide-off" data-em="chip">Click anything to pick it</span>
      <button type="button" class="em-hide-off" data-em="parent" title="Pick the bigger box around it">⬆ Bigger</button>
      <button type="button" class="em-hide-off" data-em="clear" title="Pick nothing (whole page)">✖</button>
      <span class="em-reply" data-em="reply"></span>
    </div>
    <div class="em-row em-hide-off">
      <input type="text" data-em="wish" maxlength="2000" placeholder="Tell Claude what to change… (for example: make this button green)">
      <button type="button" class="em-go" data-em="send">✨ Change it</button>
      <button type="button" data-em="copy" title="Copy the request to paste into Claude Code">📋 Copy</button>
      <button type="button" data-em="undo">↩ Undo</button>
      <button type="button" data-em="publish">🚀 Publish</button>
    </div>`;
  const hover = document.createElement("div");
  hover.id = "em-hover";
  const pick = document.createElement("div");
  pick.id = "em-pick";
  document.body.append(bar, hover, pick);
  const part = function (name) { return bar.querySelector('[data-em="' + name + '"]'); };

  function say(text) { part("reply").textContent = text || ""; }

  function setOn(value) {
    on = value;
    try { sessionStorage.setItem(STORE, on ? "on" : "off"); } catch (error) { /* fine */ }
    bar.classList.toggle("em-off", !on);
    document.body.classList.toggle("em-on", on);
    part("toggle").textContent = on ? "Turn off" : "Turn on";
    if (!on) { choose(null); hover.style.display = "none"; }
  }

  // ----- describing the picked part, so Claude can find it in the code -----
  function describe(el) {
    const path = [];
    for (let node = el; node && node.nodeType === 1 && node !== document.body && path.length < 6; node = node.parentElement) {
      let bit = node.tagName.toLowerCase();
      if (node.id) bit += "#" + node.id;
      const classes = Array.from(node.classList).filter(function (c) { return !c.startsWith("em-"); }).slice(0, 3);
      if (classes.length) bit += "." + classes.join(".");
      path.unshift(bit);
      if (node.id) break;
    }
    let heading = "";
    for (let node = el; node && !heading; node = node.parentElement) {
      const h = node.querySelector && node.querySelector("h1, h2, h3, summary");
      if (h) heading = h.textContent.trim();
    }
    return {
      path: path.join(" > "),
      text: (el.innerText || el.value || el.getAttribute("aria-label") || "").trim().replace(/\s+/g, " ").slice(0, 600),
      heading: heading.slice(0, 200),
      html: el.outerHTML.slice(0, 4000)
    };
  }

  function label(el) {
    const text = (el.innerText || el.value || el.getAttribute("aria-label") || "").trim().replace(/\s+/g, " ");
    return "🎯 " + el.tagName.toLowerCase() + (text ? ": " + text.slice(0, 40) : "");
  }

  function place(box, el) {
    if (!el || !document.contains(el)) { box.style.display = "none"; return; }
    const r = el.getBoundingClientRect();
    box.style.display = "block";
    box.style.left = r.left - 2 + "px";
    box.style.top = r.top - 2 + "px";
    box.style.width = r.width + 4 + "px";
    box.style.height = r.height + 4 + "px";
  }

  function choose(el) {
    selected = el;
    part("chip").textContent = el ? label(el) : "Click anything to pick it (or nothing = the whole page)";
    place(pick, el);
    if (el) part("wish").focus({ preventScroll: true });
  }

  const inBar = function (target) { return bar.contains(target); };

  // ----- clicks: one click picks, a double click does the normal thing -----
  document.addEventListener("click", function (event) {
    if (!on || bypass || inBar(event.target)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    choose(event.target);
  }, true);

  document.addEventListener("dblclick", function (event) {
    if (!on || inBar(event.target)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    const target = event.target;
    bypass = true;
    try {
      if (target.focus) target.focus();
      target.click();   // the normal click, let through this once
    } finally {
      bypass = false;
    }
  }, true);

  // Pressing on a form field would normally put the cursor in it: wait for the double click.
  document.addEventListener("mousedown", function (event) {
    if (!on || bypass || inBar(event.target)) return;
    if (event.detail < 2 && event.target.matches && event.target.matches("input, textarea, select")) event.preventDefault();
  }, true);

  document.addEventListener("mousemove", function (event) {
    if (!on || inBar(event.target)) { hover.style.display = "none"; return; }
    place(hover, event.target);
  }, true);
  window.addEventListener("scroll", function () { place(pick, selected); hover.style.display = "none"; }, true);
  window.addEventListener("resize", function () { place(pick, selected); });
  document.addEventListener("keydown", function (event) {
    if (on && event.key === "Escape") choose(null);
  });

  // ----- talking to the server -----
  async function post(path, body) {
    const response = await fetch(path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body || {}) });
    let data = {};
    try { data = await response.json(); } catch (error) { data = {}; }
    if (!response.ok) throw new Error(data.error || "Something went wrong (" + response.status + ").");
    return data;
  }

  function setBusy(value) {
    busy = value;
    for (const name of ["send", "undo", "publish"]) part(name).disabled = value;
  }

  function pageName() { return location.pathname.split("/").pop() || "index.html"; }

  function requestText() {
    const wish = part("wish").value.trim();
    let text = "Edit mode request on " + pageName() + ":\n" + wish + "\n";
    if (selected) {
      const d = describe(selected);
      text += "\nThe part I clicked: " + d.path + "\nIts text: " + d.text + "\nNearest heading: " + d.heading + "\nIts HTML:\n" + d.html.slice(0, 1500);
    }
    return text;
  }

  // After a change, reload and come back to the same spot, with the reply showing.
  function reloadWith(message) {
    try {
      sessionStorage.setItem("editModeReply", message);
      sessionStorage.setItem("editModeScroll", String(window.scrollY));
    } catch (error) { /* fine */ }
    location.reload();
  }

  part("send").addEventListener("click", async function () {
    const wish = part("wish").value.trim();
    if (!wish || busy) { if (!wish) say("Type what you want changed first."); return; }
    setBusy(true);
    say("✨ Claude is working on it… (this can take a minute)");
    try {
      const data = await post("/api/edit", { page: pageName(), selection: selected ? describe(selected) : null, request: wish });
      part("wish").value = "";
      if (data.changed && data.changed.length) reloadWith("✅ " + data.reply);
      else say("💬 " + data.reply);
    } catch (error) {
      say("⚠️ " + error.message);
    } finally {
      setBusy(false);
    }
  });

  part("wish").addEventListener("keydown", function (event) {
    if (event.key === "Enter") part("send").click();
  });

  part("copy").addEventListener("click", async function () {
    if (!part("wish").value.trim()) { say("Type what you want changed first."); return; }
    try {
      await navigator.clipboard.writeText(requestText());
      say("📋 Copied. Paste it into Claude Code.");
    } catch (error) {
      say("⚠️ This browser wouldn't copy. Select the text in the box and copy it yourself.");
    }
  });

  part("undo").addEventListener("click", async function () {
    if (busy) return;
    setBusy(true);
    try { reloadWith("↩ " + (await post("/api/edit-undo")).reply); }
    catch (error) { say("⚠️ " + error.message); }
    finally { setBusy(false); }
  });

  part("publish").addEventListener("click", async function () {
    if (busy) return;
    if (!confirm("Put all your changes on the live website for everyone?")) return;
    setBusy(true);
    say("🚀 Publishing…");
    try { say("✅ " + (await post("/api/edit-publish", { note: part("wish").value })).reply); }
    catch (error) { say("⚠️ " + error.message); }
    finally { setBusy(false); }
  });

  part("toggle").addEventListener("click", function () { setOn(!on); });
  part("parent").addEventListener("click", function () {
    if (selected && selected.parentElement && selected.parentElement !== document.body) choose(selected.parentElement);
  });
  part("clear").addEventListener("click", function () { choose(null); });

  // ----- start -----
  setOn(on);
  choose(null);
  try {
    const reply = sessionStorage.getItem("editModeReply");
    const scroll = Number(sessionStorage.getItem("editModeScroll"));
    sessionStorage.removeItem("editModeReply");
    sessionStorage.removeItem("editModeScroll");
    if (reply) say(reply);
    if (scroll) setTimeout(function () { window.scrollTo(0, scroll); }, 300);
  } catch (error) { /* fine */ }
})();
