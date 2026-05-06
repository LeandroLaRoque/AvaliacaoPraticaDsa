let pedidos = [];
let proximoCodigo = 1;

async function inserir(pedido) {
  pedido.codigo = proximoCodigo++;
  pedidos.push(pedido);
  return pedido;
}

async function buscarTodos() {
  return [...pedidos];
}

async function buscarPorCodigo(codigo) {
  return pedidos.find((p) => p.codigo === codigo);
}

async function atualizarSituacao(codigo, situacao) {
  const pedido = await buscarPorCodigo(codigo);
  if (!pedido) return null;
  pedido.situacao = situacao;
  return pedido;
}

async function deletar(codigo) {
  const index = pedidos.findIndex((p) => p.codigo === codigo);
  if (index === -1) return null;
  return pedidos.splice(index, 1)[0];
}

module.exports = {
  inserir,
  buscarTodos,
  buscarPorCodigo,
  atualizarSituacao,
  deletar,
};
