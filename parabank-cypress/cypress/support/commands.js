// Comandos reaproveitados pelos casos de teste.
// Seletores e mensagens conferidos no código-fonte oficial (github.com/parasoft/parabank).

// Gera um nome de usuário único, porque a base do site público é compartilhada
const gerarUsuario = () => `ct${Date.now()}${Cypress._.random(100, 999)}`

// Dados fictícios de cadastro. O campo SSN é o número de seguro social americano (não é CPF)
const dadosCadastro = (usuario, senha) => ({
  'customer.firstName': 'Maria',
  'customer.lastName': 'Teste',
  'customer.address.street': 'Rua das Flores, 100',
  'customer.address.city': 'Vitoria da Conquista',
  'customer.address.state': 'BA',
  'customer.address.zipCode': '45000000',
  'customer.phoneNumber': '77999990000',
  'customer.ssn': '123456789',
  'customer.username': usuario,
  'customer.password': senha,
  'repeatedPassword': senha
})

// Preenche e envia o formulário de cadastro.
// Os ids do ParaBank têm ponto (customer.firstName), por isso [id="..."] em vez de #id
Cypress.Commands.add('preencherCadastro', (usuario, senha) => {
  cy.visit('/register.htm')
  Object.entries(dadosCadastro(usuario, senha)).forEach(([id, valor]) => {
    cy.get(`[id="${id}"]`).clear().type(valor)
  })
  cy.get('input[type="submit"][value="Register"]').click()
})

// Pré-condição dos testes: cria um cliente novo e devolve { usuario, senha }.
// O cadastro já abre uma conta corrente inicial para o cliente
Cypress.Commands.add('criarCliente', () => {
  const usuario = gerarUsuario()
  const senha = 'Senha123'
  cy.preencherCadastro(usuario, senha)
  cy.contains('h1.title', `Welcome ${usuario}`).should('be.visible')
  cy.clearCookies()
  return cy.wrap({ usuario, senha })
})

// Login pela tela inicial (usado nos casos de autenticação)
Cypress.Commands.add('loginTela', (usuario, senha) => {
  cy.visit('/index.htm')
  if (usuario) cy.get('input[name="username"]').type(usuario)
  if (senha) cy.get('input[name="password"]').type(senha, { log: false })
  cy.get('input[type="submit"][value="Log In"]').click()
})

// Login com sessão em cache (usado como pré-condição nos demais casos)
Cypress.Commands.add('entrar', (usuario, senha) => {
  cy.session(usuario, () => {
    cy.loginTela(usuario, senha)
    cy.location('pathname').should('include', 'overview.htm')
  })
})

// Abre uma conta nova pela tela e devolve o número dela
Cypress.Commands.add('abrirConta', (tipo = 'CHECKING') => {
  cy.intercept('POST', '**/services_proxy/bank/createAccount*').as('criarConta')
  cy.visit('/openaccount.htm')
  cy.get('#type').select(tipo)
  // A lista de contas de origem é carregada por AJAX; espera ter ao menos uma opção
  cy.get('#fromAccountId option').should('have.length.at.least', 1)
  cy.get('input[type="button"][value="Open New Account"]').click()
  cy.wait('@criarConta').its('response.statusCode').should('eq', 200)
  // O número é escrito na tela por JavaScript logo depois da resposta; espera ele aparecer
  // (sem isso, às vezes o texto era lido ainda vazio e a conta de destino ficava '')
  return cy.get('#newAccountId')
    .should(($el) => expect($el.text().trim()).to.match(/^\d+$/))
    .invoke('text')
    .then((t) => t.trim())
})

// Consulta o saldo de uma conta pelo serviço interno do próprio ParaBank (usa a sessão do navegador)
Cypress.Commands.add('saldoConta', (contaId) => {
  return cy
    .request({ url: `/services_proxy/bank/accounts/${contaId}`, headers: { Accept: 'application/json' } })
    .its('body.balance')
    .then(Number)
})
