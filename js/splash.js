(function() {
  const huntScreen = document.getElementById('huntScreen');
  const huntEyes = document.getElementById('huntEyes');
  const huntSpacer = document.getElementById('huntSpacer');
  const gate = document.getElementById('splashGate');
  const enterBtn = document.getElementById('splashEnterBtn');
  const chickenBtn = document.getElementById('splashChickenBtn');

  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }
  window.scrollTo(0, 0);
  document.body.style.overflow = 'hidden';

  // ===== HUNT SCREEN LOGIC =====
  if (huntScreen) {
    // Allow scrolling only within hunt screen
    setTimeout(function() {
      document.body.style.overflow = 'auto';
    }, 750);

    let huntDone = false;
    const hint = huntScreen.querySelector('.hunt-scroll-hint');
    const word = huntScreen.querySelector('.hunt-word');

    window.addEventListener('scroll', function onHuntScroll() {
      if (huntDone) return;

      const scrollY = window.scrollY;
      const vh = window.innerHeight;
      const progress = Math.min(scrollY / (vh * 0.7), 1);

      // Smoothly move eyes from 8vh bottom to 42vh bottom based on scroll
      const eyeBottom = 8 + progress * 34;
      huntEyes.style.bottom = eyeBottom + 'vh';

      // Fade out scroll hint as user scrolls
      if (hint) hint.style.opacity = String(Math.max(0, 1 - progress * 3));

      // Make word glow brighter as scroll progresses
      if (word) {
        const r = Math.floor(74 + progress * 60);
        word.style.color = 'rgb(' + r + ',0,0)';
      }

      // Transition to splash when fully scrolled
      if (progress >= 1) {
        huntDone = true;
        window.removeEventListener('scroll', onHuntScroll);

        huntScreen.classList.add('fade-out');
        document.body.style.overflow = 'hidden';
        window.scrollTo(0, 0);

        setTimeout(function() {
          huntScreen.classList.add('hidden');
          if (huntSpacer) huntSpacer.style.display = 'none';
          if (gate) gate.style.display = 'flex';
        }, 1200);
      }
    });

    // Pupil tracking — eyes follow mouse
    document.addEventListener('mousemove', function(e) {
      if (huntDone) return;
      const pupils = huntScreen.querySelectorAll('.hunt-pupil');
      pupils.forEach(function(pupil) {
        const eye = pupil.parentElement;
        const rect = eye.getBoundingClientRect();
        const eyeX = rect.left + rect.width / 2;
        const eyeY = rect.top + rect.height / 2;
        const angle = Math.atan2(e.clientY - eyeY, e.clientX - eyeX);
        const dist = Math.min(6, Math.hypot(e.clientX - eyeX, e.clientY - eyeY) * 0.02);
        pupil.style.transform = 'translate(calc(-50% + ' + (Math.cos(angle) * dist) + 'px), calc(-50% + ' + (Math.sin(angle) * dist) + 'px))';
      });
    });

    // Hide splash gate initially (hunt screen comes first)
    if (gate) gate.style.display = 'none';
  }

  // ===== SPLASH GATE LOGIC =====
  if (!gate) return;

  initSplashEmbers();

  if (enterBtn) enterBtn.addEventListener('click', enterSite);
  if (chickenBtn) chickenBtn.addEventListener('click', showChickenPopup);

  function enterSite() {
    window.scrollTo(0, 0);
    gate.style.animation = 'splash-screen-shake 0.5s ease';
    setTimeout(function() {
      gate.style.animation = '';
      gate.classList.add('fade-out');
      document.body.style.overflow = '';
      window.scrollTo(0, 0);
    }, 550);
    setTimeout(function() {
      gate.classList.add('hidden');
      window.scrollTo(0, 0);
    }, 1500);
  }

  function showChickenPopup() {
    const backdrop = document.createElement('div');
    backdrop.className = 'splash-chicken-backdrop';

    const popup = document.createElement('div');
    popup.className = 'splash-chicken-popup';
    popup.innerHTML =
      '<div class="popup-emoji">🐔</div>' +
      '<div class="popup-text">BAWK BAWK BAWK!</div>' +
      '<div class="popup-subtext">Scared of a cricket team? Really?<br>The Devils are disappointed in you.</div>' +
      '<button class="popup-btn">FINE, I\'LL ENTER</button>';

    gate.appendChild(backdrop);
    gate.appendChild(popup);

    popup.querySelector('.popup-btn').addEventListener('click', function() {
      backdrop.remove();
      popup.remove();
      enterSite();
    });

    backdrop.addEventListener('click', function() {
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
      const drift = (Math.random() > 0.5 ? '' : '-') + (20 + Math.random() * 60) + 'px';

      ember.style.cssText =
        'position:absolute;bottom:-10px;left:' + x + '%;' +
        'width:' + size + 'px;height:' + size + 'px;border-radius:50%;' +
        'background:' + color + ';' +
        'box-shadow:0 0 ' + (size * 3) + 'px ' + color + '80,0 0 ' + (size * 6) + 'px ' + color + '40;' +
        'pointer-events:none;opacity:0;' +
        'animation:splash-ember-rise ' + duration + 's ease-out ' + delay + 's forwards;';
      container.appendChild(ember);

      setTimeout(function() { ember.remove(); }, (duration + delay) * 1000);
    }

    if (!document.getElementById('splash-ember-style')) {
      const style = document.createElement('style');
      style.id = 'splash-ember-style';
      style.textContent =
        '@keyframes splash-ember-rise {' +
        '0% { opacity:0; transform:translateY(0) translateX(0); }' +
        '10% { opacity:1; }' +
        '90% { opacity:0.6; }' +
        '100% { opacity:0; transform:translateY(-100vh) translateX(40px); }' +
        '}';
      document.head.appendChild(style);
    }

    setInterval(spawnEmber, 150);
    for (let i = 0; i < 20; i++) spawnEmber();
  }
})();
