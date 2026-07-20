(function() {
  var currentSection = '';
  var idleTimer = null;
  var bubbleTimer = null;
  var hideTimer = null;
  var isSpeaking = false;
  var lastIdleIndex = -1;
  var mascotEnabled = false;
  var voiceEnabled = true;
  var tamilVoice = null;
  var visitedSections = {};

  function initVoice() {
    function findBestTamilVoice() {
      var voices = speechSynthesis.getVoices();
      var tamilVoices = [];
      for (var i = 0; i < voices.length; i++) {
        if (voices[i].lang === 'ta-IN' || voices[i].lang.indexOf('ta') === 0) {
          tamilVoices.push(voices[i]);
        }
      }
      if (tamilVoices.length === 0) return;
      for (var j = 0; j < tamilVoices.length; j++) {
        var name = tamilVoices[j].name.toLowerCase();
        if (name.indexOf('premium') !== -1 || name.indexOf('enhanced') !== -1 || name.indexOf('natural') !== -1 || name.indexOf('siri') !== -1) {
          tamilVoice = tamilVoices[j];
          return;
        }
      }
      for (var k = 0; k < tamilVoices.length; k++) {
        if (tamilVoices[k].name.toLowerCase().indexOf('compact') === -1) {
          tamilVoice = tamilVoices[k];
          return;
        }
      }
      tamilVoice = tamilVoices[0];
    }
    findBestTamilVoice();
    if (speechSynthesis.onvoiceschanged !== undefined) {
      speechSynthesis.onvoiceschanged = findBestTamilVoice;
    }
  }

  function speakText(tamilScript, onEnd) {
    if (!voiceEnabled || !mascotEnabled || !window.speechSynthesis) {
      if (onEnd) onEnd();
      return;
    }
    speechSynthesis.cancel();
    if (!tamilScript) { if (onEnd) onEnd(); return; }
    var utter = new SpeechSynthesisUtterance(tamilScript);
    utter.lang = 'ta-IN';
    if (tamilVoice) utter.voice = tamilVoice;
    utter.rate = 0.82;
    utter.pitch = 0.65;
    utter.volume = 0.9;
    utter.onend = function() { if (onEnd) onEnd(); };
    utter.onerror = function() { if (onEnd) onEnd(); };
    speechSynthesis.speak(utter);
  }

  if (window.speechSynthesis) initVoice();

  var sectionDialogues = {
    hero: [
      { show: "Vanakkam! DAD website ku welcome! 👹", speak: "வணக்கம்! டிப்ளாய் ஆகத டெவில்ஸ் வலைதளத்துக்கு வரவேற்கிறோம்!" },
      { show: "Dhairiyama vandhuttinga! Ulle vaanga! 🔥", speak: "தைரியமா வந்துட்டீங்க! உள்ள வாங்க!" },
      { show: "Welcome nanba! Danger zone ku vaanga! 💀", speak: "வெல்கம் நண்பா! டேஞ்சர் ஜோன் கு வாங்க!" },
    ],
    squad: [
      { show: "Ivanga ellaam cricketers! Thirudargal illa! 😈", speak: "இவங்க எல்லாம் கிரிக்கெட்டர்ஸ்! திருடர்கள் இல்ல!" },
      { show: "7 per thaan, aana 7 singam maari! 🦁🔥", speak: "ஏழு பேர் தான், ஆனா ஏழு சிங்கம் மாதிரி!" },
      { show: "Squad ah paaru, opposition kaalu nadungum! 👹", speak: "ஸ்குவாட் பாரு, எதிரணி காலு நடுங்கும்!" },
    ],
    scoreboard: [
      { show: "Live score paaru! Heart attack varaama paathuko! 💀", speak: "லைவ் ஸ்கோர் பாரு! ஹார்ட் அட்டாக் வராம பாத்துக்கோ!" },
      { show: "DAD winning mode la irukku! 🔥", speak: "டி ஏ டி வின்னிங் மோட் ல இருக்கு!" },
    ],
    stats: [
      { show: "Numbers paaru! Opposition bayam thaan! 📊🔥", speak: "நம்பர்ஸ் பாரு! எதிரணி பயம் தான்!" },
      { show: "Stats la mass irukku! 😈", speak: "ஸ்டாட்ஸ் ல மாஸ் இருக்கு!" },
    ],
    schedule: [
      { show: "Next match ready ah? Popcorn vangiko! 🍿", speak: "நெக்ஸ்ட் மேட்ச் ரெடி ஆ? பாப்கார்ன் வாங்கிக்கோ!" },
      { show: "Opponents ku advance condolence! 😂💀", speak: "எதிரணிக்கு அட்வான்ஸ் கண்டோலன்ஸ்!" },
    ],
    awards: [
      { show: "Trophy case paaru! Namma showcase! 🏆", speak: "ட்ரோபி கேஸ் பாரு! நம்ம ஷோகேஸ்!" },
      { show: "Awards section! Flex panra time! 💪🔥", speak: "அவார்ட்ஸ் செக்ஷன்! ஃப்ளெக்ஸ் பண்ற டைம்!" },
    ],
  };

  var idleDialogues = [
    { show: "Scroll pannu! Adutha section la mass irukku! 🔥", speak: "ஸ்க்ரோல் பண்ணு! அடுத்த செக்ஷன் ல மாஸ் இருக்கு!" },
    { show: "Bore adikkudha? Chatbot la joke kelu! 🤖", speak: "போர் அடிக்குதா? சாட்பாட் ல ஜோக் கேளு!" },
    { show: "Sleeping ah? Wake up! 🔥🔥", speak: "தூங்குறியா? எழுந்திரு!" },
    { show: "Tea break ah? Seri, come back soon! ☕", speak: "டீ பிரேக் ஆ? சரி, சீக்கிரம் வா!" },
  ];

  var clickDialogues = [
    { show: "Enna thottae! Careful! 😈🔥", speak: "என்ன தொட்டே! கேர்ஃபுல்!" },
    { show: "Touch panna dhairiyam irukkaa? 💀", speak: "டச் பண்ண தைரியம் இருக்கா?" },
    { show: "Click pannaadhaa! Tickle aagudhu! 😂", speak: "கிளிக் பண்ணாதா! டிக்கிள் ஆகுது!" },
    { show: "Naan guide! Toy illa! 👹", speak: "நான் கைடு! டாய் இல்ல!" },
  ];

  function createMascot() {
    var mascot = document.createElement('div');
    mascot.className = 'devil-mascot hidden';
    mascot.id = 'devilMascot';
    mascot.innerHTML = '<svg viewBox="0 0 120 150" xmlns="http://www.w3.org/2000/svg">'
      + '<defs>'
      + '<linearGradient id="cloakGrad" x1="0" y1="0" x2="0" y2="1">'
      + '<stop offset="0%" stop-color="#8B0000"/>'
      + '<stop offset="100%" stop-color="#4a0000"/>'
      + '</linearGradient>'
      + '<linearGradient id="scytheGrad" x1="0" y1="0" x2="1" y2="0">'
      + '<stop offset="0%" stop-color="#c0c0c0"/>'
      + '<stop offset="100%" stop-color="#808080"/>'
      + '</linearGradient>'
      + '</defs>'
      + '<line x1="35" y1="15" x2="55" y2="120" stroke="#8B6914" stroke-width="4" stroke-linecap="round"/>'
      + '<path d="M35 15 Q15 10 10 30 Q8 45 25 40 Q35 37 38 20 Z" fill="url(#scytheGrad)" stroke="#999" stroke-width="1"/>'
      + '<path d="M45 45 Q30 50 28 80 Q26 110 40 135 L80 135 Q94 110 92 80 Q90 50 75 45 Z" fill="url(#cloakGrad)" stroke="#ff440030" stroke-width="1"/>'
      + '<path d="M50 90 L55 80 L60 90 L55 100 Z" fill="#ff440030"/>'
      + '<path d="M62 90 L67 80 L72 90 L67 100 Z" fill="#ff440030"/>'
      + '<path d="M56 105 L61 95 L66 105 L61 115 Z" fill="#ff440030"/>'
      + '<path d="M40 50 Q38 25 60 20 Q82 25 80 50 Q80 60 60 62 Q40 60 40 50 Z" fill="url(#cloakGrad)" stroke="#ff440030" stroke-width="1"/>'
      + '<ellipse cx="60" cy="46" rx="14" ry="16" fill="#f5f0e0"/>'
      + '<ellipse cx="54" cy="43" rx="4" ry="5" fill="#0a0000"/>'
      + '<ellipse cx="66" cy="43" rx="4" ry="5" fill="#0a0000"/>'
      + '<ellipse cx="54" cy="42" rx="1.5" ry="1.5" fill="#ff0000" opacity="0.8"><animate attributeName="opacity" values="0.8;0.3;0.8" dur="2s" repeatCount="indefinite"/></ellipse>'
      + '<ellipse cx="66" cy="42" rx="1.5" ry="1.5" fill="#ff0000" opacity="0.8"><animate attributeName="opacity" values="0.8;0.3;0.8" dur="2s" repeatCount="indefinite"/></ellipse>'
      + '<path d="M58 48 Q60 50 62 48" fill="none" stroke="#0a0000" stroke-width="1.5"/>'
      + '<path d="M53 54 Q57 58 60 56 Q63 58 67 54" fill="none" stroke="#0a0000" stroke-width="1.5"/>'
      + '<ellipse cx="33" cy="78" rx="5" ry="4" fill="#f5f0e0"/>'
      + '<ellipse cx="87" cy="85" rx="5" ry="4" fill="#f5f0e0"/>'
      + '<ellipse cx="48" cy="138" rx="8" ry="5" fill="#f5f0e0"/>'
      + '<ellipse cx="72" cy="138" rx="8" ry="5" fill="#f5f0e0"/>'
      + '<ellipse cx="60" cy="140" rx="30" ry="8" fill="#ff440015"/>'
      + '</svg>';

    var bubble = document.createElement('div');
    bubble.className = 'mascot-bubble';
    bubble.id = 'mascotBubble';

    var toggleBtn = document.createElement('div');
    toggleBtn.className = 'mascot-toggle-btn';
    toggleBtn.id = 'mascotToggleBtn';
    toggleBtn.innerHTML = '👹 OFF';
    toggleBtn.classList.add('off');
    toggleBtn.title = 'Turn devil mascot on/off';
    toggleBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      mascotEnabled = !mascotEnabled;
      toggleBtn.innerHTML = mascotEnabled ? '👹 Live Devil Voice Guide' : '👹 OFF';
      toggleBtn.classList.toggle('off', !mascotEnabled);
      if (!mascotEnabled) {
        if (window.speechSynthesis) speechSynthesis.cancel();
        clearTimeout(idleTimer);
        clearTimeout(bubbleTimer);
        clearTimeout(hideTimer);
        isSpeaking = false;
        var m = document.getElementById('devilMascot');
        var b = document.getElementById('mascotBubble');
        if (m) { m.classList.remove('visible'); m.classList.add('hidden'); }
        if (b) b.classList.remove('show');
      } else {
        startIdleTimer();
      }
    });

    document.body.appendChild(mascot);
    document.body.appendChild(bubble);
    document.body.appendChild(toggleBtn);

    mascot.addEventListener('click', onMascotClick);

    setupSectionObserver();
    if (mascotEnabled) {
      startIdleTimer();
      setTimeout(function() {
        showMascotAndSpeak("Vanakkam! Naan un guide! 👹", "வணக்கம்! நான் உன் கைடு!");
      }, 4000);
    }
  }

  function showMascotAndSpeak(displayText, tamilText) {
    if (isSpeaking || !mascotEnabled) return;
    isSpeaking = true;

    clearTimeout(hideTimer);
    clearTimeout(bubbleTimer);

    if (window.speechSynthesis) speechSynthesis.cancel();

    var mascot = document.getElementById('devilMascot');
    var bubble = document.getElementById('mascotBubble');
    if (!mascot || !bubble) { isSpeaking = false; return; }

    mascot.classList.remove('hidden');
    mascot.classList.add('visible');

    setTimeout(function() {
      bubble.textContent = displayText;
      bubble.classList.add('show');

      speakText(tamilText || displayText, function() {
        bubbleTimer = setTimeout(function() {
          bubble.classList.remove('show');
          hideTimer = setTimeout(function() {
            mascot.classList.remove('visible');
            mascot.classList.add('hidden');
            setTimeout(function() { isSpeaking = false; }, 500);
          }, 600);
        }, 800);
      });

      setTimeout(function() {
        if (!isSpeaking) return;
        bubble.classList.remove('show');
        hideTimer = setTimeout(function() {
          mascot.classList.remove('visible');
          mascot.classList.add('hidden');
          setTimeout(function() { isSpeaking = false; }, 500);
        }, 600);
      }, 10000);
    }, 400);
  }

  function onMascotClick() {
    if (isSpeaking || !mascotEnabled) return;
    var d = clickDialogues[Math.floor(Math.random() * clickDialogues.length)];

    isSpeaking = true;
    clearTimeout(hideTimer);
    clearTimeout(bubbleTimer);
    if (window.speechSynthesis) speechSynthesis.cancel();

    var mascot = document.getElementById('devilMascot');
    var bubble = document.getElementById('mascotBubble');
    if (!mascot || !bubble) { isSpeaking = false; return; }

    mascot.classList.remove('hidden');
    mascot.classList.add('visible');

    bubble.textContent = d.show;
    bubble.classList.add('show');

    speakText(d.speak, function() {
      bubbleTimer = setTimeout(function() {
        bubble.classList.remove('show');
        hideTimer = setTimeout(function() {
          mascot.classList.remove('visible');
          mascot.classList.add('hidden');
          setTimeout(function() { isSpeaking = false; }, 500);
        }, 600);
      }, 800);
    });

    setTimeout(function() {
      if (!isSpeaking) return;
      bubble.classList.remove('show');
      hideTimer = setTimeout(function() {
        mascot.classList.remove('visible');
        mascot.classList.add('hidden');
        setTimeout(function() { isSpeaking = false; }, 500);
      }, 600);
    }, 10000);

    resetIdleTimer();
  }

  function setupSectionObserver() {
    var sections = [
      { id: 'hero', key: 'hero' },
      { id: 'squad', key: 'squad' },
      { id: 'scoreboard', key: 'scoreboard' },
      { id: 'stats', key: 'stats' },
      { id: 'schedule', key: 'schedule' },
      { id: 'awards', key: 'awards' },
    ];

    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting && mascotEnabled) {
          var sectionKey = entry.target.dataset.mascotSection;
          if (sectionKey && sectionKey !== currentSection && !visitedSections[sectionKey]) {
            currentSection = sectionKey;
            visitedSections[sectionKey] = true;
            var dialogues = sectionDialogues[sectionKey];
            if (dialogues) {
              var d = dialogues[Math.floor(Math.random() * dialogues.length)];
              setTimeout(function() {
                showMascotAndSpeak(d.show, d.speak);
              }, 1000);
            }
            resetIdleTimer();
          }
        }
      });
    }, { threshold: 0.3 });

    sections.forEach(function(s) {
      var el = document.getElementById(s.id);
      if (el) {
        el.dataset.mascotSection = s.key;
        observer.observe(el);
      }
    });
  }

  function startIdleTimer() {
    clearTimeout(idleTimer);
    idleTimer = setTimeout(function showIdleMsg() {
      if (!mascotEnabled) return;
      var idx;
      do {
        idx = Math.floor(Math.random() * idleDialogues.length);
      } while (idx === lastIdleIndex && idleDialogues.length > 1);
      lastIdleIndex = idx;
      var d = idleDialogues[idx];
      showMascotAndSpeak(d.show, d.speak);
      idleTimer = setTimeout(showIdleMsg, 45000 + Math.random() * 30000);
    }, 40000);
  }

  function resetIdleTimer() {
    clearTimeout(idleTimer);
    startIdleTimer();
  }

  window.addEventListener('scroll', function() {
    resetIdleTimer();
  });

  var gate = document.getElementById('splashGate');
  if (gate) {
    var checkGate = setInterval(function() {
      if (gate.classList.contains('hidden')) {
        clearInterval(checkGate);
        createMascot();
      }
    }, 500);
  } else {
    createMascot();
  }
})();
