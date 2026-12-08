// direcao -1: sobe; direcao 1: desce
class Bala {
  constructor(x, y, direcao, cor) {
    this.x = x;
    this.y = y;
    this.direcao = direcao;
    this.cor = cor;
  }

  show() {
    noStroke();
    fill(this.cor);
    circle(this.x, this.y, 9);
  }

  automove(velocidade) {
    this.y = this.y + velocidade * this.direcao;
  }
}
