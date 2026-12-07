const express = require("express");
const router = express.Router();

const { verificarToken, somenteCliente, somenteAgente, somenteBanco } = require("../middlewares/auth");
const auth = require("../controllers/authController");
const clientes = require("../controllers/clienteController");
const agentes = require("../controllers/agenteController");
const automoveis = require("../controllers/automovelController");
const pedidos = require("../controllers/pedidoController");
const contratos = require("../controllers/contratoController");

router.post("/auth/cadastro", auth.cadastrar);
router.post("/auth/login", auth.login);
router.post("/auth/logout", auth.logout);

router.use(verificarToken);
router.get("/auth/eu", auth.eu);

router.get("/clientes", clientes.listar);
router.get("/clientes/:id", clientes.buscar);
router.put("/clientes/:id", clientes.atualizar);
router.delete("/clientes/:id", clientes.excluir);

router.get("/agentes", agentes.listar);
router.get("/agentes/:id", agentes.buscar);
router.put("/agentes/:id", agentes.atualizar);
router.delete("/agentes/:id", agentes.excluir);

router.get("/automoveis", automoveis.listar);
router.get("/automoveis/:id", automoveis.buscar);
router.post("/automoveis", automoveis.criar);
router.put("/automoveis/:id", automoveis.atualizar);
router.delete("/automoveis/:id", automoveis.excluir);

router.get("/pedidos/meus", somenteCliente, pedidos.meusPedidos);
router.post("/pedidos", somenteCliente, pedidos.criar);
router.put("/pedidos/:id", somenteCliente, pedidos.atualizar);
router.patch("/pedidos/:id/cancelar", somenteCliente, pedidos.cancelar);

router.get("/pedidos", somenteAgente, pedidos.listarTodos);
router.patch("/pedidos/:id/avaliar", somenteAgente, pedidos.avaliar);
router.patch("/pedidos/:id/executar", somenteAgente, pedidos.executar);

router.get("/contratos", contratos.listar);
router.post("/contratos", somenteBanco, contratos.criar);
router.put("/contratos/:id", somenteBanco, contratos.atualizar);
router.delete("/contratos/:id", somenteBanco, contratos.excluir);

module.exports = router;
