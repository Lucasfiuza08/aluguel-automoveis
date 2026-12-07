const Automovel = require("../models/Automovel");
const Cliente = require("../models/Cliente");
const Agente = require("../models/Agente");
const tratarErro = require("./erro");

async function buscarProprietario(tipo, id) {
  if (tipo === "CLIENTE") {
    return await Cliente.findById(id);
  }
  return await Agente.findOne({ _id: id, tipo: tipo });
}

async function listar(req, res) {
  try {
    const automoveis = await Automovel.find();
    res.json(automoveis);
  } catch (e) {
    tratarErro(res, e);
  }
}

async function buscar(req, res) {
  try {
    const automovel = await Automovel.findById(req.params.id);
    if (!automovel) return res.status(404).json({ erro: "Automovel nao encontrado" });
    res.json(automovel);
  } catch (e) {
    tratarErro(res, e);
  }
}

async function salvar(req, res, automovel) {
  const dono = await buscarProprietario(req.body.proprietarioTipo, req.body.proprietarioId);
  if (!dono) {
    return res.status(400).json({ erro: "Escolha um proprietario valido (cliente, empresa ou banco)" });
  }
  automovel.set(req.body);
  automovel.proprietarioNome = dono.nome;
  await automovel.save();
  res.json(automovel);
}

async function criar(req, res) {
  try {
    await salvar(req, res, new Automovel());
  } catch (e) {
    tratarErro(res, e);
  }
}

async function atualizar(req, res) {
  try {
    const automovel = await Automovel.findById(req.params.id);
    if (!automovel) return res.status(404).json({ erro: "Automovel nao encontrado" });
    await salvar(req, res, automovel);
  } catch (e) {
    tratarErro(res, e);
  }
}

async function excluir(req, res) {
  try {
    await Automovel.findByIdAndDelete(req.params.id);
    res.json({ mensagem: "Automovel excluido" });
  } catch (e) {
    tratarErro(res, e);
  }
}

module.exports = { listar, buscar, criar, atualizar, excluir };
