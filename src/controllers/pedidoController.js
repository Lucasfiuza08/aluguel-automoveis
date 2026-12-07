const Pedido = require("../models/Pedido");
const tratarErro = require("./erro");

async function meusPedidos(req, res) {
  try {
    const pedidos = await Pedido.find({ cliente: req.usuario.id })
      .populate("automovel")
      .populate("avaliacao.agente", "nome");
    res.json(pedidos);
  } catch (e) {
    tratarErro(res, e);
  }
}

async function criar(req, res) {
  try {
    const pedido = await Pedido.create({
      cliente: req.usuario.id,
      automovel: req.body.automovel,
      dataInicio: req.body.dataInicio,
      dataFim: req.body.dataFim
    });
    res.status(201).json(pedido);
  } catch (e) {
    tratarErro(res, e);
  }
}

async function buscarPedidoDoCliente(req, res) {
  const pedido = await Pedido.findById(req.params.id);
  if (!pedido) {
    res.status(404).json({ erro: "Pedido nao encontrado" });
    return null;
  }
  if (pedido.cliente.toString() !== req.usuario.id) {
    res.status(403).json({ erro: "Esse pedido nao e seu" });
    return null;
  }
  return pedido;
}

async function atualizar(req, res) {
  try {
    const pedido = await buscarPedidoDoCliente(req, res);
    if (!pedido) return;
    pedido.automovel = req.body.automovel;
    pedido.dataInicio = req.body.dataInicio;
    pedido.dataFim = req.body.dataFim;
    await pedido.save();
    res.json(pedido);
  } catch (e) {
    tratarErro(res, e);
  }
}

async function cancelar(req, res) {
  try {
    const pedido = await buscarPedidoDoCliente(req, res);
    if (!pedido) return;
    pedido.status = "CANCELADO";
    await pedido.save();
    res.json(pedido);
  } catch (e) {
    tratarErro(res, e);
  }
}

async function listarTodos(req, res) {
  try {
    const filtro = {};
    if (req.query.status) filtro.status = req.query.status;
    const pedidos = await Pedido.find(filtro)
      .populate("cliente", "nome profissao vinculos")
      .populate("automovel")
      .populate("avaliacao.agente", "nome");
    res.json(pedidos);
  } catch (e) {
    tratarErro(res, e);
  }
}

async function avaliar(req, res) {
  try {
    const pedido = await Pedido.findById(req.params.id);
    if (!pedido) return res.status(404).json({ erro: "Pedido nao encontrado" });
    if (pedido.status === "CANCELADO") {
      return res.status(400).json({ erro: "Pedido cancelado nao pode ser avaliado" });
    }
    pedido.agente = req.usuario.id;
    pedido.avaliacao = {
      agente: req.usuario.id,
      data: new Date(),
      parecer: req.body.parecer,
      observacao: req.body.observacao
    };
    pedido.status = req.body.parecer;
    await pedido.save();
    res.json(pedido);
  } catch (e) {
    tratarErro(res, e);
  }
}

async function executar(req, res) {
  try {
    const pedido = await Pedido.findById(req.params.id);
    if (!pedido) return res.status(404).json({ erro: "Pedido nao encontrado" });
    if (pedido.status === "CANCELADO") {
      return res.status(400).json({ erro: "Pedido cancelado nao pode ser colocado em execucao" });
    }
    pedido.status = "CONTRATO_EM_EXECUCAO";
    await pedido.save();
    res.json(pedido);
  } catch (e) {
    tratarErro(res, e);
  }
}

module.exports = { meusPedidos, criar, atualizar, cancelar, listarTodos, avaliar, executar };
