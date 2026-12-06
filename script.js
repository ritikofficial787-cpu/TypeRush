(() => {
  "use strict";

  const DATA = window.MONKEY_DATA;
  const STORAGE_SETTINGS = "mt_recreation_settings_v1";
  const STORAGE_USER = "mt_recreation_user_v1";
  const STORAGE_USERS_DB = "mt_recreation_users_db_v1";
  const STORAGE_PRACTICE_HISTORY = "mt_recreation_practice_history_v1";

  const DEFAULT_SETTINGS = {
    theme: "typerush_noir",
    customTheme: {
      bg: "#0b0f17",
      main: "#ffbe3b",
      caret: "#38bdf8",
      sub: "#64748b",
      subAlt: "#141b27",
      text: "#eef2f7",
      error: "#fb4d6d",
      errorExtra: "#9e2239"
    },
    usingCustomTheme: false,
    mode: "time",
    time: 30,
    words: 25,
    quoteLength: "all",
    punctuation: false,
    numbers: false,
    language: "english",
    customText: "The quick brown fox jumps over the lazy dog while practicing clean and accurate keystrokes every day.",
    customWordLimit: 0,
    customRandomize: false,
    quickRestart: "off",
    difficulty: "normal",
    blindMode: false,
    freedomMode: false,
    confidenceMode: "off",
    stopOnError: "off",
    indicateTypos: "off",
    hideExtraLetters: false,
    strictSpace: false,
    soundOnClick: "off",
    soundOnError: false,
    smoothCaret: "fast",
    caretStyle: "default",
    smoothLineScroll: true,
    liveWpm: false,
    liveAcc: false,
    fontSize: "2",
    fontFamily: "Roboto Mono",
    colorfulMode: false,
    flipTestColors: false,
    showKeyTips: true,
    showCapsLock: true,
    showOutOfFocus: true,
    bannerDismissed: false
  };

  let settings = loadSettings();
  let currentUser = loadCurrentUser();
  let currentRoute = "test";

  // Typing Engine State
  const testState = {
    words: [], // { target: string, typed: string, error: boolean }
    activeWordIdx: 0,
    active: false,
    finished: false,
    failed: false,
    failReason: "",
    startTime: 0,
    endTime: 0,
    timeLeft: 30,
    timerId: null,
    secondIntervalId: null,
    elapsedSec: 0,
    keystrokesTotal: 0,
    keystrokesCorrect: 0,
    errorsInCurrentSec: 0,
    perSecond: [], // { sec, wpm, raw, burst, errors }
    replayEvents: [], // { t, wordIdx, typed }
    idleCaretTimer: null,
    lastResult: null,
    activeQuote: null,
    tabPressedAt: 0,
    scrollOffset: 0
  };

  // Practice History State
  const historyState = {
    dateFilter: "all", // 'all' | 'today' | 'YYYY-MM-DD'
    sort: "newest", // 'newest' | 'wpm' | 'acc'
    page: 1
  };

  // Chart Display State
  const chartState = {
    showRaw: true,
    showBurst: true,
    showErrors: true,
    scaleZero: true,
    points: []
  };

  // AudioContext for mechanical sounds
  let audioCtx = null;
  const startSoundAudio = new Audio("assets/start-sound.wav");
  startSoundAudio.preload = "auto";
  startSoundAudio.volume = 0.7;

  // DOM helpers
  const $ = (id) => document.getElementById(id);
  const qs = (sel, root = document) => root.querySelector(sel);
  const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // ---------- Persistence ----------
  function loadSettings() {
    try {
      const raw = localStorage.getItem(STORAGE_SETTINGS);
      if (!raw) return structuredClone(DEFAULT_SETTINGS);
      return { ...structuredClone(DEFAULT_SETTINGS), ...JSON.parse(raw) };
    } catch {
      return structuredClone(DEFAULT_SETTINGS);
    }
  }

  function saveSettings() {
    localStorage.setItem(STORAGE_SETTINGS, JSON.stringify(settings));
  }

  function loadUsersDB() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_USERS_DB) || "[]");
    } catch {
      return [];
    }
  }

  function saveUsersDB(users) {
    localStorage.setItem(STORAGE_USERS_DB, JSON.stringify(users));
  }

  function loadCurrentUser() {
    try {
      const raw = localStorage.getItem(STORAGE_USER);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function saveCurrentUser() {
    if (currentUser) {
      localStorage.setItem(STORAGE_USER, JSON.stringify(currentUser));
      const db = loadUsersDB();
      const idx = db.findIndex((u) => u.email === currentUser.email);
      if (idx >= 0) {
        db[idx] = currentUser;
        saveUsersDB(db);
      }
    } else {
      localStorage.removeItem(STORAGE_USER);
    }
  }

  function loadPracticeHistory() {
    try {
      const raw = localStorage.getItem(STORAGE_PRACTICE_HISTORY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function savePracticeHistory(items) {
    localStorage.setItem(STORAGE_PRACTICE_HISTORY, JSON.stringify(items.slice(0, 200)));
  }

  // ---------- Toasts ----------
  function showToast(message, isError = false) {
    const container = $("toastContainer");
    const el = document.createElement("div");
    el.className = `toast${isError ? " error" : ""}`;
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity 0.2s ease";
      setTimeout(() => el.remove(), 220);
    }, 2800);
  }

  // ---------- Theme & Visual Settings ----------
  function getThemeObj(themeId) {
    return DATA.themes.find((t) => t.id === themeId) || DATA.themes[0];
  }

  function applyTheme(themeObj, persist = true) {
    const root = document.documentElement;
    root.style.setProperty("--bg-color", themeObj.bg);
    root.style.setProperty("--main-color", themeObj.main);
    root.style.setProperty("--caret-color", themeObj.caret || themeObj.main);
    root.style.setProperty("--sub-color", themeObj.sub);
    root.style.setProperty("--sub-alt-color", themeObj.subAlt);
    root.style.setProperty("--text-color", themeObj.text);
    root.style.setProperty("--error-color", themeObj.error || "#ca4754");
    root.style.setProperty("--error-extra-color", themeObj.errorExtra || "#7e2a33");
    $("footerThemeName").textContent = themeObj.name || "custom";
    if (persist) {
      saveSettings();
    }
    if (currentRoute === "settings") renderThemeGrid($("settingsSearchInput").value.trim().toLowerCase());
    if (testState.finished && testState.lastResult) drawResultsChart();
  }

  function applyAllVisualSettings() {
    const root = document.documentElement;
    if (settings.usingCustomTheme) {
      applyTheme({ ...settings.customTheme, name: "custom" }, false);
    } else {
      applyTheme(getThemeObj(settings.theme), false);
    }

    root.style.setProperty("--word-font-size", `${settings.fontSize}rem`);
    const fontFallback = settings.fontFamily === "Lexend Deca" ? "sans-serif" : "monospace";
    root.style.setProperty("--font", `"${settings.fontFamily}", "Roboto Mono", ${fontFallback}`);

    const caretSpeedMap = { off: "0s", slow: "0.14s", medium: "0.1s", fast: "0.07s" };
    root.style.setProperty("--caret-transition", caretSpeedMap[settings.smoothCaret] || "0.07s");

    const caretEl = $("caret");
    caretEl.classList.remove("caret-off", "caret-default", "caret-block", "caret-outline", "caret-underline");
    caretEl.classList.add(`caret-${settings.caretStyle}`);

    document.body.classList.toggle("colorful-mode", Boolean(settings.colorfulMode));
    document.body.classList.toggle("flip-colors", Boolean(settings.flipTestColors));

    $("words").classList.toggle("smooth-scroll", Boolean(settings.smoothLineScroll));
    $("keyTips").classList.toggle("hidden", !settings.showKeyTips);

    if (settings.bannerDismissed) {
      $("topBanner").classList.add("hidden");
    }

    $("liveWpmInline").classList.toggle("hidden", !settings.liveWpm);
    $("liveAccInline").classList.toggle("hidden", !settings.liveAcc);

    const diffBadge = $("difficultyBadge");
    if (settings.difficulty !== "normal") {
      diffBadge.classList.remove("hidden");
      $("difficultyLabel").textContent = settings.difficulty;
    } else {
      diffBadge.classList.add("hidden");
    }
  }

  // ---------- Sound Synthesizer ----------
  function playClickSound(isError = false) {
    if (!isError && settings.soundOnClick === "off") return;
    if (isError && !settings.soundOnError && settings.soundOnClick === "off") return;

    try {
      if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        audioCtx = new Ctx();
      }
      if (audioCtx.state === "suspended") audioCtx.resume();

      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      if (isError && settings.soundOnError) {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(190, now);
        osc.frequency.exponentialRampToValueAtTime(120, now + 0.08);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      } else {
        const style = settings.soundOnClick;
        if (style === "beep") {
          osc.type = "sine";
          osc.frequency.setValueAtTime(520, now);
          gain.gain.setValueAtTime(0.05, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
        } else if (style === "pop") {
          osc.type = "sine";
          osc.frequency.setValueAtTime(340, now);
          osc.frequency.exponentialRampToValueAtTime(110, now + 0.04);
          gain.gain.setValueAtTime(0.08, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
        } else if (style === "nk_cream") {
          osc.type = "triangle";
          osc.frequency.setValueAtTime(240 + Math.random() * 45, now);
          osc.frequency.exponentialRampToValueAtTime(95, now + 0.035);
          gain.gain.setValueAtTime(0.11, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
        } else {
          osc.type = "square";
          osc.frequency.setValueAtTime(420 + Math.random() * 60, now);
          osc.frequency.exponentialRampToValueAtTime(140, now + 0.025);
          gain.gain.setValueAtTime(0.04, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);
        }
      }

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.095);
    } catch {
      // Ignore audio failures if blocked by browser policy
    }
  }

  function playTestStartSound() {
    try {
      startSoundAudio.currentTime = 0;
      const p = startSoundAudio.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    } catch {
      // Ignore audio failures if blocked by browser policy
    }
  }

  // ---------- Routing ----------
  function navigateTo(route, updateHash = true) {
    if (route === "login" && currentUser) {
      route = "account";
    }
    if (route === "account" && !currentUser) {
      route = "login";
    }

    currentRoute = route;
    setFocused(false);

    qsa(".page").forEach((p) => p.classList.add("hidden"));
    const targetPage = $(`page-${route}`);
    if (targetPage) targetPage.classList.remove("hidden");

    qsa(".nav-btn[data-route]").forEach((btn) => {
      const btnRoute = btn.dataset.route;
      btn.classList.toggle(
        "active",
        btnRoute === route || (btnRoute === "login" && route === "account")
      );
    });

    if (updateHash) {
      history.replaceState(null, "", `#${route}`);
    }

    if (route === "test") {
      if (!testState.finished) {
        setTimeout(() => {
          focusWordsInput();
          updateCaret();
        }, 20);
      } else {
        drawResultsChart();
      }
    } else if (route === "leaderboards") {
      renderPracticeHistory();
    } else if (route === "keyboard") {
      setTimeout(() => $("kbClearBtn")?.blur(), 10);
    } else if (route === "settings") {
      renderSettingsPage();
    } else if (route === "account") {
      renderAccountPage();
    }
  }

  // ---------- Config Bar Rendering ----------
  function renderConfigBar() {
    const puncBtn = $("btnPunctuation");
    const numBtn = $("btnNumbers");
    const modGroup = $("configModifiers");
    const spacerLeft = $("spacerLeft");
    const spacerRight = $("spacerRight");
    const subGroup = $("configSubOptions");

    puncBtn.classList.toggle("active", settings.punctuation);
    numBtn.classList.toggle("active", settings.numbers);

    const disableMods = settings.mode === "quote" || settings.mode === "custom";
    puncBtn.classList.toggle("disabled", disableMods);
    numBtn.classList.toggle("disabled", disableMods);

    const hideSideGroups = settings.mode === "zen";
    modGroup.classList.toggle("hidden", hideSideGroups);
    spacerLeft.classList.toggle("hidden", hideSideGroups);
    spacerRight.classList.toggle("hidden", hideSideGroups);
    subGroup.classList.toggle("hidden", hideSideGroups);

    qsa("#configModes .text-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.mode === settings.mode);
    });

    subGroup.innerHTML = "";
    if (settings.mode === "time") {
      const presets = [15, 30, 60, 120];
      presets.forEach((sec) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = `text-btn${settings.time === sec ? " active" : ""}`;
        b.textContent = sec;
        b.addEventListener("click", () => {
          settings.time = sec;
          saveSettings();
          restartTest();
        });
        subGroup.appendChild(b);
      });
      const customBtn = document.createElement("button");
      customBtn.type = "button";
      customBtn.className = `text-btn${!presets.includes(settings.time) ? " active" : ""}`;
      customBtn.title = "Custom time";
      customBtn.innerHTML = `<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><path d="M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z"/></svg>`;
      customBtn.addEventListener("click", openCustomDurationModal);
      subGroup.appendChild(customBtn);
    } else if (settings.mode === "words") {
      const presets = [10, 25, 50, 100];
      presets.forEach((cnt) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = `text-btn${settings.words === cnt ? " active" : ""}`;
        b.textContent = cnt;
        b.addEventListener("click", () => {
          settings.words = cnt;
          saveSettings();
          restartTest();
        });
        subGroup.appendChild(b);
      });
      const customBtn = document.createElement("button");
      customBtn.type = "button";
      customBtn.className = `text-btn${!presets.includes(settings.words) ? " active" : ""}`;
      customBtn.title = "Custom word count";
      customBtn.innerHTML = `<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><path d="M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z"/></svg>`;
      customBtn.addEventListener("click", openCustomWordsModal);
      subGroup.appendChild(customBtn);
    } else if (settings.mode === "quote") {
      ["all", "short", "medium", "long", "thicc"].forEach((len) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = `text-btn${settings.quoteLength === len ? " active" : ""}`;
        b.textContent = len;
        b.addEventListener("click", () => {
          settings.quoteLength = len;
          saveSettings();
          restartTest();
        });
        subGroup.appendChild(b);
      });
      const searchBtn = document.createElement("button");
      searchBtn.type = "button";
      searchBtn.className = "text-btn";
      searchBtn.title = "Search quotes";
      searchBtn.innerHTML = `<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>`;
      searchBtn.addEventListener("click", openQuoteSearchModal);
      subGroup.appendChild(searchBtn);
    } else if (settings.mode === "custom") {
      const changeBtn = document.createElement("button");
      changeBtn.type = "button";
      changeBtn.className = "text-btn active";
      changeBtn.textContent = "change";
      changeBtn.addEventListener("click", openCustomTextModal);
      subGroup.appendChild(changeBtn);
    }

    $("languageLabel").textContent = (DATA.languages[settings.language] || DATA.languages.english).label;
    $("zenHint").classList.toggle("hidden", settings.mode !== "zen");
  }

  // ---------- Word Generation ----------
  function buildWordPool(count) {
    const langObj = DATA.languages[settings.language] || DATA.languages.english;
    const base = langObj.words;
    const out = [];
    const puncMarks = [",", ".", ";", "!", "?", ":"];

    for (let i = 0; i < count; i++) {
      if (settings.numbers && Math.random() < 0.14) {
        const len = 1 + Math.floor(Math.random() * 4);
        let numStr = "";
        for (let d = 0; d < len; d++) {
          numStr += Math.floor(Math.random() * 10);
        }
        out.push(numStr);
        continue;
      }

      let w = base[Math.floor(Math.random() * base.length)];
      if (settings.punctuation) {
        if (i === 0 || (out[i - 1] && /[.!?]$/.test(out[i - 1]))) {
          w = w.charAt(0).toUpperCase() + w.slice(1);
        }
        const roll = Math.random();
        if (roll < 0.16) {
          w += puncMarks[Math.floor(Math.random() * puncMarks.length)];
        } else if (roll < 0.21) {
          w = `"${w}"`;
        }
      }
      out.push(w);
    }
    return out;
  }

  function generateTestWords(customWordList = null, forcedQuote = null) {
    testState.activeQuote = null;
    let rawWords = [];

    if (customWordList && customWordList.length > 0) {
      rawWords = customWordList;
    } else if (settings.mode === "zen") {
      rawWords = [""];
    } else if (settings.mode === "quote") {
      const langQuotes = DATA.quotes.filter((q) => !q.lang || q.lang === settings.language);
      const baseQuotes = langQuotes.length > 0 ? langQuotes : DATA.quotes;
      const pool =
        settings.quoteLength === "all"
          ? baseQuotes
          : baseQuotes.filter((q) => q.length === settings.quoteLength);
      const picked = forcedQuote || pool[Math.floor(Math.random() * pool.length)] || baseQuotes[0];
      testState.activeQuote = picked;
      rawWords = picked.text.trim().split(/\s+/);
    } else if (settings.mode === "custom") {
      let arr = settings.customText.trim().split(/\s+/).filter(Boolean);
      if (arr.length === 0) arr = ["custom", "text"];
      if (settings.customRandomize) {
        arr = [...arr].sort(() => Math.random() - 0.5);
      }
      if (settings.customWordLimit > 0) {
        arr = arr.slice(0, settings.customWordLimit);
      }
      rawWords = arr;
    } else if (settings.mode === "words") {
      rawWords = buildWordPool(settings.words);
    } else {
      rawWords = buildWordPool(90);
    }

    testState.words = rawWords.map((w) => ({
      target: w,
      typed: "",
      error: false
    }));
  }

  function renderWords() {
    const wordsEl = $("words");
    wordsEl.innerHTML = "";
    wordsEl.style.transform = "translateY(0px)";
    testState.scrollOffset = 0;

    testState.words.forEach((wordObj, idx) => {
      wordsEl.appendChild(createWordElement(wordObj, idx));
    });

    const qAuthor = $("quoteAuthorBar");
    if (testState.activeQuote) {
      qAuthor.textContent = `— ${testState.activeQuote.source}`;
      qAuthor.classList.remove("hidden");
    } else {
      qAuthor.classList.add("hidden");
    }

    updateLiveMiniStat();
    requestAnimationFrame(() => updateCaret());
  }

  function createWordElement(wordObj, idx) {
    const wordDiv = document.createElement("div");
    wordDiv.className = "word";
    wordDiv.dataset.wordIdx = String(idx);
    syncWordDom(wordDiv, wordObj);
    return wordDiv;
  }

  function syncWordDom(wordDiv, wordObj) {
    wordDiv.innerHTML = "";
    const target = wordObj.target;
    const typed = wordObj.typed;
    wordDiv.classList.toggle("error", wordObj.error && !settings.blindMode);

    if (settings.mode === "zen") {
      for (let i = 0; i < typed.length; i++) {
        const ltr = document.createElement("letter");
        ltr.className = "correct";
        ltr.textContent = typed[i];
        wordDiv.appendChild(ltr);
      }
      return;
    }

    for (let i = 0; i < target.length; i++) {
      const ltr = document.createElement("letter");
      const ch = target[i];
      if (i < typed.length) {
        if (typed[i] === ch || settings.blindMode) {
          ltr.className = "correct";
          ltr.textContent = ch;
        } else {
          ltr.className = "incorrect";
          if (settings.indicateTypos === "replace") {
            ltr.textContent = typed[i];
          } else {
            ltr.textContent = ch;
            if (settings.indicateTypos === "below") {
              ltr.classList.add("typo-below");
              ltr.dataset.typed = typed[i];
            }
          }
        }
      } else {
        ltr.textContent = ch;
      }
      wordDiv.appendChild(ltr);
    }

    if (!settings.hideExtraLetters && typed.length > target.length) {
      for (let i = target.length; i < typed.length; i++) {
        const ltr = document.createElement("letter");
        ltr.className = settings.blindMode ? "correct extra" : "incorrect extra";
        ltr.textContent = typed[i];
        wordDiv.appendChild(ltr);
      }
    }
  }

  // ---------- Caret & Scrolling ----------
  function updateCaret() {
    const caret = $("caret");
    const wrapper = $("wordsWrapper");
    const wordsEl = $("words");
    if (!caret || !wrapper || !wordsEl || testState.finished) return;

    const activeWordEl = wordsEl.children[testState.activeWordIdx];
    if (!activeWordEl) return;

    // 3-line auto-scroll: keep active word on line 1 or 2
    const wordTop = activeWordEl.offsetTop;
    const lineHeight = activeWordEl.offsetHeight + parseFloat(getComputedStyle(activeWordEl).marginTop) + parseFloat(getComputedStyle(activeWordEl).marginBottom);
    const targetScroll = wordTop > lineHeight * 1.4 ? Math.round(wordTop - lineHeight) : 0;
    if (targetScroll !== testState.scrollOffset) {
      testState.scrollOffset = targetScroll;
      wordsEl.style.transform = `translateY(-${targetScroll}px)`;
    }

    const activeWord = testState.words[testState.activeWordIdx];
    const typedLen = activeWord.typed.length;
    const letters = activeWordEl.querySelectorAll("letter");

    let left = 0;
    let top = activeWordEl.offsetTop - testState.scrollOffset;

    if (letters.length === 0) {
      left = activeWordEl.offsetLeft;
    } else if (typedLen < letters.length) {
      const targetLetter = letters[typedLen];
      left = activeWordEl.offsetLeft + targetLetter.offsetLeft;
      top = activeWordEl.offsetTop + targetLetter.offsetTop - testState.scrollOffset;
    } else {
      const lastLetter = letters[letters.length - 1];
      left = activeWordEl.offsetLeft + lastLetter.offsetLeft + lastLetter.offsetWidth;
      top = activeWordEl.offsetTop + lastLetter.offsetTop - testState.scrollOffset;
    }

    caret.style.left = `${left}px`;
    caret.style.top = `${top}px`;
  }

  function pulseCaretSolid() {
    const caret = $("caret");
    caret.classList.remove("blink");
    clearTimeout(testState.idleCaretTimer);
    testState.idleCaretTimer = setTimeout(() => {
      caret.classList.add("blink");
    }, 500);
  }

  // ---------- Focus Mode & Out of Focus ----------
  function setFocused(isFocused) {
    if (isFocused) {
      document.documentElement.dataset.focused = "true";
    } else {
      delete document.documentElement.dataset.focused;
    }
  }

  function focusWordsInput() {
    const inp = $("wordsInput");
    if (inp && currentRoute === "test" && !testState.finished && !isAnyModalOpen()) {
      inp.focus({ preventScroll: true });
      $("outOfFocusOverlay").classList.add("hidden");
    }
  }

  // ---------- Live Stats & Timer ----------
  function computeCurrentMetrics() {
    const elapsedMs = Math.max(250, (testState.finished ? testState.endTime : performance.now()) - testState.startTime);
    const minutes = elapsedMs / 60000;

    let correctChars = 0;
    let incorrectChars = 0;
    let extraChars = 0;
    let missedChars = 0;
    let rawChars = 0;

    testState.words.forEach((w, idx) => {
      if (idx > testState.activeWordIdx) return;
      if (settings.mode === "zen") {
        correctChars += w.typed.length + (idx < testState.activeWordIdx ? 1 : 0);
        rawChars += w.typed.length + (idx < testState.activeWordIdx ? 1 : 0);
        return;
      }

      const isCompletedWord = idx < testState.activeWordIdx || testState.finished;
      let wordAllCorrect = w.typed.length === w.target.length;

      const minLen = Math.min(w.target.length, w.typed.length);
      for (let i = 0; i < minLen; i++) {
        if (w.typed[i] === w.target[i]) {
          correctChars++;
        } else {
          incorrectChars++;
          wordAllCorrect = false;
        }
      }
      if (w.typed.length > w.target.length) {
        extraChars += w.typed.length - w.target.length;
        wordAllCorrect = false;
      }
      if (isCompletedWord && w.typed.length < w.target.length) {
        missedChars += w.target.length - w.typed.length;
        wordAllCorrect = false;
      }
      if (isCompletedWord && idx < testState.activeWordIdx) {
        if (wordAllCorrect) correctChars++; // space
        rawChars++;
      }
      rawChars += w.typed.length;
    });

    const wpm = Math.max(0, Math.round(correctChars / 5 / minutes));
    const raw = Math.max(0, Math.round(rawChars / 5 / minutes));
    const acc =
      testState.keystrokesTotal > 0
        ? Math.round((testState.keystrokesCorrect / testState.keystrokesTotal) * 100)
        : 100;

    return {
      wpm,
      raw,
      acc,
      correctChars,
      incorrectChars,
      extraChars,
      missedChars,
      elapsedSec: elapsedMs / 1000
    };
  }

  function updateLiveMiniStat() {
    const mini = $("liveStatsMini");
    if (settings.mode === "time") {
      mini.textContent = String(testState.timeLeft);
    } else if (settings.mode === "words" || settings.mode === "quote" || settings.mode === "custom") {
      mini.textContent = `${Math.min(testState.activeWordIdx + 1, testState.words.length)}/${testState.words.length}`;
    } else {
      mini.textContent = String(testState.activeWordIdx);
    }

    if (testState.active && (settings.liveWpm || settings.liveAcc)) {
      const m = computeCurrentMetrics();
      $("liveWpmInline").textContent = `${m.wpm} wpm`;
      $("liveAccInline").textContent = `${m.acc}%`;
    } else {
      $("liveWpmInline").textContent = "0 wpm";
      $("liveAccInline").textContent = "100%";
    }
  }

  function startTestIfNeeded() {
    if (testState.active || testState.finished) return;
    testState.active = true;
    playTestStartSound();
    testState.startTime = performance.now();
    testState.elapsedSec = 0;
    testState.perSecond = [];
    testState.errorsInCurrentSec = 0;

    if (currentUser) {
      currentUser.testsStarted = (currentUser.testsStarted || 0) + 1;
      saveCurrentUser();
    }

    if (settings.mode === "time") {
      testState.timeLeft = settings.time;
      updateLiveMiniStat();
      testState.timerId = setInterval(() => {
        testState.timeLeft--;
        updateLiveMiniStat();
        if (testState.timeLeft <= 0) {
          finishTest();
        }
      }, 1000);
    }

    testState.secondIntervalId = setInterval(() => {
      testState.elapsedSec++;
      const m = computeCurrentMetrics();
      const prev = testState.perSecond[testState.perSecond.length - 1];
      const burst = prev
        ? Math.max(0, Math.round((m.raw * testState.elapsedSec - prev.raw * (testState.elapsedSec - 1))))
        : m.raw;
      testState.perSecond.push({
        sec: testState.elapsedSec,
        wpm: m.wpm,
        raw: m.raw,
        burst: Math.min(350, Math.max(0, burst)),
        errors: testState.errorsInCurrentSec
      });
      testState.errorsInCurrentSec = 0;
      updateLiveMiniStat();
    }, 1000);
  }

  // ---------- Typing Input Handler ----------
  function handleTypingKeyDown(e) {
    if (currentRoute !== "test" || isAnyModalOpen()) return;

    if (settings.showCapsLock && e.getModifierState) {
      $("capsLockWarning").classList.toggle("hidden", !e.getModifierState("CapsLock"));
    }

    // Quick restart shortcuts
    if (e.key === "Tab") {
      e.preventDefault();
      testState.tabPressedAt = Date.now();
      if (settings.quickRestart === "tab") {
        restartTest();
      } else {
        $("restartTestButton").focus();
      }
      return;
    }

    if (e.key === "Enter") {
      if (Date.now() - testState.tabPressedAt < 1200 || settings.quickRestart === "enter") {
        e.preventDefault();
        restartTest();
        return;
      }
      if (settings.mode === "zen" && e.shiftKey && testState.active) {
        e.preventDefault();
        finishTest();
        return;
      }
    }

    if (testState.finished) return;

    if (e.ctrlKey && e.key.toLowerCase() === "backspace") {
      e.preventDefault();
      handleDeleteWord();
      return;
    }

    if (e.ctrlKey || e.metaKey || e.altKey) return;

    if (e.key === "Backspace") {
      e.preventDefault();
      handleBackspace();
      return;
    }

    if (e.key === " ") {
      e.preventDefault();
      handleSpace();
      return;
    }

    if (e.key.length === 1) {
      e.preventDefault();
      handleChar(e.key);
    }
  }

  function handleChar(ch) {
    focusWordsInput();
    startTestIfNeeded();
    setFocused(true);
    pulseCaretSolid();

    const wordObj = testState.words[testState.activeWordIdx];
    if (!wordObj) return;

    if (settings.mode === "zen") {
      wordObj.typed += ch;
      testState.keystrokesTotal++;
      testState.keystrokesCorrect++;
      playClickSound(false);
      recordReplay(testState.activeWordIdx, wordObj.typed);
      syncWordDom($("words").children[testState.activeWordIdx], wordObj);
      updateCaret();
      return;
    }

    const expectedChar = wordObj.target[wordObj.typed.length];
    const isCorrect = ch === expectedChar;

    if (!isCorrect && settings.stopOnError === "letter") {
      testState.keystrokesTotal++;
      testState.errorsInCurrentSec++;
      playClickSound(true);
      if (settings.difficulty === "master") {
        finishTest(true, "master difficulty");
      }
      return;
    }

    if (wordObj.typed.length >= wordObj.target.length + 12) return;

    testState.keystrokesTotal++;
    if (isCorrect) {
      testState.keystrokesCorrect++;
      playClickSound(false);
    } else {
      testState.errorsInCurrentSec++;
      playClickSound(true);
      if (settings.difficulty === "master") {
        wordObj.typed += ch;
        syncWordDom($("words").children[testState.activeWordIdx], wordObj);
        finishTest(true, "master difficulty");
        return;
      }
    }

    wordObj.typed += ch;
    recordReplay(testState.activeWordIdx, wordObj.typed);
    syncWordDom($("words").children[testState.activeWordIdx], wordObj);
    updateLiveMiniStat();
    updateCaret();

    // Auto-finish if last word in words/quote/custom is completely and correctly typed
    if (
      settings.mode !== "time" &&
      testState.activeWordIdx === testState.words.length - 1 &&
      wordObj.typed === wordObj.target
    ) {
      finishTest();
    }
  }

  function handleSpace() {
    if (!testState.active) return;
    setFocused(true);
    pulseCaretSolid();

    const wordObj = testState.words[testState.activeWordIdx];
    if (!wordObj) return;

    if (settings.mode === "zen") {
      if (wordObj.typed.length === 0) return;
      playClickSound(false);
      testState.activeWordIdx++;
      const newWord = { target: "", typed: "", error: false };
      testState.words.push(newWord);
      $("words").appendChild(createWordElement(newWord, testState.activeWordIdx));
      updateLiveMiniStat();
      updateCaret();
      return;
    }

    if (wordObj.typed.length === 0) {
      if (settings.strictSpace) {
        testState.keystrokesTotal++;
        testState.errorsInCurrentSec++;
        playClickSound(true);
      }
      return;
    }

    const hasMismatch = wordObj.typed !== wordObj.target;
    if (hasMismatch && settings.stopOnError === "word") {
      playClickSound(true);
      return;
    }

    wordObj.error = hasMismatch;
    syncWordDom($("words").children[testState.activeWordIdx], wordObj);

    if (hasMismatch && settings.difficulty === "expert") {
      finishTest(true, "expert difficulty");
      return;
    }

    testState.keystrokesTotal++;
    if (!hasMismatch) testState.keystrokesCorrect++;
    playClickSound(false);

    if (testState.activeWordIdx >= testState.words.length - 1) {
      finishTest();
      return;
    }

    testState.activeWordIdx++;
    // Infinite words in time mode
    if (settings.mode === "time" && testState.words.length - testState.activeWordIdx < 35) {
      const more = buildWordPool(40);
      more.forEach((w) => {
        const obj = { target: w, typed: "", error: false };
        const newIdx = testState.words.length;
        testState.words.push(obj);
        $("words").appendChild(createWordElement(obj, newIdx));
      });
    }

    updateLiveMiniStat();
    updateCaret();
  }

  function handleBackspace() {
    if (!testState.active && testState.activeWordIdx === 0 && testState.words[0]?.typed === "") return;
    if (settings.confidenceMode === "max") return;
    pulseCaretSolid();

    const currentWord = testState.words[testState.activeWordIdx];
    if (currentWord.typed.length > 0) {
      currentWord.typed = currentWord.typed.slice(0, -1);
      playClickSound(false);
      recordReplay(testState.activeWordIdx, currentWord.typed);
      syncWordDom($("words").children[testState.activeWordIdx], currentWord);
      updateCaret();
      return;
    }

    if (testState.activeWordIdx > 0 && settings.confidenceMode === "off") {
      const prevWord = testState.words[testState.activeWordIdx - 1];
      if (prevWord.error || settings.freedomMode || settings.mode === "zen") {
        testState.activeWordIdx--;
        prevWord.error = false;
        playClickSound(false);
        syncWordDom($("words").children[testState.activeWordIdx], prevWord);
        updateLiveMiniStat();
        updateCaret();
      }
    }
  }

  function handleDeleteWord() {
    if (settings.confidenceMode === "max") return;
    const currentWord = testState.words[testState.activeWordIdx];
    if (currentWord && currentWord.typed.length > 0) {
      currentWord.typed = "";
      playClickSound(false);
      syncWordDom($("words").children[testState.activeWordIdx], currentWord);
      updateCaret();
    } else if (testState.activeWordIdx > 0 && settings.confidenceMode === "off") {
      const prevWord = testState.words[testState.activeWordIdx - 1];
      if (prevWord.error || settings.freedomMode) {
        testState.activeWordIdx--;
        prevWord.typed = "";
        prevWord.error = false;
        syncWordDom($("words").children[testState.activeWordIdx], prevWord);
        updateLiveMiniStat();
        updateCaret();
      }
    }
  }

  function recordReplay(wordIdx, typed) {
    testState.replayEvents.push({
      t: Math.round(performance.now() - testState.startTime),
      wordIdx,
      typed
    });
  }

  // ---------- Finish & Restart ----------
  function clearTimers() {
    clearInterval(testState.timerId);
    clearInterval(testState.secondIntervalId);
    testState.timerId = null;
    testState.secondIntervalId = null;
  }

  function finishTest(failed = false, failReason = "") {
    if (testState.finished) return;
    clearTimers();
    testState.active = false;
    testState.finished = true;
    testState.failed = failed;
    testState.failReason = failReason;
    testState.endTime = performance.now();
    setFocused(false);

    // Finalize current active word error state
    const activeW = testState.words[testState.activeWordIdx];
    if (activeW && settings.mode !== "zen" && activeW.typed.length > 0) {
      activeW.error = activeW.typed !== activeW.target;
    }

    const metrics = computeCurrentMetrics();
    const totalSec = Math.max(1, Math.round(metrics.elapsedSec));

    if (testState.perSecond.length === 0) {
      testState.perSecond.push({ sec: 1, wpm: metrics.wpm, raw: metrics.raw, burst: metrics.raw, errors: testState.errorsInCurrentSec });
    } else if (testState.perSecond[testState.perSecond.length - 1].sec < totalSec) {
      testState.perSecond.push({
        sec: totalSec,
        wpm: metrics.wpm,
        raw: metrics.raw,
        burst: metrics.raw,
        errors: testState.errorsInCurrentSec
      });
    }

    // Consistency calculation (100 - CV%)
    const raws = testState.perSecond.map((p) => p.raw).filter((n) => n > 0);
    let consistency = 100;
    if (raws.length > 1) {
      const mean = raws.reduce((a, b) => a + b, 0) / raws.length;
      const variance = raws.reduce((a, b) => a + (b - mean) ** 2, 0) / raws.length;
      const cv = mean > 0 ? (Math.sqrt(variance) / mean) * 100 : 0;
      consistency = Math.max(0, Math.min(100, Math.round(100 - cv)));
    }

    let modeDesc = settings.mode;
    if (settings.mode === "time") modeDesc = `time ${settings.time}`;
    else if (settings.mode === "words") modeDesc = `words ${settings.words}`;
    else if (settings.mode === "quote") modeDesc = `quote ${settings.quoteLength}`;

    const langLabel = (DATA.languages[settings.language] || DATA.languages.english).label;

    const nowDate = new Date();
    const isoDate = `${nowDate.getFullYear()}-${String(nowDate.getMonth() + 1).padStart(2, "0")}-${String(nowDate.getDate()).padStart(2, "0")}`;
    const displayDate = nowDate.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
    const timeOfDay = nowDate.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit" });

    const resultObj = {
      wpm: failed ? 0 : metrics.wpm,
      raw: metrics.raw,
      acc: metrics.acc,
      consistency,
      chars: `${metrics.correctChars}/${metrics.incorrectChars}/${metrics.extraChars}/${metrics.missedChars}`,
      time: totalSec,
      modeDesc,
      langLabel,
      failed,
      failReason,
      isPb: false,
      date: displayDate,
      isoDate,
      timeOfDay,
      perSecond: [...testState.perSecond],
      wordsSnapshot: testState.words.slice(0, testState.activeWordIdx + 1).map((w) => ({ ...w })),
      replayEvents: [...testState.replayEvents]
    };

    if (!failed) {
      const practiceHist = loadPracticeHistory();
      practiceHist.unshift({
        id: Date.now(),
        isoDate,
        date: displayDate,
        timeOfDay,
        duration: `${totalSec}s`,
        wpm: resultObj.wpm,
        raw: resultObj.raw,
        acc: resultObj.acc,
        consistency: resultObj.consistency,
        mode: resultObj.modeDesc,
        language: resultObj.langLabel
      });
      savePracticeHistory(practiceHist);
    }

    if (currentUser && !failed) {
      currentUser.testsCompleted = (currentUser.testsCompleted || 0) + 1;
      currentUser.timeTypingSec = (currentUser.timeTypingSec || 0) + totalSec;
      const gainedXp = Math.max(10, Math.round(metrics.wpm * 0.5 + totalSec * 2));
      currentUser.xp = (currentUser.xp || 0) + gainedXp;

      if (settings.language === "english" && !settings.punctuation && !settings.numbers) {
        const pbKey = settings.mode === "time" ? `time_${settings.time}` : settings.mode === "words" ? `words_${settings.words}` : null;
        if (pbKey && ["time_15", "time_30", "time_60", "time_120", "words_10", "words_25", "words_50", "words_100"].includes(pbKey)) {
          const prevPb = currentUser.pbs[pbKey];
          if (!prevPb || metrics.wpm > prevPb.wpm) {
            currentUser.pbs[pbKey] = { wpm: metrics.wpm, acc: metrics.acc };
            resultObj.isPb = true;
          }
        }
      }

      currentUser.history = currentUser.history || [];
      currentUser.history.unshift({
        wpm: resultObj.wpm,
        raw: resultObj.raw,
        acc: resultObj.acc,
        consistency: resultObj.consistency,
        mode: resultObj.modeDesc,
        date: resultObj.date
      });
      currentUser.history = currentUser.history.slice(0, 30);
      saveCurrentUser();
      updateAccountHeaderUI();
    }

    testState.lastResult = resultObj;
    showResultScreen(resultObj);
  }

  function showResultScreen(res) {
    $("typingTest").classList.add("hidden");
    $("result").classList.remove("hidden");
    $("wordsHistoryPanel").classList.add("hidden");
    $("replayPanel").classList.add("hidden");

    $("resWpm").textContent = String(res.wpm);
    $("resAcc").textContent = `${res.acc}%`;
    $("resTestType").innerHTML = `${res.modeDesc}<br />${res.langLabel}${settings.punctuation ? "<br />punctuation" : ""}${settings.numbers ? "<br />numbers" : ""}`;
    $("resOther").textContent = res.failed ? `failed (${res.failReason})` : res.isPb ? "new pb!" : "-";
    $("resRaw").textContent = String(res.raw);
    $("resChars").textContent = res.chars;
    $("resConsistency").textContent = `${res.consistency}%`;
    $("resTime").textContent = `${res.time}s`;

    const totalSec = currentUser?.timeTypingSec || res.time;
    const h = String(Math.floor(totalSec / 3600)).padStart(2, "0");
    const m = String(Math.floor((totalSec % 3600) / 60)).padStart(2, "0");
    const s = String(totalSec % 60).padStart(2, "0");
    $("resSessionTime").textContent = `${h}:${m}:${s} session`;

    $("resultSignInNotice").classList.toggle("hidden", Boolean(currentUser));
    drawResultsChart();
  }

  function restartTest(customWordList = null, forcedQuote = null) {
    clearTimers();
    testState.active = false;
    testState.finished = false;
    testState.failed = false;
    testState.failReason = "";
    testState.activeWordIdx = 0;
    testState.keystrokesTotal = 0;
    testState.keystrokesCorrect = 0;
    testState.errorsInCurrentSec = 0;
    testState.perSecond = [];
    testState.replayEvents = [];
    testState.timeLeft = settings.time;
    setFocused(false);

    $("result").classList.add("hidden");
    $("typingTest").classList.remove("hidden");
    $("wordsInput").value = "";

    renderConfigBar();
    generateTestWords(customWordList, forcedQuote);
    renderWords();
    focusWordsInput();
  }

  // ---------- Results Chart (HiDPI Canvas) ----------
  function drawResultsChart() {
    const canvas = $("wpmChart");
    const res = testState.lastResult;
    if (!canvas || !res) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.parentElement.getBoundingClientRect();
    const width = Math.max(300, Math.floor(rect.width));
    const height = Math.max(180, Math.floor(rect.height));

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, width, height);

    const cs = getComputedStyle(document.documentElement);
    const mainColor = cs.getPropertyValue("--main-color").trim();
    const subColor = cs.getPropertyValue("--sub-color").trim();
    const subAltColor = cs.getPropertyValue("--sub-alt-color").trim();
    const errorColor = cs.getPropertyValue("--error-color").trim();

    const data = res.perSecond;
    const pad = { top: 14, right: 44, bottom: 28, left: 48 };
    const plotW = width - pad.left - pad.right;
    const plotH = height - pad.top - pad.bottom;

    const allVals = [];
    data.forEach((p) => {
      allVals.push(p.wpm);
      if (chartState.showRaw) allVals.push(p.raw);
      if (chartState.showBurst) allVals.push(p.burst);
    });

    const minY = chartState.scaleZero ? 0 : Math.max(0, Math.floor((Math.min(...allVals) - 10) / 10) * 10);
    const maxY = Math.max(40, Math.ceil((Math.max(...allVals, 20) + 15) / 20) * 20);
    const maxErr = Math.max(3, ...data.map((p) => p.errors));

    const xForIdx = (i) =>
      data.length === 1 ? pad.left + plotW / 2 : pad.left + (i / (data.length - 1)) * plotW;
    const yForWpm = (val) => pad.top + plotH - ((val - minY) / (maxY - minY)) * plotH;
    const yForErr = (val) => pad.top + plotH - (val / maxErr) * plotH;

    // Gridlines + Y labels
    ctx.font = `11px ${cs.getPropertyValue("--font")}`;
    ctx.textBaseline = "middle";
    const steps = 4;
    for (let i = 0; i <= steps; i++) {
      const yVal = minY + ((maxY - minY) / steps) * i;
      const y = yForWpm(yVal);
      ctx.strokeStyle = subAltColor;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(pad.left + plotW, y);
      ctx.stroke();

      ctx.fillStyle = subColor;
      ctx.textAlign = "right";
      ctx.fillText(String(Math.round(yVal)), pad.left - 8, y);

      ctx.textAlign = "left";
      const errLabel = Math.round((maxErr / steps) * i);
      ctx.fillText(String(errLabel), pad.left + plotW + 8, y);
    }

    // X labels
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    const labelStep = Math.max(1, Math.ceil(data.length / 10));
    data.forEach((p, idx) => {
      if (idx % labelStep === 0 || idx === data.length - 1) {
        ctx.fillStyle = subColor;
        ctx.fillText(String(p.sec), xForIdx(idx), pad.top + plotH + 8);
      }
    });

    // Helper line drawer
    function drawLine(vals, color, dashed = false, lineW = 2, fillDots = false) {
      if (vals.length === 0) return;
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = lineW;
      if (dashed) ctx.setLineDash([5, 4]);
      ctx.beginPath();
      vals.forEach((v, i) => {
        const x = xForIdx(i);
        const y = yForWpm(v);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();
      ctx.restore();

      if (fillDots) {
        ctx.fillStyle = color;
        vals.forEach((v, i) => {
          ctx.beginPath();
          ctx.arc(xForIdx(i), yForWpm(v), 3, 0, Math.PI * 2);
          ctx.fill();
        });
      }
    }

    if (chartState.showBurst) {
      drawLine(data.map((d) => d.burst), subColor, false, 1.5, false);
    }
    if (chartState.showRaw) {
      drawLine(data.map((d) => d.raw), subColor, true, 2, false);
    }
    drawLine(data.map((d) => d.wpm), mainColor, false, 2.5, true);

    // Error X markers
    if (chartState.showErrors) {
      ctx.strokeStyle = errorColor;
      ctx.lineWidth = 2;
      data.forEach((d, i) => {
        if (d.errors > 0) {
          const x = xForIdx(i);
          const y = yForErr(d.errors);
          ctx.beginPath();
          ctx.moveTo(x - 3.5, y - 3.5);
          ctx.lineTo(x + 3.5, y + 3.5);
          ctx.moveTo(x + 3.5, y - 3.5);
          ctx.lineTo(x - 3.5, y + 3.5);
          ctx.stroke();
        }
      });
    }

    chartState.points = data.map((d, i) => ({
      ...d,
      x: xForIdx(i),
      y: yForWpm(d.wpm)
    }));
  }

  function setupChartHover() {
    const canvas = $("wpmChart");
    const tip = $("chartTooltip");
    canvas.addEventListener("mousemove", (e) => {
      if (!chartState.points.length) return;
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      let nearest = chartState.points[0];
      let minDist = Infinity;
      chartState.points.forEach((pt) => {
        const d = Math.abs(pt.x - mx);
        if (d < minDist) {
          minDist = d;
          nearest = pt;
        }
      });
      if (minDist > 36) {
        tip.classList.add("hidden");
        return;
      }
      tip.innerHTML = `<strong>${nearest.sec}s</strong><br />wpm: ${nearest.wpm}<br />raw: ${nearest.raw}<br />errors: ${nearest.errors}`;
      tip.classList.remove("hidden");
      tip.style.left = `${Math.min(rect.width - 110, Math.max(8, nearest.x + 10))}px`;
      tip.style.top = `${Math.max(8, nearest.y - 44)}px`;
    });
    canvas.addEventListener("mouseleave", () => tip.classList.add("hidden"));
  }

  // ---------- Results Actions ----------
  function toggleWordsHistory() {
    const panel = $("wordsHistoryPanel");
    const res = testState.lastResult;
    if (!res) return;
    panel.classList.toggle("hidden");
    if (!panel.classList.contains("hidden")) {
      const list = $("wordsHistoryList");
      list.innerHTML = "";
      res.wordsSnapshot.forEach((w) => {
        const span = document.createElement("span");
        span.className = `hist-word${w.error ? " has-error" : ""}`;
        span.textContent = w.typed || w.target;
        span.title = w.target ? `expected: ${w.target}` : w.typed;
        list.appendChild(span);
      });
    }
  }

  let replayTimer = null;
  function toggleReplayPanel() {
    const panel = $("replayPanel");
    const res = testState.lastResult;
    if (!res) return;
    panel.classList.toggle("hidden");
    clearInterval(replayTimer);
    if (!panel.classList.contains("hidden")) {
      renderReplayFrame(-1);
    }
  }

  function renderReplayFrame(upToIdx) {
    const res = testState.lastResult;
    const container = $("replayWords");
    container.innerHTML = "";
    res.wordsSnapshot.forEach((w, idx) => {
      const sp = document.createElement("span");
      sp.className = "hist-word";
      if (idx <= upToIdx) {
        sp.textContent = w.typed || w.target;
        if (w.error) sp.classList.add("has-error");
      } else {
        sp.style.color = "var(--sub-color)";
        sp.textContent = w.target || "...";
      }
      container.appendChild(sp);
    });
  }

  function playReplay() {
    const res = testState.lastResult;
    if (!res || !res.wordsSnapshot.length) return;
    clearInterval(replayTimer);
    let idx = 0;
    const stepMs = Math.max(120, Math.round((res.time * 1000) / Math.max(1, res.wordsSnapshot.length)));
    renderReplayFrame(0);
    $("replayProgress").textContent = "0.0s";
    const started = Date.now();
    replayTimer = setInterval(() => {
      idx++;
      const elapsed = ((Date.now() - started) / 1000).toFixed(1);
      $("replayProgress").textContent = `${elapsed}s`;
      renderReplayFrame(idx);
      if (idx >= res.wordsSnapshot.length - 1) {
        clearInterval(replayTimer);
      }
    }, stepMs);
  }

  function downloadResultScreenshot() {
    const res = testState.lastResult;
    if (!res) return;
    const cs = getComputedStyle(document.documentElement);
    const bg = cs.getPropertyValue("--bg-color").trim();
    const main = cs.getPropertyValue("--main-color").trim();
    const sub = cs.getPropertyValue("--sub-color").trim();
    const text = cs.getPropertyValue("--text-color").trim();

    const c = document.createElement("canvas");
    c.width = 900;
    c.height = 420;
    const ctx = c.getContext("2d");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, c.width, c.height);

    ctx.fillStyle = main;
    ctx.font = "bold 26px sans-serif";
    ctx.fillText("TypeRush", 48, 60);

    ctx.fillStyle = sub;
    ctx.font = "22px monospace";
    ctx.fillText("wpm", 48, 130);
    ctx.fillText("acc", 48, 240);

    ctx.fillStyle = main;
    ctx.font = "bold 72px monospace";
    ctx.fillText(String(res.wpm), 48, 200);
    ctx.fillText(`${res.acc}%`, 48, 310);

    const cols = [
      ["test type", `${res.modeDesc} / ${res.langLabel}`],
      ["raw", String(res.raw)],
      ["characters", res.chars],
      ["consistency", `${res.consistency}%`],
      ["time", `${res.time}s`]
    ];
    cols.forEach(([label, val], i) => {
      const x = 300 + (i % 3) * 200;
      const y = i < 3 ? 160 : 280;
      ctx.fillStyle = sub;
      ctx.font = "18px monospace";
      ctx.fillText(label, x, y);
      ctx.fillStyle = main;
      ctx.font = "28px monospace";
      ctx.fillText(val, x, y + 36);
    });

    ctx.fillStyle = sub;
    ctx.font = "14px monospace";
    ctx.fillText(`theme: ${$("footerThemeName").textContent}  |  ${res.date}`, 48, 382);

    const link = document.createElement("a");
    link.download = `typerush-${res.wpm}wpm.png`;
    link.href = c.toDataURL("image/png");
    link.click();
    showToast("Result card PNG downloaded!");
  }

  // ---------- Practice History ----------
  function renderPracticeHistory() {
    qsa("[data-history-date]").forEach((b) =>
      b.classList.toggle("active", b.dataset.historyDate === historyState.dateFilter)
    );
    qsa("[data-history-sort]").forEach((b) =>
      b.classList.toggle("active", b.dataset.historySort === historyState.sort)
    );

    const nowDate = new Date();
    const todayIso = `${nowDate.getFullYear()}-${String(nowDate.getMonth() + 1).padStart(2, "0")}-${String(nowDate.getDate()).padStart(2, "0")}`;

    let rows = loadPracticeHistory();
    if (historyState.dateFilter === "today") {
      rows = rows.filter((r) => r.isoDate === todayIso);
      $("lbTitle").textContent = "Practice History — Today";
    } else if (historyState.dateFilter !== "all") {
      rows = rows.filter((r) => r.isoDate === historyState.dateFilter);
      $("lbTitle").textContent = `Practice History — ${historyState.dateFilter}`;
    } else {
      $("lbTitle").textContent = "Practice History — All Dates";
    }

    if (historyState.sort === "wpm") {
      rows.sort((a, b) => b.wpm - a.wpm || b.acc - a.acc);
    } else if (historyState.sort === "acc") {
      rows.sort((a, b) => b.acc - a.acc || b.wpm - a.wpm);
    } else {
      rows.sort((a, b) => (b.id || 0) - (a.id || 0));
    }

    const totalCount = rows.length;
    const avgWpm = totalCount > 0 ? Math.round(rows.reduce((s, r) => s + r.wpm, 0) / totalCount) : 0;
    const avgAcc = totalCount > 0 ? Math.round(rows.reduce((s, r) => s + r.acc, 0) / totalCount) : 0;
    $("lbCountdown").textContent = `${totalCount} ${totalCount === 1 ? "session" : "sessions"} · avg ${avgWpm} wpm · avg ${avgAcc}% acc`;

    const perPage = 10;
    const totalPages = Math.max(1, Math.ceil(rows.length / perPage));
    historyState.page = Math.max(1, Math.min(historyState.page, totalPages));
    $("lbPageNum").textContent = `# ${historyState.page}`;

    const tbody = $("lbTableBody");
    tbody.innerHTML = "";
    if (rows.length === 0) {
      tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;color:var(--sub-color);padding:24px 12px;">No previous practice sessions found for this date. Complete a typing test to track your date, time, WPM, and accuracy.</td></tr>`;
      return;
    }

    const slice = rows.slice((historyState.page - 1) * perPage, historyState.page * perPage);
    slice.forEach((row) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${escapeHtml(row.date)}</td>
        <td>${escapeHtml(row.timeOfDay)}<span class="lb-sub">${escapeHtml(row.duration)}</span></td>
        <td><strong style="color:var(--main-color);font-weight:500;">${row.wpm}</strong><span class="lb-sub">${row.raw} raw</span></td>
        <td>${row.acc}%<span class="lb-sub">${row.consistency}%</span></td>
        <td>${escapeHtml(row.mode)}<span class="lb-sub">${escapeHtml(row.language)}</span></td>
      `;
      tbody.appendChild(tr);
    });
  }

  // ---------- Settings Page ----------
  function renderSettingsPage(filterQuery = "") {
    const container = $("settingsGroupsContainer");
    container.innerHTML = "";
    const q = filterQuery.trim().toLowerCase();

    DATA.settingsSchema.forEach((grp) => {
      const matchedItems = grp.items.filter(
        (item) =>
          !q ||
          item.title.toLowerCase().includes(q) ||
          item.desc.toLowerCase().includes(q) ||
          grp.group.toLowerCase().includes(q)
      );
      if (matchedItems.length === 0) return;

      const groupEl = document.createElement("div");
      groupEl.className = "settings-group";
      groupEl.id = `settings-group-${grp.group.replace(/\s+/g, "-")}`;
      groupEl.dataset.group = grp.group;

      const header = document.createElement("div");
      header.className = "settings-group-header";
      header.innerHTML = `<span>${grp.group}</span>`;
      groupEl.appendChild(header);

      matchedItems.forEach((item) => {
        const row = document.createElement("div");
        row.className = "setting-row";

        const info = document.createElement("div");
        info.className = "setting-info";
        info.innerHTML = `<h3>${item.title}</h3><p>${item.desc}</p>`;

        const controls = document.createElement("div");
        controls.className = "setting-controls";

        item.options.forEach((opt) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = `setting-opt-btn${settings[item.key] === opt.value ? " active" : ""}`;
          btn.textContent = opt.label;
          btn.addEventListener("click", () => {
            settings[item.key] = opt.value;
            saveSettings();
            applyAllVisualSettings();
            renderSettingsPage($("settingsSearchInput").value);
            if (!testState.finished) renderWords();
          });
          controls.appendChild(btn);
        });

        row.appendChild(info);
        row.appendChild(controls);
        groupEl.appendChild(row);
      });

      container.appendChild(groupEl);
    });

    renderThemeGrid(q);
    const themeMatches = DATA.themes.some((t) => t.name.toLowerCase().includes(q));
    $("settings-group-theme-grid").classList.toggle("hidden", Boolean(q) && !themeMatches && !"theme presets custom theme".includes(q));
    $("settings-group-danger").classList.toggle("hidden", Boolean(q) && !"danger zone reset settings clear local history personal bests".includes(q));
  }

  function renderThemeGrid(filterQuery = "") {
    const grid = $("themeGrid");
    grid.innerHTML = "";
    const filtered = DATA.themes.filter((t) => !filterQuery || t.name.toLowerCase().includes(filterQuery));

    filtered.forEach((t) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const isActive = !settings.usingCustomTheme && settings.theme === t.id;
      btn.className = `theme-card-btn${isActive ? " active" : ""}`;
      btn.style.backgroundColor = t.bg;
      btn.style.color = t.main;
      btn.innerHTML = `
        <span class="theme-card-left">
          ${isActive ? "★ " : ""}${escapeHtml(t.name)}
        </span>
        <span class="theme-dots">
          <span class="theme-dot" style="background:${t.main}"></span>
          <span class="theme-dot" style="background:${t.sub}"></span>
          <span class="theme-dot" style="background:${t.text}"></span>
        </span>
      `;
      btn.addEventListener("click", () => {
        settings.usingCustomTheme = false;
        settings.theme = t.id;
        applyTheme(t);
        renderThemeGrid($("settingsSearchInput").value.trim().toLowerCase());
        showToast(`Theme changed to ${t.name}`);
      });
      grid.appendChild(btn);
    });
  }

  // ---------- Account & Auth ----------
  function updateAccountHeaderUI() {
    const btn = $("accountBtn");
    const label = $("accountLabel");
    const lvl = $("accountLevel");
    const dropdown = $("accountDropdown");

    if (currentUser) {
      btn.dataset.route = "account";
      label.textContent = currentUser.username;
      label.classList.remove("hidden");
      const levelNum = 1 + Math.floor((currentUser.xp || 0) / 100);
      lvl.textContent = `lvl ${levelNum}`;
      lvl.classList.remove("hidden");
    } else {
      btn.dataset.route = "login";
      label.classList.add("hidden");
      lvl.classList.add("hidden");
      dropdown.classList.add("hidden");
    }
  }

  function renderAccountPage() {
    if (!currentUser) return;
    $("profileAvatar").textContent = currentUser.username.charAt(0).toUpperCase();
    $("profileName").textContent = currentUser.username;
    $("profileJoined").textContent = `Joined ${currentUser.joined} · Local Profile`;

    const xp = currentUser.xp || 0;
    const lvl = 1 + Math.floor(xp / 100);
    const rem = xp % 100;
    $("profileLevel").textContent = `lvl ${lvl}`;
    $("profileXpFill").style.width = `${rem}%`;
    $("profileXpText").textContent = `${rem} / 100 xp`;

    $("profStarted").textContent = String(currentUser.testsStarted || 0);
    $("profCompleted").textContent = String(currentUser.testsCompleted || 0);
    const sec = currentUser.timeTypingSec || 0;
    const hh = String(Math.floor(sec / 3600)).padStart(2, "0");
    const mm = String(Math.floor((sec % 3600) / 60)).padStart(2, "0");
    const ss = String(sec % 60).padStart(2, "0");
    $("profTime").textContent = `${hh}:${mm}:${ss}`;

    const timeGrid = $("pbTimeGrid");
    timeGrid.innerHTML = "";
    [15, 30, 60, 120].forEach((s) => {
      const pb = currentUser.pbs?.[`time_${s}`];
      timeGrid.innerHTML += `
        <div>
          <div class="pb-item-label">${s}s</div>
          <div class="pb-item-val">${pb ? pb.wpm : "-"}</div>
          <div class="pb-item-acc">${pb ? `${pb.acc}%` : "-"}</div>
        </div>
      `;
    });

    const wordsGrid = $("pbWordsGrid");
    wordsGrid.innerHTML = "";
    [10, 25, 50, 100].forEach((w) => {
      const pb = currentUser.pbs?.[`words_${w}`];
      wordsGrid.innerHTML += `
        <div>
          <div class="pb-item-label">${w} words</div>
          <div class="pb-item-val">${pb ? pb.wpm : "-"}</div>
          <div class="pb-item-acc">${pb ? `${pb.acc}%` : "-"}</div>
        </div>
      `;
    });

    const histBody = $("accountHistoryBody");
    histBody.innerHTML = "";
    const hist = currentUser.history || [];
    if (hist.length === 0) {
      histBody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:var(--sub-color)">Complete a test to record history</td></tr>`;
    } else {
      hist.forEach((h) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td>${h.wpm}</td>
          <td>${h.raw}</td>
          <td>${h.acc}%</td>
          <td>${h.consistency}%</td>
          <td>${escapeHtml(h.mode)}</td>
          <td>${escapeHtml(h.date)}</td>
        `;
        histBody.appendChild(tr);
      });
    }
  }

  function setupAuthForms() {
    qsa(".toggle-pw-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const inp = $(btn.dataset.target);
        inp.type = inp.type === "password" ? "text" : "password";
      });
    });

    $("registerForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const err = $("regError");
      const username = $("regUsername").value.trim();
      const email = $("regEmail").value.trim().toLowerCase();
      const verifyEmail = $("regVerifyEmail").value.trim().toLowerCase();
      const password = $("regPassword").value;
      const verifyPassword = $("regVerifyPassword").value;

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (username.length < 3) return showFormError(err, "Username must be at least 3 characters.");
      if (!emailRegex.test(email)) return showFormError(err, "Please enter a valid email address.");
      if (email !== verifyEmail) return showFormError(err, "Emails do not match.");
      if (password.length < 6) return showFormError(err, "Password must be at least 6 characters.");
      if (password !== verifyPassword) return showFormError(err, "Passwords do not match.");

      const db = loadUsersDB();
      if (db.some((u) => u.email === email)) {
        return showFormError(err, "An account with this email already exists.");
      }

      err.classList.add("hidden");
      const newUser = {
        username,
        email,
        password,
        joined: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }),
        xp: 0,
        testsStarted: 0,
        testsCompleted: 0,
        timeTypingSec: 0,
        pbs: {},
        history: []
      };
      db.push(newUser);
      saveUsersDB(db);
      currentUser = newUser;
      saveCurrentUser();
      updateAccountHeaderUI();
      showToast(`Account created! Welcome, ${username}`);
      navigateTo("account");
    });

    $("loginForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const err = $("loginError");
      const email = $("loginEmail").value.trim().toLowerCase();
      const password = $("loginPassword").value;

      if (!email || !password) return showFormError(err, "Please enter email and password.");

      const db = loadUsersDB();
      const found = db.find((u) => u.email === email && u.password === password);
      if (!found) {
        return showFormError(err, "Invalid email or password (register a local account on the left).");
      }

      err.classList.add("hidden");
      currentUser = found;
      saveCurrentUser();
      updateAccountHeaderUI();
      showToast(`Signed in as ${found.username}`);
      navigateTo("account");
    });

    qsa(".oauth-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const provider = btn.dataset.oauth;
        const demoEmail = `${provider.toLowerCase()}@demo.local`;
        const db = loadUsersDB();
        let user = db.find((u) => u.email === demoEmail);
        if (!user) {
          user = {
            username: `${provider}Typist`,
            email: demoEmail,
            password: "",
            joined: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }),
            xp: 140,
            testsStarted: 4,
            testsCompleted: 3,
            timeTypingSec: 95,
            pbs: {},
            history: []
          };
          db.push(user);
          saveUsersDB(db);
        }
        currentUser = user;
        saveCurrentUser();
        updateAccountHeaderUI();
        showToast(`Signed in via ${provider} demo profile`);
        navigateTo("account");
      });
    });

    $("forgotPasswordBtn").addEventListener("click", () => {
      openCenterModal(
        "reset password",
        `
        <p style="color:var(--sub-color);margin:0;">Enter your local account email to reset its password.</p>
        <input type="email" id="resetPwEmail" class="modal-input" placeholder="email" />
        <input type="password" id="resetPwNew" class="modal-input" placeholder="new password (min 6 chars)" />
        <div class="modal-btn-row">
          <button type="button" class="small-pill-btn" id="cancelModalBtn">cancel</button>
          <button type="button" class="accent-btn" id="confirmResetPwBtn">update password</button>
        </div>
        `,
        () => {
          $("cancelModalBtn").onclick = closeCenterModal;
          $("confirmResetPwBtn").onclick = () => {
            const em = $("resetPwEmail").value.trim().toLowerCase();
            const np = $("resetPwNew").value;
            const db = loadUsersDB();
            const u = db.find((x) => x.email === em);
            if (!u) return showToast("No local account found for that email", true);
            if (np.length < 6) return showToast("Password must be at least 6 characters", true);
            u.password = np;
            saveUsersDB(db);
            closeCenterModal();
            showToast("Local password updated!");
          };
        }
      );
    });

    $("accountSignOutBtn").addEventListener("click", signOut);
  }

  function showFormError(el, msg) {
    el.textContent = msg;
    el.classList.remove("hidden");
  }

  function signOut() {
    currentUser = null;
    saveCurrentUser();
    updateAccountHeaderUI();
    showToast("Signed out");
    navigateTo("login");
  }

  // ---------- Command Line ----------
  const cmdState = {
    open: false,
    submenu: null, // null | 'theme' | 'language' | 'difficulty' | 'caret' | 'sound'
    selectedIdx: 0,
    items: [],
    prevThemeSnapshot: null
  };

  function buildCommandItems() {
    if (cmdState.submenu === "theme") {
      return DATA.themes.map((t) => ({
        label: t.name,
        rightHtml: `<span class="theme-dots"><span class="theme-dot" style="background:${t.main}"></span><span class="theme-dot" style="background:${t.sub}"></span><span class="theme-dot" style="background:${t.text}"></span></span>`,
        onHover: () => applyTheme(t, false),
        action: () => {
          settings.usingCustomTheme = false;
          settings.theme = t.id;
          cmdState.prevThemeSnapshot = null;
          applyTheme(t, true);
          closeCommandLine();
          showToast(`Theme: ${t.name}`);
        }
      }));
    }

    if (cmdState.submenu === "language") {
      return Object.entries(DATA.languages).map(([id, obj]) => ({
        label: obj.label,
        sub: settings.language === id ? "active" : "",
        action: () => {
          settings.language = id;
          if (settings.mode === "custom" || settings.mode === "zen") {
            settings.mode = "time";
          }
          saveSettings();
          closeCommandLine();
          restartTest();
          showToast(`Language: ${obj.label}`);
        }
      }));
    }

    if (cmdState.submenu === "difficulty") {
      return ["normal", "expert", "master"].map((d) => ({
        label: d,
        sub: settings.difficulty === d ? "active" : "",
        action: () => {
          settings.difficulty = d;
          saveSettings();
          applyAllVisualSettings();
          closeCommandLine();
          showToast(`Difficulty: ${d}`);
        }
      }));
    }

    if (cmdState.submenu === "caret") {
      return ["off", "default", "block", "outline", "underline"].map((c) => ({
        label: c,
        sub: settings.caretStyle === c ? "active" : "",
        action: () => {
          settings.caretStyle = c;
          saveSettings();
          applyAllVisualSettings();
          closeCommandLine();
        }
      }));
    }

    if (cmdState.submenu === "sound") {
      return ["off", "click", "beep", "pop", "nk_cream"].map((s) => ({
        label: s.replace("_", " "),
        sub: settings.soundOnClick === s ? "active" : "",
        action: () => {
          settings.soundOnClick = s;
          saveSettings();
          closeCommandLine();
          playClickSound(false);
        }
      }));
    }

    return [
      { label: "Theme...", sub: $("footerThemeName").textContent, action: () => openCommandSubmenu("theme") },
      { label: "Language...", sub: (DATA.languages[settings.language] || DATA.languages.english).label, action: () => openCommandSubmenu("language") },
      { label: "Test Difficulty...", sub: settings.difficulty, action: () => openCommandSubmenu("difficulty") },
      { label: "Caret Style...", sub: settings.caretStyle, action: () => openCommandSubmenu("caret") },
      { label: "Sound on Click...", sub: settings.soundOnClick, action: () => openCommandSubmenu("sound") },
      { label: "Toggle Punctuation", sub: settings.punctuation ? "on" : "off", action: () => { settings.punctuation = !settings.punctuation; saveSettings(); closeCommandLine(); restartTest(); } },
      { label: "Toggle Numbers", sub: settings.numbers ? "on" : "off", action: () => { settings.numbers = !settings.numbers; saveSettings(); closeCommandLine(); restartTest(); } },
      { label: "Toggle Key Tips", sub: settings.showKeyTips ? "show" : "hide", action: () => { settings.showKeyTips = !settings.showKeyTips; saveSettings(); applyAllVisualSettings(); closeCommandLine(); } },
      { label: "Toggle Colorful Mode", sub: settings.colorfulMode ? "on" : "off", action: () => { settings.colorfulMode = !settings.colorfulMode; saveSettings(); applyAllVisualSettings(); closeCommandLine(); } },
      { label: "Restart Test", sub: "tab + enter", action: () => { closeCommandLine(); navigateTo("test"); restartTest(); } },
      { label: "Go to Practice History", sub: "page", action: () => { closeCommandLine(); navigateTo("leaderboards"); } },
      { label: "Go to 3D Keyboard", sub: "page", action: () => { closeCommandLine(); navigateTo("keyboard"); } },
      { label: "Go to About", sub: "page", action: () => { closeCommandLine(); navigateTo("about"); } },
      { label: "Go to Settings", sub: "page", action: () => { closeCommandLine(); navigateTo("settings"); } }
    ];
  }

  function openCommandSubmenu(sub) {
    cmdState.submenu = sub;
    cmdState.selectedIdx = 0;
    $("cmdSearchInput").value = "";
    $("cmdSearchInput").placeholder = `${sub.charAt(0).toUpperCase() + sub.slice(1)}...`;
    renderCommandList();
  }

  function openCommandLine(initialSubmenu = null) {
    cmdState.open = true;
    cmdState.submenu = initialSubmenu;
    cmdState.selectedIdx = 0;
    cmdState.prevThemeSnapshot = settings.usingCustomTheme
      ? { ...settings.customTheme, name: "custom" }
      : getThemeObj(settings.theme);

    $("commandLineModal").classList.remove("hidden");
    $("cmdSearchInput").value = "";
    $("cmdSearchInput").placeholder = initialSubmenu ? `${initialSubmenu}...` : "Search...";
    renderCommandList();
    $("cmdSearchInput").focus();
  }

  function closeCommandLine() {
    if (!cmdState.open) return;
    if (cmdState.prevThemeSnapshot) {
      applyTheme(cmdState.prevThemeSnapshot, false);
      cmdState.prevThemeSnapshot = null;
    }
    cmdState.open = false;
    $("commandLineModal").classList.add("hidden");
    if (currentRoute === "test") focusWordsInput();
  }

  function renderCommandList() {
    const q = $("cmdSearchInput").value.trim().toLowerCase();
    const all = buildCommandItems();
    const filtered = all.filter((item) => item.label.toLowerCase().includes(q));
    cmdState.items = filtered;
    if (cmdState.selectedIdx >= filtered.length) cmdState.selectedIdx = 0;

    const listEl = $("cmdList");
    listEl.innerHTML = "";
    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="cmd-item" style="color:var(--sub-color)">No matches found</div>`;
      return;
    }

    filtered.forEach((item, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `cmd-item${idx === cmdState.selectedIdx ? " selected" : ""}`;
      btn.innerHTML = `
        <span>${escapeHtml(item.label)}</span>
        ${item.rightHtml || (item.sub ? `<span class="cmd-item-sub">${escapeHtml(item.sub)}</span>` : "")}
      `;
      btn.addEventListener("mouseenter", () => {
        cmdState.selectedIdx = idx;
        qsa(".cmd-item", listEl).forEach((el, j) => el.classList.toggle("selected", j === idx));
        if (item.onHover) item.onHover();
      });
      btn.addEventListener("click", item.action);
      listEl.appendChild(btn);
    });
  }

  // ---------- Center Modals ----------
  function openCenterModal(title, htmlBody, onMount = null) {
    $("centerModalTitle").textContent = title;
    $("centerModalBody").innerHTML = htmlBody;
    $("centerModal").classList.remove("hidden");
    if (onMount) onMount();
  }

  function closeCenterModal() {
    $("centerModal").classList.add("hidden");
    if (currentRoute === "test" && !testState.finished) focusWordsInput();
  }

  function openCustomDurationModal() {
    openCenterModal(
      "test duration",
      `
      <p style="margin:0;color:var(--sub-color)">Enter custom duration in seconds (5 - 600).</p>
      <input type="number" id="customDurationInput" class="modal-input" min="5" max="600" value="${settings.time}" />
      <div class="modal-btn-row">
        <button type="button" class="small-pill-btn" id="cancelModalBtn">cancel</button>
        <button type="button" class="accent-btn" id="saveCustomDurBtn">ok</button>
      </div>
      `,
      () => {
        $("cancelModalBtn").onclick = closeCenterModal;
        $("saveCustomDurBtn").onclick = () => {
          const val = parseInt($("customDurationInput").value, 10);
          if (isNaN(val) || val < 5 || val > 600) {
            return showToast("Enter a duration between 5 and 600 seconds", true);
          }
          settings.time = val;
          saveSettings();
          closeCenterModal();
          restartTest();
        };
      }
    );
  }

  function openCustomWordsModal() {
    openCenterModal(
      "word amount",
      `
      <p style="margin:0;color:var(--sub-color)">Enter custom word count (5 - 500).</p>
      <input type="number" id="customWordsInput" class="modal-input" min="5" max="500" value="${settings.words}" />
      <div class="modal-btn-row">
        <button type="button" class="small-pill-btn" id="cancelModalBtn">cancel</button>
        <button type="button" class="accent-btn" id="saveCustomWordsBtn">ok</button>
      </div>
      `,
      () => {
        $("cancelModalBtn").onclick = closeCenterModal;
        $("saveCustomWordsBtn").onclick = () => {
          const val = parseInt($("customWordsInput").value, 10);
          if (isNaN(val) || val < 5 || val > 500) {
            return showToast("Enter a word count between 5 and 500", true);
          }
          settings.words = val;
          saveSettings();
          closeCenterModal();
          restartTest();
        };
      }
    );
  }

  function openCustomTextModal() {
    openCenterModal(
      "custom text",
      `
      <textarea id="customTextArea" class="modal-textarea" placeholder="Paste or type your custom text...">${escapeHtml(settings.customText)}</textarea>
      <label class="remember-row"><input type="checkbox" id="customRandChk" ${settings.customRandomize ? "checked" : ""}/> randomize word order</label>
      <div class="modal-btn-row">
        <button type="button" class="small-pill-btn" id="cancelModalBtn">cancel</button>
        <button type="button" class="accent-btn" id="saveCustomTextBtn">ok</button>
      </div>
      `,
      () => {
        $("cancelModalBtn").onclick = closeCenterModal;
        $("saveCustomTextBtn").onclick = () => {
          const txt = $("customTextArea").value.trim();
          if (!txt) return showToast("Custom text cannot be empty", true);
          settings.customText = txt;
          settings.customRandomize = $("customRandChk").checked;
          saveSettings();
          closeCenterModal();
          restartTest();
        };
      }
    );
  }

  function openQuoteSearchModal() {
    const renderQuotes = (q = "") => {
      const list = DATA.quotes.filter(
        (qt) => qt.text.toLowerCase().includes(q) || qt.source.toLowerCase().includes(q)
      );
      $("quoteSearchResults").innerHTML = list
        .map(
          (qt) => `
          <button type="button" class="quote-pick-item" data-quote-id="${qt.id}">
            <strong>${escapeHtml(qt.source)} (${qt.length})</strong>
            <span style="font-size:0.78rem;opacity:0.8">${escapeHtml(qt.text.slice(0, 95))}${qt.text.length > 95 ? "..." : ""}</span>
          </button>
        `
        )
        .join("");
      qsa(".quote-pick-item", $("quoteSearchResults")).forEach((b) => {
        b.onclick = () => {
          const picked = DATA.quotes.find((x) => x.id === Number(b.dataset.quoteId));
          closeCenterModal();
          restartTest(null, picked);
        };
      });
    };

    openCenterModal(
      "quote search",
      `
      <input type="text" id="quoteSearchInput" class="modal-input" placeholder="Search quotes or authors..." />
      <div id="quoteSearchResults" style="display:flex;flex-direction:column;gap:8px;max-height:300px;overflow-y:auto;"></div>
      `,
      () => {
        renderQuotes("");
        $("quoteSearchInput").addEventListener("input", (e) => renderQuotes(e.target.value.trim().toLowerCase()));
      }
    );
  }

  function openMobileSettingsModal() {
    const modesHtml = ["time", "words", "quote", "zen", "custom"]
      .map((m) => `<button type="button" class="mobile-modal-opt${settings.mode === m ? " active" : ""}" data-mmode="${m}">${m}</button>`)
      .join("");

    let subHtml = "";
    if (settings.mode === "time") {
      subHtml = [15, 30, 60, 120]
        .map((s) => `<button type="button" class="mobile-modal-opt${settings.time === s ? " active" : ""}" data-mtime="${s}">${s}</button>`)
        .join("");
    } else if (settings.mode === "words") {
      subHtml = [10, 25, 50, 100]
        .map((w) => `<button type="button" class="mobile-modal-opt${settings.words === w ? " active" : ""}" data-mwords="${w}">${w}</button>`)
        .join("");
    } else if (settings.mode === "quote") {
      subHtml = ["all", "short", "medium", "long", "thicc"]
        .map((l) => `<button type="button" class="mobile-modal-opt${settings.quoteLength === l ? " active" : ""}" data-mqlen="${l}">${l}</button>`)
        .join("");
    }

    openCenterModal(
      "test settings",
      `
      <div class="mobile-modal-group">
        <button type="button" class="mobile-modal-opt${settings.punctuation ? " active" : ""}" id="mTogglePunc">@ punctuation</button>
        <button type="button" class="mobile-modal-opt${settings.numbers ? " active" : ""}" id="mToggleNums"># numbers</button>
      </div>
      <div class="mobile-modal-group">${modesHtml}</div>
      ${subHtml ? `<div class="mobile-modal-group">${subHtml}</div>` : ""}
      `,
      () => {
        $("mTogglePunc").onclick = () => {
          settings.punctuation = !settings.punctuation;
          saveSettings();
          closeCenterModal();
          restartTest();
        };
        $("mToggleNums").onclick = () => {
          settings.numbers = !settings.numbers;
          saveSettings();
          closeCenterModal();
          restartTest();
        };
        qsa("[data-mmode]").forEach((b) => {
          b.onclick = () => {
            settings.mode = b.dataset.mmode;
            saveSettings();
            closeCenterModal();
            restartTest();
          };
        });
        qsa("[data-mtime]").forEach((b) => {
          b.onclick = () => {
            settings.time = Number(b.dataset.mtime);
            saveSettings();
            closeCenterModal();
            restartTest();
          };
        });
        qsa("[data-mwords]").forEach((b) => {
          b.onclick = () => {
            settings.words = Number(b.dataset.mwords);
            saveSettings();
            closeCenterModal();
            restartTest();
          };
        });
        qsa("[data-mqlen]").forEach((b) => {
          b.onclick = () => {
            settings.quoteLength = b.dataset.mqlen;
            saveSettings();
            closeCenterModal();
            restartTest();
          };
        });
      }
    );
  }

  function openInfoModal(type) {
    const contentMap = {
      contact: { title: "contact", body: "Questions, bug reports, or feedback? Reach out at <strong>contact@typerush.local</strong> or join the community channels." },
      support: { title: "support TypeRush", body: "Thank you for supporting minimalistic typing tools! Your feedback, theme suggestions, and word-list contributions keep the community growing." },
      github: { title: "github", body: "TypeRush is an open-source typing platform built with web standards. This local edition runs completely offline in pure HTML5, CSS3, and Vanilla JavaScript." },
      discord: { title: "discord community", body: "Connect with fellow typists, share high-WPM runs, compare mechanical switches, and discover new themes in the TypeRush Discord." },
      twitter: { title: "twitter / x", body: "Follow release highlights, new themes, and community milestones (@typerushgame)." },
      terms: { title: "terms of service", body: "This frontend recreation stores all preferences, profiles, and test history locally inside your browser's localStorage with no external servers." },
      security: { title: "security", body: "Zero backend requests or external tracking scripts are executed. All data remains strictly on your local device." },
      privacy: { title: "privacy policy", body: "No cookies, analytics, or personal information leave your browser. Clearing site data removes all local history." },
      store: { title: "TypeRush merch store", body: "Desk mats, keycaps, hoodies, and minimalist apparel inspired by classic keyboard aesthetics." },
      version: { title: `changelog — ${DATA.version}`, body: "<strong>What's new:</strong><br/>• 23 authentic color palettes + live Command Line preview<br/>• Custom HiDPI WPM/Raw/Burst/Error canvas chart<br/>• Words history &amp; test replay playback<br/>• Full offline local profile &amp; PB tracking" }
    };
    const item = contentMap[type] || contentMap.contact;
    openCenterModal(
      item.title,
      `<p style="margin:0;line-height:1.6;">${item.body}</p><div class="modal-btn-row"><button type="button" class="accent-btn" id="okInfoBtn">close</button></div>`,
      () => { $("okInfoBtn").onclick = closeCenterModal; }
    );
  }

  // ---------- Notifications Drawer ----------
  function renderNotifications() {
    const annList = $("announcementsList");
    const notList = $("notificationsList");
    annList.innerHTML = "";
    notList.innerHTML = "";

    DATA.notifications.forEach((n) => {
      const card = document.createElement("div");
      card.className = "notif-card";
      card.innerHTML = `
        <div class="notif-card-head"><strong>${escapeHtml(n.title)}</strong><span class="notif-card-date">${escapeHtml(n.date)}</span></div>
        <div class="notif-card-body">${escapeHtml(n.body)}</div>
      `;
      if (n.category === "announcements") annList.appendChild(card);
      else notList.appendChild(card);
    });
  }

  function isAnyModalOpen() {
    return (
      cmdState.open ||
      !$("centerModal").classList.contains("hidden") ||
      !$("notificationsBackdrop").classList.contains("hidden")
    );
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ---------- Event Wiring ----------
  function bindEvents() {
    // Banner
    $("closeBannerBtn").addEventListener("click", () => {
      $("topBanner").classList.add("hidden");
      settings.bannerDismissed = true;
      saveSettings();
    });
    $("bannerLinkBtn").addEventListener("click", () => openInfoModal("store"));

    // Logo & Nav
    $("logoLink").addEventListener("click", (e) => {
      e.preventDefault();
      navigateTo("test");
      restartTest();
    });

    qsa(".nav-btn[data-route]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const route = btn.dataset.route;
        if (route === "login" && currentUser) {
          e.stopPropagation();
          $("accountDropdown").classList.toggle("hidden");
          return;
        }
        navigateTo(route);
      });
    });

    qsa("[data-account-action]").forEach((btn) => {
      btn.addEventListener("click", () => {
        $("accountDropdown").classList.add("hidden");
        const act = btn.dataset.accountAction;
        if (act === "profile") navigateTo("account");
        else if (act === "settings") navigateTo("settings");
        else if (act === "logout") signOut();
      });
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".account-menu-wrap")) {
        $("accountDropdown").classList.add("hidden");
      }
    });

    // Test Config
    $("btnPunctuation").addEventListener("click", () => {
      settings.punctuation = !settings.punctuation;
      saveSettings();
      restartTest();
    });
    $("btnNumbers").addEventListener("click", () => {
      settings.numbers = !settings.numbers;
      saveSettings();
      restartTest();
    });

    qsa("#configModes .text-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        settings.mode = btn.dataset.mode;
        saveSettings();
        restartTest();
      });
    });

    $("shareConfigBtn").addEventListener("click", () => {
      const url = `${location.origin}${location.pathname}#test?mode=${settings.mode}&time=${settings.time}&words=${settings.words}&lang=${settings.language}`;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).catch(() => {});
      }
      showToast("Test config link copied to clipboard!");
    });

    $("mobileTestConfigBtn").addEventListener("click", openMobileSettingsModal);
    $("languageBtn").addEventListener("click", () => openCommandLine("language"));
    $("difficultyBadge").addEventListener("click", () => openCommandLine("difficulty"));

    // Words Wrapper & Typing
    $("wordsWrapper").addEventListener("click", () => focusWordsInput());
    $("outOfFocusOverlay").addEventListener("click", () => focusWordsInput());
    $("wordsInput").addEventListener("blur", () => {
      if (currentRoute === "test" && !testState.finished && !isAnyModalOpen() && settings.showOutOfFocus) {
        setTimeout(() => {
          if (document.activeElement !== $("wordsInput") && currentRoute === "test" && !isAnyModalOpen() && !testState.finished) {
            $("outOfFocusOverlay").classList.remove("hidden");
            setFocused(false);
          }
        }, 120);
      }
    });

    document.addEventListener("keydown", (e) => {
      // Command line shortcut: Esc or Ctrl+Shift+P
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "p") {
        e.preventDefault();
        if (cmdState.open) closeCommandLine();
        else openCommandLine();
        return;
      }

      if (e.key === "Escape") {
        if (cmdState.open) {
          e.preventDefault();
          closeCommandLine();
          return;
        }
        if (!$("centerModal").classList.contains("hidden")) {
          e.preventDefault();
          closeCenterModal();
          return;
        }
        if (!$("notificationsBackdrop").classList.contains("hidden")) {
          e.preventDefault();
          $("notificationsBackdrop").classList.add("hidden");
          return;
        }
        if (currentRoute === "test" && settings.quickRestart === "esc") {
          e.preventDefault();
          restartTest();
          return;
        }
        e.preventDefault();
        openCommandLine();
        return;
      }

      if (cmdState.open) {
        if (e.key === "ArrowDown") {
          e.preventDefault();
          cmdState.selectedIdx = (cmdState.selectedIdx + 1) % Math.max(1, cmdState.items.length);
          renderCommandList();
          const sel = cmdState.items[cmdState.selectedIdx];
          if (sel?.onHover) sel.onHover();
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          cmdState.selectedIdx = (cmdState.selectedIdx - 1 + cmdState.items.length) % Math.max(1, cmdState.items.length);
          renderCommandList();
          const sel = cmdState.items[cmdState.selectedIdx];
          if (sel?.onHover) sel.onHover();
        } else if (e.key === "Enter") {
          e.preventDefault();
          const sel = cmdState.items[cmdState.selectedIdx];
          if (sel) sel.action();
        }
        return;
      }

      if (currentRoute === "keyboard") {
        handleKeyboardTesterKeyDown(e);
        return;
      }

      handleTypingKeyDown(e);
    });

    document.addEventListener("keyup", (e) => {
      if (currentRoute === "keyboard" && !isAnyModalOpen()) {
        handleKeyboardTesterKeyUp(e);
      }
    });

    document.addEventListener("mousemove", () => {
      if (document.documentElement.dataset.focused === "true") {
        setFocused(false);
      }
    });

    $("restartTestButton").addEventListener("click", () => restartTest());

    // Results Actions
    $("resNextBtn").addEventListener("click", () => restartTest());
    $("resRepeatBtn").addEventListener("click", () => {
      const sameWords = testState.words.map((w) => w.target).filter(Boolean);
      restartTest(sameWords, testState.activeQuote);
    });
    $("resPracticeBtn").addEventListener("click", () => {
      const missed = testState.words.filter((w) => w.error || w.typed !== w.target).map((w) => w.target).filter(Boolean);
      if (missed.length === 0) return showToast("Zero missed words to practice!");
      restartTest(missed);
    });
    $("resHistoryBtn").addEventListener("click", toggleWordsHistory);
    $("resReplayBtn").addEventListener("click", toggleReplayPanel);
    $("replayPlayBtn").addEventListener("click", playReplay);
    $("resScreenshotBtn").addEventListener("click", downloadResultScreenshot);
    $("resultSignInLink").addEventListener("click", () => navigateTo("login"));

    qsa(".chart-toggle[data-series]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const s = btn.dataset.series;
        if (s === "raw") chartState.showRaw = !chartState.showRaw;
        if (s === "burst") chartState.showBurst = !chartState.showBurst;
        if (s === "errors") chartState.showErrors = !chartState.showErrors;
        btn.classList.toggle("active");
        drawResultsChart();
      });
    });

    $("chartScaleBtn").addEventListener("click", () => {
      chartState.scaleZero = !chartState.scaleZero;
      $("chartScaleBtn").textContent = chartState.scaleZero ? "scale: zero" : "scale: min";
      drawResultsChart();
    });

    // Practice History
    qsa("[data-history-date]").forEach((btn) => {
      btn.addEventListener("click", () => {
        historyState.dateFilter = btn.dataset.historyDate;
        historyState.page = 1;
        $("historyDateInput").value = "";
        renderPracticeHistory();
      });
    });
    $("historyDateInput").addEventListener("change", (e) => {
      historyState.dateFilter = e.target.value || "all";
      historyState.page = 1;
      renderPracticeHistory();
    });
    qsa("[data-history-sort]").forEach((btn) => {
      btn.addEventListener("click", () => {
        historyState.sort = btn.dataset.historySort;
        historyState.page = 1;
        renderPracticeHistory();
      });
    });
    $("lbTopBtn").addEventListener("click", () => { historyState.page = 1; renderPracticeHistory(); });
    $("lbPrevBtn").addEventListener("click", () => { if (historyState.page > 1) { historyState.page--; renderPracticeHistory(); } });
    $("lbNextBtn").addEventListener("click", () => { historyState.page++; renderPracticeHistory(); });

    // Settings Page
    qsa(".settings-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        qsa(".settings-tab").forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        const grp = tab.dataset.settingsJump;
        const target = qs(`.settings-group[data-group="${grp}"]`);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    $("settingsSearchInput").addEventListener("input", (e) => {
      renderSettingsPage(e.target.value);
    });

    $("toggleCustomThemeBtn").addEventListener("click", () => {
      $("customThemeEditor").classList.toggle("hidden");
    });

    $("applyCustomThemeBtn").addEventListener("click", () => {
      qsa("[data-custom-var]").forEach((inp) => {
        settings.customTheme[inp.dataset.customVar] = inp.value;
      });
      settings.usingCustomTheme = true;
      applyTheme({ ...settings.customTheme, name: "custom" }, true);
      renderThemeGrid($("settingsSearchInput").value.trim().toLowerCase());
      showToast("Custom theme applied!");
    });

    $("resetSettingsBtn").addEventListener("click", () => {
      settings = structuredClone(DEFAULT_SETTINGS);
      saveSettings();
      applyAllVisualSettings();
      renderSettingsPage();
      restartTest();
      showToast("Settings reset to defaults");
    });

    $("clearHistoryBtn").addEventListener("click", () => {
      localStorage.removeItem(STORAGE_PRACTICE_HISTORY);
      if (currentUser) {
        currentUser.history = [];
        currentUser.pbs = {};
        currentUser.xp = 0;
        currentUser.testsStarted = 0;
        currentUser.testsCompleted = 0;
        currentUser.timeTypingSec = 0;
        saveCurrentUser();
      }
      if (currentRoute === "leaderboards") renderPracticeHistory();
      showToast("Local history and personal bests cleared");
    });

    // Command Line Search & Backdrop
    $("cmdSearchInput").addEventListener("input", () => {
      cmdState.selectedIdx = 0;
      renderCommandList();
    });
    $("commandLineModal").addEventListener("click", (e) => {
      if (e.target === $("commandLineModal")) closeCommandLine();
    });

    // Center Modal
    $("centerModalClose").addEventListener("click", closeCenterModal);
    $("centerModal").addEventListener("click", (e) => {
      if (e.target === $("centerModal")) closeCenterModal();
    });

    // Notifications Drawer
    $("notificationsBtn").addEventListener("click", () => {
      $("notificationsBackdrop").classList.remove("hidden");
      $("notifDot").classList.add("hidden");
    });
    $("closeNotificationsBtn").addEventListener("click", () => $("notificationsBackdrop").classList.add("hidden"));
    $("notificationsBackdrop").addEventListener("click", (e) => {
      if (e.target === $("notificationsBackdrop")) $("notificationsBackdrop").classList.add("hidden");
    });

    // Footer Links
    qsa("[data-info-modal]").forEach((btn) => {
      btn.addEventListener("click", () => openInfoModal(btn.dataset.infoModal));
    });
    $("footerThemeBtn").addEventListener("click", (e) => {
      if (e.shiftKey) {
        settings.usingCustomTheme = !settings.usingCustomTheme;
        saveSettings();
        applyAllVisualSettings();
        showToast(settings.usingCustomTheme ? "Custom theme enabled" : "Preset theme restored");
      } else {
        openCommandLine("theme");
      }
    });
    $("footerVersionBtn").addEventListener("click", () => {
      $("versionNewBadge").classList.add("hidden");
      openInfoModal("version");
    });

    window.addEventListener("resize", () => {
      if (currentRoute === "test" && !testState.finished) updateCaret();
      if (currentRoute === "test" && testState.finished) drawResultsChart();
    });
  }

  // ---------- 3D Mechanical Keyboard Tester ----------
  const KB_LAYOUT_75 = [
    [
      { code: "Escape", label: "Esc", u: 1 },
      { code: "F1", label: "F1", u: 1 },
      { code: "F2", label: "F2", u: 1 },
      { code: "F3", label: "F3", u: 1 },
      { code: "F4", label: "F4", u: 1 },
      { code: "F5", label: "F5", u: 1 },
      { code: "F6", label: "F6", u: 1 },
      { code: "F7", label: "F7", u: 1 },
      { code: "F8", label: "F8", u: 1 },
      { code: "F9", label: "F9", u: 1 },
      { code: "F10", label: "F10", u: 1 },
      { code: "F11", label: "F11", u: 1 },
      { code: "F12", label: "F12", u: 1 },
      { code: "PrintScreen", label: "PrtSc", u: 1 },
      { code: "Pause", label: "Pause", u: 1 },
      { code: "Delete", label: "Del", u: 1 }
    ],
    [
      { code: "Backquote", label: "`", char: "`", u: 1 },
      { code: "Digit1", label: "1", char: "1", u: 1 },
      { code: "Digit2", label: "2", char: "2", u: 1 },
      { code: "Digit3", label: "3", char: "3", u: 1 },
      { code: "Digit4", label: "4", char: "4", u: 1 },
      { code: "Digit5", label: "5", char: "5", u: 1 },
      { code: "Digit6", label: "6", char: "6", u: 1 },
      { code: "Digit7", label: "7", char: "7", u: 1 },
      { code: "Digit8", label: "8", char: "8", u: 1 },
      { code: "Digit9", label: "9", char: "9", u: 1 },
      { code: "Digit0", label: "0", char: "0", u: 1 },
      { code: "Minus", label: "-", char: "-", u: 1 },
      { code: "Equal", label: "=", char: "=", u: 1 },
      { code: "Backspace", label: "Bksp", u: 2 },
      { code: "Home", label: "Home", u: 1 }
    ],
    [
      { code: "Tab", label: "Tab", u: 1.5 },
      { code: "KeyQ", label: "Q", char: "q", u: 1 },
      { code: "KeyW", label: "W", char: "w", u: 1 },
      { code: "KeyE", label: "E", char: "e", u: 1 },
      { code: "KeyR", label: "R", char: "r", u: 1 },
      { code: "KeyT", label: "T", char: "t", u: 1 },
      { code: "KeyY", label: "Y", char: "y", u: 1 },
      { code: "KeyU", label: "U", char: "u", u: 1 },
      { code: "KeyI", label: "I", char: "i", u: 1 },
      { code: "KeyO", label: "O", char: "o", u: 1 },
      { code: "KeyP", label: "P", char: "p", u: 1 },
      { code: "BracketLeft", label: "[", char: "[", u: 1 },
      { code: "BracketRight", label: "]", char: "]", u: 1 },
      { code: "Backslash", label: "\\", char: "\\", u: 1.5 },
      { code: "PageUp", label: "PgUp", u: 1 }
    ],
    [
      { code: "CapsLock", label: "Caps", u: 1.75 },
      { code: "KeyA", label: "A", char: "a", u: 1 },
      { code: "KeyS", label: "S", char: "s", u: 1 },
      { code: "KeyD", label: "D", char: "d", u: 1 },
      { code: "KeyF", label: "F", char: "f", u: 1 },
      { code: "KeyG", label: "G", char: "g", u: 1 },
      { code: "KeyH", label: "H", char: "h", u: 1 },
      { code: "KeyJ", label: "J", char: "j", u: 1 },
      { code: "KeyK", label: "K", char: "k", u: 1 },
      { code: "KeyL", label: "L", char: "l", u: 1 },
      { code: "Semicolon", label: ";", char: ";", u: 1 },
      { code: "Quote", label: "'", char: "'", u: 1 },
      { code: "Enter", label: "Enter", u: 2.25 },
      { code: "PageDown", label: "PgDn", u: 1 }
    ],
    [
      { code: "ShiftLeft", label: "Shift", u: 2.25 },
      { code: "KeyZ", label: "Z", char: "z", u: 1 },
      { code: "KeyX", label: "X", char: "x", u: 1 },
      { code: "KeyC", label: "C", char: "c", u: 1 },
      { code: "KeyV", label: "V", char: "v", u: 1 },
      { code: "KeyB", label: "B", char: "b", u: 1 },
      { code: "KeyN", label: "N", char: "n", u: 1 },
      { code: "KeyM", label: "M", char: "m", u: 1 },
      { code: "Comma", label: ",", char: ",", u: 1 },
      { code: "Period", label: ".", char: ".", u: 1 },
      { code: "Slash", label: "/", char: "/", u: 1 },
      { code: "ShiftRight", label: "Shift", u: 1.75 },
      { code: "ArrowUp", label: "↑", u: 1 },
      { code: "End", label: "End", u: 1 }
    ],
    [
      { code: "ControlLeft", label: "Ctrl", u: 1.25 },
      { code: "MetaLeft", label: "Win", u: 1.25 },
      { code: "AltLeft", label: "Alt", u: 1.25 },
      { code: "Space", label: "Space", char: " ", u: 6.25 },
      { code: "AltRight", label: "Alt", u: 1 },
      { code: "ContextMenu", label: "Fn", u: 1 },
      { code: "ControlRight", label: "Ctrl", u: 1 },
      { code: "ArrowLeft", label: "←", u: 1 },
      { code: "ArrowDown", label: "↓", u: 1 },
      { code: "ArrowRight", label: "→", u: 1 }
    ]
  ];

  const kbTesterState = {
    soundEnabled: true,
    buffer: "",
    recent: [],
    testedCodes: new Set(),
    totalKeys: KB_LAYOUT_75.reduce((sum, r) => sum + r.length, 0),
    keyMap: new Map()
  };

  function initKeyboardTester() {
    const grid = $("kbGrid");
    if (!grid) return;
    grid.innerHTML = "";
    kbTesterState.keyMap.clear();

    KB_LAYOUT_75.forEach((row) => {
      const rowEl = document.createElement("div");
      rowEl.className = "kb-row";
      row.forEach((keyDef) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "kb-key";
        btn.style.setProperty("--u", String(keyDef.u));
        btn.dataset.code = keyDef.code;
        btn.textContent = keyDef.label;

        btn.addEventListener("pointerdown", (ev) => {
          ev.preventDefault();
          activateKeyboardKey(keyDef.code, keyDef.char || keyDef.label, keyDef);
        });
        const release = () => releaseKeyboardKey(keyDef.code);
        btn.addEventListener("pointerup", release);
        btn.addEventListener("pointerleave", release);
        btn.addEventListener("pointercancel", release);

        kbTesterState.keyMap.set(keyDef.code, { el: btn, def: keyDef });
        rowEl.appendChild(btn);
      });
      grid.appendChild(rowEl);
    });

    updateKeyboardScreen();

    qsa("[data-kb-finish]").forEach((b) => {
      b.addEventListener("click", () => {
        qsa("[data-kb-finish]").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        const chassis = $("kbChassis");
        chassis.classList.remove("finish-bronze", "finish-obsidian", "finish-theme");
        chassis.classList.add(`finish-${b.dataset.kbFinish}`);
      });
    });

    qsa("[data-kb-view]").forEach((b) => {
      b.addEventListener("click", () => {
        qsa("[data-kb-view]").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        const chassis = $("kbChassis");
        chassis.classList.remove("view-tilt", "view-flat");
        chassis.classList.add(`view-${b.dataset.kbView}`);
      });
    });

    $("kbSoundBtn").addEventListener("click", () => {
      kbTesterState.soundEnabled = !kbTesterState.soundEnabled;
      $("kbSoundBtn").textContent = kbTesterState.soundEnabled ? "sound: on" : "sound: off";
      $("kbSoundBtn").classList.toggle("active", kbTesterState.soundEnabled);
    });

    $("kbClearBtn").addEventListener("click", () => {
      kbTesterState.buffer = "";
      kbTesterState.recent = [];
      $("kbInspectorKey").textContent = "—";
      $("kbInspectorCode").textContent = "—";
      updateKeyboardScreen();
    });

    $("kbResetTestedBtn").addEventListener("click", () => {
      kbTesterState.testedCodes.clear();
      kbTesterState.keyMap.forEach(({ el }) => el.classList.remove("tested", "pressed"));
      updateKeyboardScreen();
    });
  }

  function activateKeyboardKey(code, displayKey, defOverride = null) {
    const entry = kbTesterState.keyMap.get(code);
    const def = defOverride || entry?.def;
    if (entry) {
      entry.el.classList.add("pressed", "tested");
      kbTesterState.testedCodes.add(code);
    }

    if (kbTesterState.soundEnabled) {
      playTestStartSound();
    }

    // Update live screen buffer
    if (code === "Backspace") {
      kbTesterState.buffer = kbTesterState.buffer.slice(0, -1);
    } else if (code === "Delete") {
      kbTesterState.buffer = "";
    } else if (code === "Space") {
      kbTesterState.buffer += " ";
    } else if (code === "Enter") {
      kbTesterState.buffer += "\n";
    } else if (code === "Tab") {
      kbTesterState.buffer += "  ";
    } else if (displayKey && displayKey.length === 1) {
      kbTesterState.buffer += displayKey;
    } else if (def) {
      kbTesterState.buffer += `[${def.label}] `;
    }

    if (kbTesterState.buffer.length > 400) {
      kbTesterState.buffer = kbTesterState.buffer.slice(-400);
    }

    const chipName = code === "Space" ? "Space" : (displayKey && displayKey.length === 1 ? displayKey : (def?.label || code));
    kbTesterState.recent.unshift(chipName);
    kbTesterState.recent = kbTesterState.recent.slice(0, 12);

    $("kbInspectorKey").textContent = chipName;
    $("kbInspectorCode").textContent = code;
    updateKeyboardScreen();
  }

  function releaseKeyboardKey(code) {
    const entry = kbTesterState.keyMap.get(code);
    if (entry) entry.el.classList.remove("pressed");
  }

  function updateKeyboardScreen() {
    $("kbScreenText").textContent = kbTesterState.buffer;
    $("kbTestedCount").textContent = `${kbTesterState.testedCodes.size} / ${kbTesterState.totalKeys}`;

    const chips = $("kbRecentChips");
    chips.innerHTML = "";
    if (kbTesterState.recent.length === 0) {
      chips.innerHTML = `<span class="kb-chip-placeholder">Press or click any key...</span>`;
      return;
    }
    kbTesterState.recent.forEach((label, idx) => {
      const sp = document.createElement("span");
      sp.className = `kb-chip${idx === 0 ? " latest" : ""}`;
      sp.textContent = label;
      chips.appendChild(sp);
    });
  }

  function handleKeyboardTesterKeyDown(e) {
    if (["Space", "Tab", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.code)) {
      e.preventDefault();
    }
    if (e.repeat) return;
    activateKeyboardKey(e.code, e.key);
  }

  function handleKeyboardTesterKeyUp(e) {
    releaseKeyboardKey(e.code);
  }

  // ---------- Init ----------
  function init() {
    applyAllVisualSettings();
    updateAccountHeaderUI();
    renderNotifications();
    initKeyboardTester();
    setupAuthForms();
    setupChartHover();
    bindEvents();

    // Parse initial hash
    const rawHash = location.hash.replace(/^#/, "");
    const [routePart, queryPart] = rawHash.split("?");
    if (queryPart) {
      const params = new URLSearchParams(queryPart);
      if (params.get("mode")) settings.mode = params.get("mode");
      if (params.get("time")) settings.time = Number(params.get("time")) || settings.time;
      if (params.get("words")) settings.words = Number(params.get("words")) || settings.words;
      if (params.get("lang") && DATA.languages[params.get("lang")]) settings.language = params.get("lang");
    }

    restartTest();
    const validRoutes = ["test", "leaderboards", "keyboard", "about", "settings", "login", "account"];
    if (validRoutes.includes(routePart)) {
      navigateTo(routePart, false);
    } else {
      navigateTo("test", false);
    }
  }

  init();
})();
