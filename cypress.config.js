const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: '46ncub',
  e2e: {
    reporter: 'cypress-mochawesome-reporter',
    reporterOptions:{
      charts: true,
      reportTitle: 'Projeto do Curso de Cypress',
      reportPageTitle: 'Projeto do Curso de Cypress'

    },
    baseUrl: "https://automationpratice.com.br",
    defaultCommandTimeout: 5000,
    setupNodeEvents(on, config) {
      // implement node event listeners here
      require('cypress-mochawesome-reporter/plugin')(on);
    },
  },
});
