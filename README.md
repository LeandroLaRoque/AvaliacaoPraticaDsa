Ideia da avaliação:

Nessa avaliação, a ideia é criar uma API para um MVP (Produto Mínimo Viável) de pedidos para uma empresa que trabalha com vendas de produtos. A ideia desse MVP é anotar no pedido as seguintes informações:
codigo – código identificador (número inteiro – gerado automaticamente)
dataHora – data e hora do pedido (Date – gerado automaticamente)
clienteCpf – CPF do cliente (string)
clienteNome – Nome do cliente (string)
produtoNome – Nome/Descrição do produto (string)
produtoPreco – Preço do produto (number – decimal)
situacao – situação do pedido (string: aberto, pago, finalizado)
 
As histórias do usuário disponibilizadas pelos times de negócio e qualidade são as seguintes:
US01 – Inclusão de um novo pedido
Como um colaborador
Eu quero incluir um novo pedido
Para que o sistema mantenha os pedidos registrados no sistema
Regras de Negócio:
[R01] O CPF do cliente é obrigatório.
[R02] O CPF deve ser numérico e possuir 9 algarismos.
[R03] O nome do cliente é obrigatório.
[R04] O nome do cliente deve ter pelo menos 5 caracteres.
[R05] O nome do produto é obrigatório.
[R06] O nome do produto deve ter pelo menos 5 caracteres.
[R07] O preço do produto é obrigatório.
[R08] O preço do produto deve ser um número positivo.
[R09] O pedido deve ter preenchido automaticamente o código, a dataHora (atual) e a situação como “aberto”.

US02 – Listagem de pedidos
Como um colaborador
Eu quero visualizar a lista de pedidos realizados
Para apoiar consultas operacionais
Regras de Negócio:
[R01] A listagem deve retornar os pedidos cadastrados de acordo com o seguinte critério de filtragem (opcional):
- situação
[R02] Caso especificada a situação, deve permitir somente os valores “aberto”,  “pago” e “finalizado”
[R03] A listagem deve exibir todos os pedidos, onde cada pedido deve mostrar:
- codigo
- dataHora
- clienteNome
- produtoNome
- situacao
- valor total (produtoPreco)
 
US03 – Consulta de um pedido
Como um colaborador
Eu quero consultar os dados completos de um pedido
Para validar informações em consultas operacionais
Regras de Negócio:
[R01] O código do pedido é obrigatório
[R02] O código do pedido deve ser um número
[R03] A consulta deve exibir as seguintes informações:
- codigo
- dataHora
- clienteCPF
- clienteNome
- produtoNome
- situacao
- valor total (produtoPreco)
 
US04 –Atualizar a situação de um pedido
Como um colaborador
Eu quero atualizar um pedido
Para manter a situação correta de cada pedido
Regras de Negócio:
[R01] O código do pedido  é obrigatório
[R02] O código do pedido deve ser um número
[R03] A situação do pedido é obrigatória
[R04] A situação só permite os valores “aberto”,  “pago” e “finalizado”
 
US05 –Deletar um pedido
Como um colaborador
Eu quero remover um pedido
Para permitir a remoção de pedidos inconsistentes
Regras de Negócio:
[R01] O código do pedido é obrigatório
[R02] O código do pedido deve ser um número

Objetivos:
O objetivo principal é projetar, implementar e testar uma API, trabalhando com os conceitos de REST adequadamente.
Outros objetivos:
- Trabalhar com validação e regras de negócio;
- Aplicar padrões arquiteturais como modelos em camadas (como service e repository);
- Empregar boas práticas de organização de código, versionamento e  padronização de endpoints.

Avaliação
O conceito desse trabalho será baseado de acordo com as funcionalidades realizadas no trabalho e com os conceitos de APIs RESTful, regras de negócio e persistência empregados no trabalho. Abaixo segue a relação de conceitos e features a serem realizadas no trabalho:
Conceito C:
- Desenvolver parcialmente a API, contendo pelo menos o cadastro (inserir, listar e buscarPorId);
- Trabalhar razoavelmente com os conceitos REST;
- Testar a API desenvolvida.
Conceito B:
- Desenvolver a API com suas funcionalidades, realizando todas as operações (de preferência sem erros das Regras de Negócio;
- Trabalhar adequadamente com os conceitos REST;
- Testar a API desenvolvida com cenários de sucesso e um de insucesso.
- Utilizar Git/Github.
Conceito A:
- Além de todos os itens do conceito B (de forma excelente), trabalhar com boas práticas vistas em aula, com preocupação na organização de código e na documentação do projeto.
- Recomenda-se um bom readme.md para mostrar a ideia do projeto, como executa e algumas telas sobre a API.

Entrega:
A entrega deverá ser realizada pelo Blackboard da disciplina, anexando o projeto em um arquivo zipado (zip) contendo o código fonte, os testes realizados no Insomnia (JSON ou imagem de cada operação) e o package.json (não relacionarem a pasta /node_modules). Além disso, os alunos deverão relacionar o link do Github como comentário na entrega.
Data da Entrega: 05/05 - 22h00.

Como executar:

Pré-requisitos
Node.js instalado 

NPM (gerenciador de pacotes)

Insomnia (ou Postman) para testar a API

Passos para rodar localmente:

Clone o repositório (ou descompacte o arquivo ZIP da entrega):

git clone https://github.com/LeandroLaRoque/AvaliacaoPraticaDsa.git
cd AvaliacaoPraticaDsa

Instale as dependências:

npm install

Inicie o servidor:

node server.js

Você verá a mensagem: Servidor rodando na porta 3000

Teste a API no Insomnia usando os endpoints descritos abaixo.

Endpoints disponíveis
Método	Rota	Descrição
POST	/api/pedidos	Insere um novo pedido (gera código, data/hora e situação "aberto")
GET	/api/pedidos	Lista todos os pedidos (com filtro opcional ?situacao=aberto/pago/finalizado)
GET	/api/pedidos/:codigo	Consulta um pedido pelo código
PUT	/api/pedidos/:codigo	Atualiza a situação do pedido (body: {"situacao": "pago"})
DELETE	/api/pedidos/:codigo	Remove um pedido

Exemplo de requisição POST (inserir pedido)
URL: http://localhost:3000/api/pedidos
Body (JSON):

{
  "clienteCpf": "123456789",
  "clienteNome": "João ",
  "produtoNome": "PC Gamer",
  "produtoPreco": 6000.00
}

Resposta (201 Created):

{
  "codigo": 1,
  "dataHora": "2025-05-26T14:30:00.000Z",
  "clienteCpf": "123456789",
  "clienteNome": "João",
  "produtoNome": "PC Gamer",
  "produtoPreco": 6000,
  "situacao": "aberto"
}

Podemos ver os testes realizados no imsomnia através da pasta testesInsomnia .

Autor e forma de entrega:

Estudante : Leandro dos Santos La Roque Machado
Curso: Análise e Desenvolvimento de Sistemas(Ads)
Disciplina: Desenvolvimento de Serviços e APIs

Link do GitHub: https://github.com/LeandroLaRoque/AvaliacaoPraticaDsa



