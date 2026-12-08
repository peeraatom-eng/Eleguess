(() => {
  "use strict";

  /* =========================================
     1. ข้อมูลธาตุทั้ง 118 ธาตุ
     รูปแบบ:
     เลขอะตอม|สัญลักษณ์|อังกฤษ|ไทย|หมวด|แถว|คอลัมน์
  ========================================= */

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
38|Sr|Strontium|สตรอนเทียม|alkaline-earth|5|2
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

  /* =========================================
     2. ตรวจสอบข้อมูล
  ========================================= */

  if (elements.length !== 118) {
    console.error("ข้อมูลธาตุไม่ครบ 118 ธาตุ:", elements.length);
  }

  /* =========================================
     3. ELEMENTS LOOKUP
  ========================================= */

  const elementBySymbol = new Map(
    elements.map(element => [element.symbol.toLowerCase(), element])
  );

  // ชื่อภาษาละตินที่เป็นที่มาของสัญลักษณ์ธาตุ (เหมือนโหมด Challenge)
  const latinOrigins = {
    Na: "Natrium",
    K: "Kalium",
    Fe: "Ferrum",
    Cu: "Cuprum",
    Ag: "Argentum",
    Sn: "Stannum",
    Sb: "Stibium",
    Au: "Aurum",
    Hg: "Hydrargyrum",
    Pb: "Plumbum"
  };

  /* =========================================
     4. HTML ELEMENTS
  ========================================= */

  const table = document.getElementById("periodicTable");
  const form = document.getElementById("guessForm");
  const input = document.getElementById("guessInput");
  const submitButton = document.getElementById("submitGuess");
  const newGameButton = document.getElementById("newGame");

  // ใช้ปุ่มที่มีอยู่ใน HTML ก่อน ถ้ามีแล้วจะไม่สร้างซ้ำ
  const revealAllButton = document.getElementById("revealAll");

  function reuseOrCreateButton(label, id, insertAfter, matchText = label) {
    const matches = [...document.querySelectorAll("button")].filter(button =>
      button.textContent.trim() === matchText
    );

    const button = matches.shift() || document.createElement("button");
    matches.forEach(duplicate => duplicate.remove());

    button.id = id;
    button.type = "button";
    button.textContent = label;
    button.classList.add("normal-action-button");

    if (!button.isConnected) {
      insertAfter.insertAdjacentElement("afterend", button);
    }
    return button;
  }

  const endGameButton = reuseOrCreateButton(
    "สิ้นสุดเกม", "endGameButton", revealAllButton
  );

  const revealCurrentButton = reuseOrCreateButton(
    "เฉลยข้อนี้", "revealCurrentButton", newGameButton
  );

  // แผงสรุปผล จะเปิดเมื่อเกมจบ
  const totalSummaryPanel = document.createElement("section");
  totalSummaryPanel.hidden = true;
  totalSummaryPanel.className = "result-panel";
  table.closest(".play-layout").insertAdjacentElement("afterend", totalSummaryPanel);

  const questionNumber = document.getElementById("questionNumber");
  const elementNameTh = document.getElementById("elementNameTh");
  const elementNameEn = document.getElementById("elementNameEn");

  // แสดงที่มาภาษาละตินใต้ชื่อธาตุไทย โดยไม่ต้องแก้ HTML เดิม
  const latinOriginDisplay = document.createElement("div");
  latinOriginDisplay.id = "latinOrigin";
  latinOriginDisplay.className = "latin-origin";
  latinOriginDisplay.style.cssText =
    "margin-top:4px;font-family:inherit;font-size:14px;font-weight:500;font-style:italic;color:#A66A3F;line-height:1.5;";
  elementNameTh.insertAdjacentElement("afterend", latinOriginDisplay);
  latinOriginDisplay.hidden = true;

  const message = document.getElementById("message");
  const status = document.getElementById("status");

  const scoreDisplay = document.getElementById("score");

  // รวมสถิติด้านบนให้เหลือการ์ดคะแนนเพียงใบเดียว
  // ลบการ์ดเก่าออกจาก DOM แต่คงตัวแปรเกมและระบบคะแนนไว้
  const scoreCard = scoreDisplay?.closest(".stat-box");
  const statsContainer = scoreCard?.closest(".stats");

  if (statsContainer && scoreCard) {
    statsContainer.classList.add("score-panel");
    scoreCard.classList.add("score-card");

    statsContainer.querySelectorAll(".stat-box").forEach(card => {
      if (card !== scoreCard) card.remove();
    });
  }

  const tableCount = document.getElementById("tableCount");
  const progressText = document.getElementById("progressText");
  const progressBar = document.getElementById("progressBar");

  /* =========================================
     5. GAME STATE
  ========================================= */

  let questionPool = [];
  let currentElement = null;

  let openedElements = new Set();
  let correctElements = [];
  let revealedElements = [];
  let attempts = 0;
  let score = 0;
  let questionCount = 0;

  let gameStarted = false;
  let gameFinished = false;
  let waitingForNext = false;

  let nextQuestionTimer = null;


  /* =========================================
     5.5. SOUND & BACKGROUND MUSIC
     ใช้ Web Audio API ไม่ต้องแนบไฟล์เสียง
  ========================================= */

  let audioContext = null;
  let musicEnabled = true;
  let musicTimer = null;
  let musicStep = 0;

  function getAudioContext() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;

    if (!audioContext) {
      audioContext = new AudioContextClass();
    }

    if (audioContext.state === "suspended") {
      audioContext.resume();
    }

    return audioContext;
  }

  function playTone(frequency, duration = 0.16, type = "sine", volume = 0.045, delay = 0) {
    const ctx = getAudioContext();
    if (!ctx) return;

    const startAt = ctx.currentTime + delay;
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, startAt);

    gain.gain.setValueAtTime(0.0001, startAt);
    gain.gain.exponentialRampToValueAtTime(volume, startAt + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);

    oscillator.connect(gain);
    gain.connect(ctx.destination);

    oscillator.start(startAt);
    oscillator.stop(startAt + duration + 0.03);
  }

  function playCorrectSound() {
    // เสียงตอบถูก: โน้ตไล่สูงแบบสดใส
    playTone(659.25, 0.12, "sine", 0.105);
    playTone(783.99, 0.12, "sine", 0.10, 0.09);
    playTone(1046.5, 0.22, "sine", 0.09, 0.18);
  }

  function playWrongSound() {
    // เสียงตอบผิด: ไล่ต่ำเป็นจังหวะเตือน
    playTone(293.66, 0.14, "triangle", 0.085);
    playTone(220, 0.16, "triangle", 0.08, 0.10);
    playTone(164.81, 0.22, "triangle", 0.075, 0.21);
  }

  function playRevealSound() {
    // เสียงเฉลย: วลีโน้ตไล่ลง
    playTone(783.99, 0.16, "sine", 0.09);
    playTone(659.25, 0.16, "sine", 0.09, 0.12);
    playTone(523.25, 0.26, "sine", 0.09, 0.24);
  }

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

  function playMusicStep() {
    if (!musicEnabled || !gameStarted || gameFinished) {
      stopBackgroundMusic();
      return;
    }

    const step = musicStep % melody.length;
    const chord = chords[Math.floor(musicStep / 4) % chords.length];

    playTone(melody[step], 0.22, "triangle", 0.058);

    if (step % 4 === 0) {
      chord.forEach((frequency, index) => {
        playTone(frequency, 0.34, "sine", 0.021, index * 0.018);
      });

      playTone(
        bass[Math.floor(musicStep / 4) % bass.length],
        0.38,
        "triangle",
        0.062
      );
    }

    if (step % 2 === 1) {
      playTone(melody[step] / 2, 0.10, "sine", 0.028);
    }

    musicStep++;
    musicTimer = setTimeout(playMusicStep, 300);
  }

  function startBackgroundMusic() {
    if (!musicEnabled || !gameStarted || gameFinished) return;
    if (musicTimer) clearTimeout(musicTimer);

    getAudioContext();
    musicStep = 0;
    playMusicStep();
  }

  function stopBackgroundMusic() {
    if (musicTimer) {
      clearTimeout(musicTimer);
      musicTimer = null;
    }
  }


  // ถ้ามีปุ่มเพลงใน HTML อยู่แล้ว ให้ใช้ปุ่มนั้นแทนการ clone เพิ่ม
  const existingMusicButtons = [...document.querySelectorAll("button")]
    .filter(button => /^♫?\s*เพลง:\s*(เปิด|ปิด)$/.test(button.textContent.trim()));
  const musicButton = existingMusicButtons.shift() || newGameButton.cloneNode(false);
  existingMusicButtons.forEach(button => button.remove());

  musicButton.removeAttribute("id");
  musicButton.type = "button";
  musicButton.textContent = musicEnabled ? "♫ เพลง: เปิด" : "♫ เพลง: ปิด";
  musicButton.setAttribute("aria-pressed", String(musicEnabled));
  musicButton.disabled = false;
  musicButton.style.setProperty("background", "#F3F0E6", "important");
  musicButton.style.color = "#34352F";
  musicButton.style.marginLeft = "8px";

  if (!musicButton.isConnected) {
    newGameButton.insertAdjacentElement("afterend", musicButton);
  }

  musicButton.addEventListener("click", () => {
    musicEnabled = !musicEnabled;
    musicButton.textContent = musicEnabled ? "♫ เพลง: เปิด" : "♫ เพลง: ปิด";
    musicButton.setAttribute("aria-pressed", String(musicEnabled));

    if (musicEnabled) {

      startBackgroundMusic();
    } else {
      stopBackgroundMusic();
    }
  });


  /* =========================================
     6. CREATE PERIODIC TABLE
  ========================================= */

  function createPeriodicTable() {
    table.innerHTML = "";

    // เลขหมู่แบบเก่า (Roman Group Notation)
    const oldGroupNumbers = [
      "IA", "IIA", "IIIB", "IVB", "VB", "VIB",
      "VIIB", "VIIIB", "VIIIB", "VIIIB",
      "IB", "IIB", "IIIA", "IVA", "VA",
      "VIA", "VIIA", "VIIIA"
    ];

    // แสดงเลขหมู่ปัจจุบัน 1–18
    for (let group = 1; group <= 18; group++) {
      const label = document.createElement("div");

      label.className = "group-number";
      label.style.gridColumn = group;
      label.style.gridRow = 1;
      label.textContent = group;

      table.appendChild(label);
    }

    // แสดงเลขหมู่แบบเก่าใต้เลข 1–18
    oldGroupNumbers.forEach((oldNumber, index) => {
      const label = document.createElement("div");

      label.className = "old-group-number";
      label.style.gridColumn = index + 1;
      label.style.gridRow = 2;
      label.textContent = oldNumber;

      table.appendChild(label);
    });

    // สร้างช่องธาตุทั้ง 118 ธาตุ
    elements.forEach(element => {
      const cell = document.createElement("div");

      cell.className = `element-cell ${element.category}`;

      // เลื่อนช่องธาตุลง 2 แถว
      cell.style.gridRow = element.row + 2;
      cell.style.gridColumn = element.col;

      cell.dataset.symbol = element.symbol;

      cell.innerHTML = `
        <span class="atomic-number">${element.number}</span>
        <span class="symbol">${element.symbol}</span>
        <span class="element-name">${element.en}</span>
      `;

      table.appendChild(cell);
    });
  }

  /* =========================================
     7. UPDATE STATISTICS
  ========================================= */

  function updateStats() {
    const opened = openedElements.size;
    const percentage = (opened / 118) * 100;

    scoreDisplay.textContent = score;

    tableCount.textContent = `${opened} / 118`;
    progressText.textContent = `${opened} / 118 ธาตุ`;
    progressBar.style.width = `${percentage}%`;
  }

  /* =========================================
     8. OPEN ELEMENT CELL
  ========================================= */

  function openElement(element) {
    const cell = table.querySelector(
      `[data-symbol="${element.symbol}"]`
    );

    if (!cell) return;

    cell.classList.add("opened");
    openedElements.add(element.symbol);

    updateStats();
  }

  /* =========================================
     9. REVEAL ALL ELEMENTS
     CUSTOM CONFIRMATION
  ========================================= */

  function revealAllElements() {
    const overlay = document.createElement("div");

    overlay.style.cssText = `
      position: fixed;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      background: rgba(52, 53, 47, 0.45);
      z-index: 9999;
    `;

    const dialog = document.createElement("div");

    dialog.style.cssText = `
      width: 100%;
      max-width: 360px;
      box-sizing: border-box;
      padding: 28px;
      border: 1px solid #E8E3D7;
      border-radius: 18px;
      background: #F3F0E6;
      box-shadow: 0 12px 35px rgba(0, 0, 0, 0.16);
      text-align: center;
      font-family: inherit;
    `;

    const title = document.createElement("h3");

    title.textContent =
      "ต้องการเปิดเผยธาตุทั้งหมดใช่หรือไม่?";

    title.style.cssText = `
      margin: 0 0 24px;
      color: #34352F;
      font-size: 17px;
      font-weight: 600;
      line-height: 1.6;
    `;

    const cancelButton = document.createElement("button");

    cancelButton.type = "button";
    cancelButton.textContent = "ยกเลิก";

    cancelButton.style.cssText = `
      padding: 10px 20px;
      margin: 0 5px;
      border: 1px solid #D8CDBA;
      border-radius: 9px;
      background: #FFFFFF;
      color: #34352F;
      font: inherit;
      cursor: pointer;
    `;

    const confirmButton = document.createElement("button");

    confirmButton.type = "button";
    confirmButton.textContent = "ตกลง";

    confirmButton.style.cssText = `
      padding: 10px 20px;
      margin: 0 5px;
      border: 1px solid #34352F;
      border-radius: 9px;
      background: #34352F;
      color: #FFFFFF;
      font: inherit;
      cursor: pointer;
    `;

    dialog.append(title, cancelButton, confirmButton);
    overlay.appendChild(dialog);
    document.body.appendChild(overlay);

    // ยกเลิก
    cancelButton.addEventListener("click", () => {
      overlay.remove();
    });

    // คลิกพื้นหลังเพื่อปิด
    overlay.addEventListener("click", event => {
      if (event.target === overlay) {
        overlay.remove();
      }
    });

    // ยืนยันเปิดธาตุทั้งหมด
    confirmButton.addEventListener("click", () => {
      overlay.remove();

      playRevealSound();
      stopBackgroundMusic();
      clearTimeout(nextQuestionTimer);

      elements.forEach(element => {
        if (!correctElements.some(item => item.symbol === element.symbol) &&
            !revealedElements.some(item => item.symbol === element.symbol)) {
          revealedElements.push({ ...element });
        }
        openElement(element);
      });

      // เปิดทั้งหมดให้จบเกมเหมือนเดิม แต่ไม่แสดง TOTAL SUMMARY
      finishGame(false);

      message.textContent =
        "เปิดเผยธาตุทั้งหมดแล้ว! สามารถศึกษาตารางธาตุได้เลย";
    });
  }

  /* =========================================
     10. RANDOM QUESTION
  ========================================= */

  function shuffleArray(array) {
    const result = [...array];

    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));

      [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
  }

  function showNextQuestion() {
    if (questionPool.length === 0) {
      finishGame();
      return;
    }

    currentElement = questionPool.pop();
    questionCount++;

    questionNumber.textContent =
      `ELEMENT ${String(questionCount).padStart(3, "0")}`;

    elementNameTh.textContent = currentElement.th;

    const latinName = latinOrigins[currentElement.symbol];
    latinOriginDisplay.textContent = latinName
      ? `ชื่อละติน: ${latinName}`
      : "";
    latinOriginDisplay.hidden = !latinName;

    elementNameEn.textContent =
      `${currentElement.en} | เลขอะตอม ${currentElement.number}`;

    input.value = "";
    input.disabled = false;
    submitButton.disabled = false;
    revealCurrentButton.disabled = false;

    message.textContent = "พิมพ์สัญลักษณ์ของธาตุนี้ได้เลย";
    message.style.color = "#85857C";

    waitingForNext = false;
    input.focus();
  }

  /* =========================================
     11. START NEW GAME
  ========================================= */

  function startGame() {
    clearTimeout(nextQuestionTimer);

    questionPool = shuffleArray(elements);

    currentElement = null;
    openedElements = new Set();
    correctElements = [];
    revealedElements = [];
    totalSummaryPanel.hidden = true;
    totalSummaryPanel.innerHTML = "";

    attempts = 0;
    score = 0;
    questionCount = 0;

    gameStarted = true;
    gameFinished = false;
    waitingForNext = false;

    createPeriodicTable();
    updateStats();

    status.textContent = "● กำลังเล่น";

    startBackgroundMusic();
    showNextQuestion();
  }

    /* =========================================
     12. CHECK ANSWER
     ตรวจสอบตัวพิมพ์ใหญ่–เล็กแบบตรงตัว
  ========================================= */

  function checkAnswer(event) {
    event.preventDefault();

    if (!gameStarted || gameFinished || waitingForNext) {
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
    updateStats();

    const correctAnswer = currentElement.symbol;

    if (answer === correctAnswer) {
      playCorrectSound();
      score += 10;
      correctElements.push({ ...currentElement });

      openElement(currentElement);

      message.textContent =
        `✓ ถูกต้อง! ${currentElement.symbol} คือ ${currentElement.en}`;

      message.style.color = "#4C9870";

      input.disabled = true;
      submitButton.disabled = true;
      revealCurrentButton.disabled = true;

      waitingForNext = true;

      updateStats();

      if (questionPool.length === 0) {
        nextQuestionTimer = setTimeout(finishGame, 1200);
      } else {
        nextQuestionTimer = setTimeout(showNextQuestion, 1200);
      }

    } else {
      playWrongSound();
      message.textContent =
        "ยังไม่ถูกนะ! ตรวจสอบตัวพิมพ์ใหญ่–เล็กให้ตรงกับสัญลักษณ์ธาตุด้วย ลองอีกครั้ง!";

      message.style.color = "#C56F62";

      input.select();
      input.focus();
    }
  }

  /* =========================================
     13. REVEAL CURRENT ELEMENT
  ========================================= */

  function revealCurrentElement() {
    if (!gameStarted || gameFinished || waitingForNext || !currentElement) return;

    playRevealSound();
    const element = currentElement;
    revealedElements.push({ ...element });
    openElement(element);

    message.innerHTML = `
      <div class="answer-reveal" style="padding:12px;border:1px solid #E8E3D7;border-radius:12px;background:#FFF9EF;text-align:center;">
        <div style="font-size:12px;letter-spacing:1px;color:#85857C;">เฉลยคำตอบ</div>
        <div style="font-size:32px;font-weight:700;margin:4px 0;">${element.symbol}</div>
        <div style="font-weight:600;">${element.th}</div>
        <div style="font-size:13px;color:#85857C;">${element.en} · เลขอะตอม ${element.number}</div>
      </div>
    `;
    message.style.color = "#34352F";

    input.disabled = true;
    submitButton.disabled = true;
    revealCurrentButton.disabled = true;
    waitingForNext = true;

    updateStats();
    clearTimeout(nextQuestionTimer);

    nextQuestionTimer = setTimeout(() => {
      if (gameFinished) return;
      if (questionPool.length === 0) {
        finishGame();
      } else {
        showNextQuestion();
      }
    }, 1400);
  }

  /* =========================================
     14. TOTAL SUMMARY
  ========================================= */

  function renderTotalSummary() {
    const revealedCount = revealedElements.length;
    const correctCount = correctElements.length;

    totalSummaryPanel.innerHTML = "";
    totalSummaryPanel.hidden = false;
    totalSummaryPanel.className = "result-panel";

    const heading = document.createElement("h2");
    heading.textContent = "สรุปผลเกม";
    totalSummaryPanel.appendChild(heading);

    const subtitle = document.createElement("p");
    subtitle.textContent = "เกมจบแล้ว";
    totalSummaryPanel.appendChild(subtitle);

    const stats = document.createElement("div");
    stats.className = "result-stats";

    // นับเฉพาะข้อที่จบแล้ว: ตอบถูก + กดเฉลย
    // ธาตุที่ยังไม่ได้ทายเมื่อยุติเกมจะไม่ถูกนับ
    const completedCount = correctCount + revealedCount;

    const summaryItems = [
      ["คะแนนรวม", `${score}`],
      ["ตอบถูก", `${correctCount} / 118`],
      ["กดเฉลย", `${revealedCount}`],
      ["จำนวนข้อ", `${completedCount}`]
    ];

    summaryItems.forEach(([label, value]) => {
      const card = document.createElement("div");

      const labelElement = document.createElement("span");
      labelElement.textContent = label;

      const valueElement = document.createElement("strong");
      valueElement.textContent = value;

      card.append(labelElement, valueElement);
      stats.appendChild(card);
    });

    totalSummaryPanel.appendChild(stats);

    function appendElementChipList(title, elements, emptyText, count) {
      const sectionHeading = document.createElement("h3");
      sectionHeading.textContent = `${title} (${count})`;
      totalSummaryPanel.appendChild(sectionHeading);

      const list = document.createElement("div");
      list.className = "result-list";

      if (elements.length) {
        elements.forEach(element => {
          const chip = document.createElement("span");
          chip.className = "result-chip";

          const symbol = document.createElement("strong");
          symbol.textContent = element.symbol;

          const name = document.createElement("span");
          name.textContent = `(${element.th})`;

          chip.append(symbol, name);
          list.appendChild(chip);
        });
      } else {
        const empty = document.createElement("p");
        empty.textContent = emptyText;
        empty.style.cssText = "margin:0;color:var(--muted);font-size:13px;";
        list.appendChild(empty);
      }

      totalSummaryPanel.appendChild(list);
    }

    // แสดงธาตุที่ตอบถูกก่อน แล้วจึงแสดงธาตุที่กดเฉลย
    appendElementChipList(
      "ธาตุที่ตอบถูก",
      correctElements,
      "ยังไม่มีธาตุที่ตอบถูก",
      correctCount
    );

    appendElementChipList(
      "ธาตุที่เฉลย",
      revealedElements,
      "ไม่มีธาตุที่กดเฉลย",
      revealedCount
    );
  }

  /* =========================================
     15. FINISH GAME
  ========================================= */

  function endGame() {
    if (!gameStarted || gameFinished) return;

    clearTimeout(nextQuestionTimer);
    nextQuestionTimer = null;

    // จบเกมทันทีโดยไม่เปิดธาตุที่ยังไม่ได้ทาย
    finishGame(true, true);
  }

  function finishGame(showSummary = true, endedByPlayer = false) {
    stopBackgroundMusic();
    gameFinished = true;
    gameStarted = false;
    waitingForNext = false;

    currentElement = null;
    latinOriginDisplay.hidden = true;

    questionNumber.textContent = "COMPLETED";
    elementNameTh.textContent = endedByPlayer
      ? "สิ้นสุดเกมแล้ว"
      : "ยอดเยี่ยมมาก!";
    elementNameEn.textContent = endedByPlayer
      ? "You ended the game."
      : "You completed all 118 elements!";

    input.value = "";
    input.disabled = true;
    submitButton.disabled = true;
    revealCurrentButton.disabled = true;

    status.textContent = "● จบเกมแล้ว";

    message.textContent = endedByPlayer
      ? `คุณสิ้นสุดเกมแล้ว ได้ ${score} คะแนน จากการตอบ ${attempts} ครั้ง`
      : `คุณเปิดตารางธาตุครบ 118 ธาตุแล้ว! ได้ ${score} คะแนน จากการตอบ ${attempts} ครั้ง`;

    message.style.color = "#4C9870";

    updateStats();

    if (showSummary) {
      renderTotalSummary();
    } else {
      totalSummaryPanel.hidden = true;
      totalSummaryPanel.innerHTML = "";
    }
  }

  /* =========================================
     16. EVENT LISTENERS
  ========================================= */

  form.addEventListener("submit", checkAnswer);

  revealCurrentButton.addEventListener("click", revealCurrentElement);

  newGameButton.addEventListener("click", startGame);

  revealAllButton.addEventListener(
    "click",
    revealAllElements
  );

  endGameButton.addEventListener("click", endGame);

  /* =========================================
     17. INITIAL DISPLAY
  ========================================= */

  createPeriodicTable();
  updateStats();

  status.textContent = "● พร้อมเล่น";

})();