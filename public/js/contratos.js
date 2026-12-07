let contratos = [];
let usuarioLogado;

function ehBanco() {
  return usuarioLogado.perfil === "AGENTE" && usuarioLogado.tipo === "BANCO";
}

async function carregarPedidosAprovados() {
  const pedidos = await api("/pedidos");
  let opcoes = "";
  for (const p of pedidos) {
    const carro = p.automovel ? p.automovel.marca + " " + p.automovel.modelo : "";
    const cliente = p.cliente ? p.cliente.nome : "";
    opcoes += '<option value="' + p._id + '">' + cliente + " - " + carro + " (" + NOMES_STATUS[p.status] + ")</option>";
  }
  document.getElementById("pedido").innerHTML = opcoes;
}

async function carregarContratos() {
  contratos = await api("/contratos");
  let linhas = "";
  for (const c of contratos) {
    const pedido = c.pedido || {};
    const cliente = pedido.cliente ? pedido.cliente.nome : "-";
    const carro = pedido.automovel ? pedido.automovel.marca + " " + pedido.automovel.modelo : "-";
    let acoes = "";
    if (ehBanco()) {
      acoes = '<button onclick="editar(\'' + c._id + '\')">Editar</button>' +
        '<button onclick="excluir(\'' + c._id + '\')">Excluir</button>';
    }
    linhas += "<tr>" +
      "<td>" + cliente + "</td>" +
      "<td>" + carro + "</td>" +
      "<td>" + c.banco.nome + "</td>" +
      "<td>R$ " + c.valorFinanciado.toFixed(2) + "</td>" +
      "<td>" + c.prazoMeses + " meses</td>" +
      "<td>" + c.situacao + "</td>" +
      "<td>" + acoes + "</td>" +
      "</tr>";
  }
  if (contratos.length === 0) {
    linhas = '<tr><td colspan="7">Nenhum contrato de crédito.</td></tr>';
  }
  document.getElementById("tabela").innerHTML = linhas;
}

function limparForm() {
  document.getElementById("form-contrato").reset();
  document.getElementById("id-contrato").value = "";
  document.getElementById("pedido").disabled = false;
  document.getElementById("titulo-form").textContent = "Novo contrato";
  document.getElementById("cancelar-edicao").classList.add("escondido");
}

function editar(id) {
  const c = contratos.find((x) => x._id === id);
  document.getElementById("id-contrato").value = c._id;
  document.getElementById("pedido").value = c.pedido._id;
  document.getElementById("pedido").disabled = true;
  document.getElementById("valorFinanciado").value = c.valorFinanciado;
  document.getElementById("prazoMeses").value = c.prazoMeses;
  document.getElementById("situacao").value = c.situacao;
  document.getElementById("titulo-form").textContent = "Editando contrato";
  document.getElementById("cancelar-edicao").classList.remove("escondido");
}

async function excluir(id) {
  if (!confirm("Excluir este contrato?")) return;
  try {
    await api("/contratos/" + id, "DELETE");
    mostrarMensagem("Contrato excluído.", "sucesso");
    carregarContratos();
  } catch (erro) {
    mostrarMensagem(erro.message, "erro");
  }
}

document.getElementById("cancelar-edicao").addEventListener("click", limparForm);

document.getElementById("form-contrato").addEventListener("submit", async (e) => {
  e.preventDefault();
  const id = document.getElementById("id-contrato").value;
  const dados = {
    pedido: document.getElementById("pedido").value,
    valorFinanciado: document.getElementById("valorFinanciado").value,
    prazoMeses: document.getElementById("prazoMeses").value,
    situacao: document.getElementById("situacao").value
  };
  try {
    if (id) {
      await api("/contratos/" + id, "PUT", dados);
      mostrarMensagem("Contrato atualizado.", "sucesso");
    } else {
      await api("/contratos", "POST", dados);
      mostrarMensagem("Contrato criado.", "sucesso");
    }
    limparForm();
    carregarContratos();
  } catch (erro) {
    mostrarMensagem(erro.message, "erro");
  }
});

carregarUsuario().then((usuario) => {
  usuarioLogado = usuario;
  if (ehBanco()) {
    document.getElementById("area-banco").classList.remove("escondido");
    carregarPedidosAprovados();
  }
  carregarContratos();
});
