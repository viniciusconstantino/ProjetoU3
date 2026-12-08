// Nave do player
class Nave {
  constructor(x, y, cor) {
    this.xNave = x;
    this.yNave = y;
    this.cor = cor;
    this.w = 34;
    this.h = 34;
    this.vida = 100;
  }

  show() {
    noStroke();
    fill(this.cor);
    triangle(this.xNave + 17, this.yNave,
             this.xNave, this.yNave + 34,
             this.xNave + 34, this.yNave + 34);
    fill('#fff4a3');
    rect(this.xNave + 13, this.yNave + 16, 8, 12, 3);
  }
}
