(function() {
  // ===== ANIMATED NUMBER COUNTERS =====
  function animateCounter(el, target, duration) {
    el.classList.add('counting');
    var startTime = Date.now();

    function step() {
      var elapsed = Date.now() - startTime;
      var progress = Math.min(elapsed / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target);
      if (progress < 1) {
        setTimeout(step, 16);
      } else {
        el.textContent = target;
        el.classList.remove('counting');
      }
    }
    step();
  }

  function initCounters() {
    var elements = document.querySelectorAll('[data-count]');
    var animated = new Set();

    elements.forEach(function(el) { el.textContent = '0'; });

    function checkVisible() {
      var winH = window.innerHeight;
      elements.forEach(function(el) {
        if (animated.has(el)) return;
        var rect = el.getBoundingClientRect();
        if (rect.top < winH * 0.9 && rect.bottom > 0) {
          animated.add(el);
          var target = parseInt(el.getAttribute('data-count'));
          if (!isNaN(target)) {
            animateCounter(el, target, 1500 + Math.random() * 500);
          }
        }
      });
      if (animated.size < elements.length) {
        requestAnimationFrame(checkVisible);
      }
    }

    window.addEventListener('scroll', checkVisible, { passive: true });
    checkVisible();
  }

  // ===== PREDICT THE NEXT BALL =====
  var predictState = {
    currentPick: null,
    correct: 0,
    total: 0,
    streak: 0,
    waiting: false
  };

  function initPredict() {
    var buttons = document.querySelectorAll('.predict-btn');
    buttons.forEach(function(btn) {
      btn.addEventListener('click', function() {
        if (predictState.waiting) return;
        buttons.forEach(function(b) { b.classList.remove('selected'); });
        btn.classList.add('selected');
        predictState.currentPick = btn.getAttribute('data-predict');
        var prompt = document.getElementById('predictPrompt');
        if (prompt) prompt.textContent = 'You picked ' + predictState.currentPick.toUpperCase() + '! Waiting for next ball...';
      });
    });
  }

  function resolvePrediction(outcome) {
    if (!predictState.currentPick) return;

    var actual;
    if (outcome.runs === 0 && !outcome.extras) actual = 'dot';
    else if (outcome.runs === 1 || outcome.runs === 2 || outcome.runs === 3) actual = 'single';
    else if (outcome.runs === 4) actual = 'four';
    else if (outcome.runs === 6) actual = 'six';
    else if (outcome.runs === -1) actual = 'wicket';
    else actual = 'dot';

    var isCorrect = predictState.currentPick === actual;
    predictState.total++;
    if (isCorrect) {
      predictState.correct++;
      predictState.streak++;
    } else {
      predictState.streak = 0;
    }

    var resultEl = document.getElementById('predictResult');
    var buttons = document.querySelectorAll('.predict-btn');
    var prompt = document.getElementById('predictPrompt');

    if (resultEl) {
      if (isCorrect) {
        resultEl.textContent = '🎯 CORRECT! It was ' + actual.toUpperCase() + '!';
        resultEl.className = 'predict-result correct';
      } else {
        resultEl.textContent = '❌ It was ' + actual.toUpperCase() + '! You picked ' + predictState.currentPick.toUpperCase();
        resultEl.className = 'predict-result wrong';
      }
    }

    buttons.forEach(function(btn) {
      btn.classList.remove('selected');
      btn.classList.add('disabled');
      if (btn.getAttribute('data-predict') === actual) {
        btn.classList.add('correct');
      } else if (btn.getAttribute('data-predict') === predictState.currentPick && !isCorrect) {
        btn.classList.add('wrong');
      }
    });

    document.getElementById('predictCorrect').textContent = predictState.correct;
    document.getElementById('predictTotal').textContent = predictState.total;
    document.getElementById('predictAccuracy').textContent = Math.round((predictState.correct / predictState.total) * 100) + '%';
    document.getElementById('predictStreak').textContent = predictState.streak;

    predictState.waiting = true;
    predictState.currentPick = null;

    setTimeout(function() {
      buttons.forEach(function(btn) {
        btn.classList.remove('correct', 'wrong', 'disabled');
      });
      predictState.waiting = false;
      if (prompt) prompt.textContent = 'What will the next ball be?';
      if (resultEl) resultEl.textContent = '';
    }, 2500);
  }

  // ===== INTERACTIVE FIELD PLACEMENT =====
  function initFieldPlacement() {
    var svg = document.getElementById('fieldSvg');
    if (!svg) return;
    var ns = 'http://www.w3.org/2000/svg';

    var defaultPositions = [
      { x: 200, y: 160, label: 'WK', color: '#ffd700' },
      { x: 130, y: 120, label: 'SLP', color: '#ff6b35' },
      { x: 270, y: 120, label: 'GUL', color: '#ff6b35' },
      { x: 80, y: 200, label: 'MID', color: '#3b82f6' },
      { x: 320, y: 200, label: 'PT', color: '#3b82f6' },
      { x: 100, y: 300, label: 'SQR', color: '#06d6a0' },
      { x: 300, y: 300, label: 'COV', color: '#06d6a0' },
      { x: 200, y: 50, label: 'LNG', color: '#ff2d55' },
      { x: 60, y: 100, label: '3RD', color: '#ff2d55' },
      { x: 200, y: 350, label: 'FIN', color: '#ff2d55' },
      { x: 340, y: 100, label: 'FLY', color: '#ff2d55' },
    ];

    var fielders = [];
    var dragging = null;
    var dragOffset = { x: 0, y: 0 };

    function createFielders(positions) {
      fielders.forEach(function(f) {
        if (f.circle.parentNode) f.circle.parentNode.removeChild(f.circle);
        if (f.text.parentNode) f.text.parentNode.removeChild(f.text);
      });
      fielders = [];

      positions.forEach(function(pos) {
        var circle = document.createElementNS(ns, 'circle');
        circle.setAttribute('cx', pos.x);
        circle.setAttribute('cy', pos.y);
        circle.setAttribute('r', '9');
        circle.setAttribute('fill', pos.color);
        circle.setAttribute('stroke', '#ffffff40');
        circle.setAttribute('stroke-width', '1.5');
        circle.classList.add('fielder-dot');

        var text = document.createElementNS(ns, 'text');
        text.setAttribute('x', pos.x);
        text.setAttribute('y', pos.y + 18);
        text.textContent = pos.label;
        text.classList.add('fielder-label');

        svg.appendChild(circle);
        svg.appendChild(text);
        fielders.push({ circle: circle, text: text, label: pos.label, color: pos.color });
      });
    }

    createFielders(defaultPositions);

    function getSVGPoint(e) {
      var pt = svg.createSVGPoint();
      var touch = e.touches ? e.touches[0] : e;
      pt.x = touch.clientX;
      pt.y = touch.clientY;
      var svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
      return svgP;
    }

    function onStart(e) {
      var target = e.target;
      if (!target.classList.contains('fielder-dot')) return;
      e.preventDefault();
      var pt = getSVGPoint(e);
      dragging = fielders.find(function(f) { return f.circle === target; });
      if (dragging) {
        dragOffset.x = pt.x - parseFloat(dragging.circle.getAttribute('cx'));
        dragOffset.y = pt.y - parseFloat(dragging.circle.getAttribute('cy'));
        dragging.circle.classList.add('dragging');
        dragging.circle.setAttribute('r', '12');
      }
    }

    function onMove(e) {
      if (!dragging) return;
      e.preventDefault();
      var pt = getSVGPoint(e);
      var nx = pt.x - dragOffset.x;
      var ny = pt.y - dragOffset.y;
      var dist = Math.sqrt((nx - 200) * (nx - 200) + (ny - 200) * (ny - 200));
      if (dist > 185) {
        var angle = Math.atan2(ny - 200, nx - 200);
        nx = 200 + Math.cos(angle) * 185;
        ny = 200 + Math.sin(angle) * 185;
      }
      dragging.circle.setAttribute('cx', nx);
      dragging.circle.setAttribute('cy', ny);
      dragging.text.setAttribute('x', nx);
      dragging.text.setAttribute('y', ny + 18);
    }

    function onEnd() {
      if (dragging) {
        dragging.circle.classList.remove('dragging');
        dragging.circle.setAttribute('r', '9');
        dragging = null;
      }
    }

    svg.addEventListener('mousedown', onStart);
    svg.addEventListener('mousemove', onMove);
    svg.addEventListener('mouseup', onEnd);
    svg.addEventListener('mouseleave', onEnd);
    svg.addEventListener('touchstart', onStart, { passive: false });
    svg.addEventListener('touchmove', onMove, { passive: false });
    svg.addEventListener('touchend', onEnd);

    var resetBtn = document.getElementById('fieldResetBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', function() {
        createFielders(defaultPositions);
      });
    }
  }

  // ===== PLAYER vs PLAYER COMPARISON =====
  function initComparison() {
    var select1 = document.getElementById('comparePlayer1');
    var select2 = document.getElementById('comparePlayer2');
    if (!select1 || !select2 || typeof PLAYERS === 'undefined') return;

    PLAYERS.forEach(function(p) {
      var opt1 = document.createElement('option');
      opt1.value = p.id;
      opt1.textContent = p.name;
      select1.appendChild(opt1);

      var opt2 = document.createElement('option');
      opt2.value = p.id;
      opt2.textContent = p.name;
      select2.appendChild(opt2);
    });

    if (PLAYERS.length >= 2) {
      select1.value = PLAYERS[0].id;
      select2.value = PLAYERS[1].id;
    }

    function updateComparison() {
      var p1 = PLAYERS.find(function(p) { return p.id == select1.value; });
      var p2 = PLAYERS.find(function(p) { return p.id == select2.value; });
      if (!p1 || !p2) return;

      document.getElementById('compareName1').textContent = p1.name;
      document.getElementById('compareName2').textContent = p2.name;

      var dims = [
        { key: 'runs', label: 'RUNS', max: 400 },
        { key: 'avg', label: 'AVG', max: 60 },
        { key: 'sr', label: 'SR', max: 200 },
        { key: 'wickets', label: 'WKTS', max: 20 },
        { key: 'catches', label: 'CATCH', max: 12 },
        { key: 'sixes', label: 'SIXES', max: 20 },
      ];

      drawRadar(p1, p2, dims);
      drawBars(p1, p2, dims);
    }

    select1.addEventListener('change', updateComparison);
    select2.addEventListener('change', updateComparison);
    updateComparison();
  }

  function drawRadar(p1, p2, dims) {
    var cx = 200, cy = 200, maxR = 140;
    var n = dims.length;

    function polyPoints(values) {
      return values.map(function(v, i) {
        var angle = (Math.PI * 2 * i / n) - Math.PI / 2;
        var r = (v / 1) * maxR;
        return (cx + Math.cos(angle) * r).toFixed(1) + ',' + (cy + Math.sin(angle) * r).toFixed(1);
      }).join(' ');
    }

    function bgPoly(scale) {
      var pts = [];
      for (var i = 0; i < n; i++) {
        var angle = (Math.PI * 2 * i / n) - Math.PI / 2;
        pts.push((cx + Math.cos(angle) * maxR * scale).toFixed(1) + ',' + (cy + Math.sin(angle) * maxR * scale).toFixed(1));
      }
      return pts.join(' ');
    }

    document.getElementById('radarBg').setAttribute('points', bgPoly(1));
    document.getElementById('radarBg2').setAttribute('points', bgPoly(0.66));
    document.getElementById('radarBg3').setAttribute('points', bgPoly(0.33));

    var labelsG = document.getElementById('radarLabels');
    labelsG.innerHTML = '';
    var ns = 'http://www.w3.org/2000/svg';
    dims.forEach(function(d, i) {
      var angle = (Math.PI * 2 * i / n) - Math.PI / 2;
      var lx = cx + Math.cos(angle) * (maxR + 18);
      var ly = cy + Math.sin(angle) * (maxR + 18);
      var text = document.createElementNS(ns, 'text');
      text.setAttribute('x', lx);
      text.setAttribute('y', ly + 4);
      text.setAttribute('text-anchor', 'middle');
      text.setAttribute('fill', '#ffffff60');
      text.setAttribute('font-size', '10');
      text.setAttribute('font-family', 'monospace');
      text.textContent = d.label;
      labelsG.appendChild(text);

      var line = document.createElementNS(ns, 'line');
      line.setAttribute('x1', cx);
      line.setAttribute('y1', cy);
      line.setAttribute('x2', cx + Math.cos(angle) * maxR);
      line.setAttribute('y2', cy + Math.sin(angle) * maxR);
      line.setAttribute('stroke', '#ffffff08');
      line.setAttribute('stroke-width', '0.5');
      labelsG.appendChild(line);
    });

    var v1 = dims.map(function(d) { return Math.min((p1.stats[d.key] || 0) / d.max, 1); });
    var v2 = dims.map(function(d) { return Math.min((p2.stats[d.key] || 0) / d.max, 1); });

    document.getElementById('radarPlayer1').setAttribute('points', polyPoints(v1));
    document.getElementById('radarPlayer2').setAttribute('points', polyPoints(v2));
  }

  function drawBars(p1, p2, dims) {
    var container = document.getElementById('compareStatsBars');
    if (!container) return;
    container.innerHTML = '';

    dims.forEach(function(d) {
      var v1 = p1.stats[d.key] || 0;
      var v2 = p2.stats[d.key] || 0;
      var maxVal = Math.max(v1, v2, 1);
      var p1w = (v1 / maxVal) * 45;
      var p2w = (v2 / maxVal) * 45;

      var row = document.createElement('div');
      row.className = 'compare-bar-row';
      row.innerHTML =
        '<span class="compare-val-p1">' + v1 + '</span>' +
        '<span class="compare-bar-label">' + d.label + '</span>' +
        '<div class="compare-bar-track">' +
          '<div class="compare-bar-p1" style="width:0%"></div>' +
          '<div class="compare-bar-p2" style="width:0%"></div>' +
        '</div>' +
        '<span class="compare-val-p2">' + v2 + '</span>';
      container.appendChild(row);

      requestAnimationFrame(function() {
        row.querySelector('.compare-bar-p1').style.width = p1w + '%';
        row.querySelector('.compare-bar-p2').style.width = p2w + '%';
      });
    });
  }

  // ===== SOUND EFFECTS =====
  var audioCtx = null;

  function getAudioCtx() {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
  }

  function playBatCrack() {
    var ctx = getAudioCtx();
    var bufLen = ctx.sampleRate * 0.15;
    var buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    var ch = buf.getChannelData(0);
    for (var i = 0; i < bufLen; i++) {
      var t = i / ctx.sampleRate;
      ch[i] = (Math.random() * 2 - 1) * Math.exp(-t * 30) * 0.6;
    }
    var src = ctx.createBufferSource();
    src.buffer = buf;
    var hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 800;
    var gain = ctx.createGain();
    gain.gain.value = 0.3;
    src.connect(hp);
    hp.connect(gain);
    gain.connect(ctx.destination);
    src.start();
  }

  function playCrowdRoar() {
    var ctx = getAudioCtx();
    var duration = 1.2;
    var bufLen = Math.floor(ctx.sampleRate * duration);
    var buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    var ch = buf.getChannelData(0);
    for (var i = 0; i < bufLen; i++) {
      var t = i / ctx.sampleRate;
      var envelope = Math.sin(Math.PI * t / duration) * 0.4;
      ch[i] = (Math.random() * 2 - 1) * envelope;
    }
    var src = ctx.createBufferSource();
    src.buffer = buf;
    var bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 400;
    bp.Q.value = 0.5;
    var gain = ctx.createGain();
    gain.gain.value = 0.15;
    src.connect(bp);
    bp.connect(gain);
    gain.connect(ctx.destination);
    src.start();
  }

  function playWicketCrash() {
    var ctx = getAudioCtx();
    var bufLen = Math.floor(ctx.sampleRate * 0.3);
    var buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    var ch = buf.getChannelData(0);
    for (var i = 0; i < bufLen; i++) {
      var t = i / ctx.sampleRate;
      ch[i] = Math.sin(t * 200 * Math.PI * 2) * Math.exp(-t * 15) * 0.5 +
              (Math.random() * 2 - 1) * Math.exp(-t * 20) * 0.3;
    }
    var src = ctx.createBufferSource();
    src.buffer = buf;
    var gain = ctx.createGain();
    gain.gain.value = 0.25;
    src.connect(gain);
    gain.connect(ctx.destination);
    src.start();
  }

  function playSoundForOutcome(outcome) {
    if (outcome.runs === 6) {
      playBatCrack();
      setTimeout(playCrowdRoar, 100);
    } else if (outcome.runs === 4) {
      playBatCrack();
      setTimeout(function() {
        var ctx = getAudioCtx();
        var bufLen = Math.floor(ctx.sampleRate * 0.6);
        var buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
        var ch = buf.getChannelData(0);
        for (var i = 0; i < bufLen; i++) {
          var t = i / ctx.sampleRate;
          ch[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * t / 0.6) * 0.2;
        }
        var src = ctx.createBufferSource();
        src.buffer = buf;
        var bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = 350;
        bp.Q.value = 0.5;
        var gain = ctx.createGain();
        gain.gain.value = 0.1;
        src.connect(bp);
        bp.connect(gain);
        gain.connect(ctx.destination);
        src.start();
      }, 100);
    } else if (outcome.runs === -1) {
      playWicketCrash();
    }
  }

  // ===== HOOK INTO SCOREBOARD =====
  var _origSimulate = ScoreboardManager.prototype.simulateBall;
  ScoreboardManager.prototype.simulateBall = function() {
    var self = this;
    var oldScore = this.dadScore;
    var oldWickets = this.dadWickets;
    _origSimulate.call(this);
    var runs = this.dadScore - oldScore;
    var isWicket = this.dadWickets > oldWickets;
    var outcome;
    if (isWicket) outcome = { runs: -1 };
    else if (runs === 6) outcome = { runs: 6 };
    else if (runs === 4) outcome = { runs: 4 };
    else if (runs >= 1) outcome = { runs: runs };
    else outcome = { runs: 0 };

    resolvePrediction(outcome);
    playSoundForOutcome(outcome);
  };

  // ===== INIT ALL =====
  document.addEventListener('DOMContentLoaded', function() {
    setTimeout(function() {
      initCounters();
      initPredict();
      initFieldPlacement();
      initComparison();
    }, 600);
  });
})();
