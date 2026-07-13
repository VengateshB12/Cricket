class ScoreboardManager {
  constructor() {
    this.commentaryIndex = 0;
    this.overIndex = 15;
    this.dadScore = 142;
    this.dadWickets = 3;
    this.dadOvers = 14.2;
    this.initLiveUpdates();
    this.drawOversChart();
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

  drawOversChart() {
    const canvas = document.getElementById("oversChart");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const width = canvas.width;
    const height = canvas.height;

    const dadData = OVER_BY_OVER.dad;
    const oppData = OVER_BY_OVER.opp;
    const maxVal = Math.max(...dadData, ...oppData);
    const barWidth = width / (Math.max(dadData.length, oppData.length) * 3 + 1);

    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < 5; i++) {
      const y = (height * i) / 4;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.strokeStyle = "rgba(255,255,255,0.05)";
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    dadData.forEach((val, i) => {
      const barHeight = (val / maxVal) * (height - 40);
      const x = i * barWidth * 3 + barWidth;
      const y = height - 20 - barHeight;

      const gradient = ctx.createLinearGradient(x, y, x, height - 20);
      gradient.addColorStop(0, "#ff2d55");
      gradient.addColorStop(1, "#ff6b35");
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.roundRect(x, y, barWidth, barHeight, [3, 3, 0, 0]);
      ctx.fill();

      ctx.fillStyle = "rgba(255,255,255,0.3)";
      ctx.font = "9px Space Grotesk";
      ctx.textAlign = "center";
      ctx.fillText(val, x + barWidth / 2, y - 4);
    });

    oppData.forEach((val, i) => {
      const barHeight = (val / maxVal) * (height - 40);
      const x = i * barWidth * 3 + barWidth * 2;
      const y = height - 20 - barHeight;

      const gradient = ctx.createLinearGradient(x, y, x, height - 20);
      gradient.addColorStop(0, "#3b82f6");
      gradient.addColorStop(1, "#8b5cf6");
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.roundRect(x, y, barWidth, barHeight, [3, 3, 0, 0]);
      ctx.fill();
    });

    dadData.forEach((_, i) => {
      ctx.fillStyle = "rgba(255,255,255,0.2)";
      ctx.font = "9px Orbitron";
      ctx.textAlign = "center";
      ctx.fillText(i + 1, i * barWidth * 3 + barWidth * 1.5, height - 4);
    });
  }
}
