/* ==========================================================================
   PHYSICAL EDUCATION 1 & 4 MASTERY — RAINBOW QUIZ ENGINE
   Zero-lag Confetti + Web Audio + 9-Unit Picker + 6 Interactive Question Types
   ========================================================================== */

(() => {
  "use strict";

  const BOYFRIEND_NAME = "Muhammad Reynard Fawwaz Nuriansyah";

  /* ==================== SOUND SYNTH (WEB AUDIO API) ==================== */
  class CandySound {
    constructor() {
      this.enabled = true;
      this.ctx = null;
    }
    ensure() {
      if (!this.enabled) return null;
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) this.ctx = new AC();
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }
    tone(freq, dur = 0.14, type = "triangle", vol = 0.13, delay = 0) {
      const ctx = this.ensure();
      if (!ctx) return;
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(vol, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    }
    tap() {
      this.tone(540, 0.06, "sine", 0.08);
    }
    correct(streak = 1) {
      const scale = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66];
      const base = scale[Math.min(streak - 1, scale.length - 1)];
      this.tone(base, 0.14, "triangle", 0.14, 0);
      this.tone(base * 1.25, 0.16, "triangle", 0.13, 0.07);
      this.tone(base * 1.5, 0.22, "sine", 0.12, 0.14);
    }
    wrong() {
      this.tone(240, 0.15, "sawtooth", 0.06, 0);
      this.tone(195, 0.22, "triangle", 0.08, 0.1);
    }
    hint() {
      this.tone(660, 0.1, "sine", 0.1, 0);
      this.tone(880, 0.16, "sine", 0.1, 0.08);
    }
    fanfare() {
      const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
      notes.forEach((n, i) => this.tone(n, 0.2, "triangle", 0.13, i * 0.08));
    }
  }

  /* ==================== LIGHTWEIGHT CONFETTI ENGINE ==================== */
  class ConfettiEngine {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.particles = [];
      this.running = false;
      this.colors = [
        "#06b6d4", "#10b981", "#ff2e93", "#fde047",
        "#3b82f6", "#8b5cf6", "#ff8c00", "#ffffff"
      ];
      this.resize();
      window.addEventListener("resize", () => this.resize());
    }
    resize() {
      this.canvas.width = window.innerWidth;
      this.canvas.height = window.innerHeight;
    }
    burst(count = 36, originX = window.innerWidth / 2, originY = window.innerHeight * 0.45) {
      const capped = Math.min(count, 50);
      for (let i = 0; i < capped; i++) {
        if (this.particles.length >= 100) break;
        const angle = Math.random() * Math.PI * 2;
        const speed = 4 + Math.random() * 10;
        this.particles.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 3.5,
          size: 6 + Math.random() * 7,
          color: this.colors[Math.floor(Math.random() * this.colors.length)],
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.25,
          life: 1,
          decay: 0.016 + Math.random() * 0.012
        });
      }
      if (!this.running) {
        this.running = true;
        this.loop();
      }
    }
    fireworks() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      this.burst(40, w * 0.3, h * 0.32);
      setTimeout(() => this.burst(40, w * 0.7, h * 0.3), 240);
    }
    loop() {
      const { ctx, canvas } = this;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const next = [];
      for (let i = 0; i < this.particles.length; i++) {
        const p = this.particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.28;
        p.vx *= 0.99;
        p.rot += p.vrot;
        p.life -= p.decay;
        if (p.life <= 0) continue;

        next.push(p);
        ctx.save();
        ctx.globalAlpha = p.life;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
        ctx.restore();
      }
      this.particles = next;
      if (this.particles.length > 0) {
        requestAnimationFrame(() => this.loop());
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        this.running = false;
      }
    }
  }

  /* ==================== HELPERS ==================== */
  const $ = (id) => document.getElementById(id);
  const shuffle = (arr) => {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };
  const pickRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

  const sound = new CandySound();
  const fx = new ConfettiEngine($("fx-canvas"));

  /* ==================== LIGHTWEIGHT FLOATING STICKERS ==================== */
  function spawnBackgroundStickers() {
    const container = $("floating-stickers");
    const icons = ["🏊", "💪", "🥗", "🏕️", "❤️", "⚡", "💧", "🏅", "✨", "💖"];
    container.innerHTML = "";
    for (let i = 0; i < icons.length; i++) {
      const el = document.createElement("span");
      el.className = "sticker";
      el.textContent = icons[i];
      el.style.left = `${(i * 9.5 + 3) % 94}%`;
      el.style.setProperty("--sz", `${1.4 + (i % 3) * 0.4}rem`);
      el.style.setProperty("--dur", `${18 + (i % 4) * 4}s`);
      el.style.setProperty("--delay", `${-(i * 2.3)}s`);
      container.appendChild(el);
    }
  }

  /* ==================== RENDER VISIBLE ALL-UNITS PICKER CARDS ==================== */
  function getAllQuestionsForLesson(lessonKey) {
    const main = window.QUESTIONS.filter(q => q.lessonKey === lessonKey);
    const appQs = (window.APPLICATION_QUESTIONS || []).filter(q => q.lessonKey === lessonKey);
    const nightmare = window.NIGHTMARE_QUESTIONS.filter(q => q.lessonKey === lessonKey);
    const seen = new Set();
    return [...main, ...appQs, ...nightmare]
      .filter(q => {
        if (seen.has(q.id)) return false;
        seen.add(q.id);
        return true;
      })
      .sort((a, b) => a.stage - b.stage || a.id - b.id);
  }

  function renderLessonCards() {
    const grid = $("lesson-cards-grid");
    grid.innerHTML = "";

    window.LESSONS.forEach(lesson => {
      const subset = getAllQuestionsForLesson(lesson.key);
      const count = subset.length;
      const card = document.createElement("div");
      card.className = "lesson-pick-card";
      card.innerHTML = `
        <div class="lesson-pick-top">
          <div class="lesson-pick-ico" style="background: ${lesson.color}">${lesson.emoji}</div>
          <div>
            <div class="lesson-pick-code" style="color: ${lesson.color}">${lesson.code} • ${lesson.pages}</div>
            <div class="lesson-pick-title">${lesson.title}</div>
          </div>
        </div>
        <div class="lesson-pick-actions">
          <button type="button" class="lp-btn lp-play" style="background: ${lesson.color}">▶ Quiz (${count} Qs)</button>
          <button type="button" class="lp-btn lp-read">📖 Full Info</button>
        </div>
      `;

      card.querySelector(".lp-play").addEventListener("click", () => {
        startQuiz("lesson", subset, `${lesson.code}: ${lesson.title}`);
      });

      card.querySelector(".lp-read").addEventListener("click", () => {
        openNotes(lesson.key);
      });

      grid.appendChild(card);
    });
  }

  /* ==================== POPUP + TOAST ==================== */
  function spawnFloatingPop(text, x = window.innerWidth / 2, y = window.innerHeight * 0.4) {
    const el = document.createElement("div");
    el.className = "float-pop";
    el.textContent = text;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    $("popups-layer").appendChild(el);
    setTimeout(() => el.remove(), 1000);
  }

  let toastTimer = null;
  function showToast(msg) {
    const t = $("toast");
    t.textContent = msg;
    t.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.add("hidden"), 2500);
  }

  /* ==================== GAME STATE ==================== */
  const state = {
    playerName: "Love",
    mode: "full", // 'full' | 'sprint' | 'application' | 'lesson' | 'nightmare' | 'retry'
    modeTitle: "",
    queue: [],
    index: 0,
    score: 0,
    streak: 0,
    bestStreak: 0,
    hintsLeft: 5,
    hintUsedOnCurrent: false,
    answered: false,
    isRedoing: false,
    repeatCountOnCurrent: 0,
    gradedIndices: new Set(),
    redeemedIds: new Set(),
    correctCount: 0,
    missedQuestions: [],
    stageStats: {}
  };

  function getDisplayName() {
    const raw = ($("player-name").value || "").trim();
    return raw || "Love";
  }

  function showScreen(name) {
    ["start", "quiz", "stage", "results"].forEach(s => {
      $(`screen-${s}`).classList.toggle("active", s === name);
    });
    $("btn-home").classList.toggle("hidden", name === "start");
    window.scrollTo(0, 0);
  }

  function setStageTheme(stageId) {
    if (!stageId) {
      document.body.setAttribute("data-stage", "start");
    } else if (stageId === "nightmare") {
      document.body.setAttribute("data-stage", "nightmare");
    } else if (stageId === "application") {
      document.body.setAttribute("data-stage", "application");
    } else {
      document.body.setAttribute("data-stage", `stage-${stageId}`);
    }
  }

  function getStageObj(stageId) {
    return window.STAGES.find(s => s.id === stageId) || window.STAGES[0];
  }

  /* ==================== START QUIZ ==================== */
  function startQuiz(mode, customQueue = null, modeTitle = "") {
    sound.tap();
    state.playerName = getDisplayName();
    state.mode = mode;
    state.modeTitle = modeTitle;

    if (customQueue) {
      state.queue = customQueue.slice();
    } else if (mode === "application") {
      state.queue = (window.APPLICATION_QUESTIONS || []).slice();
    } else if (mode === "nightmare") {
      state.queue = window.NIGHTMARE_QUESTIONS.slice();
    } else if (mode === "sprint") {
      state.queue = window.QUESTIONS.filter(q => q.sprint);
    } else {
      state.queue = window.QUESTIONS.slice();
    }

    state.index = 0;
    state.score = 0;
    state.streak = 0;
    state.bestStreak = 0;
    state.hintsLeft = mode === "full" ? 5 : mode === "application" ? 4 : 3;
    state.isRedoing = false;
    state.repeatCountOnCurrent = 0;
    state.gradedIndices = new Set();
    state.redeemedIds = new Set();
    state.correctCount = 0;
    state.missedQuestions = [];
    state.stageStats = {};
    window.STAGES.forEach(s => {
      state.stageStats[s.id] = { total: 0, correct: 0 };
    });

    showScreen("quiz");
    fx.burst(30);
    renderQuestion();
  }

  /* ==================== HUD UPDATE ==================== */
  function updateHUD(q) {
    const st = getStageObj(q.stage);
    const isNightmare = state.mode === "nightmare";
    const isApp = state.mode === "application";
    setStageTheme(isNightmare ? "nightmare" : isApp ? "application" : q.stage);

    $("hud-stage-emoji").textContent = isNightmare ? "💀" : isApp ? "🧪" : st.emoji;
    $("hud-stage-code").textContent = isNightmare
      ? "NIGHTMARE • FINE PRINT"
      : isApp
        ? "APPLIED • MATH & DIAGNOSIS"
        : state.mode === "lesson"
          ? `${state.modeTitle.split(":")[0]} • ${st.difficulty}`
          : `${st.code} • ${st.difficulty}`;
    $("hud-stage-name").textContent = isNightmare ? "Detail Gauntlet" : isApp ? "Scenarios & Math" : st.name;

    $("hud-score").textContent = state.score;
    $("hud-streak").textContent = state.streak;
    $("hud-hints").textContent = state.hintsLeft;
    $("btn-hint").disabled = state.hintsLeft <= 0 || state.hintUsedOnCurrent || state.answered;

    const fever = state.streak >= 3;
    $("hud-streak-pill").classList.toggle("on-fire", fever);
    $("quiz-card").classList.toggle("fever-mode", fever);

    document.querySelectorAll("#stage-dots .s-dot").forEach(dot => {
      const sNum = Number(dot.dataset.s);
      dot.classList.toggle("done", sNum < q.stage);
      dot.classList.toggle("current", sNum === q.stage);
    });

    const pct = Math.round((state.index / state.queue.length) * 100);
    $("progress-fill").style.width = `${pct}%`;
    $("hud-q-counter").textContent = `Question ${state.index + 1} / ${state.queue.length}`;

    if (state.streak >= 5) {
      $("hud-fever-label").textContent = `🌈 ULTRA FEVER x3 XP!! (${state.streak} streak)`;
    } else if (state.streak >= 3) {
      $("hud-fever-label").textContent = `🔥 FEVER MODE x2 XP! (${state.streak} streak)`;
    } else {
      $("hud-fever-label").textContent = `${st.emoji} ${st.subtitle}`;
    }
  }

  /* ==================== RENDER QUESTION ==================== */
  function renderQuestion() {
    const q = state.queue[state.index];
    state.answered = false;
    state.hintUsedOnCurrent = false;

    const card = $("quiz-card");
    card.classList.remove("shake");

    updateHUD(q);

    $("q-lesson-badge").textContent = (state.mode === "nightmare" || state.mode === "application") ? q.lesson : `📘 ${q.lesson}`;
    const typeLabels = {
      mcq: "🎯 Multiple Choice",
      tf: "⚡ True or False",
      multi: "🔥 Multi-Select Combo",
      order: "🪜 Tap in Order",
      match: "🧩 Tap-to-Pair Match",
      input: "✍️ Type-It Recall"
    };
    $("q-type-badge").textContent = state.isRedoing
      ? `🔄 Repeat #${state.repeatCountOnCurrent} • ${typeLabels[q.type] || "Quiz"}`
      : (typeLabels[q.type] || "Quiz");
    $("q-prompt").innerHTML = q.prompt;

    $("hint-box").classList.add("hidden");
    $("feedback-box").classList.add("hidden");
    $("feedback-box").classList.remove("correct", "wrong");
    $("btn-redo").classList.add("hidden");
    $("btn-next").classList.remove("secondary-next");

    const zone = $("answer-zone");
    zone.innerHTML = "";

    if (q.type === "mcq") renderMCQ(q, zone);
    else if (q.type === "tf") renderTF(q, zone);
    else if (q.type === "multi") renderMulti(q, zone);
    else if (q.type === "order") renderOrder(q, zone);
    else if (q.type === "match") renderMatch(q, zone);
    else if (q.type === "input") renderInput(q, zone);
  }

  /* --- 6. Type-It Recall Input --- */
  function normalizeText(str) {
    return (str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function renderInput(q, zone) {
    const form = document.createElement("form");
    form.className = "recall-form";

    const inp = document.createElement("input");
    inp.type = "text";
    inp.className = "recall-input";
    inp.placeholder = q.placeholder || "Type your exact answer...";
    inp.autocomplete = "off";
    inp.spellcheck = false;

    const note = document.createElement("div");
    note.className = "recall-note";
    note.textContent = "💡 Capitalization doesn't matter! Type your answer and press Submit.";

    const submitBtn = document.createElement("button");
    submitBtn.type = "submit";
    submitBtn.className = "lock-btn";
    submitBtn.textContent = "✍️ Lock In My Answer!";
    submitBtn.disabled = true;

    inp.addEventListener("input", () => {
      submitBtn.disabled = inp.value.trim().length === 0;
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (state.answered) return;
      const typed = normalizeText(inp.value);
      if (!typed) return;

      const isRight = q.acceptedAnswers.some(ans => normalizeText(ans) === typed);
      inp.disabled = true;
      inp.classList.add(isRight ? "is-correct" : "is-wrong");
      if (!isRight) {
        note.innerHTML = `Correct answer: <strong>${q.displayAnswer}</strong> — tap <strong>Repeat This Question</strong> below to type it from memory!`;
      }
      submitBtn.classList.add("hidden");
      const rect = submitBtn.getBoundingClientRect();
      finishQuestion(isRight, q, rect.left + rect.width / 2, rect.top);
    });

    form.appendChild(inp);
    form.appendChild(note);
    form.appendChild(submitBtn);
    zone.appendChild(form);
    setTimeout(() => inp.focus(), 60);
  }

  /* --- 1. Multiple Choice (Shuffles every attempt & repeat for true recall!) --- */
  function renderMCQ(q, zone) {
    const letters = ["A", "B", "C", "D"];
    const shuffledOptions = shuffle(
      q.options.map((opt, origIdx) => ({ text: opt, isCorrect: origIdx === q.answer }))
    );

    shuffledOptions.forEach((item, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `mcq-btn color-${idx % 4}`;
      btn.dataset.idx = idx;
      btn.dataset.correct = item.isCorrect ? "true" : "false";
      btn.innerHTML = `<span class="mcq-letter">${letters[idx]}</span><span>${item.text}</span>`;
      btn.addEventListener("click", (e) => {
        if (state.answered) return;
        const isRight = item.isCorrect;
        zone.querySelectorAll(".mcq-btn").forEach((b, bIdx) => {
          b.disabled = true;
          if (b.dataset.correct === "true") b.classList.add("is-correct");
          else if (bIdx === idx && !isRight) b.classList.add("is-wrong");
        });
        finishQuestion(isRight, q, e.clientX, e.clientY);
      });
      zone.appendChild(btn);
    });
  }

  /* --- 2. True / False --- */
  function renderTF(q, zone) {
    const grid = document.createElement("div");
    grid.className = "tf-grid";

    const choices = [
      { val: true, label: "TRUE", ico: "💖", cls: "tf-true" },
      { val: false, label: "FALSE", ico: "💥", cls: "tf-false" }
    ];

    choices.forEach(c => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `tf-btn ${c.cls}`;
      btn.innerHTML = `<span class="tf-ico">${c.ico}</span><span>${c.label}</span>`;
      btn.addEventListener("click", (e) => {
        if (state.answered) return;
        const isRight = c.val === q.answer;
        grid.querySelectorAll(".tf-btn").forEach((b, i) => {
          b.disabled = true;
          const bVal = choices[i].val;
          if (bVal === q.answer) b.classList.add("is-correct");
          else b.classList.add("is-wrong");
        });
        finishQuestion(isRight, q, e.clientX, e.clientY);
      });
      grid.appendChild(btn);
    });

    zone.appendChild(grid);
  }

  /* --- 3. Multi-Select Boss Chips --- */
  function renderMulti(q, zone) {
    const picked = new Set();
    const needed = q.answers.length;

    const bar = document.createElement("div");
    bar.className = "multi-hint-bar";
    bar.innerHTML = `<span>Tap all ${needed} correct answers!</span><span id="multi-count">Selected: 0 / ${needed}</span>`;
    zone.appendChild(bar);

    const grid = document.createElement("div");
    grid.className = "multi-grid";

    const order = shuffle(q.options.map((text, origIdx) => ({ text, origIdx })));

    order.forEach(item => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "multi-chip";
      chip.dataset.orig = item.origIdx;
      chip.innerHTML = `<span class="check-dot"></span><span>${item.text}</span>`;
      chip.addEventListener("click", () => {
        if (state.answered) return;
        sound.tap();
        if (picked.has(item.origIdx)) {
          picked.delete(item.origIdx);
          chip.classList.remove("selected");
          chip.querySelector(".check-dot").textContent = "";
        } else {
          picked.add(item.origIdx);
          chip.classList.add("selected");
          chip.querySelector(".check-dot").textContent = "✓";
        }
        $("multi-count").textContent = `Selected: ${picked.size} / ${needed}`;
        submitBtn.disabled = picked.size === 0;
      });
      grid.appendChild(chip);
    });
    zone.appendChild(grid);

    const submitBtn = document.createElement("button");
    submitBtn.type = "button";
    submitBtn.className = "lock-btn";
    submitBtn.textContent = "🔥 Lock In My Combo!";
    submitBtn.disabled = true;

    submitBtn.addEventListener("click", (e) => {
      if (state.answered) return;
      const ansSet = new Set(q.answers);
      const isRight =
        picked.size === ansSet.size && [...ansSet].every(a => picked.has(a));

      grid.querySelectorAll(".multi-chip").forEach(chip => {
        chip.disabled = true;
        const orig = Number(chip.dataset.orig);
        const wasPicked = picked.has(orig);
        const shouldPick = ansSet.has(orig);
        if (wasPicked && shouldPick) chip.classList.add("is-correct");
        else if (wasPicked && !shouldPick) chip.classList.add("is-wrong");
        else if (!wasPicked && shouldPick) chip.classList.add("is-missed");
      });
      submitBtn.classList.add("hidden");
      finishQuestion(isRight, q, e.clientX, e.clientY);
    });

    zone.appendChild(submitBtn);
  }

  /* --- 4. Tap-to-Order Builder --- */
  function renderOrder(q, zone) {
    const total = q.items.length;
    const chosen = [];
    const shuffledItems = shuffle(q.items);

    const slotsWrap = document.createElement("div");
    slotsWrap.className = "order-slots";

    const poolWrap = document.createElement("div");
    poolWrap.className = "order-pool";

    const submitBtn = document.createElement("button");
    submitBtn.type = "button";
    submitBtn.className = "lock-btn";
    submitBtn.textContent = "⚡ Lock In Order!";
    submitBtn.disabled = true;

    function redrawOrder() {
      slotsWrap.innerHTML = "";
      for (let i = 0; i < total; i++) {
        const slot = document.createElement("button");
        slot.type = "button";
        slot.className = "order-slot" + (chosen[i] ? " filled" : "");
        slot.innerHTML = `<span class="slot-num">${i + 1}</span><span>${chosen[i] ? chosen[i] + "  (tap to undo)" : "Tap next step below..."}</span>`;
        if (chosen[i] && !state.answered) {
          slot.addEventListener("click", () => {
            sound.tap();
            chosen.splice(i, 1);
            redrawOrder();
          });
        }
        slotsWrap.appendChild(slot);
      }

      poolWrap.innerHTML = "";
      shuffledItems.forEach(item => {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "order-chip";
        chip.textContent = item;
        chip.disabled = chosen.includes(item) || state.answered;
        chip.addEventListener("click", () => {
          if (state.answered || chosen.includes(item)) return;
          sound.tap();
          chosen.push(item);
          redrawOrder();
        });
        poolWrap.appendChild(chip);
      });

      submitBtn.disabled = chosen.length !== total;
    }

    submitBtn.addEventListener("click", (e) => {
      if (state.answered || chosen.length !== total) return;
      const isRight = q.items.every((val, idx) => chosen[idx] === val);
      slotsWrap.querySelectorAll(".order-slot").forEach((slot, idx) => {
        slot.disabled = true;
        slot.innerHTML = `<span class="slot-num">${idx + 1}</span><span>${chosen[idx]}${chosen[idx] === q.items[idx] ? " ✓" : ` → should be ${q.items[idx]}`}</span>`;
        slot.classList.add(chosen[idx] === q.items[idx] ? "is-correct" : "is-wrong");
      });
      poolWrap.classList.add("hidden");
      submitBtn.classList.add("hidden");
      finishQuestion(isRight, q, e.clientX, e.clientY);
    });

    zone.appendChild(slotsWrap);
    zone.appendChild(poolWrap);
    zone.appendChild(submitBtn);
    redrawOrder();
  }

  /* --- 5. Tap-to-Pair Matching Board --- */
  function renderMatch(q, zone) {
    const guide = document.createElement("div");
    guide.className = "match-guide";
    guide.textContent = "Tap a pink card on the left, then tap its matching blue card on the right! ✨";
    zone.appendChild(guide);

    const board = document.createElement("div");
    board.className = "match-board";

    const leftCol = document.createElement("div");
    leftCol.className = "match-col";
    const rightCol = document.createElement("div");
    rightCol.className = "match-col";

    const leftItems = shuffle(q.pairs.map((p, idx) => ({ idx, text: p.left })));
    const rightItems = shuffle(q.pairs.map((p, idx) => ({ idx, text: p.right })));

    let selectedLeft = null;
    let selectedRight = null;
    let matchedCount = 0;
    let mistakes = 0;
    const matchedIds = new Set();

    function tryResolvePair(clickX, clickY) {
      if (!selectedLeft || !selectedRight) return;
      const lIdx = Number(selectedLeft.dataset.pair);
      const rIdx = Number(selectedRight.dataset.pair);

      if (lIdx === rIdx) {
        sound.correct(matchedCount + 1);
        const colorCls = `matched-${matchedCount % 4}`;
        selectedLeft.classList.remove("active-pick");
        selectedRight.classList.remove("active-pick");
        selectedLeft.classList.add(colorCls);
        selectedRight.classList.add(colorCls);
        selectedLeft.disabled = true;
        selectedRight.disabled = true;
        matchedIds.add(lIdx);
        matchedCount++;
        fx.burst(16, clickX, clickY);
        spawnFloatingPop("MATCH! ✨", clickX, clickY);
        selectedLeft = null;
        selectedRight = null;

        if (matchedCount === q.pairs.length) {
          const isClean = mistakes === 0;
          guide.textContent = isClean
            ? "FLAWLESS ZERO-MISTAKE MATCH!! 💖👑"
            : `All paired with ${mistakes} slip${mistakes > 1 ? "s" : ""} — hit Repeat below to nail all pairs cleanly!`;
          finishQuestion(isClean, q, clickX, clickY);
        }
      } else {
        mistakes++;
        sound.wrong();
        const a = selectedLeft;
        const b = selectedRight;
        a.classList.remove("active-pick");
        b.classList.remove("active-pick");
        a.classList.add("flash-wrong");
        b.classList.add("flash-wrong");
        guide.textContent = `Oops, not that pair! (${mistakes} miss${mistakes > 1 ? "es" : ""} — finish pairing, then Repeat for a flawless run! 💕)`;
        setTimeout(() => {
          a.classList.remove("flash-wrong");
          b.classList.remove("flash-wrong");
        }, 320);
        selectedLeft = null;
        selectedRight = null;
      }
    }

    leftItems.forEach(item => {
      const tile = document.createElement("button");
      tile.type = "button";
      tile.className = "match-tile match-left";
      tile.dataset.pair = item.idx;
      tile.textContent = item.text;
      tile.addEventListener("click", (e) => {
        if (state.answered || matchedIds.has(item.idx)) return;
        sound.tap();
        if (selectedLeft) selectedLeft.classList.remove("active-pick");
        selectedLeft = tile;
        tile.classList.add("active-pick");
        tryResolvePair(e.clientX, e.clientY);
      });
      leftCol.appendChild(tile);
    });

    rightItems.forEach(item => {
      const tile = document.createElement("button");
      tile.type = "button";
      tile.className = "match-tile match-right";
      tile.dataset.pair = item.idx;
      tile.textContent = item.text;
      tile.addEventListener("click", (e) => {
        if (state.answered || matchedIds.has(item.idx)) return;
        sound.tap();
        if (selectedRight) selectedRight.classList.remove("active-pick");
        selectedRight = tile;
        tile.classList.add("active-pick");
        tryResolvePair(e.clientX, e.clientY);
      });
      rightCol.appendChild(tile);
    });

    board.appendChild(leftCol);
    board.appendChild(rightCol);
    zone.appendChild(board);
  }

  /* ==================== FINISH QUESTION & SCORING ==================== */
  function finishQuestion(isRight, q, x, y) {
    state.answered = true;
    $("btn-hint").disabled = true;

    const alreadyGraded = state.gradedIndices.has(state.index);
    const stStat = state.stageStats[q.stage];
    if (!alreadyGraded) {
      state.gradedIndices.add(state.index);
      if (stStat) stStat.total++;
    }

    const card = $("quiz-card");
    const fb = $("feedback-box");
    fb.classList.remove("hidden", "correct", "wrong");

    const popX = x || window.innerWidth / 2;
    const popY = y || window.innerHeight * 0.45;

    if (isRight) {
      $("btn-redo").classList.add("hidden");
      $("btn-next").classList.remove("secondary-next");

      if (!alreadyGraded) {
        state.correctCount++;
        if (stStat) stStat.correct++;
        state.streak++;
        if (state.streak > state.bestStreak) state.bestStreak = state.streak;

        const mult = state.streak >= 5 ? 3 : state.streak >= 3 ? 2 : 1;
        const baseXP = (state.mode === "nightmare" ? 220 : state.mode === "application" ? 200 : 120) + (q.stage - 1) * 40;
        const earned = baseXP * mult;
        state.score += earned;

        sound.correct(state.streak);
        fx.burst(state.streak >= 3 ? 42 : 24, popX, popY);
        spawnFloatingPop(
          mult > 1 ? `+${earned} XP 🔥 x${mult}!` : `+${earned} XP ✨`,
          popX,
          popY
        );

        fb.classList.add("correct");
        $("feedback-emoji").textContent = state.streak >= 3 ? "🔥" : "💖";
        $("feedback-title").textContent = pickRandom(window.PRAISE_LINES);
        $("feedback-xp").textContent = mult > 1
          ? `+${earned} XP (${state.streak} Streak • x${mult} FEVER BONUS!)`
          : `+${earned} XP`;
      } else {
        const firstRedeem = !state.redeemedIds.has(q.id);
        state.redeemedIds.add(q.id);
        if (firstRedeem) state.score += 60;
        sound.correct(2);
        fx.burst(28, popX, popY);
        spawnFloatingPop(firstRedeem ? "LOCKED IN! 🧠 +60 XP" : "MASTERED! 💖", popX, popY);

        fb.classList.add("correct");
        $("feedback-emoji").textContent = "🧠";
        $("feedback-title").textContent = "LOCKED IN!! You mastered it on Repeat! 🌟";
        $("feedback-xp").textContent = firstRedeem
          ? "+60 Mastery XP • Now you actually UNDERSTAND it forever!"
          : "Solid recall!! Ready for the next challenge!";
      }
    } else {
      state.streak = 0;
      if (!state.missedQuestions.some(m => m.id === q.id)) {
        state.missedQuestions.push(q);
      }

      sound.wrong();
      card.classList.add("shake");
      fb.classList.add("wrong");
      $("feedback-emoji").textContent = "🧠";
      $("feedback-title").textContent = pickRandom(window.COMFORT_LINES);
      $("feedback-xp").textContent = "Read the breakdown below, then tap 'Repeat This Question' (choices reshuffle!) to lock it in!";
      $("btn-redo").textContent = state.repeatCountOnCurrent > 0
        ? `🔄 Repeat Again (Attempt #${state.repeatCountOnCurrent + 1})`
        : "🔄 Repeat This Question (Learn It!)";
      $("btn-redo").classList.remove("hidden");
      $("btn-next").classList.add("secondary-next");
    }

    $("feedback-explain").innerHTML = q.explanation;

    $("hud-score").textContent = state.score;
    $("hud-streak").textContent = state.streak;
    $("hud-streak-pill").classList.toggle("on-fire", state.streak >= 3);
    $("quiz-card").classList.toggle("fever-mode", state.streak >= 3);

    const nextQ = state.queue[state.index + 1];
    if (!nextQ) {
      $("btn-next").textContent = isRight ? "🏆 See My Final Medal & Score!" : "Skip to Final Score ➜";
    } else if (nextQ.stage > q.stage && (state.mode === "full" || state.mode === "sprint")) {
      const nextSt = getStageObj(nextQ.stage);
      $("btn-next").textContent = isRight
        ? `🎉 Stage ${q.stage} Clear! Unlock ${nextSt.name} ${nextSt.emoji}`
        : `Skip to ${nextSt.name} ➜`;
    } else {
      $("btn-next").textContent = isRight ? "Next Question ➜" : "Skip / Next ➜";
    }
  }

  function handleRedo() {
    sound.tap();
    state.isRedoing = true;
    state.repeatCountOnCurrent++;
    renderQuestion();
    showToast(`🔄 Repeat #${state.repeatCountOnCurrent} — choices reshuffled, nail it love! 🧠💖`);
  }

  /* ==================== SWEET HINT LIFELINE ==================== */
  function useSweetHint() {
    if (state.answered || state.hintsLeft <= 0 || state.hintUsedOnCurrent) return;
    const q = state.queue[state.index];
    state.hintsLeft--;
    state.hintUsedOnCurrent = true;
    sound.hint();

    $("hud-hints").textContent = state.hintsLeft;
    $("btn-hint").disabled = true;
    $("hint-text").textContent = q.hint;
    $("hint-box").classList.remove("hidden");

    if (q.type === "mcq") {
      const wrongBtns = [...document.querySelectorAll("#answer-zone .mcq-btn")]
        .filter(b => b.dataset.correct !== "true");
      if (wrongBtns.length > 0) {
        const victim = pickRandom(wrongBtns);
        victim.classList.add("eliminated");
        victim.disabled = true;
      }
    }
    showToast("💌 Sweet Hint unlocked from Reynard!");
  }

  /* ==================== ADVANCE / STAGE CLEAR / RESULTS ==================== */
  function handleNext() {
    sound.tap();
    state.isRedoing = false;
    state.repeatCountOnCurrent = 0;
    const prevQ = state.queue[state.index];
    state.index++;

    if (state.index >= state.queue.length) {
      showResults();
      return;
    }

    const nextQ = state.queue[state.index];
    if (nextQ.stage > prevQ.stage && (state.mode === "full" || state.mode === "sprint")) {
      showStageTransition(prevQ.stage, nextQ.stage);
    } else {
      renderQuestion();
      window.scrollTo(0, 0);
    }
  }

  function showStageTransition(clearedId, nextId) {
    const cleared = getStageObj(clearedId);
    const next = getStageObj(nextId);
    const stStat = state.stageStats[clearedId] || { total: 1, correct: 1 };
    const acc = stStat.total > 0 ? Math.round((stStat.correct / stStat.total) * 100) : 100;

    setStageTheme(nextId);
    sound.fanfare();
    fx.fireworks();

    $("stage-clear-emoji").textContent = cleared.emoji;
    $("stage-clear-kicker").textContent = `${cleared.code} COMPLETE!`;
    $("stage-clear-title").textContent = cleared.clearTitle;
    $("stage-clear-msg").textContent = cleared.clearMsg;

    $("stage-acc").textContent = `${acc}%`;
    $("stage-total-xp").textContent = state.score;
    $("stage-best-streak").textContent = `${state.bestStreak}🔥`;

    $("nsp-emoji").textContent = next.emoji;
    $("nsp-name").textContent = `${next.code}: ${next.name}`;
    $("nsp-sub").textContent = `Difficulty: ${next.difficulty} • ${next.subtitle}`;
    $("nsp-cheer").textContent = next.cheer;
    $("btn-next-stage-label").textContent = `🚀 Start ${next.code}: ${next.name}!`;

    showScreen("stage");
  }

  function showResults() {
    setStageTheme(state.mode === "nightmare" ? "nightmare" : state.mode === "application" ? "application" : 5);
    sound.fanfare();
    fx.fireworks();

    const total = state.queue.length;
    const acc = total > 0 ? Math.round((state.correctCount / total) * 100) : 0;
    const name = state.playerName;

    let rank = "B+";
    let kicker = "RISING PE SCHOLAR ✨";
    let title = `Great Run, ${name}!! 💖`;
    let loveNote = `You powered through the escalating PE 1 & 4 stages, ${name}! Hit "Practice Missed Questions" below once and every formula, cutoff, stroke, and diagnosis will stick for good! 💪🌊`;

    const redeemed = state.redeemedIds.size;
    const redeemSuffix = redeemed > 0
      ? ` Plus you immediately repeated and mastered ${redeemed} tricky miss${redeemed > 1 ? "es" : ""}!! 🧠✨`
      : "";

    if (state.mode === "application" && acc >= 90) {
      rank = "S++";
      kicker = "🧪 APPLIED SPORTS SCIENCE & DIAGNOSIS QUEEN 🏅🎯";
      title = `100% EXAM-READY GENIUS, ${name.toUpperCase()}!! 🏆`;
      loveNote = `WHOA — ${acc}% ON THE 28-Q APPLIED SCENARIOS, MATH & DIAGNOSIS MODE?! You crushed BMI & Karvonen calculations, Beep Test cutoffs, Eating Disorder differentials, Outdoor First Aid, and Stroke mechanics flawlessly!${redeemSuffix} You are ready to ace PE!! 💖✨`;
    } else if (state.mode === "nightmare" && acc >= 90) {
      rank = "S++";
      kicker = "💎 MYTHIC PE DETAIL GODDESS 👑💀";
      title = `OKAY FINE ${name.toUpperCase()}, YOU'RE UNSTOPPABLE!! 😭🏆`;
      loveNote = `NO WAY — ${acc}% ON THE 25-Q NIGHTMARE FINE-PRINT GAUNTLET?! Even with exact years (1828, 1908, 1956), 800 kcal Butterfly, Lungs 83%, Prothrombin, 20 push-ups/min, and zero-choice recall?!${redeemSuffix} Reynard bows down!! 👑💖✨`;
    } else if (acc >= 92) {
      rank = "S+";
      kicker = "ULTIMATE PE 1 & 4 GOLD MEDALIST 🏅🌈";
      title = `ABSOLUTELY ICONIC, ${name.toUpperCase()}!! 🏆`;
      loveNote = `WAIT A SECOND — ${acc}% ON ALL-HARD PE 1 & 4 MODE?! You literally conquered every stage from Hard Stage 1 all the way to God-Tier Final Boss across ALL 10 official handouts & decks!${redeemSuffix} Go destroy that exam!! 💖✨`;
    } else if (acc >= 80) {
      rank = "A+";
      kicker = "PE 1 & 4 VARSITY SUPERSTAR 🌟";
      title = `You Crushed Hard Mode, ${name}!! 💖`;
      loveNote = `${acc}% on PE 1 & 4 Detail & Concept Hard Mode — that's seriously elite, ${name}!${redeemSuffix} Hit "Practice Missed Questions" once and you're 100% invincible! 🔥✨`;
    } else if (acc >= 65) {
      rank = "A";
      kicker = "STRONG ATHLETE & SCHOLAR ⚡";
      title = `Strong Run, ${name}!! 🎀`;
      loveNote = `These questions tested deep calculations, exact cutoffs, eating disorder differentials, stroke biomechanics, and safety protocols from ALL 10 PE files, and you still scored ${acc}%!${redeemSuffix} Tap Practice Missed below to lock in the rest! 💕`;
    } else {
      loveNote = `This All-Hard PE 1 & 4 mode starts sharp from Question 1 — every single miss just caught a tricky number or concept distinction before the real exam!${redeemSuffix} Hit "Practice Missed Questions" below to lock them all in! 💪🌊`;
    }

    $("res-rank").textContent = rank;
    $("res-kicker").textContent = kicker;
    $("res-title").textContent = title;
    $("res-love-note").textContent = loveNote;

    $("res-score-frac").textContent = `${state.correctCount}/${total}`;
    $("res-accuracy").textContent = `${acc}%`;
    $("res-xp").textContent = state.score;
    $("res-streak").textContent = `${state.bestStreak}🔥`;

    const bars = $("res-breakdown-bars");
    bars.innerHTML = "";
    const barGradients = [
      "linear-gradient(90deg, #06b6d4, #38bdf8)",
      "linear-gradient(90deg, #ff512f, #ffbe0b)",
      "linear-gradient(90deg, #8b5cf6, #06b6d4)",
      "linear-gradient(90deg, #ff0055, #facc15)",
      "linear-gradient(90deg, #ff0080, #fde047, #00dfd8)"
    ];

    window.STAGES.forEach((st, idx) => {
      const stat = state.stageStats[st.id];
      if (!stat || stat.total === 0) return;
      const pct = Math.round((stat.correct / stat.total) * 100);
      const row = document.createElement("div");
      row.className = "bd-row";
      row.innerHTML = `
        <span>${st.emoji} ${st.name}</span>
        <div class="bd-track">
          <div class="bd-fill" style="width: ${pct}%; background: ${barGradients[idx]}"></div>
        </div>
        <span>${stat.correct}/${stat.total}</span>
      `;
      bars.appendChild(row);
    });

    const retryBtn = $("btn-retry-missed");
    if (state.missedQuestions.length > 0) {
      retryBtn.classList.remove("hidden");
      $("btn-retry-missed-label").textContent =
        `🔁 Practice My ${state.missedQuestions.length} Missed Question${state.missedQuestions.length > 1 ? "s" : ""}`;
    } else {
      retryBtn.classList.add("hidden");
    }

    showScreen("results");
  }

  /* ==================== SHARE SCORE CARD ==================== */
  function copyScoreCard() {
    const total = state.queue.length;
    const acc = Math.round((state.correctCount / total) * 100);
    const rank = $("res-rank").textContent;
    const text =
      `🏊 Physical Education 1 & 4 (All-Hard Detail & Concept) Quiz Result!\n` +
      `👑 Player: ${state.playerName}\n` +
      `🏆 Rank: ${rank} (${state.correctCount}/${total} • ${acc}%)\n` +
      `⭐ Total XP: ${state.score} | 🔥 Max Streak: ${state.bestStreak}\n` +
      `💌 Quiz made with love by ${BOYFRIEND_NAME}!`;

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text)
        .then(() => showToast("💌 Score card copied! Paste & send it to Reynard!"))
        .catch(() => showToast("💖 Take a screenshot & send it to Reynard!"));
    } else {
      showToast("💖 Take a screenshot & send it to Reynard!");
    }
  }

  /* ==================== CHEAT SHEET / NOTES MODAL (WITH UNIT CHIPS) ==================== */
  let activeLessonFilter = "all";

  function renderNotesFilterChips() {
    const wrap = $("notes-filter-chips");
    wrap.innerHTML = "";

    const allChip = document.createElement("button");
    allChip.type = "button";
    allChip.className = "nf-chip" + (activeLessonFilter === "all" ? " active" : "");
    allChip.textContent = "🌈 All Units";
    allChip.addEventListener("click", () => {
      activeLessonFilter = "all";
      renderNotesFilterChips();
      renderNotes($("notes-search").value);
    });
    wrap.appendChild(allChip);

    const matrixChip = document.createElement("button");
    matrixChip.type = "button";
    matrixChip.className = "nf-chip" + (activeLessonFilter === "exam_matrix" ? " active" : "");
    matrixChip.textContent = "🎯 Master Cheat Sheet";
    matrixChip.addEventListener("click", () => {
      activeLessonFilter = "exam_matrix";
      renderNotesFilterChips();
      renderNotes($("notes-search").value);
    });
    wrap.appendChild(matrixChip);

    window.LESSONS.forEach(l => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "nf-chip" + (activeLessonFilter === l.key ? " active" : "");
      chip.textContent = `${l.emoji} ${l.code}`;
      chip.addEventListener("click", () => {
        activeLessonFilter = l.key;
        renderNotesFilterChips();
        renderNotes($("notes-search").value);
      });
      wrap.appendChild(chip);
    });
  }

  function renderNotes(filter = "") {
    const container = $("notes-content");
    const q = filter.trim().toLowerCase();
    container.innerHTML = "";

    const matched = window.STUDY_NOTES.filter(sec => {
      if (activeLessonFilter !== "all" && sec.key !== activeLessonFilter) return false;
      if (!q) return true;
      return (
        sec.title.toLowerCase().includes(q) ||
        sec.badge.toLowerCase().includes(q) ||
        sec.bullets.some(b => b.toLowerCase().includes(q))
      );
    });

    if (matched.length === 0) {
      container.innerHTML = `<p style="text-align:center;font-weight:700;padding:24px;color:#6b7280;">No matching notes found for "${filter}" ✨</p>`;
      return;
    }

    matched.forEach(sec => {
      const card = document.createElement("div");
      card.className = "note-card";
      const bulletsHtml = sec.bullets
        .filter(b => !q || b.toLowerCase().includes(q) || sec.title.toLowerCase().includes(q))
        .map(b => `<li>${b}</li>`)
        .join("");

      card.innerHTML = `
        <div class="note-card-head" style="background: ${sec.color}">
          <span>${sec.title}</span>
          <span class="note-page-badge">${sec.badge}</span>
        </div>
        <ul>${bulletsHtml}</ul>
      `;
      container.appendChild(card);
    });
  }

  function openNotes(lessonKey = "all") {
    sound.tap();
    activeLessonFilter = lessonKey;
    $("notes-search").value = "";
    renderNotesFilterChips();
    renderNotes("");
    $("notes-modal").classList.remove("hidden");
    document.body.classList.add("modal-open");
    $("notes-content").scrollTop = 0;
  }

  function closeNotes() {
    sound.tap();
    $("notes-modal").classList.add("hidden");
    document.body.classList.remove("modal-open");
  }

  /* ==================== EVENT WIRING ==================== */
  $("btn-start-full").addEventListener("click", () => startQuiz("full"));
  $("btn-start-sprint").addEventListener("click", () => startQuiz("sprint"));
  $("btn-start-application").addEventListener("click", () => startQuiz("application"));
  $("btn-start-nightmare").addEventListener("click", () => startQuiz("nightmare"));
  $("btn-open-matrix-hero").addEventListener("click", () => openNotes("exam_matrix"));
  $("btn-redo").addEventListener("click", handleRedo);
  $("btn-next").addEventListener("click", handleNext);
  $("btn-hint").addEventListener("click", useSweetHint);

  $("btn-enter-next-stage").addEventListener("click", () => {
    sound.tap();
    showScreen("quiz");
    renderQuestion();
  });

  $("btn-retry-missed").addEventListener("click", () => {
    if (state.missedQuestions.length > 0) {
      startQuiz("retry", state.missedQuestions.slice());
    }
  });

  $("btn-play-again").addEventListener("click", () => {
    sound.tap();
    setStageTheme(null);
    showScreen("start");
  });

  $("btn-home").addEventListener("click", () => {
    sound.tap();
    setStageTheme(null);
    showScreen("start");
  });

  $("btn-share-score").addEventListener("click", copyScoreCard);

  $("btn-notes").addEventListener("click", () => openNotes("all"));
  $("btn-open-notes-hero").addEventListener("click", () => openNotes("all"));
  $("btn-close-notes").addEventListener("click", closeNotes);
  $("notes-modal").addEventListener("click", (e) => {
    if (e.target === $("notes-modal")) closeNotes();
  });
  $("notes-search").addEventListener("input", (e) => renderNotes(e.target.value));

  $("btn-sound").addEventListener("click", () => {
    sound.enabled = !sound.enabled;
    $("sound-icon").textContent = sound.enabled ? "🔊" : "🔇";
    $("btn-sound").setAttribute("aria-pressed", String(sound.enabled));
    if (sound.enabled) sound.tap();
    showToast(sound.enabled ? "🔊 Sound effects ON!" : "🔇 Sound muted");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !$("notes-modal").classList.contains("hidden")) {
      closeNotes();
    }
  });

  /* ==================== BOOT ==================== */
  spawnBackgroundStickers();
  renderLessonCards();
})();
