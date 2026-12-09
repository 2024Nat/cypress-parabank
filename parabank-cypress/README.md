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
