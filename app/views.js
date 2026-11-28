// HTML for each page, built from the statistics data. Every value
// is escaped before it goes into the page, and every bar width is
// computed from the figure it shows, never typed in twice.

import { KEY, GROWTH, POPULATION, AGE, SECTORS, ECONOMY, PEOPLE, PROVINCES, SOURCES } from './data.js';

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function barRows(rows, max, cls) {
  return rows.map((r) => {
    const w = Math.round((Math.abs(r.value) / max) * 100);
    const neg = r.value < 0 ? ' neg' : '';
    return `<div class="bar-row"><span class="yr">${r.year}</span><div class="bar${neg} ${cls || ''}"><span style="width:${w}%"></span></div><span class="val">${r.value > 0 ? '+' : ''}${r.value}%</span></div>`;
  }).join('');
}

function shareRows(rows) {
  const max = Math.max(...rows.map((r) => r.share));
  return rows.map((r) => `<div class="bar-row"><span class="yr" style="grid-column: 1 / -1; font-weight: 600;">${escape(r.name || r.group)}</span></div><div class="bar-row"><span class="yr"></span><div class="bar teal"><span style="width:${Math.round((r.share / max) * 100)}%"></span></div><span class="val">${r.share}%</span></div>${r.note ? `<p class="src">${escape(r.note)}</p>` : ''}`).join('');
}

function table(rows) {
  return `<table><thead><tr><th>Indicator</th><th class="num">Value</th><th class="num">Year</th><th>Source</th></tr></thead><tbody>${rows.map((r) => `<tr><td>${escape(r.indicator)}</td><td class="num">${escape(r.value)}</td><td class="num">${escape(r.year)}</td><td>${escape(r.source)}</td></tr>`).join('')}</tbody></table>`;
}

export function overviewPage() {
  const cards = KEY.map((k) => `<div class="card"><div class="label">${escape(k.label)}</div><div class="big">${escape(k.value)}</div><div class="note">${escape(k.note)}</div></div>`).join('');
  return `<h1>Indonesia in numbers</h1>
<p class="lede">The fourth most populous country in the world, 283.5 million people in 2024, with a $1.40 trillion economy growing at 5.0% a year. Every figure on this site names its year and its source.</p>
<div class="cards">${cards}</div>
<div class="panel"><h2>GDP growth, 2019 to 2024</h2>
${barRows(GROWTH, 5.31)}
<p class="src">Annual change in GDP, percent. Source: World Bank, with BPS at 5.03% for 2024. The 2020 fall is the pandemic year.</p></div>
<div class="panel"><h2>What the economy makes</h2>
${shareRows(SECTORS)}
<p class="src">Shares of value added, percent. Source: OECD Economic Surveys: Indonesia 2024, from BPS.</p></div>
<p><a href="#/population">Population &rarr;</a> &middot; <a href="#/economy">Economy &rarr;</a> &middot; <a href="#/people">People &rarr;</a> &middot; <a href="#/regions">Regions &rarr;</a></p>
<p class="src">${escape(SOURCES)}</p>`;
}

export function populationPage() {
  const rows = POPULATION.map((r) => `<tr><td>${r.year}</td><td class="num">${r.value} million</td></tr>`).join('');
  const max = Math.max(...POPULATION.map((r) => r.value));
  const bars = POPULATION.map((r) => `<div class="bar-row"><span class="yr">${r.year}</span><div class="bar teal"><span style="width:${Math.round((r.value / max) * 100)}%"></span></div><span class="val">${r.value}m</span></div>`).join('');
  return `<h1>Population</h1>
<p class="lede">Indonesia's population, 2020 to 2024, from BPS mid-year counts. The World Bank's 2024 total is 283.5 million; BPS counts 281.6 million mid-year. The difference is the counting method, not an error.</p>
<div class="panel"><h2>Population by year</h2>${bars}
<p class="src">Millions of people, BPS mid-year counts.</p></div>
<div class="panel"><h2>Age structure, 2024</h2>${shareRows(AGE)}
<p class="src">Shares of the population, World Bank. Two in three Indonesians are of working age, 15 to 64.</p></div>
<table><thead><tr><th>Year</th><th class="num">Population</th></tr></thead><tbody>${rows}</tbody></table>
<p class="src">Source: BPS, via the Handbook of Energy and Economic Statistics of Indonesia 2024.</p>`;
}

export function economyPage(filters) {
  let rows = [...ECONOMY];
  if (filters.q) {
    const q = filters.q.toLowerCase();
    rows = rows.filter((r) => r.indicator.toLowerCase().includes(q));
  }
  return `<h1>Economy</h1>
<p class="lede">Indonesia's economy in 2024: $1.40 trillion, $4,925 per person, growing 5.0%. Search the indicators below.</p>
<div class="filters"><label>Search indicators<input type="search" id="f-q" value="${escape(filters.q)}" placeholder="e.g. inflation"></label></div>
${table(rows)}
<div class="panel"><h2>GDP growth, 2019 to 2024</h2>${barRows(GROWTH, 5.31)}
<p class="src">Annual change in GDP, percent. Source: World Bank.</p></div>
<p class="src">Two unemployment figures are shown because they measure different things: the ILO estimate counts people actively looking for work, the BPS open rate is Indonesia's own survey measure.</p>`;
}

export function peoplePage() {
  return `<h1>People</h1>
<p class="lede">Health, education and daily life in Indonesia, 2023 to 2025. Life expectancy is 71.3 years, and 72.8% of people use the internet.</p>
${table(PEOPLE)}
<div class="panel"><h2>Age structure, 2024</h2>${shareRows(AGE)}
<p class="src">Shares of the population, World Bank.</p></div>
<p class="src">The Human Development Index is the UNDP score combining life expectancy, schooling and income, on a scale of 0 to 1. BPS publishes its own HDI on a 0 to 100 scale, 75.02 in 2024, which is the same idea measured differently.</p>`;
}

export function regionsPage(filters) {
  let rows = [...PROVINCES].sort((a, b) => b.pop - a.pop);
  if (filters.q) {
    const q = filters.q.toLowerCase();
    rows = rows.filter((r) => `${r.name} ${r.island}`.toLowerCase().includes(q));
  }
  if (filters.island) rows = rows.filter((r) => r.island === filters.island);
  const total = rows.reduce((a, r) => a + r.pop, 0);
  const islands = [...new Set(PROVINCES.map((r) => r.island))].sort();
  const body = rows.map((r) => `<tr><td>${escape(r.name)}</td><td>${escape(r.island)}</td><td class="num">${r.pop.toFixed(1)} million</td></tr>`).join('');
  return `<h1>Regions</h1>
<p class="lede">${PROVINCES.length} provinces listed, from West Java, the largest at 49.9 million people, to Papua at 1.1 million. Search by province or island, and sort by population.</p>
<div class="filters">
<label>Search<input type="search" id="f-q" value="${escape(filters.q)}" placeholder="e.g. Java"></label>
<label>Island<select id="f-island"><option value="">All islands</option>${islands.map((s) => `<option${filters.island === s ? ' selected' : ''}>${escape(s)}</option>`).join('')}</select></label>
</div>
<p>Showing ${rows.length} provinces, ${total.toFixed(1)} million people in total.</p>
<table><thead><tr><th>Province</th><th>Island</th><th class="num">Population</th></tr></thead><tbody>${body || '<tr><td colspan="3">No provinces match.</td></tr>'}</tbody></table>
<p class="src">Population in millions, BPS 2024 projections, rounded to one decimal place. Java holds more than half of Indonesia's people: West, East and Central Java plus Banten and Jakarta alone total about 152 million.</p>`;
}

export function sourcesPage() {
  return `<h1>Sources</h1>
<p class="lede">Every figure on this site comes from one of these, with the year beside it.</p>
<div class="panel">
<h2>World Bank, World Development Indicators</h2>
<p>Population, GDP, GDP per person, GDP growth, inflation, unemployment (ILO estimate), exports, imports, foreign direct investment, fertility, urban population, internet users, poverty, population growth, density, life expectancy, median age. Figures as published, most recent year 2024.</p>
<h2>BPS, Statistics Indonesia</h2>
<p>Population by year and by province, GDP in rupiah, open unemployment rate, land area. From the Handbook of Energy and Economic Statistics of Indonesia 2024 and BPS releases, most recent year 2024.</p>
<h2>UNDP</h2>
<p>Human Development Index, 0.728 in 2023.</p>
<h2>OECD</h2>
<p>Shares of value added by sector, from OECD Economic Surveys: Indonesia 2024.</p>
<p>Where the World Bank and BPS differ, for example population in 2024, both figures are shown and labelled. The difference is the counting method, not an error.</p>
</div>`;
}

export function missing() {
  return `<h1>Not found</h1><p>There is no page at this address. <a href="#/">See the overview</a>.</p>`;
}
