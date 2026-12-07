const mongoose = require("mongoose");

const contratoSchema = new mongoose.Schema({
  pedido: { type: mongoose.Schema.Types.ObjectId, ref: "Pedido", required: true, unique: true },
  banco: { type: mongoose.Schema.Types.ObjectId, ref: "Agente", required: true },
  valorFinanciado: { type: Number, required: true, min: 0 },
  prazoMeses: { type: Number, required: true, min: 1 },
  situacao: { type: String, enum: ["ATIVO", "QUITADO", "INADIMPLENTE", "CANCELADO"], default: "ATIVO" }
});

module.exports = mongoose.model("Contrato", contratoSchema);
