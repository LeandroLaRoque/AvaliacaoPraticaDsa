const express = require("express");
const router = express.Router();
const controller = require("../controller/pedidoController");

router.post("/", controller.inserir);
router.get("/", controller.listar);
router.get("/:codigo", controller.consultar);
router.put("/:codigo", controller.atualizarSituacao);
router.delete("/:codigo", controller.deletar);

module.exports = router;
