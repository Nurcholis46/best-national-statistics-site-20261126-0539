// Router and boot for Andara in Numbers. Hash routes keep every page reachable
// by a link from a static file server, with no build step and no network calls.
// Unknown hashes fall back to the overview rather than a blank page.

import { homeView, populationView, economyView, healthView, educationView, regionsView, dataView } from "./views.js";

const ROUTES = {
  "": { title: "Overview", render: homeView },
  "/": { title: "Overview", render: homeView },
  "/population": { title: "Population & society", render: populationView },
  "/economy": { title: "Economy & prices", render: economyView },
  "/health": { title: "Health", render: healthView },
  "/education": { title: "Education", render: educationView },
  "/regions": { title: "Regions", render: regionsView },
  "/data": { title: "Data & methods", render: dataView },
};

const app = document.getElementById("app");
const navLinks = [...document.querySelectorAll(".main-nav a")];
const navToggle = document.getElementById("navToggle");
const mainNav = document.getElementById("mainNav");

function currentPath() {
  const hash = window.location.hash.replace(/^#/, "");
  return hash === "" ? "/" : hash;
}

function render() {
  const path = currentPath();
  const route = ROUTES[path] || ROUTES["/"];
  document.title = `${route.title} — Andara in Numbers`;
  app.replaceChildren(route.render());
  const key = path === "/" ? "home" : path.slice(1);
  navLinks.forEach((link) => {
    const active = link.dataset.route === key;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  mainNav.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
  window.scrollTo({ top: 0 });
  document.getElementById("main").focus({ preventScroll: true });
}

navToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
});

window.addEventListener("hashchange", render);
render();
