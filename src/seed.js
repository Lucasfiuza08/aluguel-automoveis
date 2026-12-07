const mongoose = require("mongoose");
const conectar = require("./config/db");
const Cliente = require("./models/Cliente");
const Agente = require("./models/Agente");
const Automovel = require("./models/Automovel");
const Pedido = require("./models/Pedido");
const Contrato = require("./models/Contrato");

async function popular() {
  await conectar();

  await Contrato.deleteMany({});
  await Pedido.deleteMany({});
  await Automovel.deleteMany({});
  await Cliente.deleteMany({});
  await Agente.deleteMany({});

  const senha = "1234";

  const maria = await Cliente.create({
    nome: "Maria Souza", email: "maria@email.com", senha: senha,
    cpf: "111.111.111-11", rg: "MG-11.111.111", endereco: "Rua A, 100 - Belo Horizonte",
    profissao: "Professora",
    vinculos: [
      { entidadeEmpregadora: "Escola Estadual X", rendimento: 3500 },
      { entidadeEmpregadora: "Curso Y", rendimento: 1200 }
    ]
  });

  const joao = await Cliente.create({
    nome: "Joao Lima", email: "joao@email.com", senha: senha,
    cpf: "222.222.222-22", rg: "MG-22.222.222", endereco: "Av. B, 200 - Contagem",
    profissao: "Analista de Sistemas",
    vinculos: [{ entidadeEmpregadora: "Empresa Z", rendimento: 6000 }]
  });

  const locadora = await Agente.create({
    nome: "Locadora Rapida", email: "empresa@email.com", senha: senha,
    cnpj: "11.111.111/0001-11", endereco: "Rua C, 300 - Belo Horizonte", tipo: "EMPRESA"
  });

  const banco = await Agente.create({
    nome: "Banco Central Minas", email: "banco@email.com", senha: senha,
    cnpj: "22.222.222/0001-22", endereco: "Av. D, 400 - Belo Horizonte", tipo: "BANCO"
  });

  const gol = await Automovel.create({
    marca: "Volkswagen", modelo: "Gol", ano: 2020, placa: "ABC1D23", matricula: "MAT-001",
    proprietarioTipo: "EMPRESA", proprietarioId: locadora._id, proprietarioNome: locadora.nome
  });
  const onix = await Automovel.create({
    marca: "Chevrolet", modelo: "Onix", ano: 2022, placa: "DEF4G56", matricula: "MAT-002",
    proprietarioTipo: "BANCO", proprietarioId: banco._id, proprietarioNome: banco.nome
  });
  await Automovel.create({
    marca: "Fiat", modelo: "Uno", ano: 2015, placa: "GHI7J89", matricula: "MAT-003",
    proprietarioTipo: "CLIENTE", proprietarioId: joao._id, proprietarioNome: joao.nome
  });

  await Pedido.create({
    cliente: maria._id, automovel: gol._id,
    dataInicio: new Date("2026-12-10"), dataFim: new Date("2026-12-20"),
    status: "EM_ANALISE"
  });

  const aprovado = await Pedido.create({
    cliente: joao._id, automovel: onix._id,
    dataInicio: new Date("2026-12-15"), dataFim: new Date("2027-06-15"),
    status: "APROVADO", agente: banco._id,
    avaliacao: { agente: banco._id, data: new Date(), parecer: "APROVADO", observacao: "Renda compativel com o valor" }
  });

  await Contrato.create({
    pedido: aprovado._id, banco: banco._id, valorFinanciado: 15000, prazoMeses: 12, situacao: "ATIVO"
  });

  console.log("Banco populado! Senha de todos os usuarios: 1234");
  console.log("Clientes: maria@email.com, joao@email.com");
  console.log("Agentes: empresa@email.com (empresa), banco@email.com (banco)");
  await mongoose.disconnect();
}

popular().catch((e) => {
  console.log(e);
  mongoose.disconnect();
});
