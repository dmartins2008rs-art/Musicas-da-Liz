document.addEventListener("DOMContentLoaded", function () {

  const btnCantar = document.getElementById("btn-cantar");
  const telaInicial = document.getElementById("tela-inicial");
  const telaMusica = document.getElementById("tela-musica");
  const player = document.getElementById("player");

  btnCantar.addEventListener("click", function () {
    telaInicial.classList.remove("ativa");
    telaMusica.classList.add("ativa");
  });

  window.voltarInicio = function () {
    telaMusica.classList.remove("ativa");
    telaInicial.classList.add("ativa");
    player.pause();
  };

  window.tocar = function (arquivo) {
    player.src = arquivo;
    player.play();
  };

});
