let automoveis = [];
let clientes = [];
let agentes = [];

async function carregarProprietarios() {
  agentes = await api("/agentes");
  clientes = await api("/clientes");
  montarOpcoesProprietario();
}

function montarOpcoesProprietario() {
  const tipo = document.getElementById("proprietarioTipo").value;
  let lista;
  if (tipo === "CLIENTE") {
    lista = clientes;
  } else {
    lista = agentes.filter((a) => a.tipo === tipo);
  }
  let opcoes = "";
  for (const p of lista) {
    opcoes += '<option value="' + p._id + '">' + p.nome + "</option>";
  }
  document.getElementById("proprietarioId").innerHTML = opcoes;
}

async function carregarAutomoveis() {
  automoveis = await api("/automoveis");
  let linhas = "";
  for (const a of automoveis) {
    linhas += "<tr>" +
      "<td>" + a.marca + "</td>" +
      "<td>" + a.modelo + "</td>" +
      "<td>" + a.ano + "</td>" +
      "<td>" + a.placa + "</td>" +
      "<td>" + a.matricula + "</td>" +
      "<td>" + a.proprietarioNome + " (" + a.proprietarioTipo + ")</td>" +
      '<td><button onclick="editar(\'' + a._id + '\')">Editar</button>' +
      '<button onclick="excluir(\'' + a._id + '\')">Excluir</button></td>' +
      "</tr>";
  }
  document.getElementById("tabela").innerHTML = linhas;
}

function limparForm() {
  document.getElementById("form-automovel").reset();
  document.getElementById("id-automovel").value = "";
  document.getElementById("titulo-form").textContent = "Novo automóvel";
  document.getElementById("cancelar-edicao").classList.add("escondido");
  montarOpcoesProprietario();
}

function editar(id) {
  const a = automoveis.find((x) => x._id === id);
  document.getElementById("id-automovel").value = a._id;
  document.getElementById("marca").value = a.marca;
  document.getElementById("modelo").value = a.modelo;
  document.getElementById("ano").value = a.ano;
  document.getElementById("placa").value = a.placa;
  document.getElementById("matricula").value = a.matricula;
  document.getElementById("proprietarioTipo").value = a.proprietarioTipo;
  montarOpcoesProprietario();
  document.getElementById("proprietarioId").value = a.proprietarioId;
  document.getElementById("titulo-form").textContent = "Editando automóvel";
  document.getElementById("cancelar-edicao").classList.remove("escondido");
}

async function excluir(id) {
  if (!confirm("Excluir este automóvel?")) return;
  try {
    await api("/automoveis/" + id, "DELETE");
    mostrarMensagem("Automóvel excluído.", "sucesso");
    carregarAutomoveis();
  } catch (erro) {
    mostrarMensagem(erro.message, "erro");
  }
}

document.getElementById("proprietarioTipo").addEventListener("change", montarOpcoesProprietario);
document.getElementById("cancelar-edicao").addEventListener("click", limparForm);

document.getElementById("form-automovel").addEventListener("submit", async (e) => {
  e.preventDefault();
  const id = document.getElementById("id-automovel").value;
  const dados = {
    marca: document.getElementById("marca").value,
    modelo: document.getElementById("modelo").value,
    ano: document.getElementById("ano").value,
    placa: document.getElementById("placa").value,
    matricula: document.getElementById("matricula").value,
    proprietarioTipo: document.getElementById("proprietarioTipo").value,
    proprietarioId: document.getElementById("proprietarioId").value
  };
  try {
    if (id) {
      await api("/automoveis/" + id, "PUT", dados);
      mostrarMensagem("Automóvel atualizado.", "sucesso");
    } else {
      await api("/automoveis", "POST", dados);
      mostrarMensagem("Automóvel cadastrado.", "sucesso");
    }
    limparForm();
    carregarAutomoveis();
  } catch (erro) {
    mostrarMensagem(erro.message, "erro");
  }
});

carregarUsuario().then(() => {
  carregarProprietarios();
  carregarAutomoveis();
});
