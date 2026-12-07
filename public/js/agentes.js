async function carregarAgentes() {
  const agentes = await api("/agentes");
  let linhas = "";
  for (const a of agentes) {
    linhas += "<tr>" +
      "<td>" + a.nome + "</td>" +
      "<td>" + a.tipo + "</td>" +
      "<td>" + a.cnpj + "</td>" +
      "<td>" + a.endereco + "</td>" +
      "<td>" + a.email + "</td>" +
      "</tr>";
  }
  document.getElementById("tabela").innerHTML = linhas;
}

carregarUsuario().then(carregarAgentes);
