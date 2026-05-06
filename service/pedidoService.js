const repository = require("../repository/pedidoRepository");
const validators = require("./validators");

async function inserir(dados) {
  try {
    validators.validaCpf(dados.clienteCpf);
    validators.validaNomeCliente(dados.clienteNome);
    validators.validaNomeProduto(dados.produtoNome);
    validators.validaPrecoProduto(dados.produtoPreco);
  } catch (msg) {
    throw { id: 400, msg };
  }
  const novoPedido = {
    dataHora: new Date(),
    clienteCpf: dados.clienteCpf,
    clienteNome: dados.clienteNome.trim(),
    produtoNome: dados.produtoNome.trim(),
    produtoPreco: dados.produtoPreco,
    situacao: "aberto",
  };
  return await repository.inserir(novoPedido);
}

async function listar(filtroSituacao) {
  let pedidos = await repository.buscarTodos();
  if (filtroSituacao) {
    const situacaoValida = ["aberto", "pago", "finalizado"];
    if (!situacaoValida.includes(filtroSituacao.toLowerCase())) {
      throw {
        id: 400,
        msg: "Situação inválida. Use 'aberto', 'pago' ou 'finalizado'",
      };
    }
    pedidos = pedidos.filter(
      (p) => p.situacao.toLowerCase() === filtroSituacao.toLowerCase(),
    );
  }
  return pedidos.map((p) => ({
    codigo: p.codigo,
    dataHora: p.dataHora,
    clienteNome: p.clienteNome,
    produtoNome: p.produtoNome,
    situacao: p.situacao,
    valorTotal: p.produtoPreco,
  }));
}

async function consultar(codigo) {
  try {
    validators.validaCodigo(codigo);
  } catch (msg) {
    throw { id: 400, msg };
  }
  const pedido = await repository.buscarPorCodigo(codigo);
  if (!pedido) throw { id: 404, msg: "Pedido não encontrado" };
  return {
    codigo: pedido.codigo,
    dataHora: pedido.dataHora,
    clienteCpf: pedido.clienteCpf,
    clienteNome: pedido.clienteNome,
    produtoNome: pedido.produtoNome,
    situacao: pedido.situacao,
    valorTotal: pedido.produtoPreco,
  };
}

async function atualizarSituacao(codigo, situacao) {
  try {
    validators.validaCodigo(codigo);
    validators.validaSituacao(situacao);
  } catch (msg) {
    throw { id: 400, msg };
  }
  const pedido = await repository.atualizarSituacao(
    codigo,
    situacao.toLowerCase(),
  );
  if (!pedido) throw { id: 404, msg: "Pedido não encontrado" };
  return pedido;
}

async function deletar(codigo) {
  try {
    validators.validaCodigo(codigo);
  } catch (msg) {
    throw { id: 400, msg };
  }
  const removido = await repository.deletar(codigo);
  if (!removido) throw { id: 404, msg: "Pedido não encontrado" };
  return removido;
}

module.exports = {
  inserir,
  listar,
  consultar,
  atualizarSituacao,
  deletar,
};
