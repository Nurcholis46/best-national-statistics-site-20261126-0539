// Page renderers for each section of the site. Every view is built from data.js
// and charts.js, so the screenshots and the code always agree.
// Controls (year ranges, sorting, search, downloads) are wired here, next to the markup they drive.

import { COUNTRY, HEADLINES, YEARS, SERIES, AGE_GROUPS, SECTORS, REGIONS, HEALTH_FACTS, EDUCATION_FACTS, PRICE_BASKET, METHODS } from "./data.js";
import { lineChart, barChart, donutChart, sparkline } from "./charts.js";

function h(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function sourceLine(source, year) {
  return h("p", "source", `Source: ${source}, ${year}.`);
}

function seriesBlock(seriesKey, { color = "#14356b", chart = "line" } = {}) {
  const series = SERIES[seriesKey];
  const block = h("section", "card chart-card");
  block.append(h("h3", "", series.label));

  const controls = h("div", "controls");
  const label = h("label", "", "Show years ");
  const select = document.createElement("select");
  select.setAttribute("aria-label", `Year range for ${series.label}`);
  [["all", "2015–2025"], ["recent", "2020–2025"], ["decade", "2015–2020"]].forEach(([value, text]) => {
    const opt = document.createElement("option");
    opt.value = value;
    opt.textContent = text;
    select.append(opt);
  });
  label.append(select);
  controls.append(label);
  const latest = h("span", "latest", "");
  controls.append(latest);
  block.append(controls);

  const holder = h("div", "chart-holder");
  block.append(holder);
  block.append(sourceLine(series.source, "2015–2025"));

  function render(range) {
    const from = range === "recent" ? 5 : 0;
    const to = range === "decade" ? 6 : YEARS.length;
    const labels = YEARS.slice(from, to);
    const values = series.values.slice(from, to);
    holder.replaceChildren(
      chart === "bar"
        ? barChart({ labels, values, unit: series.unit, color })
        : lineChart({ labels, values, unit: series.unit, color }),
    );
    latest.textContent = `Latest (${labels[labels.length - 1]}): ${values[values.length - 1]} ${series.unit}`;
  }
  select.addEventListener("change", () => render(select.value));
  render("all");
  return block;
}

function factGrid(facts) {
  const grid = h("div", "fact-grid");
  for (const fact of facts) {
    const card = h("article", "card fact");
    card.append(h("h3", "", fact.label));
    card.append(h("p", "fact-value", fact.value));
    card.append(sourceLine(fact.source, fact.year));
    grid.append(card);
  }
  return grid;
}

function dataTable({ caption, headers, rows }) {
  const wrap = h("div", "table-wrap");
  const table = document.createElement("table");
  const cap = document.createElement("caption");
  cap.textContent = caption;
  table.append(cap);
  const thead = document.createElement("thead");
  const headRow = document.createElement("tr");
  headers.forEach((header) => {
    const th = document.createElement("th");
    th.scope = "col";
    th.textContent = header;
    headRow.append(th);
  });
  thead.append(headRow);
  table.append(thead);
  const tbody = document.createElement("tbody");
  rows.forEach((row) => {
    const tr = document.createElement("tr");
    row.forEach((cell, i) => {
      const td = document.createElement(i === 0 ? "th" : "td");
      if (i === 0) td.scope = "row";
      td.textContent = cell;
      tr.append(td);
    });
    tbody.append(tr);
  });
  table.append(tbody);
  wrap.append(table);
  return wrap;
}

export function homeView() {
  const frag = document.createDocumentFragment();

  const hero = h("section", "hero card");
  hero.append(h("p", "eyebrow", `${COUNTRY.name} · Capital ${COUNTRY.capital}`));
  hero.append(h("h1", "", "Andara in Numbers"));
  hero.append(h("p", "lede", `The national statistics of the ${COUNTRY.name}: ${COUNTRY.areaKm2.toLocaleString("en-GB")} km², ${COUNTRY.officialLanguages}, currency ${COUNTRY.currency}. Every figure below names its source and year — open a section to see the series behind it.`));
  const heroMeta = h("p", "hero-meta", `Data as published ${COUNTRY.releaseDate} by the Andara National Statistics Office (ANSO).`);
  hero.append(heroMeta);
  frag.append(hero);

  const cards = h("section", "kpi-grid");
  cards.setAttribute("aria-label", "Headline indicators");
  const sparks = { population: SERIES.populationMillions.values, gdp: SERIES.gdpBillions.values, inflation: SERIES.inflation.values, unemployment: SERIES.unemployment.values, life: SERIES.lifeExpectancy.values, literacy: SERIES.literacy.values };
  for (const item of HEADLINES) {
    const card = h("a", "card kpi");
    card.href = item.route;
    card.append(h("h2", "kpi-label", item.label));
    card.append(h("p", "kpi-value", item.value));
    card.append(h("p", "kpi-unit", `${item.unit} · ${item.change}`));
    card.append(sparkline(sparks[item.id] || []));
    card.append(sourceLine(item.source, item.year));
    cards.append(card);
  }
  frag.append(cards);

  const two = h("div", "two-col");
  two.append(seriesBlock("populationMillions"));
  two.append(seriesBlock("gdpGrowth", { color: "#2e7d6b", chart: "bar" }));
  frag.append(two);

  const sections = h("section", "card");
  sections.append(h("h2", "", "Explore the statistics"));
  const list = h("ul", "section-list");
  [
    ["#/population", "Population & society", "How many people live in Andara, their ages, births and where they live."],
    ["#/economy", "Economy & prices", "Output, growth, jobs and the cost of living, with the price basket in full."],
    ["#/health", "Health", "Life expectancy, infant survival, hospitals, doctors and immunisation."],
    ["#/education", "Education", "Enrolment, completion, literacy and spending from primary to tertiary."],
    ["#/regions", "Regions", "All eight regions compared: population, income, jobs, literacy and health."],
    ["#/data", "Data & methods", "Download the tables as CSV and read how each series is compiled."],
  ].forEach(([href, title, blurb]) => {
    const li = document.createElement("li");
    const a = h("a", "section-link", title);
    a.href = href;
    li.append(a, h("p", "", blurb));
    list.append(li);
  });
  sections.append(list);
  frag.append(sections);
  return frag;
}

export function populationView() {
  const frag = document.createDocumentFragment();
  frag.append(pageHead("Population & society", "18,412,600 people were counted in the 2025 Census. Growth is steady at about 0.9% a year, driven by births exceeding deaths and modest net migration."));

  const two = h("div", "two-col");
  two.append(seriesBlock("populationMillions"));
  two.append(seriesBlock("births", { color: "#c75146" }));
  frag.append(two);

  const ageCard = h("section", "card chart-card");
  ageCard.append(h("h3", "", "Population by age group, 2025 (%)"));
  const donut = donutChart({ slices: AGE_GROUPS, unit: "% of population" });
  const donutRow = h("div", "donut-row");
  donutRow.append(donut.svg);
  const legend = h("ul", "legend");
  AGE_GROUPS.forEach((group, i) => {
    const li = document.createElement("li");
    const swatch = h("span", "swatch");
    swatch.style.background = donut.colors[i % donut.colors.length];
    li.append(swatch, document.createTextNode(`${group.label}: ${group.share}%`));
    legend.append(li);
  });
  donutRow.append(legend);
  ageCard.append(donutRow);
  ageCard.append(sourceLine("2025 Census", 2025));
  frag.append(ageCard);

  const facts = h("section", "card");
  facts.append(h("h3", "", "Population facts"));
  facts.append(dataTable({
    caption: "Key population figures, Republic of Andara",
    headers: ["Indicator", "Value", "Source", "Year"],
    rows: [
      ["Total population", "18,412,600", "2025 Census", "2025"],
      ["Population density", "64.7 people per km²", "2025 Census", "2025"],
      ["Median age", "34.6 years", "2025 Census", "2025"],
      ["Urban share", "68.3%", "2025 Census", "2025"],
      ["Live births", "254,000", "Vital Statistics", "2025"],
      ["Net migration", "+41,200 people", "Population Estimates", "2025"],
      ["Households", "6,214,000", "2025 Census", "2025"],
      ["Average household size", "2.9 people", "2025 Census", "2025"],
    ],
  }));
  frag.append(facts);
  return frag;
}

export function economyView() {
  const frag = document.createDocumentFragment();
  frag.append(pageHead("Economy & prices", "Output reached A$214.6 billion in 2025 with real growth of 3.1%. Inflation eased to 2.8% and unemployment fell to 5.1% of the labour force."));

  const two = h("div", "two-col");
  two.append(seriesBlock("gdpBillions"));
  two.append(seriesBlock("inflation", { color: "#c75146" }));
  frag.append(two);

  const twoB = h("div", "two-col");
  twoB.append(seriesBlock("unemployment", { color: "#8a6fc9" }));
  const sectorCard = h("section", "card chart-card");
  sectorCard.append(h("h3", "", "GDP by sector, 2025 (%)"));
  const donut = donutChart({ slices: SECTORS, unit: "% of GDP" });
  const donutRow = h("div", "donut-row");
  donutRow.append(donut.svg);
  const legend = h("ul", "legend");
  SECTORS.forEach((sector, i) => {
    const li = document.createElement("li");
    const swatch = h("span", "swatch");
    swatch.style.background = donut.colors[i % donut.colors.length];
    li.append(swatch, document.createTextNode(`${sector.label}: ${sector.share}%`));
    legend.append(li);
  });
  donutRow.append(legend);
  sectorCard.append(donutRow);
  sectorCard.append(sourceLine("National Accounts", 2025));
  twoB.append(sectorCard);
  frag.append(twoB);

  const basket = h("section", "card");
  basket.append(h("h3", "", "The price basket: weights and price change"));
  basket.append(h("p", "", "The Consumer Price Index follows about 640 goods and services. The weights below come from the 2024 Household Expenditure Survey; the change is the year to October 2026."));
  basket.append(dataTable({
    caption: "CPI basket weights and annual price change",
    headers: ["Group", "Weight in basket (%)", "Price change, year to Oct 2026 (%)"],
    rows: PRICE_BASKET.map((row) => [row.item, row.weight.toFixed(1), row.change.toFixed(1)]),
  }));
  basket.append(sourceLine("Consumer Price Index", 2026));
  frag.append(basket);
  return frag;
}

export function healthView() {
  const frag = document.createDocumentFragment();
  frag.append(pageHead("Health", "Life expectancy reached 78.4 years in 2025 and infant deaths fell to 6.8 per 1,000 live births — both continuing a decade-long improvement."));

  const two = h("div", "two-col");
  two.append(seriesBlock("lifeExpectancy", { color: "#2e7d6b" }));
  two.append(seriesBlock("infantMortality", { color: "#c75146" }));
  frag.append(two);

  frag.append(factGrid(HEALTH_FACTS));

  const note = h("section", "card");
  note.append(h("h3", "", "Reading these figures"));
  note.append(h("p", "", "Life expectancy is a period measure: it applies 2025 death rates at each age to a hypothetical newborn. It is not a prediction for any individual. Infant mortality counts deaths before the first birthday per 1,000 live births in the same year."));
  note.append(sourceLine("Vital Statistics", 2025));
  frag.append(note);
  return frag;
}

export function educationView() {
  const frag = document.createDocumentFragment();
  frag.append(pageHead("Education", "Adult literacy stands at 97.2% and 93.1% of secondary-age children are enrolled. Girls make up just over half of secondary enrolment."));

  const two = h("div", "two-col");
  two.append(seriesBlock("literacy"));
  two.append(seriesBlock("schoolEnrolment", { color: "#2e7d6b" }));
  frag.append(two);

  frag.append(factGrid(EDUCATION_FACTS));
  return frag;
}

export function regionsView() {
  const frag = document.createDocumentFragment();
  frag.append(pageHead("Regions", "Andara's eight regions range from the dense Capital District to the sparsely settled Northern Interior. Sort the table or pick a region to compare it with the national figures."));

  const chartCard = h("section", "card chart-card");
  chartCard.append(h("h3", "", "Population by region, 2025"));
  chartCard.append(barChart({
    labels: REGIONS.map((r) => r.name.replace(" (Port Andara)", "")),
    values: REGIONS.map((r) => Math.round(r.population / 1000)),
    unit: "thousand people",
    color: "#14356b",
  }));
  chartCard.append(sourceLine("2025 Census", 2025));
  frag.append(chartCard);

  const tableCard = h("section", "card");
  tableCard.append(h("h3", "", "Regional comparison, 2025"));
  const controls = h("div", "controls");
  const sortLabel = h("label", "", "Sort by ");
  const sortSelect = document.createElement("select");
  sortSelect.setAttribute("aria-label", "Sort regions");
  [["population", "Population"], ["gdpPerCapita", "GDP per capita"], ["unemployment", "Unemployment"], ["literacy", "Literacy"], ["lifeExpectancy", "Life expectancy"]].forEach(([value, text]) => {
    const opt = document.createElement("option");
    opt.value = value;
    opt.textContent = text;
    sortSelect.append(opt);
  });
  sortLabel.append(sortSelect);
  controls.append(sortLabel);
  tableCard.append(controls);
  const holder = h("div", "");
  tableCard.append(holder);
  tableCard.append(sourceLine("2025 Census; Regional Accounts; Labour Force Survey; Education Survey; Vital Statistics", 2025));

  function renderTable(key) {
    const sorted = [...REGIONS].sort((a, b) => b[key] - a[key]);
    holder.replaceChildren(dataTable({
      caption: "Regional indicators, 2025",
      headers: ["Region", "Population", "People per km²", "GDP per capita (A$)", "Unemployment (%)", "Literacy (%)", "Life expectancy (yrs)"],
      rows: sorted.map((r) => [r.name, r.population.toLocaleString("en-GB"), r.density.toLocaleString("en-GB"), r.gdpPerCapita.toLocaleString("en-GB"), r.unemployment.toFixed(1), r.literacy.toFixed(1), r.lifeExpectancy.toFixed(1)]),
    }));
  }
  sortSelect.addEventListener("change", () => renderTable(sortSelect.value));
  renderTable("population");
  frag.append(tableCard);

  const detail = h("section", "card");
  detail.append(h("h3", "", "Region in focus"));
  const pickLabel = h("label", "", "Choose a region ");
  const pick = document.createElement("select");
  pick.setAttribute("aria-label", "Choose a region");
  REGIONS.forEach((region, i) => {
    const opt = document.createElement("option");
    opt.value = String(i);
    opt.textContent = region.name;
    pick.append(opt);
  });
  pickLabel.append(pick);
  detail.append(pickLabel);
  const detailBody = h("div", "region-detail");
  detail.append(detailBody);

  function renderDetail(index) {
    const r = REGIONS[index];
    const national = { gdpPerCapita: 11660, unemployment: 5.1, literacy: 97.2, lifeExpectancy: 78.4 };
    const share = ((r.population / 18412600) * 100).toFixed(1);
    detailBody.replaceChildren(
      h("p", "", `${r.name} is home to ${r.population.toLocaleString("en-GB")} people — ${share}% of the national population — at ${r.density.toLocaleString("en-GB")} people per km².`),
      dataTable({
        caption: `${r.name} against the national figure, 2025`,
        headers: ["Indicator", r.name, "Andara (national)"],
        rows: [
          ["GDP per capita (A$)", r.gdpPerCapita.toLocaleString("en-GB"), national.gdpPerCapita.toLocaleString("en-GB")],
          ["Unemployment (%)", r.unemployment.toFixed(1), national.unemployment.toFixed(1)],
          ["Adult literacy (%)", r.literacy.toFixed(1), national.literacy.toFixed(1)],
          ["Life expectancy (years)", r.lifeExpectancy.toFixed(1), national.lifeExpectancy.toFixed(1)],
        ],
      }),
    );
  }
  pick.addEventListener("change", () => renderDetail(Number(pick.value)));
  renderDetail(0);
  frag.append(detail);
  return frag;
}

export function dataView() {
  const frag = document.createDocumentFragment();
  frag.append(pageHead("Data & methods", "Download every series on this site as CSV, search the indicator catalogue, and read how ANSO compiles each release."));

  const download = h("section", "card");
  download.append(h("h3", "", "Download the data (CSV)"));
  download.append(h("p", "", "Files are generated in your browser from the same data the charts draw — no network request is made."));
  const buttons = h("div", "button-row");
  const seriesBtn = h("button", "btn", "Download all time series (CSV)");
  seriesBtn.type = "button";
  seriesBtn.addEventListener("click", () => downloadCsv("andara-time-series.csv", seriesCsv()));
  const regionsBtn = h("button", "btn btn-ghost", "Download regional table (CSV)");
  regionsBtn.type = "button";
  regionsBtn.addEventListener("click", () => downloadCsv("andara-regions-2025.csv", regionsCsv()));
  buttons.append(seriesBtn, regionsBtn);
  download.append(buttons);
  frag.append(download);

  const catalogue = h("section", "card");
  catalogue.append(h("h3", "", "Indicator catalogue"));
  const searchLabel = h("label", "", "Search indicators ");
  const search = document.createElement("input");
  search.type = "search";
  search.placeholder = "e.g. inflation, births, literacy";
  search.setAttribute("aria-label", "Search indicators");
  searchLabel.append(search);
  catalogue.append(searchLabel);
  const holder = h("div", "");
  catalogue.append(holder);
  const all = Object.values(SERIES).map((s) => ({ name: s.label, source: s.source, unit: s.unit, latest: `${s.values[s.values.length - 1]} (${YEARS[YEARS.length - 1]})` }));

  function renderCatalogue(query) {
    const q = query.trim().toLowerCase();
    const rows = all.filter((row) => !q || row.name.toLowerCase().includes(q) || row.source.toLowerCase().includes(q));
    if (rows.length === 0) {
      holder.replaceChildren(h("p", "empty-note", `No indicator matches “${query}”. Try “population”, “price” or “literacy”.`));
      return;
    }
    holder.replaceChildren(dataTable({
      caption: "Indicators published on this site",
      headers: ["Indicator", "Latest value", "Unit", "Source"],
      rows: rows.map((row) => [row.name, row.latest, row.unit, row.source]),
    }));
  }
  search.addEventListener("input", () => renderCatalogue(search.value));
  renderCatalogue("");
  frag.append(catalogue);

  const methods = h("section", "card");
  methods.append(h("h3", "", "How the figures are compiled"));
  for (const method of METHODS) {
    const item = h("article", "method");
    item.append(h("h4", "", method.title));
    item.append(h("p", "", method.body));
    methods.append(item);
  }
  frag.append(methods);
  return frag;
}

function pageHead(title, lede) {
  const head = h("section", "page-head");
  head.append(h("h1", "", title));
  head.append(h("p", "lede", lede));
  return head;
}

function seriesCsv() {
  const keys = Object.keys(SERIES);
  const lines = [["Year", ...keys.map((k) => SERIES[k].label)].join(",")];
  YEARS.forEach((year, i) => {
    lines.push([year, ...keys.map((k) => SERIES[k].values[i])].join(","));
  });
  lines.push("", "Sources: " + [...new Set(keys.map((k) => SERIES[k].source))].join("; "));
  return lines.join("\n");
}

function regionsCsv() {
  const lines = ["Region,Population,People per km2,GDP per capita (A$),Unemployment (%),Literacy (%),Life expectancy (years)"];
  REGIONS.forEach((r) => lines.push([`"${r.name}"`, r.population, r.density, r.gdpPerCapita, r.unemployment, r.literacy, r.lifeExpectancy].join(",")));
  lines.push("", "Source: 2025 Census; Regional Accounts; Labour Force Survey; Education Survey; Vital Statistics (2025).");
  return lines.join("\n");
}

function downloadCsv(filename, content) {
  const blob = new Blob([content], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
