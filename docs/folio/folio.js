(() => {
  "use strict";
  const key = "folio.reading.v1";
  const presets = [15, 25, 45];
  const $ = selector => document.querySelector(selector);
  const initialState = () => ({ minutes: 25, session: null, records: [] });
  let state = initialState();
  let message = "";
  let historySnapshot = "";
  const day = new Intl.DateTimeFormat("zh-CN", { month: "long", day: "numeric", weekday: "short" });
  const stamp = new Intl.DateTimeFormat("zh-CN", { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit", hour12: false });

  function readState() {
    try {
      const stored = JSON.parse(localStorage.getItem(key));
      if (!stored || !presets.includes(stored.minutes) || !Array.isArray(stored.records)) return initialState();
      const s = stored.session;
      if (s && !(Number.isFinite(s.left) && s.left >= 0 && (s.until === null || Number.isFinite(s.until)))) stored.session = null;
      stored.records = stored.records.filter(r => r && Number.isFinite(r.at) && Number.isFinite(r.elapsed)).slice(0, 8);
      return stored;
    } catch {
      return initialState();
    }
  }

  function save() {
    try { localStorage.setItem(key, JSON.stringify(state)); }
    catch { $("#storage-note").hidden = false; }
  }

  function remaining(now) {
    const s = state.session;
    if (!s) return state.minutes * 60000;
    return s.until === null ? s.left : Math.max(0, Math.min(s.left, s.until - now));
  }

  function lengthText(ms) {
    const seconds = Math.floor(ms / 1000);
    if (seconds === 0) return "不足 1 秒";
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    if (!m) return s + " 秒";
    return m + " 分钟" + (s ? " " + s + " 秒" : "");
  }

  function finish(natural, now) {
    const s = state.session;
    if (!s) return;
    const goal = state.minutes * 60000;
    const elapsed = natural ? goal : goal - remaining(now);
    state.records.unshift({ at: natural ? s.until : now, elapsed, natural });
    state.records = state.records.slice(0, 8);
    state.session = null;
    message = natural ? "阅读完成，已记录" : "本次阅读已记录";
    save();
  }

  function renderRecords() {
    const snapshot = JSON.stringify(state.records);
    if (snapshot === historySnapshot) return;
    historySnapshot = snapshot;
    const list = $("#entries");
    list.replaceChildren();
    $("#history-count").textContent = "最近 " + state.records.length + " 次";
    if (!state.records.length) {
      const empty = document.createElement("p");
      empty.className = "empty";
      empty.textContent = "读完第一段时间后，可以在这里回看。";
      list.append(empty);
      return;
    }
    for (const record of state.records) {
      const row = document.createElement("div");
      row.className = "log";
      const time = document.createElement("time");
      time.dateTime = new Date(record.at).toISOString();
      time.textContent = stamp.format(record.at);
      const result = document.createElement("span");
      result.textContent = record.natural ? "完成目标" : "提前结束";
      const length = document.createElement("strong");
      length.textContent = lengthText(record.elapsed);
      row.append(time, result, length);
      list.append(row);
    }
  }

  function setText(el, value) {
    if (el.textContent !== value) el.textContent = value;
  }

  function renderClock(value) {
    const clock = $("#clock");
    if (clock.dataset.value === value) return;
    const previous = clock.dataset.value;
    const cells = Array.from(value, (digit, i) => {
      const cell = document.createElement("span");
      cell.className = "clock-cell";
      cell.setAttribute("aria-hidden", "true");
      const face = document.createElement("span");
      face.textContent = digit;
      cell.append(face);
      if (previous && previous[i] !== digit) {
        cell.classList.add("rolling");
        cell.dataset.old = previous[i];
      }
      return cell;
    });
    clock.replaceChildren(...cells);
    clock.dataset.value = value;
    clock.setAttribute("aria-label", value);
  }

  function updatePhase(phase) {
    const previous = document.body.dataset.phase;
    if (previous === phase) return;
    document.body.dataset.phase = phase;
    if (previous && phase === "reading") {
      const oldLeaf = $(".turning-leaf");
      const newLeaf = oldLeaf.cloneNode(true);
      newLeaf.classList.add("is-turning");
      oldLeaf.replaceWith(newLeaf);
    }
  }

  function render() {
    const now = Date.now();
    if (state.session && state.session.until !== null && now >= state.session.until) finish(true, now);
    const s = state.session;
    const left = remaining(now);
    const total = Math.ceil(left / 1000);
    const clock = [Math.floor(total / 60), total % 60].map(v => String(v).padStart(2, "0")).join(":");
    const running = Boolean(s && s.until !== null);
    updatePhase(s ? (running ? "reading" : "paused") : (message ? "recorded" : "ready"));
    renderClock(clock);
    setText($("#toggle-label"), s ? (running ? "暂停阅读" : "继续阅读") : "开始阅读");
    $("#toggle-icon").className = running ? "pause" : "play";
    $("#finish").hidden = !s;
    $("#presets").disabled = Boolean(s);
    setText($("#status"), s ? (running ? "正在阅读" : "已暂停") : (message || "准备开始"));
    setText($("#duration-caption"), "目标 " + state.minutes + " 分钟");
    setText($("#date"), day.format(now));
    $("#progress").style.transform = "scaleX(" + (1 - left / (state.minutes * 60000)) + ")";
    $(".choices").style.setProperty("--choice", presets.indexOf(state.minutes));
    for (const button of document.querySelectorAll("[data-minutes]")) {
      button.setAttribute("aria-pressed", String(Number(button.dataset.minutes) === state.minutes));
    }
    document.title = s ? clock + " · 页间 Folio" : "页间 Folio · 阅读计时器";
    renderRecords();
  }

  $("#toggle").addEventListener("click", () => {
    const now = Date.now();
    const s = state.session;
    if (s && s.until !== null && now >= s.until) { finish(true, now); render(); return; }
    message = "";
    if (!s) {
      const left = state.minutes * 60000;
      state.session = { left, until: now + left };
    } else if (s.until !== null) {
      s.left = remaining(now);
      s.until = null;
    } else {
      s.until = now + s.left;
    }
    save();
    render();
  });

  $("#finish").addEventListener("click", () => {
    const now = Date.now();
    finish(state.session && state.session.until !== null && now >= state.session.until, now);
    render();
    $("#toggle").focus();
  });

  $("#presets").addEventListener("click", event => {
    const button = event.target.closest("[data-minutes]");
    if (!button || state.session) return;
    state.minutes = Number(button.dataset.minutes);
    message = "";
    save();
    render();
  });

  window.addEventListener("storage", event => {
    if (event.key !== key && event.key !== null) return;
    state = readState();
    message = "";
    render();
  });
  window.addEventListener("pageshow", () => { state = readState(); render(); });
  document.addEventListener("visibilitychange", () => { if (!document.hidden) render(); });
  state = readState();
  render();
  setInterval(render, 250);
})();
