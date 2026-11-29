const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://www.saucedemo.com',
    specPattern: [
      'cypress/e2e/login.cy.js',
      'cypress/e2e/inventory.cy.js',
      'cypress/e2e/shopping-cart.cy.js',
      'cypress/e2e/checkout.cy.js',
    ],
    supportFile: 'cypress/support/e2e.js',
    // Each spec logs in once and its tests build on one another (cart, then checkout).
    testIsolation: false,
  },
  chromeWebSecurity: false,
  video: false,
  viewportHeight: 800,
  viewportWidth: 1280,
  retries: { runMode: 1, openMode: 0 },
  reporter: 'mochawesome',
  reporterOptions: {
    reportDir: 'cypress/reports',
    reportFilename: 'cy-report',
    overwrite: false,
    html: false,
    json: true,
  },
});
