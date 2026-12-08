// Três especiais: vida, escudo e slowmo
class PowerUp {
  constructor(x, y, tipo) {
    this.x = x;
    this.y = y;
    this.tipo = tipo;
  }

  show() {
    noStroke();
    if (this.tipo == 'vida') fill('#4be3a1');
    else if (this.tipo == 'escudo') fill('#b48cff');
    else fill('#ffe16b');
    circle(this.x, this.y, 26);

    fill('#302051');
    textAlign(CENTER);
    textSize(15);
    if (this.tipo == 'vida') text('+', this.x, this.y + 5);
    else if (this.tipo == 'escudo') text('E', this.x, this.y + 5);
    else text('T', this.x, this.y + 5);
    textAlign(LEFT);
  }

  automove(velocidade) {
    this.y = this.y + velocidade;
  }
}
