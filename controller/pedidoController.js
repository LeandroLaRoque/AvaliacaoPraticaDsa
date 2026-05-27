const pedidoService = require("../service/pedidoService");

async function inserir(req, res) {
  try {
    const pedido = await pedidoService.inserir(req.body);
    res.status(201).json(pedido);
  } catch (err) {
    res.status(err.id || 400).json({ erro: err.msg });
  }
}

async function listar(req, res) {
  const situacao = req.query.situacao;
  try {
    const lista = await pedidoService.listar(situacao);
    res.json(lista);
  } catch (err) {
    res.status(err.id || 400).json({ erro: err.msg });
  }
}

async function consultar(req, res) {
  const codigo = parseInt(req.params.codigo);
  try {
    const pedido = await pedidoService.consultar(codigo);
    res.json(pedido);
  } catch (err) {
    res.status(err.id || 404).json({ erro: err.msg });
  }
}

async function atualizarSituacao(req, res) {
  const codigo = parseInt(req.params.codigo);
  const { situacao } = req.body;
  try {
    const atualizado = await pedidoService.atualizarSituacao(codigo, situacao);
    res.json(atualizado);
  } catch (err) {
    res.status(err.id || 400).json({ erro: err.msg });
  }
}

async function deletar(req, res) {
  const codigo = parseInt(req.params.codigo);
  try {
    const removido = await pedidoService.deletar(codigo);
    res.json({ message: "Pedido removido", pedido: removido });
  } catch (err) {
    res.status(err.id || 400).json({ erro: err.msg });
  }
}

module.exports = {
  inserir,
  listar,
  consultar,
  atualizarSituacao,
  deletar,
};
