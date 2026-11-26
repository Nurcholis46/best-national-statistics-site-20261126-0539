// All statistics for the Republic of Andara, held in one place.
// Every figure carries its source and reference year, as the site shows them.
// Series run 2015–2025 unless a fact states its own reference year.

export const COUNTRY = {
  name: "Republic of Andara",
  capital: "Port Andara",
  currency: "Andaran dollar (A$)",
  areaKm2: 284610,
  officialLanguages: "Andaran, English",
  releaseDate: "14 November 2026",
};

export const HEADLINES = [
  { id: "population", label: "Population", value: "18,412,600", unit: "people", change: "+0.9% on 2024", source: "2025 Census", year: 2025, route: "#/population" },
  { id: "gdp", label: "GDP (current prices)", value: "$214.6bn", unit: "A$ billion", change: "+3.1% real growth", source: "National Accounts", year: 2025, route: "#/economy" },
  { id: "inflation", label: "Inflation (CPI, annual)", value: "2.8%", unit: "year to Oct 2026", change: "down from 3.4%", source: "Consumer Price Index", year: 2026, route: "#/economy" },
  { id: "unemployment", label: "Unemployment rate", value: "5.1%", unit: "of labour force", change: "−0.3 pts on 2024", source: "Labour Force Survey", year: 2025, route: "#/economy" },
  { id: "life", label: "Life expectancy at birth", value: "78.4 yrs", unit: "both sexes", change: "+0.6 yrs since 2020", source: "Vital Statistics", year: 2025, route: "#/health" },
  { id: "literacy", label: "Adult literacy (15+)", value: "97.2%", unit: "can read & write", change: "+1.1 pts since 2020", source: "Education Survey", year: 2025, route: "#/education" },
];

export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025];

export const SERIES = {
  populationMillions: { label: "Population (millions)", values: [16.92, 17.08, 17.24, 17.41, 17.58, 17.74, 17.91, 18.07, 18.22, 18.28, 18.41], source: "Population Estimates & 2025 Census", unit: "million people" },
  gdpBillions: { label: "GDP, current prices (A$ billion)", values: [148.2, 152.6, 158.9, 166.4, 174.8, 171.2, 182.5, 196.1, 205.4, 209.9, 214.6], source: "National Accounts", unit: "A$ billion" },
  gdpGrowth: { label: "Real GDP growth (% a year)", values: [2.4, 2.1, 2.9, 3.2, 2.8, -2.6, 4.1, 3.6, 2.2, 1.8, 3.1], source: "National Accounts", unit: "%" },
  inflation: { label: "Inflation, CPI annual average (%)", values: [1.9, 1.6, 2.2, 2.5, 2.1, 1.4, 3.1, 6.8, 4.9, 3.4, 2.8], source: "Consumer Price Index", unit: "%" },
  unemployment: { label: "Unemployment rate (%)", values: [6.8, 6.5, 6.1, 5.9, 5.6, 7.4, 6.6, 5.8, 5.5, 5.4, 5.1], source: "Labour Force Survey", unit: "% of labour force" },
  lifeExpectancy: { label: "Life expectancy at birth (years)", values: [76.9, 77.0, 77.2, 77.4, 77.6, 77.5, 77.8, 78.0, 78.2, 78.3, 78.4], source: "Vital Statistics", unit: "years" },
  infantMortality: { label: "Infant deaths per 1,000 live births", values: [9.8, 9.4, 9.1, 8.7, 8.4, 8.2, 7.9, 7.6, 7.3, 7.0, 6.8], source: "Vital Statistics", unit: "per 1,000 live births" },
  literacy: { label: "Adult literacy, 15+ (%)", values: [94.1, 94.4, 94.8, 95.2, 95.6, 96.1, 96.4, 96.7, 96.9, 97.0, 97.2], source: "Education Survey", unit: "%" },
  schoolEnrolment: { label: "Net secondary enrolment (%)", values: [88.2, 88.9, 89.5, 90.1, 90.8, 91.0, 91.6, 92.1, 92.5, 92.8, 93.1], source: "Education Survey", unit: "%" },
  births: { label: "Live births (thousands)", values: [238, 241, 244, 246, 248, 245, 247, 249, 251, 252, 254], source: "Vital Statistics", unit: "thousand births" },
};

export const AGE_GROUPS = [
  { label: "0–14", share: 22.4 },
  { label: "15–24", share: 13.1 },
  { label: "25–44", share: 28.6 },
  { label: "45–64", share: 22.3 },
  { label: "65+", share: 13.6 },
];

export const SECTORS = [
  { label: "Services", share: 58.2 },
  { label: "Industry & construction", share: 24.6 },
  { label: "Agriculture & fishing", share: 9.4 },
  { label: "Mining & energy", share: 7.8 },
];

export const REGIONS = [
  { name: "Capital District (Port Andara)", population: 3214800, density: 1840, gdpPerCapita: 18920, unemployment: 4.2, literacy: 98.6, lifeExpectancy: 79.6 },
  { name: "Northern Coast", population: 2865400, density: 142, gdpPerCapita: 11480, unemployment: 5.6, literacy: 96.8, lifeExpectancy: 78.1 },
  { name: "Central Highlands", population: 2412300, density: 96, gdpPerCapita: 9870, unemployment: 6.1, literacy: 95.9, lifeExpectancy: 77.4 },
  { name: "Southern Plains", population: 2987600, density: 118, gdpPerCapita: 10240, unemployment: 5.3, literacy: 97.1, lifeExpectancy: 78.0 },
  { name: "Eastern Delta", population: 2654100, density: 204, gdpPerCapita: 10860, unemployment: 5.9, literacy: 96.4, lifeExpectancy: 77.8 },
  { name: "Western Highlands", population: 1876900, density: 58, gdpPerCapita: 9240, unemployment: 6.4, literacy: 95.2, lifeExpectancy: 76.9 },
  { name: "Island Province", population: 1241500, density: 87, gdpPerCapita: 10610, unemployment: 4.8, literacy: 97.4, lifeExpectancy: 78.7 },
  { name: "Northern Interior", population: 1160000, density: 21, gdpPerCapita: 8610, unemployment: 6.8, literacy: 94.3, lifeExpectancy: 76.2 },
];

export const HEALTH_FACTS = [
  { label: "Hospital beds", value: "3.4 per 1,000 people", source: "Health Facilities Census", year: 2025 },
  { label: "Doctors", value: "2.7 per 1,000 people", source: "Health Workforce Register", year: 2025 },
  { label: "Child immunisation (full, age 2)", value: "94.6%", source: "Immunisation Register", year: 2025 },
  { label: "Births attended by skilled staff", value: "99.1%", source: "Vital Statistics", year: 2025 },
  { label: "Adults who smoke daily", value: "11.3%", source: "Health Survey", year: 2025 },
  { label: "Health spending", value: "8.9% of GDP", source: "National Health Accounts", year: 2025 },
];

export const EDUCATION_FACTS = [
  { label: "Primary net enrolment", value: "98.4%", source: "Education Survey", year: 2025 },
  { label: "Secondary completion (age 19)", value: "91.7%", source: "Education Survey", year: 2025 },
  { label: "Tertiary attainment (25–34)", value: "38.9%", source: "Labour Force Survey", year: 2025 },
  { label: "Pupils per teacher (primary)", value: "19.2", source: "Schools Census", year: 2025 },
  { label: "Public education spending", value: "4.6% of GDP", source: "Government Finance Statistics", year: 2025 },
  { label: "Girls' share of secondary enrolment", value: "50.8%", source: "Education Survey", year: 2025 },
];

export const PRICE_BASKET = [
  { item: "Food & non-alcoholic drinks", weight: 24.6, change: 3.9 },
  { item: "Housing & utilities", weight: 22.8, change: 2.4 },
  { item: "Transport", weight: 13.5, change: 1.8 },
  { item: "Restaurants & hotels", weight: 8.2, change: 3.1 },
  { item: "Clothing & footwear", weight: 6.4, change: 0.9 },
  { item: "Health", weight: 5.7, change: 2.2 },
  { item: "Education", weight: 4.9, change: 3.6 },
  { item: "All other goods & services", weight: 13.9, change: 2.1 },
];

export const METHODS = [
  { title: "Census and population estimates", body: "The 2025 Census counted every usual resident on 9 March 2025. Between censuses, ANSO updates the population with births, deaths and net migration from the population register. Regional figures use the same usual-residence definition, so they add to the national total." },
  { title: "National accounts", body: "GDP is compiled from business surveys, tax records and government accounts under the System of National Accounts. Real growth removes price change with chain-linked volume measures; the 2020 dip and 2021 rebound reflect pandemic closures and reopening." },
  { title: "Prices", body: "The Consumer Price Index tracks a fixed basket of about 640 goods and services priced monthly in 42 towns. The basket weights shown on the Economy page come from the 2024 Household Expenditure Survey." },
  { title: "Labour force", body: "The Labour Force Survey interviews 24,000 households each quarter. Unemployment follows the international definition: without work, available to start, and actively looking in the last four weeks." },
  { title: "Health and vital statistics", body: "Births and deaths are registered by law within 30 days. Life expectancy is calculated from age-specific death rates in the reference year; it is a period measure, not a prediction for any one person." },
  { title: "Education", body: "Enrolment and literacy come from the annual Education Survey and the Schools Census. Literacy means the respondent can read and write a short simple statement about everyday life." },
  { title: "Revisions", body: "Figures are revised when fuller source data arrives. National accounts are revised for three years; population estimates are rebased after each census. Every table on this site shows the release it came from so older numbers can be traced." },
];
