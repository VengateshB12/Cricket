document.addEventListener("DOMContentLoaded", () => {
  const particles = new ParticleSystem("particleCanvas");
  const animations = new AnimationController();

  injectLogo();
  renderHeroTitle();
  renderSquad();
  renderLeaderboard("batting");
  renderSchedule();
  initLeaderboardTabs();
  initModal();
  initAudio();

  setTimeout(() => {
    const scoreboard = new ScoreboardManager();
  }, 500);
});

function injectLogo() {
  const logoSvg = `
  <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="devilGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:#ff2d55"/>
        <stop offset="50%" style="stop-color:#ff6b35"/>
        <stop offset="100%" style="stop-color:#ff2d55"/>
      </linearGradient>
      <linearGradient id="darkGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" style="stop-color:#1a1a2e"/>
        <stop offset="100%" style="stop-color:#0a0a0f"/>
      </linearGradient>
      <filter id="glow">
        <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
        <feMerge>
          <feMergeNode in="coloredBlur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>
    <!-- Shield shape -->
    <path d="M100 10 L180 50 L180 120 Q180 170 100 195 Q20 170 20 120 L20 50 Z"
          fill="url(#darkGrad)" stroke="url(#devilGrad)" stroke-width="3" filter="url(#glow)"/>
    <!-- Inner shield glow -->
    <path d="M100 20 L170 55 L170 118 Q170 162 100 185 Q30 162 30 118 L30 55 Z"
          fill="none" stroke="#ff2d5520" stroke-width="1"/>
    <!-- Devil horns -->
    <path d="M60 55 L45 15 L75 45" fill="url(#devilGrad)" opacity="0.9"/>
    <path d="M140 55 L155 15 L125 45" fill="url(#devilGrad)" opacity="0.9"/>
    <!-- Cricket bat -->
    <rect x="85" y="70" width="12" height="55" rx="3" fill="#ff6b35" opacity="0.9" transform="rotate(-15, 91, 97)"/>
    <rect x="87" y="62" width="8" height="14" rx="2" fill="#ff6b35" opacity="0.7" transform="rotate(-15, 91, 69)"/>
    <!-- Cricket ball -->
    <circle cx="125" cy="85" r="14" fill="url(#devilGrad)" opacity="0.9"/>
    <path d="M117 78 Q125 85 117 92" fill="none" stroke="#fff" stroke-width="1.5" opacity="0.5"/>
    <path d="M133 78 Q125 85 133 92" fill="none" stroke="#fff" stroke-width="1.5" opacity="0.5"/>
    <!-- Code brackets -->
    <text x="55" y="110" font-family="Orbitron" font-size="28" font-weight="900" fill="#ff2d55" opacity="0.4">&lt;</text>
    <text x="135" y="110" font-family="Orbitron" font-size="28" font-weight="900" fill="#ff2d55" opacity="0.4">/&gt;</text>
    <!-- Team initials -->
    <text x="100" y="148" font-family="Orbitron" font-size="22" font-weight="900"
          fill="url(#devilGrad)" text-anchor="middle" letter-spacing="4">DAD</text>
    <!-- Decorative circuit lines -->
    <line x1="35" y1="130" x2="65" y2="130" stroke="#ff2d5530" stroke-width="1"/>
    <line x1="135" y1="130" x2="165" y2="130" stroke="#ff2d5530" stroke-width="1"/>
    <circle cx="65" cy="130" r="2" fill="#ff2d55" opacity="0.5"/>
    <circle cx="135" cy="130" r="2" fill="#ff2d55" opacity="0.5"/>
    <!-- Devil tail -->
    <path d="M100 175 Q110 180 115 170 Q120 160 130 165" fill="none" stroke="url(#devilGrad)" stroke-width="2.5" stroke-linecap="round" opacity="0.7"/>
    <!-- Stars -->
    <circle cx="55" cy="160" r="1.5" fill="#ff2d55" opacity="0.6"/>
    <circle cx="145" cy="160" r="1.5" fill="#ff2d55" opacity="0.6"/>
    <circle cx="100" cy="170" r="1.5" fill="#ff6b35" opacity="0.6"/>
  </svg>`;

  const teamLogo = document.getElementById("teamLogo");
  if (teamLogo) teamLogo.innerHTML = logoSvg;

  const footerLogo = document.getElementById("footerLogo");
  if (footerLogo) footerLogo.innerHTML = logoSvg;

  const navLogo = document.getElementById("navLogo");
  if (navLogo) {
    navLogo.innerHTML = `<svg viewBox="0 0 36 36" style="width:100%;height:100%"><defs><linearGradient id="navGrad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#ff2d55"/><stop offset="100%" style="stop-color:#ff6b35"/></linearGradient></defs><rect width="36" height="36" rx="8" fill="#12121a"/><text x="18" y="24" font-family="Orbitron" font-size="11" font-weight="900" fill="url(#navGrad)" text-anchor="middle">DAD</text></svg>`;
  }
}

function renderHeroTitle() {
  const lines = document.querySelectorAll(".title-line");
  lines.forEach((line, i) => {
    setTimeout(() => {
      line.style.transition = "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)";
      line.style.opacity = "1";
      line.style.transform = "translateY(0)";
    }, 300 + i * 200);
  });
}

function renderSquad() {
  const grid = document.getElementById("squadGrid");
  if (!grid) return;

  grid.innerHTML = PLAYERS.map(
    (player, i) => `
    <div class="player-card reveal reveal-delay-${i + 1}" data-player-id="${player.id}" onclick="openPlayerModal(${player.id})">
      <div class="player-card-image">
        <div class="player-avatar-placeholder">${player.emoji}</div>
        <span class="player-number">#${player.number}</span>
        <span class="player-role-badge">${player.roleShort}</span>
        ${player.isCaptain ? '<div class="captain-badge">C</div>' : ""}
      </div>
      <div class="player-card-info">
        <div class="player-name">${player.name}</div>
        <div class="player-title">${player.title}</div>
        <div class="player-quick-stats">
          ${Object.entries(player.quickStats)
            .map(
              ([key, val]) => `
            <div class="player-quick-stat">
              <span class="player-quick-stat-value">${val}</span>
              <span class="player-quick-stat-label">${key}</span>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    </div>
  `
  ).join("");

  setTimeout(() => {
    new AnimationController();
  }, 100);
}

function openPlayerModal(playerId) {
  const player = PLAYERS.find((p) => p.id === playerId);
  if (!player) return;

  const modal = document.getElementById("playerModal");
  const body = document.getElementById("modalBody");

  body.innerHTML = `
    <div class="modal-hero">
      <div class="modal-avatar">${player.emoji}</div>
      <div>
        <div class="modal-player-name">${player.fullName}</div>
        <div class="modal-player-role">${player.role}</div>
        <div class="modal-player-bio">${player.bio}</div>
      </div>
    </div>
    <div class="modal-stats-grid">
      <div class="modal-stat">
        <span class="modal-stat-value">${player.stats.matches}</span>
        <span class="modal-stat-label">Matches</span>
      </div>
      <div class="modal-stat">
        <span class="modal-stat-value">${player.stats.runs}</span>
        <span class="modal-stat-label">Runs</span>
      </div>
      <div class="modal-stat">
        <span class="modal-stat-value">${player.stats.avg}</span>
        <span class="modal-stat-label">Average</span>
      </div>
      <div class="modal-stat">
        <span class="modal-stat-value">${player.stats.sr}</span>
        <span class="modal-stat-label">Strike Rate</span>
      </div>
      <div class="modal-stat">
        <span class="modal-stat-value">${player.stats.wickets}</span>
        <span class="modal-stat-label">Wickets</span>
      </div>
      <div class="modal-stat">
        <span class="modal-stat-value">${player.stats.bestBowling}</span>
        <span class="modal-stat-label">Best Bowling</span>
      </div>
      <div class="modal-stat">
        <span class="modal-stat-value">${player.stats.catches}</span>
        <span class="modal-stat-label">Catches</span>
      </div>
      <div class="modal-stat">
        <span class="modal-stat-value">${player.stats.sixes}</span>
        <span class="modal-stat-label">Sixes</span>
      </div>
    </div>
    <div class="modal-fun-fact">
      <strong>FUN FACT //</strong><br/>
      ${player.funFact}
    </div>
  `;

  modal.classList.add("open");
  document.body.style.overflow = "hidden";
}

function initModal() {
  const modal = document.getElementById("playerModal");
  const closeBtn = document.getElementById("modalClose");
  const backdrop = modal.querySelector(".modal-backdrop");

  const close = () => {
    modal.classList.remove("open");
    document.body.style.overflow = "";
  };

  closeBtn.addEventListener("click", close);
  backdrop.addEventListener("click", close);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });
}

function renderLeaderboard(tab) {
  const table = document.getElementById("leaderboardTable");
  if (!table) return;

  const data = LEADERBOARD_DATA[tab];
  table.innerHTML = data
    .map(
      (row, i) => `
    <div class="lb-row" style="animation: slideInUp 0.3s ease ${i * 0.05}s both">
      <span class="lb-rank">#${i + 1}</span>
      <span class="lb-name">${row.name}</span>
      <span class="lb-stat">${row.stat}</span>
      <span class="lb-label">${row.label}</span>
    </div>
  `
    )
    .join("");
}

function initLeaderboardTabs() {
  document.querySelectorAll(".lb-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".lb-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      renderLeaderboard(tab.dataset.tab);
    });
  });
}

function renderSchedule() {
  const timeline = document.getElementById("scheduleTimeline");
  if (!timeline) return;

  timeline.innerHTML = SCHEDULE.map(
    (match) => `
    <div class="schedule-item ${match.status}">
      <div class="schedule-dot"></div>
      <div class="schedule-card">
        <div class="schedule-date">${match.date.toUpperCase()}</div>
        <div class="schedule-opponent">vs ${match.opponent}</div>
        <div class="schedule-venue">${match.venue}</div>
        <span class="schedule-result ${match.resultType}">${match.result}</span>
      </div>
    </div>
  `
  ).join("");
}

function initAudio() {
  const toggle = document.getElementById("audioToggle");
  let audioCtx = null;
  let isPlaying = false;
  let oscillators = [];

  toggle.classList.add("muted");

  toggle.addEventListener("click", () => {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }

    if (isPlaying) {
      oscillators.forEach((o) => {
        try { o.stop(); } catch (e) {}
      });
      oscillators = [];
      isPlaying = false;
      toggle.classList.add("muted");
    } else {
      playAmbientMusic(audioCtx);
      isPlaying = true;
      toggle.classList.remove("muted");
    }
  });
}

function playAmbientMusic(ctx) {
  const masterGain = ctx.createGain();
  masterGain.gain.value = 0.08;
  masterGain.connect(ctx.destination);

  const bassNotes = [110, 130.81, 146.83, 164.81, 110, 130.81, 146.83, 164.81];
  const melodyNotes = [329.63, 392.0, 440.0, 523.25, 659.25, 523.25, 440.0, 392.0];

  function playSequence() {
    const now = ctx.currentTime;

    bassNotes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0, now + i * 0.8);
      gain.gain.linearRampToValueAtTime(0.3, now + i * 0.8 + 0.1);
      gain.gain.linearRampToValueAtTime(0, now + i * 0.8 + 0.7);
      osc.connect(gain);
      gain.connect(masterGain);
      osc.start(now + i * 0.8);
      osc.stop(now + i * 0.8 + 0.8);
    });

    melodyNotes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0, now + i * 0.8 + 0.2);
      gain.gain.linearRampToValueAtTime(0.15, now + i * 0.8 + 0.3);
      gain.gain.linearRampToValueAtTime(0, now + i * 0.8 + 0.7);
      osc.connect(gain);
      gain.connect(masterGain);
      osc.start(now + i * 0.8 + 0.2);
      osc.stop(now + i * 0.8 + 0.8);
    });

    setTimeout(playSequence, bassNotes.length * 800);
  }

  playSequence();
}
