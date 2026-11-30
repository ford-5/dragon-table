// =====================================================================
// "SEND FEEDBACK" LINK — added to the bottom of every page.
// It opens the feedback Google Form with the page's name already filled in.
// Until FEEDBACK_FORM.url is set, nothing is shown.
// =====================================================================
const FEEDBACK_FORM = {
  url: "https://docs.google.com/forms/d/e/1FAIpQLSc6mzEOC7KGhhMYi9wMsypieXHVu5UJA6Y-HbZ07Kzs-N1s1Q/viewform",
  pageField: "entry.1084252444"    // the form's "Which page?" question
};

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
  a.textContent = "💬 Send feedback: something broken, confusing, or a great idea?";
  p.append(a);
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
