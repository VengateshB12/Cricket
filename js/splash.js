(function() {
  const gate = document.getElementById('splashGate');
  const enterBtn = document.getElementById('splashEnterBtn');
  const chickenBtn = document.getElementById('splashChickenBtn');
  if (!gate) return;

  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }
  window.scrollTo(0, 0);
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
  document.body.style.overflow = 'hidden';

  initSplashEmbers();

  enterBtn.addEventListener('click', enterSite);
  chickenBtn.addEventListener('click', showChickenPopup);

  function enterSite() {
    window.scrollTo(0, 0);
    gate.style.animation = 'splash-screen-shake 0.5s ease';
    setTimeout(() => {
      gate.style.animation = '';
      gate.classList.add('fade-out');
      document.body.style.overflow = '';
      window.scrollTo(0, 0);
    }, 550);
    setTimeout(() => {
      gate.classList.add('hidden');
      window.scrollTo(0, 0);
    }, 1500);
  }

  function showChickenPopup() {
    const backdrop = document.createElement('div');
    backdrop.className = 'splash-chicken-backdrop';

    const popup = document.createElement('div');
    popup.className = 'splash-chicken-popup';
    popup.innerHTML = `
      <div class="popup-emoji">🐔</div>
      <div class="popup-text">BAWK BAWK BAWK!</div>
      <div class="popup-subtext">Scared of a cricket team? Really?<br>The Devils are disappointed in you.</div>
      <button class="popup-btn">FINE, I'LL ENTER</button>
    `;

    gate.appendChild(backdrop);
    gate.appendChild(popup);

    popup.querySelector('.popup-btn').addEventListener('click', () => {
      backdrop.remove();
      popup.remove();
      enterSite();
    });

    backdrop.addEventListener('click', () => {
      backdrop.remove();
      popup.remove();
    });
  }

  function initSplashEmbers() {
    const container = document.getElementById('splashParticles');
    if (!container) return;

    const colors = ['#ff0000', '#ff4400', '#ff6600', '#ff8800', '#ffd700'];

    function spawnEmber() {
      const ember = document.createElement('div');
      const color = colors[Math.floor(Math.random() * colors.length)];
      const size = 2 + Math.random() * 4;
      const x = Math.random() * 100;
      const duration = 3 + Math.random() * 5;
      const delay = Math.random() * 2;

      ember.style.cssText = `
        position: absolute;
        bottom: -10px;
        left: ${x}%;
        width: ${size}px;
        height: ${size}px;
        border-radius: 50%;
        background: ${color};
        box-shadow: 0 0 ${size * 3}px ${color}80, 0 0 ${size * 6}px ${color}40;
        pointer-events: none;
        animation: splash-ember-rise ${duration}s ease-out ${delay}s forwards;
        opacity: 0;
      `;
      container.appendChild(ember);

      setTimeout(() => ember.remove(), (duration + delay) * 1000);
    }

    const style = document.createElement('style');
    style.textContent = `
      @keyframes splash-ember-rise {
        0% { opacity: 0; transform: translateY(0) translateX(0); }
        10% { opacity: 1; }
        90% { opacity: 0.6; }
        100% { opacity: 0; transform: translateY(-100vh) translateX(${Math.random() > 0.5 ? '' : '-'}${20 + Math.random() * 60}px); }
      }
    `;
    document.head.appendChild(style);

    setInterval(spawnEmber, 150);
    for (let i = 0; i < 20; i++) spawnEmber();
  }
})();
