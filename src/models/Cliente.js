const mongoose = require("mongoose");

const vinculoSchema = new mongoose.Schema({
  entidadeEmpregadora: { type: String, required: true },
  rendimento: { type: Number, required: true, min: 0 }
}, { _id: false });

const clienteSchema = new mongoose.Schema({
  nome: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  senha: { type: String, required: true },
  cpf: { type: String, required: true, unique: true },
  rg: { type: String, required: true },
  endereco: { type: String, required: true },
  profissao: { type: String, required: true },
  vinculos: {
    type: [vinculoSchema],
    validate: {
      validator: (v) => v.length <= 3,
      message: "O cliente pode ter no maximo 3 vinculos empregaticios"
    }
  }
});

module.exports = mongoose.model("Cliente", clienteSchema);
