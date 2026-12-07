const Contrato = require("../models/Contrato");
const tratarErro = require("./erro");

async function listar(req, res) {
  try {
    const contratos = await Contrato.find()
      .populate({ path: "pedido", populate: [{ path: "cliente", select: "nome" }, { path: "automovel" }] })
      .populate("banco", "nome");
    res.json(contratos);
  } catch (e) {
    tratarErro(res, e);
  }
}

async function criar(req, res) {
  try {
    const contrato = await Contrato.create({
      pedido: req.body.pedido,
      banco: req.usuario.id,
      valorFinanciado: req.body.valorFinanciado,
      prazoMeses: req.body.prazoMeses,
      situacao: req.body.situacao
    });
    res.status(201).json(contrato);
  } catch (e) {
    tratarErro(res, e);
  }
}

async function atualizar(req, res) {
  try {
    const contrato = await Contrato.findById(req.params.id);
    if (!contrato) return res.status(404).json({ erro: "Contrato nao encontrado" });
    contrato.valorFinanciado = req.body.valorFinanciado;
    contrato.prazoMeses = req.body.prazoMeses;
    contrato.situacao = req.body.situacao;
    await contrato.save();
    res.json(contrato);
  } catch (e) {
    tratarErro(res, e);
  }
}

async function excluir(req, res) {
  try {
    await Contrato.findByIdAndDelete(req.params.id);
    res.json({ mensagem: "Contrato excluido" });
  } catch (e) {
    tratarErro(res, e);
  }
}

module.exports = { listar, criar, atualizar, excluir };
