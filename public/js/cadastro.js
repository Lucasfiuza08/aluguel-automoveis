const selectPerfil = document.getElementById("perfil");

function trocarPerfil() {
  const cliente = selectPerfil.value === "CLIENTE";
  document.getElementById("campos-cliente").classList.toggle("escondido", !cliente);
  document.getElementById("campos-agente").classList.toggle("escondido", cliente);
}

selectPerfil.addEventListener("change", trocarPerfil);
montarCamposVinculos();

document.getElementById("form-cadastro").addEventListener("submit", async (e) => {
  e.preventDefault();
  const dados = {
    perfil: selectPerfil.value,
    nome: document.getElementById("nome").value,
    email: document.getElementById("email").value,
    senha: document.getElementById("senha").value,
    endereco: document.getElementById("endereco").value
  };
  if (dados.perfil === "CLIENTE") {
    dados.cpf = document.getElementById("cpf").value;
    dados.rg = document.getElementById("rg").value;
    dados.profissao = document.getElementById("profissao").value;
    dados.vinculos = lerVinculos();
  } else {
    dados.cnpj = document.getElementById("cnpj").value;
    dados.tipo = document.getElementById("tipo").value;
  }

  try {
    const usuario = await api("/auth/cadastro", "POST", dados);
    window.location.href = usuario.perfil === "CLIENTE" ? "pedidos.html" : "analise.html";
  } catch (erro) {
    mostrarMensagem(erro.message, "erro");
  }
});
