// =====================================================================
// ⏳ TURN TIMER: the bar in a fight that shows whose turn it is and how long is left.
// Used by the GM Screen (dm.html) and by every player's screen (join.html).
//
// The GM Screen owns the clock. It tells players "42 seconds left" only when something
// changes (a new turn, pause, more time). Each screen then counts down BY ITSELF from the
// moment it heard that. So we never compare the clocks of two devices, which can disagree.
//
// A clock is a small object:
//   total    how long the whole bar stands for (milliseconds: 1000 = one second)
//   left     how much was left at the moment we wrote it down
//   notedAt  when that moment was, on THIS device
//   paused   true = the time stands still
// =====================================================================
const TURN_ALMOST_UP = 10000;   // the last 10 seconds get a heads-up

function makeTurnClock(total, left, paused) {
  return { total: total, left: left, notedAt: Date.now(), paused: paused };
}

// How many milliseconds are left right now (never below 0)
function turnTimeLeft(clock) {
  if (clock.paused) return clock.left;
  const gone = Math.max(0, Date.now() - clock.notedAt);
  return Math.max(0, clock.left - gone);
}

// 75000 → "1:15"
function turnTimeText(milliseconds) {
  const seconds = Math.ceil(milliseconds / 1000);
  return Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
}

// Builds the bar inside "box" and gives back two functions: show(clock, whose) and hide().
// onTimeUp runs once when the time reaches zero. It only gives a nudge: no turn is ever skipped.
function createTurnBar(box, onTimeUp) {
  const words = document.createElement("div");
  words.className = "turn-timer-words";
  const who = document.createElement("strong");
  who.className = "turn-timer-who";
  const note = document.createElement("span");
  note.className = "turn-timer-note";
  note.setAttribute("role", "status");   // screen readers say this one, and only when it changes
  const time = document.createElement("span");
  time.className = "turn-timer-time";
  time.setAttribute("role", "timer");    // ...but don't read every single second out loud
  const track = document.createElement("div");
  track.className = "turn-timer-track";
  const fill = document.createElement("div");
  fill.className = "turn-timer-fill";
  track.append(fill);
  words.append(who, note, time);
  box.prepend(words, track);

  let clock = null;
  let ticking = null;    // the repeating timer that redraws the bar
  let hadTime = false;   // did we see time left? Then reaching zero is news.

  function draw() {
    const left = turnTimeLeft(clock);
    let look = "plenty", icon = "⏳", text = "";
    if (left <= 0) { look = "up"; icon = "⏰"; text = "Time's up! Finish when you're ready."; }
    else if (clock.paused) { look = "paused"; icon = "⏸️"; text = "Paused"; }
    else if (left <= TURN_ALMOST_UP) { look = "low"; icon = "⌛"; text = "Almost out of time"; }
    else if (left <= clock.total / 2) look = "half";

    box.dataset.look = look;   // style.css picks the color; the icon and words say the same thing
    time.textContent = icon + " " + turnTimeText(left);
    if (note.textContent !== text) note.textContent = text;
    fill.style.width = Math.min(100, left / clock.total * 100) + "%";

    if (left > 0) hadTime = true;
    else if (hadTime) { hadTime = false; onTimeUp(); }
  }

  function stopTicking() {
    clearInterval(ticking);
    ticking = null;
  }

  return {
    show: function (newClock, whose) {
      clock = newClock;
      who.textContent = whose;
      box.classList.remove("hidden");
      stopTicking();
      if (!clock.paused) ticking = setInterval(draw, 250);   // 4 times a second looks smooth enough
      draw();
    },
    hide: function () {
      stopTicking();
      clock = null;
      hadTime = false;
      box.classList.add("hidden");
    }
  };
}
