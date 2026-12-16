"use strict";

// Apply the preloaded font stylesheet without inline handlers (CSP-safe).
const fontStyles = document.getElementById("font-styles");
if (fontStyles) fontStyles.rel = "stylesheet";

const filters = [...document.querySelectorAll("[data-filter]")];
const cards = [...document.querySelectorAll(".card[data-cat]")];
const empty = document.getElementById("empty");
const count = document.getElementById("product-count");

function applyFilter(filter) {
  let visible = 0;
  for (const card of cards) {
    const matches = filter === "todos" || card.dataset.cat.split(/\s+/).includes(filter);
    card.hidden = !matches;
    if (matches) visible += 1;
  }
  for (const button of filters) {
    const active = button.dataset.filter === filter;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  }
  if (empty) empty.hidden = visible !== 0;
  if (count) count.textContent = visible + (visible === 1 ? " peça" : " peças");
}

for (const button of filters) {
  button.addEventListener("click", () => applyFilter(button.dataset.filter));
}
document.querySelector("[data-reset]")?.addEventListener("click", () => {
  applyFilter("todos");
  filters.find(button => button.dataset.filter === "todos")?.focus();
});

if (window.matchMedia("(min-width: 941px)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.remove("is-pending");
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0, rootMargin: "0px 0px -20px 0px" });

  const belowFold = [...document.querySelectorAll(".reveal")]
    .filter(element => element.getBoundingClientRect().top >= window.innerHeight);
  for (const element of belowFold) {
    observer.observe(element);
    element.classList.add("is-pending");
  }
}

const year = document.getElementById("ano");
if (year) year.textContent = String(new Date().getFullYear());
