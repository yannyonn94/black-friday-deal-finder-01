// finder.js — search, filter, sort and render the receipt's deal lines.
// All numbers on screen come from deals.js; the discount is computed here
// from sale and usual prices so the two can never disagree.
import { DEALS, CHECKED_ON, saving, discountPct, totals } from "./deals.js";

const list = document.getElementById("dealList");
const count = document.getElementById("resultCount");
const emptyNote = document.getElementById("emptyNote");
const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const storeSelect = document.getElementById("store");
const discountSelect = document.getElementById("discount");
const sortSelect = document.getElementById("sort");

const money = (n) =>
  "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function badgeClass(verdict) {
  if (verdict === "TRUE LOW") return "badge-low";
  if (verdict === "STRONG") return "badge-strong";
  return "badge-routine";
}

function dealRow(deal) {
  const li = document.createElement("li");
  li.className = "deal";
  const save = saving(deal);
  const pct = discountPct(deal);
  li.innerHTML =
    '<div class="deal-main">' +
    '<p class="deal-name"></p>' +
    '<p class="deal-meta"></p>' +
    '<p class="deal-evidence"></p>' +
    '<p class="deal-source"></p>' +
    '<a class="deal-link" target="_blank" rel="noopener"></a>' +
    "</div>" +
    '<div class="deal-price">' +
    '<span class="deal-sale"></span>' +
    '<span class="deal-was"></span>' +
    '<span class="deal-save"></span>' +
    '<span class="badge"></span>' +
    "</div>";
  li.querySelector(".deal-name").textContent = deal.product;
  li.querySelector(".deal-meta").textContent =
    deal.store + " · " + deal.category + " · Checked " + CHECKED_ON;
  li.querySelector(".deal-evidence").textContent =
    deal.evidence + (deal.crossStore ? " " + deal.crossStore : "");
  li.querySelector(".deal-source").textContent = "Source: " + deal.source;
  const link = li.querySelector(".deal-link");
  link.href = deal.link;
  link.textContent = "View at " + deal.store + " →";
  li.querySelector(".deal-sale").textContent = money(deal.sale);
  const was = li.querySelector(".deal-was");
  was.innerHTML = "";
  const strike = document.createElement("s");
  strike.textContent = money(deal.usual);
  was.append("was ", strike);
  li.querySelector(".deal-save").textContent =
    "SAVE " + money(save) + " (" + pct + "% OFF)";
  const badge = li.querySelector(".badge");
  badge.textContent = deal.verdict;
  badge.classList.add(badgeClass(deal.verdict));
  return li;
}

function readState() {
  return {
    q: searchInput.value.trim().toLowerCase(),
    category: categorySelect.value,
    store: storeSelect.value,
    discount: discountSelect.value,
    sort: sortSelect.value
  };
}

function applyFilters(deals, state) {
  let out = deals.filter((d) => {
    if (state.category !== "all" && d.category !== state.category) return false;
    if (state.store !== "all" && d.store !== state.store) return false;
    if (state.discount === "50" && discountPct(d) < 50) return false;
    if (state.discount === "30" && discountPct(d) < 30) return false;
    if (state.discount === "low" && d.verdict !== "TRUE LOW") return false;
    if (state.q) {
      const hay = (d.product + " " + d.store + " " + d.category).toLowerCase();
      if (!hay.includes(state.q)) return false;
    }
    return true;
  });
  if (state.sort === "saving") out.sort((a, b) => saving(b) - saving(a));
  if (state.sort === "pct") out.sort((a, b) => discountPct(b) - discountPct(a));
  if (state.sort === "price") out.sort((a, b) => a.sale - b.sale);
  if (state.sort === "name") out.sort((a, b) => a.product.localeCompare(b.product));
  return out;
}

function render() {
  const state = readState();
  const shown = applyFilters(DEALS, state);
  list.replaceChildren(...shown.map(dealRow));
  const t = totals(shown);
  count.textContent =
    "Showing " + shown.length + " of " + DEALS.length + " deals — " +
    money(t.saved) + " saved on this page";
  emptyNote.hidden = shown.length !== 0;
}

// Hash presets let one URL open one view, e.g. #category=TVs or #discount=50.
function applyHash() {
  const params = new URLSearchParams(location.hash.slice(1));
  if (params.get("q")) searchInput.value = params.get("q");
  if (params.get("category")) categorySelect.value = params.get("category");
  if (params.get("store")) storeSelect.value = params.get("store");
  if (params.get("discount")) discountSelect.value = params.get("discount");
  if (params.get("sort")) sortSelect.value = params.get("sort");
}

for (const el of [searchInput, categorySelect, storeSelect, discountSelect, sortSelect]) {
  el.addEventListener("input", render);
  el.addEventListener("change", render);
}
document.addEventListener("keydown", (e) => {
  if (e.key === "/" && document.activeElement !== searchInput) {
    e.preventDefault();
    searchInput.focus();
  }
});
window.addEventListener("hashchange", () => { applyHash(); render(); });

applyHash();
render();
