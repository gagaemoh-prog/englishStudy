(() => {
  const STORAGE_KEY = "english_study_progress_v2";
  const questions = Array.isArray(window.QUESTION_DATA) ? window.QUESTION_DATA : [];

  const totalCountText = document.getElementById("totalCountText");
  const totalPercentText = document.getElementById("totalPercentText");
  const totalProgressFill = document.getElementById("totalProgressFill");
  const totalProgressBar = document.querySelector(".progress-bar");
  const unitProgressList = document.getElementById("unitProgressList");
  const resetAllProgressBtn = document.getElementById("resetAllProgressBtn");

  const MODES = [
    { key: "jp", label: "日本語訳", type: "jp" },
    { key: "order", label: "並べ替え", type: "en" },
    { key: "write", label: "英作文", type: "en" }
  ];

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

  function render() {
    const progress = loadProgress();
    const units = [...new Set(questions.map((q) => q.unit))];

    let grandTotal = 0;
    let grandDone = 0;

    unitProgressList.innerHTML = "";

    units.forEach((unit) => {
      const unitQuestions = questions.filter((q) => q.unit === unit);
      let unitTotal = 0;
      let unitDone = 0;

      const modeStats = MODES.map((m) => {
        const list = unitQuestions.filter((q) => q.type === m.type);
        const done = list.filter((q) => progress[m.key].has(q.id)).length;
        const total = list.length;
        unitTotal += total;
        unitDone += done;
        return { ...m, done, total };
      });

      grandTotal += unitTotal;
      grandDone += unitDone;

      const unitPercent = unitTotal === 0 ? 0 : Math.round((unitDone / unitTotal) * 100);

      const card = document.createElement("article");
      card.className = "card unit-card";

      const header = document.createElement("div");
      header.className = "unit-card__header";

      const title = document.createElement("h2");
      title.className = "unit-card__title";
      title.textContent = unit;

      const summary = document.createElement("div");
      summary.className = "unit-card__summary";
      summary.innerHTML = `<span class="unit-card__count">${unitDone} / ${unitTotal} 問</span><span class="unit-card__percent">${unitPercent}%</span>`;

      header.appendChild(title);
      header.appendChild(summary);
      card.appendChild(header);

      const bar = document.createElement("div");
      bar.className = "progress-bar unit-card__bar";
      bar.innerHTML = `<div class="progress-bar__fill" style="width: ${unitPercent}%"></div>`;
      card.appendChild(bar);

      const modesWrap = document.createElement("div");
      modesWrap.className = "unit-modes";

      modeStats.forEach((m) => {
        const mPercent = m.total === 0 ? 0 : Math.round((m.done / m.total) * 100);
        const link = document.createElement("a");
        link.className = "unit-mode-item";
        link.href = `index.html?unit=${encodeURIComponent(unit)}&mode=${encodeURIComponent(m.key)}`;
        link.innerHTML = `
          <div class="unit-mode-item__top">
            <span class="unit-mode-item__label">${m.label}</span>
            <span class="unit-mode-item__count">${m.done} / ${m.total}</span>
          </div>
          <div class="progress-bar progress-bar--sm">
            <div class="progress-bar__fill" style="width: ${mPercent}%"></div>
          </div>
        `;
        modesWrap.appendChild(link);
      });

      card.appendChild(modesWrap);
      unitProgressList.appendChild(card);
    });

    const grandPercent = grandTotal === 0 ? 0 : Math.round((grandDone / grandTotal) * 100);
    totalCountText.textContent = `${grandDone} / ${grandTotal} 問 クリア`;
    totalPercentText.textContent = `${grandPercent}%`;
    totalProgressFill.style.width = `${grandPercent}%`;
    totalProgressBar.setAttribute("aria-valuenow", String(grandPercent));
  }

  resetAllProgressBtn.addEventListener("click", () => {
    const ok = window.confirm("すべての単元・モードの学習記録をリセットしますか？");
    if (!ok) return;
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // 無視
    }
    render();
  });

  render();
})();
