async function carregarClientes() {
  const clientes = await api("/clientes");
  let linhas = "";
  for (const c of clientes) {
    let vinculos = "";
    for (const v of c.vinculos) {
      vinculos += v.entidadeEmpregadora + ": R$ " + v.rendimento.toFixed(2) + "<br>";
    }
    linhas += "<tr>" +
      "<td>" + c.nome + "</td>" +
      "<td>" + c.cpf + "</td>" +
      "<td>" + c.rg + "</td>" +
      "<td>" + c.profissao + "</td>" +
      "<td>" + c.endereco + "</td>" +
      "<td>" + (vinculos || "-") + "</td>" +
      "</tr>";
  }
  document.getElementById("tabela").innerHTML = linhas;
}

carregarUsuario().then(carregarClientes);
