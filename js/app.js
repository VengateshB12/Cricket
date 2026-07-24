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
        <stop offset="0%" style="stop-color:#ff0000"/>
        <stop offset="50%" style="stop-color:#ff6600"/>
        <stop offset="100%" style="stop-color:#ffd700"/>
      </linearGradient>
      <linearGradient id="fireGrad" x1="0%" y1="100%" x2="0%" y2="0%">
        <stop offset="0%" style="stop-color:#ff0000"/>
        <stop offset="40%" style="stop-color:#ff4400"/>
        <stop offset="70%" style="stop-color:#ff8800"/>
        <stop offset="100%" style="stop-color:#ffd700"/>
      </linearGradient>
      <linearGradient id="darkGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" style="stop-color:#1a0800"/>
        <stop offset="100%" style="stop-color:#0a0000"/>
      </linearGradient>
      <filter id="glow">
        <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
        <feMerge>
          <feMergeNode in="coloredBlur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
      <filter id="fireGlow">
        <feGaussianBlur stdDeviation="6" result="blur"/>
        <feMerge>
          <feMergeNode in="blur"/>
          <feMergeNode in="blur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>
    <!-- Outer fire aura -->
    <path d="M100 5 L185 48 L185 125 Q185 175 100 198 Q15 175 15 125 L15 48 Z"
          fill="none" stroke="#ff440030" stroke-width="5" filter="url(#fireGlow)"/>
    <!-- Main shield -->
    <path d="M100 10 L180 50 L180 120 Q180 170 100 195 Q20 170 20 120 L20 50 Z"
          fill="url(#darkGrad)" stroke="url(#devilGrad)" stroke-width="3.5" filter="url(#glow)"/>
    <!-- Inner shield line -->
    <path d="M100 22 L168 56 L168 118 Q168 160 100 183 Q32 160 32 118 L32 56 Z"
          fill="none" stroke="#ff220020" stroke-width="1.5"/>
    <!-- Tall sharp devil horns -->
    <path d="M58 52 L35 2 L72 42" fill="url(#fireGrad)" filter="url(#glow)"/>
    <path d="M142 52 L165 2 L128 42" fill="url(#fireGrad)" filter="url(#glow)"/>
    <!-- Horn inner lines -->
    <path d="M55 48 L42 12" stroke="#ffd700" stroke-width="0.8" opacity="0.5"/>
    <path d="M145 48 L158 12" stroke="#ffd700" stroke-width="0.8" opacity="0.5"/>
    <!-- Skull face -->
    <!-- Eye sockets -->
    <ellipse cx="75" cy="78" rx="14" ry="12" fill="#0a0000" stroke="#ff4400" stroke-width="1.5" opacity="0.9"/>
    <ellipse cx="125" cy="78" rx="14" ry="12" fill="#0a0000" stroke="#ff4400" stroke-width="1.5" opacity="0.9"/>
    <!-- Glowing eye pupils -->
    <ellipse cx="75" cy="78" rx="6" ry="7" fill="#ff0000" filter="url(#glow)"/>
    <ellipse cx="125" cy="78" rx="6" ry="7" fill="#ff0000" filter="url(#glow)"/>
    <!-- Eye highlights -->
    <circle cx="73" cy="75" r="2" fill="#ffd700" opacity="0.8"/>
    <circle cx="123" cy="75" r="2" fill="#ffd700" opacity="0.8"/>
    <!-- Nose -->
    <path d="M95 88 L100 95 L105 88" fill="none" stroke="#ff440060" stroke-width="1.5"/>
    <!-- Fangs/teeth row -->
    <path d="M70 102 L75 112 L80 102" fill="#ffd700" opacity="0.9"/>
    <path d="M85 102 L90 108 L95 102" fill="#fff" opacity="0.7"/>
    <path d="M105 102 L110 108 L115 102" fill="#fff" opacity="0.7"/>
    <path d="M120 102 L125 112 L130 102" fill="#ffd700" opacity="0.9"/>
    <!-- Jaw line -->
    <path d="M65 102 Q100 106 135 102" fill="none" stroke="#ff440050" stroke-width="1"/>
    <!-- Crossed cricket bats behind skull -->
    <rect x="40" y="60" width="8" height="50" rx="2" fill="#ff6600" opacity="0.25" transform="rotate(-30, 44, 85)"/>
    <rect x="152" y="60" width="8" height="50" rx="2" fill="#ff6600" opacity="0.25" transform="rotate(30, 156, 85)"/>
    <!-- Team initials -->
    <text x="100" y="142" font-family="Orbitron" font-size="26" font-weight="900"
          fill="url(#devilGrad)" text-anchor="middle" letter-spacing="6" filter="url(#glow)">DAD</text>
    <!-- Flames rising from bottom -->
    <path d="M40 180 Q45 165 50 175 Q55 160 60 172 Q65 155 70 170 Q75 158 80 168 Q85 150 90 165 Q95 148 100 160 Q105 148 110 165 Q115 150 120 168 Q125 158 130 170 Q135 155 140 172 Q145 160 150 175 Q155 165 160 180"
          fill="url(#fireGrad)" opacity="0.5"/>
    <path d="M50 185 Q55 170 60 178 Q70 160 80 175 Q90 155 100 168 Q110 155 120 175 Q130 160 140 178 Q145 170 150 185"
          fill="url(#fireGrad)" opacity="0.3"/>
    <!-- Wickets below -->
    <line x1="90" y1="155" x2="90" y2="175" stroke="#ffd700" stroke-width="2" opacity="0.5"/>
    <line x1="100" y1="153" x2="100" y2="173" stroke="#ffd700" stroke-width="2" opacity="0.5"/>
    <line x1="110" y1="155" x2="110" y2="175" stroke="#ffd700" stroke-width="2" opacity="0.5"/>
    <!-- Bail on top of wickets -->
    <line x1="88" y1="155" x2="102" y2="153" stroke="#ffd700" stroke-width="1.5" opacity="0.4"/>
    <line x1="98" y1="153" x2="112" y2="155" stroke="#ffd700" stroke-width="1.5" opacity="0.4"/>
  </svg>`;

  const teamLogo = document.getElementById("teamLogo");
  if (teamLogo && !teamLogo.querySelector('.hero-logo-img')) teamLogo.innerHTML = logoSvg;

  const footerLogo = document.getElementById("footerLogo");
  if (footerLogo) footerLogo.innerHTML = logoSvg;

  const navLogo = document.getElementById("navLogo");
  if (navLogo) {
    navLogo.innerHTML = `<svg viewBox="0 0 36 36" style="width:100%;height:100%"><defs><linearGradient id="navGrad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#ff0000"/><stop offset="50%" style="stop-color:#ff6600"/><stop offset="100%" style="stop-color:#ffd700"/></linearGradient><filter id="ng"><feGaussianBlur stdDeviation="1.5"/></filter></defs><rect width="36" height="36" rx="8" fill="#120505" stroke="#ff000050" stroke-width="1.5"/><path d="M12 14 L8 5 L16 12" fill="url(#navGrad)" opacity="0.9"/><path d="M24 14 L28 5 L20 12" fill="url(#navGrad)" opacity="0.9"/><ellipse cx="13" cy="16" rx="4" ry="3.5" fill="#0a0000" stroke="#ff440080" stroke-width="0.7"/><ellipse cx="23" cy="16" rx="4" ry="3.5" fill="#0a0000" stroke="#ff440080" stroke-width="0.7"/><ellipse cx="13" cy="16" rx="2" ry="2.5" fill="#ff0000" filter="url(#ng)"/><ellipse cx="23" cy="16" rx="2" ry="2.5" fill="#ff0000" filter="url(#ng)"/><path d="M11 23 L13 26 L15 23" fill="#ffd700" opacity="0.8"/><path d="M21 23 L23 26 L25 23" fill="#ffd700" opacity="0.8"/><text x="18" y="34" font-family="Orbitron" font-size="6" font-weight="900" fill="url(#navGrad)" text-anchor="middle" letter-spacing="1">DAD</text></svg>`;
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
        ${player.image
          ? `<img class="player-avatar" src="${player.image}" alt="${player.name}" loading="lazy"/>`
          : `<div class="player-avatar-placeholder">${player.emoji}</div>`
        }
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
      <div class="modal-avatar">${player.image ? `<img src="${player.image}" alt="${player.name}" style="width:100%;height:100%;object-fit:cover"/>` : player.emoji}</div>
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
  if (!toggle) return;
  let audioCtx = null;
  let masterGain = null;
  let isPlaying = false;
  let loopTimer = null;
  let activeSources = [];

  toggle.classList.add("muted");

  toggle.addEventListener("click", () => {
    try {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        masterGain = audioCtx.createGain();
        masterGain.gain.value = 0;
        masterGain.connect(audioCtx.destination);
      }

      if (audioCtx.state === "suspended") audioCtx.resume();

      if (isPlaying) {
        stopAudio();
      } else {
        startAudio();
      }
    } catch (e) {
      console.warn("Audio error:", e);
    }
  });

  function startAudio() {
    isPlaying = true;
    toggle.classList.remove("muted");
    masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
    masterGain.gain.setValueAtTime(0.15, audioCtx.currentTime);
    playLoop();
  }

  function stopAudio() {
    isPlaying = false;
    toggle.classList.add("muted");
    masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
    masterGain.gain.setValueAtTime(0, audioCtx.currentTime);
    clearTimeout(loopTimer);
    loopTimer = null;
    activeSources.forEach(function(s) {
      try { s.stop(); } catch(e) {}
    });
    activeSources = [];
  }

  function makeOsc(ctx, type, freq, startTime, endTime, gainEnv, dest) {
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0, startTime);
    gainEnv.forEach(function(p) {
      gain.gain.linearRampToValueAtTime(p[0], p[1]);
    });
    osc.connect(gain);
    gain.connect(dest);
    osc.start(startTime);
    osc.stop(endTime);
    activeSources.push(osc);
    return osc;
  }

  function playLoop() {
    if (!isPlaying) return;
    var now = audioCtx.currentTime;

    // Deep horror drone - detuned low notes
    makeOsc(audioCtx, "sawtooth", 55, now, now + 6, [
      [0.12, now + 0.5], [0.12, now + 4.5], [0, now + 6]
    ], masterGain);
    makeOsc(audioCtx, "sawtooth", 58.27, now + 0.2, now + 6.2, [
      [0.1, now + 0.7], [0.1, now + 4.7], [0, now + 6.2]
    ], masterGain);

    // Eerie high tone
    makeOsc(audioCtx, "sine", 440, now + 1, now + 3, [
      [0.04, now + 1.3], [0.04, now + 2.5], [0, now + 3]
    ], masterGain);
    makeOsc(audioCtx, "sine", 466.16, now + 1.1, now + 3.1, [
      [0.03, now + 1.4], [0.03, now + 2.6], [0, now + 3.1]
    ], masterGain);

    // Heartbeat thuds
    [0, 0.25, 2, 2.25, 4, 4.25].forEach(function(t) {
      makeOsc(audioCtx, "sine", 38, now + t, now + t + 0.3, [
        [0.35, now + t + 0.03], [0, now + t + 0.25]
      ], masterGain);
    });

    // Descending creepy notes
    [146.83, 138.59, 130.81, 123.47].forEach(function(freq, i) {
      var t = now + 3 + i * 0.7;
      makeOsc(audioCtx, "triangle", freq, t, t + 0.8, [
        [0.07, t + 0.1], [0, t + 0.7]
      ], masterGain);
    });

    // Sudden stinger
    makeOsc(audioCtx, "square", 220, now + 5.5, now + 6, [
      [0.06, now + 5.52], [0, now + 5.9]
    ], masterGain);

    // Whisper noise
    try {
      var bufLen = audioCtx.sampleRate;
      var buf = audioCtx.createBuffer(1, bufLen, audioCtx.sampleRate);
      var ch = buf.getChannelData(0);
      for (var i = 0; i < bufLen; i++) {
        ch[i] = (Math.random() * 2 - 1) * 0.5;
      }
      var noise = audioCtx.createBufferSource();
      noise.buffer = buf;
      var bpf = audioCtx.createBiquadFilter();
      bpf.type = "bandpass";
      bpf.frequency.value = 600;
      bpf.Q.value = 3;
      var nGain = audioCtx.createGain();
      nGain.gain.setValueAtTime(0, now + 1.5);
      nGain.gain.linearRampToValueAtTime(0.04, now + 1.7);
      nGain.gain.linearRampToValueAtTime(0, now + 2.2);
      nGain.gain.setValueAtTime(0, now + 4.5);
      nGain.gain.linearRampToValueAtTime(0.05, now + 4.7);
      nGain.gain.linearRampToValueAtTime(0, now + 5.2);
      noise.connect(bpf);
      bpf.connect(nGain);
      nGain.connect(masterGain);
      noise.start(now + 1.5);
      noise.stop(now + 5.5);
      activeSources.push(noise);
    } catch(e) {}

    loopTimer = setTimeout(function() {
      activeSources = activeSources.filter(function(s) {
        try { return s.context.currentTime < s.stopTime; } catch(e) { return false; }
      });
      playLoop();
    }, 6500);
  }
}
