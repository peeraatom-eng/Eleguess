(() => {
  "use strict";

  const rawData = `
1|H|Hydrogen|ไฮโดรเจน|other-nonmetals|1|1
2|He|Helium|ฮีเลียม|noble-gases|1|18
3|Li|Lithium|ลิเทียม|alkali|2|1
4|Be|Beryllium|เบริลเลียม|alkaline-earth|2|2
5|B|Boron|โบรอน|metalloids|2|13
6|C|Carbon|คาร์บอน|other-nonmetals|2|14
7|N|Nitrogen|ไนโตรเจน|other-nonmetals|2|15
8|O|Oxygen|ออกซิเจน|other-nonmetals|2|16
9|F|Fluorine|ฟลูออรีน|other-nonmetals|2|17
10|Ne|Neon|นีออน|noble-gases|2|18
11|Na|Sodium|โซเดียม|alkali|3|1
12|Mg|Magnesium|แมกนีเซียม|alkaline-earth|3|2
13|Al|Aluminium|อะลูมิเนียม|post-transition|3|13
14|Si|Silicon|ซิลิคอน|metalloids|3|14
15|P|Phosphorus|ฟอสฟอรัส|other-nonmetals|3|15
16|S|Sulfur|กำมะถัน|other-nonmetals|3|16
17|Cl|Chlorine|คลอรีน|other-nonmetals|3|17
18|Ar|Argon|อาร์กอน|noble-gases|3|18
19|K|Potassium|โพแทสเซียม|alkali|4|1
20|Ca|Calcium|แคลเซียม|alkaline-earth|4|2
21|Sc|Scandium|สแกนเดียม|transition|4|3
22|Ti|Titanium|ไทเทเนียม|transition|4|4
23|V|Vanadium|วาเนเดียม|transition|4|5
24|Cr|Chromium|โครเมียม|transition|4|6
25|Mn|Manganese|แมงกานีส|transition|4|7
26|Fe|Iron|เหล็ก|transition|4|8
27|Co|Cobalt|โคบอลต์|transition|4|9
28|Ni|Nickel|นิกเกิล|transition|4|10
29|Cu|Copper|ทองแดง|transition|4|11
30|Zn|Zinc|สังกะสี|transition|4|12
31|Ga|Gallium|แกลเลียม|post-transition|4|13
32|Ge|Germanium|เจอร์เมเนียม|metalloids|4|14
33|As|Arsenic|สารหนู|metalloids|4|15
34|Se|Selenium|ซีลีเนียม|other-nonmetals|4|16
35|Br|Bromine|โบรมีน|other-nonmetals|4|17
36|Kr|Krypton|คริปทอน|noble-gases|4|18
37|Rb|Rubidium|รูบิเดียม|alkali|5|1
38|Sr|Strontium|สตรอนเชียม|alkaline-earth|5|2
39|Y|Yttrium|อิตเทรียม|transition|5|3
40|Zr|Zirconium|เซอร์โคเนียม|transition|5|4
41|Nb|Niobium|ไนโอเบียม|transition|5|5
42|Mo|Molybdenum|โมลิบดีนัม|transition|5|6
43|Tc|Technetium|เทคนีเชียม|transition|5|7
44|Ru|Ruthenium|รูทีเนียม|transition|5|8
45|Rh|Rhodium|โรเดียม|transition|5|9
46|Pd|Palladium|แพลเลเดียม|transition|5|10
47|Ag|Silver|เงิน|transition|5|11
48|Cd|Cadmium|แคดเมียม|transition|5|12
49|In|Indium|อินเดียม|post-transition|5|13
50|Sn|Tin|ดีบุก|post-transition|5|14
51|Sb|Antimony|พลวง|metalloids|5|15
52|Te|Tellurium|เทลลูเรียม|metalloids|5|16
53|I|Iodine|ไอโอดีน|other-nonmetals|5|17
54|Xe|Xenon|ซีนอน|noble-gases|5|18
55|Cs|Caesium|ซีเซียม|alkali|6|1
56|Ba|Barium|แบเรียม|alkaline-earth|6|2
57|La|Lanthanum|แลนทานัม|lanthanides|6|3
58|Ce|Cerium|ซีเรียม|lanthanides|8|3
59|Pr|Praseodymium|เพรซีโอดิเมียม|lanthanides|8|4
60|Nd|Neodymium|นีโอดิเมียม|lanthanides|8|5
61|Pm|Promethium|โพรมีเทียม|lanthanides|8|6
62|Sm|Samarium|ซาแมเรียม|lanthanides|8|7
63|Eu|Europium|ยูโรเพียม|lanthanides|8|8
64|Gd|Gadolinium|แกโดลิเนียม|lanthanides|8|9
65|Tb|Terbium|เทอร์เบียม|lanthanides|8|10
66|Dy|Dysprosium|ดิสโพรเซียม|lanthanides|8|11
67|Ho|Holmium|โฮลเมียม|lanthanides|8|12
68|Er|Erbium|เออร์เบียม|lanthanides|8|13
69|Tm|Thulium|ทูเลียม|lanthanides|8|14
70|Yb|Ytterbium|อิตเทอร์เบียม|lanthanides|8|15
71|Lu|Lutetium|ลูทีเชียม|lanthanides|8|16
72|Hf|Hafnium|แฮฟเนียม|transition|6|4
73|Ta|Tantalum|แทนทาลัม|transition|6|5
74|W|Tungsten|ทังสเตน|transition|6|6
75|Re|Rhenium|รีเนียม|transition|6|7
76|Os|Osmium|ออสเมียม|transition|6|8
77|Ir|Iridium|อิริเดียม|transition|6|9
78|Pt|Platinum|แพลทินัม|transition|6|10
79|Au|Gold|ทองคำ|transition|6|11
80|Hg|Mercury|ปรอท|transition|6|12
81|Tl|Thallium|แทลเลียม|post-transition|6|13
82|Pb|Lead|ตะกั่ว|post-transition|6|14
83|Bi|Bismuth|บิสมัท|post-transition|6|15
84|Po|Polonium|พอโลเนียม|metalloids|6|16
85|At|Astatine|แอสทาทีน|metalloids|6|17
86|Rn|Radon|เรดอน|noble-gases|6|18
87|Fr|Francium|แฟรนเซียม|alkali|7|1
88|Ra|Radium|เรเดียม|alkaline-earth|7|2
89|Ac|Actinium|แอกทิเนียม|actinides|7|3
90|Th|Thorium|ทอเรียม|actinides|9|3
91|Pa|Protactinium|โพรแทกทิเนียม|actinides|9|4
92|U|Uranium|ยูเรเนียม|actinides|9|5
93|Np|Neptunium|เนปทูเนียม|actinides|9|6
94|Pu|Plutonium|พลูโทเนียม|actinides|9|7
95|Am|Americium|อะเมริเซียม|actinides|9|8
96|Cm|Curium|คูเรียม|actinides|9|9
97|Bk|Berkelium|เบอร์คีเลียม|actinides|9|10
98|Cf|Californium|แคลิฟอร์เนียม|actinides|9|11
99|Es|Einsteinium|ไอน์สไตเนียม|actinides|9|12
100|Fm|Fermium|เฟอร์เมียม|actinides|9|13
101|Md|Mendelevium|เมนเดลีเวียม|actinides|9|14
102|No|Nobelium|โนเบเลียม|actinides|9|15
103|Lr|Lawrencium|ลอว์เรนเซียม|actinides|9|16
104|Rf|Rutherfordium|รัทเทอร์ฟอร์เดียม|transition|7|4
105|Db|Dubnium|ดุบเนียม|transition|7|5
106|Sg|Seaborgium|ซีบอร์เกียม|transition|7|6
107|Bh|Bohrium|โบห์เรียม|transition|7|7
108|Hs|Hassium|แฮสเซียม|transition|7|8
109|Mt|Meitnerium|ไมต์เนเรียม|transition|7|9
110|Ds|Darmstadtium|ดาร์มสตัดเทียม|transition|7|10
111|Rg|Roentgenium|เรินต์เกเนียม|transition|7|11
112|Cn|Copernicium|โคเปอร์นิเซียม|transition|7|12
113|Nh|Nihonium|นิโฮเนียม|post-transition|7|13
114|Fl|Flerovium|เฟลโรเวียม|post-transition|7|14
115|Mc|Moscovium|มอสโกเวียม|post-transition|7|15
116|Lv|Livermorium|ลิเวอร์มอเรียม|post-transition|7|16
117|Ts|Tennessine|เทนเนสซีน|other-nonmetals|7|17
118|Og|Oganesson|โอกาเนสซอน|noble-gases|7|18
`;

  const elements = rawData.trim().split("\n").map(line => {
    const [number, symbol, en, th, category, row, col] = line.trim().split("|");
    return {
      number: Number(number),
      symbol,
      en,
      th,
      category,
      row: Number(row),
      col: Number(col)
    };
  });

  const latinNames = {
    Na: "Natrium",
    K: "Kalium",
    Fe: "Ferrum",
    Cu: "Cuprum",
    Ag: "Argentum",
    Sn: "Stannum",
    Sb: "Stibium",
    W: "Wolfram",
    Au: "Aurum",
    Hg: "Hydrargyrum",
    Pb: "Plumbum"
  };

  const $ = id => document.getElementById(id);

  const table = $("periodicTable");
  const form = $("guessForm");
  const input = $("guessInput");
  const submitButton = $("submitGuess");
  const newGameButton = $("newGame");
  const revealAllButton = $("revealAll");

  const questionNumber = $("questionNumber");
  const elementNameTh = $("elementNameTh");
  const elementNameEn = $("elementNameEn");
  const elementNameLatin = $("elementNameLatin");
  const message = $("message");
  const status = $("status");
  const timerText = $("timerText");
  const timerBar = $("timerBar");
  const timerTrack = document.querySelector(".timer-track");
  const resultPanel = $("resultPanel");

  const GAME_SECONDS = 120;
  const MAX_MISTAKES = 3;

  const firstTransitionRow = new Set([
    "Sc", "Ti", "V", "Cr", "Mn",
    "Fe", "Co", "Ni", "Cu", "Zn"
  ]);

  let questionPool = [];
  let currentElement = null;
  let openedElements = new Set();
  let correctElements = [];
  let missedElements = [];
  let attempts = 0;
  let score = 0;
  let questionCount = 0;
  let mistakes = 0;
  let timeLeft = GAME_SECONDS;
  let timerInterval = null;
  let nextTimer = null;
  let gameStarted = false;
  let gameFinished = false;
  let waitingForNext = false;

  function getPoints(element) {
    if (
      ["alkali", "alkaline-earth", "post-transition",
       "other-nonmetals", "noble-gases", "metalloids"]
        .includes(element.category)
    ) return 10;

    if (firstTransitionRow.has(element.symbol)) return 20;

    return 30;
  }

  function shuffleArray(array) {
    const result = [...array];

    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
  }

  /* ---------- เสียงและเพลง: original upbeat quiz-style audio ---------- */

  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  let audioContext = null;
  let masterGain = null;
  let musicGain = null;
  let musicTimer = null;
  let musicStep = 0;
  let musicEnabled = true;

  function initAudio() {
    if (!AudioContextClass) return false;

    if (!audioContext) {
      audioContext = new AudioContextClass();

      masterGain = audioContext.createGain();
      masterGain.gain.value = 1.0;
      masterGain.connect(audioContext.destination);

      musicGain = audioContext.createGain();
      musicGain.gain.value = 0.75;
      musicGain.connect(masterGain);
    }

    if (audioContext.state === "suspended") audioContext.resume();
    return true;
  }

  function playTone(
    frequency,
    duration = 0.16,
    wave = "sine",
    volume = 0.1,
    output = masterGain,
    delay = 0
  ) {
    if (!initAudio()) return;

    const oscillator = audioContext.createOscillator();
    const envelope = audioContext.createGain();
    const now = audioContext.currentTime + delay;
    const safeVolume = Math.max(volume, 0.0001);

    oscillator.type = wave;
    oscillator.frequency.setValueAtTime(frequency, now);

    envelope.gain.setValueAtTime(0.0001, now);
    envelope.gain.exponentialRampToValueAtTime(safeVolume, now + 0.012);
    envelope.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    oscillator.connect(envelope);
    envelope.connect(output || masterGain);
    oscillator.start(now);
    oscillator.stop(now + duration + 0.025);
  }

  function playCorrectSound() {
    if (!initAudio()) return;

    // Bright, quick ascending "correct" jingle
    playTone(523.25, 0.13, "triangle", 0.13, masterGain, 0);
    playTone(659.25, 0.13, "triangle", 0.13, masterGain, 0.085);
    playTone(783.99, 0.18, "triangle", 0.14, masterGain, 0.17);
    playTone(1046.5, 0.24, "sine", 0.10, masterGain, 0.25);
  }

  function playWrongSound() {
    if (!initAudio()) return;

    // Short, friendly descending buzzer — noticeable but not harsh
    playTone(311.13, 0.16, "square", 0.055, masterGain, 0);
    playTone(233.08, 0.22, "triangle", 0.095, masterGain, 0.09);
  }

  function playRevealSound() {
    if (!initAudio()) return;

    // Brief descending reveal cue
    [392, 329.63, 261.63].forEach((frequency, index) => {
      playTone(frequency, 0.19, "triangle", 0.075, masterGain, index * 0.11);
    });
    playTone(196, 0.28, "sine", 0.055, masterGain, 0.34);
  }

  function playCountdownSound() {
    if (!initAudio()) return;
    // Subtle tick during the final 10 seconds; stronger at 3, 2, 1
    const urgent = timeLeft <= 3;
    playTone(
      urgent ? 880 : 659.25,
      urgent ? 0.11 : 0.07,
      urgent ? "square" : "sine",
      urgent ? 0.075 : 0.035
    );
  }

  function startBackgroundMusic() {
    if (!musicEnabled || !initAudio() || musicTimer) return;

    // Original upbeat 8-step synth loop, not a copy of any existing game theme
    const melody = [
      523.25, 659.25, 783.99, 659.25,
      587.33, 698.46, 880, 698.46,
      523.25, 659.25, 783.99, 1046.5,
      880, 783.99, 659.25, 587.33
    ];

    const bass = [130.81, 146.83, 110, 123.47];
    const chords = [
      [523.25, 659.25, 783.99],
      [587.33, 698.46, 880],
      [493.88, 587.33, 739.99],
      [523.25, 659.25, 783.99]
    ];

    musicStep = 0;

    musicTimer = setInterval(() => {
      if (!gameStarted || gameFinished || !musicEnabled) return;

      const step = musicStep % melody.length;
      const chord = chords[Math.floor(musicStep / 4) % chords.length];

      // Main melody
      playTone(melody[step], 0.22, "triangle", 0.052, musicGain);

      // Soft chord accents on the first beat of each bar
      if (step % 4 === 0) {
        chord.forEach((frequency, index) => {
          playTone(frequency, 0.34, "sine", 0.018, musicGain, index * 0.018);
        });
        playTone(bass[Math.floor(musicStep / 4) % bass.length], 0.38, "triangle", 0.055, musicGain);
      }

      // Light off-beat pulse to give the loop more energy
      if (step % 2 === 1) {
        playTone(melody[step] / 2, 0.10, "sine", 0.025, musicGain);
      }

      musicStep++;
    }, 300);
  }

  function stopBackgroundMusic() {
    if (musicTimer) clearInterval(musicTimer);
    musicTimer = null;
  }

  const musicToggle = document.createElement("button");
  musicToggle.type = "button";
  musicToggle.className = "challenge-music-button";
  musicToggle.textContent = "♫ เพลง: เปิด";
  musicToggle.setAttribute("aria-pressed", "true");

  // ปุ่มเพลง: บังคับเฉพาะสีพื้นหลังและฟอนต์ ไม่แตะปุ่มอื่น
  musicToggle.style.cssText =
    "display:block;margin:10px auto;padding:9px 16px;border:1px solid #D8CDBA;border-radius:10px;background-color:#F3F0E6;color:#34352F;font-family:'Prompt',sans-serif;font-size:inherit;font-weight:inherit;line-height:inherit;cursor:pointer;";
  musicToggle.style.setProperty("font-family", "'Prompt', sans-serif", "important");
  musicToggle.style.setProperty("background-color", "#F3F0E6", "important");

  newGameButton.insertAdjacentElement("afterend", musicToggle);

  musicToggle.addEventListener("click", () => {
    musicEnabled = !musicEnabled;
    musicToggle.textContent = musicEnabled ? "♫ เพลง: เปิด" : "♫ เพลง: ปิด";
    musicToggle.setAttribute("aria-pressed", String(musicEnabled));

    if (musicEnabled) {
      initAudio();
      if (gameStarted && !gameFinished) startBackgroundMusic();
    } else {
      stopBackgroundMusic();
     
    }
  });

  /* ---------- สร้างตารางธาตุ ---------- */

  function createPeriodicTable() {
    table.innerHTML = "";

    const oldGroups = [
      "IA","IIA","IIIB","IVB","VB","VIB",
      "VIIB","VIIIB","VIIIB","VIIIB",
      "IB","IIB","IIIA","IVA","VA","VIA","VIIA","VIIIA"
    ];

    for (let group = 1; group <= 18; group++) {
      const label = document.createElement("div");
      label.className = "group-number";
      label.style.gridColumn = group;
      label.style.gridRow = 1;
      label.textContent = group;
      table.appendChild(label);
    }

    oldGroups.forEach((name, index) => {
      const label = document.createElement("div");
      label.className = "old-group-number";
      label.style.gridColumn = index + 1;
      label.style.gridRow = 2;
      label.textContent = name;
      table.appendChild(label);
    });

    elements.forEach(element => {
      const cell = document.createElement("div");
      cell.className = `element-cell ${element.category}`;
      cell.style.gridRow = element.row + 2;
      cell.style.gridColumn = element.col;
      cell.dataset.symbol = element.symbol;

      cell.innerHTML = `
        <span class="atomic-number">${element.number}</span>
        <span class="symbol">${element.symbol}</span>
        <span class="element-name">${element.th}</span>
      `;

        table.appendChild(cell);
    });
  }

  /* ---------- การ์ดคะแนนแบบเดียวกับโหมดปกติ ---------- */

  function setupScoreOnlyPanel() {
    const scoreValue = $("score");
    if (!scoreValue) return;

    const scoreCard =
      scoreValue.closest(".score-card") ||
      scoreValue.closest(".stat-box") ||
      scoreValue.parentElement;

    if (!scoreCard) return;

    const statsPanel = scoreCard.parentElement;
    if (!statsPanel) return;

    statsPanel.classList.add("stats", "score-panel");
    scoreCard.classList.remove("stat-box");
    scoreCard.classList.add("score-card");

    const label = scoreCard.querySelector("span");
    if (label) label.textContent = "คะแนนรวม";

    // เหลือเฉพาะการ์ดคะแนนในแถวสถิติ
    Array.from(statsPanel.children).forEach(child => {
      if (child !== scoreCard) child.remove();
    });
  }

  function updateStats() {
    const opened = openedElements.size;
    const percentage = opened / elements.length * 100;

    if ($("score")) $("score").textContent = score;
    if ($("attempts")) $("attempts").textContent = attempts;
    if ($("correctCount")) $("correctCount").textContent = correctElements.length;
    if ($("opened")) $("opened").textContent = opened;

    if ($("tableCount")) $("tableCount").textContent = `${opened} / 118`;
    if ($("progressText")) $("progressText").textContent = `${opened} / 118 ธาตุ`;
    if ($("progressBar")) $("progressBar").style.width = `${percentage}%`;
  }

  function openElement(element) {
    const cell = table.querySelector(`[data-symbol="${element.symbol}"]`);
    if (!cell) return;

    cell.classList.add("opened");
    openedElements.add(element.symbol);
    updateStats();
  }

  /* ---------- ตัวจับเวลา ---------- */

  function updateTimerDisplay() {
    const percent = Math.max(0, timeLeft / GAME_SECONDS * 100);

    timerText.textContent = `${timeLeft} วินาที`;
    timerBar.style.width = `${percent}%`;
    timerTrack.setAttribute("aria-valuenow", String(timeLeft));

    timerBar.classList.toggle("warning", timeLeft <= 30 && timeLeft > 10);
    timerBar.classList.toggle("danger", timeLeft <= 10);
  }

  function startTimer() {
    clearInterval(timerInterval);
    timeLeft = GAME_SECONDS;
    updateTimerDisplay();

    timerInterval = setInterval(() => {
      if (!gameStarted || gameFinished) return;

      timeLeft = Math.max(0, timeLeft - 1);
      updateTimerDisplay();

      if (timeLeft <= 10 && timeLeft > 0) playCountdownSound();

      if (timeLeft === 0) {
  playTone(880, 2.2, "sine", 0.28);
  finishGame("หมดเวลาแล้ว!");
}
    }, 1000);
  }

  /* ---------- แสดงคำถามถัดไป ---------- */

  function showNextQuestion() {
    if (gameFinished) return;

    if (questionPool.length === 0) {
      finishGame("ตอบครบทั้ง 118 ธาตุแล้ว!");
      return;
    }

    currentElement = questionPool.pop();
    questionCount++;
    mistakes = 0;

    $("mistakes").textContent = mistakes;

    questionNumber.textContent =
      `ELEMENT ${String(questionCount).padStart(3, "0")}`;

    elementNameTh.textContent = currentElement.th;
    elementNameEn.textContent =
      `${currentElement.en} · เลขอะตอม ${currentElement.number}`;

    const latin = latinNames[currentElement.symbol];
    elementNameLatin.hidden = !latin;
    elementNameLatin.textContent = latin ? `ชื่อละติน: ${latin}` : "";

    input.value = "";
    input.disabled = false;
    submitButton.disabled = false;

    message.textContent = `ตอบถูกได้รับ ${getPoints(currentElement)} คะแนน`;
    message.style.color = "#85857C";

    waitingForNext = false;
    input.focus();
  }

  /* ---------- เริ่มเกม ---------- */

  function startGame() {
    clearInterval(timerInterval);
    clearTimeout(nextTimer);

    questionPool = shuffleArray(elements);
    currentElement = null;
    openedElements = new Set();
    correctElements = [];
    missedElements = [];

    attempts = 0;
    score = 0;
    questionCount = 0;
    mistakes = 0;

    gameStarted = true;
    gameFinished = false;
    waitingForNext = false;

    initAudio();
    startBackgroundMusic();

    resultPanel.hidden = true;
    setupScoreOnlyPanel();
    createPeriodicTable();
    updateStats();

    status.textContent = "● กำลังเล่น";
    input.disabled = false;
    submitButton.disabled = false;

    startTimer();
    showNextQuestion();
  }

  /* ---------- ผิดครบ 3 ครั้ง: เฉลยและข้าม ---------- */

  function skipCurrent(reason = `ตอบผิดครบ ${MAX_MISTAKES} ครั้ง`) {
    if (!currentElement || gameFinished || waitingForNext) return;

    const element = currentElement;
    waitingForNext = true;

    if (!missedElements.some(item => item.symbol === element.symbol)) {
      missedElements.push({ ...element, reason });
    }

    openElement(element);

    message.innerHTML = `
      <div class="answer-reveal">
        <div class="answer-label">เฉลยคำตอบ</div>
        <div class="answer-symbol">${element.symbol}</div>
        <div class="answer-name">${element.th}</div>
        <div class="answer-english">${element.en}</div>
        <div class="answer-number">เลขอะตอม ${element.number}</div>
      </div>
    `;

    message.style.color = "#34352F";
    input.disabled = true;
    submitButton.disabled = true;

    clearTimeout(nextTimer);

    nextTimer = setTimeout(() => {
      if (gameFinished) return;

      if (timeLeft <= 0) {
        finishGame("หมดเวลาแล้ว!");
        return;
      }

      showNextQuestion();
    }, 1800);

    updateStats();
  }

  /* ---------- ตรวจคำตอบ ---------- */

  function checkAnswer(event) {
    event.preventDefault();

    if (!gameStarted || gameFinished || waitingForNext || !currentElement) {
      return;
    }

    const answer = input.value.trim();

    if (!answer) {
      message.textContent = "กรุณาพิมพ์สัญลักษณ์ธาตุก่อนนะ";
      message.style.color = "#C47B55";
      input.focus();
      return;
    }

    attempts++;

    // ต้องพิมพ์ตัวพิมพ์ใหญ่–เล็กให้ตรงตามสัญลักษณ์
    if (answer === currentElement.symbol) {
      playCorrectSound();

      const earned = getPoints(currentElement);
      score += earned;

      correctElements.push({ ...currentElement, points: earned });

      openElement(currentElement);

      message.textContent =
        `✓ ถูกต้อง! ${currentElement.symbol} · +${earned} คะแนน`;

      message.style.color = "#4C9870";

      input.disabled = true;
      submitButton.disabled = true;
      waitingForNext = true;

      // ตอบถูกไม่แสดง popup เฉลย
      clearTimeout(nextTimer);

      nextTimer = setTimeout(() => {
        if (!gameFinished) showNextQuestion();
      }, 650);
    } else {
      mistakes++;
      $("mistakes").textContent = mistakes;

      if (mistakes >= MAX_MISTAKES) {
        playRevealSound();
      } else {
        playWrongSound();
      }

      message.textContent =
        `ยังไม่ถูกนะ! ตรวจตัวพิมพ์ใหญ่–เล็กด้วย (ผิด ${mistakes} / ${MAX_MISTAKES} ครั้ง)`;

      message.style.color = "#C56F62";
      input.select();

      if (mistakes >= MAX_MISTAKES) {
        skipCurrent();
      } else {
        input.focus();
      }
    }

    updateStats();
  }

  /* ---------- แสดงรายการผลเกม ---------- */

  function renderList(id, items, correct) {
    const container = $(id);
    container.innerHTML = "";

    if (!items.length) {
      container.textContent = "ไม่มีรายการ";
      return;
    }

    items.forEach(element => {
      const chip = document.createElement("span");
      chip.className = "result-chip";

      const strong = document.createElement("strong");
      strong.textContent = element.symbol;
      chip.appendChild(strong);

      chip.appendChild(document.createTextNode(
        correct
          ? `${element.th} · +${element.points} คะแนน`
          : `${element.th} · ${element.reason}`
      ));

      container.appendChild(chip);
    });
  }

  /* ---------- จบเกม ---------- */

  function finishGame(reason = "จบเกมแล้ว!") {
    if (gameFinished) return;

    gameFinished = true;
    gameStarted = false;
    waitingForNext = false;

    clearInterval(timerInterval);
    clearTimeout(nextTimer);
    stopBackgroundMusic();

    if (
      currentElement &&
      !correctElements.some(item => item.symbol === currentElement.symbol) &&
      !missedElements.some(item => item.symbol === currentElement.symbol)
    ) {
      missedElements.push({
        ...currentElement,
        reason: "หมดเวลาก่อนตอบ"
      });
    }

    currentElement = null;

    questionNumber.textContent = "GAME OVER";
    elementNameTh.textContent = "จบเกมแล้ว!";
    elementNameEn.textContent = reason;
    elementNameLatin.hidden = true;

    input.value = "";
    input.disabled = true;
    submitButton.disabled = true;

    status.textContent = "● จบเกมแล้ว";

    message.textContent =
      `คุณได้ ${score} คะแนน จากธาตุที่ตอบถูก ${correctElements.length} ธาตุ`;

    message.style.color = "#4C9870";

    $("resultSummary").textContent = reason;
    $("finalScore").textContent = score;
    $("finalCorrect").textContent = correctElements.length;
    $("finalQuestions").textContent = questionCount;

    renderList("correctList", correctElements, true);
    renderList("missedList", missedElements, false);

    resultPanel.hidden = false;
    updateStats();
  }

  /* ---------- กล่องยืนยัน ---------- */

  function confirmAction(text, onYes) {
    const overlay = document.createElement("div");

    overlay.style.cssText = `
      position:fixed;
      inset:0;
      display:flex;
      align-items:center;
      justify-content:center;
      padding:20px;
      background:rgba(52,53,47,.45);
      z-index:9999;
    `;

    const box = document.createElement("div");

    box.style.cssText = `
      width:100%;
      max-width:360px;
      padding:25px;
      border:1px solid #E8E3D7;
      border-radius:18px;
      background:#F3F0E6;
      text-align:center;
      font-family:inherit;
    `;

    const p = document.createElement("p");
    p.textContent = text;
    p.style.cssText = "margin:0 0 20px;font-weight:600;line-height:1.6;";

    const cancel = document.createElement("button");
    cancel.textContent = "ยกเลิก";

    const yes = document.createElement("button");
    yes.textContent = "ตกลง";

    [cancel, yes].forEach(button => {
      button.style.cssText = `
        padding:9px 18px;
        margin:0 5px;
        border-radius:9px;
        font:inherit;
        cursor:pointer;
      `;
    });

    cancel.style.background = "#fff";
    cancel.style.border = "1px solid #D8CDBA";

    yes.style.background = "#34352F";
    yes.style.color = "#fff";
    yes.style.border = "0";

    cancel.onclick = () => overlay.remove();

    yes.onclick = () => {
      overlay.remove();
      onYes();
    };

    overlay.addEventListener("click", event => {
      if (event.target === overlay) overlay.remove();
    });

    box.append(p, cancel, yes);
    overlay.appendChild(box);
    document.body.appendChild(overlay);
  }

  /* ---------- เปิดเผยธาตุทั้งหมด ---------- */

  function revealAllElements() {
    confirmAction(
      "ต้องการเปิดเผยธาตุทั้งหมดและจบเกมใช่หรือไม่?",
      () => {
        elements.forEach(openElement);
        finishGame("คุณเลือกเปิดเผยธาตุทั้งหมด");
      }
    );
  }

  /* ---------- เชื่อมปุ่ม ---------- */

  form.addEventListener("submit", checkAnswer);
  newGameButton.addEventListener("click", startGame);
  $("playAgain").addEventListener("click", startGame);
  revealAllButton.addEventListener("click", revealAllElements);

  /* ---------- เริ่มต้นหน้า ---------- */

  setupScoreOnlyPanel();
  createPeriodicTable();
  updateStats();
  updateTimerDisplay();

  status.textContent = "● พร้อมเล่น";

})();
