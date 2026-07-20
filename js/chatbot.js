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
      "What's the difference between our bowler and a compiler? The compiler gives warnings, Dhinakar just takes wickets! ⚡",
      "Why did Vengatesh bring a laptop to the cricket match? To debug the opposition's batting order! 💀",
      "How does the DAD team celebrate a six? They push to production! 🔥",
      "Why is Joy Saga the best keeper? Because he never drops a catch... or a database connection! 🧤",
      "What do you call Navaneeth's spin bowling? A recursive function — the batsman keeps going in circles! 🌀",
      "Why did the opposition fear us? Because we Deploy Aagatha Devils... and there's no rollback! 👻",
      "Our team motto: Write code, take wickets, deploy chaos. In that order. ☠️",
      "What did Manoj Prabu say after finishing a match? 'All test cases passed!' 🎯",
      "Why is Yashvanth the ultimate all-rounder? He's full-stack: bowls backend, bats frontend! 🦇",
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
      "Fun fact: Thennarasu once hit 4 sixes in an over while reviewing a pull request on his phone. Captain things! 🔥",
      "The 'Aagatha' in our name is inspired by Agatha Christie — because our bowling attacks are MURDER mysteries! 💀",
      "Our team jersey has hidden binary code in the collar that translates to 'NO MERCY' in ASCII! 👻",
      "Dhinakar's fastest delivery was clocked at the same speed as our CI/CD pipeline — blazing! ⚡",
      "Joy Saga once caught a catch AND a production exception at the same time. True DevOps spirit! 🧤",
      "The team has a tradition: every six hit, we push a commit. Our git log is FIRE this season! 🏏",
    ];
  }

  buildKnowledge() {
    return {
      captain: {
        patterns: ["captain", "leader", "who leads", "skip", "skipper"],
        response: "👑 Our fearless captain is **Thennarasu** — The Commander-in-Chief! He leads from the front with 356 runs and 9 wickets this season. The man who deploys code AND sixes with equal precision! 🏏🔥"
      },
      topScorer: {
        patterns: ["top scorer", "most runs", "highest run", "best batsman", "best batter", "run leader"],
        response: "🏏 **Thennarasu** is our top scorer with 356 runs at an average of 44.5 and strike rate of 162.3! Behind him is **Vengatesh** with 312 runs (SR: 152.7) — the Hellfire Opener! Then **Manoj Prabu** with 228 runs — Mr. Clutch Demon! 💀"
      },
      topBowler: {
        patterns: ["top bowler", "most wickets", "best bowler", "bowling leader", "wicket taker"],
        response: "⚡ **Dhinakar** is our Soul Reaper with 16 wickets this season (best: 4/12)! He's followed by **Navaneeth** the Vortex Master with 14 wickets (economy: 4.6). Together, they're the nightmare duo! 💀🌀"
      },
      nextMatch: {
        patterns: ["next match", "upcoming match", "when do we play", "next game"],
        response: "📅 Our next match is on **Jul 15, 2026** against **Docker Demons** at Ground A, Zoho Campus! After that, we face **Kubernetes Knights** on Jul 17. The Devils are coming! 🦇"
      },
      schedule: {
        patterns: ["schedule", "all matches", "fixture", "calendar", "match list"],
        response: "📅 Full Schedule:\n\n✅ Jul 05 — vs Null Pointer Strikers → **Won by 42 runs**\n✅ Jul 07 — vs Git Push Panthers → **Won by 6 wickets**\n❌ Jul 09 — vs Segfault Smashers → Lost by 3 runs\n✅ Jul 11 — vs Stack Overflow XI → **Won by 8 wickets**\n🔴 Jul 13 — vs Merge Conflict Monks → **LIVE**\n📅 Jul 15 — vs Docker Demons\n📅 Jul 17 — vs Kubernetes Knights\n📅 Jul 20 — vs Infinite Loop Legends"
      },
      record: {
        patterns: ["record", "standing", "performance", "season stats", "overall stats", "how many wins"],
        response: "📊 Season record: **9 wins, 2 losses, 1 no result** out of 12 matches — that's a 75% win rate! Total runs: 1,389 | Wickets: 52 | Sixes: 71 | Catches: 27. The Devils are on FIRE! 🔥"
      },
      wins: {
        patterns: ["win ", "wins", "victories", "how many won"],
        response: "🏆 We've won **9 out of 12** matches this season — a 75% win rate!\n\nWins:\n✅ vs Null Pointer Strikers — by 42 runs\n✅ vs Git Push Panthers — by 6 wickets\n✅ vs Stack Overflow XI — by 8 wickets\n... and 6 more! Only 2 losses all season. Fear the DAD! 👹"
      },
      losses: {
        patterns: ["loss", "lost", "defeat", "how many lost"],
        response: "😤 We've only lost **2 out of 12** matches!\n\n❌ vs Segfault Smashers — Lost by just 3 runs (so close!)\n❌ One more narrow defeat\n\nBut we learned from every loss and came back stronger. The Devils don't stay down! 🔥"
      },
      team: {
        patterns: ["team", "squad", "players", "members", "who all", "lineup", "roster", "list all"],
        response: "👹 The Deploy Aagatha Devils squad:\n\n1. **Thennarasu** (C) — All-Rounder / Commander\n2. **Vengatesh** — Opener / Hellfire Hitter\n3. **Dhinakar** — Fast Bowler / Soul Reaper\n4. **Joy Saga** — WK-Bat / Ghost Keeper\n5. **Navaneeth** — Spinner / Vortex Master\n6. **Manoj Prabu** — Middle Order / Clutch Demon\n7. **Yashvanth** — All-Rounder / Shape-Shifter\n\n7 developers. 0 dropped catches (in production)! 💀"
      },
      thennarasu: {
        patterns: ["thennarasu", "thenna"],
        response: "👑 **Thennarasu R** — #7\nRole: Captain / All-Rounder / Commander-in-Chief\nStats: 356 runs (avg 44.5, SR 162.3) | 9 wickets (best 3/18) | 6 catches | 16 sixes!\nFun fact: Once hit 4 sixes in an over while reviewing a pull request. Multitasking: Infinity! 🔥"
      },
      vengatesh: {
        patterns: ["vengatesh", "venga"],
        response: "🔥 **Vengatesh B** — #18\nRole: Opening Batsman / Hellfire Opener\nStats: 312 runs (avg 39.0, SR 152.7) | 4 catches | 14 sixes!\nFun fact: Has a superstition of writing 'git push' on his bat before every match. It works every time! 🏏"
      },
      dhinakar: {
        patterns: ["dhinakar", "dhina"],
        response: "⚡ **Dhinakar S** — #45\nRole: Fast Bowler / Soul Reaper\nStats: 78 runs | 16 wickets (best 4/12, econ 5.1) | 3 catches\nFun fact: His bowling speed was once clocked faster than his npm install. That's saying something! 💀"
      },
      joysaga: {
        patterns: ["joy", "saga", "joy saga", "keeper", "wicket keeper", "wicketkeeper"],
        response: "🧤 **Joy Saga** — #33\nRole: Wicket-Keeper / Ghost Keeper\nStats: 215 runs (avg 30.7, SR 138.5) | 9 catches | 4 stumpings | 9 sixes!\nFun fact: Has a 100% catch success rate this season. Calls himself 'try-catch personified'! 🦇"
      },
      navaneeth: {
        patterns: ["navaneeth", "nava", "spinner", "spin"],
        response: "🌀 **Navaneeth K** — #22\nRole: Spin Bowler / Vortex Master\nStats: 98 runs | 14 wickets (best 4/19, econ 4.6) | 3 catches\nFun fact: Built a spreadsheet to track which batsmen can't play spin. Accuracy: 91%. Terrifying! 🧠"
      },
      manojprabu: {
        patterns: ["manoj", "prabu", "manoj prabu", "finisher"],
        response: "🎯 **Manoj Prabu** — #11\nRole: Middle Order / Clutch Demon\nStats: 228 runs (avg 38.0, SR 145.2) | 5 wickets | 4 catches | 12 sixes!\nFun fact: His test coverage in code: 98%. His match finishing rate: also 98%! 💪"
      },
      yashvanth: {
        patterns: ["yashvanth", "yash"],
        response: "🦇 **Yashvanth M** — #99\nRole: All-Rounder / Shape-Shifter\nStats: 182 runs (avg 26.0, SR 134.8) | 6 wickets (best 2/20) | 4 catches | 9 sixes\nFun fact: Once took a wicket, hit a six, and merged a PR — all in the same over. Legend! 🏏💻"
      },
      teamName: {
        patterns: ["name mean", "why devil", "team name", "deploy aagatha", "what does dad", "meaning of"],
        response: "👹 **Deploy Aagatha Devils (DAD)** — the name is a fusion of our dev life and cricket terror!\n\n- **Deploy** = because we ship code AND wickets\n- **Aagatha** = inspired by Agatha Christie's mystery murders... our bowling attacks ARE murder mysteries\n- **Devils** = because we're here to haunt the opposition\n- **DAD** = the acronym. Fear the DAD! 🔥💀"
      },
      currentMatch: {
        patterns: ["current match", "live score", "score now", "what's the score", "live match"],
        response: "🏏 **LIVE MATCH**: DAD vs Merge Conflict Monks\n📍 Zoho Arena, Chennai\n\nCheck the Live Scoreboard section for real-time updates! The score is being updated every 4 seconds with ball-by-ball commentary! Scroll up to #scoreboard or click the nav link! 🔥"
      },
      sixes: {
        patterns: ["six", "sixes", "biggest hit", "power hitting", "how many sixes"],
        response: "🚀 We've smashed **71 sixes** this season! That's 71 times the ball left the boundary in TERROR!\n\nTop Six-Hitters:\n1. Thennarasu — 16 sixes 👑\n2. Vengatesh — 14 sixes 🔥\n3. Manoj Prabu — 12 sixes 🎯\n4. Joy Saga — 9 sixes 🧤\n5. Yashvanth — 9 sixes 🦇"
      },
      catches: {
        patterns: ["catch", "catches", "fielding", "field"],
        response: "🧤 Fielding Stats — **27 total catches** this season!\n\n1. Joy Saga — 9 catches + 4 stumpings (13 dismissals!) 🧤\n2. Thennarasu — 6 catches 👑\n3. Vengatesh — 4 catches 🔥\n4. Manoj Prabu — 4 catches 🎯\n5. Yashvanth — 4 catches 🦇\n\nNothing escapes the Devils! 💀"
      },
      opponent: {
        patterns: ["opponent", "teams we play", "who do we play", "rivals", "other teams", "against"],
        response: "👻 Teams we've faced and will face:\n\n✅ Null Pointer Strikers — WON by 42 runs\n✅ Git Push Panthers — WON by 6 wickets\n❌ Segfault Smashers — Lost by 3 runs\n✅ Stack Overflow XI — WON by 8 wickets\n🔴 Merge Conflict Monks — LIVE NOW\n📅 Docker Demons — Jul 15\n📅 Kubernetes Knights — Jul 17\n📅 Infinite Loop Legends — Jul 20"
      },
      awards: {
        patterns: ["award", "trophy", "achievement", "recognition", "hall of"],
        response: "🏆 Our Awards:\n\n🥇 **Devil's Crown** — Best Team Spirit 2025\n🥈 **Hellfire Runner-Up** — Tournament Runner-Up 2025\n💀 **Skull Crusher** — Most Wickets in a Season\n\nPlus individual awards for every player! Check the Hall of Horror section! 👹"
      },
      tournament: {
        patterns: ["tournament", "zoho", "internal", "competition", "league"],
        response: "🏟️ We're competing in the **CDS Turf Tournament 2026**! It's the biggest inter-team cricket event. We've played 12 matches so far with a dominant 75% win rate. The Deploy Aagatha Devils are feared across every floor! 👹🔥"
      },
      bestMatch: {
        patterns: ["best match", "best performance", "biggest win", "best game"],
        response: "🔥 Our biggest win this season was against **Null Pointer Strikers** — won by a massive **42 runs**! Thennarasu scored a blistering half-century while Dhinakar picked up 4 wickets. Complete domination! The opposition crashed harder than a null pointer exception! 💀"
      },
      worstMatch: {
        patterns: ["worst match", "closest loss", "bad game", "tough loss"],
        response: "😤 Our toughest loss was against **Segfault Smashers** — lost by just **3 runs**! It was heartbreaking but the Devils never forget. We'll get our revenge! Every loss makes us more dangerous! 🔥"
      },
      batting: {
        patterns: ["batting stats", "batting", "batting order", "who bats", "opening pair", "opener"],
        response: "🏏 **Batting Lineup:**\n\n1. **Vengatesh** (Opener) — 312 runs, SR 152.7 🔥\n2. **Thennarasu** (C) — 356 runs, SR 162.3 👑\n3. **Manoj Prabu** — 228 runs, SR 145.2 🎯\n4. **Joy Saga** — 215 runs, SR 138.5 🧤\n5. **Yashvanth** — 182 runs, SR 134.8 🦇\n6. **Navaneeth** — 98 runs 🌀\n7. **Dhinakar** — 78 runs ⚡\n\nTotal season runs: **1,389**! 💀"
      },
      bowling: {
        patterns: ["bowling stats", "bowling attack", "bowling lineup", "who bowls", "economy"],
        response: "⚡ **Bowling Attack:**\n\n1. **Dhinakar** — 16 wickets (best 4/12, econ 5.1) ⚡\n2. **Navaneeth** — 14 wickets (best 4/19, econ 4.6) 🌀\n3. **Thennarasu** — 9 wickets (best 3/18) 👑\n4. **Yashvanth** — 6 wickets (best 2/20) 🦇\n5. **Manoj Prabu** — 5 wickets (best 2/15) 🎯\n\nTotal season wickets: **52**! Haunting the batsmen! 💀"
      },
      average: {
        patterns: ["average", "batting average", "best average"],
        response: "📊 **Batting Averages:**\n\n1. Thennarasu — **44.5** 👑\n2. Vengatesh — **39.0** 🔥\n3. Manoj Prabu — **38.0** 🎯\n4. Joy Saga — **30.7** 🧤\n5. Yashvanth — **26.0** 🦇\n\nOur top 3 average over 38 — rock solid! 💀"
      },
      strikeRate: {
        patterns: ["strike rate", "fastest scorer", "quickest scorer", "scoring speed"],
        response: "⚡ **Strike Rates:**\n\n1. Thennarasu — **162.3** 👑 (the fastest!)\n2. Vengatesh — **152.7** 🔥\n3. Manoj Prabu — **145.2** 🎯\n4. Joy Saga — **138.5** 🧤\n5. Yashvanth — **134.8** 🦇\n\nEvery DAD batsman has a SR above 100 — we don't do slow! 🏏"
      },
      allRounder: {
        patterns: ["all rounder", "allrounder", "all-rounder", "best all"],
        response: "🦇 Our All-Rounders:\n\n1. **Thennarasu** (C) — 356 runs + 9 wickets = The Commander! 👑\n2. **Yashvanth** — 182 runs + 6 wickets = The Shape-Shifter! 🦇\n\nBoth contribute with bat, ball, AND in the field. Full-stack cricket! 💀"
      },
      howManyPlayers: {
        patterns: ["how many players", "team size", "how many members", "squad size"],
        response: "👹 The Deploy Aagatha Devils have **7 players** in the squad! Each one is a specialist in both code and cricket:\n\n1 Captain, 2 Openers, 1 Fast Bowler, 1 Spinner, 1 Wicket-Keeper, and 2 All-Rounders. Small team, BIG impact! 💀🔥"
      },
      jersey: {
        patterns: ["jersey", "number", "shirt number"],
        response: "👕 Jersey Numbers:\n\n#7 — Thennarasu (C) 👑\n#18 — Vengatesh 🔥\n#45 — Dhinakar ⚡\n#33 — Joy Saga 🧤\n#22 — Navaneeth 🌀\n#11 — Manoj Prabu 🎯\n#99 — Yashvanth 🦇\n\nEvery number strikes fear! 💀"
      },
      website: {
        patterns: ["website", "this site", "who made this", "who built", "developer"],
        response: "🔥 This website was built by **Vengatesh** — our Hellfire Opener! He doesn't just open innings, he opens VS Code too! Built with pure HTML, CSS & JavaScript — no frameworks needed when you've got DEVIL ENERGY! The site features a fire theme, horror effects, live scoreboard, and this chatbot (me! 👹). Deployed and dangerous! 💀"
      },
      bestBowling: {
        patterns: ["best bowling", "best figures", "bowling figure"],
        response: "⚡ Best Bowling Figures:\n\n1. **Dhinakar** — 4/12 (4 wickets for 12 runs!) ⚡\n2. **Navaneeth** — 4/19 🌀\n3. **Thennarasu** — 3/18 👑\n4. **Yashvanth** — 2/20 🦇\n5. **Manoj Prabu** — 2/15 🎯\n\nDhinakar's 4/12 is the stuff of nightmares! 💀"
      },
      totalRuns: {
        patterns: ["total runs", "how many runs", "runs scored"],
        response: "🏏 The team has scored a total of **1,389 runs** this season across 12 matches! That's an average of ~116 runs per match. The opposition's nightmares are measured in runs! 🔥💀"
      },
      totalWickets: {
        patterns: ["total wickets", "how many wickets", "wickets taken"],
        response: "⚡ We've taken **52 wickets** this season! That's an average of ~4.3 wickets per match. Our bowling attack is LETHAL! Add 27 catches and 4 stumpings for maximum destruction! 💀"
      },
      hello: {
        patterns: ["hello", "hey there", "what's up", "howdy", "hola", "namaste"],
        response: "👹 Greetings, mortal! Welcome to the lair of the Deploy Aagatha Devils! How can this demon assistant help you today? Ask me ANYTHING about the team — players, stats, matches, jokes, or just chat! I know it all! 🏏🔥"
      },
      thanks: {
        patterns: ["thank", "thanks", "thx", "cheers", "appreciate"],
        response: "😈 The pleasure is mine, fellow devil! Remember — we don't just play cricket, we HAUNT the pitch! Anything else you want to know? 🦇"
      },
      bye: {
        patterns: ["bye", "goodbye", "see you", "later", "cya"],
        response: "👻 Farewell! May the spirit of the Deploy Aagatha Devils be with you! Remember: Work-la Pending... Ground-la Trending! See you on the pitch! 🏏💀"
      },
      good: {
        patterns: ["good team", "you guys are good", "awesome", "amazing team", "great team", "nice"],
        response: "😈 Of course we are! We're the Deploy Aagatha Devils — 9 wins out of 12! We deploy CODE on weekdays and deploy DESTRUCTION on the cricket field! Thanks for the love, mortal! 🔥💀"
      },
      whoAreYou: {
        patterns: ["who are you", "what are you", "your name", "bot name", "chatbot"],
        response: "👹 I am the **DAD Bot** — the official haunted assistant of the Deploy Aagatha Devils! I know everything about our team — stats, players, schedules, jokes, and dark secrets. I was conjured from the server room depths to serve you! Ask me anything! 🦇🔥"
      },
      prediction: {
        patterns: ["predict", "will we win", "chance", "can we win", "prediction"],
        response: "🔮 The cursed crystal ball says... **YES!** With a 75% win rate, Thennarasu's captaincy, Dhinakar's deadly bowling, and Vengatesh's explosive batting — the Devils are UNSTOPPABLE! We're on track for the finals! No bugs in our victory code! 👹🏆"
      },
      motto: {
        patterns: ["motto", "slogan", "tagline", "war cry"],
        response: "🔥 Our motto: **\"Work-la Pending... Ground-la Trending!\"** 👹\n\nThat's the DAD life — code can wait, cricket can't! We deploy chaos on the pitch! 💀🏏"
      },
      age: {
        patterns: ["how old", "age", "since when", "founded", "started"],
        response: "👹 The Deploy Aagatha Devils were forged in the fires of the Zoho dev floor! This is our 2026 season in the **CDS Turf Tournament**. We were runners-up in 2025, and this year we're here for the CROWN! 🏆🔥"
      },
      favorite: {
        patterns: ["favorite player", "best player", "mvp", "man of the match", "star player"],
        response: "⭐ Hard to pick just one, but the numbers speak:\n\n👑 **Thennarasu** — Captain, top scorer (356 runs), and 9 wickets. The complete package!\n⚡ **Dhinakar** — 16 wickets. Pure terror with the ball!\n🔥 **Vengatesh** — 312 runs, SR 152.7. Explosive opener!\n\nEvery Devil is an MVP in their own right! 💀"
      },
      weather: {
        patterns: ["weather", "rain", "climate"],
        response: "🌧️ Weather? The only weather the Deploy Aagatha Devils know is **FIRE**! 🔥 Rain can't stop us, wind can't slow us. We bring our own hellfire to every match! But if you actually want weather info... maybe ask Google, this demon only knows cricket! 😈"
      },
      food: {
        patterns: ["food", "hungry", "biryani", "snack", "eating"],
        response: "🍗 Our pre-match fuel? The souls of defeated batsmen! ...just kidding. It's usually biryani, dosa, and strong filter coffee ☕. Dhinakar swears his bowling speed comes from extra chili in his food. Can't argue with 16 wickets! 😈🌶️"
      },
      music: {
        patterns: ["music", "song", "anthem", "theme song"],
        response: "🎵 Did you hear the horror ambient sound on our website? That's our unofficial anthem! 👹 The Deploy Aagatha Devils walk out to the sound of pure dread. Even our website sounds haunted. Toggle the sound button to hear it! 🔊💀"
      },
      love: {
        patterns: ["love", "i love", "fan", "supporter", "support"],
        response: "❤️‍🔥 A true DAD fan! We love our supporters! The Deploy Aagatha Devils play for the fans, the code, and the glory! Spread the word — tell everyone to fear the DAD! You're now officially part of the Devil Army! 👹🏏"
      },
      coach: {
        patterns: ["coach", "mentor", "trainer", "who trains"],
        response: "💀 Coach? We're self-taught devils! 7 developers who debug code by day and destroy wickets by evening. Our captain **Thennarasu** leads strategy, **Dhinakar** handles bowling drills, and everyone else just brings CHAOS. No coach needed when you have DEVIL INSTINCTS! 👹"
      },
      practice: {
        patterns: ["practice", "training", "when do you practice", "nets"],
        response: "🏏 We practice after work hours at the Zoho Campus grounds! Batting nets, bowling drills, fielding sessions — all powered by post-work energy and pre-match biryani! The real practice though? Every line of code we write trains our precision! 💻⚡"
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
    const lower = input.toLowerCase().trim();

    if (lower.includes("joke") || lower.includes("funny") || lower.includes("laugh") || lower.includes("humor")) {
      return this.jokes[Math.floor(Math.random() * this.jokes.length)];
    }

    if (lower.includes("fun fact") || lower.includes("trivia") || lower.includes("did you know")) {
      return this.funFacts[Math.floor(Math.random() * this.funFacts.length)];
    }

    if (lower === "random") {
      const all = [...this.jokes, ...this.funFacts];
      return all[Math.floor(Math.random() * all.length)];
    }

    var shortGreetings = ["hi", "hey", "yo", "sup", "hii", "hiii", "heya"];
    if (shortGreetings.indexOf(lower) !== -1 || lower === "hi there" || lower === "hey yo") {
      return this.knowledgeBase.hello.response;
    }

    if (lower.includes("help") || lower.includes("what can you") || lower.includes("how to use")) {
      return "👹 I know EVERYTHING about the Deploy Aagatha Devils! Ask me:\n\n🏏 **Players** — 'tell me about Thennarasu', 'who is the keeper?'\n📊 **Stats** — 'top scorer', 'most wickets', 'strike rates', 'averages'\n📅 **Matches** — 'next match', 'schedule', 'opponents', 'live score'\n🏆 **Awards** — 'what trophies?'\n😂 **Fun** — 'tell me a joke', 'fun fact', 'random trivia'\n💬 **General** — 'who are you?', 'team motto', 'predictions'\n\nOr ask anything else — I'll do my best! 🦇";
    }

    let bestMatch = null;
    let bestScore = 0;

    for (const [key, data] of Object.entries(this.knowledgeBase)) {
      for (const pattern of data.patterns) {
        if (lower.includes(pattern)) {
          const score = pattern.length;
          if (score > bestScore) {
            bestScore = score;
            bestMatch = data;
          }
        }
      }
    }

    if (bestMatch) {
      const prefix = Math.random() > 0.7 ? this.horrorResponses[Math.floor(Math.random() * this.horrorResponses.length)] + "\n\n" : "";
      return prefix + bestMatch.response;
    }

    return this.getSmartFallback(lower);
  }

  getSmartFallback(input) {
    if (input.includes("?") || input.startsWith("what") || input.startsWith("who") || input.startsWith("how") || input.startsWith("when") || input.startsWith("where") || input.startsWith("why") || input.startsWith("which") || input.startsWith("tell") || input.startsWith("is") || input.startsWith("are") || input.startsWith("do") || input.startsWith("does") || input.startsWith("can") || input.startsWith("will")) {

      if (input.includes("best") || input.includes("top") || input.includes("highest") || input.includes("most")) {
        return "🏏 Here are our top performers:\n\n👑 **Most Runs**: Thennarasu — 356 runs\n⚡ **Most Wickets**: Dhinakar — 16 wickets\n🧤 **Most Catches**: Joy Saga — 9 catches\n🔥 **Best SR**: Thennarasu — 162.3\n🎯 **Best Average**: Thennarasu — 44.5\n\nAsk about a specific player for more details! 💀";
      }

      if (input.includes("where") || input.includes("ground") || input.includes("venue") || input.includes("location") || input.includes("play at")) {
        return "📍 We play at **Zoho Campus** grounds! Our venues:\n\n🏟️ Ground A, Zoho Campus\n🏟️ Ground B, Zoho Campus\n🏟️ Ground C, Zoho Campus\n🏟️ Zoho Arena, Chennai (for big matches!)\n\nHome turf advantage — we haunt every pitch! 👹";
      }

      if (input.includes("format") || input.includes("overs") || input.includes("type") || input.includes("t20") || input.includes("odi")) {
        return "🏏 We play in a **T20-style format** in the CDS Turf Tournament! Quick, aggressive, and explosive — exactly how the Devils like it! Maximum carnage in minimum overs! 🔥💀";
      }

      if (input.includes("number") || input.includes("count") || input.includes("total") || input.includes("many")) {
        return "📊 DAD by the numbers:\n\n🏏 **7** players\n📅 **12** matches played\n🏆 **9** wins (75% win rate)\n🔥 **1,389** total runs\n⚡ **52** wickets taken\n🚀 **71** sixes hit\n🧤 **27** catches\n\nFear the stats! 💀";
      }

      return "👹 Great question! While I don't have a specific answer for that, here's what I CAN tell you about the **Deploy Aagatha Devils**:\n\n🏏 **7 players**, **9 wins** out of 12 matches\n🔥 **1,389 runs** scored, **52 wickets** taken\n⚡ Captain: **Thennarasu** | Top bowler: **Dhinakar**\n\nTry asking about specific **players**, **stats**, **schedule**, or say **'help'** to see everything I know! 🦇";
    }

    if (input.length < 4) {
      return "👹 Need more than that, mortal! Try asking a full question like 'Who is the captain?' or 'Tell me about the team' — or type **'help'** to see everything I know! 🦇";
    }

    const greetings = ["ok", "cool", "nice", "great", "wow", "damn", "ohh", "ooh", "lol", "haha", "lmao", "hmm"];
    for (const g of greetings) {
      if (input.includes(g)) {
        const reactions = [
          "😈 Right?! The Deploy Aagatha Devils are something else! Want to know more? Ask about players, stats, or matches!",
          "👹 Glad you're impressed! The Devils have that effect on people! What else do you want to know? 🔥",
          "💀 That's the typical reaction when people learn about DAD! Ask me anything else — players, records, jokes, or predictions!",
          "🦇 Speechless? That's normal when facing the Devils! Type 'help' to see what I can answer! 🏏",
        ];
        return reactions[Math.floor(Math.random() * reactions.length)];
      }
    }

    return "👹 Interesting! I'm the DAD Bot, and I'm an expert on the **Deploy Aagatha Devils** cricket team. I can help with:\n\n🏏 **Players** — names, stats, roles\n📊 **Records** — runs, wickets, wins\n📅 **Schedule** — past & upcoming matches\n😂 **Fun stuff** — jokes, facts, predictions\n\nJust ask! Or type **'help'** for the full menu! 🔥";
  }

  updateSuggestions(lastQuestion) {
    const lower = lastQuestion.toLowerCase();
    let suggestions = [];

    if (lower.includes("captain") || lower.includes("thennarasu")) {
      suggestions = ["Top scorer?", "Bowling stats?", "Tell me about Dhinakar", "Tell me a joke"];
    } else if (lower.includes("bowler") || lower.includes("wicket") || lower.includes("dhinakar") || lower.includes("navaneeth")) {
      suggestions = ["Best bowling figures?", "Batting stats?", "Team record?", "Fun fact"];
    } else if (lower.includes("score") || lower.includes("run") || lower.includes("batting")) {
      suggestions = ["Strike rates?", "How many sixes?", "Next match?", "Fun fact"];
    } else if (lower.includes("match") || lower.includes("schedule") || lower.includes("opponent")) {
      suggestions = ["Full schedule?", "Who is the captain?", "Predictions?", "Tell me a joke"];
    } else if (lower.includes("joke") || lower.includes("fun")) {
      suggestions = ["Another joke!", "Fun fact", "Team stats?", "Best player?"];
    } else if (lower.includes("hello") || lower.includes("hi") || lower.includes("hey")) {
      suggestions = ["Who is the captain?", "Team roster?", "Live score?", "Tell me a joke"];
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
