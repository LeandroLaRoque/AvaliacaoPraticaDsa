const express = require("express");
const pedidoRoutes = require("./routes/pedidoRoutes");

const app = express();
app.use(express.json());
app.use("/api/pedidos", pedidoRoutes);

module.exports = app;
