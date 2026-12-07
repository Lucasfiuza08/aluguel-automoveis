const mongoose = require("mongoose");

const agenteSchema = new mongoose.Schema({
  nome: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  senha: { type: String, required: true },
  cnpj: { type: String, required: true, unique: true },
  endereco: { type: String, required: true },
  tipo: { type: String, enum: ["EMPRESA", "BANCO"], required: true }
});

module.exports = mongoose.model("Agente", agenteSchema);
