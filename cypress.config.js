const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'http://localhost:4200',
    video: true,
    specPattern: 'cypress/e2e/**/*.cy.{js,ts}',
  }
});
