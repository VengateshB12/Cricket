class ScoreboardManager {
  constructor() {
    this.commentaryIndex = 0;
    this.overIndex = 15;
    this.dadScore = 142;
    this.dadWickets = 3;
    this.dadOvers = 14.2;
    this.initLiveUpdates();
    this.buildOversChart();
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

    this.updateDisplay(outcome, commentary);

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
      scoreEl.textContent = `${this.dadScore}/${this.dadWickets}`;
      scoreEl.style.animation = "count-pulse 0.3s ease";
      setTimeout(() => (scoreEl.style.animation = ""), 300);
    }

    const oversText = `(${this.dadOvers.toFixed(1)} ov)`;
    const oversEl = document.querySelector(".score-team-batting .score-team-overs");
    if (oversEl) oversEl.textContent = oversText;

    if (batsmanScoreEl) {
      const currentRuns = parseInt(batsmanScoreEl.textContent) || 45;
      const newRuns = currentRuns + Math.max(0, outcome.runs);
      batsmanScoreEl.textContent = `${newRuns}*(${Math.floor(newRuns / 1.5)})`;
    }

    if (commentaryEl) {
      const item = document.createElement("div");
      item.className = "commentary-item";
      item.textContent = `${this.dadOvers.toFixed(1)} | ${commentary}`;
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
