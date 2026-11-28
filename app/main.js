// Indonesia in Numbers: hash routes, search and filters that work.
//
//   #/                overview
//   #/population       population by year and age structure
//   #/economy          economy indicators, searchable
//   #/people           health, education and daily life
//   #/regions          provinces, searchable and filterable by island
//   #/sources          where every figure comes from
//
// window.__shotReady is false while a page renders and true once it is
// on screen, so a screenshot script knows when to capture.

import { overviewPage, populationPage, economyPage, peoplePage, regionsPage, sourcesPage, missing } from './views.js';

const app = document.getElementById('app');
const filters = { q: '', island: '' };

function markActive() {
  const path = location.hash.split('?')[0] || '#/';
  document.querySelectorAll('.top nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === path);
  });
}

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  const path = hash.split('?')[0];
  let html;
  if (path === '#/' || path === '#') { html = overviewPage(); document.title = 'Indonesia in Numbers: Population, Economy, People'; }
  else if (path === '#/population') { html = populationPage(); document.title = 'Population | Indonesia in Numbers'; }
  else if (path === '#/economy') { html = economyPage(filters); document.title = 'Economy | Indonesia in Numbers'; }
  else if (path === '#/people') { html = peoplePage(); document.title = 'People | Indonesia in Numbers'; }
  else if (path === '#/regions') { html = regionsPage(filters); document.title = 'Regions | Indonesia in Numbers'; }
  else if (path === '#/sources') { html = sourcesPage(); document.title = 'Sources | Indonesia in Numbers'; }
  else html = missing();
  app.innerHTML = html;
  markActive();
  wire();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function wire() {
  const q = document.getElementById('f-q');
  if (q) {
    q.addEventListener('input', () => {
      filters.q = q.value;
      const pos = q.selectionStart;
      render();
      const next = document.getElementById('f-q');
      next.focus();
      next.setSelectionRange(pos, pos);
    });
  }
  const island = document.getElementById('f-island');
  if (island) island.addEventListener('change', (e) => { filters.island = e.target.value; render(); });
}

window.addEventListener('hashchange', render);
render();
