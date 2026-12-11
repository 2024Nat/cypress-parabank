# ParaBank: casos de teste CT01 a CT15 (Cypress e manuais)

| | |
|---|---|
| **Disciplina** | Qualidade de Software |
| **Curso** | Bacharelado em Sistemas de Informação |
| **Instituição** | Instituto Federal da Bahia – IFBA |
| **Aplicação** | ParaBank – Parasoft |
| **Endereço** | https://parabank.parasoft.com/parabank/ |
| **Ferramenta de automação** | Cypress 15 |
| **Linguagem** | JavaScript |

O relatório completo (exploração da aplicação, cenários, análise de falhas, defeitos e resultados) está em [RELATORIO.md](RELATORIO.md). As capturas de tela dos testes manuais estão em [EVIDENCIAS_MANUAIS.md](EVIDENCIAS_MANUAIS.md).

## Como executar

### 1. Obter os arquivos do repositório

    git clone https://github.com/2024Nat/cypress-parabank.git
    cd cypress-parabank

### 2. Instalar as dependências

Requisito: Node.js 22 ou 24 (LTS) instalado.

    npm install

### 3. Ligar a cópia local do ParaBank (necessário)

O site público do ParaBank (parabank.parasoft.com) passou a usar uma verificação de segurança do Cloudflare ("Confirme que é humano"), que bloqueia navegadores automatizados como o Cypress. Por isso, **os testes automatizados precisam ser executados na cópia local oficial do ParaBank**,[evidencias/ambiente/cloudflare_bloqueio_cypress.png](evidencias/ambiente/cloudflare_bloqueio_cypress.png).

Requisito: [Docker Desktop](https://www.docker.com/products/docker-desktop/) instalado e aberto.

    docker run -d -p 8080:8080 -p 61616:61616 -p 9001:9001 parasoft/parabank

Na primeira vez, o Docker baixa a imagem oficial da Parasoft. Depois de alguns segundos, confira se o ParaBank abriu no navegador: http://localhost:8080/parabank

### 4. Abrir o Cypress (interface gráfica)

    npm run cy:open:local

Na janela do Cypress, escolha **E2E Testing**, depois o navegador e, por fim, o arquivo de teste que quer executar. Clicar em um arquivo executa só ele.

### 5. Executar todos os testes automatizados (linha de comando)

    npm run cy:run:local

Os vídeos ficam em `cypress/videos` e as capturas de tela em `cypress/screenshots`.

### 6. Executar um arquivo de teste por vez (linha de comando)

Use a opção `--spec` com o caminho do arquivo:

    npx cypress run --spec cypress/e2e/01_autenticacao.cy.js --config baseUrl=http://localhost:8080/parabank
    npx cypress run --spec cypress/e2e/02_cadastro.cy.js --config baseUrl=http://localhost:8080/parabank
    npx cypress run --spec cypress/e2e/03_contas.cy.js --config baseUrl=http://localhost:8080/parabank
    npx cypress run --spec cypress/e2e/04_transferencia.cy.js --config baseUrl=http://localhost:8080/parabank

### 7. Desligar a cópia local (opcional)

    docker ps
    docker stop <CONTAINER ID mostrado pelo comando anterior>

### Executar no site público

Os comandos sem o endereço local (`npx cypress open`, `npm run cy:run` e `npx cypress run --spec <arquivo>`) usam o site público. Eles só funcionam se o site não estiver exibindo a verificação do Cloudflare.

## Mapa dos arquivos

| Arquivo | Casos de teste |
|---|---|
| `cypress/e2e/01_autenticacao.cy.js` | CT01, CT02, CT03 |
| `cypress/e2e/02_cadastro.cy.js` | CT04, CT05 |
| `cypress/e2e/03_contas.cy.js` | CT06, CT07, CT08 |
| `cypress/e2e/04_transferencia.cy.js` | CT09, CT10 |
| `cypress/support/commands.js` | Comandos reaproveitados (criar cliente, login, abrir conta, consultar saldo) |
| `cypress/support/e2e.js` | Captura de tela automática ao final de cada caso aprovado |

Cada arquivo cria o próprio cliente de teste, então os arquivos podem ser executados em qualquer ordem e não dependem de um usuário pré-existente no site.

---

# Planejamento e execução dos casos de teste

## 1. Objetivo

Definir e executar casos de teste funcionais para avaliar as principais funcionalidades do ParaBank, com cenários positivos e negativos.

Foram planejados 15 casos de teste: 10 automatizados com Cypress e 5 para execução manual. Para cada caso foram definidos os dados de entrada, as pré-condições, os passos de execução e o resultado esperado.

## 2. Casos de teste

### CT01 – Login com credenciais válidas

- **Funcionalidade:** Autenticação.
- **Objetivo:** Verificar se o sistema permite o acesso de um usuário cadastrado.
- **Pré-condições:** Possuir um usuário previamente cadastrado (criado pelo próprio teste).
- **Dados de entrada:** Usuário e senha válidos (`Senha123`).
- **Passos para execução:**
  1. Acessar a página inicial do ParaBank.
  2. Informar o nome de usuário.
  3. Informar a senha.
  4. Clicar no botão Log In.
- **Resultado esperado:** O sistema deverá permitir o acesso e direcionar o usuário para a área autenticada (Accounts Overview).
- **Tipo:** Positivo.
- **Execução:** Automatizado (Cypress).
- **Resultado obtido:** O endereço passou a conter `overview.htm`, o título *Accounts Overview* e o link *Log Out* foram exibidos.
- **Status:** Aprovado.

### CT02 – Login com senha incorreta

- **Funcionalidade:** Autenticação.
- **Objetivo:** Verificar se o sistema identifica credenciais inválidas.
- **Pré-condições:** Possuir um usuário cadastrado.
- **Dados de entrada:** Usuário válido e a senha incorreta `SenhaErrada999`.
- **Passos para execução:**
  1. Acessar o ParaBank.
  2. Informar um usuário cadastrado.
  3. Informar uma senha incorreta.
  4. Clicar em Log In.
- **Resultado esperado:** O sistema deverá impedir o acesso e apresentar uma mensagem informando que as credenciais são inválidas.
- **Tipo:** Negativo.
- **Execução:** Automatizado (Cypress).
- **Resultado obtido:** Foram exibidos o título *Error!* e a mensagem *"The username and password could not be verified."*. O link *Log Out* não apareceu.
- **Status:** Aprovado.

### CT03 – Login com campos vazios

- **Funcionalidade:** Autenticação.
- **Objetivo:** Verificar o comportamento do sistema quando o usuário tenta acessar sem informar as credenciais.
- **Pré-condições:** Estar na página inicial do ParaBank.
- **Dados de entrada:** Usuário vazio e senha vazia.
- **Passos para execução:**
  1. Acessar o ParaBank.
  2. Deixar os campos de usuário e senha vazios.
  3. Clicar em Log In.
- **Resultado esperado:** O sistema deverá impedir a autenticação e apresentar uma mensagem de validação.
- **Tipo:** Negativo.
- **Execução:** Automatizado (Cypress).
- **Resultado obtido:** Foram exibidos o título *Error!* e a mensagem *"Please enter a username and password."*. O acesso não foi permitido.
- **Status:** Aprovado.

### CT04 – Cadastro de novo cliente

- **Funcionalidade:** Cadastro de usuários.
- **Objetivo:** Verificar se o sistema permite cadastrar um novo cliente com informações válidas.
- **Pré-condições:** Estar na página inicial e possuir dados fictícios ainda não cadastrados.
- **Dados de entrada:** Nome (Maria), sobrenome (Teste), endereço, cidade, estado (BA), CEP, telefone, SSN fictício (número de seguro social americano, 9 dígitos; o ParaBank não usa CPF), usuário único `ct04<timestamp>` e senha `Senha123`.
- **Passos para execução:**
  1. Acessar a opção Register.
  2. Preencher os campos solicitados.
  3. Informar usuário e senha.
  4. Confirmar a senha.
  5. Clicar em Register.
- **Resultado esperado:** O sistema deverá concluir o cadastro e apresentar uma confirmação.
- **Tipo:** Positivo.
- **Execução:** Automatizado (Cypress).
- **Resultado obtido:** Foram exibidos *"Welcome ct04…"* e *"Your account was created successfully. You are now logged in."*. O usuário ficou logado.
- **Status:** Aprovado.

### CT05 – Cadastro com campos obrigatórios vazios

- **Funcionalidade:** Cadastro de usuários.
- **Objetivo:** Verificar se o sistema impede o cadastro quando informações obrigatórias não são preenchidas.
- **Pré-condições:** Estar na página de cadastro.
- **Dados de entrada:** Formulário com todos os campos vazios.
- **Passos para execução:**
  1. Acessar Register.
  2. Deixar os campos obrigatórios vazios.
  3. Clicar em Register.
- **Resultado esperado:** O sistema deverá impedir o envio do formulário e apresentar uma mensagem para cada campo obrigatório.
- **Tipo:** Negativo.
- **Execução:** Automatizado (Cypress).
- **Resultado obtido:** Foram exibidas as 10 mensagens de validação esperadas (nome, sobrenome, endereço, cidade, estado, CEP, SSN, usuário, senha e confirmação de senha). Nenhuma conta foi criada.
- **Status:** Aprovado.

### CT06 – Abertura de nova conta

- **Funcionalidade:** Abertura de contas.
- **Objetivo:** Verificar se o sistema permite abrir uma nova conta bancária.
- **Pré-condições:** Estar autenticado e possuir uma conta de origem disponível.
- **Dados de entrada:** Tipo de conta *SAVINGS* e conta de origem padrão.
- **Passos para execução:**
  1. Acessar a opção Open New Account.
  2. Selecionar o tipo de conta.
  3. Selecionar a conta de origem.
  4. Clicar em Open New Account.
- **Resultado esperado:** O sistema deverá criar uma nova conta e apresentar seu número.
- **Tipo:** Positivo.
- **Execução:** Automatizado (Cypress).
- **Resultado obtido:** O servidor respondeu com código 200. Foram exibidos *"Account Opened!"*, *"Congratulations, your account is now open."* e o número da nova conta (somente dígitos).
- **Status:** Aprovado.

### CT07 – Consulta das contas disponíveis

- **Funcionalidade:** Consulta de contas.
- **Objetivo:** Verificar se o cliente consegue visualizar suas contas cadastradas.
- **Pré-condições:** Estar autenticado e possuir pelo menos uma conta.
- **Dados de entrada:** Usuário autenticado.
- **Passos para execução:**
  1. Acessar a opção Accounts Overview.
  2. Observar as contas apresentadas.
  3. Verificar os números e as informações disponíveis.
- **Resultado esperado:** O sistema deverá apresentar todas as contas vinculadas ao cliente, com seus saldos.
- **Tipo:** Positivo.
- **Execução:** Automatizado (Cypress).
- **Resultado obtido:** A tabela mostrou exatamente as contas devolvidas pelo servidor, cada uma com saldo no formato `$0.00`, além da linha *Total*.
- **Status:** Aprovado.

### CT08 – Consulta de saldo bancário

- **Funcionalidade:** Consulta de saldo.
- **Objetivo:** Verificar se o sistema apresenta corretamente o saldo de uma conta.
- **Pré-condições:** Estar autenticado e possuir uma conta cadastrada.
- **Dados de entrada:** Número da primeira conta listada.
- **Passos para execução:**
  1. Acessar Accounts Overview.
  2. Selecionar uma conta disponível.
  3. Consultar as informações apresentadas.
- **Resultado esperado:** O sistema deverá apresentar os detalhes da conta, com o mesmo saldo exibido na visão geral.
- **Tipo:** Positivo.
- **Execução:** Automatizado (Cypress).
- **Resultado obtido:** A página *Account Details* mostrou o mesmo número e o mesmo saldo da visão geral, e o valor disponível no formato correto.
- **Status:** Aprovado.

### CT09 – Transferência entre contas

- **Funcionalidade:** Transferência de valores.
- **Objetivo:** Verificar se o sistema permite transferir dinheiro entre contas.
- **Pré-condições:** Estar autenticado e possuir duas contas disponíveis.
- **Dados de entrada:** Conta de origem, conta de destino e valor 25.
- **Passos para execução:**
  1. Acessar Transfer Funds.
  2. Informar o valor da transferência.
  3. Selecionar a conta de origem.
  4. Selecionar a conta de destino.
  5. Confirmar a operação.
- **Resultado esperado:** O sistema deverá processar a transferência, apresentar uma confirmação e atualizar os saldos das duas contas.
- **Tipo:** Positivo.
- **Execução:** Automatizado (Cypress).
- **Resultado obtido:** O servidor respondeu com código 200 e foram exibidos *"Transfer Complete!"*, *$25.00* e as contas corretas. O saldo da origem diminuiu exatamente 25 e o do destino aumentou exatamente 25.
- **Status:** Aprovado.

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
- **Resultado esperado:** O sistema deverá rejeitar a operação, manter o saldo e informar que o valor é obrigatório.
- **Tipo:** Negativo.
- **Execução:** Automatizado (Cypress).
- **Resultado obtido:** A operação foi rejeitada (código 400 ou maior) e o saldo não mudou. Porém, a mensagem exibida foi a genérica *"An internal error has occurred and has been logged."*, e não uma mensagem sobre o valor. Registrado como defeito DEF01 (ver [RELATORIO.md](RELATORIO.md)).
- **Status:** Aprovado (a regra de negócio foi cumprida; o defeito é de usabilidade).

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
- **Resultado obtido:** O sistema mostrou a confirmação *"Pagamento da conta concluído"* de um pagamento de $100,00 para o beneficiário "Leitena", saindo da conta 61629. Porém, o pagamento não foi processado: a conta 61629 continuou com $515,50 (o saldo inicial) e sem nenhuma transação registrada. Registrado como defeito DEF02.
- **Status:** Reprovado.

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
- **Resultado obtido:** O histórico mostra apenas as transferências de fundos e não mostra os pagamentos de contas. Depois de um pagamento de $100 saindo da conta 61629, essa conta continuou mostrando *"Nenhuma transação encontrada."*, enquanto a conta 63738 mostrou normalmente as transferências recebidas ($90,00 e $5000,00). Registrado como defeito DEF02.
- **Status:** Reprovado.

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
- **Resultado obtido:** Ao clicar em Update Profile, o sistema mostrou a mensagem *"Ocorreu um erro interno, que foi registrado."* (original em inglês: *"An internal error has occurred and has been logged."*) e não salvou os dados novos. Registrado como defeito DEF03.
- **Status:** Reprovado.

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
- **Resultado obtido:** Depois de clicar em Log Out, o sistema encerrou a sessão e voltou para a tela *Customer Login*.
- **Status:** Aprovado.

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
- **Resultado esperado:** O sistema deverá impedir o pagamento sem os dados necessários, apresentando as validações correspondentes.
- **Tipo:** Negativo.
- **Execução:** Manual.
- **Resultado obtido:** Com o campo CEP vazio, o sistema bloqueou o envio e mostrou a mensagem *"É necessário o código postal."* (original em inglês: *"Zip Code is required."*) ao lado do campo.
- **Status:** Aprovado.

## 3. Resumo dos resultados

| Indicador | Quantidade |
|---|---|
| Casos de teste planejados | 15 |
| Testes positivos | 10 |
| Testes negativos | 5 |
| Testes automatizados com Cypress | 10 |
| Testes executados manualmente | 5 |
| Testes aprovados | 12 (CT01 a CT10, CT14, CT15) |
| Testes reprovados | 3 (CT11, CT12, CT13) |
| Defeitos encontrados | 3 (DEF01 no CT10, DEF02 no CT11 e CT12, DEF03 no CT13) |

Os detalhes de cada defeito estão em [RELATORIO.md](RELATORIO.md), na seção 6.

## 4. Evidências

- **Capturas de tela dos testes automatizados:** uma por caso, em [cypress/screenshots/](cypress/screenshots/). São geradas ao final de cada caso aprovado; casos que falham geram captura automática com o sufixo "(failed)".
- **Vídeos dos testes automatizados:** um por arquivo de teste, em [cypress/videos/](cypress/videos/).
- **Capturas de tela dos testes manuais:** em [EVIDENCIAS_MANUAIS.md](EVIDENCIAS_MANUAIS.md), com os arquivos na pasta [evidencias/manuais/](evidencias/manuais/).

## 5. Observações

- Todos os dados usados são fictícios.
- Os testes automatizados (CT01 a CT10) foram executados na cópia local oficial do ParaBank (Docker, `localhost:8080`), porque o site público bloqueia o Cypress com a verificação de segurança do Cloudflare. Os testes manuais (CT11 a CT15) foram executados no site público, onde uma pessoa consegue passar pela verificação.
- O site público do ParaBank é compartilhado e às vezes fica instável. Por isso, cada arquivo de teste cria um cliente com nome único, e o Cypress repete até 2 vezes um teste que falha no modo `cypress run`.
- Usado o código-fonte público do ParaBank (github.com/parasoft/parabank).
