const jwt = require("jsonwebtoken");

const SEGREDO = process.env.JWT_SECRET || "segredo_dev";

function verificarToken(req, res, next) {
  const token = req.cookies.token;
  if (!token) {
    return res.status(401).json({ erro: "Faca login para continuar" });
  }
  try {
    req.usuario = jwt.verify(token, SEGREDO);
    next();
  } catch (e) {
    return res.status(401).json({ erro: "Sessao expirada, faca login de novo" });
  }
}

function somenteCliente(req, res, next) {
  if (req.usuario.perfil !== "CLIENTE") {
    return res.status(403).json({ erro: "Acesso permitido apenas para clientes" });
  }
  next();
}

function somenteAgente(req, res, next) {
  if (req.usuario.perfil !== "AGENTE") {
    return res.status(403).json({ erro: "Acesso permitido apenas para agentes" });
  }
  next();
}

function somenteBanco(req, res, next) {
  if (req.usuario.perfil !== "AGENTE" || req.usuario.tipo !== "BANCO") {
    return res.status(403).json({ erro: "Apenas agentes do tipo banco podem fazer isso" });
  }
  next();
}

module.exports = { verificarToken, somenteCliente, somenteAgente, somenteBanco, SEGREDO };
