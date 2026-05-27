function validaCpf(cpf) {
  if (!cpf) throw "CPF do cliente é obrigatório";
  if (!/^\d+$/.test(cpf)) throw "CPF deve ser numérico";
  if (cpf.length !== 9) throw "CPF deve possuir 9 algarismos";
}

function validaNomeCliente(nome) {
  if (!nome) throw "Nome do cliente é obrigatório";
  if (nome.trim().length < 5)
    throw "Nome do cliente deve ter pelo menos 5 caracteres";
}

function validaNomeProduto(nome) {
  if (!nome) throw "Nome do produto é obrigatório";
  if (nome.trim().length < 5)
    throw "Nome do produto deve ter pelo menos 5 caracteres";
}

function validaPrecoProduto(preco) {
  if (preco === undefined || preco === null)
    throw "Preço do produto é obrigatório";
  if (typeof preco !== "number" || isNaN(preco))
    throw "Preço do produto deve ser um número";
  if (preco <= 0) throw "Preço do produto deve ser um número positivo";
}

function validaSituacao(situacao) {
  if (!situacao) throw "Situação do pedido é obrigatória";
  const permitidas = ["aberto", "pago", "finalizado"];
  if (!permitidas.includes(situacao.toLowerCase())) {
    throw "Situação deve ser 'aberto', 'pago' ou 'finalizado'";
  }
}

function validaCodigo(codigo) {
  if (codigo === undefined || codigo === null)
    throw "Código do pedido é obrigatório";
  if (typeof codigo !== "number" || isNaN(codigo))
    throw "Código do pedido deve ser um número";
}

function validaPedidoCompleto(dados) {
  validaCpf(dados.clienteCpf);
  validaNomeCliente(dados.clienteNome);
  validaNomeProduto(dados.produtoNome);
  validaPrecoProduto(dados.produtoPreco);
}

module.exports = {
  validaCpf,
  validaNomeCliente,
  validaNomeProduto,
  validaPrecoProduto,
  validaSituacao,
  validaCodigo,
  validaPedidoCompleto,
};
