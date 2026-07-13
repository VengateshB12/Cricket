class HorrorEffects {
  constructor() {
    this.initLightning();
    this.initScareOnScroll();
    this.initEvilCursor();
    this.initBloodTrail();
  }

  initLightning() {
    const flash = document.getElementById("lightningFlash");
    if (!flash) return;

    const triggerLightning = () => {
      flash.classList.add("flash");
      setTimeout(() => flash.classList.remove("flash"), 300);

      const next = 8000 + Math.random() * 20000;
      setTimeout(triggerLightning, next);
    };

    setTimeout(triggerLightning, 5000);
  }

  initScareOnScroll() {
    let lastScare = 0;
    const scareMessages = [
      "👻 A wild ghost appeared!",
      "💀 The stumps are rattled!",
      "🦇 Bats! Bats everywhere!",
      "👹 The Devil approves this boundary!",
      "🔥 Hellfire delivery!",
      "☠️ Another soul claimed!",
    ];

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const now = performance.now();
          if (now - lastScare > 10000) {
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
      background: linear-gradient(135deg, #1a0a0a, #2a1010);
      border: 1px solid #8b000060;
      border-radius: 12px;
      color: #ff2d55;
      font-family: 'Orbitron', sans-serif;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 1px;
      z-index: 9999;
      animation: scareIn 0.5s cubic-bezier(0.16, 1, 0.3, 1);
      box-shadow: 0 0 30px #8b000030;
      pointer-events: none;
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
    document.addEventListener("click", (e) => {
      clickCount++;
      if (clickCount % 5 === 0) {
        this.spawnClickSkull(e.clientX, e.clientY);
      }
    });
  }

  spawnClickSkull(x, y) {
    const skull = document.createElement("div");
    skull.textContent = "💀";
    skull.style.cssText = `
      position: fixed;
      left: ${x}px;
      top: ${y}px;
      font-size: 24px;
      pointer-events: none;
      z-index: 9999;
      transition: all 1s ease;
      opacity: 1;
    `;
    document.body.appendChild(skull);
    requestAnimationFrame(() => {
      skull.style.transform = `translateY(-60px) rotate(${Math.random() * 60 - 30}deg)`;
      skull.style.opacity = "0";
    });
    setTimeout(() => skull.remove(), 1000);
  }

  initBloodTrail() {
    let lastTrail = 0;
    document.addEventListener("mousemove", (e) => {
      const now = performance.now();
      if (now - lastTrail < 100) return;
      lastTrail = now;

      if (Math.random() > 0.85) {
        const drop = document.createElement("div");
        drop.style.cssText = `
          position: fixed;
          left: ${e.clientX}px;
          top: ${e.clientY}px;
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: #8b0000;
          pointer-events: none;
          z-index: 9997;
          opacity: 0.4;
          transition: all 1.5s ease;
        `;
        document.body.appendChild(drop);
        requestAnimationFrame(() => {
          drop.style.transform = `translateY(${20 + Math.random() * 30}px)`;
          drop.style.opacity = "0";
          drop.style.width = "2px";
          drop.style.height = "12px";
          drop.style.borderRadius = "1px";
        });
        setTimeout(() => drop.remove(), 1500);
      }
    });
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
