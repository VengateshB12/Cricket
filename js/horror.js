class HorrorEffects {
  constructor() {
    this.initLightning();
    this.initScareOnScroll();
    this.initEvilCursor();
    this.initFireTrail();
    this.initScreenShake();
    this.initFireEmbers();
  }

  initLightning() {
    const flash = document.getElementById("lightningFlash");
    if (!flash) return;

    const triggerLightning = () => {
      flash.classList.add("flash");
      setTimeout(() => flash.classList.remove("flash"), 400);

      const next = 6000 + Math.random() * 15000;
      setTimeout(triggerLightning, next);
    };

    setTimeout(triggerLightning, 3000);
  }

  initScareOnScroll() {
    let lastScare = 0;
    const scareMessages = [
      "🔥 HELLFIRE UNLEASHED!",
      "💀 Another soul claimed!",
      "⚠️ DANGER: Devil's territory!",
      "👹 The Devil approves this boundary!",
      "☠️ Wicket destroyed! No survivors!",
      "🌋 VOLCANIC SIX! Lava everywhere!",
      "⛓️ Chained to the crease!",
      "🩸 Blood on the pitch!",
    ];

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const now = performance.now();
          if (now - lastScare > 8000) {
            lastScare = now;
            this.showScarePopup(scareMessages[Math.floor(Math.random() * scareMessages.length)]);
          }
        }
      });
    }, { threshold: 0.5 });

    document.querySelectorAll(".section").forEach((s) => observer.observe(s));
  }

  showScarePopup(msg) {
    const popup = document.createElement("div");
    popup.className = "scare-popup";
    popup.textContent = msg;
    popup.style.cssText = `
      position: fixed;
      top: 80px;
      right: 30px;
      padding: 14px 24px;
      background: linear-gradient(135deg, #1a0500, #200800);
      border: 1px solid #ff000050;
      border-left: 3px solid #ff4400;
      border-radius: 12px;
      color: #ffd700;
      font-family: 'Orbitron', sans-serif;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 1px;
      z-index: 9999;
      animation: scareIn 0.5s cubic-bezier(0.16, 1, 0.3, 1);
      box-shadow: 0 0 30px #ff000030, 0 0 60px #ff440015;
      pointer-events: none;
      text-shadow: 0 0 8px #ffd70030;
    `;
    document.body.appendChild(popup);

    setTimeout(() => {
      popup.style.transition = "all 0.5s ease";
      popup.style.opacity = "0";
      popup.style.transform = "translateX(50px)";
      setTimeout(() => popup.remove(), 500);
    }, 3000);
  }

  initEvilCursor() {
    const glow = document.getElementById("cursorGlow");
    if (!glow) return;

    let clickCount = 0;
    const emojis = ["💀", "🔥", "⚡", "👹", "☠️", "🌋"];
    document.addEventListener("click", (e) => {
      clickCount++;
      if (clickCount % 3 === 0) {
        const emoji = emojis[Math.floor(Math.random() * emojis.length)];
        this.spawnClickEffect(e.clientX, e.clientY, emoji);
      }
    });
  }

  spawnClickEffect(x, y, emoji) {
    const el = document.createElement("div");
    el.textContent = emoji;
    el.style.cssText = `
      position: fixed;
      left: ${x}px;
      top: ${y}px;
      font-size: 28px;
      pointer-events: none;
      z-index: 9999;
      transition: all 1s ease;
      opacity: 1;
      filter: drop-shadow(0 0 8px #ff000080);
    `;
    document.body.appendChild(el);
    requestAnimationFrame(() => {
      el.style.transform = `translateY(-80px) rotate(${Math.random() * 60 - 30}deg) scale(1.5)`;
      el.style.opacity = "0";
    });
    setTimeout(() => el.remove(), 1000);
  }

  initFireTrail() {
    let lastTrail = 0;
    document.addEventListener("mousemove", (e) => {
      const now = performance.now();
      if (now - lastTrail < 60) return;
      lastTrail = now;

      if (Math.random() > 0.7) {
        const colors = ["#ff0000", "#ff4400", "#ff6600", "#ff8800", "#ffd700"];
        const color = colors[Math.floor(Math.random() * colors.length)];
        const spark = document.createElement("div");
        spark.style.cssText = `
          position: fixed;
          left: ${e.clientX + (Math.random() * 10 - 5)}px;
          top: ${e.clientY + (Math.random() * 10 - 5)}px;
          width: ${3 + Math.random() * 4}px;
          height: ${3 + Math.random() * 4}px;
          border-radius: 50%;
          background: ${color};
          pointer-events: none;
          z-index: 9997;
          opacity: 0.6;
          transition: all 1s ease;
          box-shadow: 0 0 6px ${color};
        `;
        document.body.appendChild(spark);
        requestAnimationFrame(() => {
          spark.style.transform = `translateY(${15 + Math.random() * 25}px) scale(0)`;
          spark.style.opacity = "0";
        });
        setTimeout(() => spark.remove(), 1000);
      }
    });
  }

  initScreenShake() {
    let lastShake = 0;
    const shake = () => {
      const now = performance.now();
      if (now - lastShake < 20000) return;
      lastShake = now;

      document.body.style.transition = "transform 0.05s";
      let count = 0;
      const interval = setInterval(() => {
        const x = (Math.random() - 0.5) * 4;
        const y = (Math.random() - 0.5) * 4;
        document.body.style.transform = `translate(${x}px, ${y}px)`;
        count++;
        if (count > 6) {
          clearInterval(interval);
          document.body.style.transform = "";
        }
      }, 50);
    };

    setTimeout(() => {
      shake();
      setInterval(shake, 25000 + Math.random() * 15000);
    }, 10000);
  }

  initFireEmbers() {
    const createEmber = () => {
      const ember = document.createElement("div");
      const size = 2 + Math.random() * 3;
      const startX = Math.random() * window.innerWidth;
      const colors = ["#ff0000", "#ff4400", "#ff8800", "#ffd700"];
      const color = colors[Math.floor(Math.random() * colors.length)];

      ember.style.cssText = `
        position: fixed;
        bottom: -10px;
        left: ${startX}px;
        width: ${size}px;
        height: ${size}px;
        border-radius: 50%;
        background: ${color};
        pointer-events: none;
        z-index: 3;
        opacity: 0.7;
        box-shadow: 0 0 ${size * 2}px ${color};
        transition: all ${3 + Math.random() * 4}s ease-out;
      `;
      document.body.appendChild(ember);

      requestAnimationFrame(() => {
        ember.style.bottom = `${window.innerHeight + 20}px`;
        ember.style.left = `${startX + (Math.random() - 0.5) * 200}px`;
        ember.style.opacity = "0";
      });

      setTimeout(() => ember.remove(), 7000);
    };

    setInterval(createEmber, 800);
  }
}

const scareStyle = document.createElement("style");
scareStyle.textContent = `
  @keyframes scareIn {
    from { opacity: 0; transform: translateX(50px) scale(0.8); }
    to { opacity: 1; transform: translateX(0) scale(1); }
  }
`;
document.head.appendChild(scareStyle);

document.addEventListener("DOMContentLoaded", () => {
  new HorrorEffects();
});
