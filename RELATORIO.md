# Relatório de testes: ParaBank com Cypress

| | |
|---|---|
| **Disciplina** | Qualidade de Software |
| **Curso** | Bacharelado em Sistemas de Informação |
| **Instituição** | Instituto Federal da Bahia – IFBA |
| **Aplicação** | ParaBank – Parasoft |
| **Endereço** | https://parabank.parasoft.com/parabank/ |
| **Ferramenta de automação** | Cypress 15 |
| **Linguagem** | JavaScript |
| **Repositório** | https://github.com/2024Nat/cypress-parabank |

Este relatório reúne as etapas do trabalho: exploração da aplicação, casos de teste, cenários, resultados esperados, análise de falhas, defeitos, resultados e instruções de execução.

---

## 1. Exploração da aplicação

O ParaBank é um banco on-line de demonstração.

### 1.1 Funcionalidades disponíveis

- **Área pública:** página inicial com o formulário de login, o link *Register* (cadastro), o link *Forgot login info?* e páginas institucionais (*About Us*, *Services*, *Products*, *Locations*, *Admin Page*).
- **Área autenticada** (menu *Account Services*): *Open New Account*, *Accounts Overview*, *Transfer Funds*, *Bill Pay*, *Find Transactions*, *Update Contact Info*, *Request Loan* e *Log Out*.

### 1.2 Páginas, campos, botões e possíveis entradas

| Página | Elementos interativos | Possíveis entradas |
|---|---|---|
| Login (página inicial) | Campos *Username* e *Password*, botão *Log In* | Usuário e senha válidos, senha errada, campos vazios |
| Register (cadastro) | Campos *First Name*, *Last Name*, *Address*, *City*, *State*, *Zip Code*, *Phone #*, *SSN*, *Username*, *Password*, *Confirm*; botão *Register* | Dados completos, campos vazios, usuário já existente, senhas diferentes |
| Open New Account | Lista do tipo de conta (*CHECKING* ou *SAVINGS*), lista da conta de origem, botão *Open New Account* | Tipo de conta e conta de origem |
| Accounts Overview | Tabela com número da conta (link), saldo, valor disponível e linha *Total* | Clique no número da conta |
| Account Details | Número, tipo, saldo (*Balance*), disponível (*Available*), lista de transações | Filtros por mês e tipo de transação |
| Transfer Funds | Campo *Amount*, listas *From account* e *To account*, botão *Transfer* | Valor positivo, valor vazio, contas de origem e destino |
| Bill Pay | Dados do beneficiário (nome, endereço, cidade, estado, CEP, telefone), número da conta e confirmação, valor, conta de origem, botão *Send Payment* | Dados completos ou campos vazios |

Observação: o campo SSN é o número de seguro social americano.

### 1.3 Mensagens apresentadas pelo sistema

| Situação | Mensagem |
|---|---|
| Login aceito | Abre *Accounts Overview* e aparece o link *Log Out* |
| Senha errada | *Error!* e *"The username and password could not be verified."* |
| Login com campos vazios | *Error!* e *"Please enter a username and password."* |
| Cadastro concluído | *"Welcome <usuário>"* e *"Your account was created successfully. You are now logged in."* |
| Cadastro com campo vazio | Uma mensagem ao lado de cada campo, como *"First name is required."* |
| Conta aberta | *"Account Opened!"*, *"Congratulations, your account is now open."* e o número da conta |
| Transferência concluída | *"Transfer Complete!"* com o valor e as contas |
| Transferência sem valor | *"An internal error has occurred and has been logged."* (ver DEF01) |
| Pagamento concluído | *"Pagamento da conta concluído"*, com o beneficiário, o valor e a conta de origem |
| Pagamento com campo obrigatório vazio | Uma mensagem em vermelho ao lado do campo vazio, como *"É necessário o código postal."* (original em inglês: *"Zip Code is required."*) |
| Atualização de dados | *"Ocorreu um erro interno, que foi registrado."* (original em inglês: *"An internal error has occurred and has been logged."*) (ver DEF03) |
| Conta sem movimentações no período | *"Nenhuma transação encontrada."* |
| Logout | Volta para a tela *Customer Login* |

### 1.4 Restrições e validações

- No cadastro, todos os campos são obrigatórios, exceto o telefone.
- O nome de usuário precisa ser único, dessa forma , os testes geram nomes como `ct<timestamp>`.
- O cadastro já cria uma conta corrente inicial para o cliente.
- Abrir conta, consultar contas e transferir exigem estar logado.
- As listas de contas de *Open New Account* e *Transfer Funds* são carregadas depois que a página abre (por AJAX).
- Uma transferência sem valor é recusada pelo servidor (código HTTP 400 ou maior).

### 1.5 Funcionalidades selecionadas para os testes

- **Automatizadas:** autenticação, cadastro, abertura de conta, consulta de contas, consulta de saldo e transferência.
- **Manuais:** pagamento de contas, histórico de transações, atualização de dados e logout.

---

## 2. Casos de teste

Os casos CT01 a CT10 são automatizados e os casos CT11 a CT15 são manuais.

| ID | Funcionalidade | Objetivo | Pré-condições | Dados de entrada | Passos | Resultado esperado | Resultado obtido | Status |
|---|---|---|---|---|---|---|---|---|
| CT01 | Autenticação | Verificar se um usuário cadastrado consegue entrar | Cliente criado antes do teste | Usuário e senha válidos (`Senha123`) | Abrir a página inicial, preencher usuário e senha, clicar em *Log In* | Permitir o acesso e direcionar para *Accounts Overview* | Endereço com `overview.htm`, título *Accounts Overview* e link *Log Out* exibidos | Aprovado |
| CT02 | Autenticação | Verificar se o sistema recusa senha errada | Cliente cadastrado | Usuário válido e senha `SenhaErrada999` | Abrir a página inicial, informar usuário e senha errada, clicar em *Log In* | Impedir o acesso e informar credenciais inválidas | *Error!* e *"The username and password could not be verified."*, sem *Log Out* | Aprovado |
| CT03 | Autenticação | Verificar o login sem informar dados | Estar na página inicial | Usuário e senha vazios | Clicar em *Log In* sem preencher nada | Impedir a autenticação e mostrar mensagem de validação | *Error!* e *"Please enter a username and password."* | Aprovado |
| CT04 | Cadastro | Cadastrar cliente com dados válidos | Nome de usuário ainda não existente | Maria Teste, Rua das Flores 100, Vitoria da Conquista, BA, CEP 45000000, telefone 77999990000, SSN 123456789, usuário `ct04<timestamp>`, senha `Senha123` | Abrir *Register*, preencher tudo, clicar em *Register* | Concluir o cadastro e mostrar confirmação | *"Welcome ct04…"* e *"Your account was created successfully. You are now logged in."* | Aprovado |
| CT05 | Cadastro | Verificar o bloqueio de cadastro incompleto | Estar na página de cadastro | Formulário vazio | Clicar em *Register* sem preencher nada | Impedir o envio e mostrar mensagem para cada campo obrigatório | As 10 mensagens esperadas foram exibidas; nenhuma conta criada | Aprovado |
| CT06 | Abertura de contas | Abrir uma nova conta | Logado, com conta de origem | Tipo *SAVINGS* e conta de origem padrão | Abrir *Open New Account*, escolher tipo e origem, confirmar | Criar a conta e mostrar o número | Código 200, *"Account Opened!"* e número da conta só com dígitos | Aprovado |
| CT07 | Consulta de contas | Verificar se o cliente vê todas as contas | Logado, com ao menos uma conta | Usuário logado | Abrir *Accounts Overview* e conferir a tabela | Mostrar todas as contas do cliente com saldos | Tabela igual à lista devolvida pelo servidor, saldos no formato `$0.00` e linha *Total* | Aprovado |
| CT08 | Consulta de saldo | Verificar se o saldo aparece corretamente | Logado, com uma conta | Número da primeira conta | Anotar número e saldo, clicar no número da conta | *Account Details* com a mesma conta e o mesmo saldo | Número e saldo iguais aos da visão geral | Aprovado |
| CT09 | Transferência | Transferir entre duas contas | Logado, com duas contas | Valor 25, conta de origem e de destino | Abrir *Transfer Funds*, informar valor, escolher contas, clicar em *Transfer* | Concluir, mostrar confirmação e atualizar os saldos | Código 200, *"Transfer Complete!"*, *$25.00*; origem −25 e destino +25 | Aprovado |
| CT10 | Transferência | Verificar a recusa de transferência sem valor | Logado, em *Transfer Funds* | Valor vazio e contas escolhidas | Deixar o valor em branco, escolher contas, clicar em *Transfer* | Recusar a operação, manter o saldo e informar que o valor é obrigatório | Recusada (código ≥ 400) e saldo mantido, mas com mensagem genérica de erro interno (DEF01) | Aprovado, com defeito de usabilidade |
| CT11 | Pagamento de contas | Realizar um pagamento | Logado, com conta | Dados fictícios do beneficiário, conta e valor | Abrir *Bill Pay*, preencher, escolher a conta, confirmar | Processar o pagamento e mostrar confirmação | Confirmação *"Pagamento da conta concluído"* de $100,00 para "Leitena" a partir da conta 61629, mas a conta continuou com $515,50 e sem transação: o pagamento não foi processado (DEF02) | Reprovado |
| CT12 | Histórico de transações | Ver as movimentações de uma conta | Logado, conta com movimentações | Contas 61629 e 63738 | Abrir *Accounts Overview*, escolher a conta, ver transações | Mostrar as transações da conta | O histórico mostra só as transferências (conta 63738: $90 e $5000); o pagamento de $100 da conta 61629 não aparece (*"Nenhuma transação encontrada."*) (DEF02) | Reprovado |
| CT13 | Atualização de dados | Atualizar os dados cadastrais | Logado | Bastos, Rua Colombo, Taboão, São Paulo, CEP 44010101, telefone 7599151500 | Abrir *Update Contact Info*, alterar, clicar em *Update Profile* | Salvar e mostrar confirmação | Mensagem *"Ocorreu um erro interno, que foi registrado."* (original: *"An internal error has occurred and has been logged."*); os dados não foram salvos (DEF03) | Reprovado |
| CT14 | Logout | Encerrar a sessão | Logado | Sessão ativa | Clicar em *Log Out* | Encerrar a sessão e voltar à página de acesso | Sessão encerrada e volta para a tela *Customer Login* | Aprovado |
| CT15 | Pagamento de contas | Verificar o bloqueio de pagamento sem dados | Logado, em *Bill Pay* | Formulário com o CEP vazio | Deixar o CEP vazio e tentar enviar o formulário | Impedir o pagamento e mostrar as validações | Envio bloqueado com a mensagem *"É necessário o código postal."* (original: *"Zip Code is required."*) ao lado do campo | Aprovado |

A versão detalhada de cada caso, com os passos numerados, está no [README.md](README.md).

---

## 3. Cenários

### Testes positivos (10)

CT01, CT04, CT06, CT07, CT08, CT09, CT11, CT12, CT13 e CT14.

Usam dados e condições válidas e verificam se o sistema faz o que deve: dar acesso, cadastrar, criar a conta, mostrar os dados certos e movimentar o saldo.

### Testes negativos (5)

CT02 (senha errada), CT03 (login vazio), CT05 (cadastro vazio), CT10 (transferência sem valor) e CT15 (pagamento sem dados).

Verificam se o sistema bloqueia a operação e mostra uma mensagem de erro. Os negativos automatizados também confirmam que nada foi efetivado: o usuário não fica logado, nenhuma conta é criada e o saldo não muda.

---

## 4. Resultados esperados

Cada caso teve o resultado esperado definido antes da execução, de forma objetiva (coluna "Resultado esperado" da seção 2). Nos testes automatizados, esses resultados viraram verificações automáticas de quatro tipos:

- **Textos e elementos na tela:** títulos, mensagens e a presença ou ausência do link *Log Out*.
- **Respostas do servidor:** o código HTTP, por exemplo 200 em operação aceita e 400 ou maior em operação recusada.
- **Coerência entre telas:** o saldo da visão geral precisa ser igual ao do detalhe da conta (CT08), e a tabela precisa ter as mesmas contas que o servidor devolveu (CT07).
- **Efeito real da operação:** o saldo antes e depois da transferência precisa mudar exatamente no valor transferido (CT09) ou não mudar (CT10).

Os dois últimos tipos evitam que um teste passe só porque a tela parece estar certa.

---

## 5. Análise de falhas e dificuldades

Quando um teste falhou, a equipe analisou a causa antes de classificar como defeito. Uma falha pode vir de um defeito no sistema, de um erro no teste, de indisponibilidade do site, de mudança na interface, de uma condição não prevista ou de configuração do ambiente.

| Dificuldade | Causa | Como foi tratada |
|---|---|---|
| Os testes automatizados não conseguiam abrir o site público: no lugar do ParaBank aparecia a tela "Executando verificação de segurança — Confirme que é humano" ([captura](evidencias/ambiente/cloudflare_bloqueio_cypress.png)) | O site público passou a usar o Cloudflare, um serviço que bloqueia navegadores automatizados como o Cypress. É uma condição do ambiente, não um defeito do ParaBank | Os testes automatizados passaram a ser executados na cópia local oficial do ParaBank (Docker, `localhost:8080`). Os testes manuais continuaram no site público, porque uma pessoa consegue passar pela verificação |
| O site público fica instável ou lento às vezes | Indisponibilidade temporária da aplicação | Tempos de espera aumentados (15 s para comandos e 60 s para carregar página) e opção de rodar uma cópia local com Docker |
| Usuários fixos podem ser apagados ou alterados por outras pessoas | Base de dados compartilhada | Cada arquivo de teste cria o próprio cliente, com nome único |
| O teste às vezes lia o número da nova conta ainda vazio, e a conta de destino ficava em branco | Erro no teste (sincronização), não na aplicação | O teste passou a esperar o número aparecer na tela antes de ler |
| As listas de contas ainda não estavam carregadas quando o teste tentava escolher uma opção | Listas carregadas por AJAX | O teste espera as listas terem opções antes de continuar |
| Os campos do cadastro não eram encontrados pelo seletor comum | Os ids têm ponto no nome (`customer.firstName`) | Uso do seletor `[id="..."]` |
| Não havia especificação formal das mensagens | Falta de documentação | Mensagens conferidas no código-fonte público do ParaBank |
| As capturas dos testes manuais aparecem em português | Tradutor automático do navegador ligado durante a execução manual (configuração do ambiente) | Registrado como observação |
| Os casos CT11, CT12 e CT13 não tiveram o resultado esperado | Análise feita antes de classificar: as contas usadas eram as corretas e os passos seguiram o planejado, então a causa apontada é a aplicação, não a execução do teste | Registrados como defeitos DEF02 e DEF03 |

---

## 6. Defeitos identificados

### DEF01: mensagem genérica de erro na transferência sem valor

| Campo | Descrição |
|---|---|
| **1. Identificador** | DEF01 |
| **2. Título** | A transferência sem valor mostra uma mensagem genérica de erro interno, em vez de explicar o problema |
| **3. Funcionalidade afetada** | *Transfer Funds* (transferência de valores) |
| **4. Descrição** | Com o campo *Amount* vazio, o sistema recusa corretamente a operação e não altera o saldo. Porém, mostra *"An internal error has occurred and has been logged."*, que não diz ao usuário o que fazer. |
| **5. Pré-condições** | Estar logado e ter pelo menos duas contas |
| **6. Passos para reprodução** | 1. Abrir *Transfer Funds*. 2. Deixar *Amount* vazio. 3. Escolher a conta de origem e a de destino. 4. Clicar em *Transfer*. |
| **7. Resultado esperado** | A operação é recusada e aparece uma mensagem dizendo que o valor é obrigatório |
| **8. Resultado obtido** | A operação é recusada (código 400 ou maior), mas aparece a mensagem genérica de erro interno |
| **9. Evidências** | Captura [CT10 transferência sem informar o valor.png](<cypress/screenshots/04_transferencia.cy.js/CT10 transferência sem informar o valor.png>) e vídeo [04_transferencia.cy.js.mp4](cypress/videos/04_transferencia.cy.js.mp4) |
| **10. Caso de teste relacionado** | CT10 |

### DEF02: pagamento confirmado, mas sem débito e sem registro no histórico

| Campo | Descrição |
|---|---|
| **1. Identificador** | DEF02 |
| **2. Título** | O pagamento de conta é confirmado, mas não altera o saldo nem aparece no histórico de transações |
| **3. Funcionalidade afetada** | *Bill Pay* (pagamento de contas) e *Account Activity* (histórico de transações) |
| **4. Descrição** | Depois de enviar um pagamento, o sistema mostra a confirmação de sucesso, mas o saldo da conta de origem não muda e o pagamento não aparece no histórico. As transferências de fundos aparecem normalmente no histórico. O sistema confirma ao usuário uma operação que não foi efetivada. Gravidade alta: afeta a integridade das informações financeiras. |
| **5. Pré-condições** | Estar logado e ter uma conta com saldo (conta 61629, com $515,50) |
| **6. Passos para reprodução** | 1. Abrir *Bill Pay*. 2. Preencher os dados do beneficiário, a conta 61851 e o valor $100. 3. Escolher a conta 61629 como origem. 4. Clicar em *Send Payment*. 5. Abrir *Accounts Overview* e depois a conta 61629. |
| **7. Resultado esperado** | O saldo da conta 61629 diminui $100 e o pagamento aparece no histórico |
| **8. Resultado obtido** | O sistema mostra *"Pagamento da conta concluído"*, mas a conta 61629 continua com $515,50 e mostra *"Nenhuma transação encontrada."* |
| **9. Evidências** | [CT11_confirmacao_pagamento.png](evidencias/manuais/CT11_confirmacao_pagamento.png), [CT12_formulario_pagamento.png](evidencias/manuais/CT12_formulario_pagamento.png), [CT11_CT12_conta_61629_sem_transacao.png](evidencias/manuais/CT11_CT12_conta_61629_sem_transacao.png) e [CT12_historico_conta_63738.png](evidencias/manuais/CT12_historico_conta_63738.png) |
| **10. Casos de teste relacionados** | CT11 e CT12 |

### DEF03: erro interno ao atualizar os dados do cliente

| Campo | Descrição |
|---|---|
| **1. Identificador** | DEF03 |
| **2. Título** | A atualização dos dados do cliente mostra um erro interno e não salva as alterações |
| **3. Funcionalidade afetada** | *Update Contact Info* (atualização de informações do cliente) |
| **4. Descrição** | Ao enviar os dados alterados, o sistema mostra a mensagem genérica *"Ocorreu um erro interno, que foi registrado."* (original: *"An internal error has occurred and has been logged."*) e não salva nenhuma alteração. O cliente não consegue atualizar o próprio cadastro. Gravidade média: a funcionalidade fica indisponível. |
| **5. Pré-condições** | Estar logado |
| **6. Passos para reprodução** | 1. Abrir *Update Contact Info*. 2. Alterar os dados para Bastos, Rua Colombo, Taboão, São Paulo, CEP 44010101, telefone 7599151500. 3. Clicar em *Update Profile*. |
| **7. Resultado esperado** |Os dados são salvos e aparece uma mensagem de confirmação |
| **8. Resultado obtido** | Aparece *"Ocorreu um erro interno, que foi registrado."* (original: *"An internal error has occurred and has been logged."*) e os dados não são alterados |
| **9. Evidências** | [CT13_dados_antes.png](evidencias/manuais/CT13_dados_antes.png), [CT13_dados_novos.png](evidencias/manuais/CT13_dados_novos.png) e [CT13_erro_interno.png](evidencias/manuais/CT13_erro_interno.png) |
| **10. Caso de teste relacionado** | CT13 |

### Resumo dos defeitos

| ID | Título | Gravidade | Casos |
|---|---|---|---|
| DEF01 | Mensagem genérica de erro na transferência sem valor | Baixa | CT10 |
| DEF02 | Pagamento confirmado, mas sem débito e sem registro no histórico | Alta | CT11, CT12 |
| DEF03 | Erro interno ao atualizar os dados do cliente | Média | CT13 |

---

## 7. Resultados

| Indicador | Quantidade |
|---|---|
| Casos de teste planejados | 15 |
| Casos automatizados (Cypress) | 10 |
| Casos manuais | 5 |
| Testes aprovados | 12 (CT01 a CT10, CT14, CT15) |
| Testes reprovados | 3 (CT11, CT12, CT13) |
| Defeitos encontrados | 3 (DEF01, DEF02, DEF03) |

| Execução | Aprovados | Reprovados | Total |
|---|---|---|---|
| Automatizada | 10 | 0 | 10 |
| Manual | 2 | 3 | 5 |
| **Total** | **12** | **3** | **15** |

### Evidências dos testes automatizados

As capturas de tela são geradas ao final de cada caso aprovado. Casos que falham geram captura automática com o sufixo "(failed)", e nenhuma das capturas tem esse sufixo.

| Caso | Captura de tela | Vídeo |
|---|---|---|
| CT01 | [CT01 login com credenciais válidas.png](<cypress/screenshots/01_autenticacao.cy.js/CT01 login com credenciais válidas.png>) | [01_autenticacao.cy.js.mp4](cypress/videos/01_autenticacao.cy.js.mp4) |
| CT02 | [CT02 login com senha incorreta.png](<cypress/screenshots/01_autenticacao.cy.js/CT02 login com senha incorreta.png>) | [01_autenticacao.cy.js.mp4](cypress/videos/01_autenticacao.cy.js.mp4) |
| CT03 | [CT03 login com campos vazios.png](<cypress/screenshots/01_autenticacao.cy.js/CT03 login com campos vazios.png>) | [01_autenticacao.cy.js.mp4](cypress/videos/01_autenticacao.cy.js.mp4) |
| CT04 | [CT04 cadastro de novo cliente.png](<cypress/screenshots/02_cadastro.cy.js/CT04 cadastro de novo cliente.png>) | [02_cadastro.cy.js.mp4](cypress/videos/02_cadastro.cy.js.mp4) |
| CT05 | [CT05 cadastro com campos obrigatórios vazios.png](<cypress/screenshots/02_cadastro.cy.js/CT05 cadastro com campos obrigatórios vazios.png>) | [02_cadastro.cy.js.mp4](cypress/videos/02_cadastro.cy.js.mp4) |
| CT06 | [CT06 abertura de nova conta.png](<cypress/screenshots/03_contas.cy.js/CT06 abertura de nova conta.png>) | [03_contas.cy.js.mp4](cypress/videos/03_contas.cy.js.mp4) |
| CT07 | [CT07 consulta das contas disponíveis.png](<cypress/screenshots/03_contas.cy.js/CT07 consulta das contas disponíveis.png>) | [03_contas.cy.js.mp4](cypress/videos/03_contas.cy.js.mp4) |
| CT08 | [CT08 consulta de saldo bancário.png](<cypress/screenshots/03_contas.cy.js/CT08 consulta de saldo bancário.png>) | [03_contas.cy.js.mp4](cypress/videos/03_contas.cy.js.mp4) |
| CT09 | [CT09 transferência entre contas.png](<cypress/screenshots/04_transferencia.cy.js/CT09 transferência entre contas.png>) | [04_transferencia.cy.js.mp4](cypress/videos/04_transferencia.cy.js.mp4) |
| CT10 | [CT10 transferência sem informar o valor.png](<cypress/screenshots/04_transferencia.cy.js/CT10 transferência sem informar o valor.png>) | [04_transferencia.cy.js.mp4](cypress/videos/04_transferencia.cy.js.mp4) |

### Evidências dos testes manuais

As imagens aparecem no arquivo [EVIDENCIAS_MANUAIS.md](EVIDENCIAS_MANUAIS.md), e os arquivos estão em [evidencias/manuais/](evidencias/manuais/).

| Caso | Capturas de tela |
|---|---|
| CT11 | [CT11_confirmacao_pagamento.png](evidencias/manuais/CT11_confirmacao_pagamento.png), [CT11_CT12_conta_61629_sem_transacao.png](evidencias/manuais/CT11_CT12_conta_61629_sem_transacao.png) |
| CT12 | [CT12_formulario_pagamento.png](evidencias/manuais/CT12_formulario_pagamento.png), [CT11_CT12_conta_61629_sem_transacao.png](evidencias/manuais/CT11_CT12_conta_61629_sem_transacao.png), [CT12_historico_conta_63738.png](evidencias/manuais/CT12_historico_conta_63738.png) |
| CT13 | [CT13_dados_antes.png](evidencias/manuais/CT13_dados_antes.png), [CT13_dados_novos.png](evidencias/manuais/CT13_dados_novos.png), [CT13_erro_interno.png](evidencias/manuais/CT13_erro_interno.png) |
| CT14 | [CT14_tela_login_apos_logout.png](evidencias/manuais/CT14_tela_login_apos_logout.png), [CT14_tela_login_apos_logout_2.png](evidencias/manuais/CT14_tela_login_apos_logout_2.png) |
| CT15 | [CT15_cep_vazio.png](evidencias/manuais/CT15_cep_vazio.png) |

---

## 8. Como executar

1. **Obter os arquivos do repositório:**

       git clone https://github.com/2024Nat/cypress-parabank.git
       cd cypress-parabank

2. **Instalar as dependências** (requisito: Node.js 22 ou 24 instalado):

       npm install

3. **Ligar a cópia local do ParaBank** (necessário, porque o site público bloqueia o Cypress com a verificação do Cloudflare; ver seção 5). Requisito: Docker Desktop instalado e aberto.

       docker run -d -p 8080:8080 -p 61616:61616 -p 9001:9001 parasoft/parabank

   Depois de alguns segundos, confira se o ParaBank abriu em http://localhost:8080/parabank

4. **Abrir o Cypress** (interface gráfica):

       npm run cy:open:local

   Escolha **E2E Testing**, depois o navegador e, por fim, o arquivo de teste. Clicar em um arquivo executa só ele.

5. **Executar todos os testes automatizados** (linha de comando):

       npm run cy:run:local

   Os vídeos são gravados em `cypress/videos` e as capturas de tela em `cypress/screenshots`.

6. **Executar um arquivo de teste por vez** (linha de comando), com a opção `--spec`:

       npx cypress run --spec cypress/e2e/01_autenticacao.cy.js --config baseUrl=http://localhost:8080/parabank
       npx cypress run --spec cypress/e2e/02_cadastro.cy.js --config baseUrl=http://localhost:8080/parabank
       npx cypress run --spec cypress/e2e/03_contas.cy.js --config baseUrl=http://localhost:8080/parabank
       npx cypress run --spec cypress/e2e/04_transferencia.cy.js --config baseUrl=http://localhost:8080/parabank

7. **Desligar a cópia local** (opcional): `docker ps` para ver o código do container e `docker stop <código>`.

Os comandos sem o endereço local (`npx cypress open`, `npm run cy:run`) usam o site público e só funcionam se ele não estiver exibindo a verificação do Cloudflare.

| Arquivo | Casos de teste |
|---|---|
| `cypress/e2e/01_autenticacao.cy.js` | CT01, CT02, CT03 |
| `cypress/e2e/02_cadastro.cy.js` | CT04, CT05 |
| `cypress/e2e/03_contas.cy.js` | CT06, CT07, CT08 |
| `cypress/e2e/04_transferencia.cy.js` | CT09, CT10 |

Cada arquivo cria o próprio cliente, então os arquivos podem ser executados em qualquer ordem.
