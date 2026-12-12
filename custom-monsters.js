// =====================================================================
// 👹 MY MONSTERS: monsters the GM built in the Monster Maker (monster-maker.html).
// They're kept in this browser ("gmCustomMonsters") and added to the monster list
// (MONSTERS from monsters.js), so the GM Screen, the Battle Map and the Battle
// Simulator can use them like any other monster. Load this right after monsters.js.
// =====================================================================
(function () {
  if (typeof MONSTERS === "undefined") return;
  let mine = [];
  try { mine = JSON.parse(localStorage.getItem("gmCustomMonsters") || "[]"); } catch (error) { mine = []; }
  if (!Array.isArray(mine)) return;
  for (const m of mine) {
    if (!m || typeof m.n !== "string" || !Array.isArray(m.atk) || !Array.isArray(m.abil)) continue;
    if (MONSTERS.some(function (x) { return x.n === m.n; })) continue;   // a book monster's name always wins
    m.custom = true;
    MONSTERS.push(m);
  }
})();
