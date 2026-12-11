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

Observação: o campo SSN é o número de seguro social americano, não o CPF. Por isso os testes usam um número fictício de 9 dígitos.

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

### 1.4 Restrições e validações

- No cadastro, todos os campos são obrigatórios, exceto o telefone.
- O nome de usuário precisa ser único. Como a base do site público é compartilhada, os testes geram nomes como `ct<timestamp>`.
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
| CT11 | Pagamento de contas | Realizar um pagamento | Logado, com conta | Dados fictícios do beneficiário, conta e valor | Abrir *Bill Pay*, preencher, escolher a conta, confirmar | Processar o pagamento e mostrar confirmação | A preencher | Não executado |
| CT12 | Histórico de transações | Ver as movimentações de uma conta | Logado, conta com movimentações | Número de conta válida | Abrir *Accounts Overview*, escolher a conta, ver transações | Mostrar as transações da conta | A preencher | Não executado |
| CT13 | Atualização de dados | Atualizar os dados cadastrais | Logado | Novo endereço, cidade, estado, CEP e telefone | Abrir *Update Contact Info*, alterar, clicar em *Update Profile* | Salvar e mostrar confirmação | A preencher | Não executado |
| CT14 | Logout | Encerrar a sessão | Logado | Sessão ativa | Clicar em *Log Out* | Encerrar a sessão e voltar à página de acesso | A preencher | Não executado |
| CT15 | Pagamento de contas | Verificar o bloqueio de pagamento sem dados | Logado, em *Bill Pay* | Campos obrigatórios vazios | Tentar enviar o formulário vazio | Impedir o pagamento e mostrar as validações | A preencher | Não executado |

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
| O site público fica instável ou lento às vezes | Indisponibilidade temporária da aplicação | Tempos de espera aumentados (15 s para comandos e 60 s para carregar página), até 2 novas tentativas automáticas no modo `cypress run` e opção de rodar uma cópia local com Docker |
| Usuários fixos podem ser apagados ou alterados por outras pessoas | Base de dados compartilhada | Cada arquivo de teste cria o próprio cliente, com nome único |
| O teste às vezes lia o número da nova conta ainda vazio, e a conta de destino ficava em branco | Erro no teste (sincronização), não na aplicação | O teste passou a esperar o número aparecer na tela antes de ler |
| As listas de contas ainda não estavam carregadas quando o teste tentava escolher uma opção | Listas carregadas por AJAX | O teste espera as listas terem opções antes de continuar |
| Os campos do cadastro não eram encontrados pelo seletor comum | Os ids têm ponto no nome (`customer.firstName`) | Uso do seletor `[id="..."]` |
| Não havia especificação formal das mensagens | Falta de documentação | Mensagens conferidas no código-fonte público do ParaBank |

---

## 6. Defeitos identificados

### DEF01: mensagem genérica de erro na transferência sem valor

| Campo | Descrição |
|---|---|
| **1. Identificador** | DEF01 |
| **2. Título** | A transferência sem valor mostra uma mensagem genérica de erro interno, em vez de explicar o problema |
| **3. Funcionalidade afetada** | *Transfer Funds* (transferência de valores) |
| **4. Descrição** | Com o campo *Amount* vazio, o sistema recusa corretamente a operação e não altera o saldo. Porém, mostra *"An internal error has occurred and has been logged."*, que não diz ao usuário o que fazer. O próprio ParaBank tem a mensagem *"The amount cannot be empty."*, mas ela não aparece. Gravidade baixa: é um problema de usabilidade, não de integridade dos dados. |
| **5. Pré-condições** | Estar logado e ter pelo menos duas contas |
| **6. Passos para reprodução** | 1. Abrir *Transfer Funds*. 2. Deixar *Amount* vazio. 3. Escolher a conta de origem e a de destino. 4. Clicar em *Transfer*. |
| **7. Resultado esperado** | A operação é recusada e aparece uma mensagem dizendo que o valor é obrigatório |
| **8. Resultado obtido** | A operação é recusada (código 400 ou maior), mas aparece a mensagem genérica de erro interno |
| **9. Evidências** | Captura [CT10 transferência sem informar o valor.png](<cypress/screenshots/04_transferencia.cy.js/CT10 transferência sem informar o valor.png>) e vídeo [04_transferencia.cy.js.mp4](cypress/videos/04_transferencia.cy.js.mp4) |
| **10. Caso de teste relacionado** | CT10 |

Nenhum outro defeito foi encontrado nos casos automatizados. Problemas revelados na execução manual dos casos CT11 a CT15 devem ser registrados neste mesmo formato (DEF02, DEF03 e assim por diante).

---

## 7. Resultados

| Indicador | Quantidade |
|---|---|
| Casos de teste planejados | 15 |
| Casos automatizados (Cypress) | 10 |
| Casos manuais | 5 |
| Testes aprovados | 10 (CT01 a CT10) |
| Testes reprovados | 0 |
| Testes não executados | 5 (CT11 a CT15, aguardando execução manual) |
| Defeitos encontrados | 1 (DEF01) |

### Evidências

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

---

## 8. Como executar

1. **Obter os arquivos do repositório:**

       git clone https://github.com/2024Nat/cypress-parabank.git
       cd cypress-parabank

2. **Instalar as dependências** (requisito: Node.js 22 ou 24 instalado):

       npm install

3. **Abrir o Cypress** (interface gráfica):

       npx cypress open

   Escolha **E2E Testing**, depois o navegador e, por fim, o arquivo de teste.

4. **Executar todos os testes automatizados** (linha de comando):

       npm run cy:run

   Os vídeos são gravados em `cypress/videos` e as capturas de tela em `cypress/screenshots`.

   Para rodar com uma cópia local do ParaBank, sem depender do site público:

       docker run -d -p 8080:8080 -p 61616:61616 -p 9001:9001 parasoft/parabank
       npm run cy:run:local

| Arquivo | Casos de teste |
|---|---|
| `cypress/e2e/01_autenticacao.cy.js` | CT01, CT02, CT03 |
| `cypress/e2e/02_cadastro.cy.js` | CT04, CT05 |
| `cypress/e2e/03_contas.cy.js` | CT06, CT07, CT08 |
| `cypress/e2e/04_transferencia.cy.js` | CT09, CT10 |

Cada arquivo cria o próprio cliente, então os arquivos podem ser executados em qualquer ordem.
