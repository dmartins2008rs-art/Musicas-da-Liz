const player = document.getElementById("player");

const totalMusicas = 7;
let musicaAtual = 1;

function tocarMusica(numero) {
  musicaAtual = numero;
  player.src = `musica${numero}.mp3`;
  player.play();
}

function iniciarPlaylist() {
  musicaAtual = 1;
  tocarMusica(musicaAtual);
}

player.addEventListener("ended", () => {
  musicaAtual++;
  if (musicaAtual <= totalMusicas) {
    tocarMusica(musicaAtual);
  }
});
