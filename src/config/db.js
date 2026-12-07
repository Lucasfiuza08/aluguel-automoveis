const mongoose = require("mongoose");

async function conectar() {
  const url = process.env.MONGO_URL || "mongodb://localhost:27017";
  await mongoose.connect(url, { dbName: "aluguel_automoveis" });
  console.log("MongoDB conectado");
}

module.exports = conectar;
