// DADOS DAS EQUIPES
var equipes = [
  { nome: "Equipe Vermelha",   cor: "#e74c3c" },
  { nome: "Equipe Azul",    cor: "#3498db" },
  { nome: "Equipe Roxa",   cor: "#9b59b6" },
  { nome: "Equipe Amarela",   cor: "#f39c12" },
  { nome: "Equipe Verde", cor: "#009a2e" }
];

// CALCULAR PONTOS DE UMA EQUIPE
function calcularPontos(arrecadacao, atividades) {
  var pontoArrecadacao = arrecadacao * 2;
  var pontoAtividade   = atividades * 5;
  var bonus = (arrecadacao >= 50 && atividades >= 5) ? 20 : 0;
  return pontoArrecadacao + pontoAtividade + bonus;
}

// ATUALIZAR PONTOS EM TEMPO REAL
function atualizarPts(i) {
  var inputArr = document.getElementById("arrecadacao-" + i);
  var inputAtv = document.getElementById("atividades-" + i);
  var display  = document.getElementById("pts-" + i);
  var arr = parseFloat(inputArr.value) || 0;
  var atv = parseFloat(inputAtv.value) || 0;
  display.textContent = calcularPontos(arr, atv).toFixed(0) + " pts";
}

// RENDERIZAR INPUTS DAS EQUIPES
function renderEquipes() {
  var container = document.getElementById("equipes-container");
  var html = "";
  for (var i = 0; i < equipes.length; i++) {
    html += '<div class="equipe-row">';
    html += '  <label style="color:' + equipes[i].cor + ';">🏅 ' + equipes[i].nome + '</label>';
    html += '  <input type="number" id="arrecadacao-' + i + '" placeholder="Arrecadação (kg)" min="0" value="0"/>';
    html += '  <input type="number" id="atividades-' + i + '" placeholder="Atividades realizadas" min="0" value="0"/>';
    html += '  <div class="pontos-display" id="pts-' + i + '">0 pts</div>';
    html += '</div>';
  }
  container.innerHTML = html;
  for (var j = 0; j < equipes.length; j++) {
    adicionarEvento(j);
  }
}

// ADICIONAR EVENTOS (separado para evitar problema de closure no loop)
function adicionarEvento(i) {
  document.getElementById("arrecadacao-" + i).addEventListener("input", function() { atualizarPts(i); });
  document.getElementById("atividades-"  + i).addEventListener("input", function() { atualizarPts(i); });
}

// CALCULAR E EXIBIR RANKING
function calcularRanking() {
  var resultados = [];
  for (var i = 0; i < equipes.length; i++) {
    var arr = parseFloat(document.getElementById("arrecadacao-" + i).value) || 0;
    var atv = parseFloat(document.getElementById("atividades-"  + i).value) || 0;
    resultados.push({ nome: equipes[i].nome, cor: equipes[i].cor, pontos: calcularPontos(arr, atv) });
  }
  resultados.sort(function(a, b) { return b.pontos - a.pontos; });

  var maxPts   = resultados[0].pontos || 1;
  var medalhas = ["🥇", "🥈", "🥉"];
  var classes  = ["rank-1", "rank-2", "rank-3", "rank-other", "rank-other"];
  var html = "";

  for (var j = 0; j < resultados.length; j++) {
    var barWidth = ((resultados[j].pontos / maxPts) * 100).toFixed(1);
    html += '<div class="rank-item ' + (classes[j] || "rank-other") + '">';
    html += '  <div class="rank-pos" style="color:' + resultados[j].cor + ';">' + (medalhas[j] || (j+1)) + '</div>';
    html += '  <div class="rank-nome">' + resultados[j].nome + '</div>';
    html += '  <div class="rank-bar-wrap"><div class="rank-bar" style="width:' + barWidth + '%;background:' + resultados[j].cor + ';"></div></div>';
    html += '  <div class="rank-pts">' + resultados[j].pontos.toFixed(0) + '</div>';
    html += '</div>';
  }
  document.getElementById("ranking").innerHTML = html;
}

// SMOOTH SCROLL
function configurarSmoothScroll() {
  var links = document.querySelectorAll('a[href^="#"]');
  for (var i = 0; i < links.length; i++) {
    links[i].addEventListener("click", function(e) {
      e.preventDefault();
      var alvo = document.querySelector(this.getAttribute("href"));
      if (alvo) alvo.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }
}

// INICIALIZAÇÃO
document.addEventListener("DOMContentLoaded", function() {
  renderEquipes();
  configurarSmoothScroll();
  document.getElementById("btn-calcular").addEventListener("click", calcularRanking);
});