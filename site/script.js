const perguntas = [
  {
    pergunta: "Qual é o principal gás responsável pelo aquecimento global?",
    opcoes: ["CO₂", "Oxigênio", "Nitrogênio", "Ozônio"],
    resposta: 0
  },
  {
    pergunta: "Qual setor mais emite CO₂?",
    opcoes: ["Transporte", "Indústria", "Agricultura", "Energia"],
    resposta: 3
  }
];

window.onload = () => {
  const container = document.getElementById("quiz-container");
  perguntas.forEach((p, i) => {
    let bloco = document.createElement("div");
    bloco.innerHTML = `<p>${p.pergunta}</p>` +
      p.opcoes.map((opc, j) =>
        `<label><input type="radio" name="q${i}" value="${j}"> ${opc}</label><br>`
      ).join("");
    container.appendChild(bloco);
  });
};

function verificarRespostas() {
  let acertos = 0;
  perguntas.forEach((p, i) => {
    const selecionado = document.querySelector(`input[name="q${i}"]:checked`);
    if (selecionado && parseInt(selecionado.value) === p.resposta) {
      acertos++;
    }
  });
  document.getElementById("resultado").innerText = `Você acertou ${acertos} de ${perguntas.length} questões!`;
}
