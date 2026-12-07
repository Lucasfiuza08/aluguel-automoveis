function tratarErro(res, e) {
  if (e.code === 11000) {
    const campo = Object.keys(e.keyValue)[0];
    return res.status(400).json({ erro: "Ja existe um cadastro com esse " + campo });
  }
  if (e.name === "ValidationError") {
    const msgs = Object.values(e.errors).map((x) => x.message);
    return res.status(400).json({ erro: msgs.join(", ") });
  }
  if (e.name === "CastError") {
    return res.status(400).json({ erro: "Id invalido" });
  }
  console.log(e);
  return res.status(500).json({ erro: "Erro no servidor" });
}

module.exports = tratarErro;
