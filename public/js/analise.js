let pedidos = [];

function rendaTotal(cliente) {
  let total = 0;
  for (const v of cliente.vinculos) {
    total += v.rendimento;
  }
  return total;
}

async function carregarPedidos() {
  const status = document.getElementById("filtro").value;
  pedidos = await api("/pedidos?status=" + status);
  let linhas = "";
  for (const p of pedidos) {
    const cliente = p.cliente ? p.cliente.nome : "(removido)";
    const renda = p.cliente ? "R$ " + rendaTotal(p.cliente).toFixed(2) : "-";
    const carro = p.automovel ? p.automovel.marca + " " + p.automovel.modelo : "(removido)";
    let avaliacao = "-";
    if (p.avaliacao && p.avaliacao.parecer) {
      const agente = p.avaliacao.agente ? p.avaliacao.agente.nome : "";
      avaliacao = p.avaliacao.parecer + " por " + agente + " em " + formatarData(p.avaliacao.data) + "<br>" + p.avaliacao.observacao;
    }
    let acoes = "";
    if (p.status === "EM_ANALISE") {
      acoes = '<button onclick="abrirAvaliacao(\'' + p._id + '\')">Avaliar</button>';
    }
    if (p.status === "APROVADO") {
      acoes = '<button onclick="executar(\'' + p._id + '\')">Colocar em execução</button>';
    }
    linhas += "<tr>" +
      "<td>" + cliente + "</td>" +
      "<td>" + renda + "</td>" +
      "<td>" + carro + "</td>" +
      "<td>" + formatarData(p.dataInicio) + " a " + formatarData(p.dataFim) + "</td>" +
      "<td>" + NOMES_STATUS[p.status] + "</td>" +
      "<td>" + avaliacao + "</td>" +
      "<td>" + acoes + "</td>" +
      "</tr>";
  }
  if (pedidos.length === 0) {
    linhas = '<tr><td colspan="7">Nenhum pedido encontrado.</td></tr>';
  }
  document.getElementById("tabela").innerHTML = linhas;
}

function abrirAvaliacao(id) {
  const p = pedidos.find((x) => x._id === id);
  document.getElementById("id-pedido").value = id;
  document.getElementById("info-pedido").textContent =
    "Cliente: " + p.cliente.nome + " | Profissão: " + p.cliente.profissao +
    " | Renda total: R$ " + rendaTotal(p.cliente).toFixed(2);
  document.getElementById("area-avaliacao").classList.remove("escondido");
}

function fecharAvaliacao() {
  document.getElementById("form-avaliacao").reset();
  document.getElementById("area-avaliacao").classList.add("escondido");
}

async function executar(id) {
  if (!confirm("Confirmar a execução do contrato deste pedido?")) return;
  try {
    await api("/pedidos/" + id + "/executar", "PATCH");
    mostrarMensagem("Contrato em execução.", "sucesso");
    carregarPedidos();
  } catch (erro) {
    mostrarMensagem(erro.message, "erro");
  }
}

document.getElementById("filtro").addEventListener("change", carregarPedidos);
document.getElementById("fechar").addEventListener("click", fecharAvaliacao);

document.getElementById("form-avaliacao").addEventListener("submit", async (e) => {
  e.preventDefault();
  const id = document.getElementById("id-pedido").value;
  try {
    await api("/pedidos/" + id + "/avaliar", "PATCH", {
      parecer: document.getElementById("parecer").value,
      observacao: document.getElementById("observacao").value
    });
    mostrarMensagem("Avaliação registrada.", "sucesso");
    fecharAvaliacao();
    carregarPedidos();
  } catch (erro) {
    mostrarMensagem(erro.message, "erro");
  }
});

carregarUsuario().then(carregarPedidos);
