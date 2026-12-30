(() => {
  const STORAGE_KEY = "participle_mastered_v1";
  const verbs = Array.isArray(window.VERB_DATA) ? window.VERB_DATA : [];
  const supportsSpeech = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;

  // タブ・セクション
  const modeTabs = document.querySelectorAll(".mode-tab");
  const listSection = document.getElementById("listSection");
  const cardSection = document.getElementById("cardSection");
  const quizSection = document.getElementById("quizSection");

  // 1. 一覧表DOM
  const maskPastBtn = document.getElementById("maskPastBtn");
  const maskPpBtn = document.getElementById("maskPpBtn");
  const maskMeaningBtn = document.getElementById("maskMeaningBtn");
  const verbTableBody = document.getElementById("verbTableBody");

  // 2. 単語帳DOM
  const onlyUnmasteredCheck = document.getElementById("onlyUnmasteredCheck");
  const baseOnlyCheck = document.getElementById("baseOnlyCheck");
  const cardShuffleBtn = document.getElementById("cardShuffleBtn");
  const cardProgressText = document.getElementById("cardProgressText");
  const cardProgressPercent = document.getElementById("cardProgressPercent");
  const cardProgressFill = document.getElementById("cardProgressFill");
  const cardProgressBar = cardSection.querySelector(".progress-bar");
  const flashcardBox = document.getElementById("flashcardBox");
  const cardStatusBadge = document.getElementById("cardStatusBadge");
  const cardCounter = document.getElementById("cardCounter");
  const fcBase = document.getElementById("fcBase");
  const fcFrontMeaning = document.getElementById("fcFrontMeaning");
  const fcTapHint = document.getElementById("fcTapHint");
  const fcBack = document.getElementById("fcBack");
  const fcBackBase = document.getElementById("fcBackBase");
  const fcBackPast = document.getElementById("fcBackPast");
  const fcBackPp = document.getElementById("fcBackPp");
  const fcBackMeaning = document.getElementById("fcBackMeaning");
  const fcSpeakBtn = document.getElementById("fcSpeakBtn");
  const cardEmptyState = document.getElementById("cardEmptyState");
  const cardShowAllBtn = document.getElementById("cardShowAllBtn");
  const cardGradeRow = document.getElementById("cardGradeRow");
  const cardNotYetBtn = document.getElementById("cardNotYetBtn");
  const cardMasteredBtn = document.getElementById("cardMasteredBtn");
  const cardPrevBtn = document.getElementById("cardPrevBtn");
  const cardNextBtn = document.getElementById("cardNextBtn");
  const cardResetProgressBtn = document.getElementById("cardResetProgressBtn");

  // 3. クイズDOM
  const quizScoreText = document.getElementById("quizScoreText");
  const quizShuffleBtn = document.getElementById("quizShuffleBtn");
  const quizCounter = document.getElementById("quizCounter");
  const quizBase = document.getElementById("quizBase");
  const quizMeaning = document.getElementById("quizMeaning");
  const quizPastInput = document.getElementById("quizPastInput");
  const quizPpInput = document.getElementById("quizPpInput");
  const quizResultArea = document.getElementById("quizResultArea");
  const quizBanner = document.getElementById("quizBanner");
  const quizCorrectText = document.getElementById("quizCorrectText");
  const quizSpeakBtn = document.getElementById("quizSpeakBtn");
  const quizCheckBtn = document.getElementById("quizCheckBtn");
  const quizAfterRow = document.getElementById("quizAfterRow");
  const quizRetryBtn = document.getElementById("quizRetryBtn");
  const quizNextAfterBtn = document.getElementById("quizNextAfterBtn");
  const quizPrevBtn = document.getElementById("quizPrevBtn");
  const quizNextBtn = document.getElementById("quizNextBtn");

  const state = {
    mode: "list", // "list" | "card" | "quiz"
    masteredIds: loadMasteredIds(),

    // 一覧表
    maskPast: false,
    maskPp: false,
    maskMeaning: false,

    // 単語帳
    onlyUnmastered: false,
    baseOnly: false,
    cardList: [...verbs],
    cardIndex: 0,
    cardFlipped: false,

    // クイズ
    quizList: [...verbs],
    quizIndex: 0,
    quizChecked: false,
    quizCorrectCount: 0,
    quizAnsweredCount: 0
  };

  function loadMasteredIds() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return new Set();
      const parsed = JSON.parse(raw);
      return new Set(Array.isArray(parsed) ? parsed : []);
    } catch {
      return new Set();
    }
  }

  function saveMasteredIds() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...state.masteredIds]));
    } catch {
      // 無視
    }
  }

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function speakVerb(verb) {
    if (!supportsSpeech || !verb) return;
    window.speechSynthesis.cancel();
    const pastSpoken = verb.past.replace("/", ", ");
    const text = `${verb.base}, ${pastSpoken}, ${verb.pp}`;
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "en-US";
    utter.rate = 0.9;
    const voices = window.speechSynthesis.getVoices();
    const enVoice =
      voices.find((v) => v.lang === "en-US") ||
      voices.find((v) => v.lang && v.lang.startsWith("en"));
    if (enVoice) utter.voice = enVoice;
    window.speechSynthesis.speak(utter);
  }

  function stopSpeaking() {
    if (supportsSpeech) window.speechSynthesis.cancel();
  }

  // =========================================================
  // 1. 一覧表モード
  // =========================================================
  function renderListTable() {
    verbTableBody.innerHTML = "";
    verbs.forEach((v) => {
      const tr = document.createElement("tr");

      const tdBase = document.createElement("td");
      tdBase.className = "col-base";
      tdBase.textContent = v.base;
      tr.appendChild(tdBase);

      const makeMaskTd = (text, masked) => {
        const td = document.createElement("td");
        td.className = "mask-cell" + (masked ? " is-masked" : "");
        const span = document.createElement("span");
        span.textContent = text;
        td.appendChild(span);
        td.addEventListener("click", () => {
          td.classList.toggle("is-masked");
        });
        return td;
      };

      tr.appendChild(makeMaskTd(v.past, state.maskPast));
      tr.appendChild(makeMaskTd(v.pp, state.maskPp));
      tr.appendChild(makeMaskTd(v.meaning, state.maskMeaning));

      const tdSpeak = document.createElement("td");
      tdSpeak.className = "col-speak";
      if (supportsSpeech) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "icon-speak-btn";
        btn.textContent = "🔊";
        btn.setAttribute("aria-label", `${v.base} を読み上げる`);
        btn.addEventListener("click", () => speakVerb(v));
        tdSpeak.appendChild(btn);
      }
      tr.appendChild(tdSpeak);

      verbTableBody.appendChild(tr);
    });
  }

  // =========================================================
  // 2. フラッシュカードモード
  // =========================================================
  function rebuildCardList(resetIndex = true) {
    state.cardList = state.onlyUnmastered
      ? verbs.filter((v) => !state.masteredIds.has(v.id))
      : [...verbs];
    if (resetIndex || state.cardIndex >= state.cardList.length) {
      state.cardIndex = 0;
    }
    state.cardFlipped = false;
    renderCardMode();
  }

  function renderCardMode() {
    const total = verbs.length;
    const done = verbs.filter((v) => state.masteredIds.has(v.id)).length;
    const percent = total === 0 ? 0 : Math.round((done / total) * 100);

    cardProgressText.textContent = `覚えた：${done} / ${total} 語`;
    cardProgressPercent.textContent = `${percent}%`;
    cardProgressFill.style.width = `${percent}%`;
    cardProgressBar.setAttribute("aria-valuenow", String(percent));

    if (state.cardList.length === 0) {
      flashcardBox.classList.add("is-hidden");
      cardGradeRow.classList.add("is-hidden");
      cardEmptyState.classList.remove("is-hidden");
      cardPrevBtn.disabled = true;
      cardNextBtn.disabled = true;
      return;
    }

    flashcardBox.classList.remove("is-hidden");
    cardGradeRow.classList.remove("is-hidden");
    cardEmptyState.classList.add("is-hidden");

    const current = state.cardList[state.cardIndex];
    const mastered = state.masteredIds.has(current.id);

    cardStatusBadge.classList.toggle("is-hidden", !mastered);
    cardCounter.textContent = `${state.cardIndex + 1} / ${state.cardList.length}`;

    fcBase.textContent = current.base;
    fcFrontMeaning.textContent = current.meaning;
    fcFrontMeaning.classList.toggle("is-hidden", state.baseOnly);
    fcTapHint.classList.toggle("is-hidden", state.cardFlipped);

    fcBack.classList.toggle("is-hidden", !state.cardFlipped);
    fcBackBase.textContent = current.base;
    fcBackPast.textContent = current.past;
    fcBackPp.textContent = current.pp;
    fcBackMeaning.textContent = current.meaning;
    fcSpeakBtn.classList.toggle("is-hidden", !supportsSpeech);

    cardMasteredBtn.classList.toggle("is-mastered", mastered);
    cardMasteredBtn.textContent = mastered ? "✓ 覚えた！" : "覚えた！";

    cardPrevBtn.disabled = state.cardIndex === 0;
    cardNextBtn.disabled = state.cardIndex >= state.cardList.length - 1;
  }

  // =========================================================
  // 3. クイズ（入力テスト）モード
  // =========================================================
  function normalizeInput(str) {
    return str.trim().toLowerCase().replace(/\s+/g, " ");
  }

  function isPastCorrect(input, verb) {
    const norm = normalizeInput(input);
    if (!norm) return false;
    if (verb.base === "be") {
      const compact = norm.replace(/\s*[,/]\s*/g, "/");
      return (
        compact === "was/were" ||
        compact === "were/was" ||
        compact === "was" ||
        compact === "were"
      );
    }
    return norm === normalizeInput(verb.past);
  }

  function isPpCorrect(input, verb) {
    return normalizeInput(input) === normalizeInput(verb.pp);
  }

  function resetQuizQuestion() {
    stopSpeaking();
    state.quizChecked = false;
    quizPastInput.value = "";
    quizPpInput.value = "";
    quizPastInput.disabled = false;
    quizPpInput.disabled = false;
    quizPastInput.classList.remove("is-correct", "is-wrong");
    quizPpInput.classList.remove("is-correct", "is-wrong");
    renderQuizMode();
  }

  function renderQuizMode() {
    quizScoreText.textContent = `今回の正解：${state.quizCorrectCount} / ${state.quizAnsweredCount} 問`;
    const current = state.quizList[state.quizIndex];
    if (!current) return;

    quizCounter.textContent = `${state.quizIndex + 1} / ${state.quizList.length}`;
    quizBase.textContent = current.base;
    quizMeaning.textContent = current.meaning;

    quizResultArea.classList.toggle("is-hidden", !state.quizChecked);
    quizCheckBtn.classList.toggle("is-hidden", state.quizChecked);
    quizAfterRow.classList.toggle("is-hidden", !state.quizChecked);
    quizSpeakBtn.classList.toggle("is-hidden", !supportsSpeech);

    quizPrevBtn.disabled = state.quizIndex === 0;
    quizNextBtn.disabled = state.quizIndex >= state.quizList.length - 1;
    quizNextAfterBtn.disabled = state.quizIndex >= state.quizList.length - 1;
  }

  function checkQuizAnswer() {
    const current = state.quizList[state.quizIndex];
    if (!current || state.quizChecked) return;

    const pastOk = isPastCorrect(quizPastInput.value, current);
    const ppOk = isPpCorrect(quizPpInput.value, current);
    const allOk = pastOk && ppOk;

    state.quizChecked = true;
    state.quizAnsweredCount += 1;
    if (allOk) state.quizCorrectCount += 1;

    quizPastInput.disabled = true;
    quizPpInput.disabled = true;
    quizPastInput.classList.add(pastOk ? "is-correct" : "is-wrong");
    quizPpInput.classList.add(ppOk ? "is-correct" : "is-wrong");

    quizBanner.className = `result-banner ${allOk ? "result-banner--correct" : "result-banner--wrong"}`;
    quizBanner.textContent = allOk
      ? "正解！完璧です！"
      : "おしい！赤い欄のスペルを確認しましょう。";

    quizCorrectText.textContent = `${current.base} - ${current.past} - ${current.pp}`;
    renderQuizMode();
  }

  // =========================================================
  // イベントリスナー
  // =========================================================
  modeTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const next = tab.dataset.mode;
      if (next === state.mode) return;
      stopSpeaking();
      state.mode = next;
      modeTabs.forEach((t) => {
        const active = t.dataset.mode === next;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      listSection.classList.toggle("is-hidden", next !== "list");
      cardSection.classList.toggle("is-hidden", next !== "card");
      quizSection.classList.toggle("is-hidden", next !== "quiz");
      if (next === "card") renderCardMode();
      if (next === "quiz") renderQuizMode();
    });
  });

  // 1. 一覧表マスク
  maskPastBtn.addEventListener("click", () => {
    state.maskPast = !state.maskPast;
    maskPastBtn.classList.toggle("is-active", state.maskPast);
    maskPastBtn.setAttribute("aria-pressed", String(state.maskPast));
    renderListTable();
  });

  maskPpBtn.addEventListener("click", () => {
    state.maskPp = !state.maskPp;
    maskPpBtn.classList.toggle("is-active", state.maskPp);
    maskPpBtn.setAttribute("aria-pressed", String(state.maskPp));
    renderListTable();
  });

  maskMeaningBtn.addEventListener("click", () => {
    state.maskMeaning = !state.maskMeaning;
    maskMeaningBtn.classList.toggle("is-active", state.maskMeaning);
    maskMeaningBtn.setAttribute("aria-pressed", String(state.maskMeaning));
    renderListTable();
  });

  // 2. 単語帳イベント
  onlyUnmasteredCheck.addEventListener("change", () => {
    state.onlyUnmastered = onlyUnmasteredCheck.checked;
    rebuildCardList(true);
  });

  baseOnlyCheck.addEventListener("change", () => {
    state.baseOnly = baseOnlyCheck.checked;
    renderCardMode();
  });

  cardShuffleBtn.addEventListener("click", () => {
    state.cardList = shuffleArray(state.cardList);
    state.cardIndex = 0;
    state.cardFlipped = false;
    renderCardMode();
  });

  flashcardBox.addEventListener("click", (e) => {
    if (e.target.closest("#fcSpeakBtn")) return;
    state.cardFlipped = !state.cardFlipped;
    renderCardMode();
  });

  flashcardBox.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      state.cardFlipped = !state.cardFlipped;
      renderCardMode();
    }
  });

  fcSpeakBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const current = state.cardList[state.cardIndex];
    if (current) speakVerb(current);
  });

  cardMasteredBtn.addEventListener("click", () => {
    const current = state.cardList[state.cardIndex];
    if (!current) return;
    state.masteredIds.add(current.id);
    saveMasteredIds();
    if (state.onlyUnmastered) {
      rebuildCardList(false);
    } else if (state.cardIndex < state.cardList.length - 1) {
      state.cardIndex += 1;
      state.cardFlipped = false;
      renderCardMode();
    } else {
      renderCardMode();
    }
  });

  cardNotYetBtn.addEventListener("click", () => {
    const current = state.cardList[state.cardIndex];
    if (!current) return;
    state.masteredIds.delete(current.id);
    saveMasteredIds();
    if (state.cardIndex < state.cardList.length - 1) {
      state.cardIndex += 1;
      state.cardFlipped = false;
    }
    renderCardMode();
  });

  cardPrevBtn.addEventListener("click", () => {
    if (state.cardIndex > 0) {
      stopSpeaking();
      state.cardIndex -= 1;
      state.cardFlipped = false;
      renderCardMode();
    }
  });

  cardNextBtn.addEventListener("click", () => {
    if (state.cardIndex < state.cardList.length - 1) {
      stopSpeaking();
      state.cardIndex += 1;
      state.cardFlipped = false;
      renderCardMode();
    }
  });

  cardShowAllBtn.addEventListener("click", () => {
    onlyUnmasteredCheck.checked = false;
    state.onlyUnmastered = false;
    rebuildCardList(true);
  });

  cardResetProgressBtn.addEventListener("click", () => {
    if (!window.confirm("「覚えた！」の記録をすべてリセットしますか？")) return;
    state.masteredIds.clear();
    saveMasteredIds();
    rebuildCardList(true);
  });

  // 3. クイズイベント
  quizCheckBtn.addEventListener("click", checkQuizAnswer);

  [quizPastInput, quizPpInput].forEach((input) => {
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !state.quizChecked) {
        checkQuizAnswer();
      }
    });
  });

  quizSpeakBtn.addEventListener("click", () => {
    const current = state.quizList[state.quizIndex];
    if (current) speakVerb(current);
  });

  quizRetryBtn.addEventListener("click", () => {
    resetQuizQuestion();
    quizPastInput.focus();
  });

  quizNextAfterBtn.addEventListener("click", () => {
    if (state.quizIndex < state.quizList.length - 1) {
      state.quizIndex += 1;
      resetQuizQuestion();
      quizPastInput.focus();
    }
  });

  quizPrevBtn.addEventListener("click", () => {
    if (state.quizIndex > 0) {
      state.quizIndex -= 1;
      resetQuizQuestion();
    }
  });

  quizNextBtn.addEventListener("click", () => {
    if (state.quizIndex < state.quizList.length - 1) {
      state.quizIndex += 1;
      resetQuizQuestion();
    }
  });

  quizShuffleBtn.addEventListener("click", () => {
    state.quizList = shuffleArray(verbs);
    state.quizIndex = 0;
    state.quizCorrectCount = 0;
    state.quizAnsweredCount = 0;
    resetQuizQuestion();
  });

  // 初期化
  renderListTable();
  renderCardMode();
  renderQuizMode();
})();
