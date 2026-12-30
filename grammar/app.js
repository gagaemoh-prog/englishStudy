(() => {
  const STORAGE_KEY = "english_study_progress_v2";
  const HINT_STORAGE_KEY = "english_study_write_hint_visible_v1";
  const ALL_UNITS = "__ALL__";

  const questions = Array.isArray(window.QUESTION_DATA) ? window.QUESTION_DATA : [];
  const unitRules = window.UNIT_RULES && typeof window.UNIT_RULES === "object" ? window.UNIT_RULES : {};

  // 共通DOM
  const unitSelect = document.getElementById("unitSelect");
  const modeTabs = document.querySelectorAll(".mode-tab");
  const filterRow = document.getElementById("filterRow");
  const onlyUnmasteredCheckbox = document.getElementById("onlyUnmastered");
  const shuffleBtn = document.getElementById("shuffleBtn");

  const progressCard = document.getElementById("progressCard");
  const progressText = document.getElementById("progressText");
  const progressPercent = document.getElementById("progressPercent");
  const progressFill = document.getElementById("progressFill");
  const progressBar = document.querySelector(".progress-bar");

  const ruleSection = document.getElementById("ruleSection");
  const questionCard = document.getElementById("questionCard");
  const emptyState = document.getElementById("emptyState");
  const showAllBtn = document.getElementById("showAllBtn");

  const navRow = document.getElementById("navRow");
  const footerActions = document.getElementById("footerActions");

  const cardUnit = document.getElementById("cardUnit");
  const cardStatusBadge = document.getElementById("cardStatusBadge");
  const cardCounter = document.getElementById("cardCounter");
  const cardPromptLabel = document.getElementById("cardPromptLabel");
  const questionSpeakBtn = document.getElementById("questionSpeakBtn");
  const questionText = document.getElementById("questionText");

  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const resetProgressBtn = document.getElementById("resetProgressBtn");

  // 1. 日本語訳モードDOM
  const jpPanel = document.getElementById("jpPanel");
  const jpAnswerArea = document.getElementById("jpAnswerArea");
  const jpAnswerText = document.getElementById("jpAnswerText");
  const jpNoteBox = document.getElementById("jpNoteBox");
  const jpNoteText = document.getElementById("jpNoteText");
  const jpShowAnswerBtn = document.getElementById("jpShowAnswerBtn");
  const jpMasteredBtn = document.getElementById("jpMasteredBtn");

  // 2. 並べ替えモードDOM
  const orderPanel = document.getElementById("orderPanel");
  const orderResetBtn = document.getElementById("orderResetBtn");
  const orderAnswerSlot = document.getElementById("orderAnswerSlot");
  const orderPool = document.getElementById("orderPool");
  const orderResultArea = document.getElementById("orderResultArea");
  const orderBanner = document.getElementById("orderBanner");
  const orderDiffBox = document.getElementById("orderDiffBox");
  const orderDiffTokens = document.getElementById("orderDiffTokens");
  const orderCorrectText = document.getElementById("orderCorrectText");
  const orderSpeakBtn = document.getElementById("orderSpeakBtn");
  const orderNoteBox = document.getElementById("orderNoteBox");
  const orderNoteText = document.getElementById("orderNoteText");
  const orderCheckBtn = document.getElementById("orderCheckBtn");
  const orderRetryBtn = document.getElementById("orderRetryBtn");

  // 3. 英作文モードDOM
  const writePanel = document.getElementById("writePanel");
  const writeHintWrap = document.getElementById("writeHintWrap");
  const writeHintToggleBtn = document.getElementById("writeHintToggleBtn");
  const writeHintBox = document.getElementById("writeHintBox");
  const writeHintText = document.getElementById("writeHintText");
  const writeInput = document.getElementById("writeInput");
  const writeResultArea = document.getElementById("writeResultArea");
  const writeUserDiff = document.getElementById("writeUserDiff");
  const writeModelAnswer = document.getElementById("writeModelAnswer");
  const writeSpeakBtn = document.getElementById("writeSpeakBtn");
  const writeAltBox = document.getElementById("writeAltBox");
  const writeAltList = document.getElementById("writeAltList");
  const writeMinorNotice = document.getElementById("writeMinorNotice");
  const writeNoteBox = document.getElementById("writeNoteBox");
  const writeNoteText = document.getElementById("writeNoteText");
  const writeCheckBtn = document.getElementById("writeCheckBtn");
  const writeSelfGradeRow = document.getElementById("writeSelfGradeRow");
  const writeRetryBtn = document.getElementById("writeRetryBtn");
  const writeMarkCorrectBtn = document.getElementById("writeMarkCorrectBtn");

  // アプリ状態
  const state = {
    unit: ALL_UNITS,
    mode: "rule", // "rule" | "jp" | "order" | "write"
    onlyUnmastered: false,
    filtered: [],
    currentIndex: 0,
    progress: loadProgress(), // { jp: [], order: [], write: [] } -> Set に変換して保持

    // 1. 日本語訳状態
    jpAnswerVisible: false,

    // 2. 並べ替え状態
    orderShuffled: [], // [{ idx, word }]
    orderSelected: [], // [poolIndex, ...]
    orderChecked: false,

    // 3. 英作文状態
    writeChecked: false,
    writeHintVisible: loadHintVisible()
  };

  function loadHintVisible() {
    try {
      const raw = localStorage.getItem(HINT_STORAGE_KEY);
      return raw === null ? true : raw === "true";
    } catch {
      return true;
    }
  }

  function saveHintVisible(visible) {
    try {
      localStorage.setItem(HINT_STORAGE_KEY, String(visible));
    } catch {
      // 保存不可環境では無視
    }
  }

  function loadProgress() {
    const empty = { jp: new Set(), order: new Set(), write: new Set() };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return empty;
      const parsed = JSON.parse(raw);
      return {
        jp: new Set(Array.isArray(parsed.jp) ? parsed.jp : []),
        order: new Set(Array.isArray(parsed.order) ? parsed.order : []),
        write: new Set(Array.isArray(parsed.write) ? parsed.write : [])
      };
    } catch {
      return empty;
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          jp: [...state.progress.jp],
          order: [...state.progress.order],
          write: [...state.progress.write]
        })
      );
    } catch {
      // 保存不可環境では無視
    }
  }

  function isCleared(mode, id) {
    return state.progress[mode].has(id);
  }

  function setCleared(mode, id, cleared) {
    if (cleared) {
      state.progress[mode].add(id);
    } else {
      state.progress[mode].delete(id);
    }
    saveProgress();
  }

  function initUnitOptions() {
    const units = [...new Set(questions.map((q) => q.unit))];
    unitSelect.innerHTML = "";

    if (units.length > 1) {
      const allOpt = document.createElement("option");
      allOpt.value = ALL_UNITS;
      allOpt.textContent = "すべての単元";
      unitSelect.appendChild(allOpt);
    }

    units.forEach((unit) => {
      const opt = document.createElement("option");
      opt.value = unit;
      opt.textContent = unit;
      unitSelect.appendChild(opt);
    });

    state.unit = unitSelect.value || ALL_UNITS;
  }

  function getBaseQuestions() {
    const requiredType = state.mode === "jp" ? "jp" : "en";
    return questions.filter((q) => {
      const matchUnit = state.unit === ALL_UNITS || q.unit === state.unit;
      return matchUnit && q.type === requiredType;
    });
  }

  function applyFilter(resetIndex = true) {
    const base = getBaseQuestions();
    state.filtered = state.onlyUnmastered
      ? base.filter((q) => !isCleared(state.mode, q.id))
      : [...base];

    if (resetIndex || state.currentIndex >= state.filtered.length) {
      state.currentIndex = 0;
    }

    resetCurrentQuestionState();
    render();
  }

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function getWordsForQuestion(q) {
    if (Array.isArray(q.words) && q.words.length > 0) {
      return [...q.words];
    }
    return q.en.trim().split(/\s+/);
  }

  const supportsSpeech = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;

  function stopSpeaking() {
    if (supportsSpeech) {
      window.speechSynthesis.cancel();
    }
  }

  function speakEnglish(text) {
    if (!supportsSpeech || !text) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "en-US";
    utter.rate = 0.95;

    const voices = window.speechSynthesis.getVoices();
    const enVoice =
      voices.find((v) => v.lang === "en-US") ||
      voices.find((v) => v.lang && v.lang.startsWith("en"));
    if (enVoice) {
      utter.voice = enVoice;
    }

    window.speechSynthesis.speak(utter);
  }

  function resetCurrentQuestionState() {
    stopSpeaking();
    state.jpAnswerVisible = false;
    state.orderChecked = false;
    state.orderSelected = [];
    state.writeChecked = false;
    writeInput.value = "";

    const current = state.filtered[state.currentIndex];
    if (current && state.mode === "order") {
      const words = getWordsForQuestion(current);
      let shuffled = shuffleArray(words.map((word, idx) => ({ idx, word })));
      // 偶然元の語順と同じになった場合はもう一度シャッフル
      if (words.length > 1 && shuffled.every((item, i) => item.word === words[i])) {
        shuffled = shuffleArray(shuffled);
      }
      state.orderShuffled = shuffled;
    }
  }

  function updateProgress() {
    const base = getBaseQuestions();
    const total = base.length;
    const done = base.filter((q) => isCleared(state.mode, q.id)).length;
    const percent = total === 0 ? 0 : Math.round((done / total) * 100);

    progressText.textContent = `クリア：${done} / ${total} 問`;
    progressPercent.textContent = `${percent}%`;
    progressFill.style.width = `${percent}%`;
    progressBar.setAttribute("aria-valuenow", String(percent));
  }

  function switchMode(nextMode) {
    state.mode = nextMode;
    modeTabs.forEach((t) => {
      const active = t.dataset.mode === nextMode;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });
    applyFilter(true);
  }

  function renderRulePage() {
    const targetUnits =
      state.unit === ALL_UNITS
        ? [...new Set(questions.map((q) => q.unit))]
        : [state.unit];

    ruleSection.innerHTML = "";

    targetUnits.forEach((unit) => {
      const rule = unitRules[unit];
      const card = document.createElement("article");
      card.className = "card rule-card";

      const header = document.createElement("div");
      header.className = "rule-card__header";
      header.innerHTML = `
        <span class="rule-card__label">基本のルール</span>
        <h2 class="rule-card__title"></h2>
      `;
      header.querySelector(".rule-card__title").textContent = unit;
      card.appendChild(header);

      if (rule && Array.isArray(rule.points) && rule.points.length > 0) {
        const ul = document.createElement("ul");
        ul.className = "rule-points";
        rule.points.forEach((pt) => {
          const li = document.createElement("li");
          li.textContent = pt;
          ul.appendChild(li);
        });
        card.appendChild(ul);
      }

      if (rule && Array.isArray(rule.examples) && rule.examples.length > 0) {
        const exBox = document.createElement("div");
        exBox.className = "rule-examples";
        const label = document.createElement("span");
        label.className = "rule-examples__label";
        label.textContent = "例文";
        exBox.appendChild(label);

        rule.examples.forEach((ex) => {
          const item = document.createElement("div");
          item.className = "rule-example-item";
          const enP = document.createElement("p");
          enP.className = "rule-example-item__en";
          enP.textContent = ex.en;
          const jpP = document.createElement("p");
          jpP.className = "rule-example-item__jp";
          jpP.textContent = ex.jp;
          item.appendChild(enP);
          item.appendChild(jpP);
          exBox.appendChild(item);
        });
        card.appendChild(exBox);
      }

      const startGrid = document.createElement("div");
      startGrid.className = "rule-start-grid";
      [
        { mode: "jp", label: "日本語訳 →" },
        { mode: "order", label: "並べ替え →" },
        { mode: "write", label: "英作文 →" }
      ].forEach(({ mode, label }) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn btn--primary rule-start-btn";
        btn.textContent = label;
        btn.addEventListener("click", () => {
          if (state.unit === ALL_UNITS) {
            unitSelect.value = unit;
            state.unit = unit;
          }
          switchMode(mode);
        });
        startGrid.appendChild(btn);
      });

      card.appendChild(startGrid);
      ruleSection.appendChild(card);
    });
  }

  function render() {
    const isRuleMode = state.mode === "rule";
    filterRow.classList.toggle("is-hidden", isRuleMode);
    progressCard.classList.toggle("is-hidden", isRuleMode);
    navRow.classList.toggle("is-hidden", isRuleMode);
    footerActions.classList.toggle("is-hidden", isRuleMode);
    ruleSection.classList.toggle("is-hidden", !isRuleMode);

    if (isRuleMode) {
      questionCard.classList.add("is-hidden");
      emptyState.classList.add("is-hidden");
      renderRulePage();
      return;
    }

    updateProgress();

    if (state.filtered.length === 0) {
      questionCard.classList.add("is-hidden");
      emptyState.classList.remove("is-hidden");
      prevBtn.disabled = true;
      nextBtn.disabled = true;
      return;
    }

    questionCard.classList.remove("is-hidden");
    emptyState.classList.add("is-hidden");

    const current = state.filtered[state.currentIndex];
    const cleared = isCleared(state.mode, current.id);

    cardUnit.textContent = current.unit;
    cardStatusBadge.classList.toggle("is-hidden", !cleared);
    cardCounter.textContent = `${state.currentIndex + 1} / ${state.filtered.length}`;

    prevBtn.disabled = state.currentIndex === 0;
    nextBtn.disabled = state.currentIndex >= state.filtered.length - 1;

    jpPanel.classList.toggle("is-hidden", state.mode !== "jp");
    orderPanel.classList.toggle("is-hidden", state.mode !== "order");
    writePanel.classList.toggle("is-hidden", state.mode !== "write");

    // 読み上げボタンの表示制御（日本語訳モードでは問題文が英文）
    questionSpeakBtn.classList.toggle("is-hidden", !supportsSpeech || state.mode !== "jp");
    orderSpeakBtn.classList.toggle("is-hidden", !supportsSpeech);
    writeSpeakBtn.classList.toggle("is-hidden", !supportsSpeech);

    if (state.mode === "jp") {
      renderJpMode(current, cleared);
    } else if (state.mode === "order") {
      renderOrderMode(current);
    } else {
      renderWriteMode(current, cleared);
    }
  }

  // =========================================================
  // 1. 日本語訳モードの描画
  // =========================================================
  function renderJpMode(current, cleared) {
    cardPromptLabel.textContent = "次の英文を日本語に訳しましょう";
    questionText.textContent = current.en;
    jpAnswerText.textContent = current.jp;

    if (current.note) {
      jpNoteBox.classList.remove("is-hidden");
      jpNoteText.textContent = current.note;
    } else {
      jpNoteBox.classList.add("is-hidden");
    }

    jpAnswerArea.classList.toggle("is-hidden", !state.jpAnswerVisible);
    jpShowAnswerBtn.classList.toggle("is-hidden", state.jpAnswerVisible);
    jpMasteredBtn.classList.toggle("is-hidden", !state.jpAnswerVisible);

    jpMasteredBtn.classList.toggle("is-mastered", cleared);
    jpMasteredBtn.textContent = cleared ? "✓ 覚えた！（解除する）" : "覚えた！";
  }

  // =========================================================
  // 2. 並べ替えクイズモードの描画・判定
  // =========================================================
  function renderOrderMode(current) {
    cardPromptLabel.textContent = "単語を正しい語順に並べましょう";
    questionText.textContent = current.jp;

    // 解答スロット描画
    orderAnswerSlot.innerHTML = "";
    if (state.orderSelected.length === 0) {
      const ph = document.createElement("span");
      ph.className = "chip-placeholder";
      ph.textContent = "下の単語をタップして並べてください";
      orderAnswerSlot.appendChild(ph);
    } else {
      state.orderSelected.forEach((poolIdx, slotPos) => {
        const item = state.orderShuffled[poolIdx];
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "word-chip word-chip--selected";
        btn.textContent = item.word;
        btn.disabled = state.orderChecked;
        btn.addEventListener("click", () => {
          state.orderSelected.splice(slotPos, 1);
          renderOrderMode(current);
        });
        orderAnswerSlot.appendChild(btn);
      });
    }

    // 単語プール描画
    orderPool.innerHTML = "";
    const usedSet = new Set(state.orderSelected);
    state.orderShuffled.forEach((item, poolIdx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "word-chip";
      if (usedSet.has(poolIdx)) {
        btn.classList.add("word-chip--used");
      }
      btn.textContent = item.word;
      btn.disabled = state.orderChecked || usedSet.has(poolIdx);
      btn.addEventListener("click", () => {
        state.orderSelected.push(poolIdx);
        renderOrderMode(current);
      });
      orderPool.appendChild(btn);
    });

    orderCheckBtn.disabled = state.orderSelected.length === 0;
    orderCheckBtn.classList.toggle("is-hidden", state.orderChecked);
    orderRetryBtn.classList.toggle("is-hidden", !state.orderChecked);
    orderResetBtn.disabled = state.orderChecked || state.orderSelected.length === 0;
    orderResultArea.classList.toggle("is-hidden", !state.orderChecked);
  }

  function checkOrderAnswer() {
    const current = state.filtered[state.currentIndex];
    if (!current) return;

    const correctWords = getWordsForQuestion(current);
    const userWords = state.orderSelected.map((poolIdx) => state.orderShuffled[poolIdx].word);
    const isCorrect =
      userWords.length === correctWords.length &&
      userWords.every((w, i) => w === correctWords[i]);

    state.orderChecked = true;

    orderBanner.className = `result-banner ${
      isCorrect ? "result-banner--correct" : "result-banner--wrong"
    }`;
    orderBanner.textContent = isCorrect
      ? "正解！よくできました！"
      : "おしい！語順を確認してみましょう。";

    if (isCorrect) {
      orderDiffBox.classList.add("is-hidden");
      setCleared("order", current.id, true);
    } else {
      orderDiffBox.classList.remove("is-hidden");
      orderDiffTokens.innerHTML = "";
      const maxLen = Math.max(userWords.length, correctWords.length);
      for (let i = 0; i < maxLen; i++) {
        const span = document.createElement("span");
        if (i < userWords.length) {
          const match = userWords[i] === correctWords[i];
          span.className = `diff-token ${match ? "diff-token--match" : "diff-token--wrong"}`;
          span.textContent = userWords[i];
        } else {
          span.className = "diff-token diff-token--missing";
          span.textContent = `(${correctWords[i]})`;
        }
        orderDiffTokens.appendChild(span);
      }
    }

    orderCorrectText.textContent = current.en;
    if (current.note) {
      orderNoteBox.classList.remove("is-hidden");
      orderNoteText.textContent = current.note;
    } else {
      orderNoteBox.classList.add("is-hidden");
    }

    render();
  }

  // =========================================================
  // 3. 英作文（自由入力）モードの描画・Diff比較
  // =========================================================
  function renderWriteMode(current, cleared) {
    cardPromptLabel.textContent = "次の日本語を英語にしてみましょう";
    questionText.textContent = current.jp;

    if (current.hint) {
      writeHintWrap.classList.remove("is-hidden");
      writeHintText.textContent = current.hint;
      writeHintBox.classList.toggle("is-hidden", !state.writeHintVisible);
      writeHintToggleBtn.textContent = state.writeHintVisible
        ? "ヒントを非表示にする"
        : "ヒントを表示する";
    } else {
      writeHintWrap.classList.add("is-hidden");
    }

    writeInput.disabled = state.writeChecked;
    writeResultArea.classList.toggle("is-hidden", !state.writeChecked);
    writeCheckBtn.classList.toggle("is-hidden", state.writeChecked);
    writeSelfGradeRow.classList.toggle("is-hidden", !state.writeChecked);

    writeMarkCorrectBtn.classList.toggle("is-mastered", cleared);
    writeMarkCorrectBtn.textContent = cleared ? "✓ クリア済（解除）" : "正解にする";
  }

  function tokenizeSentence(text) {
    return text.trim().split(/\s+/).filter(Boolean);
  }

  function normalizeWord(word) {
    return word.toLowerCase().replace(/^[.,!?;:"'()]+|[.,!?;:"'()]+$/g, "");
  }

  /**
   * LCS（最長共通部分列）を使った単語単位Diff
   * 大文字・小文字および句読点の揺れは正規化して比較する
   */
  function diffWords(userTokens, modelTokens) {
    const m = userTokens.length;
    const n = modelTokens.length;
    const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));

    for (let i = m - 1; i >= 0; i--) {
      for (let j = n - 1; j >= 0; j--) {
        if (normalizeWord(userTokens[i]) === normalizeWord(modelTokens[j])) {
          dp[i][j] = dp[i + 1][j + 1] + 1;
        } else {
          dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
        }
      }
    }

    const result = [];
    let i = 0;
    let j = 0;
    let hasMinorDiff = false;

    while (i < m && j < n) {
      if (normalizeWord(userTokens[i]) === normalizeWord(modelTokens[j])) {
        if (userTokens[i] !== modelTokens[j]) {
          hasMinorDiff = true;
        }
        result.push({ type: "match", text: userTokens[i] });
        i++;
        j++;
      } else if (dp[i + 1][j] >= dp[i][j + 1]) {
        result.push({ type: "extra", text: userTokens[i] });
        i++;
      } else {
        result.push({ type: "missing", text: modelTokens[j] });
        j++;
      }
    }

    while (i < m) {
      result.push({ type: "extra", text: userTokens[i] });
      i++;
    }
    while (j < n) {
      result.push({ type: "missing", text: modelTokens[j] });
      j++;
    }

    return { tokens: result, hasMinorDiff };
  }

  function checkWriteAnswer() {
    const current = state.filtered[state.currentIndex];
    if (!current) return;

    const userRaw = writeInput.value.trim();
    const userTokens = tokenizeSentence(userRaw);

    // 模範解答と別解の中から最も一致率が高いものを比較対象に選ぶ
    const candidates = [current.en, ...(Array.isArray(current.altAnswers) ? current.altAnswers : [])];
    let best = null;
    let bestScore = -1;

    candidates.forEach((cand) => {
      const modelTokens = tokenizeSentence(cand);
      const diff = diffWords(userTokens, modelTokens);
      const matchCount = diff.tokens.filter((t) => t.type === "match").length;
      if (matchCount > bestScore) {
        bestScore = matchCount;
        best = { diff, candidate: cand };
      }
    });

    state.writeChecked = true;

    // Diffトークン描画
    writeUserDiff.innerHTML = "";
    if (userTokens.length === 0) {
      const emptySpan = document.createElement("span");
      emptySpan.className = "diff-token diff-token--missing";
      emptySpan.textContent = "（未入力）";
      writeUserDiff.appendChild(emptySpan);
    } else {
      best.diff.tokens.forEach((item) => {
        const span = document.createElement("span");
        if (item.type === "match") {
          span.className = "diff-token diff-token--match";
          span.textContent = item.text;
        } else if (item.type === "extra") {
          span.className = "diff-token diff-token--extra";
          span.textContent = item.text;
        } else {
          span.className = "diff-token diff-token--missing";
          span.textContent = `+ ${item.text}`;
        }
        writeUserDiff.appendChild(span);
      });
    }

    writeModelAnswer.textContent = current.en;

    const alts = Array.isArray(current.altAnswers) ? current.altAnswers : [];
    if (alts.length > 0) {
      writeAltBox.classList.remove("is-hidden");
      writeAltList.innerHTML = "";
      alts.forEach((alt) => {
        const li = document.createElement("li");
        li.textContent = alt;
        writeAltList.appendChild(li);
      });
    } else {
      writeAltBox.classList.add("is-hidden");
    }

    if (best.diff.hasMinorDiff) {
      writeMinorNotice.classList.remove("is-hidden");
      writeMinorNotice.textContent =
        "※ 単語は合っていますが、大文字・小文字や末尾のピリオド（.）・クエスチョンマーク（?）の違いがあります。テストでは注意しましょう。";
    } else {
      writeMinorNotice.classList.add("is-hidden");
    }

    if (current.note) {
      writeNoteBox.classList.remove("is-hidden");
      writeNoteText.textContent = current.note;
    } else {
      writeNoteBox.classList.add("is-hidden");
    }

    render();
  }

  // =========================================================
  // イベントリスナー
  // =========================================================
  unitSelect.addEventListener("change", () => {
    state.unit = unitSelect.value;
    applyFilter(true);
  });

  modeTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const nextMode = tab.dataset.mode;
      if (nextMode === state.mode) return;
      switchMode(nextMode);
    });
  });

  onlyUnmasteredCheckbox.addEventListener("change", () => {
    state.onlyUnmastered = onlyUnmasteredCheckbox.checked;
    applyFilter(true);
  });

  shuffleBtn.addEventListener("click", () => {
    state.filtered = shuffleArray(state.filtered);
    state.currentIndex = 0;
    resetCurrentQuestionState();
    render();
  });

  // 音声読み上げイベント
  questionSpeakBtn.addEventListener("click", () => {
    const current = state.filtered[state.currentIndex];
    if (current) speakEnglish(current.en);
  });

  orderSpeakBtn.addEventListener("click", () => {
    const current = state.filtered[state.currentIndex];
    if (current) speakEnglish(current.en);
  });

  writeSpeakBtn.addEventListener("click", () => {
    const current = state.filtered[state.currentIndex];
    if (current) speakEnglish(current.en);
  });

  // 1. 日本語訳イベント
  jpShowAnswerBtn.addEventListener("click", () => {
    state.jpAnswerVisible = true;
    render();
  });

  jpMasteredBtn.addEventListener("click", () => {
    const current = state.filtered[state.currentIndex];
    if (!current) return;
    const nextCleared = !isCleared("jp", current.id);
    setCleared("jp", current.id, nextCleared);

    if (state.onlyUnmastered && nextCleared) {
      applyFilter(false);
    } else {
      render();
    }
  });

  // 2. 並べ替えイベント
  orderResetBtn.addEventListener("click", () => {
    state.orderSelected = [];
    render();
  });

  orderCheckBtn.addEventListener("click", checkOrderAnswer);

  orderRetryBtn.addEventListener("click", () => {
    state.orderChecked = false;
    state.orderSelected = [];
    render();
  });

  // 3. 英作文イベント
  writeHintToggleBtn.addEventListener("click", () => {
    state.writeHintVisible = !state.writeHintVisible;
    saveHintVisible(state.writeHintVisible);
    render();
  });

  writeCheckBtn.addEventListener("click", checkWriteAnswer);

  writeRetryBtn.addEventListener("click", () => {
    state.writeChecked = false;
    render();
    writeInput.focus();
  });

  writeMarkCorrectBtn.addEventListener("click", () => {
    const current = state.filtered[state.currentIndex];
    if (!current) return;
    const nextCleared = !isCleared("write", current.id);
    setCleared("write", current.id, nextCleared);

    if (state.onlyUnmastered && nextCleared) {
      applyFilter(false);
    } else {
      render();
    }
  });

  // ナビゲーション
  prevBtn.addEventListener("click", () => {
    if (state.currentIndex > 0) {
      state.currentIndex -= 1;
      resetCurrentQuestionState();
      render();
    }
  });

  nextBtn.addEventListener("click", () => {
    if (state.currentIndex < state.filtered.length - 1) {
      state.currentIndex += 1;
      resetCurrentQuestionState();
      render();
    }
  });

  showAllBtn.addEventListener("click", () => {
    onlyUnmasteredCheckbox.checked = false;
    state.onlyUnmastered = false;
    applyFilter(true);
  });

  resetProgressBtn.addEventListener("click", () => {
    const base = getBaseQuestions();
    if (base.length === 0) return;

    const ok = window.confirm("現在表示中の単元・モードの進捗をリセットしますか？");
    if (!ok) return;

    base.forEach((q) => state.progress[state.mode].delete(q.id));
    saveProgress();
    applyFilter(true);
  });

  function applyInitialQueryParams() {
    const params = new URLSearchParams(window.location.search);
    const paramUnit = params.get("unit");
    const paramMode = params.get("mode");

    if (paramUnit) {
      const hasOption = [...unitSelect.options].some((opt) => opt.value === paramUnit);
      if (hasOption) {
        unitSelect.value = paramUnit;
        state.unit = paramUnit;
      }
    }

    if (paramMode && ["rule", "jp", "order", "write"].includes(paramMode)) {
      state.mode = paramMode;
      modeTabs.forEach((t) => {
        const active = t.dataset.mode === paramMode;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
    }
  }

  // 初期化
  initUnitOptions();
  applyInitialQueryParams();
  applyFilter(true);
})();
