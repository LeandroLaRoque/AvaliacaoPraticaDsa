const express = require("express");
const router = express.Router();
const service = require("../service/pedidoService");

router.post("/", async (req, res) => {
  try {
    const pedido = await service.inserir(req.body);
    res.status(201).json(pedido);
  } catch (err) {
    res.status(err.id || 400).json({ erro: err.msg });
  }
});

router.get("/", async (req, res) => {
  const situacao = req.query.situacao;
  try {
    const lista = await service.listar(situacao);
    res.json(lista);
  } catch (err) {
    res.status(err.id || 400).json({ erro: err.msg });
  }
});

router.get("/:codigo", async (req, res) => {
  const codigo = parseInt(req.params.codigo);
  try {
    const pedido = await service.consultar(codigo);
    res.json(pedido);
  } catch (err) {
    res.status(err.id || 404).json({ erro: err.msg });
  }
});

router.put("/:codigo", async (req, res) => {
  const codigo = parseInt(req.params.codigo);
  const { situacao } = req.body;
  try {
    const atualizado = await service.atualizarSituacao(codigo, situacao);
    res.json(atualizado);
  } catch (err) {
    res.status(err.id || 400).json({ erro: err.msg });
  }
});

router.delete("/:codigo", async (req, res) => {
  const codigo = parseInt(req.params.codigo);
  try {
    const removido = await service.deletar(codigo);
    res.json({ message: "Pedido removido", pedido: removido });
  } catch (err) {
    res.status(err.id || 400).json({ erro: err.msg });
  }
});

module.exports = router;
