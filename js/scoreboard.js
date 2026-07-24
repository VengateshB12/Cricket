class ScoreboardManager {
  constructor() {
    this.commentaryIndex = 0;
    this.overIndex = 15;
    this.dadScore = 142;
    this.dadWickets = 3;
    this.dadOvers = 14.2;
    this.pitchBalls = [];
    this.wagonRuns = 0;
    this.wagonBoundaries = 0;
    this.wagonSixes = 0;
    this.momentumScore = 65;
    this.momentumHistory = [50, 52, 48, 55, 60, 58, 63, 70, 65, 62, 68, 72, 65];
    this.theaterOpen = false;
    this.lastCommentary = '';
    this.prePopulate();
    this.initLiveUpdates();
    this.buildOversChart();
    this.initMomentum();
    this.initTheater();
  }

  initLiveUpdates() {
    setInterval(() => this.simulateBall(), 4000);
  }

  simulateBall() {
    const outcomes = [
      { runs: 0, text: "Dot ball", weight: 25 },
      { runs: 1, text: "Single", weight: 25 },
      { runs: 2, text: "Two runs", weight: 15 },
      { runs: 4, text: "FOUR!", weight: 15 },
      { runs: 6, text: "SIX!", weight: 8 },
      { runs: 0, text: "WIDE", extras: 1, weight: 7 },
      { runs: -1, text: "WICKET!", weight: 5 },
    ];

    const totalWeight = outcomes.reduce((sum, o) => sum + o.weight, 0);
    let rand = Math.random() * totalWeight;
    let outcome;
    for (const o of outcomes) {
      rand -= o.weight;
      if (rand <= 0) {
        outcome = o;
        break;
      }
    }

    if (outcome.runs === -1) {
      this.dadWickets = Math.min(this.dadWickets + 1, 7);
    } else {
      this.dadScore += outcome.runs + (outcome.extras || 0);
    }

    if (!outcome.extras) {
      this.dadOvers = this.incrementOvers(this.dadOvers);
    }

    const commentary = DUMMY_COMMENTARY[this.commentaryIndex % DUMMY_COMMENTARY.length];
    this.commentaryIndex++;

    this.lastCommentary = commentary;
    this.updateDisplay(outcome, commentary);
    this.addPitchBall(outcome);
    if (outcome.runs > 0) this.addWagonLine(outcome);
    this.triggerCelebration(outcome);
    this.updateMomentum(outcome);
    this.updateTheaterEvent(outcome, commentary);

    if ((outcome.runs >= 4 || outcome.runs === -1) && Math.random() > 0.4) {
      var playerKeys = Object.keys(PLAYER_TAGLINES);
      var key = playerKeys[Math.floor(Math.random() * playerKeys.length)];
      var lines = PLAYER_TAGLINES[key];
      var tagline = lines[Math.floor(Math.random() * lines.length)];
      var self = this;
      setTimeout(function() {
        self.addTagline(tagline);
      }, 1500);
    }
  }

  incrementOvers(overs) {
    const whole = Math.floor(overs);
    const balls = Math.round((overs - whole) * 10);
    if (balls >= 5) {
      return whole + 1;
    }
    return whole + (balls + 1) / 10;
  }

  updateDisplay(outcome, commentary) {
    const scoreEl = document.getElementById("dadScore");
    const batsmanScoreEl = document.getElementById("currentBatsmanScore");
    const commentaryEl = document.getElementById("matchCommentary");

    if (scoreEl) {
      scoreEl.textContent = this.dadScore + "/" + this.dadWickets;
      scoreEl.style.animation = "count-pulse 0.3s ease";
      setTimeout(function() { scoreEl.style.animation = ""; }, 300);
    }

    var oversText = "(" + this.dadOvers.toFixed(1) + " ov)";
    var oversEl = document.querySelector(".score-team-batting .score-team-overs");
    if (oversEl) oversEl.textContent = oversText;

    if (batsmanScoreEl) {
      var currentRuns = parseInt(batsmanScoreEl.textContent) || 45;
      var newRuns = currentRuns + Math.max(0, outcome.runs);
      batsmanScoreEl.textContent = newRuns + "*(" + Math.floor(newRuns / 1.5) + ")";
    }

    if (commentaryEl) {
      var item = document.createElement("div");
      item.className = "commentary-item";
      item.textContent = this.dadOvers.toFixed(1) + " | " + commentary;
      item.style.animation = "slideInUp 0.3s ease";
      commentaryEl.insertBefore(item, commentaryEl.firstChild);

      if (commentaryEl.children.length > 10) {
        commentaryEl.removeChild(commentaryEl.lastChild);
      }
    }
  }

  addTagline(tagline) {
    var commentaryEl = document.getElementById("matchCommentary");
    if (!commentaryEl) return;
    var item = document.createElement("div");
    item.className = "commentary-item commentary-tagline";
    item.textContent = tagline;
    item.style.animation = "slideInUp 0.3s ease";
    commentaryEl.insertBefore(item, commentaryEl.firstChild);
    if (commentaryEl.children.length > 10) {
      commentaryEl.removeChild(commentaryEl.lastChild);
    }
  }

  // ===== PITCH MAP =====
  addPitchBall(outcome) {
    var svg = document.querySelector('.pitch-svg');
    if (!svg) return;

    var x = 40 + Math.random() * 120;
    var y;
    if (outcome.runs === -1) {
      y = 250 + Math.random() * 60;
    } else if (outcome.runs >= 4) {
      y = 100 + Math.random() * 80;
    } else if (outcome.runs === 0 && !outcome.extras) {
      y = 180 + Math.random() * 80;
    } else {
      y = 140 + Math.random() * 120;
    }

    var color, r, glowColor;
    if (outcome.runs === -1) {
      color = '#ff4400'; r = 5; glowColor = '#ff440080';
    } else if (outcome.runs === 6) {
      color = '#ff2d55'; r = 5; glowColor = '#ff2d5580';
    } else if (outcome.runs === 4) {
      color = '#ffd700'; r = 4.5; glowColor = '#ffd70080';
    } else if (outcome.runs >= 1) {
      color = '#3b82f6'; r = 3.5; glowColor = '#3b82f660';
    } else {
      color = '#666666'; r = 3; glowColor = '#66666640';
    }

    var ns = 'http://www.w3.org/2000/svg';

    var glow = document.createElementNS(ns, 'circle');
    glow.setAttribute('cx', x);
    glow.setAttribute('cy', y);
    glow.setAttribute('r', r + 3);
    glow.setAttribute('fill', glowColor);
    glow.setAttribute('opacity', '0');
    glow.classList.add('pitch-ball-glow');

    var circle = document.createElementNS(ns, 'circle');
    circle.setAttribute('cx', x);
    circle.setAttribute('cy', y);
    circle.setAttribute('r', '0');
    circle.setAttribute('fill', color);
    circle.setAttribute('opacity', '0.9');
    circle.classList.add('pitch-ball');

    svg.appendChild(glow);
    svg.appendChild(circle);

    // Animate in
    requestAnimationFrame(function() {
      circle.setAttribute('r', r);
      glow.setAttribute('opacity', '0.6');
      circle.style.transition = 'r 0.3s ease';
      glow.style.transition = 'opacity 0.3s ease';
    });

    this.pitchBalls.push({ circle: circle, glow: glow });

    // Keep max 30 balls
    if (this.pitchBalls.length > 30) {
      var old = this.pitchBalls.shift();
      if (old.circle.parentNode) old.circle.parentNode.removeChild(old.circle);
      if (old.glow.parentNode) old.glow.parentNode.removeChild(old.glow);
    }

    // Fade older balls
    for (var i = 0; i < this.pitchBalls.length - 1; i++) {
      var age = (this.pitchBalls.length - 1 - i) / this.pitchBalls.length;
      this.pitchBalls[i].circle.setAttribute('opacity', Math.max(0.2, 0.9 - age * 0.7));
      this.pitchBalls[i].glow.setAttribute('opacity', Math.max(0.05, 0.6 - age * 0.55));
    }
  }

  // ===== WAGON WHEEL =====
  addWagonLine(outcome) {
    var svg = document.getElementById('wagonSvg');
    if (!svg) return;

    var runs = outcome.runs;
    if (runs <= 0) return;

    this.wagonRuns += runs;
    if (runs === 4) this.wagonBoundaries++;
    if (runs === 6) this.wagonSixes++;

    // Random angle for scoring direction
    var angle = Math.random() * Math.PI * 2;
    var length;
    if (runs === 6) {
      length = 150 + Math.random() * 30;
    } else if (runs === 4) {
      length = 110 + Math.random() * 40;
    } else if (runs >= 2) {
      length = 60 + Math.random() * 50;
    } else {
      length = 30 + Math.random() * 40;
    }

    var endX = 200 + Math.cos(angle) * length;
    var endY = 200 + Math.sin(angle) * length;

    var color, width;
    if (runs === 6) {
      color = '#ff2d55'; width = 2.5;
    } else if (runs === 4) {
      color = '#ffd700'; width = 2;
    } else if (runs >= 2) {
      color = '#3b82f6'; width = 1.5;
    } else {
      color = '#06d6a0'; width = 1;
    }

    var ns = 'http://www.w3.org/2000/svg';

    var line = document.createElementNS(ns, 'line');
    line.setAttribute('x1', '200');
    line.setAttribute('y1', '200');
    line.setAttribute('x2', '200');
    line.setAttribute('y2', '200');
    line.setAttribute('stroke', color);
    line.setAttribute('stroke-width', width);
    line.setAttribute('stroke-linecap', 'round');
    line.setAttribute('opacity', '0.8');
    line.classList.add('wagon-line');
    svg.appendChild(line);

    // Animate line extending
    requestAnimationFrame(function() {
      line.style.transition = 'all 0.5s ease-out';
      line.setAttribute('x2', endX);
      line.setAttribute('y2', endY);
    });

    // Add endpoint dot for boundaries
    if (runs >= 4) {
      var dot = document.createElementNS(ns, 'circle');
      dot.setAttribute('cx', endX);
      dot.setAttribute('cy', endY);
      dot.setAttribute('r', '0');
      dot.setAttribute('fill', color);
      dot.setAttribute('opacity', '0.9');
      svg.appendChild(dot);

      setTimeout(function() {
        dot.style.transition = 'r 0.3s ease';
        dot.setAttribute('r', runs === 6 ? '5' : '4');
      }, 400);
    }

    // Fade old lines
    var lines = svg.querySelectorAll('.wagon-line');
    for (var i = 0; i < lines.length; i++) {
      var age = (lines.length - i) / lines.length;
      lines[i].setAttribute('opacity', Math.max(0.15, 0.8 - age * 0.65));
    }

    // Keep max 40 lines
    if (lines.length > 40) {
      svg.removeChild(lines[0]);
    }

    // Update stats
    var totalEl = document.getElementById('wagonTotalRuns');
    var boundEl = document.getElementById('wagonBoundaries');
    var sixEl = document.getElementById('wagonSixes');
    if (totalEl) totalEl.textContent = this.wagonRuns;
    if (boundEl) boundEl.textContent = this.wagonBoundaries;
    if (sixEl) sixEl.textContent = this.wagonSixes;
  }

  // ===== CELEBRATIONS (disabled) =====
  triggerCelebration(outcome) {
    return;
  }

  showSixCelebration() {
    var overlay = document.getElementById('celebrationOverlay');
    if (!overlay) return;

    // Golden flash
    var flash = document.createElement('div');
    flash.className = 'six-flash';
    document.body.appendChild(flash);
    setTimeout(function() { flash.remove(); }, 600);

    // "SIX!" text
    var text = document.createElement('div');
    text.className = 'celebration-text six-text';
    text.textContent = 'SIX!';
    document.body.appendChild(text);
    setTimeout(function() { text.remove(); }, 1500);

    // Confetti
    var colors = ['#ffd700', '#ff2d55', '#ff6b35', '#06d6a0', '#3b82f6', '#ff4400', '#ffffff'];
    var shapes = ['square', 'circle', 'strip'];
    for (var i = 0; i < 60; i++) {
      var piece = document.createElement('div');
      piece.className = 'confetti-piece ' + shapes[Math.floor(Math.random() * shapes.length)];
      piece.style.left = Math.random() * 100 + '%';
      piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      piece.style.animationDelay = Math.random() * 0.8 + 's';
      piece.style.animationDuration = (2 + Math.random() * 1.5) + 's';
      var rotation = Math.random() * 360;
      piece.style.transform = 'rotate(' + rotation + 'deg)';
      overlay.appendChild(piece);
    }
    setTimeout(function() { overlay.innerHTML = ''; }, 4000);
  }

  showWicketCelebration() {
    var overlay = document.getElementById('celebrationOverlay');
    if (!overlay) return;

    // Red flash
    var flash = document.createElement('div');
    flash.className = 'wicket-flash';
    document.body.appendChild(flash);
    setTimeout(function() { flash.remove(); }, 600);

    // "WICKET!" text
    var text = document.createElement('div');
    text.className = 'celebration-text wicket-text';
    text.textContent = 'WICKET!';
    document.body.appendChild(text);
    setTimeout(function() { text.remove(); }, 1500);

    // Skull rain
    var skulls = ['💀', '👹', '☠️', '🔥'];
    for (var i = 0; i < 30; i++) {
      var skull = document.createElement('div');
      skull.className = 'skull-piece';
      skull.textContent = skulls[Math.floor(Math.random() * skulls.length)];
      skull.style.left = Math.random() * 100 + '%';
      skull.style.animationDelay = Math.random() * 0.6 + 's';
      skull.style.animationDuration = (1.5 + Math.random() * 1) + 's';
      skull.style.fontSize = (18 + Math.random() * 16) + 'px';
      overlay.appendChild(skull);
    }
    setTimeout(function() { overlay.innerHTML = ''; }, 3000);
  }

  showFourFlash() {
    var flash = document.createElement('div');
    flash.className = 'six-flash';
    flash.style.background = 'radial-gradient(circle, #ffd70015, transparent 70%)';
    document.body.appendChild(flash);
    setTimeout(function() { flash.remove(); }, 600);

    var text = document.createElement('div');
    text.className = 'celebration-text six-text';
    text.textContent = 'FOUR!';
    text.style.fontSize = '56px';
    document.body.appendChild(text);
    setTimeout(function() { text.remove(); }, 1200);
  }

  // ===== PRE-POPULATE PITCH MAP & WAGON WHEEL =====
  prePopulate() {
    var self = this;
    var initialBalls = [
      { runs: 0, text: "Dot ball" },
      { runs: 1, text: "Single" },
      { runs: 4, text: "FOUR!" },
      { runs: 0, text: "Dot ball" },
      { runs: 2, text: "Two runs" },
      { runs: 1, text: "Single" },
      { runs: 6, text: "SIX!" },
      { runs: 0, text: "Dot ball" },
      { runs: 1, text: "Single" },
      { runs: 4, text: "FOUR!" },
      { runs: -1, text: "WICKET!" },
      { runs: 2, text: "Two runs" },
      { runs: 0, text: "Dot ball" },
      { runs: 1, text: "Single" },
      { runs: 4, text: "FOUR!" },
    ];
    initialBalls.forEach(function(ball, i) {
      setTimeout(function() {
        self.addPitchBall(ball);
        if (ball.runs > 0) self.addWagonLine(ball);
      }, i * 80);
    });
  }

  // ===== MOMENTUM METER =====
  initMomentum() {
    this.updateMomentumDisplay();
    this.drawMomentumGraph();
  }

  updateMomentum(outcome) {
    var shift = 0;
    if (outcome.runs === 6) shift = 8;
    else if (outcome.runs === 4) shift = 5;
    else if (outcome.runs >= 2) shift = 3;
    else if (outcome.runs === 1) shift = 1;
    else if (outcome.runs === -1) shift = -10;
    else if (outcome.runs === 0 && !outcome.extras) shift = -2;
    else shift = -1;

    this.momentumScore = Math.max(5, Math.min(95, this.momentumScore + shift));
    this.momentumHistory.push(this.momentumScore);
    if (this.momentumHistory.length > 30) this.momentumHistory.shift();

    this.updateMomentumDisplay();
    this.drawMomentumGraph();
  }

  updateMomentumDisplay() {
    var fill = document.getElementById('momentumFill');
    var status = document.getElementById('momentumStatus');
    var theaterFill = document.getElementById('theaterMomentumFill');
    if (fill) fill.style.width = this.momentumScore + '%';
    if (theaterFill) theaterFill.style.width = this.momentumScore + '%';
    if (status) {
      if (this.momentumScore > 70) status.textContent = 'DAD dominating! 🔥🔥🔥';
      else if (this.momentumScore > 55) status.textContent = 'DAD on top! 🔥';
      else if (this.momentumScore > 45) status.textContent = 'Evenly matched ⚔️';
      else if (this.momentumScore > 30) status.textContent = 'ATS fighting back! ⚡';
      else status.textContent = 'ATS in control! 💀';
    }
  }

  drawMomentumGraph() {
    var line = document.getElementById('momentumLine');
    if (!line) return;
    var points = [];
    var len = this.momentumHistory.length;
    for (var i = 0; i < len; i++) {
      var x = (i / Math.max(len - 1, 1)) * 400;
      var y = 80 - (this.momentumHistory[i] / 100) * 80;
      points.push(x.toFixed(1) + ',' + y.toFixed(1));
    }
    line.setAttribute('points', points.join(' '));
  }

  // ===== THEATER MODE =====
  initTheater() {
    var self = this;
    var openBtn = document.getElementById('theaterBtn');
    var closeBtn = document.getElementById('theaterClose');
    var overlay = document.getElementById('theaterOverlay');
    if (openBtn) {
      openBtn.addEventListener('click', function() { self.openTheater(); });
    }
    if (closeBtn) {
      closeBtn.addEventListener('click', function() { self.closeTheater(); });
    }
    if (overlay) {
      overlay.addEventListener('click', function(e) {
        if (e.target === overlay) self.closeTheater();
      });
    }
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && self.theaterOpen) self.closeTheater();
    });
  }

  openTheater() {
    var overlay = document.getElementById('theaterOverlay');
    if (overlay) {
      overlay.classList.add('active');
      this.theaterOpen = true;
      document.body.style.overflow = 'hidden';
      var video = document.getElementById('theaterVideo');
      if (video) video.src = 'https://www.youtube.com/embed/yJAaMkETk3M?autoplay=1&rel=0';
      this.syncTheater();
    }
  }

  closeTheater() {
    var overlay = document.getElementById('theaterOverlay');
    if (overlay) {
      overlay.classList.remove('active');
      this.theaterOpen = false;
      document.body.style.overflow = '';
      var video = document.getElementById('theaterVideo');
      if (video) video.src = '';
    }
  }

  syncTheater() {
    var scoreEl = document.getElementById('theaterDadScore');
    var oversEl = document.getElementById('theaterDadOvers');
    var commentaryEl = document.getElementById('theaterCommentary');
    if (scoreEl) scoreEl.textContent = this.dadScore + '/' + this.dadWickets;
    if (oversEl) oversEl.textContent = '(' + this.dadOvers.toFixed(1) + ' ov)';
    if (commentaryEl && this.lastCommentary) commentaryEl.textContent = this.lastCommentary;
  }

  updateTheaterEvent(outcome, commentary) {
    if (!this.theaterOpen) return;
    this.syncTheater();
    var eventEl = document.getElementById('theaterLastEvent');
    if (eventEl) {
      var text = outcome.runs === 6 ? '🔥 SIX! 🔥' :
                 outcome.runs === 4 ? '💥 FOUR! 💥' :
                 outcome.runs === -1 ? '💀 WICKET! 💀' :
                 outcome.text;
      eventEl.textContent = text;
      eventEl.style.animation = 'none';
      eventEl.offsetHeight;
      eventEl.style.animation = 'pulse-dot 2s ease-in-out infinite';
    }
    var commentaryEl = document.getElementById('theaterCommentary');
    if (commentaryEl) commentaryEl.textContent = commentary;
  }

  buildOversChart() {
    const container = document.getElementById("oversChartContainer");
    if (!container) return;

    const dadData = OVER_BY_OVER.dad;
    const oppData = OVER_BY_OVER.opp;
    const maxVal = Math.max(...dadData, ...oppData);
    const maxOvers = Math.max(dadData.length, oppData.length);

    let html = '<div class="chart-legend">';
    html += '<span class="legend-item"><span class="legend-dot legend-dad"></span>DAD</span>';
    html += '<span class="legend-item"><span class="legend-dot legend-opp"></span>ATS</span>';
    html += '</div>';
    html += '<div class="chart-bars">';

    for (let i = 0; i < maxOvers; i++) {
      const dadVal = dadData[i] || 0;
      const oppVal = i < oppData.length ? oppData[i] : null;
      const dadPct = (dadVal / maxVal) * 100;
      const oppPct = oppVal !== null ? (oppVal / maxVal) * 100 : 0;

      html += '<div class="chart-over-group">';
      html += '<div class="chart-bar-pair">';

      html += '<div class="chart-bar-wrap">';
      if (dadVal > 0) html += '<span class="chart-val">' + dadVal + '</span>';
      html += '<div class="chart-bar dad-bar" style="height:' + dadPct + '%"></div>';
      html += '</div>';

      if (oppVal !== null) {
        html += '<div class="chart-bar-wrap">';
        if (oppVal > 0) html += '<span class="chart-val opp-val">' + oppVal + '</span>';
        html += '<div class="chart-bar opp-bar" style="height:' + oppPct + '%"></div>';
        html += '</div>';
      }

      html += '</div>';
      html += '<span class="chart-over-label">' + (i + 1) + '</span>';
      html += '</div>';
    }

    html += '</div>';
    container.innerHTML = html;
  }
}
