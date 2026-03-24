function descobrirSigno() {
  const data = document.getElementById("dataNascimento").value;

  if (!data) {
    alert("Escolha uma data!");
    return;
  }

  const dia = +data.split("-")[2];
  const mes = +data.split("-")[1];

  let signo = "";
  let cavaleiro = "";
  let descricao = "";

  // LÓGICA COM IF/ELSE
  if ((mes == 3 && dia >= 21) || (mes == 4 && dia <= 19)) {
    signo = "Áries";
    cavaleiro = "Mu";
    descricao = "Mestre da telecinese e reparador de armaduras.";
  } 
  else if ((mes == 4 && dia >= 20) || (mes == 5 && dia <= 20)) {
    signo = "Touro";
    cavaleiro = "Aldebaran";
    descricao = "Força bruta e golpes devastadores.";
  } 
  else if ((mes == 5 && dia >= 21) || (mes == 6 && dia <= 20)) {
    signo = "Gêmeos";
    cavaleiro = "Saga";
    descricao = "Domina ilusões e o poder da mente.";
  } 
  else if ((mes == 6 && dia >= 21) || (mes == 7 && dia <= 22)) {
    signo = "Câncer";
    cavaleiro = "Máscara da Morte";
    descricao = "Manipula almas no mundo dos mortos.";
  } 
  else if ((mes == 7 && dia >= 23) || (mes == 8 && dia <= 22)) {
    signo = "Leão";
    cavaleiro = "Aiolia";
    descricao = "Velocidade da luz e golpes elétricos.";
  } 
  else if ((mes == 8 && dia >= 23) || (mes == 9 && dia <= 22)) {
    signo = "Virgem";
    cavaleiro = "Shaka";
    descricao = "O homem mais próximo de Deus.";
  } 
  else if ((mes == 9 && dia >= 23) || (mes == 10 && dia <= 22)) {
    signo = "Libra";
    cavaleiro = "Dohko";
    descricao = "Guardião das armas de Libra.";
  } 
  else if ((mes == 10 && dia >= 23) || (mes == 11 && dia <= 21)) {
    signo = "Escorpião";
    cavaleiro = "Milo";
    descricao = "Golpes venenosos e precisos.";
  } 
  else if ((mes == 11 && dia >= 22) || (mes == 12 && dia <= 21)) {
    signo = "Sagitário";
    cavaleiro = "Aiolos";
    descricao = "Flechas de luz e justiça.";
  } 
  else if ((mes == 12 && dia >= 22) || (mes == 1 && dia <= 19)) {
    signo = "Capricórnio";
    cavaleiro = "Shura";
    descricao = "Espada sagrada Excalibur.";
  } 
  else if ((mes == 1 && dia >= 20) || (mes == 2 && dia <= 18)) {
    signo = "Aquário";
    cavaleiro = "Camus";
    descricao = "Controle absoluto do gelo.";
  } 
  else {
    signo = "Peixes";
    cavaleiro = "Afrodite";
    descricao = "Rosas mortais e beleza letal.";
  }

  // OUTPUT
  const resultado = document.getElementById("resultado");
  resultado.classList.remove("hidden");

  resultado.innerHTML = `
    <h2>✨ ${signo}</h2>
    <p><strong>Cavaleiro:</strong> ${cavaleiro}</p>
    <p>${descricao}</p>
  `;
}