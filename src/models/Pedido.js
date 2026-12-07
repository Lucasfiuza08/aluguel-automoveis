const mongoose = require("mongoose");

const STATUS = ["EM_ANALISE", "APROVADO", "REPROVADO", "CANCELADO", "CONTRATO_EM_EXECUCAO"];

const pedidoSchema = new mongoose.Schema({
  cliente: { type: mongoose.Schema.Types.ObjectId, ref: "Cliente", required: true },
  automovel: { type: mongoose.Schema.Types.ObjectId, ref: "Automovel", required: true },
  dataInicio: { type: Date, required: true },
  dataFim: { type: Date, required: true },
  dataCriacao: { type: Date, default: Date.now },
  status: { type: String, enum: STATUS, default: "EM_ANALISE" },
  agente: { type: mongoose.Schema.Types.ObjectId, ref: "Agente" },
  avaliacao: {
    agente: { type: mongoose.Schema.Types.ObjectId, ref: "Agente" },
    data: Date,
    parecer: { type: String, enum: ["APROVADO", "REPROVADO"] },
    observacao: String
  }
});

module.exports = mongoose.model("Pedido", pedidoSchema);
