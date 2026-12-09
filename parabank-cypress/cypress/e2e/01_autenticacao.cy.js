// CT01, CT02 e CT03: Autenticação
describe('Autenticação', () => {
  let cliente

  before(() => {
    cy.criarCliente().then((c) => { cliente = c })
  })

  it('CT01: login com credenciais válidas', () => {
    cy.loginTela(cliente.usuario, cliente.senha)

    cy.location('pathname').should('include', 'overview.htm')
    cy.contains('h1.title', 'Accounts Overview').should('be.visible')
    cy.contains('a', 'Log Out').should('be.visible')
  })

  it('CT02: login com senha incorreta', () => {
    cy.loginTela(cliente.usuario, 'SenhaErrada999')

    cy.contains('h1.title', 'Error!').should('be.visible')
    cy.get('p.error').should('contain.text', 'The username and password could not be verified.')
    cy.contains('a', 'Log Out').should('not.exist')
  })

  it('CT03: login com campos vazios', () => {
    cy.loginTela() // sem usuário e sem senha

    cy.contains('h1.title', 'Error!').should('be.visible')
    cy.get('p.error').should('contain.text', 'Please enter a username and password.')
    cy.contains('a', 'Log Out').should('not.exist')
  })
})
