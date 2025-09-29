class Asteroid {
  constructor(x, y, text, color) {
    this.x = x;
    this.y = y;
    this.text = text;
    this.color = color;
    this.element = this.create();
  }

  create() {
    const el = document.createElement('div');
    el.className = 'asteroid';
    el.textContent = this.text;
    el.style.position = 'absolute';
    el.style.left = `${this.x}px`;
    el.style.top = `${this.y}px`;
    el.style.color = `rgb(${this.color.levels.join(',')})`;
    document.getElementById('game-area').appendChild(el);
    return el;
  }

  update() {
    this.y += 0.5;
    this.element.style.top = `${this.y}px`;
    return this.y < 500;
  }

  remove() {
    this.element.remove();
  }
}