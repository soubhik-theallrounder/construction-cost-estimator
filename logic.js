// Rough construction cost and material estimator. No dependencies.
// All rates are illustrative starting points. Replace them with local quotes.
const TIERS = { Basic: 1500, Standard: 1950, Premium: 2700 };       // Rs per sq ft of built-up area
const CITY = { "Metro city": 1.15, "Tier 2 city": 1.0, "Smaller town": 0.9 };
const TRADES = [
  ["Excavation and foundation", 12], ["RCC structure", 28], ["Masonry", 10], ["Plaster and finishes", 12],
  ["Flooring", 8], ["Doors and windows", 7], ["Electrical", 8], ["Plumbing and sanitary", 6], ["Painting", 5], ["Site work and misc", 4],
];
// Rules of thumb per sq ft of built-up area for a framed residential building
const MATERIALS = [["Cement (50 kg bags)", 0.4], ["Steel (kg)", 4.0], ["Sand (cubic ft)", 1.8], ["Aggregate (cubic ft)", 1.35], ["Bricks (nos)", 8]];

function estimate(o) {
  const rate = TIERS[o.tier] * CITY[o.city];
  const builtUp = o.plotArea * o.floors * (o.coverage / 100) + (o.basement ? o.plotArea * (o.coverage / 100) * 1.0 : 0);
  const baseCost = builtUp * rate + (o.basement ? o.plotArea * (o.coverage / 100) * rate * 0.25 : 0);
  const contingency = baseCost * o.contingency / 100;
  const total = baseCost + contingency;
  const trades = TRADES.map(([name, share]) => ({ name, share, cost: baseCost * share / 100 }));
  const materials = MATERIALS.map(([name, per]) => ({ name, qty: per * builtUp }));
  const months = Math.round(6 + o.floors * 3 + (o.basement ? 2 : 0) + builtUp / 6000);
  return { rate, builtUp, baseCost, contingency, total, trades, materials, months, perSqft: total / builtUp };
}
if (typeof module !== "undefined") module.exports = { TIERS, CITY, TRADES, MATERIALS, estimate };
