// CT06, CT07 e CT08: Abertura, consulta de contas e consulta de saldo
describe('Contas', () => {
  let cliente

  before(() => {
    cy.criarCliente().then((c) => { cliente = c })
  })

  beforeEach(() => {
    cy.entrar(cliente.usuario, cliente.senha)
  })

  it('CT06: abertura de nova conta', () => {
    cy.abrirConta('SAVINGS').then((numero) => {
      cy.contains('h1.title', 'Account Opened!').should('be.visible')
      cy.contains('Congratulations, your account is now open.').should('be.visible')
      expect(numero, 'número da nova conta').to.match(/^\d+$/)
    })
  })

  it('CT07: consulta das contas disponíveis', () => {
    cy.intercept('GET', '**/services_proxy/bank/customers/*/accounts').as('contas')
    cy.visit('/overview.htm')

    // Oráculo: a tabela precisa mostrar exatamente as contas que o servidor devolveu
    cy.wait('@contas').then(({ response }) => {
      expect(response.statusCode).to.eq(200)
      const contas = response.body
      expect(contas.length, 'quantidade de contas').to.be.at.least(1)

      cy.get('#accountTable tbody a[href*="activity.htm?id="]').should('have.length', contas.length)
      contas.forEach((conta) => {
        cy.contains('#accountTable tbody a', String(conta.id))
          .parents('tr')
          .find('td')
          .eq(1)
          .invoke('text')
          .should('match', /^-?\$\d+\.\d{2}$/)
      })
    })
    cy.contains('#accountTable tbody td', 'Total').should('be.visible')
  })

  it('CT08: consulta de saldo bancário', () => {
    cy.visit('/overview.htm')

    // Guarda número e saldo da primeira conta mostrados na visão geral
    cy.get('#accountTable tbody tr').first().within(() => {
      cy.get('td').eq(0).invoke('text').then((t) => cy.wrap(t.trim()).as('numero'))
      cy.get('td').eq(1).invoke('text').then((t) => cy.wrap(t.trim()).as('saldo'))
    })

    cy.get('@numero').then((numero) => {
      cy.contains('#accountTable tbody a', numero).click()
      cy.location('search').should('include', `id=${numero}`)
      cy.contains('h1.title', 'Account Details').should('be.visible')

      // Oráculo: detalhe da conta coerente com a visão geral
      cy.get('#accountId').should('have.text', numero)
      cy.get('@saldo').then((saldo) => {
        cy.get('#balance').should('have.text', saldo)
      })
      cy.get('#availableBalance').invoke('text').should('match', /^\$\d+\.\d{2}$/)
    })
  })
})
