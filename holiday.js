// =====================================================================
// 🎉 HOLIDAY THEMES + SEASONAL ITEMS (loaded on every page by pwa.js)
//   * A thin strip at the top of each page names EVERY holiday happening now
//     (from many faiths and cultures), or the next one coming, plus the season.
//   * The page's button colors change to match the main holiday. Text colors
//     never change, so everything stays easy to read.
//   * "✖ Hide" turns it off (localStorage dtHolidayTheme = "off"). The home page
//     has a small button to turn it back on.
//   * Seasonal items: original magic items you can only claim while their holiday
//     or season is on (character.html shows them). Heroes keep them forever.
//
// MOVING HOLIDAYS: dates come from the table below, CHECKED against published
// interfaith calendars (Dec 2026). Never guess. Add the next year's dates each
// December. A holiday with no dates for a year simply doesn't show that year.
// Islamic dates depend on seeing the moon, so they can move by a day.
// Test any day with ?holidayDate=2027-03-22 on the address.
// =====================================================================
(function () {
  if (window.DragonHoliday) return;

  // [start, end] as "YYYY-MM-DD" (inclusive). Evening-start holidays use the first full day.
  const MOVING = {
    lunar:    { "2026": ["2026-02-17", "2026-02-17"], "2027": ["2027-02-06", "2027-02-06"] },
    eid:      { "2026": ["2026-03-20", "2026-03-20"], "2027": ["2027-03-10", "2027-03-10"] },
    holi:     { "2026": ["2026-03-04", "2026-03-04"], "2027": ["2027-03-22", "2027-03-22"] },
    easter:   { "2026": ["2026-04-05", "2026-04-05"], "2027": ["2027-03-28", "2027-03-28"] },
    passover: { "2026": ["2026-04-02", "2026-04-09"], "2027": ["2027-04-22", "2027-04-29"] },
    pascha:   { "2026": ["2026-04-12", "2026-04-12"], "2027": ["2027-05-02", "2027-05-02"] },
    adha:     { "2026": ["2026-05-27", "2026-05-27"], "2027": ["2027-05-16", "2027-05-16"] },
    newyearj: { "2026": ["2026-09-12", "2026-09-13"], "2027": ["2027-10-02", "2027-10-03"] },
    diwali:   { "2026": ["2026-11-08", "2026-11-08"], "2027": ["2027-10-29", "2027-10-29"] },
    hanukkah: { "2026": ["2026-12-05", "2026-12-12"], "2027": ["2027-12-25", "2028-01-01"] }
  };
  // Same day every year: [month, day, endMonth, endDay, (end falls next year)]
  const FIXED = {
    newyear:   [1, 1, 1, 1],
    nowruz:    [3, 20, 3, 20],
    halloween: [10, 31, 10, 31],
    muertos:   [11, 1, 11, 2],
    christmas: [12, 1, 1, 6, true],    // the whole Christmas season, to Twelfth Night
    kwanzaa:   [12, 26, 1, 1, true]
  };

  // accent / accent2 = button colors (light text sits on them, so they stay dark enough to read)
  const HOLIDAYS = {
    christmas: { name: "Christmas", emoji: "🎄", hi: "Merry Christmas!", soon: "Christmas is coming", accent: "#1f5c3a", accent2: "#a3262e", deco: "🎄 ⭐ 🎁 ❄️ 🔔", lead: 0 },
    kwanzaa:   { name: "Kwanzaa", emoji: "🕯️", hi: "Happy Kwanzaa!", soon: "Kwanzaa starts", accent: "#7a1f1f", accent2: "#1f5a2a", deco: "🕯️ 🌽 🧺 🌍", lead: 5 },
    newyear:   { name: "New Year", emoji: "🎆", hi: "Happy New Year!", soon: "The New Year is coming", accent: "#2b2350", accent2: "#5a3f8a", deco: "🎆 ✨ 🥳 🎉", lead: 4 },
    lunar:     { name: "Lunar New Year", emoji: "🏮", hi: "Happy Lunar New Year!", soon: "Lunar New Year is coming", accent: "#8f1c1c", accent2: "#b5541c", deco: "🏮 🧧 🐉 🎇", lead: 7, after: 14 },
    eid:       { name: "Eid al-Fitr", emoji: "🌙", hi: "Eid Mubarak!", soon: "Eid al-Fitr is coming", accent: "#1f5b5b", accent2: "#2f6f4a", deco: "🌙 ⭐ 🏮 🍬", lead: 5, after: 2 },
    holi:      { name: "Holi", emoji: "🌈", hi: "Happy Holi!", soon: "Holi is coming", accent: "#6a2a8a", accent2: "#b03a6a", deco: "🌈 🎨 💛 💚 💙", lead: 5, after: 1 },
    nowruz:    { name: "Nowruz", emoji: "🌱", hi: "Happy Nowruz!", soon: "Nowruz is coming", accent: "#2f6b2f", accent2: "#3f7a6a", deco: "🌱 🌷 🪺 🍎", lead: 5, after: 12 },
    easter:    { name: "Easter", emoji: "🐣", hi: "Happy Easter!", soon: "Easter is coming", accent: "#5b4a8a", accent2: "#4a7a5a", deco: "🐣 🥚 🌷 🐰", lead: 7, after: 1 },
    passover:  { name: "Passover", emoji: "🍷", hi: "Happy Passover! Chag Sameach!", soon: "Passover is coming", accent: "#3b4f7a", accent2: "#5a3b6a", deco: "🍷 🌿 🌸 ✨", lead: 5 },
    pascha:    { name: "Orthodox Easter", emoji: "🥚", hi: "Happy Pascha!", soon: "Orthodox Easter is coming", accent: "#8a2b2b", accent2: "#7a5a1a", deco: "🥚 🕯️ 🌸 🐑", lead: 5, after: 1 },
    adha:      { name: "Eid al-Adha", emoji: "🌙", hi: "Eid Mubarak!", soon: "Eid al-Adha is coming", accent: "#1f5b4a", accent2: "#6a5a1f", deco: "🌙 ⭐ 🤲 🍯", lead: 5, after: 3 },
    newyearj:  { name: "Rosh Hashanah", emoji: "🍎", hi: "Shanah Tovah! Happy New Year!", soon: "Rosh Hashanah is coming", accent: "#7a5a12", accent2: "#8a2b2b", deco: "🍎 🍯 🐝 ✨", lead: 5 },
    diwali:    { name: "Diwali", emoji: "🪔", hi: "Happy Diwali!", soon: "Diwali is coming", accent: "#8a4b0a", accent2: "#7a1f4a", deco: "🪔 ✨ 🎇 🌸", lead: 7, after: 4 },
    halloween: { name: "Halloween", emoji: "🎃", hi: "Happy Halloween!", soon: "Halloween is coming", accent: "#6b3410", accent2: "#4a2a6a", deco: "🎃 🦇 🍬 👻 🕸️", lead: 14 },
    muertos:   { name: "Day of the Dead", emoji: "🌼", hi: "Happy Day of the Dead!", soon: "The Day of the Dead is coming", accent: "#7a2a5a", accent2: "#8a5a0a", deco: "🌼 🕯️ 💀 🎶", lead: 0 },
    hanukkah:  { name: "Hanukkah", emoji: "🕎", hi: "Happy Hanukkah!", soon: "Hanukkah is coming", accent: "#1d3f8a", accent2: "#3a5f9a", deco: "🕎 ✨ 🍩 💙", lead: 5 }
  };
  const SEASONS = {
    winter: { name: "Winter", emoji: "❄️", accent: "#284a6b", accent2: "#3a5f7a", deco: "❄️ ⛄ 🧣" },
    spring: { name: "Spring", emoji: "🌷", accent: "#3c6b3a", accent2: "#6a4a7a", deco: "🌷 🐝 🌱" },
    summer: { name: "Summer", emoji: "☀️", accent: "#8a5a10", accent2: "#2f6b7a", deco: "☀️ 🌊 🍉" },
    autumn: { name: "Autumn", emoji: "🍂", accent: "#7a3d12", accent2: "#6b5a1a", deco: "🍂 🍁 🌰" }
  };

  // 🎁 Seasonal items: our own, original. Powers are small table rules (ask your GM).
  const ITEMS = {
    christmas: { name: "Evergreen Star Ornament", look: "A tiny glass star on a pine twig that never drops its needles.", powers: "Once a day, it glows with the Light spell. While you hold it, you and allies within 10 feet don't suffer from cold weather." },
    kwanzaa:   { name: "Basket of First Fruits", look: "A small woven basket that always holds one fresh piece of fruit.", powers: "Once a day, share its fruit with an ally: they regain 1d4 Hit Points and have Advantage on their next ability check made to help the group." },
    newyear:   { name: "Midnight Sparkler Wand", look: "A silver stick that crackles with harmless golden sparks.", powers: "Once a day, cast Dancing Lights from it. Anyone who sees the sparks smiles: Advantage on your next Persuasion check to make a new friend." },
    lunar:     { name: "Red Envelope of Good Fortune", look: "A bright red paper envelope with a golden dragon on it.", powers: "Once a day, after you or an ally roll a d20, open it to add 1d4 to the roll. It seals itself again at dawn." },
    eid:       { name: "Crescent Moon Sweets Tin", look: "A painted tin with a silver moon on the lid, full of honey sweets.", powers: "Once a day, share a sweet with up to 3 friends: each gains 1d4 Temporary Hit Points and feels welcome and happy." },
    holi:      { name: "Pouch of Rainbow Powder", look: "A cloth pouch of soft powders in every color.", powers: "Once a day, toss a handful into a 10-foot cube: everything inside is covered in bright colors, so hidden or invisible creatures there are easy to see until the end of your next turn." },
    nowruz:    { name: "Sprouting Spring Bowl", look: "A little clay bowl where green shoots grow overnight.", powers: "Once a day, cast Goodberry from it. Plants near it bloom, even in snow." },
    easter:    { name: "Painted Egg of Spring Morning", look: "A wooden egg painted with flowers that seem to move in the breeze.", powers: "Once a day, crack it open (it mends itself) to make a cheerful chick appear for 1 hour: it can fetch small things and chirps loudly if danger is near." },
    passover:  { name: "Traveller's Sandals of the Open Road", look: "Simple leather sandals, dusty from a long journey.", powers: "Your Speed increases by 5 feet. Once a day, you and your allies can take a Short Rest's worth of comfort from a quick 10-minute meal together." },
    pascha:    { name: "Red Dawn Egg", look: "A deep red egg that feels warm in your hand.", powers: "Once a day, tap it with an ally's: the one whose egg doesn't crack (roll a d20 each, highest wins) gains Heroic Inspiration." },
    adha:      { name: "Sharing Bowl of Plenty", look: "A wide brass bowl with a pattern of stars around the rim.", powers: "Once a day, it fills with enough food and water for 10 people for one day." },
    newyearj:  { name: "Honey Apple of a Sweet Year", look: "A golden apple that drips sweet honey but never runs out.", powers: "Once a day, take a bite to reroll one failed saving throw. You must use the new roll." },
    diwali:    { name: "Lamp of a Thousand Welcomes", look: "A small clay oil lamp with a flame that never blows out.", powers: "Its light fills a 20-foot radius. Once a day, it can push back darkness: magical darkness within its light ends." },
    halloween: { name: "Grinning Gourd Lantern", look: "A carved pumpkin lantern whose face changes its expression.", powers: "Once a day, cast Minor Illusion from it. While it's lit, you have Advantage on saving throws against being Frightened." },
    muertos:   { name: "Marigold Garland of Fond Memories", look: "A garland of bright orange marigolds that never wilt.", powers: "While you wear it, you can't be Frightened by Undead. Once a day, remember a loved one to gain Advantage on one Wisdom saving throw." },
    hanukkah:  { name: "Spinning Top of Lucky Light", look: "A little silver spinning top with four sides that glow blue.", powers: "Once a day, spin it before a d20 roll: roll a d4. On a 4, add 4 to the roll; on a 3, add 2; on a 2, add 1; on a 1, nothing, but it was fun." },
    winter:    { name: "Frostbloom Scarf", look: "A soft blue scarf with snowflakes that slowly drift across it.", powers: "You have Resistance to Cold damage, and you never slip on ice." },
    spring:    { name: "Seed Pouch of Sudden Blossoms", look: "A pouch of seeds that sprout the moment they touch soil.", powers: "Once a day, throw a seed to grow a 5-foot wall of thick flowers and vines that lasts 1 minute (it counts as Difficult Terrain)." },
    summer:    { name: "Firefly Jar", look: "A glass jar with a dozen friendly fireflies inside.", powers: "Open it to make Bright Light in a 10-foot radius. Once a day, the fireflies can fly to a spot you can see within 60 feet and light it up for 10 minutes." },
    autumn:    { name: "Whirling Leaf Cloak", look: "A cloak made of red and gold leaves that rustle softly.", powers: "Once a day, when you fall, leaves swirl around you and you float gently down (as Feather Fall). You have Advantage on Stealth checks in forests." }
  };

  // ---------- dates ----------
  const DAY = 86400000;
  function dayNum(s) { const p = s.split("-").map(Number); return Date.UTC(p[0], p[1] - 1, p[2]) / DAY; }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function todayStr() {
    const forced = new URLSearchParams(location.search).get("holidayDate");
    if (forced && /^\d{4}-\d{2}-\d{2}$/.test(forced)) return forced;
    const d = new Date();
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  }
  // Every [start, end] range for a holiday near this year
  function ranges(key, year) {
    const out = [];
    for (const y of [year - 1, year, year + 1]) {
      if (MOVING[key] && MOVING[key][y]) out.push({ start: dayNum(MOVING[key][y][0]), end: dayNum(MOVING[key][y][1]), year: y });
      const f = FIXED[key];
      if (f) out.push({ start: dayNum(y + "-" + pad(f[0]) + "-" + pad(f[1])), end: dayNum((f[4] ? y + 1 : y) + "-" + pad(f[2]) + "-" + pad(f[3])), year: y });
    }
    return out;
  }
  function seasonFor(s) {
    const md = Number(s.slice(5, 7)) * 100 + Number(s.slice(8, 10));
    if (md >= 1221 || md < 320) return "winter";
    if (md < 621) return "spring";
    if (md < 922) return "summer";
    return "autumn";
  }
  // What's on today? { now: [...], next, season, today }
  function status(dateStr) {
    const s = dateStr || todayStr();
    const t = dayNum(s);
    const year = Number(s.slice(0, 4));
    const now = [];
    let next = null;
    for (const key in HOLIDAYS) {
      const h = HOLIDAYS[key];
      for (const r of ranges(key, year)) {
        const open = r.start - h.lead, close = r.end + (h.after || 0);
        if (t >= open && t <= close) now.push({ key: key, h: h, started: open, during: t >= r.start, daysTo: r.start - t, year: r.year });
        else if (r.start > t && (!next || r.start - t < next.daysTo)) next = { key: key, h: h, daysTo: r.start - t };
      }
    }
    now.sort(function (a, b) { return a.started - b.started; });   // the one that has been going longest leads
    return { now: now, next: next, season: seasonFor(s), today: s };
  }

  // ---------- items ----------
  // Items you can claim today: one for each holiday on now (during it, not before), plus the season's.
  function claimable(dateStr) {
    const st = status(dateStr);
    const list = st.now.filter(function (n) { return n.during || n.daysTo <= 0; }).map(function (n) {
      return Object.assign({ key: n.key, from: n.h.emoji + " " + n.h.name + " " + n.year }, ITEMS[n.key]);
    });
    const sea = SEASONS[st.season];
    list.push(Object.assign({ key: st.season, from: sea.emoji + " " + sea.name + " " + st.today.slice(0, 4) }, ITEMS[st.season]));
    return list;
  }
  // The shape the character sheet uses for a special item
  function makeItem(entry) {
    return { name: entry.name, type: "Wondrous item", rarity: "Seasonal (" + entry.from + ")", source: "season", appearance: entry.look, powers: entry.powers };
  }

  // ---------- the strip ----------
  function isOff() { try { return localStorage.getItem("dtHolidayTheme") === "off"; } catch (e) { return false; } }
  function setOff(off) { try { if (off) localStorage.setItem("dtHolidayTheme", "off"); else localStorage.removeItem("dtHolidayTheme"); } catch (e) { /* this visit only */ } }
  function clearTheme() {
    const old = document.getElementById("holidayStrip");
    if (old) old.remove();
    document.documentElement.style.removeProperty("--accent");
    document.documentElement.style.removeProperty("--accent2");
    document.documentElement.classList.remove("holiday-on");
  }
  function make(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  function draw() {
    clearTheme();
    const home = /(^|\/)(index\.html)?$/.test(location.pathname);
    const onBtn = document.getElementById("holidayOnBtn");
    if (onBtn) onBtn.remove();
    if (isOff()) {
      if (home) {
        const b = make("button", "small-button plain-button holiday-on-btn", "🎉 Turn holiday themes back on");
        b.id = "holidayOnBtn";
        b.addEventListener("click", function () { setOff(false); draw(); });
        (document.querySelector("main") || document.body).append(b);
      }
      return;
    }
    const st = status();
    const lead = st.now[0];
    const look = lead ? lead.h : SEASONS[st.season];
    document.documentElement.style.setProperty("--accent", look.accent);
    document.documentElement.style.setProperty("--accent2", look.accent2);
    document.documentElement.classList.add("holiday-on");

    const strip = make("div", "holiday-strip");
    strip.id = "holidayStrip";
    strip.setAttribute("role", "note");
    strip.style.background = look.accent;
    strip.append(make("span", "holiday-deco", look.deco));
    const words = st.now.map(function (n) {
      if (n.during) return n.h.emoji + " " + n.h.hi;
      return n.h.emoji + " " + n.h.soon + (n.daysTo === 1 ? " tomorrow!" : " in " + n.daysTo + " days!");
    });
    if (!words.length) {
      const sea = SEASONS[st.season];
      words.push(sea.emoji + " Happy " + sea.name.toLowerCase() + "!");
      if (st.next) words.push("Next: " + st.next.h.emoji + " " + st.next.h.name + " in " + st.next.daysTo + (st.next.daysTo === 1 ? " day" : " days"));
    }
    strip.append(make("span", "holiday-words", words.join(" · ")));
    const hide = make("button", "holiday-hide", "✖ Hide");
    hide.setAttribute("aria-label", "Turn off the holiday theme");
    hide.addEventListener("click", function () { setOff(true); draw(); });
    strip.append(hide);
    document.body.prepend(strip);
  }

  window.DragonHoliday = { status: status, claimable: claimable, makeItem: makeItem, isOff: isOff, setOff: setOff, ITEMS: ITEMS };

  // Not inside the GM Screen's little page windows, and not in video mode pages that hide extras
  if (window.parent !== window) return;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", draw);
  else draw();
})();
