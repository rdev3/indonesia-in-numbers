// Indonesia in numbers. Every figure is from the World Bank's
// World Development Indicators or from BPS (Statistics Indonesia),
// with the year and source shown beside it. Figures are as
// published; where two sources differ, both are shown and labelled.

export const SOURCES = 'World Bank WDI and BPS (Statistics Indonesia), figures as published for 2024 unless stated.';

export const KEY = [
  { label: 'Population', value: '283.5m', note: '2024, World Bank. BPS mid-year count: 281.6m.' },
  { label: 'GDP', value: '$1.40tn', note: '2024, current US$, World Bank.' },
  { label: 'GDP per person', value: '$4,925', note: '2024, current US$, World Bank.' },
  { label: 'GDP growth', value: '5.0%', note: '2024, World Bank. BPS: 5.03%.' },
  { label: 'Inflation', value: '2.2%', note: '2024, consumer prices, World Bank.' },
  { label: 'Life expectancy', value: '71.3 years', note: '2024, World Bank.' },
];

export const GROWTH = [
  { year: 2019, value: 5.02 },
  { year: 2020, value: -2.07 },
  { year: 2021, value: 3.69 },
  { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 },
  { year: 2024, value: 5.03 },
];

export const POPULATION = [
  { year: 2020, value: 271.1 },
  { year: 2021, value: 272.7 },
  { year: 2022, value: 275.8 },
  { year: 2023, value: 278.7 },
  { year: 2024, value: 281.6 },
];

export const AGE = [
  { group: '0-14 years', share: 24.6, note: 'About 70 million children' },
  { group: '15-64 years', share: 68.1, note: 'Working-age population' },
  { group: '65 years and over', share: 7.3, note: 'About 21 million people' },
];

export const SECTORS = [
  { name: 'Services', share: 44.8 },
  { name: 'Industry, including construction', share: 42.1 },
  { name: 'Agriculture, forestry and fishing', share: 13.1 },
];

export const ECONOMY = [
  { indicator: 'GDP', value: '$1.40 trillion', year: '2024', source: 'World Bank' },
  { indicator: 'GDP per person', value: '$4,925', year: '2024', source: 'World Bank' },
  { indicator: 'GDP growth', value: '5.0%', year: '2024', source: 'World Bank' },
  { indicator: 'Inflation, consumer prices', value: '2.2%', year: '2024', source: 'World Bank' },
  { indicator: 'Unemployment, ILO estimate', value: '3.3%', year: '2024', source: 'World Bank / ILO' },
  { indicator: 'Unemployment, BPS open rate', value: '4.9%', year: '2024', source: 'BPS' },
  { indicator: 'Exports of goods and services', value: '22.2% of GDP', year: '2024', source: 'World Bank' },
  { indicator: 'Imports of goods and services', value: '20.4% of GDP', year: '2024', source: 'World Bank' },
  { indicator: 'Foreign direct investment, net inflows', value: '$24.2 billion', year: '2024', source: 'World Bank' },
  { indicator: 'GDP in rupiah', value: 'Rp 22,139 trillion', year: '2024', source: 'BPS' },
];

export const PEOPLE = [
  { indicator: 'Life expectancy at birth', value: '71.3 years', year: '2024', source: 'World Bank' },
  { indicator: 'Human Development Index', value: '0.728', year: '2023', source: 'UNDP' },
  { indicator: 'Fertility rate', value: '2.1 births per woman', year: '2023', source: 'World Bank' },
  { indicator: 'Median age', value: '29.8 years', year: '2023', source: 'World Bank' },
  { indicator: 'Urban population', value: '58.8%', year: '2024', source: 'World Bank' },
  { indicator: 'Internet users', value: '72.8% of population', year: '2024', source: 'World Bank' },
  { indicator: 'Poverty, $2.15 a day', value: '4.0%', year: '2025', source: 'World Bank' },
  { indicator: 'Population growth', value: '0.8% a year', year: '2024', source: 'World Bank' },
  { indicator: 'Population density', value: '148.6 people per km²', year: '2023', source: 'World Bank' },
  { indicator: 'Land area', value: '1,892,410 km²', year: '2024', source: 'BPS' },
];

export const PROVINCES = [
  { name: 'West Java', pop: 49.9, island: 'Java' },
  { name: 'East Java', pop: 41.8, island: 'Java' },
  { name: 'Central Java', pop: 38.0, island: 'Java' },
  { name: 'North Sumatra', pop: 15.6, island: 'Sumatra' },
  { name: 'Banten', pop: 12.4, island: 'Java' },
  { name: 'Jakarta', pop: 10.6, island: 'Java' },
  { name: 'South Sulawesi', pop: 9.5, island: 'Sulawesi' },
  { name: 'Lampung', pop: 9.3, island: 'Sumatra' },
  { name: 'South Sumatra', pop: 8.9, island: 'Sumatra' },
  { name: 'Riau', pop: 7.1, island: 'Sumatra' },
  { name: 'West Sumatra', pop: 5.8, island: 'Sumatra' },
  { name: 'East Kalimantan', pop: 4.0, island: 'Kalimantan' },
  { name: 'Bali', pop: 4.4, island: 'Bali' },
  { name: 'West Kalimantan', pop: 5.8, island: 'Kalimantan' },
  { name: 'South Kalimantan', pop: 4.3, island: 'Kalimantan' },
  { name: 'Aceh', pop: 5.6, island: 'Sumatra' },
  { name: 'Papua', pop: 1.1, island: 'Papua' },
  { name: 'North Maluku', pop: 1.4, island: 'Maluku' },
];
