let player;
let inimigos = [];
let balasJogador = [];
let balasInimigos = [];
let poderes = [];
let pontos = 0;
let estado = 'inicio';
let tempoEscudo = 0;
let tempoLento = 0;
let tempoJogo = 0;
let proximoInimigo = 0;
let proximoTiro = 0;
let proximoPoder = 0;
let quantidadeInimigos = 0;
let numeroPoder = 0;

function setup() {
  let tela = createCanvas(420, 600);
  tela.parent('area-jogo');
  textFont('Fredoka');
  player = new Nave(width / 2 - 17, height - 70, '#50d5ff');
}

function draw() {
  background('#25134d');

  // Estrelas para enfeitar o background
  noStroke();
  for (let i = 0; i < 35; i++) {
    fill(i % 2 == 0 ? '#68439b' : '#49357c');
    circle((i * 71) % width, (i * 97) % height, 3);
  }

  if (estado != 'jogando') {
    fill('#ffe16b');
    textAlign(CENTER);
    textSize(22);
    text('DERROTE OS HUNTERS', width / 2, height / 2);
    textAlign(LEFT);
    return;
  }

  // O boost diminui a velocidade apenas dos outros objetos e não do player.
  let velocidadeTempo = 1;
  if (frameCount < tempoLento) velocidadeTempo = 0.4;
  tempoJogo = tempoJogo + velocidadeTempo;

  gameControls();
  criarInimigos();
  criarTirosInimigos();
  criarPowerUps();
  moverObjetos(velocidadeTempo);
  verificarColisoes();

  player.show();
  if (frameCount < tempoEscudo) {
    noFill();
    stroke('#b48cff');
    strokeWeight(3);
    circle(player.xNave + 17, player.yNave + 17, 55);
    noStroke();
  }
  mostrarPlacar();

  if (player.vida <= 0) terminarJogo();
}

function iniciarJogo() {
  player = new Nave(width / 2 - 17, height - 70, '#50d5ff');
  inimigos = [];
  balasJogador = [];
  balasInimigos = [];
  poderes = [];
  pontos = 0;
  quantidadeInimigos = 0;
  numeroPoder = 0;
  tempoEscudo = 0;
  tempoLento = 0;
  tempoJogo = 0;
  proximoInimigo = 30;
  proximoTiro = 85;
  proximoPoder = 180;
  estado = 'jogando';
  document.getElementById('tela-inicio').style.display = 'none';
  document.getElementById('tela-fim').style.display = 'none';
}

function terminarJogo() {
  estado = 'fim';
  document.getElementById('resultado').textContent = 'Pontuação: ' + pontos;
  document.getElementById('tela-fim').style.display = 'block';
}

function gameControls() {
  if (keyIsDown(LEFT_ARROW) || keyIsDown(65)) {
    player.xNave = player.xNave - 4;
  }
  if (keyIsDown(RIGHT_ARROW) || keyIsDown(68)) {
    player.xNave = player.xNave + 4;
  }
  player.xNave = constrain(player.xNave, 0, width - player.w);
}

function keyPressed() {
  if (estado == 'jogando' && keyCode == 32) {
    balasJogador.push(new Bala(player.xNave + 17, player.yNave, -1, '#ffe16b'));
    return false;
  }
  if (keyCode == LEFT_ARROW || keyCode == RIGHT_ARROW) return false;
}

function criarInimigos() {
  if (tempoJogo < proximoInimigo) return;
  quantidadeInimigos++;
  let especial = quantidadeInimigos % 5 == 0;
  inimigos.push(new Inimigo(random(15, width - 60), -45, especial));

  if (quantidadeInimigos % 3 == 0) {
    inimigos.push(new Inimigo(random(15, width - 60), -100, false));
  }
  proximoInimigo = tempoJogo + 72;
}

function criarTirosInimigos() {
  if (tempoJogo < proximoTiro) return;
  if (inimigos.length > 0) {
    let i = floor(random(inimigos.length));
    let inimigo = inimigos[i];
    balasInimigos.push(new Bala(inimigo.xNave + inimigo.w / 2,
                                inimigo.yNave + inimigo.h, 1, '#ff8b73'));
  }
  proximoTiro = tempoJogo + 75;
}

function criarPowerUps() {
  if (tempoJogo < proximoPoder) return;
  let tipos = ['vida', 'escudo', 'lento'];
  let tipo = tipos[numeroPoder % 3];
  poderes.push(new PowerUp(random(20, width - 20), -20, tipo));
  numeroPoder++;
  proximoPoder = tempoJogo + 230;
}

function moverObjetos(fator) {
  for (let i = inimigos.length - 1; i >= 0; i--) {
    inimigos[i].automove(1.6 * fator);
    inimigos[i].show();
    if (inimigos[i].yNave > height) inimigos.splice(i, 1);
  }

  for (let i = balasJogador.length - 1; i >= 0; i--) {
    balasJogador[i].automove(7); // a nave continua atirando normalmente
    balasJogador[i].show();
    if (balasJogador[i].y < 0) balasJogador.splice(i, 1);
  }

  for (let i = balasInimigos.length - 1; i >= 0; i--) {
    balasInimigos[i].automove(3.7 * fator);
    balasInimigos[i].show();
    if (balasInimigos[i].y > height) balasInimigos.splice(i, 1);
  }

  for (let i = poderes.length - 1; i >= 0; i--) {
    poderes[i].automove(1.6 * fator);
    poderes[i].show();
    if (poderes[i].y > height) poderes.splice(i, 1);
  }
}

// Colisões do material, usando p5.collide2D
function verificarColisoes() {
  // Tiro do jogador atinge inimigo
  for (let i = balasJogador.length - 1; i >= 0; i--) {
    let bala = balasJogador[i];
    for (let j = inimigos.length - 1; j >= 0; j--) {
      let inimigo = inimigos[j];
      let acertou = collideRectCircle(inimigo.xNave, inimigo.yNave,
                                     inimigo.w, inimigo.h, bala.x, bala.y, 9);
      if (acertou) {
        inimigo.vida--;
        balasJogador.splice(i, 1);
        if (inimigo.vida <= 0) {
          pontos += inimigo.especial ? 30 : 10;
          inimigos.splice(j, 1);
        }
        break;
      }
    }
  }

  // Inimigo encosta no jogador
  for (let i = inimigos.length - 1; i >= 0; i--) {
    let inimigo = inimigos[i];
    if (collideRectRect(player.xNave, player.yNave, player.w, player.h,
                        inimigo.xNave, inimigo.yNave, inimigo.w, inimigo.h)) {
      receberDano(20);
      inimigos.splice(i, 1);
    }
  }

  // Bala do inimigo encosta no jogador
  for (let i = balasInimigos.length - 1; i >= 0; i--) {
    let bala = balasInimigos[i];
    if (collideRectCircle(player.xNave, player.yNave,
                          player.w, player.h, bala.x, bala.y, 9)) {
      receberDano(10);
      balasInimigos.splice(i, 1);
    }
  }

  // Coleta de power-ups
  for (let i = poderes.length - 1; i >= 0; i--) {
    let poder = poderes[i];
    if (collideRectCircle(player.xNave, player.yNave,
                          player.w, player.h, poder.x, poder.y, 26)) {
      if (poder.tipo == 'vida') {
        player.vida = min(100, player.vida + 25);
      } else if (poder.tipo == 'escudo') {
        tempoEscudo = frameCount + 300;
      } else {
        tempoLento = frameCount + 300;
      }
      poderes.splice(i, 1);
    }
  }
}

function receberDano(valor) {
  if (frameCount < tempoEscudo) return;
  player.vida = max(0, player.vida - valor);
}

function mostrarPlacar() {
  noStroke();
  fill('#ffffff');
  textSize(16);
  text('Pontos: ' + pontos, 12, 24);
  text('Vida', 12, 48);
  fill('#7c345c');
  rect(54, 36, 130, 14, 4);
  fill('#4be3a1');
  rect(54, 36, player.vida * 1.3, 14, 4);
  textSize(12);
  fill('white');
  text(player.vida + '/100', 191, 48);

  if (frameCount < tempoEscudo) {
    fill('#d6b9ff');
    text('ESCUDO', 310, 24);
  }
  if (frameCount < tempoLento) {
    fill('#ffe16b');
    text('TEMPO LENTO!', 290, 46);
  }
}
