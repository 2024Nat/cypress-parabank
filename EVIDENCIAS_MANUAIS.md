# Evidências dos testes manuais (CT11 a CT15)

Capturas de tela da execução manual dos casos CT11 a CT15 no ParaBank (https://parabank.parasoft.com/parabank/). Os arquivos estão na pasta [evidencias/manuais/](evidencias/manuais/).

**Observação:** as telas foram capturadas com o tradutor automático do navegador ligado. Por isso aparecem textos em português que não são do ParaBank, como "Equilíbrio" no lugar de *Balance*, "VERIFICANDO" no lugar de *CHECKING* e itens do menu sobrepostos. Esses detalhes vêm da tradução e não são defeitos da aplicação.

| Caso | Status | Defeito |
|---|---|---|
| CT11 – Pagamento de contas | Reprovado | DEF02 |
| CT12 – Histórico de transações | Reprovado | DEF02 |
| CT13 – Atualização dos dados pessoais | Reprovado | DEF03 |
| CT14 – Encerramento da sessão | Aprovado | – |
| CT15 – Pagamento sem dados obrigatórios | Aprovado | – |

---

## CT11 – Pagamento de contas

**Resultado esperado:** o sistema processa o pagamento e apresenta uma confirmação.

**Resultado obtido:** o sistema mostrou a confirmação "Pagamento da conta concluído" de um pagamento de $100,00 para o beneficiário "Leitena", saindo da conta 61629. Porém, o pagamento não foi processado: a conta 61629 continua com $515,50 (o saldo inicial de toda conta nova no ParaBank) e não tem nenhuma transação registrada.

**Status:** Reprovado (DEF02).

Confirmação apresentada pelo sistema:

![CT11 – confirmação do pagamento](evidencias/manuais/CT11_confirmacao_pagamento.png)

Conta 61629 depois do pagamento: saldo sem alteração e nenhuma transação:

![CT11 e CT12 – conta 61629 sem transação](evidencias/manuais/CT11_CT12_conta_61629_sem_transacao.png)

---

## CT12 – Histórico de transações

**Resultado esperado:** o sistema apresenta as transações relacionadas à conta selecionada.

**Resultado obtido:** o histórico mostra apenas as transferências de fundos e não mostra os pagamentos de contas. Foi enviado um pagamento de $100 para o beneficiário "Susu i", saindo da conta 61629. Essa conta continua mostrando "Nenhuma transação encontrada.", enquanto a conta 63738 mostra normalmente as transferências recebidas ($90,00 e $5000,00).

**Status:** Reprovado (DEF02).

Pagamento enviado a partir da conta 61629:

![CT12 – formulário do pagamento](evidencias/manuais/CT12_formulario_pagamento.png)

Conta 61629: o pagamento não aparece no histórico (mesma captura do CT11):

![CT12 – conta 61629 sem transação](evidencias/manuais/CT11_CT12_conta_61629_sem_transacao.png)

Conta 63738: as transferências aparecem no histórico:

![CT12 – histórico da conta 63738](evidencias/manuais/CT12_historico_conta_63738.png)

---

## CT13 – Atualização dos dados pessoais

**Resultado esperado:** o sistema salva as alterações e apresenta uma confirmação.

**Resultado obtido:** ao clicar em *Update Profile*, o sistema mostrou "Ocorreu um erro interno, que foi registrado." (*An internal error has occurred and has been logged.*) e não salvou os dados novos.

**Status:** Reprovado (DEF03).

Dados antes da alteração:

![CT13 – dados antes](evidencias/manuais/CT13_dados_antes.png)

Dados novos preenchidos (Bastos, Rua Colombo, Taboão, São Paulo, CEP 44010101, telefone 7599151500):

![CT13 – dados novos](evidencias/manuais/CT13_dados_novos.png)

Erro apresentado ao clicar em *Update Profile*:

![CT13 – erro interno](evidencias/manuais/CT13_erro_interno.png)

---

## CT14 – Encerramento da sessão

**Resultado esperado:** o sistema encerra a sessão e volta para a página de acesso.

**Resultado obtido:** depois de clicar em *Log Out*, o sistema voltou para a tela *Customer Login*.

**Status:** Aprovado.

![CT14 – tela de login após o logout](evidencias/manuais/CT14_tela_login_apos_logout.png)

![CT14 – tela de login após o logout (2)](evidencias/manuais/CT14_tela_login_apos_logout_2.png)

---

## CT15 – Pagamento sem preencher os dados obrigatórios

**Resultado esperado:** o sistema impede o pagamento e mostra as validações dos campos obrigatórios.

**Resultado obtido:** com o campo CEP vazio, o sistema bloqueou o envio e mostrou "É necessário o código postal." (*Zip Code is required.*) ao lado do campo.

**Status:** Aprovado.

![CT15 – CEP vazio](evidencias/manuais/CT15_cep_vazio.png)
