// CT09 e CT10: Transferência de valores
describe('Transferência de valores', () => {
  let cliente
  let contaOrigem
  let contaDestino

  before(() => {
    // Pré-condição: cliente com duas contas
    cy.criarCliente().then((c) => {
      cliente = c
      cy.loginTela(c.usuario, c.senha)
      cy.get('#accountTable tbody a').first().invoke('text').then((t) => { contaOrigem = t.trim() })
      cy.abrirConta('CHECKING').then((n) => { contaDestino = n })
    })
  })

  beforeEach(() => {
    cy.entrar(cliente.usuario, cliente.senha)
    cy.intercept('POST', '**/services_proxy/bank/transfer*').as('transferir')
    cy.visit('/transfer.htm')
    // As listas de contas são carregadas por AJAX
    cy.get('#fromAccountId option').should('have.length.at.least', 2)
    cy.get('#toAccountId option').should('have.length.at.least', 2)
  })

  it('CT09: transferência entre contas', () => {
    const valor = 25

    cy.saldoConta(contaOrigem).as('saldoOrigemAntes')
    cy.saldoConta(contaDestino).as('saldoDestinoAntes')

    cy.get('#amount').type(String(valor))
    cy.get('#fromAccountId').select(contaOrigem)
    cy.get('#toAccountId').select(contaDestino)
    cy.get('input[type="submit"][value="Transfer"]').click()

    cy.wait('@transferir').its('response.statusCode').should('eq', 200)
    cy.contains('h1.title', 'Transfer Complete!').should('be.visible')
    cy.get('#amountResult').should('have.text', '$25.00')
    cy.get('#fromAccountIdResult').should('have.text', contaOrigem)
    cy.get('#toAccountIdResult').should('have.text', contaDestino)

    // Oráculo forte: os saldos precisam ter mudado exatamente no valor transferido
    cy.get('@saldoOrigemAntes').then((antes) => {
      cy.saldoConta(contaOrigem).should((depois) => {
        expect(depois).to.be.closeTo(antes - valor, 0.001)
      })
    })
    cy.get('@saldoDestinoAntes').then((antes) => {
      cy.saldoConta(contaDestino).should((depois) => {
        expect(depois).to.be.closeTo(antes + valor, 0.001)
      })
    })
  })

  it('CT10: transferência sem informar o valor', () => {
    cy.saldoConta(contaOrigem).as('saldoAntes')

    cy.get('#amount').should('have.value', '')
    cy.get('#fromAccountId').select(contaOrigem)
    cy.get('#toAccountId').select(contaDestino)
    cy.get('input[type="submit"][value="Transfer"]').click()

    // A operação precisa ser rejeitada pelo servidor e não pode ser concluída
    cy.wait('@transferir').its('response.statusCode').should('be.gte', 400)
    cy.get('#showResult').should('not.be.visible')
    cy.contains('Transfer Complete!').should('not.be.visible')

    // Comportamento observado no código-fonte: em vez de "The amount cannot be empty.",
    // a tela mostra o erro genérico abaixo. Registrar como defeito de usabilidade no relatório
    cy.get('#showError').should('be.visible')
    cy.get('#showError p.error').should('contain.text', 'An internal error has occurred and has been logged.')

    // Saldo da conta de origem não pode ter mudado
    cy.get('@saldoAntes').then((antes) => {
      cy.saldoConta(contaOrigem).should('eq', antes)
    })
  })
})
