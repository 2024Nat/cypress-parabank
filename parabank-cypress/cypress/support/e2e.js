import './commands'

// Evidência: tira uma captura da tela final de cada CT que passou.
// Os que falham já são capturados automaticamente (screenshotOnRunFailure no cypress.config.js).
// Arquivos em cypress/screenshots/<arquivo de teste>/<título do CT>.png
afterEach(function () {
  if (this.currentTest.state === 'passed') {
    cy.screenshot(this.currentTest.title.replace(/[:\\/*?"<>|]/g, ''), { capture: 'runner' })
  }
})
