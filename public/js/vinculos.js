function montarCamposVinculos(vinculos) {
  let html = "";
  for (let i = 0; i < 3; i++) {
    const v = (vinculos && vinculos[i]) || { entidadeEmpregadora: "", rendimento: "" };
    html += '<label>Empregador ' + (i + 1) + ' <input class="empregador" value="' + v.entidadeEmpregadora + '"></label>';
    html += '<label>Rendimento ' + (i + 1) + ' (R$) <input type="number" step="0.01" min="0" class="rendimento" value="' + v.rendimento + '"></label>';
  }
  document.getElementById("vinculos").innerHTML = html;
}

function lerVinculos() {
  const empregadores = document.querySelectorAll(".empregador");
  const rendimentos = document.querySelectorAll(".rendimento");
  const lista = [];
  for (let i = 0; i < empregadores.length; i++) {
    if (empregadores[i].value.trim() !== "") {
      lista.push({ entidadeEmpregadora: empregadores[i].value, rendimento: rendimentos[i].value || 0 });
    }
  }
  return lista;
}
