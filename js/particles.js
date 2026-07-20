class ParticleSystem {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas.getContext("2d");
    this.particles = [];
    this.cricketBalls = [];
    this.mouse = { x: 0, y: 0 };
    this.resize();
    this.init();
    this.bindEvents();
    this.animate();
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  init() {
    const count = Math.min(80, Math.floor((this.canvas.width * this.canvas.height) / 15000));
    for (let i = 0; i < count; i++) {
      const r = Math.random();
      const color = r > 0.7 ? "#ffd700" : r > 0.4 ? "#ff4400" : "#ff0000";
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        size: Math.random() * 2.5 + 0.5,
        speedX: (Math.random() - 0.5) * 0.5,
        speedY: (Math.random() - 0.5) * 0.5 - 0.2,
        opacity: Math.random() * 0.5 + 0.15,
        color: color,
      });
    }

    for (let i = 0; i < 3; i++) {
      this.cricketBalls.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        size: 4,
        speedX: (Math.random() - 0.5) * 1.5,
        speedY: (Math.random() - 0.5) * 1.5,
        rotation: 0,
        rotationSpeed: (Math.random() - 0.5) * 0.05,
        opacity: 0.3,
      });
    }
  }

  bindEvents() {
    window.addEventListener("resize", () => this.resize());
    window.addEventListener("mousemove", (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    });
  }

  drawParticle(p) {
    this.ctx.beginPath();
    this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    if (p.color === "#ffd700") {
      this.ctx.fillStyle = `rgba(255, 215, 0, ${p.opacity})`;
    } else if (p.color === "#ff4400") {
      this.ctx.fillStyle = `rgba(255, 68, 0, ${p.opacity})`;
    } else {
      this.ctx.fillStyle = `rgba(255, 0, 0, ${p.opacity})`;
    }
    this.ctx.shadowBlur = 6;
    this.ctx.shadowColor = p.color;
    this.ctx.fill();
    this.ctx.shadowBlur = 0;
  }

  drawCricketBall(ball) {
    this.ctx.save();
    this.ctx.translate(ball.x, ball.y);
    this.ctx.rotate(ball.rotation);
    this.ctx.beginPath();
    this.ctx.arc(0, 0, ball.size, 0, Math.PI * 2);
    this.ctx.fillStyle = `rgba(255, 68, 0, ${ball.opacity})`;
    this.ctx.shadowBlur = 10;
    this.ctx.shadowColor = '#ff4400';
    this.ctx.fill();
    this.ctx.shadowBlur = 0;
    this.ctx.strokeStyle = `rgba(255, 215, 0, ${ball.opacity * 0.5})`;
    this.ctx.lineWidth = 0.5;
    this.ctx.beginPath();
    this.ctx.arc(0, 0, ball.size * 0.6, 0, Math.PI, false);
    this.ctx.stroke();
    this.ctx.restore();
  }

  drawConnections() {
    for (let i = 0; i < this.particles.length; i++) {
      for (let j = i + 1; j < this.particles.length; j++) {
        const dx = this.particles[i].x - this.particles[j].x;
        const dy = this.particles[i].y - this.particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          this.ctx.beginPath();
          this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
          this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
          this.ctx.strokeStyle = `rgba(255, 68, 0, ${0.08 * (1 - dist / 120)})`;
          this.ctx.lineWidth = 0.5;
          this.ctx.stroke();
        }
      }
    }
  }

  update() {
    this.particles.forEach((p) => {
      p.x += p.speedX;
      p.y += p.speedY;

      const dx = this.mouse.x - p.x;
      const dy = this.mouse.y - p.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 150) {
        p.x -= dx * 0.01;
        p.y -= dy * 0.01;
      }

      if (p.x < 0) p.x = this.canvas.width;
      if (p.x > this.canvas.width) p.x = 0;
      if (p.y < 0) p.y = this.canvas.height;
      if (p.y > this.canvas.height) p.y = 0;
    });

    this.cricketBalls.forEach((ball) => {
      ball.x += ball.speedX;
      ball.y += ball.speedY;
      ball.rotation += ball.rotationSpeed;

      if (ball.x < 0 || ball.x > this.canvas.width) ball.speedX *= -1;
      if (ball.y < 0 || ball.y > this.canvas.height) ball.speedY *= -1;
    });
  }

  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.update();
    this.drawConnections();
    this.particles.forEach((p) => this.drawParticle(p));
    this.cricketBalls.forEach((b) => this.drawCricketBall(b));
    requestAnimationFrame(() => this.animate());
  }
}
