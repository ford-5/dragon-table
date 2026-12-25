// =====================================================================
// BOOKS ON THE EDGES (the player's screen and Solo Adventures; the GM Screen has its own).
// Puts book spines in two edge columns. Clicking one opens the book (book.html) over the
// page; its "📚 Put it back" button closes it again.
//   addBookEdges(leftElement, rightElement, [left book keys], [right book keys])
// =====================================================================
const BOOK_SPINES = {
  rules:    { title: "📕 The Rules",         color: "#7a2a2a" },
  spells:   { title: "📗 Spellbook",         color: "#2f5e34" },
  monsters: { title: "📘 Bestiary",          color: "#1f3550" },
  items:    { title: "📙 Magic Items",       color: "#8a5a12" },
  gear:     { title: "📒 Weapons & Armor",   color: "#5a4630" },
  heroes:   { title: "📓 Classes",           color: "#34244a" }
};

let bookOverlay = null;   // the open book, if any

function openBookOverlay(key) {
  closeBookOverlay();
  bookOverlay = document.createElement("div");
  bookOverlay.className = "book-overlay";
  const frame = document.createElement("iframe");
  frame.title = BOOK_SPINES[key] ? BOOK_SPINES[key].title : "Book";
  frame.src = "book.html?embed=1#" + key;
  bookOverlay.append(frame);
  // Clicking the dark space around the book also puts it back
  bookOverlay.addEventListener("click", function (event) {
    if (event.target === bookOverlay) closeBookOverlay();
  });
  document.body.append(bookOverlay);
  document.body.classList.add("book-open");
}

function closeBookOverlay() {
  if (bookOverlay) bookOverlay.remove();
  bookOverlay = null;
  document.body.classList.remove("book-open");
  for (const spine of document.querySelectorAll(".book-edge .book-spine")) spine.classList.remove("out");
}

// book.html's "📚 Put it back" (only from our own pages)
window.addEventListener("message", function (event) {
  if (event.origin === location.origin && event.data && event.data.type === "closeBook") closeBookOverlay();
});
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && bookOverlay) closeBookOverlay();
});

function addBookEdges(left, right, leftKeys, rightKeys) {
  const fill = function (edge, keys) {
    if (!edge) return;
    edge.innerHTML = "";
    for (const key of keys) {
      const info = BOOK_SPINES[key];
      if (!info) continue;
      const spine = document.createElement("button");
      spine.className = "book-spine";
      spine.style.backgroundColor = info.color;
      spine.textContent = info.title;
      spine.title = "Pull out " + info.title.replace(/^\S+\s/, "");
      spine.addEventListener("click", function () {
        const wasOpen = spine.classList.contains("out");
        closeBookOverlay();
        if (wasOpen) return;   // click the same book again to put it back
        openBookOverlay(key);
        spine.classList.add("out");
      });
      edge.append(spine);
    }
  };
  fill(left, leftKeys);
  fill(right, rightKeys);
}

// 📚 FEWER BOOKS (the player's screen): only the books this hero needs on the edge (The Rules, and the
// Spellbook for spellcasters), plus one "📚 More books" spine that opens a little list of the others.
function addCompactBooks(left, right, needKeys, allKeys) {
  addBookEdges(left, null, needKeys, []);
  if (!right) return;
  right.innerHTML = "";
  const rest = allKeys.filter(function (k) { return !needKeys.includes(k) && BOOK_SPINES[k]; });
  if (!rest.length) return;
  const spine = document.createElement("button");
  spine.className = "book-spine more-books-spine";
  spine.textContent = "📚 More books";
  spine.title = "The other books";
  spine.setAttribute("aria-expanded", "false");
  const menu = document.createElement("div");
  menu.className = "more-books-menu hidden";
  for (const key of rest) {
    const pick = document.createElement("button");
    pick.className = "small-button";
    pick.style.borderLeft = "6px solid " + BOOK_SPINES[key].color;
    pick.textContent = BOOK_SPINES[key].title;
    pick.addEventListener("click", function () {
      menu.classList.add("hidden");
      spine.setAttribute("aria-expanded", "false");
      openBookOverlay(key);
    });
    menu.append(pick);
  }
  spine.addEventListener("click", function () {
    const show = menu.classList.contains("hidden");
    menu.classList.toggle("hidden", !show);
    spine.setAttribute("aria-expanded", String(show));
    // On a wide screen the spine stands in a thin column: open the list beside it
    const box = spine.getBoundingClientRect();
    const beside = show && box.height > box.width * 1.5;
    menu.classList.toggle("beside", beside);
    if (beside) {
      // next to the spine, but always fully on the screen
      const width = menu.offsetWidth, height = menu.offsetHeight;
      menu.style.left = Math.max(8, Math.min(box.left - width - 6, innerWidth - width - 8)) + "px";
      menu.style.top = Math.max(8, Math.min(box.top, innerHeight - height - 8)) + "px";
    } else { menu.style.top = ""; menu.style.left = ""; }
  });
  right.append(spine, menu);
  // Scrolling or clicking elsewhere closes it
  const close = function () { menu.classList.add("hidden"); spine.setAttribute("aria-expanded", "false"); };
  addEventListener("scroll", function () { if (menu.classList.contains("beside")) close(); }, { passive: true });
  document.addEventListener("click", function (event) { if (!right.contains(event.target)) close(); });
}
