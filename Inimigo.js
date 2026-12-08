// Inimigos usam os atributos do nave do player
class Inimigo extends Nave {
  constructor(x, y, especial) {
    super(x, y, especial ? '#ffb347' : '#ff5d8f');
    this.especial = especial;
    this.vida = especial ? 3 : 1;
    this.w = especial ? 44 : 30;
    this.h = especial ? 34 : 28;
  }

  // Os inimigos são quadrados enquanto a nave do player é triangular
  show() {
    noStroke();
    fill(this.cor);
    rect(this.xNave, this.yNave, this.w, this.h, 6);
    fill('#31104d');
    rect(this.xNave + 6, this.yNave + 8, 6, 6, 2);
    rect(this.xNave + this.w - 12, this.yNave + 8, 6, 6, 2);
    if (this.especial) {
      fill('#ffffff');
      textSize(13);
      textAlign(CENTER);
      text(this.vida, this.xNave + this.w / 2, this.yNave + this.h - 6);
      textAlign(LEFT);
    }
  }

  automove(velocidade) {
    this.yNave = this.yNave + velocidade;
  }
}
