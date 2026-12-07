const mongoose = require("mongoose");

const automovelSchema = new mongoose.Schema({
  marca: { type: String, required: true },
  modelo: { type: String, required: true },
  ano: { type: Number, required: true },
  placa: { type: String, required: true, unique: true, uppercase: true },
  matricula: { type: String, required: true, unique: true },
  proprietarioTipo: { type: String, enum: ["CLIENTE", "EMPRESA", "BANCO"], required: true },
  proprietarioId: { type: mongoose.Schema.Types.ObjectId, required: true },
  proprietarioNome: { type: String }
});

module.exports = mongoose.model("Automovel", automovelSchema);
