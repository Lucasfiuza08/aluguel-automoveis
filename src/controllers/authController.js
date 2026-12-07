const jwt = require("jsonwebtoken");
const Cliente = require("../models/Cliente");
const Agente = require("../models/Agente");
const { SEGREDO } = require("../middlewares/auth");
const tratarErro = require("./erro");

function gerarCookie(res, usuario, perfil) {
  const dados = {
    id: usuario._id.toString(),
    nome: usuario.nome,
    perfil: perfil,
    tipo: perfil === "AGENTE" ? usuario.tipo : null
  };
  const token = jwt.sign(dados, SEGREDO, { expiresIn: "8h" });
  res.cookie("token", token, { httpOnly: true });
  return dados;
}

async function cadastrar(req, res) {
  try {
    let usuario;
    if (req.body.perfil === "CLIENTE") {
      usuario = await Cliente.create(req.body);
    } else if (req.body.perfil === "AGENTE") {
      usuario = await Agente.create(req.body);
    } else {
      return res.status(400).json({ erro: "Escolha o perfil: cliente ou agente" });
    }
    const dados = gerarCookie(res, usuario, req.body.perfil);
    res.status(201).json(dados);
  } catch (e) {
    tratarErro(res, e);
  }
}

async function login(req, res) {
  try {
    const { email, senha } = req.body;
    let usuario = await Cliente.findOne({ email: email, senha: senha });
    let perfil = "CLIENTE";
    if (!usuario) {
      usuario = await Agente.findOne({ email: email, senha: senha });
      perfil = "AGENTE";
    }
    if (!usuario) {
      return res.status(401).json({ erro: "Email ou senha incorretos" });
    }
    const dados = gerarCookie(res, usuario, perfil);
    res.json(dados);
  } catch (e) {
    tratarErro(res, e);
  }
}

function logout(req, res) {
  res.clearCookie("token");
  res.json({ mensagem: "Saiu do sistema" });
}

function eu(req, res) {
  res.json(req.usuario);
}

module.exports = { cadastrar, login, logout, eu };
