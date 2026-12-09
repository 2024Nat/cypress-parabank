const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    // Instância pública da Parasoft. Para a cópia local em Docker: npm run cy:run:local
    baseUrl: 'https://parabank.parasoft.com/parabank',
    viewportWidth: 1280,
    viewportHeight: 800,
    defaultCommandTimeout: 15000,
    pageLoadTimeout: 60000,
    // Vídeo e capturas servem de evidência para o relatório (pasta cypress/videos e cypress/screenshots)
    video: false,
    screenshotOnRunFailure: true,
    // A instância pública oscila; repete o teste falho até 2 vezes, só no modo run
    retries: { runMode: 2, openMode: 0 }
  }
})
