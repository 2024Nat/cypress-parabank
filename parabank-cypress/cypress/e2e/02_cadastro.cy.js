// CT04 e CT05: Cadastro de usuários
describe('Cadastro de usuários', () => {
  it('CT04: cadastro de novo cliente', () => {
    const usuario = `ct04${Date.now()}`
    cy.preencherCadastro(usuario, 'Senha123')

    cy.contains('h1.title', `Welcome ${usuario}`).should('be.visible')
    cy.contains('Your account was created successfully. You are now logged in.').should('be.visible')
    cy.contains('a', 'Log Out').should('be.visible')
  })

  it('CT05: cadastro com campos obrigatórios vazios', () => {
    cy.visit('/register.htm')
    cy.get('input[type="submit"][value="Register"]').click()

    // Mensagens que o validador do ParaBank exibe ao lado de cada campo
    const esperado = {
      'customer.firstName.errors': 'First name is required.',
      'customer.lastName.errors': 'Last name is required.',
      'customer.address.street.errors': 'Address is required.',
      'customer.address.city.errors': 'City is required.',
      'customer.address.state.errors': 'State is required.',
      'customer.address.zipCode.errors': 'Zip Code is required.',
      'customer.ssn.errors': 'Social Security Number is required.',
      'customer.username.errors': 'Username is required.',
      'customer.password.errors': 'Password is required.',
      'repeatedPassword.errors': 'Password confirmation is required.'
    }
    Object.entries(esperado).forEach(([id, mensagem]) => {
      cy.get(`[id="${id}"]`).should('have.text', mensagem)
    })

    // O cadastro não pode ter sido concluído
    cy.contains('Your account was created successfully').should('not.exist')
    cy.contains('a', 'Log Out').should('not.exist')
  })
})
