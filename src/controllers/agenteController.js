const Agente = require("../models/Agente");
const tratarErro = require("./erro");

async function listar(req, res) {
  try {
    const agentes = await Agente.find().select("-senha");
    res.json(agentes);
  } catch (e) {
    tratarErro(res, e);
  }
}

async function buscar(req, res) {
  try {
    const agente = await Agente.findById(req.params.id).select("-senha");
    if (!agente) return res.status(404).json({ erro: "Agente nao encontrado" });
    res.json(agente);
  } catch (e) {
    tratarErro(res, e);
  }
}

async function atualizar(req, res) {
  try {
    const agente = await Agente.findById(req.params.id);
    if (!agente) return res.status(404).json({ erro: "Agente nao encontrado" });
    if (!req.body.senha) delete req.body.senha;
    agente.set(req.body);
    await agente.save();
    res.json({ mensagem: "Cadastro atualizado" });
  } catch (e) {
    tratarErro(res, e);
  }
}

async function excluir(req, res) {
  try {
    await Agente.findByIdAndDelete(req.params.id);
    res.clearCookie("token");
    res.json({ mensagem: "Conta excluida" });
  } catch (e) {
    tratarErro(res, e);
  }
}

module.exports = { listar, buscar, atualizar, excluir };
