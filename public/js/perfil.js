let usuarioLogado;

async function carregarPerfil() {
  usuarioLogado = await carregarUsuario();
  if (usuarioLogado.perfil === "CLIENTE") {
    const c = await api("/clientes/" + usuarioLogado.id);
    document.getElementById("campos-cliente").classList.remove("escondido");
    document.getElementById("nome").value = c.nome;
    document.getElementById("email").value = c.email;
    document.getElementById("endereco").value = c.endereco;
    document.getElementById("cpf").value = c.cpf;
    document.getElementById("rg").value = c.rg;
    document.getElementById("profissao").value = c.profissao;
    montarCamposVinculos(c.vinculos);
  } else {
    const a = await api("/agentes/" + usuarioLogado.id);
    document.getElementById("campos-agente").classList.remove("escondido");
    document.getElementById("nome").value = a.nome;
    document.getElementById("email").value = a.email;
    document.getElementById("endereco").value = a.endereco;
    document.getElementById("cnpj").value = a.cnpj;
    document.getElementById("tipo").value = a.tipo;
  }
}

function urlPerfil() {
  if (usuarioLogado.perfil === "CLIENTE") {
    return "/clientes/" + usuarioLogado.id;
  }
  return "/agentes/" + usuarioLogado.id;
}

document.getElementById("form-perfil").addEventListener("submit", async (e) => {
  e.preventDefault();
  const dados = {
    nome: document.getElementById("nome").value,
    email: document.getElementById("email").value,
    senha: document.getElementById("senha").value,
    endereco: document.getElementById("endereco").value
  };
  if (usuarioLogado.perfil === "CLIENTE") {
    dados.cpf = document.getElementById("cpf").value;
    dados.rg = document.getElementById("rg").value;
    dados.profissao = document.getElementById("profissao").value;
    dados.vinculos = lerVinculos();
  } else {
    dados.cnpj = document.getElementById("cnpj").value;
    dados.tipo = document.getElementById("tipo").value;
  }
  try {
    await api(urlPerfil(), "PUT", dados);
    mostrarMensagem("Cadastro atualizado.", "sucesso");
    carregarPerfil();
  } catch (erro) {
    mostrarMensagem(erro.message, "erro");
  }
});

document.getElementById("excluir").addEventListener("click", async () => {
  if (!confirm("Tem certeza que quer excluir sua conta? Isso não pode ser desfeito.")) return;
  try {
    await api(urlPerfil(), "DELETE");
    window.location.href = "index.html";
  } catch (erro) {
    mostrarMensagem(erro.message, "erro");
  }
});

carregarPerfil();
