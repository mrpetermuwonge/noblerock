/**
 * Live price estimator + multi-item quote.  Prices come from pricing.js.
 */
(function () {
  "use strict";
  const P = window.NR_PRICING;
  const form = document.getElementById("quote-form");
  if (!P || !form) return;

  const $ = (id) => document.getElementById(id);
  const itemSel = $("q-item"), fields = $("q-fields"), matSel = $("q-material"), finSel = $("q-finish");
  const matRow = $("q-material-row"), finCol = $("q-finish-col"), extrasBox = $("q-extras");
  const install = $("q-install"), delivery = $("q-delivery");
  const live = $("q-live-total"), list = $("q-list"), empty = $("q-empty");
  const totalBox = $("q-total-box"), totalEl = $("q-total"), send = $("q-send"), clearBtn = $("q-clear");
  const note = $("price-note"), guide = $("price-guide");

  const money = (n) => P.currency + " " + Math.round(n).toLocaleString("en-US");
  const round = (n) => Math.round(n / P.roundTo) * P.roundTo;
  const num = (v) => { const n = parseFloat(v); return isFinite(n) && n > 0 ? n : 0; };
  const byKey = (k) => P.items.find((i) => i.key === k);
  let cart = [];

  /* banner + title */
  if (P.placeholder) {
    note.textContent = "Sample prices: the rates in this estimator are placeholders while Noble Rock finalises its price list. Please confirm the final price with us.";
    note.classList.add("show");
  }

  /* item dropdown, grouped */
  P.items.forEach((it) => {
    const o = document.createElement("option");
    o.value = it.key; o.textContent = it.name; itemSel.appendChild(o);
  });
  Object.keys(P.materials).forEach((k) => matSel.add(new Option(P.materials[k].label, k)));
  Object.keys(P.finishes).forEach((k) => finSel.add(new Option(P.finishes[k].label, k)));

  const field = (id, label, value, step, min) =>
    '<div class="col-6 col-sm-4"><label for="' + id + '">' + label + '</label>' +
    '<input type="number" id="' + id + '" class="form-control" value="' + value + '" min="' + (min || 0) + '" step="' + step + '" inputmode="decimal"></div>';

  function buildFields() {
    const it = byKey(itemSel.value), d = it.defaults || {};
    let h = "";
    if (it.mode === "area") {
      const l = it.areaLabels || ["Width (m)", "Height (m)"];
      h = field("f-w", l[0], d.w, 0.1, 0.1) + field("f-h", l[1], d.h, 0.1, 0.1) + field("f-q", "How many?", 1, 1, 1);
    } else if (it.mode === "length") {
      h = field("f-l", "Length (m)", d.l, 0.5, 0.5);
    } else if (it.mode === "each") {
      h = field("f-q", "Number of " + it.unitLabel, d.q, 1, 1);
    } else if (it.mode === "options") {
      h = '<div class="col-8"><label for="f-opt">Size / type</label><select id="f-opt" class="form-select">' +
        it.options.map((o, i) => '<option value="' + i + '">' + o.label + "</option>").join("") +
        "</select></div>" + field("f-q", "How many?", 1, 1, 1).replace("col-6 col-sm-4", "col-4");
    } else {
      h = '<div class="col-12"><p class="q-custom">Tell us what you have in mind and we will quote it. Add it to your quote and send it on WhatsApp, with photos if you have them.</p>' +
        '<label for="f-desc">Describe it</label><input type="text" id="f-desc" class="form-control" placeholder="e.g. spiral stairs, 3 m high"></div>';
    }
    fields.innerHTML = '<div class="row g-3">' + h + "</div>";
    matRow.hidden = !(it.materials || it.finish);
    matSel.parentElement.hidden = !it.materials;
    finCol.hidden = !it.finish;
    matSel.value = "mild"; finSel.value = "standard";
    extrasBox.innerHTML = (it.extras || []).map((e) =>
      '<label><input type="checkbox" data-extra="' + e.id + '"> ' + e.label + " (+" + money(e.price) + ")</label>").join("");
    const priced = it.mode !== "quote";
    install.parentElement.hidden = !priced; delivery.parentElement.hidden = !priced;
    update();
  }

  /* estimate for the form's current values; returns null for custom items */
  function estimate() {
    const it = byKey(itemSel.value);
    if (it.mode === "quote") return { it, custom: true, detail: ($("f-desc") && $("f-desc").value.trim()) || "Custom item" };
    const q = num(($("f-q") || {}).value) || 1;
    let unit, detail;
    if (it.mode === "area") {
      const w = num($("f-w").value), h = num($("f-h").value);
      if (!w || !h) return null;
      unit = Math.max(it.min || 0, it.rate * w * h);
      detail = w + " x " + h + " m" + (q > 1 ? ", " + q + " pcs" : "");
    } else if (it.mode === "length") {
      const l = num($("f-l").value); if (!l) return null;
      unit = Math.max(it.min || 0, it.rate * l); detail = l + " m"; 
    } else if (it.mode === "each") {
      unit = it.rate; detail = q + " " + it.unitLabel;
      const mult = (it.materials ? P.materials[matSel.value].mult : 1) * (it.finish ? P.finishes[finSel.value].mult : 1);
      return finish(it, unit * q * mult, 1, detail);
    } else {
      const o = it.options[$("f-opt").value]; unit = o.price; detail = o.label + (q > 1 ? " x " + q : "");
    }
    const mult = (it.materials ? P.materials[matSel.value].mult : 1) * (it.finish ? P.finishes[finSel.value].mult : 1);
    return finish(it, unit * mult, q, detail);
  }
  function finish(it, base, q, detail) {
    if (it.mode !== "each") base *= q;
    let extras = 0, names = [];
    (it.extras || []).forEach((e) => {
      const box = extrasBox.querySelector('[data-extra="' + e.id + '"]');
      if (box && box.checked) { extras += e.price * q; names.push(e.label); }
    });
    let total = base + extras;
    if (install.checked) { total += (base) * P.installPct; names.push("installation"); }
    if (delivery.checked) { total += P.deliveryFlat; names.push("delivery"); }
    const mid = total;
    if (it.materials && matSel.value !== "mild") detail += ", " + P.materials[matSel.value].label.toLowerCase();
    if (it.finish && finSel.value !== "standard") detail += ", " + P.finishes[finSel.value].label.toLowerCase();
    if (names.length) detail += " + " + names.join(", ");
    return { it, low: round(mid * (1 - P.rangePct)), high: round(mid * (1 + P.rangePct)), detail };
  }

  function update() {
    const e = estimate();
    live.textContent = !e ? "—" : e.custom ? "Quoted on request" : money(e.low) + " – " + money(e.high);
  }

  function render() {
    list.innerHTML = "";
    cart.forEach((l, i) => {
      const li = document.createElement("li");
      li.innerHTML = '<div><strong></strong><small></small></div><span></span><button type="button" aria-label="Remove"><i class="bi bi-trash" aria-hidden="true"></i></button>';
      li.querySelector("strong").textContent = l.it.name;
      li.querySelector("small").textContent = l.detail;
      li.querySelector("span").textContent = l.custom ? "On request" : money(l.low) + " – " + money(l.high);
      li.querySelector("button").addEventListener("click", () => { cart.splice(i, 1); render(); });
      list.appendChild(li);
    });
    const priced = cart.filter((l) => !l.custom);
    empty.hidden = cart.length > 0;
    totalBox.hidden = cart.length === 0; clearBtn.hidden = cart.length === 0;
    const low = priced.reduce((s, l) => s + l.low, 0), high = priced.reduce((s, l) => s + l.high, 0);
    totalEl.textContent = priced.length ? money(low) + " – " + money(high) : "Quoted on request";
    const lines = cart.map((l, i) => (i + 1) + ". " + l.it.name + " (" + l.detail + ") - " + (l.custom ? "to be quoted" : money(l.low) + " to " + money(l.high)));
    const msg = "Hello Noble Rock, I would like a quote for:\n" + lines.join("\n") +
      (priced.length ? "\nEstimated total: " + money(low) + " to " + money(high) : "") + "\n(From the website estimator)";
    send.href = "https://wa.me/256771836526?text=" + encodeURIComponent(msg);
    send.classList.toggle("disabled", cart.length === 0);
    send.setAttribute("aria-disabled", String(cart.length === 0));
  }

  send.addEventListener("click", (ev) => { if (!cart.length) ev.preventDefault(); });
  clearBtn.addEventListener("click", () => { cart = []; render(); });
  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const e = estimate(); if (!e) return;
    cart.push(e); render();
  });
  form.addEventListener("input", update);
  form.addEventListener("change", update);
  itemSel.addEventListener("change", buildFields);

  /* "Typical starting prices" cards */
  const seen = {};
  guide.innerHTML = "";
  P.items.filter((i) => i.mode !== "quote").forEach((it) => {
    const from = it.mode === "options" ? Math.min.apply(null, it.options.map((o) => o.price)) :
      it.mode === "each" ? it.rate : it.min;
    const b = document.createElement("button");
    b.type = "button"; b.className = "guide-card";
    b.innerHTML = "<span></span><strong></strong><em>Estimate this <i class=\"bi bi-arrow-right\" aria-hidden=\"true\"></i></em>";
    b.children[0].textContent = it.name;
    b.children[1].textContent = "from " + money(from) + (it.mode === "each" ? " / " + it.unitLabel.replace(/s$/, "") : "");
    b.addEventListener("click", () => { itemSel.value = it.key; buildFields(); form.scrollIntoView({ behavior: "smooth", block: "center" }); });
    guide.appendChild(b);
  });

  /* "Get a price" links on the product cards pre-select the right item */
  document.addEventListener("click", (ev) => {
    const a = ev.target.closest("[data-estimate]"); if (!a) return;
    const it = P.items.find((i) => i.id === a.dataset.estimate);
    if (it) { itemSel.value = it.key; buildFields(); }
  });

  buildFields(); render();
})();
