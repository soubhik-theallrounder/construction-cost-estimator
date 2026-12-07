# construction-cost-estimator

A web app for the first budget conversation on a house build. Give it the plot size, ground coverage, floors, finish quality and location, and it returns a total estimate, the split across trades (foundation, structure, masonry, finishes and so on), rough material quantities, and a build time.

**Live app:** https://soubhik-theallrounder.github.io/construction-cost-estimator/

## Read this before trusting a number
The per sq ft rates, the city factors and the material quantities are illustrative rules of thumb. They are good for deciding whether a plan is in the right range, not for ordering material or signing a contract. Replace the rates in `logic.js` with quotes from your area.

## Run it
Open `index.html` in a browser. `node test.js` runs the tests (trade shares add to 100 percent, cost rises with quality, metro location, basement and contingency, and so on).

MIT licensed.
