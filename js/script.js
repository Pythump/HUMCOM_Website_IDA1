/* Fresh Plate: small helpers shared by all pages (menu button, recipe search filter, meal planner). */
(function () {
  "use strict";

  /* Pages live in /pages/, the home page in the root: pick the right path to images */
  var base = /\/pages\//.test(location.pathname) ? "../" : "";

  /* ---------- Real photos: if assets/photos/<name>.jpg exists, it replaces the illustration ---------- */
  document.querySelectorAll("img[data-photo]").forEach(function (img) {
    var src = base + "images/photos/" + img.dataset.photo + ".jpg";
    var test = new Image();
    test.onload = function () { img.src = src; img.classList.add("is-photo"); };
    test.src = src;
  });

  /* ---------- Mobile menu ---------- */
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  if (header && toggle) {
    var setOpen = function (open) {
      header.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    };
    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });
    document.addEventListener("click", function (e) {
      if (!header.contains(e.target)) setOpen(false);
    });
    window.matchMedia("(min-width: 1041px)").addEventListener("change", function () { setOpen(false); });
  }

  /* ---------- Recipe search filter (search.html?q=...) ---------- */
  var results = document.querySelector(".results");
  if (results) {
    var q = (new URLSearchParams(location.search).get("q") || "").trim().toLowerCase();
    var box = document.querySelector('.site-header input[name="q"]');
    if (box && q) box.value = q;
    var cards = results.querySelectorAll(".result-card");
    var count = document.getElementById("result-count");
    var none = document.getElementById("no-results");
    var chips = document.querySelectorAll(".filter-bar .chip");
    var kind = "all";
    var render = function () {
      var shown = 0;
      cards.forEach(function (card) {
        var tagEl = card.querySelector(".tag");
        var tag = tagEl ? tagEl.textContent.trim() : "";
        var match = (!q || card.textContent.toLowerCase().indexOf(q) !== -1) && (kind === "all" || tag === kind);
        card.hidden = !match;
        if (match) shown++;
      });
      if (count) count.textContent = "Showing " + shown + " of " + cards.length + " recipes" + (q ? " for \u201c" + q + "\u201d" : "") + (kind !== "all" ? " in " + kind : "");
      if (none) none.hidden = shown !== 0;
    };
    chips.forEach(function (c) {
      c.addEventListener("click", function () {
        kind = c.dataset.filter;
        chips.forEach(function (o) { o.setAttribute("aria-pressed", o === c ? "true" : "false"); });
        render();
      });
    });
    render();
  }

  /* ---------- Print button on recipe pages ---------- */
  var actions = document.querySelector(".recipe-layout .recipe-actions");
  if (actions) {
    var pb = document.createElement("button");
    pb.type = "button"; pb.className = "btn btn-outline"; pb.textContent = "Print recipe";
    pb.addEventListener("click", function () { window.print(); });
    actions.appendChild(pb);
  }


  /* ---------- Contextual help panel ---------- */
  var helpBtn = document.querySelector(".help-btn");
  var panel = document.getElementById("help-panel");
  if (helpBtn && panel) {
    var closeHelp = function (returnFocus) {
      panel.hidden = true;
      helpBtn.setAttribute("aria-expanded", "false");
      if (returnFocus) helpBtn.focus();
    };
    helpBtn.addEventListener("click", function () {
      if (panel.hidden) {
        panel.hidden = false;
        helpBtn.setAttribute("aria-expanded", "true");
        panel.querySelector(".help-close").focus();
      } else { closeHelp(true); }
    });
    panel.querySelector(".help-close").addEventListener("click", function () { closeHelp(true); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !panel.hidden) closeHelp(true); });
  }

  /* ---------- Contact form: specific messages beside each field ---------- */
  /* Without JavaScript the browser's own validation (required, type, minlength, pattern) still works. */
  var form = document.getElementById("contact-form");
  if (form) {
    form.noValidate = true;
    var rules = {
      fullname: function (el) { return el.value.trim().length < 2 ? "Enter your full name (at least 2 letters)." : ""; },
      email: function (el) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim()) ? "" : "Enter an email like juan@school.edu."; },
      phone: function (el) { return !el.value.trim() || /^[0-9+\- ]{7,15}$/.test(el.value.trim()) ? "" : "Use only numbers, spaces, + or - (7 to 15 characters)."; },
      topic: function (el) { return el.value ? "" : "Choose what your message is about."; },
      message: function (el) { var n = el.value.trim().length; return n < 10 ? "Write at least 10 characters so we can help. You have " + n + "." : ""; },
      consent: function (el) { return el.checked ? "" : "Tick the box to show you understand the form sends nothing."; }
    };
    var check = function (id) {
      var input = document.getElementById(id), msg = document.getElementById(id + "-msg");
      var text = rules[id](input);
      msg.textContent = text;
      input.setAttribute("aria-invalid", text ? "true" : "false");
      return !text;
    };
    Object.keys(rules).forEach(function (id) {
      var el = document.getElementById(id);
      el.addEventListener("blur", function () { check(id); });
      el.addEventListener("input", function () { if (el.getAttribute("aria-invalid") === "true") check(id); });
      el.addEventListener("change", function () { if (el.getAttribute("aria-invalid") === "true") check(id); });
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true, first = null;
      Object.keys(rules).forEach(function (id) { if (!check(id)) { ok = false; first = first || document.getElementById(id); } });
      var done = document.getElementById("form-success");
      if (!ok) { done.hidden = true; first.focus(); return; }
      done.textContent = "Thank you, " + document.getElementById("fullname").value.trim() + ". This demo form does not send messages, so please use the contact details on the Help page to reach the site owner.";
      done.hidden = false;
      form.reset();
      Object.keys(rules).forEach(function (id) { document.getElementById(id).removeAttribute("aria-invalid"); });
    });
  }

  /* ---------- Meal planner ---------- */
  var table = document.getElementById("planner");
  var dataEl = document.getElementById("dish-data");
  if (!table || !dataEl) return;

  var dishes = JSON.parse(dataEl.textContent);
  var defaults = JSON.parse(document.getElementById("default-plan").textContent);
  var MEALS = ["breakfast", "lunch", "dinner", "snack"];
  var LABEL = { breakfast: "Breakfast", lunch: "Lunch", dinner: "Dinner", snack: "Snack" };
  var KEY = "freshplate-plan-v1";
  var peso = function (n) { return "₱" + n; };
  var selects = table.querySelectorAll(".dish-select");
  var activeDay = "Monday";
  var sorted = false;
  var status = document.getElementById("plan-status");
  var hint = document.getElementById("planner-hint");
  try { if (localStorage.getItem("freshplate-hint-dismissed") === "1") hint.hidden = true; } catch (e) { /* ignore */ }
  hint.querySelector(".hint-close").addEventListener("click", function () {
    hint.hidden = true;
    try { localStorage.setItem("freshplate-hint-dismissed", "1"); } catch (e) { /* ignore */ }
    document.getElementById("shuffle-plan").focus();
  });

  function rowOf(day) { return table.querySelector('tbody tr[data-day="' + day + '"]'); }
  function pickOf(day, meal) { return rowOf(day).querySelector('select[data-meal="' + meal + '"]').value; }

  function save() {
    try {
      var plan = {};
      selects.forEach(function (s) { (plan[s.dataset.day] = plan[s.dataset.day] || {})[s.dataset.meal] = s.value; });
      localStorage.setItem(KEY, JSON.stringify(plan));
    } catch (e) { /* storage unavailable: the planner still works */ }
  }

  function load() {
    try {
      var plan = JSON.parse(localStorage.getItem(KEY) || "null");
      if (!plan) return;
      selects.forEach(function (s) {
        var v = plan[s.dataset.day] && plan[s.dataset.day][s.dataset.meal];
        if (v && dishes[v] && dishes[v].meal === s.dataset.meal) s.value = v;
      });
    } catch (e) { /* ignore */ }
  }

  function renderPreview() {
    var box = document.getElementById("day-preview");
    if (!box) return;
    box.innerHTML = "";
    MEALS.forEach(function (m) {
      var d = dishes[pickOf(activeDay, m)];
      var card = document.createElement("article");
      card.className = "dish-card";
      var img = document.createElement("img");
      img.src = base + "images/" + d.img; img.alt = ""; img.width = 400; img.height = 300;
      if (d.photo) { (function (el, name) { var t = new Image(); var u = base + "images/photos/" + name + ".jpg"; t.onload = function () { el.src = u; }; t.src = u; })(img, d.photo); }
      var body = document.createElement("div");
      body.className = "dish-body";
      var tag = document.createElement("span"); tag.className = "tag"; tag.textContent = LABEL[m];
      var h = document.createElement("h3"); h.textContent = d.name;
      var p = document.createElement("p"); p.textContent = peso(d.cost);
      body.append(tag, h, p);
      card.append(img, body);
      box.appendChild(card);
    });
    document.querySelectorAll(".day-bar").forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.day === activeDay ? "true" : "false");
    });
    var heading = document.getElementById("day-heading");
    if (heading) heading.textContent = "Dishes for " + activeDay;
    table.querySelectorAll("tbody tr").forEach(function (tr) { tr.classList.toggle("is-active", tr.dataset.day === activeDay); });
  }

  function updateChart(costs) {
    var days = Object.keys(costs), vals = days.map(function (d) { return costs[d]; });
    var max = Math.max.apply(null, vals), min = Math.min.apply(null, vals);
    var order = days.slice();
    if (sorted) order.sort(function (a, b) { return costs[b] - costs[a]; });
    document.querySelectorAll(".day-bar").forEach(function (bar) {
      var d = bar.dataset.day, c = costs[d];
      var level = max === min ? 3 : 1 + Math.round(4 * (c - min) / (max - min));
      var fill = bar.querySelector(".bar-fill");
      var pct = Math.max(5, Math.min(100, Math.round(c / max * 20) * 5));
      fill.className = "bar-fill s" + level + " h" + pct;
      bar.querySelector(".bar-value").textContent = peso(c);
      bar.setAttribute("aria-label", d + ", " + c + " pesos. Show dishes.");
      bar.dataset.tip = d + ": " + peso(c);
      bar.style.order = order.indexOf(d);
    });
  }

  function recalc() {
    var total = 0, costs = {};
    table.querySelectorAll("tbody tr").forEach(function (tr) {
      var day = 0;
      tr.querySelectorAll(".dish-select").forEach(function (s) { day += dishes[s.value].cost; });
      tr.querySelector("[data-day-cost]").textContent = peso(day);
      costs[tr.dataset.day] = day;
      total += day;
    });
    document.getElementById("week-total").textContent = peso(total);
    updateChart(costs);
    renderPreview();
  }

  function applyPlan(fn) {
    selects.forEach(function (s) { s.value = fn(s.dataset.day, s.dataset.meal); });
    recalc(); save();
  }

  selects.forEach(function (s) {
    s.addEventListener("change", function () {
      activeDay = s.dataset.day; recalc(); save();
      status.textContent = s.dataset.day + " " + s.dataset.meal + ": " + dishes[s.value].name + ". Weekly total " + document.getElementById("week-total").textContent + ".";
    });
    s.addEventListener("focus", function () { if (activeDay !== s.dataset.day) { activeDay = s.dataset.day; renderPreview(); } });
  });
  document.querySelectorAll(".day-bar").forEach(function (b) {
    b.addEventListener("click", function () { activeDay = b.dataset.day; renderPreview(); });
  });
  var sortBtn = document.getElementById("sort-bars");
  sortBtn.addEventListener("click", function () {
    sorted = !sorted;
    sortBtn.setAttribute("aria-pressed", sorted ? "true" : "false");
    sortBtn.textContent = sorted ? "Show in week order" : "Sort by cost";
    recalc();
  });
  document.getElementById("reset-plan").addEventListener("click", function () {
    applyPlan(function (day, meal) { return defaults[day][MEALS.indexOf(meal)]; });
    status.textContent = "Back to the sample week. Weekly total " + document.getElementById("week-total").textContent + ".";
  });
  document.getElementById("shuffle-plan").addEventListener("click", function () {
    applyPlan(function (day, meal) {
      var ids = Object.keys(dishes).filter(function (k) { return dishes[k].meal === meal; });
      return ids[Math.floor(Math.random() * ids.length)];
    });
    status.textContent = "Week shuffled. Weekly total " + document.getElementById("week-total").textContent + ".";
  });

  load();
  recalc();
})();
