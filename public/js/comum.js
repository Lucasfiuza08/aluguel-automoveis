async function api(url, metodo, corpo) {
  const opcoes = { method: metodo || "GET", headers: {} };
  if (corpo) {
    opcoes.headers["Content-Type"] = "application/json";
    opcoes.body = JSON.stringify(corpo);
  }
  const resposta = await fetch("/api" + url, opcoes);
  const dados = await resposta.json();
  if (resposta.status === 401 && url !== "/auth/login") {
    window.location.href = "index.html";
  }
  if (!resposta.ok) {
    throw new Error(dados.erro || "Erro na requisicao");
  }
  return dados;
}

function mostrarMensagem(texto, tipo) {
  const div = document.getElementById("mensagem");
  div.textContent = texto;
  div.className = tipo;
}

const NOMES_STATUS = {
  EM_ANALISE: "Em análise",
  APROVADO: "Aprovado",
  REPROVADO: "Reprovado",
  CANCELADO: "Cancelado",
  CONTRATO_EM_EXECUCAO: "Contrato em execução"
};

function formatarData(data) {
  if (!data) return "-";
  return new Date(data).toLocaleDateString("pt-BR", { timeZone: "UTC" });
}

function dataInput(data) {
  return new Date(data).toISOString().substring(0, 10);
}

async function carregarUsuario() {
  const usuario = await api("/auth/eu");
  let links = "";
  if (usuario.perfil === "CLIENTE") {
    links += '<a href="pedidos.html">Meus pedidos</a>';
  } else {
    links += '<a href="analise.html">Análise de pedidos</a>';
    links += '<a href="clientes.html">Clientes</a>';
  }
  links += '<a href="automoveis.html">Automóveis</a>';
  links += '<a href="agentes.html">Agentes</a>';
  links += '<a href="contratos.html">Contratos de crédito</a>';
  links += '<a href="perfil.html">Meu cadastro</a>';
  links += '<a href="#" id="sair">Sair (' + usuario.nome + ')</a>';
  document.querySelector("nav").innerHTML = links;

  document.getElementById("sair").addEventListener("click", async (e) => {
    e.preventDefault();
    await api("/auth/logout", "POST");
    window.location.href = "index.html";
  });
  return usuario;
}
