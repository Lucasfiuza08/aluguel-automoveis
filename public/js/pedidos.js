let pedidos = [];

async function carregarAutomoveis() {
  const automoveis = await api("/automoveis");
  let opcoes = "";
  for (const a of automoveis) {
    opcoes += '<option value="' + a._id + '">' + a.marca + " " + a.modelo + " (" + a.placa + ")</option>";
  }
  document.getElementById("automovel").innerHTML = opcoes;
}

async function carregarPedidos() {
  pedidos = await api("/pedidos/meus");
  let linhas = "";
  for (const p of pedidos) {
    const carro = p.automovel ? p.automovel.marca + " " + p.automovel.modelo : "(removido)";
    let avaliacao = "-";
    if (p.avaliacao && p.avaliacao.parecer) {
      const agente = p.avaliacao.agente ? p.avaliacao.agente.nome : "";
      avaliacao = p.avaliacao.parecer + " por " + agente + " em " + formatarData(p.avaliacao.data) + "<br>" + p.avaliacao.observacao;
    }
    let acoes = "";
    if (p.status !== "CANCELADO") {
      acoes += '<button onclick="editar(\'' + p._id + '\')">Editar</button>';
      acoes += '<button onclick="cancelar(\'' + p._id + '\')">Cancelar</button>';
    }
    linhas += "<tr>" +
      "<td>" + formatarData(p.dataCriacao) + "</td>" +
      "<td>" + carro + "</td>" +
      "<td>" + formatarData(p.dataInicio) + " a " + formatarData(p.dataFim) + "</td>" +
      "<td>" + NOMES_STATUS[p.status] + "</td>" +
      "<td>" + avaliacao + "</td>" +
      "<td>" + acoes + "</td>" +
      "</tr>";
  }
  if (pedidos.length === 0) {
    linhas = '<tr><td colspan="6">Você ainda não fez nenhum pedido.</td></tr>';
  }
  document.getElementById("tabela").innerHTML = linhas;
}

function limparForm() {
  document.getElementById("form-pedido").reset();
  document.getElementById("id-pedido").value = "";
  document.getElementById("titulo-form").textContent = "Novo pedido";
  document.getElementById("cancelar-edicao").classList.add("escondido");
}

function editar(id) {
  const p = pedidos.find((x) => x._id === id);
  document.getElementById("id-pedido").value = p._id;
  document.getElementById("automovel").value = p.automovel ? p.automovel._id : "";
  document.getElementById("dataInicio").value = dataInput(p.dataInicio);
  document.getElementById("dataFim").value = dataInput(p.dataFim);
  document.getElementById("titulo-form").textContent = "Editando pedido";
  document.getElementById("cancelar-edicao").classList.remove("escondido");
}

async function cancelar(id) {
  if (!confirm("Deseja cancelar este pedido?")) return;
  try {
    await api("/pedidos/" + id + "/cancelar", "PATCH");
    mostrarMensagem("Pedido cancelado.", "sucesso");
    carregarPedidos();
  } catch (erro) {
    mostrarMensagem(erro.message, "erro");
  }
}

document.getElementById("cancelar-edicao").addEventListener("click", limparForm);

document.getElementById("form-pedido").addEventListener("submit", async (e) => {
  e.preventDefault();
  const id = document.getElementById("id-pedido").value;
  const dados = {
    automovel: document.getElementById("automovel").value,
    dataInicio: document.getElementById("dataInicio").value,
    dataFim: document.getElementById("dataFim").value
  };
  try {
    if (id) {
      await api("/pedidos/" + id, "PUT", dados);
      mostrarMensagem("Pedido atualizado.", "sucesso");
    } else {
      await api("/pedidos", "POST", dados);
      mostrarMensagem("Pedido criado! Agora ele aguarda a análise de um agente.", "sucesso");
    }
    limparForm();
    carregarPedidos();
  } catch (erro) {
    mostrarMensagem(erro.message, "erro");
  }
});

carregarUsuario().then(() => {
  carregarAutomoveis();
  carregarPedidos();
});
