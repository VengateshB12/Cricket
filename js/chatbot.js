class DADChatbot {
  constructor() {
    this.isOpen = false;
    this.messages = [];
    this.toggleBtn = document.getElementById("chatbotToggle");
    this.window = document.getElementById("chatbotWindow");
    this.minimizeBtn = document.getElementById("chatbotMinimize");
    this.messagesEl = document.getElementById("chatbotMessages");
    this.input = document.getElementById("chatInput");
    this.sendBtn = document.getElementById("chatSend");
    this.badge = document.getElementById("chatBadge");
    this.suggestionsEl = document.getElementById("chatSuggestions");

    this.bindEvents();
    this.knowledgeBase = this.buildKnowledge();
    this.jokes = [
      "Why did the cricket ball go to school? Because it wanted to get bowled over by knowledge! 😂",
      "What do you call a developer who can't fix bugs? A night-MARE... get it? Like our team name! 👹",
      "Why don't our batsmen ever get out? Because they always git commit before pushing! 🏏",
      "What's the difference between our bowler and a compiler? The compiler gives warnings, Priya just takes wickets! ⚡",
      "Why did Venky bring a laptop to the cricket match? To debug the opposition's batting order! 💀",
      "How does the DAD team celebrate a six? They push to production! 🔥",
      "Why is Karthik the best keeper? Because he never drops a catch... or a database connection! 🧤",
      "What do you call Divya's spin bowling? A recursive function — the batsman keeps going in circles! 🌀",
      "Why did the opposition fear us? Because we Deploy Aagatha Devils... and there's no rollback! 👻",
      "Our team motto: Write code, take wickets, deploy chaos. In that order. ☠️",
      "What did Rajan say after finishing a match? 'All test cases passed!' 🎯",
      "Why is Meera the ultimate all-rounder? She's full-stack: bowls backend, bats frontend! 🦄",
      "How many Deploy Aagatha Devils does it take to win a match? Just 7 — but we debug the opposition for free! 😈",
    ];

    this.horrorResponses = [
      "The spirits of defeated batsmen whisper your answer... ",
      "From the depths of the dark server room, I conjure this knowledge... ",
      "The haunted scoreboard reveals... ",
      "*evil cackling* Let me consult the cursed cricket almanac... ",
      "The ghosts of wickets past tell me... ",
    ];

    this.funFacts = [
      "Did you know? Our team name 'Deploy Aagatha Devils' is a mashup of our dev life + cricket life. DAD = the acronym that strikes fear! 👹",
      "Fun fact: Venky once hit 6 sixes in an over AND deployed a hotfix during the drinks break. Legend! 🔥",
      "The 'Aagatha' in our name is inspired by Agatha Christie — because our bowling attacks are MURDER mysteries! 💀",
      "Our team jersey has hidden binary code in the collar that translates to 'NO MERCY' in ASCII! 👻",
      "Priya's fastest delivery was clocked at the same speed as our CI/CD pipeline — blazing! ⚡",
      "Karthik once caught a catch AND a production exception at the same time. True DevOps spirit! 🧤",
      "The team has a tradition: every six hit, we push a commit. Our git log is FIRE this season! 🏏",
    ];
  }

  buildKnowledge() {
    return {
      captain: {
        patterns: ["captain", "leader", "who leads", "skip", "skipper"],
        response: "👑 Our fearless captain is **Venky (Venkatesh B)** — Tech Lead by day, cricket demon by night! He leads from the front with 342 runs and 8 wickets this season. The man who deploys code AND sixes with equal precision! 🏏🔥"
      },
      topScorer: {
        patterns: ["top scorer", "most runs", "highest run", "best batsman", "best batter", "run leader"],
        response: "🏏 **Venky** is our top scorer with 342 runs at an average of 42.75 and strike rate of 158.3! Behind him is **Aravind** with 287 runs (SR: 145.2) — the opening terror! Then **Rajan** with 203 runs — Mr. Reliable in death overs! 💀"
      },
      topBowler: {
        patterns: ["top bowler", "most wickets", "best bowler", "bowling", "wicket taker"],
        response: "⚡ **Priya** is our Soul Reaper with 15 wickets this season (best: 4/12)! She's followed by **Divya** the Vortex Spinner with 12 wickets (economy: 4.8). Together, they're the nightmare duo! 💀🌀"
      },
      nextMatch: {
        patterns: ["next match", "upcoming", "when do we play", "next game", "schedule"],
        response: "📅 Our next match is on **Jul 15, 2026** against **Docker Demons** at Ground A, Zoho Campus! After that, we face **Kubernetes Knights** on Jul 17. The Devils are coming! 🦇"
      },
      record: {
        patterns: ["record", "win", "loss", "how many wins", "standing", "performance", "season"],
        response: "📊 Season record: **9 wins, 2 losses, 1 no result** out of 12 matches — that's a 75% win rate! Total runs: 1,247 | Wickets: 48 | Sixes: 67 | Catches: 23. The Devils are on FIRE! 🔥"
      },
      team: {
        patterns: ["team", "squad", "players", "members", "who all", "lineup", "roster"],
        response: "👹 The Deploy Aagatha Devils squad:\n\n1. **Venky** (C) — All-Rounder / Tech Lead\n2. **Aravind** — Opener / Frontend Dev\n3. **Priya** — Fast Bowler / Backend Dev\n4. **Karthik** — WK-Bat / DevOps\n5. **Divya** — Spinner / Data Scientist\n6. **Rajan** — Middle Order / QA Engineer\n7. **Meera** — All-Rounder / Full-Stack\n\n7 developers. 0 dropped catches (in production)! 💀"
      },
      venky: {
        patterns: ["venky", "venkatesh", "captain detail"],
        response: "👑 **Venky (Venkatesh B)** — #7\nRole: Captain / All-Rounder / Tech Lead\nStats: 342 runs (avg 42.75, SR 158.3) | 8 wickets (best 3/18) | 5 catches | 14 sixes!\nFun fact: Bug count in production: 0. Sixes in tournament: 14. Coincidence? We think not! 🔥"
      },
      aravind: {
        patterns: ["aravind"],
        response: "🔥 **Aravind S** — #18\nRole: Opening Batsman / Frontend Dev\nStats: 287 runs (avg 35.87, SR 145.2) | 4 catches | 12 sixes!\nFun fact: Has never been bowled out — says it's because he has great 'boundary' testing! 🏏"
      },
      priya: {
        patterns: ["priya"],
        response: "⚡ **Priya M** — #45\nRole: Fast Bowler / Backend Dev\nStats: 67 runs | 15 wickets (best 4/12) | 3 catches\nFun fact: Her bowling speed matches her deployment pipeline — blazing fast! 💀"
      },
      karthik: {
        patterns: ["karthik"],
        response: "🧤 **Karthik R** — #33\nRole: Wicket-Keeper / DevOps\nStats: 198 runs (avg 28.28) | 8 catches | 3 stumpings | 8 sixes!\nFun fact: Says keeping wicket is just like monitoring — you watch everything and catch what falls! 🦇"
      },
      divya: {
        patterns: ["divya"],
        response: "🌀 **Divya K** — #22\nRole: Spin Bowler / Data Scientist\nStats: 45 runs | 12 wickets (best 3/22, eco 4.8) | 2 catches\nFun fact: Built a ML model to predict which batsmen will fall to spin. Accuracy: 87%! 🧠"
      },
      rajan: {
        patterns: ["rajan"],
        response: "🎯 **Rajan V** — #11\nRole: Middle Order / QA Engineer\nStats: 203 runs (avg 33.83, SR 141.5) | 5 wickets | 3 catches | 11 sixes!\nFun fact: His test coverage in code: 98%. His match finishing rate: also 98%! 💪"
      },
      meera: {
        patterns: ["meera"],
        response: "🦄 **Meera N** — #99\nRole: All-Rounder / Full-Stack Dev\nStats: 165 runs (avg 23.57) | 8 wickets (best 2/20) | 3 catches | 7 sixes\nFun fact: Once fixed a prod bug WHILE batting. True multitasking legend! 🏏💻"
      },
      teamName: {
        patterns: ["name mean", "why devil", "team name", "deploy aagatha", "what does dad", "meaning"],
        response: "👹 **Deploy Aagatha Devils (DAD)** — the name is a fusion of our dev life and cricket terror!\n\n- **Deploy** = because we ship code AND wickets\n- **Aagatha** = inspired by Agatha Christie's mystery murders... our bowling attacks ARE murder mysteries\n- **Devils** = because we're here to haunt the opposition\n- **DAD** = the acronym. Fear the DAD! 🔥💀"
      },
      currentMatch: {
        patterns: ["current match", "live score", "score now", "what's the score", "live"],
        response: "🏏 **LIVE MATCH**: DAD vs Merge Conflict Monks\n📍 Zoho Arena, Chennai\n\nCheck the Live Scoreboard section for real-time updates! The score is being updated every 4 seconds with ball-by-ball commentary! Scroll up to #scoreboard or click the nav link! 🔥"
      },
      sixes: {
        patterns: ["six", "sixes", "biggest hit", "power"],
        response: "🚀 We've smashed **67 sixes** this season! That's 67 times the ball left the boundary in TERROR!\n\nTop Six-Hitters:\n1. Venky — 14 sixes 👑\n2. Aravind — 12 sixes 🔥\n3. Rajan — 11 sixes 🎯\n4. Karthik — 8 sixes 🧤\n5. Meera — 7 sixes 🦄"
      },
      opponent: {
        patterns: ["opponent", "teams we play", "who do we play", "rivals", "other teams"],
        response: "👻 Teams we've faced and will face:\n\n✅ Null Pointer Strikers — WON by 42 runs\n✅ Git Push Panthers — WON by 6 wickets\n❌ Segfault Smashers — Lost by 3 runs\n✅ Stack Overflow XI — WON by 8 wickets\n🔴 Merge Conflict Monks — LIVE NOW\n📅 Docker Demons — Jul 15\n📅 Kubernetes Knights — Jul 17\n📅 Infinite Loop Legends — Jul 20"
      },
      awards: {
        patterns: ["award", "trophy", "achievement", "recognition"],
        response: "🏆 Our Awards:\n\n🥇 **Devil's Crown** — Best Team Spirit 2025\n🥈 **Hellfire Runner-Up** — Tournament Runner-Up 2025\n💀 **Skull Crusher** — Most Wickets in a Season\n\nPlus individual awards for every player! Check the Hall of Horror section! 👹"
      },
      hello: {
        patterns: ["hi", "hello", "hey", "sup", "what's up", "howdy", "yo"],
        response: "👹 Greetings, mortal! Welcome to the lair of the Deploy Aagatha Devils! How can this demon assistant help you today? Ask about players, stats, matches, or just say 'tell me a joke' for some cricket humor! 🏏🔥"
      },
      thanks: {
        patterns: ["thank", "thanks", "thx", "cheers", "appreciate"],
        response: "😈 The pleasure is mine, fellow devil! Remember — we don't just play cricket, we HAUNT the pitch! Anything else you want to know? 🦇"
      },
      bye: {
        patterns: ["bye", "goodbye", "see you", "later", "cya"],
        response: "👻 Farewell! May the spirit of the Deploy Aagatha Devils be with you! Remember: No bugs. Only wickets. See you on the pitch! 🏏💀"
      },
    };
  }

  bindEvents() {
    this.toggleBtn.addEventListener("click", () => this.toggle());
    this.minimizeBtn.addEventListener("click", () => this.toggle());

    this.sendBtn.addEventListener("click", () => this.sendMessage());
    this.input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") this.sendMessage();
    });

    this.suggestionsEl.querySelectorAll(".chat-suggestion").forEach((btn) => {
      btn.addEventListener("click", () => {
        this.input.value = btn.dataset.q;
        this.sendMessage();
      });
    });
  }

  toggle() {
    this.isOpen = !this.isOpen;
    this.window.classList.toggle("open", this.isOpen);
    if (this.isOpen) {
      this.badge.style.display = "none";
      this.input.focus();
    }
  }

  sendMessage() {
    const text = this.input.value.trim();
    if (!text) return;

    this.addMessage(text, "user");
    this.input.value = "";

    this.showTyping();

    const delay = 600 + Math.random() * 800;
    setTimeout(() => {
      this.removeTyping();
      const response = this.getResponse(text);
      this.addMessage(response, "bot");
    }, delay);
  }

  addMessage(text, sender) {
    const msg = document.createElement("div");
    msg.className = `chat-msg ${sender}`;

    const avatar = document.createElement("span");
    avatar.className = "chat-avatar";
    avatar.textContent = sender === "bot" ? "👹" : "🧑";

    const bubble = document.createElement("div");
    bubble.className = "chat-bubble";
    bubble.innerHTML = this.formatText(text);

    msg.appendChild(avatar);
    msg.appendChild(bubble);
    this.messagesEl.appendChild(msg);
    this.messagesEl.scrollTop = this.messagesEl.scrollHeight;

    this.updateSuggestions(text);
  }

  formatText(text) {
    return text
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
      .replace(/\n/g, "<br>");
  }

  showTyping() {
    const msg = document.createElement("div");
    msg.className = "chat-msg bot typing-indicator";
    msg.innerHTML = `
      <span class="chat-avatar">👹</span>
      <div class="chat-bubble">
        <div class="typing-dots">
          <span class="typing-dot"></span>
          <span class="typing-dot"></span>
          <span class="typing-dot"></span>
        </div>
      </div>
    `;
    this.messagesEl.appendChild(msg);
    this.messagesEl.scrollTop = this.messagesEl.scrollHeight;
  }

  removeTyping() {
    const typing = this.messagesEl.querySelector(".typing-indicator");
    if (typing) typing.remove();
  }

  getResponse(input) {
    const lower = input.toLowerCase();

    if (lower.includes("joke") || lower.includes("funny") || lower.includes("laugh") || lower.includes("humor")) {
      return this.jokes[Math.floor(Math.random() * this.jokes.length)];
    }

    if (lower.includes("fun fact") || lower.includes("random") || lower.includes("trivia") || lower.includes("did you know")) {
      return this.funFacts[Math.floor(Math.random() * this.funFacts.length)];
    }

    if (lower.includes("help") || lower.includes("what can you")) {
      return "👹 I know EVERYTHING about the Deploy Aagatha Devils! Ask me:\n\n🏏 About players (e.g., 'tell me about Venky')\n📊 Stats (e.g., 'top scorer', 'most wickets')\n📅 Schedule (e.g., 'next match', 'opponents')\n🏆 Awards (e.g., 'what trophies?')\n😂 Jokes (e.g., 'tell me a joke')\n🎯 Fun facts (e.g., 'random trivia')\n\nOr just chat! I'm haunted but friendly! 🦇";
    }

    for (const [key, data] of Object.entries(this.knowledgeBase)) {
      for (const pattern of data.patterns) {
        if (lower.includes(pattern)) {
          const prefix = Math.random() > 0.7 ? this.horrorResponses[Math.floor(Math.random() * this.horrorResponses.length)] + "\n\n" : "";
          return prefix + data.response;
        }
      }
    }

    const fallbacks = [
      "👹 Hmm, the spirits are confused by that question! Try asking about our **players**, **stats**, **schedule**, **awards**, or say **'tell me a joke'**! I know all the dark secrets of the Deploy Aagatha Devils! 🦇",
      "💀 That's beyond my haunted knowledge! But I can tell you about our **team**, **matches**, **top scorers**, or crack some **cricket jokes**! What interests you?",
      "🔥 The crystal ball is foggy on that one! Try asking 'Who is the captain?', 'Top scorer?', 'Next match?', or 'Tell me a fun fact'! 🏏",
      "👻 Even ghosts don't know everything! But I'm an expert on DAD cricket. Ask about **players**, **records**, or say **'help'** to see what I can do!",
    ];
    return fallbacks[Math.floor(Math.random() * fallbacks.length)];
  }

  updateSuggestions(lastQuestion) {
    const lower = lastQuestion.toLowerCase();
    let suggestions = [];

    if (lower.includes("captain") || lower.includes("venky")) {
      suggestions = ["Top scorer?", "Team record?", "Tell me about Priya", "Tell me a joke"];
    } else if (lower.includes("score") || lower.includes("run")) {
      suggestions = ["Most wickets?", "How many sixes?", "Next match?", "Fun fact"];
    } else if (lower.includes("match") || lower.includes("schedule")) {
      suggestions = ["Team record?", "Who is the captain?", "Opponents?", "Tell me a joke"];
    } else if (lower.includes("joke")) {
      suggestions = ["Another joke!", "Fun fact", "Who is the captain?", "Team stats"];
    } else {
      suggestions = ["Team roster?", "Top scorer?", "Next match?", "Tell me a joke"];
    }

    this.suggestionsEl.innerHTML = suggestions
      .map((s) => `<button class="chat-suggestion" data-q="${s}">${s}</button>`)
      .join("");

    this.suggestionsEl.querySelectorAll(".chat-suggestion").forEach((btn) => {
      btn.addEventListener("click", () => {
        this.input.value = btn.dataset.q;
        this.sendMessage();
      });
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  new DADChatbot();
});
