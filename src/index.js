const { criarProduto } = require('./controllers/ProdutoControllre');

const produto = criarProduto('Bola de Futebol', 100,00, 'Bola para jogar futebol.');

console.log(`Produto criado: ${produto.nome} - R$${produto.preco} - ${produto.descricao}`);