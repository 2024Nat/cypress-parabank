# ParaBank: casos de teste CT01 a CT10 com Cypress

Requisito: Node.js 22 ou 24 (LTS).

## Instalar
    npm install

## Executar
    npx cypress open      (interface gráfica: E2E Testing, escolha o navegador e o arquivo)
    npm run cy:run        (linha de comando, gera vídeos em cypress/videos)

## Executar contra cópia local (recomendado para a apresentação)
    docker run -d -p 8080:8080 -p 61616:61616 -p 9001:9001 parasoft/parabank
    npm run cy:run:local

## Mapa dos arquivos
    01_autenticacao.cy.js     CT01, CT02, CT03
    02_cadastro.cy.js         CT04, CT05
    03_contas.cy.js           CT06, CT07, CT08
    04_transferencia.cy.js    CT09, CT10

Cada arquivo cria o próprio cliente de teste, então os arquivos podem ser executados
em qualquer ordem e não dependem de usuário pré-existente no site.

---

# Planejamento dos casos de teste – ParaBank

| | |
|---|---|
| **Disciplina** | Qualidade de Software |
| **Curso** | Bacharelado em Sistemas de Informação |
| **Instituição** | Instituto Federal da Bahia – IFBA |
| **Aplicação** | ParaBank – Parasoft |
| **Endereço** | https://parabank.parasoft.com/parabank/ |
| **Ferramenta de automação** | Cypress |
| **Linguagem** | JavaScript |

## 1. Objetivo

O objetivo deste planejamento é definir casos de teste funcionais para avaliar o comportamento da aplicação ParaBank, verificando suas principais funcionalidades por meio de cenários positivos e negativos.

Serão elaborados 15 casos de teste, dos quais 10 serão automatizados utilizando Cypress e 5 serão executados manualmente. Para cada caso serão definidos os dados de entrada, as pré-condições, os passos de execução e os resultados esperados.

## 2. Casos de teste

### CT01 – Login com credenciais válidas

- **Funcionalidade:** Autenticação.
- **Objetivo:** Verificar se o sistema permite o acesso de um usuário cadastrado.
- **Pré-condições:** Possuir um usuário previamente cadastrado.
- **Dados de entrada:** Usuário e senha válidos.
- **Passos para execução:**
  1. Acessar a página inicial do ParaBank.
  2. Informar o nome de usuário.
  3. Informar a senha.
  4. Clicar no botão Login.
- **Resultado esperado:** O sistema deverá permitir o acesso e apresentar a área autenticada do cliente.
- **Tipo:** Positivo.
- **Execução:** Automatizado (Cypress).
- **Resultado obtido:** A preencher.
- **Status:** Não executado.

### CT02 – Login com senha incorreta

- **Funcionalidade:** Autenticação.
- **Objetivo:** Verificar se o sistema identifica credenciais inválidas.
- **Pré-condições:** Possuir um usuário cadastrado.
- **Dados de entrada:** Usuário válido e senha incorreta.
- **Passos para execução:**
  1. Acessar o ParaBank.
  2. Informar um usuário cadastrado.
  3. Informar uma senha incorreta.
  4. Clicar em Login.
- **Resultado esperado:** O sistema deverá impedir o acesso e apresentar uma mensagem de erro.
- **Tipo:** Negativo.
- **Execução:** Automatizado (Cypress).
- **Resultado obtido:** A preencher.
- **Status:** Não executado.

### CT03 – Login com campos vazios

- **Funcionalidade:** Autenticação.
- **Objetivo:** Verificar o comportamento do sistema quando o usuário tenta acessar sem informar as credenciais.
- **Pré-condições:** Estar na página inicial do ParaBank.
- **Dados de entrada:** Usuário vazio e senha vazia.
- **Passos para execução:**
  1. Acessar o ParaBank.
  2. Deixar os campos de usuário e senha vazios.
  3. Clicar em Login.
- **Resultado esperado:** O sistema deverá impedir a autenticação e apresentar uma mensagem de validação.
- **Tipo:** Negativo.
- **Execução:** Automatizado (Cypress).
- **Resultado obtido:** A preencher.
- **Status:** Não executado.

### CT04 – Cadastro de novo cliente

- **Funcionalidade:** Cadastro de usuários.
- **Objetivo:** Verificar se o sistema permite cadastrar um novo cliente com informações válidas.
- **Pré-condições:** Estar na página inicial e possuir dados fictícios ainda não cadastrados.
- **Dados de entrada:** Nome, endereço, cidade, estado, CEP, telefone, CPF fictício, usuário e senha.
- **Passos para execução:**
  1. Acessar a opção Register.
  2. Preencher os campos solicitados.
  3. Informar usuário e senha.
  4. Confirmar a senha.
  5. Clicar em Register.
- **Resultado esperado:** O sistema deverá concluir o cadastro e apresentar uma confirmação.
- **Tipo:** Positivo.
- **Execução:** Automatizado (Cypress).
- **Resultado obtido:** A preencher.
- **Status:** Não executado.

### CT05 – Cadastro com campos obrigatórios vazios

- **Funcionalidade:** Cadastro de usuários.
- **Objetivo:** Verificar se o sistema impede o cadastro quando informações obrigatórias não são preenchidas.
- **Pré-condições:** Estar na página de cadastro.
- **Dados de entrada:** Formulário com campos obrigatórios vazios.
- **Passos para execução:**
  1. Acessar Register.
  2. Deixar os campos obrigatórios vazios.
  3. Clicar em Register.
- **Resultado esperado:** O sistema deverá impedir a conclusão do cadastro e apresentar as validações necessárias.
- **Tipo:** Negativo.
- **Execução:** Automatizado (Cypress).
- **Resultado obtido:** A preencher.
- **Status:** Não executado.

### CT06 – Abertura de nova conta

- **Funcionalidade:** Abertura de contas.
- **Objetivo:** Verificar se o sistema permite abrir uma nova conta bancária.
- **Pré-condições:** Estar autenticado e possuir uma conta de origem disponível.
- **Dados de entrada:** Tipo de conta e conta de origem válidos.
- **Passos para execução:**
  1. Acessar a opção Open New Account.
  2. Selecionar o tipo de conta.
  3. Selecionar a conta de origem.
  4. Clicar em Open New Account.
- **Resultado esperado:** O sistema deverá criar uma nova conta e apresentar seu número.
- **Tipo:** Positivo.
- **Execução:** Automatizado (Cypress).
- **Resultado obtido:** A preencher.
- **Status:** Não executado.

### CT07 – Consulta das contas disponíveis

- **Funcionalidade:** Consulta de contas.
- **Objetivo:** Verificar se o cliente consegue visualizar suas contas cadastradas.
- **Pré-condições:** Estar autenticado e possuir pelo menos uma conta.
- **Dados de entrada:** Usuário autenticado.
- **Passos para execução:**
  1. Acessar a opção Accounts Overview.
  2. Observar as contas apresentadas.
  3. Verificar os números e as informações disponíveis.
- **Resultado esperado:** O sistema deverá apresentar as contas vinculadas ao cliente.
- **Tipo:** Positivo.
- **Execução:** Automatizado (Cypress).
- **Resultado obtido:** A preencher.
- **Status:** Não executado.

### CT08 – Consulta de saldo bancário

- **Funcionalidade:** Consulta de saldo.
- **Objetivo:** Verificar se o sistema apresenta corretamente o saldo de uma conta.
- **Pré-condições:** Estar autenticado e possuir uma conta cadastrada.
- **Dados de entrada:** Número de uma conta válida.
- **Passos para execução:**
  1. Acessar Accounts Overview.
  2. Selecionar uma conta disponível.
  3. Consultar as informações apresentadas.
- **Resultado esperado:** O sistema deverá apresentar as informações da conta, incluindo o saldo disponível.
- **Tipo:** Positivo.
- **Execução:** Automatizado (Cypress).
- **Resultado obtido:** A preencher.
- **Status:** Não executado.

### CT09 – Transferência entre contas

- **Funcionalidade:** Transferência de valores.
- **Objetivo:** Verificar se o sistema permite transferir dinheiro entre contas.
- **Pré-condições:** Estar autenticado e possuir duas contas disponíveis.
- **Dados de entrada:** Conta de origem, conta de destino e valor positivo.
- **Passos para execução:**
  1. Acessar Transfer Funds.
  2. Informar o valor da transferência.
  3. Selecionar a conta de origem.
  4. Selecionar a conta de destino.
  5. Confirmar a operação.
- **Resultado esperado:** O sistema deverá processar a transferência e apresentar uma confirmação da operação.
- **Tipo:** Positivo.
- **Execução:** Automatizado (Cypress).
- **Resultado obtido:** A preencher.
- **Status:** Não executado.

### CT10 – Transferência sem informar o valor

- **Funcionalidade:** Transferência de valores.
- **Objetivo:** Verificar se o sistema trata adequadamente uma transferência sem valor informado.
- **Pré-condições:** Estar autenticado e acessar a funcionalidade Transfer Funds.
- **Dados de entrada:** Campo de valor vazio e contas selecionadas.
- **Passos para execução:**
  1. Acessar Transfer Funds.
  2. Deixar o campo de valor vazio.
  3. Selecionar as contas de origem e destino.
  4. Tentar confirmar a transferência.
- **Resultado esperado:** O sistema deverá impedir ou rejeitar a operação sem valor informado.
- **Tipo:** Negativo.
- **Execução:** Automatizado (Cypress).
- **Resultado obtido:** A preencher.
- **Status:** Não executado.

### CT11 – Pagamento de contas

- **Funcionalidade:** Pagamento de contas.
- **Objetivo:** Verificar se o sistema permite realizar o pagamento de uma conta.
- **Pré-condições:** Estar autenticado e possuir uma conta disponível.
- **Dados de entrada:** Dados fictícios do beneficiário, endereço, cidade, estado, CEP, telefone, número da conta e valor do pagamento.
- **Passos para execução:**
  1. Acessar Bill Pay.
  2. Preencher os dados do beneficiário.
  3. Informar os dados da conta.
  4. Informar o valor do pagamento.
  5. Selecionar a conta de origem.
  6. Confirmar o pagamento.
- **Resultado esperado:** O sistema deverá processar o pagamento e apresentar uma confirmação.
- **Tipo:** Positivo.
- **Execução:** Manual.
- **Resultado obtido:** A preencher.
- **Status:** Não executado.

### CT12 – Consulta do histórico de transações

- **Funcionalidade:** Consulta de transações.
- **Objetivo:** Verificar se o sistema apresenta o histórico de movimentações de uma conta.
- **Pré-condições:** Estar autenticado e possuir uma conta com movimentações.
- **Dados de entrada:** Número de uma conta válida.
- **Passos para execução:**
  1. Acessar Accounts Overview.
  2. Selecionar uma conta.
  3. Consultar a área de transações.
  4. Verificar as movimentações apresentadas.
- **Resultado esperado:** O sistema deverá apresentar as transações relacionadas à conta selecionada.
- **Tipo:** Positivo.
- **Execução:** Manual.
- **Resultado obtido:** A preencher.
- **Status:** Não executado.

### CT13 – Atualização dos dados pessoais

- **Funcionalidade:** Atualização de informações do cliente.
- **Objetivo:** Verificar se o sistema permite atualizar os dados cadastrais.
- **Pré-condições:** Estar autenticado.
- **Dados de entrada:** Novo endereço, cidade, estado, CEP e telefone fictícios.
- **Passos para execução:**
  1. Acessar Update Contact Info.
  2. Alterar os dados disponíveis.
  3. Clicar em Update Profile.
  4. Verificar a confirmação apresentada.
- **Resultado esperado:** O sistema deverá salvar as alterações e apresentar uma confirmação.
- **Tipo:** Positivo.
- **Execução:** Manual.
- **Resultado obtido:** A preencher.
- **Status:** Não executado.

### CT14 – Encerramento da sessão

- **Funcionalidade:** Logout.
- **Objetivo:** Verificar se o sistema permite encerrar a sessão do usuário.
- **Pré-condições:** Estar autenticado.
- **Dados de entrada:** Usuário com sessão ativa.
- **Passos para execução:**
  1. Acessar a área autenticada.
  2. Clicar na opção Log Out.
  3. Observar a página apresentada.
- **Resultado esperado:** O sistema deverá encerrar a sessão e retornar à página de acesso.
- **Tipo:** Positivo.
- **Execução:** Manual.
- **Resultado obtido:** A preencher.
- **Status:** Não executado.

### CT15 – Pagamento sem preencher os dados obrigatórios

- **Funcionalidade:** Pagamento de contas.
- **Objetivo:** Verificar se o sistema impede o envio de um pagamento sem informações obrigatórias.
- **Pré-condições:** Estar autenticado e acessar Bill Pay.
- **Dados de entrada:** Formulário de pagamento com campos obrigatórios vazios.
- **Passos para execução:**
  1. Acessar Bill Pay.
  2. Deixar os campos obrigatórios vazios.
  3. Tentar enviar o formulário.
  4. Observar o comportamento apresentado.
- **Resultado esperado:** O sistema deverá impedir ou rejeitar o pagamento sem os dados necessários, apresentando as validações correspondentes.
- **Tipo:** Negativo.
- **Execução:** Manual.
- **Resultado obtido:** A preencher.
- **Status:** Não executado.

## 3. Resumo da distribuição dos testes

| Classificação | Quantidade |
|---|---|
| Casos de teste planejados | 15 |
| Testes positivos | 11 |
| Testes negativos | 4 |
| Testes automatizados com Cypress | 10 |
| Testes executados manualmente | 5 |

## 4. Observações

Os casos de teste foram planejados considerando as funcionalidades disponibilizadas pelo ParaBank. Os dados utilizados deverão ser exclusivamente fictícios.

Os resultados obtidos e os respectivos status serão preenchidos somente após a execução dos testes.

Durante a execução, poderão ser necessários ajustes nos dados de entrada, nas etapas ou nos resultados esperados, conforme as validações e os comportamentos efetivamente apresentados pela aplicação.

Os testes automatizados serão implementados utilizando JavaScript e Cypress, com verificações que permitam comparar os resultados apresentados pelo sistema com os resultados esperados.

## 5. Considerações finais

O planejamento dos casos de teste permite organizar as verificações das principais funcionalidades do ParaBank, contemplando situações positivas e negativas. A combinação de testes automatizados e manuais possibilitará avaliar o comportamento da aplicação em diferentes situações, registrar possíveis inconsistências e reunir evidências para análise da qualidade do software.
