const Cliente = require("../models/Cliente");
const tratarErro = require("./erro");

async function listar(req, res) {
  try {
    const clientes = await Cliente.find().select("-senha");
    res.json(clientes);
  } catch (e) {
    tratarErro(res, e);
  }
}

async function buscar(req, res) {
  try {
    const cliente = await Cliente.findById(req.params.id).select("-senha");
    if (!cliente) return res.status(404).json({ erro: "Cliente nao encontrado" });
    res.json(cliente);
  } catch (e) {
    tratarErro(res, e);
  }
}

async function atualizar(req, res) {
  try {
    const cliente = await Cliente.findById(req.params.id);
    if (!cliente) return res.status(404).json({ erro: "Cliente nao encontrado" });
    if (!req.body.senha) delete req.body.senha;
    cliente.set(req.body);
    await cliente.save();
    res.json({ mensagem: "Cadastro atualizado" });
  } catch (e) {
    tratarErro(res, e);
  }
}

async function excluir(req, res) {
  try {
    await Cliente.findByIdAndDelete(req.params.id);
    res.clearCookie("token");
    res.json({ mensagem: "Conta excluida" });
  } catch (e) {
    tratarErro(res, e);
  }
}

module.exports = { listar, buscar, atualizar, excluir };
