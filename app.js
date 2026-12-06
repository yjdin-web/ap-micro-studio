(function () {
  "use strict";

  const DATA = window.AP_MICRO_DATA.unit1;
  const STORAGE_KEY = "ap_micro_studio_u1_v1";
  const WRONG_REASONS = ["概念混淆", "公式用反(如Input/Output)", "计算粗心", "英文题干没看懂"];

  const DEFAULT_STATE = {
    tab: "dashboard",
    lang: "bilingual",
    learnTopic: "1.1",
    labTab: "ppc",
    masteredConcepts: [],
    fcStatus: {},
    quizHistory: {},
    wrongIds: [],
    wrongMeta: {},
    quickCheckDone: {},
    frqChecked: {},
    frqNotes: {},
    studyDays: [],
    dates: {
      finals: "2027-01-08",
      ap: "2027-05-07"
    }
  };

  function todayStr() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      const merged = {
        ...structuredClone(DEFAULT_STATE),
        ...parsed,
        wrongMeta: { ...(parsed.wrongMeta || {}) },
        quickCheckDone: { ...(parsed.quickCheckDone || {}) },
        studyDays: Array.isArray(parsed.studyDays) ? parsed.studyDays : [],
        dates: { ...DEFAULT_STATE.dates, ...(parsed.dates || {}) }
      };
      // 兼容旧版 wrongIds，自动补齐 wrongMeta
      merged.wrongIds.forEach((qid) => {
        if (!merged.wrongMeta[qid]) {
          merged.wrongMeta[qid] = { count: 1, streak: 0, reason: "" };
        }
      });
      return merged;
    } catch {
      return structuredClone(DEFAULT_STATE);
    }
  }

  let state = loadState();

  function recordStudyToday() {
    const t = todayStr();
    if (!state.studyDays.includes(t)) {
      state.studyDays.push(t);
    }
  }

  function saveState() {
    recordStudyToday();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }

  // 运行时 UI 状态（不需要持久化）
  const ui = {
    // Lab 1: PPC
    ppcShape: "concave",
    ppcX: 50,
    ppcScenario: "base",
    ppcClicked: null,

    // Lab 2: Comparative Advantage
    caMode: "output",
    caPreset: "cn-us-out",
    caAName: "China 中国",
    caBName: "U.S. 美国",
    caGoodX: "Cloth 布",
    caGoodY: "Rice 米",
    caAX: 16,
    caAY: 8,
    caBX: 4,
    caBY: 6,
    caTotPrice: 1.0,

    // Lab 3: Utility Maximization
    utPreset: "movies",
    utBudget: 40,
    utPx: 10,
    utPy: 5,
    utQx: 0,
    utQy: 0,
    utSingleQ: 3,

    // Flashcards
    fcFilter: "all",
    fcOnlyUnmastered: false,
    fcIndex: 0,
    fcFlipped: false,
    fcDeck: [],

    // Quiz
    quizMode: "practice", // 'practice' | 'drill' | 'mock' | 'wrong'
    quizTopic: "all",
    quizLevel: "all", // 'all' | '1' | '2' | '3'
    quizIndex: 0,
    quizQuestions: [],
    sessionAnswers: {}, // 当前轮次（用于 wrong / drill 让孩子重新作答）
    mockAnswers: {},
    mockSubmitted: false,
    mockSecondsLeft: 18 * 60,
    mockTimerId: null,

    // FRQ
    frqIndex: 0,
    frqShowRubric: {}
  };

  const TAB_META = {
    dashboard: { title: "学习总览与弱点诊断", sub: "AP Microeconomics · Unit 1 Basic Economic Concepts" },
    learn: { title: "三阶通俗精讲 Learn (1.1–1.6)", sub: "生活直觉 → AP 模型公式 → 5 分避坑 · 零基础平滑过渡" },
    labs: { title: "经济学交互实验室 Labs", sub: "动手拖动图形与数据，直观理解 PPC、比较优势与效用最大化" },
    flashcards: { title: "AP 双语闪卡 Flashcards", sub: "27 个 Unit 1 必背术语 · 支持空格翻转与快捷自评" },
    quiz: { title: "分层刷题、弱点特训与错题康复", sub: "34 道分级真题（Lv.1 过关 → Lv.3 冲 5 分）· 连对 2 次彻底攻克错题" },
    frq: { title: "FRQ 简答特训 (3 题)", sub: "对照 College Board 官方 Scoring Rubric 练习拿满采分点" },
    cheatsheet: { title: "考前速记 Cheat Sheet", sub: "公式口诀、易错清单与期末考 Unit 1–3 冲刺节奏" }
  };

  // ================= 工具与弱点诊断引擎 =================
  function toast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function daysUntil(dateStr) {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const [y, m, d] = dateStr.split("-").map(Number);
    const target = new Date(y, m - 1, d);
    const diff = Math.ceil((target - today) / (1000 * 60 * 60 * 24));
    return Math.max(0, diff);
  }

  function getAllConcepts() {
    return DATA.topics.flatMap((t) => t.concepts.map((c) => ({ ...c, topicId: t.id })));
  }

  function calcMastery() {
    const totalConcepts = getAllConcepts().length;
    const doneConcepts = state.masteredConcepts.length;
    const conceptRatio = totalConcepts ? doneConcepts / totalConcepts : 0;

    const totalFc = DATA.flashcards.length;
    const easyFc = Object.values(state.fcStatus).filter((v) => v === "easy").length;
    const fcRatio = totalFc ? easyFc / totalFc : 0;

    const totalQ = DATA.questions.length;
    const rightQ = Object.values(state.quizHistory).filter((h) => h.correct).length;
    const qRatio = totalQ ? rightQ / totalQ : 0;

    const pct = Math.round((conceptRatio * 0.35 + fcRatio * 0.25 + qRatio * 0.4) * 100);
    return {
      pct,
      doneConcepts,
      totalConcepts,
      easyFc,
      totalFc,
      rightQ,
      attemptedQ: Object.keys(state.quizHistory).length,
      totalQ,
      wrongCount: state.wrongIds.length,
      studyDaysCount: Math.max(1, state.studyDays.length)
    };
  }

  // 计算 1.1–1.6 每个 Topic 的健康度与弱点排序
  function computeTopicHealth() {
    return DATA.topics.map((t) => {
      const cTotal = t.concepts.length;
      const cDone = t.concepts.filter((c) => state.masteredConcepts.includes(c.id)).length;

      const fcs = DATA.flashcards.filter((f) => f.topic === t.id);
      const fcEasy = fcs.filter((f) => state.fcStatus[f.id] === "easy").length;
      const fcHard = fcs.filter((f) => state.fcStatus[f.id] === "hard").length;

      const qs = DATA.questions.filter((q) => q.topic === t.id);
      const qAttempted = qs.filter((q) => state.quizHistory[q.id]);
      const qRight = qAttempted.filter((q) => state.quizHistory[q.id].correct);
      const qWrongActive = qs.filter((q) => state.wrongIds.includes(q.id));

      const hasActivity = cDone > 0 || qAttempted.length > 0 || fcs.some((f) => state.fcStatus[f.id]);

      const cScore = cTotal ? cDone / cTotal : 0;
      const fcScore = fcs.length ? fcEasy / fcs.length : 0;
      const qAcc = qAttempted.length ? qRight.length / qAttempted.length : 0;
      const qCov = qs.length ? qRight.length / qs.length : 0;

      // 综合健康度（0–100），有活跃错题或没记住闪卡时扣分，突出弱点
      let score = Math.round((cScore * 0.3 + fcScore * 0.25 + qCov * 0.45) * 100);
      score = Math.max(0, score - qWrongActive.length * 10 - fcHard * 5);

      let status = "gray";
      let statusLabel = "待开启";
      if (hasActivity) {
        if (qWrongActive.length >= 2 || (qAttempted.length >= 2 && qAcc < 0.65) || fcHard >= 2) {
          status = "red";
          statusLabel = "急需补强";
        } else if (score >= 78 && qWrongActive.length === 0) {
          status = "green";
          statusLabel = "稳妥过关";
        } else {
          status = "amber";
          statusLabel = "巩固提升中";
        }
      }

      return {
        topic: t,
        score,
        status,
        statusLabel,
        cDone,
        cTotal,
        fcEasy,
        fcTotal: fcs.length,
        fcHard,
        qAttempted: qAttempted.length,
        qRight: qRight.length,
        qTotal: qs.length,
        qWrongActive: qWrongActive.length,
        priority: (status === "red" ? 100 : status === "amber" ? 50 : status === "gray" ? 30 : 0) + qWrongActive.length * 25 + fcHard * 10 - score
      };
    });
  }

  function computeReasonStats() {
    const counts = {};
    WRONG_REASONS.forEach((r) => (counts[r] = 0));
    Object.values(state.wrongMeta).forEach((m) => {
      if (m && m.reason && counts[m.reason] !== undefined) {
        counts[m.reason]++;
      }
    });
    return counts;
  }

  function generateDiagnosisReport() {
    const m = calcMastery();
    const health = computeTopicHealth().sort((a, b) => b.priority - a.priority);
    const reasons = computeReasonStats();
    const topWeak = health.slice(0, 2).map((h) => `${h.topic.id} ${h.topic.titleCn}（${h.statusLabel}，待攻克错题 ${h.qWrongActive} 道）`);
    const reasonStr = Object.entries(reasons)
      .filter(([, v]) => v > 0)
      .sort((a, b) => b[1] - a[1])
      .map(([k, v]) => `${k}(${v}次)`)
      .join("、") || "暂无错因标记";

    return [
      `【AP Micro Unit 1 学习诊断报告 · ${todayStr()}】`,
      `• 综合掌握度：${m.pct}%（已打卡 ${m.studyDaysCount} 天）`,
      `• 概念精讲：${m.doneConcepts}/${m.totalConcepts} | 英文闪卡秒懂：${m.easyFc}/${m.totalFc}`,
      `• 刷题进度：已做 ${m.attemptedQ}/${m.totalQ} 题，答对 ${m.rightQ} 题，当前待康复错题 ${m.wrongCount} 道`,
      `• 重点加强小节：${topWeak.join("；")}`,
      `• 高频错因分布：${reasonStr}`,
      `• 下一步建议：点击「今日弱点靶向特训」先把待康复错题连续答对 2 次彻底清零！`
    ].join("\n");
  }

  function fmtNum(n) {
    if (!Number.isFinite(n)) return "∞";
    if (Math.abs(n - Math.round(n)) < 0.001) return String(Math.round(n));
    return Number(n.toFixed(2)).toString();
  }

  function updateGlobalChrome() {
    const m = calcMastery();
    document.getElementById("sidebar-mastery-pct").textContent = `${m.pct}%`;
    document.getElementById("sidebar-mastery-bar").style.width = `${m.pct}%`;

    const wrongBadge = document.getElementById("nav-wrong-badge");
    if (m.wrongCount > 0) {
      wrongBadge.style.display = "inline-flex";
      wrongBadge.textContent = `${m.wrongCount} 错题`;
    } else {
      wrongBadge.style.display = "none";
    }

    const finalsDays = daysUntil(state.dates.finals);
    document.getElementById("finals-days-left").textContent = `${finalsDays} 天`;

    document.body.classList.toggle("en-mode", state.lang === "en");
    document.querySelectorAll(".lang-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.lang === state.lang);
    });
  }

  function switchTab(tab) {
    if (tab !== "quiz" && ui.mockTimerId) {
      clearInterval(ui.mockTimerId);
      ui.mockTimerId = null;
    }
    state.tab = tab;
    saveState();

    document.querySelectorAll(".nav-item").forEach((el) => {
      el.classList.toggle("active", el.dataset.tab === tab);
    });
    document.querySelectorAll(".view").forEach((el) => {
      el.classList.toggle("active", el.id === `view-${tab}`);
    });

    const meta = TAB_META[tab] || TAB_META.dashboard;
    document.getElementById("page-title").textContent = meta.title;
    document.getElementById("page-subtitle").textContent = meta.sub;

    closeMobileSidebar();
    renderActiveTab();
    updateGlobalChrome();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderActiveTab() {
    switch (state.tab) {
      case "dashboard": renderDashboard(); break;
      case "learn": renderLearn(); break;
      case "labs": renderLabs(); break;
      case "flashcards": renderFlashcards(); break;
      case "quiz": renderQuiz(); break;
      case "frq": renderFrq(); break;
      case "cheatsheet": renderCheatsheet(); break;
    }
  }

  // 智能生成「今日弱点靶向特训」（最多 8 题）
  function startWeaknessDrill() {
    const health = computeTopicHealth().sort((a, b) => b.priority - a.priority);
    const chosen = [];
    const addUnique = (q) => {
      if (chosen.length < 8 && q && !chosen.some((x) => x.id === q.id)) {
        chosen.push(q);
      }
    };

    // 1. 优先加入所有待康复错题（按错次高优先）
    const wrongQs = DATA.questions
      .filter((q) => state.wrongIds.includes(q.id))
      .sort((a, b) => ((state.wrongMeta[b.id]?.count || 1) - (state.wrongMeta[a.id]?.count || 1)));
    wrongQs.forEach(addUnique);

    // 2. 补充最薄弱 Topic 的同主题未做/变式题
    health.forEach((h) => {
      const topicQs = DATA.questions
        .filter((q) => q.topic === h.topic.id)
        .sort((a, b) => {
          const aDone = state.quizHistory[a.id] ? 1 : 0;
          const bDone = state.quizHistory[b.id] ? 1 : 0;
          if (aDone !== bDone) return aDone - bDone; // 没做过的优先
          return a.level - b.level; // 由易到难爬坡
        });
      topicQs.slice(0, 3).forEach(addUnique);
    });

    ui.quizMode = "drill";
    ui.quizQuestions = chosen;
    ui.quizIndex = 0;
    ui.sessionAnswers = {};
    toast(`已为你定制 ${chosen.length} 道今日弱点靶向题！`);
    switchTab("quiz");
  }

  // ================= 1. DASHBOARD =================
  function renderDashboard() {
    const m = calcMastery();
    const finalsDays = daysUntil(state.dates.finals);
    const apDays = daysUntil(state.dates.ap);
    const acc = m.attemptedQ ? Math.round((m.rightQ / m.attemptedQ) * 100) : 0;
    const health = computeTopicHealth();
    const weakest = health.slice().sort((a, b) => b.priority - a.priority)[0];
    const reasons = computeReasonStats();
    const totalReasonMarks = Object.values(reasons).reduce((a, b) => a + b, 0);

    const el = document.getElementById("view-dashboard");
    el.innerHTML = `
      <div class="hero-banner">
        <div>
          <div class="hero-kicker">AP Microeconomics · Unit 1 爬坡过关中心</div>
          <h2>从生活大白话起步，稳稳拿下 AP 5 分</h2>
          <p class="cn-only">紧扣 Krugman 教材、2026 AP CED 与老师课件：先用生活直觉听懂概念 → 进 3 大实验室动手推演 → 按 Lv.1 基础到 Lv.3 压轴阶梯刷题 → 错题连对 2 次彻底清零！</p>
          <div class="hero-actions">
            <button class="hero-btn-white" id="btn-start-drill">⚡ 开启今日弱点靶向特训 (8题)</button>
            <button class="hero-btn-glass" data-go="learn">📚 三阶通俗精讲</button>
            <button class="hero-btn-glass" data-go="labs">🔬 3 大交互实验室</button>
          </div>
        </div>
        <div class="hero-ring-box">
          <div class="hero-ring-pct">${m.pct}%</div>
          <div class="hero-ring-label">Unit 1 综合掌握度</div>
          <span class="badge ${m.pct >= 80 ? "badge-green" : "badge-amber"}" style="margin-top:8px;">
            已打卡 ${m.studyDaysCount} 天 · ${m.pct >= 80 ? "5 分稳态" : m.pct >= 40 ? "爬坡冲刺中" : "起步蓄力"}
          </span>
        </div>
      </div>

      <div class="grid-4" style="margin-bottom:20px;">
        <div class="stat-card">
          <div class="stat-label">核心概念掌握</div>
          <div class="stat-value">${m.doneConcepts} / ${m.totalConcepts}</div>
          <div class="stat-sub">覆盖 Topic 1.1–1.6 全部考点</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">AP 英文术语闪卡</div>
          <div class="stat-value">${m.easyFc} / ${m.totalFc}</div>
          <div class="stat-sub">已标记「秒懂」的术语数</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">分层题库正确率</div>
          <div class="stat-value">${m.attemptedQ ? acc + "%" : "未开始"}</div>
          <div class="stat-sub">已做 ${m.attemptedQ}/${m.totalQ} 题 · 待康复错题 ${m.wrongCount} 道</div>
        </div>
        <div class="stat-card" style="cursor:pointer;" id="dash-date-card">
          <div class="stat-label">备考双倒计时（点击修改）</div>
          <div class="stat-value" style="color:var(--amber);">${finalsDays} 天</div>
          <div class="stat-sub">期末考 (${state.dates.finals}) · AP 大考约 ${apDays} 天</div>
        </div>
      </div>

      <!-- 弱点诊断与日常复习教练 -->
      <div class="grid-2" style="margin-bottom:20px;">
        <div class="card">
          <div class="card-title">
            <span>🩺 每日弱点雷达（1.1–1.6 健康度诊断）</span>
            <button class="btn-soft" id="btn-copy-report" style="font-size:12px;padding:5px 10px;">📋 复制诊断报告</button>
          </div>
          <div class="health-list">
            ${health.map((h) => `
              <div class="health-row">
                <span class="health-dot ${h.status}"></span>
                <div class="health-info">
                  <div class="health-head">
                    <span><strong>${h.topic.id} ${h.topic.titleCn}</strong> <span style="color:var(--ink-muted);font-size:12px;">(${h.statusLabel})</span></span>
                    <span style="font-size:12px;color:${h.qWrongActive > 0 ? "var(--red)" : "var(--ink-muted)"};font-weight:700;">
                      ${h.qWrongActive > 0 ? `${h.qWrongActive} 错题` : `${h.qRight}/${h.qTotal} 题`}
                    </span>
                  </div>
                  <div class="progress-bar"><div class="progress-fill" style="width:${h.score}%;background:${h.status === "red" ? "var(--red)" : h.status === "amber" ? "var(--amber)" : "var(--green)"}"></div></div>
                </div>
                <button class="btn-soft" style="padding:5px 10px;font-size:12px;flex-shrink:0;" data-drill-topic="${h.topic.id}">练这节</button>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="card">
          <div class="card-title"><span>🎯 日常强化建议 &amp; 错因画像</span></div>
          <div class="verdict-box info" style="margin-top:0;margin-bottom:14px;">
            <strong>👉 今天最推荐先攻克：Topic ${weakest.topic.id} ${weakest.topic.titleCn}</strong>
            <div style="margin-top:4px;font-size:13px;">
              ${weakest.qWrongActive > 0
                ? `你在这一节有 ${weakest.qWrongActive} 道待康复错题，建议立刻点左方「练这节」或顶部「今日弱点特训」，连续答对 2 次彻底消灭！`
                : `这一节目前掌握度 ${weakest.score}%，建议先看一遍通俗精讲，再从 Lv.1 基础题刷到 Lv.3 压轴题。`}
            </div>
          </div>

          <div style="font-size:13.5px;font-weight:700;margin-bottom:8px;">你的高频错因分布（在错题本打标签自动统计）：</div>
          ${totalReasonMarks === 0 ? `
            <div style="padding:14px;border-radius:10px;background:var(--surface-subtle);border:1px dashed var(--border-strong);font-size:13px;color:var(--ink-muted);">
              做题遇到错题时，点一下「概念混淆 / 公式用反 / 计算粗心 / 英文没看懂」，这里会自动画出你的失分习惯，帮你精准提分！
            </div>
          ` : `
            <div style="display:flex;flex-direction:column;gap:8px;">
              ${Object.entries(reasons).map(([name, cnt]) => {
                const pct = Math.round((cnt / totalReasonMarks) * 100);
                return `
                  <div>
                    <div style="display:flex;justify-content:space-between;font-size:12.5px;margin-bottom:3px;">
                      <span>${name}</span>
                      <strong>${cnt} 次 (${pct}%)</strong>
                    </div>
                    <div class="progress-bar"><div class="progress-fill" style="width:${pct}%;background:var(--amber);"></div></div>
                  </div>
                `;
              }).join("")}
            </div>
          `}

          <div style="margin-top:14px;display:flex;flex-wrap:wrap;gap:8px;">
            <button class="btn-primary" id="dash-go-lv1" style="font-size:12.5px;padding:7px 12px;">🟢 从 Lv.1 基础过关刷起</button>
            <button class="btn-secondary" id="dash-go-wrong" style="font-size:12.5px;padding:7px 12px;">🔥 去错题康复本 (${m.wrongCount})</button>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-title">
          <span>Unit 1 知识地图（点击直达三阶精讲）</span>
          <span class="badge badge-blue">AP 占比 12%–15%</span>
        </div>
        <div class="topic-grid">
          ${DATA.topics.map((t) => {
            const done = t.concepts.filter((c) => state.masteredConcepts.includes(c.id)).length;
            const total = t.concepts.length;
            const pct = Math.round((done / total) * 100);
            return `
              <div class="topic-card" data-jump-topic="${t.id}">
                <div class="topic-card-top">
                  <span class="topic-code">Topic ${t.id}</span>
                  <span class="badge ${done === total ? "badge-green" : "badge-blue"}">${done}/${total}</span>
                </div>
                <h4>${t.titleEn}</h4>
                <div class="cn-only" style="font-size:13px;font-weight:600;color:var(--primary);margin-top:-4px;">${t.titleCn}</div>
                <p class="cn-only">${t.summary}</p>
                <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;

    document.getElementById("btn-start-drill").addEventListener("click", startWeaknessDrill);
    document.getElementById("dash-date-card").addEventListener("click", openDateModal);
    document.getElementById("btn-copy-report").addEventListener("click", async () => {
      const txt = generateDiagnosisReport();
      try {
        await navigator.clipboard.writeText(txt);
        toast("学习诊断报告已复制到剪贴板，可直接粘贴发给家长或老师！");
      } catch {
        prompt("请复制以下学习诊断报告：", txt);
      }
    });

    el.querySelectorAll("[data-go]").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.go));
    });
    el.querySelectorAll("[data-jump-topic]").forEach((card) => {
      card.addEventListener("click", () => {
        state.learnTopic = card.dataset.jumpTopic;
        switchTab("learn");
      });
    });
    el.querySelectorAll("[data-drill-topic]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.quizMode = "practice";
        ui.quizTopic = btn.dataset.drillTopic;
        ui.quizLevel = "all";
        ui.quizIndex = 0;
        switchTab("quiz");
      });
    });
    document.getElementById("dash-go-lv1").addEventListener("click", () => {
      ui.quizMode = "practice";
      ui.quizTopic = "all";
      ui.quizLevel = "1";
      ui.quizIndex = 0;
      switchTab("quiz");
    });
    document.getElementById("dash-go-wrong").addEventListener("click", () => {
      ui.quizMode = "wrong";
      ui.quizIndex = 0;
      ui.sessionAnswers = {};
      switchTab("quiz");
    });
  }

  // ================= 2. LEARN (三阶爬坡精讲 + 小节微测) =================
  function renderLearn() {
    const topic = DATA.topics.find((t) => t.id === state.learnTopic) || DATA.topics[0];
    const el = document.getElementById("view-learn");
    const qcAns = state.quickCheckDone[topic.id];

    const labShortcut = topic.id === "1.3"
      ? { lab: "ppc", text: "🔬 打开 PPC 动态实验室" }
      : topic.id === "1.4"
      ? { lab: "ca", text: "🔬 打开比较优势 & 贸易计算器" }
      : topic.id === "1.6" || topic.id === "1.5"
      ? { lab: "utility", text: "🔬 打开效用最大化模拟器" }
      : null;

    el.innerHTML = `
      <div class="topic-tabs">
        ${DATA.topics.map((t) => {
          const done = t.concepts.filter((c) => state.masteredConcepts.includes(c.id)).length;
          return `
            <button class="topic-tab ${t.id === topic.id ? "active" : ""}" data-topic="${t.id}">
              <span>${t.id} ${t.titleEn.split(" ")[0]}</span>
              <span style="opacity:.8;font-size:11.5px;">(${done}/${t.concepts.length})</span>
            </button>
          `;
        }).join("")}
      </div>

      <div class="learn-header-card">
        <div>
          <span class="badge badge-blue">Topic ${topic.id} · 三阶爬坡学习</span>
          <h2 style="font-size:21px;margin-top:6px;">${topic.titleEn} <span class="cn-inline" style="color:var(--primary);font-weight:600;font-size:16px;">· ${topic.titleCn}</span></h2>
          <p class="cn-only" style="font-size:13.5px;color:var(--ink-secondary);margin-top:4px;">${topic.summary}</p>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;flex-shrink:0;">
          ${labShortcut ? `<button class="btn-primary" id="btn-topic-lab">${labShortcut.text}</button>` : ""}
          <button class="btn-secondary" id="btn-topic-quiz">🎯 刷 ${topic.id} 分层真题</button>
        </div>
      </div>

      ${topic.concepts.map((c) => {
        const isDone = state.masteredConcepts.includes(c.id);
        return `
          <article class="concept-card ${isDone ? "mastered" : ""}">
            <div class="concept-head">
              <div>
                <div class="concept-title-en">${c.titleEn}</div>
                <div class="concept-title-cn cn-only">${c.titleCn}</div>
              </div>
              <button class="master-toggle ${isDone ? "done" : ""}" data-master-id="${c.id}">
                ${isDone ? "✓ 已掌握" : "标记已掌握"}
              </button>
            </div>

            ${c.intuition ? `
              <div class="intuition-box cn-only">
                <div><span class="step-pill s1">Step 1 · 10 秒生活直觉</span></div>
                <div>${c.intuition}</div>
              </div>
            ` : ""}

            <div><span class="step-pill s2">Step 2 · AP 模型定义与公式</span></div>
            <div class="def-en">${c.defEn}</div>
            <div class="def-cn cn-only">${c.defCn}</div>
            ${c.tableHtml ? `<div style="overflow-x:auto;">${c.tableHtml}</div>` : ""}
            ${c.formula ? `<div class="formula-box">${c.formula.replace(/\n/g, "<br>")}</div>` : ""}

            ${(c.trap || c.example) ? `
              <div style="margin-top:12px;"><span class="step-pill s3">Step 3 · AP 考试避坑与实例</span></div>
              ${c.trap ? `<div class="trap-box" style="margin-top:4px;"><strong>⚠️ 5 分避坑：</strong>${c.trap}</div>` : ""}
              ${c.example ? `<div class="example-box"><strong>💡 实例：</strong>${c.example}</div>` : ""}
            ` : ""}
          </article>
        `;
      }).join("")}

      ${topic.quickCheck ? `
        <div class="quick-check-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <strong style="color:var(--purple);font-size:14.5px;">✅ 本节 10 秒过关自检（Quick Check）</strong>
            <span class="badge badge-purple">Topic ${topic.id}</span>
          </div>
          <div style="font-size:14.5px;font-weight:600;margin-bottom:6px;">${topic.quickCheck.q}</div>
          ${topic.quickCheck.options.map((opt, idx) => {
            let cls = "";
            if (qcAns !== undefined) {
              if (idx === topic.quickCheck.answer) cls = "ok";
              else if (idx === qcAns) cls = "bad";
            }
            return `<button class="qc-opt ${cls}" data-qc-idx="${idx}">${opt}</button>`;
          }).join("")}
          ${qcAns !== undefined ? `
            <div class="verdict-box ${qcAns === topic.quickCheck.answer ? "ok" : "bad"}" style="margin-top:10px;">
              <strong>${qcAns === topic.quickCheck.answer ? "🎉 过关！" : "💡 差一点点！"}</strong> ${topic.quickCheck.explain}
            </div>
          ` : ""}
        </div>
      ` : ""}

      <div style="display:flex;justify-content:space-between;margin-top:20px;flex-wrap:wrap;gap:10px;">
        ${renderLearnPager(topic.id)}
      </div>
    `;

    el.querySelectorAll(".topic-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.learnTopic = btn.dataset.topic;
        saveState();
        renderLearn();
      });
    });

    el.querySelectorAll("[data-master-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.masterId;
        if (state.masteredConcepts.includes(id)) {
          state.masteredConcepts = state.masteredConcepts.filter((x) => x !== id);
        } else {
          state.masteredConcepts.push(id);
          toast("已标记掌握！Unit 1 进度 +1");
        }
        saveState();
        renderLearn();
        updateGlobalChrome();
      });
    });

    el.querySelectorAll("[data-qc-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.quickCheckDone[topic.id] = Number(btn.dataset.qcIdx);
        saveState();
        renderLearn();
      });
    });

    if (labShortcut) {
      document.getElementById("btn-topic-lab").addEventListener("click", () => {
        state.labTab = labShortcut.lab;
        switchTab("labs");
      });
    }

    document.getElementById("btn-topic-quiz").addEventListener("click", () => {
      ui.quizMode = "practice";
      ui.quizTopic = topic.id;
      ui.quizLevel = "all";
      ui.quizIndex = 0;
      switchTab("quiz");
    });

    el.querySelectorAll("[data-next-topic]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.learnTopic = btn.dataset.nextTopic;
        saveState();
        renderLearn();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    const finishLearnBtn = document.getElementById("btn-finish-learn");
    if (finishLearnBtn) {
      finishLearnBtn.addEventListener("click", () => {
        ui.quizMode = "practice";
        ui.quizTopic = "all";
        ui.quizLevel = "1";
        ui.quizIndex = 0;
        switchTab("quiz");
      });
    }
  }

  function renderLearnPager(currentId) {
    const idx = DATA.topics.findIndex((t) => t.id === currentId);
    const prev = DATA.topics[idx - 1];
    const next = DATA.topics[idx + 1];
    return `
      <div>${prev ? `<button class="btn-secondary" data-next-topic="${prev.id}">← 上一节：${prev.id} ${prev.titleEn}</button>` : ""}</div>
      <div>${next ? `<button class="btn-primary" data-next-topic="${next.id}">下一节：${next.id} ${next.titleEn} →</button>` : `<button class="btn-primary" id="btn-finish-learn">完成全部精讲，从 Lv.1 开始刷题 →</button>`}</div>
    `;
  }

  // ================= 3. INTERACTIVE LABS =================
  function renderLabs() {
    const el = document.getElementById("view-labs");
    el.innerHTML = `
      <div class="lab-switcher">
        <button class="lab-tab ${state.labTab === "ppc" ? "active" : ""}" data-lab="ppc">
          <div class="lab-tab-title">📈 Lab 1 · PPC 动态曲线台</div>
          <div class="lab-tab-desc">Topic 1.3 · 机会成本递增、点击测点与 7 大事件移动</div>
        </button>
        <button class="lab-tab ${state.labTab === "ca" ? "active" : ""}" data-lab="ca">
          <div class="lab-tab-title">⚖️ Lab 2 · 比较优势与贸易谈判</div>
          <div class="lab-tab-desc">Topic 1.4 · Output/Input 双模 + Terms of Trade 滑块</div>
        </button>
        <button class="lab-tab ${state.labTab === "utility" ? "active" : ""}" data-lab="utility">
          <div class="lab-tab-title">🍿 Lab 3 · 效用最大化实验室</div>
          <div class="lab-tab-desc">Topic 1.6 · MU/P 预算分配实战 + TU/MU 双联图</div>
        </button>
      </div>
      <div id="lab-body"></div>
    `;

    el.querySelectorAll(".lab-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.labTab = btn.dataset.lab;
        saveState();
        renderLabs();
      });
    });

    if (state.labTab === "ppc") renderLabPPC();
    else if (state.labTab === "ca") renderLabCA();
    else renderLabUtility();
  }

  // ---- Lab 1: PPC ----
  const PPC_SCENARIOS = {
    base: {
      name: "① 初始基准 PPC",
      maxX: 100,
      maxY: 100,
      pointOverride: null,
      badge: "Baseline",
      msg: "经济体在当前资源与技术下，最多可生产 100 Pizzas 或 100 Computers。拖动下方滑块感受斜率（边际机会成本）的变化，或直接点击画布任意点测试效率！"
    },
    techY: {
      name: "② 电脑制造技术进步",
      maxX: 100,
      maxY: 130,
      pointOverride: null,
      badge: "单边外移（仅 Y 轴）",
      msg: "【课件 1.3 Slide 21 #1】电脑制造新技术只提升 Computers 最大产能（100 → 130），如果全部资源烤披萨，最大产量仍为 100。PPC 沿纵轴向外旋转！"
    },
    techX: {
      name: "③ 披萨烤箱技术突破",
      maxX: 130,
      maxY: 100,
      pointOverride: null,
      badge: "单边外移（仅 X 轴）",
      msg: "【课件 1.3 Slide 16】披萨烤箱技术进步只提升 Pizzas 最大产能（100 → 130），电脑最大产能不变。PPC 沿横轴向外旋转！"
    },
    growth: {
      name: "④ 人口/教育大幅提升",
      maxX: 126,
      maxY: 126,
      pointOverride: null,
      badge: "双边外移 Outward Shift",
      msg: "【课件 1.3 Slide 14 & #7】劳动力数量增加或教育（Human Capital）提升对所有行业都有益，整条 PPC 向右外移 → 经济增长！"
    },
    disaster: {
      name: "⑤ 发电厂损毁/资源骤减",
      maxX: 74,
      maxY: 74,
      pointOverride: null,
      badge: "双边内移 Inward Shift",
      msg: "【课件 1.3 Slide 21 #4】发电厂被毁导致严重缺电缺水，生产资源总量永久性萎缩，整条 PPC 向内移动（经济萎缩 Economic Contraction）。"
    },
    unemp: {
      name: "⑥ 大批工人失业（衰退）",
      maxX: 100,
      maxY: 100,
      pointOverride: { x: 42, y: 40 },
      badge: "PPC 不移！点掉入内部",
      msg: "【超级高频陷阱！Slide 21 #6】工人还在、机器还在，只是暂时闲置！所以 PPC 曲线本身【不移动】，而是生产点掉进曲线内部（Feasible but Inefficient）。此时重新雇回失业工人增产的机会成本为 0！"
    },
    demand: {
      name: "⑦ 披萨需求下降（口味变）",
      maxX: 100,
      maxY: 100,
      pointOverride: { x: 25, y: null },
      badge: "PPC 不移！沿曲线移动",
      msg: "【超级高频陷阱！Slide 21 #2】需求或口味变化不影响最大生产能力，PPC【绝不移动】！经济体只是沿着原有 PPC 向上移动（少做披萨、多造电脑）。"
    }
  };

  function ppcYAt(x, maxX, maxY, shape) {
    const ratio = Math.min(1, Math.max(0, x / maxX));
    if (shape === "linear") return maxY * (1 - ratio);
    return maxY * Math.sqrt(Math.max(0, 1 - ratio * ratio));
  }

  function ppcPathD(maxX, maxY, shape, mapX, mapY) {
    const pts = [];
    const steps = 64;
    if (shape === "linear") {
      return `M ${mapX(0).toFixed(1)} ${mapY(maxY).toFixed(1)} L ${mapX(maxX).toFixed(1)} ${mapY(0).toFixed(1)}`;
    }
    for (let i = 0; i <= steps; i++) {
      const theta = (Math.PI / 2) * (1 - i / steps);
      const xv = maxX * Math.cos(theta);
      const yv = maxY * Math.sin(theta);
      pts.push(`${i === 0 ? "M" : "L"} ${mapX(xv).toFixed(1)} ${mapY(yv).toFixed(1)}`);
    }
    return pts.join(" ");
  }

  function renderLabPPC() {
    const body = document.getElementById("lab-body");
    const sc = PPC_SCENARIOS[ui.ppcScenario];
    const maxVal = 140;
    const padL = 56, padR = 26, padT = 24, padB = 48;
    const W = 520, H = 380;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const mapX = (x) => padL + (x / maxVal) * plotW;
    const mapY = (y) => padT + plotH - (y / maxVal) * plotH;
    const invX = (px) => ((px - padL) / plotW) * maxVal;
    const invY = (py) => ((padT + plotH - py) / plotH) * maxVal;

    let curX = Math.min(ui.ppcX, sc.maxX);
    let curY = ppcYAt(curX, sc.maxX, sc.maxY, ui.ppcShape);
    let isInsidePoint = false;

    if (sc.pointOverride) {
      curX = sc.pointOverride.x;
      if (sc.pointOverride.y !== null) {
        curY = sc.pointOverride.y;
        isInsidePoint = true;
      } else {
        curY = ppcYAt(curX, sc.maxX, sc.maxY, ui.ppcShape);
      }
    }

    const nextX = Math.min(sc.maxX, curX + 10);
    const dx = nextX - curX;
    const nextY = ppcYAt(nextX, sc.maxX, sc.maxY, ui.ppcShape);
    const dy = curY - nextY;
    const marginalOC = dx > 0.5 ? dy / dx : (ui.ppcShape === "linear" ? sc.maxY / sc.maxX : Infinity);

    let clickStatusHtml = "";
    let clickSvg = "";
    if (ui.ppcClicked) {
      const cx = ui.ppcClicked.x;
      const cy = ui.ppcClicked.y;
      const curveY = cx <= sc.maxX ? ppcYAt(cx, sc.maxX, sc.maxY, ui.ppcShape) : -1;
      const dist = Math.abs(cy - curveY);
      let label, cls, desc, color;
      if (cx <= sc.maxX && dist <= 4.5) {
        label = "On the PPC · Productive Efficient（生产有效率）";
        cls = "ok";
        color = "#059669";
        desc = `你点击了 (${fmtNum(cx)} Pizzas, ${fmtNum(cy)} Computers)，正好落在 PPC 曲线上：资源 100% 充分利用！`;
      } else if (cx <= sc.maxX && cy < curveY) {
        label = "Inside the PPC · Feasible but Inefficient（可行但低效/失业）";
        cls = "info";
        color = "#d97706";
        desc = `你点击了 (${fmtNum(cx)} Pizzas, ${fmtNum(cy)} Computers)，位于曲线内部：当前存在闲置资源或失业，本可以免费多造 ${fmtNum(curveY - cy)} 台电脑而不牺牲披萨！`;
      } else {
        label = "Outside the PPC · Unattainable（当前不可达）";
        cls = "bad";
        color = "#dc2626";
        desc = `你点击了 (${fmtNum(cx)} Pizzas, ${fmtNum(cy)} Computers)，超出了当前资源与技术上限！除非发生经济增长（PPC 外移）或通过比较优势贸易来「消费」该点。`;
      }
      clickStatusHtml = `<div class="verdict-box ${cls}"><strong>📍 点击测试点 P：${label}</strong><div style="margin-top:4px;">${desc}</div></div>`;
      clickSvg = `
        <circle cx="${mapX(cx)}" cy="${mapY(cy)}" r="7" fill="${color}" stroke="#fff" stroke-width="2.5" />
        <text x="${mapX(cx) + 10}" y="${mapY(cy) - 8}" font-size="13" font-weight="800" fill="${color}">P (${fmtNum(cx)}, ${fmtNum(cy)})</text>
      `;
    }

    const basePath = ppcPathD(100, 100, ui.ppcShape, mapX, mapY);
    const activePath = ppcPathD(sc.maxX, sc.maxY, ui.ppcShape, mapX, mapY);
    const isShifted = sc.maxX !== 100 || sc.maxY !== 100;

    body.innerHTML = `
      <div class="lab-layout">
        <div class="card">
          <div class="card-title">
            <span>PPC 交互画布（点击任意空白处测试效率点）</span>
            <div style="display:flex;gap:6px;">
              <button class="btn-soft ${ui.ppcShape === "concave" ? "active" : ""}" id="ppc-btn-concave">凹曲线 (递增 OC)</button>
              <button class="btn-soft ${ui.ppcShape === "linear" ? "active" : ""}" id="ppc-btn-linear">直线 (恒定 OC)</button>
            </div>
          </div>

          <div class="svg-stage">
            <svg id="ppc-svg" viewBox="0 0 ${W} ${H}" style="cursor:crosshair;">
              ${[20, 40, 60, 80, 100, 120].map((v) => `
                <line x1="${mapX(v)}" y1="${padT}" x2="${mapX(v)}" y2="${padT + plotH}" stroke="#e2e8f0" stroke-dasharray="3 3" />
                <line x1="${padL}" y1="${mapY(v)}" x2="${padL + plotW}" y2="${mapY(v)}" stroke="#e2e8f0" stroke-dasharray="3 3" />
                <text x="${mapX(v)}" y="${padT + plotH + 18}" font-size="11" fill="#64748b" text-anchor="middle">${v}</text>
                <text x="${padL - 8}" y="${mapY(v) + 4}" font-size="11" fill="#64748b" text-anchor="end">${v}</text>
              `).join("")}

              <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + plotH}" stroke="#334155" stroke-width="2" />
              <line x1="${padL}" y1="${padT + plotH}" x2="${padL + plotW}" y2="${padT + plotH}" stroke="#334155" stroke-width="2" />
              <text x="${padL + plotW / 2}" y="${H - 8}" font-size="13" font-weight="700" fill="#1e293b" text-anchor="middle">Pizzas 披萨 (Good X)</text>
              <text x="16" y="${padT + plotH / 2}" font-size="13" font-weight="700" fill="#1e293b" text-anchor="middle" transform="rotate(-90 16 ${padT + plotH / 2})">Computers 电脑 (Good Y)</text>

              ${isShifted ? `<path d="${basePath}" fill="none" stroke="#94a3b8" stroke-width="2.5" stroke-dasharray="6 5" />` : ""}
              <path d="${activePath}" fill="none" stroke="#2563eb" stroke-width="3.5" stroke-linecap="round" />

              <line x1="${mapX(curX)}" y1="${mapY(curY)}" x2="${mapX(curX)}" y2="${padT + plotH}" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.65" />
              <line x1="${padL}" y1="${mapY(curY)}" x2="${mapX(curX)}" y2="${mapY(curY)}" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.65" />

              <circle cx="${mapX(curX)}" cy="${mapY(curY)}" r="7.5" fill="${isInsidePoint ? "#d97706" : "#2563eb"}" stroke="#fff" stroke-width="2.5" />
              <text x="${mapX(curX) + 11}" y="${mapY(curY) - 8}" font-size="12.5" font-weight="800" fill="${isInsidePoint ? "#b45309" : "#1d4ed8"}">
                ${isInsidePoint ? "失业点" : "生产点"} (${fmtNum(curX)}, ${fmtNum(curY)})
              </text>

              ${clickSvg}
            </svg>
          </div>

          <div style="margin-top:14px;">
            <div class="control-row">
              <span style="font-size:13.5px;font-weight:700;">沿曲线拖动披萨产量 (Pizzas)：<span style="color:var(--primary);">${fmtNum(curX)}</span></span>
              <span class="badge ${isInsidePoint ? "badge-green" : ui.ppcShape === "concave" ? "badge-amber" : "badge-green"}">
                ${isInsidePoint
                  ? "曲线内部存在闲置资源：增产机会成本 = 0"
                  : `当前每多造 1 个披萨 ≈ 放弃 ${fmtNum(marginalOC)} 台电脑`}
              </span>
            </div>
            <input type="range" class="slider-input" id="ppc-slider" min="0" max="${sc.maxX}" value="${Math.round(curX)}" ${isInsidePoint ? "disabled" : ""} />
            <div style="font-size:12px;color:var(--ink-muted);margin-top:4px;">
              ${ui.ppcShape === "concave"
                ? "💡 试着把滑块从 10 拖到 85：你会看到每多造 1 个披萨放弃的电脑数不断飙升——这就是「机会成本递增定律」！"
                : "💡 直线 PPC 上，无论怎么拖动滑块，每多造 1 个披萨放弃的电脑数始终保持恒定（资源完全可替代）！"}
            </div>
          </div>

          ${clickStatusHtml}
        </div>

        <div class="card">
          <div class="card-title">
            <span>课堂同款 7 大事件模拟器</span>
            <span class="badge badge-purple">${sc.badge}</span>
          </div>
          <p style="font-size:13px;color:var(--ink-muted);margin-bottom:8px;">
            点击下列任意经济事件（对应老师课件 1.3 Slide 21），观察 PPC 曲线是外移、旋转、内移还是保持不动：
          </p>
          <div class="scenario-grid">
            ${Object.entries(PPC_SCENARIOS).map(([key, item]) => `
              <button class="scenario-btn ${ui.ppcScenario === key ? "active" : ""}" data-ppc-sc="${key}">
                ${item.name}
              </button>
            `).join("")}
          </div>

          <div class="verdict-box info" style="margin-top:14px;">
            <strong>🧠 原理拆解：</strong>
            <div style="margin-top:4px;">${sc.msg}</div>
          </div>

          <div style="margin-top:14px;padding:12px 14px;background:var(--surface-subtle);border-radius:10px;border:1px solid var(--border);font-size:13px;">
            <strong>AP 5 分必背速判口诀：</strong>
            <ul style="margin-left:18px;margin-top:6px;color:var(--ink-secondary);line-height:1.7;">
              <li><strong>资源 / 技术全行业变好</strong> → 双边外移（Growth）</li>
              <li><strong>仅某一种商品技术进步</strong> → 该轴单边旋转外移</li>
              <li><strong>失业 / 衰退</strong> → 曲线不动，点掉入内部</li>
              <li><strong>价格 / 需求 / 口味变化</strong> → 曲线不动，沿线移动</li>
            </ul>
          </div>
        </div>
      </div>
    `;

    document.getElementById("ppc-btn-concave").addEventListener("click", () => { ui.ppcShape = "concave"; renderLabPPC(); });
    document.getElementById("ppc-btn-linear").addEventListener("click", () => { ui.ppcShape = "linear"; renderLabPPC(); });
    document.getElementById("ppc-slider").addEventListener("input", (e) => {
      ui.ppcX = Number(e.target.value);
      if (ui.ppcScenario === "demand") ui.ppcScenario = "base";
      renderLabPPC();
    });
    body.querySelectorAll("[data-ppc-sc]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.ppcScenario = btn.dataset.ppcSc;
        ui.ppcClicked = null;
        if (ui.ppcScenario === "base") ui.ppcX = 50;
        renderLabPPC();
      });
    });

    const svgEl = document.getElementById("ppc-svg");
    svgEl.addEventListener("click", (e) => {
      const rect = svgEl.getBoundingClientRect();
      const sx = ((e.clientX - rect.left) / rect.width) * W;
      const sy = ((e.clientY - rect.top) / rect.height) * H;
      const vx = Math.max(0, Math.min(maxVal, invX(sx)));
      const vy = Math.max(0, Math.min(maxVal, invY(sy)));
      ui.ppcClicked = { x: Math.round(vx), y: Math.round(vy) };
      renderLabPPC();
    });
  }

  // ---- Lab 2: Comparative Advantage & Terms of Trade ----
  const CA_PRESETS = {
    "cn-us-out": { label: "中美 Cloth/Rice (Output)", mode: "output", a: "China 中国", b: "U.S. 美国", gx: "Cloth 布", gy: "Rice 米", ax: 16, ay: 8, bx: 4, by: 6 },
    "cn-us-in": { label: "中美 Rice/Cloth (Input小时)", mode: "input", a: "China 中国", b: "U.S. 美国", gx: "Rice 米", gy: "Cloth 布", ax: 8, ay: 16, bx: 4, by: 6 },
    "italy-us-in": { label: "Krugman: 意美 Car/Wine (Input)", mode: "input", a: "Italy 意大利", b: "U.S. 美国", gx: "Cars 车", gy: "Wine 酒", ax: 8, ay: 2, bx: 6, by: 3 },
    "robert-frank": { label: "AP真题 Robert & Frank", mode: "output", a: "Robert", b: "Frank", gx: "Coconuts 椰子", gy: "Palm Leaves 棕榈叶", ax: 4, ay: 8, bx: 2, by: 12 }
  };

  function renderLabCA() {
    const body = document.getElementById("lab-body");
    const isOut = ui.caMode === "output";
    const ax = Math.max(0.1, Number(ui.caAX) || 1);
    const ay = Math.max(0.1, Number(ui.caAY) || 1);
    const bx = Math.max(0.1, Number(ui.caBX) || 1);
    const by = Math.max(0.1, Number(ui.caBY) || 1);

    const aaX = isOut
      ? (ax > bx ? ui.caAName : ax < bx ? ui.caBName : "平局 Tie")
      : (ax < bx ? ui.caAName : ax > bx ? ui.caBName : "平局 Tie");
    const aaY = isOut
      ? (ay > by ? ui.caAName : ay < by ? ui.caBName : "平局 Tie")
      : (ay < by ? ui.caAName : ay > by ? ui.caBName : "平局 Tie");

    const ocAX = isOut ? ay / ax : ax / ay;
    const ocBX = isOut ? by / bx : bx / by;
    const ocAY = isOut ? ax / ay : ay / ax;
    const ocBY = isOut ? bx / by : by / bx;

    const sameOC = Math.abs(ocAX - ocBX) < 0.0001;
    const caX = sameOC ? "无比较优势" : (ocAX < ocBX ? ui.caAName : ui.caBName);
    const caY = sameOC ? "无比较优势" : (ocAY < ocBY ? ui.caAName : ui.caBName);

    const lowOCX = Math.min(ocAX, ocBX);
    const highOCX = Math.max(ocAX, ocBX);
    const sellerX = ocAX < ocBX ? ui.caAName : ui.caBName;
    const buyerX = ocAX < ocBX ? ui.caBName : ui.caAName;

    const sliderMin = Math.max(0.1, Number((lowOCX * 0.4).toFixed(2)));
    const sliderMax = Number((highOCX * 1.6 + 0.5).toFixed(2));
    if (ui.caTotPrice < sliderMin || ui.caTotPrice > sliderMax) {
      ui.caTotPrice = Number(((lowOCX + highOCX) / 2).toFixed(2));
    }

    const sellerGains = ui.caTotPrice > lowOCX + 0.001;
    const buyerGains = ui.caTotPrice < highOCX - 0.001;
    const mutualGain = !sameOC && sellerGains && buyerGains;

    body.innerHTML = `
      <div class="lab-layout">
        <div class="card">
          <div class="card-title">
            <span>① 选择题型并输入数据</span>
            <div style="display:flex;gap:6px;">
              <button class="btn-soft ${isOut ? "active" : ""}" id="ca-mode-out">Output 产量题</button>
              <button class="btn-soft ${!isOut ? "active" : ""}" id="ca-mode-in">Input 投入/时间题</button>
            </div>
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;">
            ${Object.entries(CA_PRESETS).map(([k, p]) => `
              <button class="scenario-btn ${ui.caPreset === k ? "active" : ""}" style="padding:6px 10px;font-size:12px;" data-ca-preset="${k}">${p.label}</button>
            `).join("")}
          </div>

          <div class="formula-box" style="margin-bottom:14px;">
            当前公式（${isOut ? "Output 产量题 · OOO: Other Over" : "Input 投入题 · IOU: Other Under"}）：<br>
            <span class="hl-formula">
              ${isOut
                ? `OC of 1 ${ui.caGoodX} = (${ui.caGoodY} 产量) ÷ (${ui.caGoodX} 产量)`
                : `OC of 1 ${ui.caGoodX} = (${ui.caGoodX} 投入) ÷ (${ui.caGoodY} 投入)`}
            </span>
          </div>

          <table class="mini-table">
            <thead>
              <tr>
                <th>${isOut ? "最大产量 (Output)" : "生产1单位所需投入 (Input)"}</th>
                <th class="num">${ui.caGoodX}</th>
                <th class="num">${ui.caGoodY}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>${ui.caAName}</strong></td>
                <td class="num"><input type="number" step="any" min="0.1" class="num-input" id="ca-ax" value="${ui.caAX}" /></td>
                <td class="num"><input type="number" step="any" min="0.1" class="num-input" id="ca-ay" value="${ui.caAY}" /></td>
              </tr>
              <tr>
                <td><strong>${ui.caBName}</strong></td>
                <td class="num"><input type="number" step="any" min="0.1" class="num-input" id="ca-bx" value="${ui.caBX}" /></td>
                <td class="num"><input type="number" step="any" min="0.1" class="num-input" id="ca-by" value="${ui.caBY}" /></td>
              </tr>
            </tbody>
          </table>

          <div class="grid-2" style="margin-top:14px;">
            <div style="padding:12px;border-radius:10px;background:var(--surface-subtle);border:1px solid var(--border);font-size:13px;">
              <div style="color:var(--ink-muted);font-size:12px;">绝对优势 Absolute Advantage (${isOut ? "比大" : "比小"})</div>
              <div style="margin-top:6px;">• ${ui.caGoodX}：<strong>${aaX}</strong></div>
              <div>• ${ui.caGoodY}：<strong>${aaY}</strong></div>
            </div>
            <div style="padding:12px;border-radius:10px;background:var(--primary-soft);border:1px solid var(--primary-border);font-size:13px;">
              <div style="color:var(--primary-dark);font-size:12px;font-weight:700;">比较优势 Comparative Advantage (比 OC 小)</div>
              <div style="margin-top:6px;">• ${ui.caGoodX}：<strong>${caX}</strong></div>
              <div>• ${ui.caGoodY}：<strong>${caY}</strong></div>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-title"><span>② 分步机会成本推导 &amp; 贸易条件谈判</span></div>

          <table class="mini-table">
            <thead>
              <tr>
                <th>国家 / 个人</th>
                <th class="num">OC of 1 ${ui.caGoodX}</th>
                <th class="num">OC of 1 ${ui.caGoodY}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>${ui.caAName}</strong></td>
                <td class="num" style="${!sameOC && ocAX < ocBX ? "background:var(--green-soft);font-weight:800;color:var(--green);" : ""}">
                  ${isOut ? `${ay}/${ax}` : `${ax}/${ay}`} = <strong>${fmtNum(ocAX)}</strong> ${ui.caGoodY}
                </td>
                <td class="num" style="${!sameOC && ocAY < ocBY ? "background:var(--green-soft);font-weight:800;color:var(--green);" : ""}">
                  ${isOut ? `${ax}/${ay}` : `${ay}/${ax}`} = <strong>${fmtNum(ocAY)}</strong> ${ui.caGoodX}
                </td>
              </tr>
              <tr>
                <td><strong>${ui.caBName}</strong></td>
                <td class="num" style="${!sameOC && ocBX < ocAX ? "background:var(--green-soft);font-weight:800;color:var(--green);" : ""}">
                  ${isOut ? `${by}/${bx}` : `${bx}/${by}`} = <strong>${fmtNum(ocBX)}</strong> ${ui.caGoodY}
                </td>
                <td class="num" style="${!sameOC && ocBY < ocAY ? "background:var(--green-soft);font-weight:800;color:var(--green);" : ""}">
                  ${isOut ? `${bx}/${by}` : `${by}/${bx}`} = <strong>${fmtNum(ocBY)}</strong> ${ui.caGoodX}
                </td>
              </tr>
            </tbody>
          </table>

          ${sameOC ? `
            <div class="verdict-box bad">
              <strong>⚠️ 两国机会成本完全相等（${fmtNum(ocAX)} = ${fmtNum(ocBX)}）</strong><br>
              此时双方都不具备比较优势，专业化与贸易无法带来额外收益！
            </div>
          ` : `
            <div style="margin-top:16px;padding:14px 16px;border-radius:12px;background:var(--surface-subtle);border:1px solid var(--border);">
              <div style="font-size:13.5px;font-weight:700;margin-bottom:6px;">🤝 贸易条件谈判滑块（Terms of Trade）</div>
              <div style="font-size:13px;color:var(--ink-secondary);margin-bottom:10px;">
                互利成交区间：<strong>${fmtNum(lowOCX)} &lt; 1 ${ui.caGoodX} 的价格 &lt; ${fmtNum(highOCX)} ${ui.caGoodY}</strong>
              </div>
              <div class="control-row">
                <span style="font-size:13px;">拟定成交价：<strong>1 ${ui.caGoodX} = <span style="color:var(--primary);font-size:16px;">${fmtNum(ui.caTotPrice)}</span> ${ui.caGoodY}</strong></span>
              </div>
              <input type="range" class="slider-input" id="ca-tot-slider" min="${sliderMin}" max="${sliderMax}" step="0.05" value="${ui.caTotPrice}" />

              <div class="verdict-box ${mutualGain ? "ok" : "bad"}">
                <strong>${mutualGain ? "✅ 双方双赢（Mutually Beneficial）！可消费于各自 PPC 之外！" : "❌ 谈判破裂！至少有一方比自己生产还亏"}</strong>
                <div style="margin-top:6px;font-size:13px;line-height:1.7;">
                  • 出口方 <strong>${sellerX}</strong>（自产成本 ${fmtNum(lowOCX)}）：卖出得 ${fmtNum(ui.caTotPrice)} ${ui.caGoodY} → ${sellerGains ? `<span style="color:var(--green);font-weight:700;">赚了 +${fmtNum(ui.caTotPrice - lowOCX)} ✅</span>` : `<span style="color:var(--red);font-weight:700;">太便宜了，拒绝卖 ❌</span>`}<br>
                  • 进口方 <strong>${buyerX}</strong>（自产成本 ${fmtNum(highOCX)}）：买入花 ${fmtNum(ui.caTotPrice)} ${ui.caGoodY} → ${buyerGains ? `<span style="color:var(--green);font-weight:700;">省了 ${fmtNum(highOCX - ui.caTotPrice)} ✅</span>` : `<span style="color:var(--red);font-weight:700;">太贵了，不如自己造 ❌</span>`}
                </div>
              </div>
            </div>
          `}
        </div>
      </div>
    `;

    document.getElementById("ca-mode-out").addEventListener("click", () => { ui.caMode = "output"; ui.caPreset = "custom"; renderLabCA(); });
    document.getElementById("ca-mode-in").addEventListener("click", () => { ui.caMode = "input"; ui.caPreset = "custom"; renderLabCA(); });

    body.querySelectorAll("[data-ca-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = CA_PRESETS[btn.dataset.caPreset];
        ui.caPreset = btn.dataset.caPreset;
        ui.caMode = p.mode;
        ui.caAName = p.a;
        ui.caBName = p.b;
        ui.caGoodX = p.gx;
        ui.caGoodY = p.gy;
        ui.caAX = p.ax;
        ui.caAY = p.ay;
        ui.caBX = p.bx;
        ui.caBY = p.by;
        ui.caTotPrice = -1;
        renderLabCA();
      });
    });

    ["ax", "ay", "bx", "by"].forEach((k) => {
      document.getElementById(`ca-${k}`).addEventListener("change", (e) => {
        const key = "ca" + k.toUpperCase();
        ui[key] = Math.max(0.1, Number(e.target.value) || 1);
        ui.caPreset = "custom";
        ui.caTotPrice = -1;
        renderLabCA();
      });
    });

    const totSlider = document.getElementById("ca-tot-slider");
    if (totSlider) {
      totSlider.addEventListener("input", (e) => {
        ui.caTotPrice = Number(e.target.value);
        renderLabCA();
      });
    }
  }

  // ---- Lab 3: Utility Maximization ----
  const UT_PRESETS = {
    movies: {
      label: "课件同款：电影 ($10) vs 过山车 ($5) · 预算 $40",
      nameX: "Movies 电影",
      nameY: "Roller Coaster 过山车",
      px: 10,
      py: 5,
      budget: 40,
      muX: [30, 20, 10, 5, 2],
      muY: [10, 5, 2, 1, 0]
    },
    snacks: {
      label: "FRQ 同款：汉堡 ($4) vs 薯条 ($2) · 预算 $12",
      nameX: "Burgers 汉堡",
      nameY: "Fries 薯条",
      px: 4,
      py: 2,
      budget: 12,
      muX: [32, 24, 16, 8, 2],
      muY: [20, 14, 8, 4, 0]
    }
  };

  function getOptimalBundle(p, budget, px, py) {
    let qx = 0, qy = 0, rem = budget;
    while (true) {
      const canX = qx < p.muX.length && rem >= px;
      const canY = qy < p.muY.length && rem >= py;
      if (!canX && !canY) break;
      const rx = canX ? p.muX[qx] / px : -Infinity;
      const ry = canY ? p.muY[qy] / py : -Infinity;
      if (rx >= ry) { qx++; rem -= px; }
      else { qy++; rem -= py; }
    }
    const tu = p.muX.slice(0, qx).reduce((a, b) => a + b, 0) + p.muY.slice(0, qy).reduce((a, b) => a + b, 0);
    return { qx, qy, tu, rem };
  }

  function renderLabUtility() {
    const body = document.getElementById("lab-body");
    const p = UT_PRESETS[ui.utPreset];
    const spent = ui.utQx * ui.utPx + ui.utQy * ui.utPy;
    const rem = ui.utBudget - spent;
    const tuX = p.muX.slice(0, ui.utQx).reduce((a, b) => a + b, 0);
    const tuY = p.muY.slice(0, ui.utQy).reduce((a, b) => a + b, 0);
    const totalU = tuX + tuY;

    const nextMux = ui.utQx < p.muX.length ? p.muX[ui.utQx] : null;
    const nextMuy = ui.utQy < p.muY.length ? p.muY[ui.utQy] : null;
    const nextRx = nextMux !== null && rem >= ui.utPx ? nextMux / ui.utPx : null;
    const nextRy = nextMuy !== null && rem >= ui.utPy ? nextMuy / ui.utPy : null;

    const opt = getOptimalBundle(p, ui.utBudget, ui.utPx, ui.utPy);
    const isOptimalNow = rem < Math.min(ui.utPx, ui.utPy) && totalU === opt.tu;

    let hintText = "";
    if (nextRx === null && nextRy === null) {
      hintText = isOptimalNow
        ? `🎉 完美！你找到了最优消费组合（${ui.utQx} ${p.nameX} + ${ui.utQy} ${p.nameY}），总效用达到最大值 ${opt.tu} utils！`
        : `预算已用尽（当前总效用 ${totalU} utils），但最优解可达 ${opt.tu} utils（${opt.qx} ${p.nameX} + ${opt.qy} ${p.nameY}）。试着重置并每次选 MU/P 更高的那个！`;
    } else if (nextRx !== null && (nextRy === null || nextRx > nextRy)) {
      hintText = `💡 边际建议：下 1 次 ${p.nameX} 的性价比 MU/P = ${fmtNum(nextRx)}，高于 ${p.nameY}（${nextRy !== null ? fmtNum(nextRy) : "预算不足"}）→ 推荐买 1 次 ${p.nameX}！`;
    } else if (nextRy !== null && (nextRx === null || nextRy > nextRx)) {
      hintText = `💡 边际建议：下 1 次 ${p.nameY} 的性价比 MU/P = ${fmtNum(nextRy)}，高于 ${p.nameX}（${nextRx !== null ? fmtNum(nextRx) : "预算不足"}）→ 推荐买 1 次 ${p.nameY}！`;
    } else {
      hintText = `💡 两者下一个单位的 MU/P 恰好相等（都是 ${fmtNum(nextRx)}），如果预算够，两个都值得买！`;
    }

    const burgerMU = [40, 30, 20, 10, 0, -10];
    const burgerTU = [];
    let acc = 0;
    burgerMU.forEach((v) => { acc += v; burgerTU.push(acc); });
    const curBurgerQ = ui.utSingleQ;
    const curBurgerMU = burgerMU[curBurgerQ - 1];
    const curBurgerTU = burgerTU[curBurgerQ - 1];

    body.innerHTML = `
      <div class="lab-layout" style="margin-bottom:18px;">
        <div class="card">
          <div class="card-title"><span>① 双商品预算分配实战（Optimal Consumption Rule）</span></div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
            ${Object.entries(UT_PRESETS).map(([k, item]) => `
              <button class="scenario-btn ${ui.utPreset === k ? "active" : ""}" style="padding:7px 11px;font-size:12px;" data-ut-preset="${k}">${item.label}</button>
            `).join("")}
          </div>

          <div class="grid-3" style="margin-bottom:12px;">
            <div style="padding:10px 12px;background:var(--surface-subtle);border:1px solid var(--border);border-radius:10px;">
              <div style="font-size:11.5px;color:var(--ink-muted);">剩余预算 Remaining</div>
              <div style="font-size:20px;font-weight:800;color:${rem === 0 ? "var(--green)" : "var(--primary)"};">$${rem} <span style="font-size:12px;color:var(--ink-muted);">/ $${ui.utBudget}</span></div>
            </div>
            <div style="padding:10px 12px;background:var(--surface-subtle);border:1px solid var(--border);border-radius:10px;">
              <div style="font-size:11.5px;color:var(--ink-muted);">当前总效用 Total Utility</div>
              <div style="font-size:20px;font-weight:800;color:var(--ink);">${totalU} <span style="font-size:12px;color:var(--ink-muted);">utils</span></div>
            </div>
            <div style="padding:10px 12px;background:var(--primary-soft);border:1px solid var(--primary-border);border-radius:10px;">
              <div style="font-size:11.5px;color:var(--primary-dark);">当前组合 Bundle</div>
              <div style="font-size:14.5px;font-weight:800;margin-top:3px;">${ui.utQx}×X &amp; ${ui.utQy}×Y</div>
            </div>
          </div>

          <table class="mini-table">
            <thead>
              <tr>
                <th class="num">次序</th>
                <th class="num">${p.nameX} MU</th>
                <th class="num">MU/P ($${ui.utPx})</th>
                <th class="num">${p.nameY} MU</th>
                <th class="num">MU/P ($${ui.utPy})</th>
              </tr>
            </thead>
            <tbody>
              ${p.muX.map((_, i) => {
                const boughtX = i < ui.utQx;
                const boughtY = i < ui.utQy;
                const isNextX = i === ui.utQx && rem >= ui.utPx;
                const isNextY = i === ui.utQy && rem >= ui.utPy;
                return `
                  <tr>
                    <td class="num"><strong>#${i + 1}</strong></td>
                    <td class="num ${boughtX ? "util-row-bought" : isNextX ? "util-row-active" : ""}">${p.muX[i]} ${boughtX ? "✓" : ""}</td>
                    <td class="num ${boughtX ? "util-row-bought" : isNextX ? "util-row-active" : ""}">
                      <strong>${fmtNum(p.muX[i] / ui.utPx)}</strong>
                      ${isNextX && nextRx !== null && (nextRy === null || nextRx >= nextRy) ? `<span class="util-next-badge">选它</span>` : ""}
                    </td>
                    <td class="num ${boughtY ? "util-row-bought" : isNextY ? "util-row-active" : ""}">${p.muY[i]} ${boughtY ? "✓" : ""}</td>
                    <td class="num ${boughtY ? "util-row-bought" : isNextY ? "util-row-active" : ""}">
                      <strong>${fmtNum(p.muY[i] / ui.utPy)}</strong>
                      ${isNextY && nextRy !== null && (nextRx === null || nextRy >= nextRx) ? `<span class="util-next-badge">选它</span>` : ""}
                    </td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>

          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:14px;">
            <button class="btn-primary" id="ut-buy-x" ${nextRx === null ? "disabled style='opacity:.45;cursor:not-allowed;'" : ""}>+ 买 1 次 ${p.nameX} ($${ui.utPx})</button>
            <button class="btn-primary" style="background:var(--indigo);border-color:var(--indigo);" id="ut-buy-y" ${nextRy === null ? "disabled style='opacity:.45;cursor:not-allowed;'" : ""}>+ 买 1 次 ${p.nameY} ($${ui.utPy})</button>
            <button class="btn-secondary" id="ut-auto">⚡ 一键求最优解</button>
            <button class="btn-secondary" id="ut-reset">重置</button>
          </div>

          <div class="verdict-box ${isOptimalNow ? "ok" : "info"}">${hintText}</div>
        </div>

        <div class="card">
          <div class="card-title"><span>② TU 与 MU 联动图（免费汉堡实验）</span></div>
          <p style="font-size:13px;color:var(--ink-muted);margin-bottom:10px;">
            拖动下方消费数量滑块，直接看懂 AP 最爱考的陷阱：<strong>MU 递减但仍大于 0 时，TU 仍在上升！</strong>
          </p>

          <div class="svg-stage">
            <svg viewBox="0 0 420 270">
              <line x1="44" y1="210" x2="395" y2="210" stroke="#334155" stroke-width="1.8" />
              <line x1="44" y1="24" x2="44" y2="245" stroke="#334155" stroke-width="1.8" />
              <text x="38" y="214" font-size="10.5" fill="#64748b" text-anchor="end">0</text>
              <text x="38" y="130" font-size="10.5" fill="#64748b" text-anchor="end">50</text>
              <text x="38" y="50" font-size="10.5" fill="#64748b" text-anchor="end">100</text>
              <text x="38" y="232" font-size="10.5" fill="#dc2626" text-anchor="end">-10</text>

              ${burgerMU.map((mu, idx) => {
                const q = idx + 1;
                const cx = 44 + q * 54;
                const h = Math.abs(mu) * 1.6;
                const y = mu >= 0 ? 210 - h : 210;
                const isSel = q === curBurgerQ;
                const fill = mu < 0 ? "#ef4444" : mu === 0 ? "#f59e0b" : isSel ? "#2563eb" : "#93c5fd";
                const muLabelY = mu >= 15 ? y + h / 2 + 4 : mu > 0 ? y - 5 : mu === 0 ? y - 6 : y + h + 13;
                const muLabelColor = mu >= 15 ? (isSel ? "#ffffff" : "#1e3a8a") : mu < 0 ? "#dc2626" : "#b45309";
                return `
                  <rect x="${cx - 16}" y="${y}" width="32" height="${Math.max(4, h)}" rx="4" fill="${fill}" opacity="${isSel ? 1 : 0.82}" />
                  <text x="${cx}" y="${muLabelY}" font-size="10.5" font-weight="700" fill="${muLabelColor}" text-anchor="middle">${mu === 0 ? "MU:0" : mu}</text>
                  <text x="${cx}" y="260" font-size="11.5" font-weight="${isSel ? "800" : "500"}" fill="${isSel ? "#2563eb" : "#475569"}" text-anchor="middle">${q}个</text>
                `;
              }).join("")}

              <polyline
                fill="none"
                stroke="#059669"
                stroke-width="3"
                points="${["44,210", ...burgerTU.map((tu, idx) => `${44 + (idx + 1) * 54},${210 - tu * 1.6}`)].join(" ")}"
              />
              ${burgerTU.map((tu, idx) => {
                const q = idx + 1;
                const cx = 44 + q * 54;
                const cy = 210 - tu * 1.6;
                const isSel = q === curBurgerQ;
                return `
                  <circle cx="${cx}" cy="${cy}" r="${isSel ? 6.5 : 4.5}" fill="${isSel ? "#059669" : "#fff"}" stroke="#059669" stroke-width="2.5" />
                  <text x="${cx}" y="${cy - 11}" font-size="10.5" font-weight="800" fill="#047857" text-anchor="middle">TU:${tu}</text>
                `;
              }).join("")}
            </svg>
          </div>

          <div style="margin-top:12px;">
            <div class="control-row">
              <span style="font-size:13.5px;font-weight:700;">吃汉堡数量：<strong style="color:var(--primary);">${curBurgerQ} 个</strong></span>
              <span>
                <span class="badge badge-green">TU = ${curBurgerTU}</span>
                <span class="badge ${curBurgerMU < 0 ? "badge-red" : curBurgerMU === 0 ? "badge-amber" : "badge-blue"}">MU = ${curBurgerMU}</span>
              </span>
            </div>
            <input type="range" class="slider-input" id="ut-single-slider" min="1" max="6" value="${curBurgerQ}" />
          </div>

          <div class="verdict-box ${curBurgerMU < 0 ? "bad" : curBurgerMU === 0 ? "ok" : "info"}">
            ${curBurgerMU > 0
              ? `<strong>阶段 1：MU &gt; 0（当前 MU=${curBurgerMU}）</strong><br>虽然每一口不如上一口香（边际效用递减），但总效用 TU 仍在<strong>继续上升</strong>！免费时可以继续吃。`
              : curBurgerMU === 0
              ? `<strong>阶段 2：MU = 0（最优点！）</strong><br>总效用 TU 达到最高峰 100 utils！如果商品免费，就应该在这里停下（Consume until MU = 0）。`
              : `<strong>阶段 3：MU &lt; 0（吃撑了！MU=${curBurgerMU}）</strong><br>多吃这一口带来负效用，把总效用 TU 从 100 拉低到了 90！绝对不应该吃第 6 个。`}
          </div>
        </div>
      </div>
    `;

    body.querySelectorAll("[data-ut-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.utPreset;
        const pr = UT_PRESETS[key];
        ui.utPreset = key;
        ui.utPx = pr.px;
        ui.utPy = pr.py;
        ui.utBudget = pr.budget;
        ui.utQx = 0;
        ui.utQy = 0;
        renderLabUtility();
      });
    });

    document.getElementById("ut-buy-x").addEventListener("click", () => { if (nextRx !== null) { ui.utQx++; renderLabUtility(); } });
    document.getElementById("ut-buy-y").addEventListener("click", () => { if (nextRy !== null) { ui.utQy++; renderLabUtility(); } });
    document.getElementById("ut-reset").addEventListener("click", () => { ui.utQx = 0; ui.utQy = 0; renderLabUtility(); });
    document.getElementById("ut-auto").addEventListener("click", () => {
      ui.utQx = opt.qx; ui.utQy = opt.qy;
      toast(`已自动按最大 MU/P 原则分配完预算：${opt.qx}×X, ${opt.qy}×Y`);
      renderLabUtility();
    });
    document.getElementById("ut-single-slider").addEventListener("input", (e) => { ui.utSingleQ = Number(e.target.value); renderLabUtility(); });
  }

  // ================= 4. FLASHCARDS =================
  function buildFcDeck() {
    let list = DATA.flashcards.slice();
    if (ui.fcFilter !== "all") list = list.filter((c) => c.topic === ui.fcFilter);
    if (ui.fcOnlyUnmastered) list = list.filter((c) => state.fcStatus[c.id] !== "easy");
    ui.fcDeck = list;
    if (ui.fcIndex >= ui.fcDeck.length) ui.fcIndex = 0;
  }

  function renderFlashcards() {
    buildFcDeck();
    const el = document.getElementById("view-flashcards");
    const total = ui.fcDeck.length;
    const card = ui.fcDeck[ui.fcIndex];
    const easyCount = DATA.flashcards.filter((c) => state.fcStatus[c.id] === "easy").length;

    el.innerHTML = `
      <div class="fc-toolbar">
        <div style="display:flex;flex-wrap:wrap;gap:6px;">
          <button class="btn-soft ${ui.fcFilter === "all" ? "active" : ""}" data-fc-f="all">全部 (${DATA.flashcards.length})</button>
          ${DATA.topics.map((t) => `<button class="btn-soft ${ui.fcFilter === t.id ? "active" : ""}" data-fc-f="${t.id}">${t.id}</button>`).join("")}
        </div>
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          <label style="font-size:13px;font-weight:600;display:flex;align-items:center;gap:6px;cursor:pointer;">
            <input type="checkbox" id="fc-unmastered-chk" ${ui.fcOnlyUnmastered ? "checked" : ""} />
            仅看未秒懂
          </label>
          <button class="btn-secondary" id="fc-shuffle">🔀 打乱顺序</button>
          <span class="badge badge-green">已秒懂 ${easyCount}/${DATA.flashcards.length}</span>
        </div>
      </div>

      ${!card ? `
        <div class="card" style="text-align:center;padding:48px 20px;">
          <div style="font-size:38px;margin-bottom:10px;">🎉</div>
          <h3>当前筛选下的术语你已经全部秒懂啦！</h3>
          <p style="color:var(--ink-muted);margin:8px 0 18px;">取消「仅看未秒懂」或切换到其他 Topic 继续复习。</p>
          <button class="btn-primary" id="fc-show-all">显示全部闪卡</button>
        </div>
      ` : `
        <div class="fc-stage">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;font-size:13px;color:var(--ink-muted);">
            <span>第 <strong>${ui.fcIndex + 1}</strong> / ${total} 张 · Topic ${card.topic}</span>
            <span>当前状态：${
              state.fcStatus[card.id] === "easy" ? '<strong style="color:var(--green);">✓ 秒懂</strong>'
              : state.fcStatus[card.id] === "good" ? '<strong style="color:var(--amber);">有印象</strong>'
              : state.fcStatus[card.id] === "hard" ? '<strong style="color:var(--red);">需重记</strong>'
              : "未学习"
            }</span>
          </div>

          <div class="fc-scene" id="fc-scene">
            <div class="fc-card ${ui.fcFlipped ? "flipped" : ""}">
              <div class="fc-face fc-front">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <span class="badge badge-blue">Topic ${card.topic}</span>
                  <span style="font-size:12px;color:var(--ink-muted);">点击卡片或按 Space 翻转</span>
                </div>
                <div class="fc-term">${card.term}</div>
                <div class="fc-hint">先在脑中用大白话或英文复述它的含义与考法，再翻转核对</div>
              </div>

              <div class="fc-face fc-back">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <span class="badge badge-blue">${card.term}</span>
                  <strong style="color:var(--primary);font-size:15px;" class="cn-only">${card.cn}</strong>
                </div>
                <div>
                  <div style="font-size:16px;font-weight:600;color:var(--ink);line-height:1.55;margin-bottom:12px;">${card.defEn}</div>
                  <div class="trap-box cn-only" style="margin-top:0;"><strong>💡 记忆 &amp; 避坑：</strong>${card.tip}</div>
                </div>
                <div class="fc-hint">快捷键：1 没记住 · 2 有印象 · 3 秒懂 · ←/→ 切换</div>
              </div>
            </div>
          </div>

          <div class="fc-controls">
            <button class="btn-secondary" id="fc-prev">← 上一张</button>
            <button class="fc-rate-btn fc-rate-hard" data-rate="hard">1 · 没记住</button>
            <button class="fc-rate-btn fc-rate-good" data-rate="good">2 · 有印象</button>
            <button class="fc-rate-btn fc-rate-easy" data-rate="easy">3 · 秒懂 ✓</button>
            <button class="btn-secondary" id="fc-next">下一张 →</button>
          </div>
        </div>
      `}
    `;

    el.querySelectorAll("[data-fc-f]").forEach((btn) => {
      btn.addEventListener("click", () => { ui.fcFilter = btn.dataset.fcF; ui.fcIndex = 0; ui.fcFlipped = false; renderFlashcards(); });
    });
    document.getElementById("fc-unmastered-chk").addEventListener("change", (e) => { ui.fcOnlyUnmastered = e.target.checked; ui.fcIndex = 0; ui.fcFlipped = false; renderFlashcards(); });
    document.getElementById("fc-shuffle").addEventListener("click", () => {
      DATA.flashcards.sort(() => Math.random() - 0.5);
      ui.fcIndex = 0; ui.fcFlipped = false;
      toast("闪卡顺序已打乱！");
      renderFlashcards();
    });

    if (!card) {
      document.getElementById("fc-show-all").addEventListener("click", () => { ui.fcOnlyUnmastered = false; ui.fcFilter = "all"; renderFlashcards(); });
      return;
    }

    document.getElementById("fc-scene").addEventListener("click", () => { ui.fcFlipped = !ui.fcFlipped; renderFlashcards(); });
    document.getElementById("fc-prev").addEventListener("click", () => { ui.fcIndex = (ui.fcIndex - 1 + total) % total; ui.fcFlipped = false; renderFlashcards(); });
    document.getElementById("fc-next").addEventListener("click", () => { ui.fcIndex = (ui.fcIndex + 1) % total; ui.fcFlipped = false; renderFlashcards(); });
    el.querySelectorAll("[data-rate]").forEach((btn) => {
      btn.addEventListener("click", () => rateCurrentFlashcard(btn.dataset.rate));
    });
  }

  function rateCurrentFlashcard(rate) {
    const card = ui.fcDeck[ui.fcIndex];
    if (!card) return;
    state.fcStatus[card.id] = rate;
    saveState();
    ui.fcFlipped = false;
    if (ui.fcDeck.length > 1) ui.fcIndex = (ui.fcIndex + 1) % ui.fcDeck.length;
    updateGlobalChrome();
    renderFlashcards();
  }

  // ================= 5. QUIZ, DRILL, MOCK & 错题康复本 =================
  function recordAnswer(q, idx) {
    const ok = idx === q.answer;
    state.quizHistory[q.id] = { selected: idx, correct: ok };

    if (!ok) {
      if (!state.wrongIds.includes(q.id)) {
        state.wrongIds.push(q.id);
      }
      const prev = state.wrongMeta[q.id] || { count: 0, streak: 0, reason: "" };
      state.wrongMeta[q.id] = { ...prev, count: prev.count + 1, streak: 0 };
      toast("已加入错题康复本（需连续答对 2 次彻底攻克）");
    } else if (state.wrongIds.includes(q.id)) {
      const prev = state.wrongMeta[q.id] || { count: 1, streak: 0, reason: "" };
      const nextStreak = prev.streak + 1;
      state.wrongMeta[q.id] = { ...prev, streak: nextStreak };
      if (nextStreak >= 2) {
        state.wrongIds = state.wrongIds.filter((id) => id !== q.id);
        toast("🎉 连续答对 2 次！该错题已彻底攻克并移出错题本！");
      } else {
        toast("👏 错题答对 1 次（康复进度 1/2），下次再对 1 次就彻底攻克！");
      }
    }
    saveState();
    updateGlobalChrome();
  }

  function prepareQuizQuestions() {
    if (ui.quizMode === "wrong") {
      ui.quizQuestions = DATA.questions.filter((q) => state.wrongIds.includes(q.id));
    } else if (ui.quizMode === "practice") {
      ui.quizQuestions = DATA.questions.filter((q) => {
        const matchTopic = ui.quizTopic === "all" || q.topic === ui.quizTopic;
        const matchLevel = ui.quizLevel === "all" || String(q.level) === ui.quizLevel;
        return matchTopic && matchLevel;
      });
    }
    if (ui.quizIndex >= ui.quizQuestions.length) ui.quizIndex = 0;
  }

  function startMockExam() {
    ui.quizMode = "mock";
    ui.mockAnswers = {};
    ui.mockSubmitted = false;
    ui.quizIndex = 0;
    ui.quizQuestions = DATA.questions.slice().sort(() => Math.random() - 0.5).slice(0, 15);
    ui.mockSecondsLeft = 18 * 60;
    clearInterval(ui.mockTimerId);
    ui.mockTimerId = setInterval(() => {
      if (state.tab !== "quiz" || ui.quizMode !== "mock" || ui.mockSubmitted) {
        clearInterval(ui.mockTimerId);
        return;
      }
      ui.mockSecondsLeft--;
      const tEl = document.getElementById("mock-timer-text");
      if (tEl) tEl.textContent = formatTime(ui.mockSecondsLeft);
      if (ui.mockSecondsLeft <= 0) {
        clearInterval(ui.mockTimerId);
        submitMockExam();
      }
    }, 1000);
    renderQuiz();
  }

  function submitMockExam() {
    ui.mockSubmitted = true;
    clearInterval(ui.mockTimerId);
    ui.quizQuestions.forEach((q) => {
      const sel = ui.mockAnswers[q.id];
      if (sel !== undefined) {
        recordAnswer(q, sel);
      }
    });
    renderQuiz();
  }

  function formatTime(sec) {
    const m = Math.floor(Math.max(0, sec) / 60);
    const s = Math.max(0, sec) % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function renderQuiz() {
    if (ui.quizMode !== "mock" && ui.quizMode !== "drill") {
      clearInterval(ui.mockTimerId);
      prepareQuizQuestions();
    }
    const el = document.getElementById("view-quiz");

    const modeTabs = `
      <div class="quiz-topbar">
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <button class="btn-soft ${ui.quizMode === "practice" ? "active" : ""}" id="qm-practice">📝 分层刷题 (${DATA.questions.length})</button>
          <button class="btn-soft ${ui.quizMode === "drill" ? "active" : ""}" id="qm-drill">⚡ 今日弱点特训</button>
          <button class="btn-soft ${ui.quizMode === "mock" ? "active" : ""}" id="qm-mock">⏱️ 18分钟模考 (15题)</button>
          <button class="btn-soft ${ui.quizMode === "wrong" ? "active" : ""}" id="qm-wrong">🔥 错题康复本 (${state.wrongIds.length})</button>
        </div>
        ${ui.quizMode === "mock" ? `
          <div style="display:flex;align-items:center;gap:10px;">
            <span class="badge badge-amber" style="font-size:13.5px;padding:5px 12px;">⏱️ <span id="mock-timer-text">${formatTime(ui.mockSecondsLeft)}</span></span>
            ${!ui.mockSubmitted ? `<button class="btn-primary" id="btn-submit-mock">交卷评分</button>` : `<button class="btn-secondary" id="btn-restart-mock">再考一套</button>`}
          </div>
        ` : ui.quizMode === "drill" ? `
          <button class="btn-secondary" id="btn-refresh-drill" style="font-size:12.5px;padding:6px 12px;">🔄 重新抽一套弱点题</button>
        ` : ""}
      </div>
      ${ui.quizMode === "practice" ? `
        <div class="level-filter-bar">
          <span style="font-size:12.5px;font-weight:700;color:var(--ink-muted);">小节：</span>
          <button class="btn-soft ${ui.quizTopic === "all" ? "active" : ""}" style="padding:4px 10px;font-size:12px;" data-qt="all">全部</button>
          ${DATA.topics.map((t) => `<button class="btn-soft ${ui.quizTopic === t.id ? "active" : ""}" style="padding:4px 10px;font-size:12px;" data-qt="${t.id}">${t.id}</button>`).join("")}
          <span style="font-size:12.5px;font-weight:700;color:var(--ink-muted);margin-left:8px;">难度梯队：</span>
          <button class="btn-soft ${ui.quizLevel === "all" ? "active" : ""}" style="padding:4px 10px;font-size:12px;" data-ql="all">全梯度</button>
          <button class="btn-soft ${ui.quizLevel === "1" ? "active" : ""}" style="padding:4px 10px;font-size:12px;" data-ql="1">Lv.1 基础过关</button>
          <button class="btn-soft ${ui.quizLevel === "2" ? "active" : ""}" style="padding:4px 10px;font-size:12px;" data-ql="2">Lv.2 AP 真题</button>
          <button class="btn-soft ${ui.quizLevel === "3" ? "active" : ""}" style="padding:4px 10px;font-size:12px;" data-ql="3">Lv.3 5分压轴</button>
        </div>
      ` : ""}
    `;

    let mockSummaryHtml = "";
    if (ui.quizMode === "mock" && ui.mockSubmitted) {
      const right = ui.quizQuestions.filter((q) => ui.mockAnswers[q.id] === q.answer).length;
      const pct = Math.round((right / ui.quizQuestions.length) * 100);
      const apScore = pct >= 80 ? "5 分水平 🎉" : pct >= 67 ? "4 分水平 💪" : pct >= 53 ? "3 分水平" : "需补强基础";
      mockSummaryHtml = `
        <div class="verdict-box ${pct >= 80 ? "ok" : "info"}" style="margin-bottom:16px;margin-top:0;">
          <strong>🏁 模考成绩：${right} / ${ui.quizQuestions.length}（正确率 ${pct}%）· 预估 AP 表现：${apScore}</strong>
          <div style="margin-top:4px;">所有错题已自动收入「错题康复本」，点击下方题号逐题复盘！</div>
        </div>
      `;
    }

    if (ui.quizQuestions.length === 0) {
      el.innerHTML = modeTabs + `
        <div class="card" style="text-align:center;padding:48px 20px;">
          <div style="font-size:38px;margin-bottom:10px;">🌟</div>
          <h3>${ui.quizMode === "wrong" ? "太棒了！错题康复本已经全部清零！" : "当前筛选下暂无题目"}</h3>
          <p style="color:var(--ink-muted);margin:8px 0 18px;">去开启「今日弱点特训」或「18 分钟模考」检验 5 分实力吧。</p>
          <button class="btn-primary" id="btn-go-all-q">回到全梯度刷题</button>
        </div>
      `;
      bindQuizTopListeners();
      const goBtn = document.getElementById("btn-go-all-q");
      if (goBtn) goBtn.addEventListener("click", () => { ui.quizMode = "practice"; ui.quizTopic = "all"; ui.quizLevel = "all"; renderQuiz(); });
      return;
    }

    const q = ui.quizQuestions[ui.quizIndex];
    const letters = ["A", "B", "C", "D", "E"];
    const isFreshSessionMode = ui.quizMode === "wrong" || ui.quizMode === "drill";
    const selected = ui.quizMode === "mock"
      ? ui.mockAnswers[q.id]
      : isFreshSessionMode
      ? ui.sessionAnswers[q.id]
      : state.quizHistory[q.id]?.selected;
    const revealed = ui.quizMode === "mock" ? ui.mockSubmitted : selected !== undefined;
    const wMeta = state.wrongMeta[q.id];
    const inWrongBook = state.wrongIds.includes(q.id);

    el.innerHTML = `
      ${modeTabs}
      ${mockSummaryHtml}
      <div class="quiz-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <span class="badge badge-blue">Q${ui.quizIndex + 1} / ${ui.quizQuestions.length}</span>
            <span class="badge badge-purple">Topic ${q.topic}</span>
            <span class="badge ${q.level === 3 ? "badge-red" : q.level === 2 ? "badge-amber" : "badge-green"}">${q.difficulty}</span>
            ${inWrongBook ? `<span class="streak-pill">🔄 错题康复进度：连对 ${wMeta?.streak || 0}/2 次（累计错 ${wMeta?.count || 1} 次）</span>` : ""}
          </div>
          <span style="font-size:12px;color:var(--ink-muted);">${q.source}</span>
        </div>

        <div class="quiz-stem">${q.stemEn}</div>
        <div class="quiz-stem-cn cn-only">${q.stemCn}</div>

        <div class="quiz-options">
          ${q.options.map((opt, idx) => {
            let cls = "";
            if (revealed) {
              if (idx === q.answer) cls = "correct";
              else if (idx === selected) cls = "wrong";
            } else if (idx === selected) {
              cls = "selected";
            }
            return `
              <button class="quiz-opt ${cls}" data-opt="${idx}" ${revealed && ui.quizMode !== "practice" ? "disabled" : ""}>
                <span class="opt-letter">${letters[idx]}</span>
                <span>${opt}</span>
              </button>
            `;
          }).join("")}
        </div>

        ${revealed ? `
          <div class="quiz-explain">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;flex-wrap:wrap;gap:8px;">
              <strong style="color:${selected === q.answer ? "var(--green)" : "var(--red)"};">
                ${selected === q.answer ? "✅ 回答正确！" : `❌ 正确答案是 ${letters[q.answer]}`}
              </strong>
              ${inWrongBook ? `<button class="btn-soft" id="btn-remove-wrong" style="padding:4px 10px;font-size:12px;">已彻底弄懂，提前移出</button>` : ""}
            </div>
            <div>${q.explain}</div>

            ${(selected !== q.answer || inWrongBook) ? `
              <div class="reason-bar">
                <span style="font-size:12px;font-weight:700;color:var(--ink-secondary);">📌 记录错因（帮系统诊断弱点）：</span>
                ${WRONG_REASONS.map((r) => `
                  <button class="reason-chip ${wMeta?.reason === r ? "active" : ""}" data-reason="${r}">${r}</button>
                `).join("")}
              </div>
            ` : ""}
          </div>
        ` : ""}

        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:18px;flex-wrap:wrap;gap:10px;">
          <button class="btn-secondary" id="q-prev" ${ui.quizIndex === 0 ? "disabled style='opacity:.45'" : ""}>← 上一题</button>
          ${revealed && ui.quizMode !== "mock" ? `<button class="btn-secondary" id="q-redo">重做本题</button>` : ""}
          <button class="btn-primary" id="q-next">
            ${ui.quizIndex < ui.quizQuestions.length - 1 ? "下一题 →" : (ui.quizMode === "mock" && !ui.mockSubmitted ? "去交卷评分" : "回到第 1 题")}
          </button>
        </div>

        <div class="quiz-nav-dots">
          ${ui.quizQuestions.map((item, i) => {
            let dCls = i === ui.quizIndex ? "current" : "";
            if (ui.quizMode === "mock") {
              if (ui.mockSubmitted) dCls += ui.mockAnswers[item.id] === item.answer ? " right" : " wrong";
              else if (ui.mockAnswers[item.id] !== undefined) dCls += " answered";
            } else if (isFreshSessionMode) {
              if (ui.sessionAnswers[item.id] !== undefined) {
                dCls += ui.sessionAnswers[item.id] === item.answer ? " right" : " wrong";
              }
            } else if (state.quizHistory[item.id]) {
              dCls += state.quizHistory[item.id].correct ? " right" : " wrong";
            }
            return `<button class="q-dot ${dCls}" data-qidx="${i}">${i + 1}</button>`;
          }).join("")}
        </div>
      </div>
    `;

    bindQuizTopListeners();

    el.querySelectorAll("[data-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.opt);
        if (ui.quizMode === "mock") {
          if (ui.mockSubmitted) return;
          ui.mockAnswers[q.id] = idx;
          renderQuiz();
        } else {
          if (isFreshSessionMode) {
            if (ui.sessionAnswers[q.id] !== undefined) return;
            ui.sessionAnswers[q.id] = idx;
          }
          recordAnswer(q, idx);
          renderQuiz();
        }
      });
    });

    el.querySelectorAll("[data-reason]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const r = btn.dataset.reason;
        state.wrongMeta[q.id] = { ...(state.wrongMeta[q.id] || { count: 1, streak: 0 }), reason: r };
        saveState();
        toast(`已标记错因：「${r}」，已同步到首页错因画像`);
        renderQuiz();
      });
    });

    const rmWrong = document.getElementById("btn-remove-wrong");
    if (rmWrong) {
      rmWrong.addEventListener("click", () => {
        state.wrongIds = state.wrongIds.filter((id) => id !== q.id);
        saveState();
        updateGlobalChrome();
        toast("已移出错题康复本！");
        renderQuiz();
      });
    }

    const redoBtn = document.getElementById("q-redo");
    if (redoBtn) {
      redoBtn.addEventListener("click", () => {
        if (isFreshSessionMode) {
          delete ui.sessionAnswers[q.id];
        } else {
          delete state.quizHistory[q.id];
          saveState();
          updateGlobalChrome();
        }
        renderQuiz();
      });
    }

    document.getElementById("q-prev").addEventListener("click", () => {
      if (ui.quizIndex > 0) { ui.quizIndex--; renderQuiz(); }
    });
    document.getElementById("q-next").addEventListener("click", () => {
      if (ui.quizIndex < ui.quizQuestions.length - 1) {
        ui.quizIndex++;
        renderQuiz();
      } else if (ui.quizMode === "mock" && !ui.mockSubmitted) {
        submitMockExam();
      } else {
        ui.quizIndex = 0;
        renderQuiz();
      }
    });

    el.querySelectorAll("[data-qidx]").forEach((dot) => {
      dot.addEventListener("click", () => { ui.quizIndex = Number(dot.dataset.qidx); renderQuiz(); });
    });
  }

  function bindQuizTopListeners() {
    document.getElementById("qm-practice").addEventListener("click", () => { ui.quizMode = "practice"; ui.quizIndex = 0; renderQuiz(); });
    document.getElementById("qm-drill").addEventListener("click", startWeaknessDrill);
    document.getElementById("qm-mock").addEventListener("click", startMockExam);
    document.getElementById("qm-wrong").addEventListener("click", () => { ui.quizMode = "wrong"; ui.quizIndex = 0; ui.sessionAnswers = {}; renderQuiz(); });

    document.querySelectorAll("[data-qt]").forEach((btn) => {
      btn.addEventListener("click", () => { ui.quizTopic = btn.dataset.qt; ui.quizIndex = 0; renderQuiz(); });
    });
    document.querySelectorAll("[data-ql]").forEach((btn) => {
      btn.addEventListener("click", () => { ui.quizLevel = btn.dataset.ql; ui.quizIndex = 0; renderQuiz(); });
    });
    const subBtn = document.getElementById("btn-submit-mock");
    if (subBtn) subBtn.addEventListener("click", submitMockExam);
    const reBtn = document.getElementById("btn-restart-mock");
    if (reBtn) reBtn.addEventListener("click", startMockExam);
    const refDrill = document.getElementById("btn-refresh-drill");
    if (refDrill) refDrill.addEventListener("click", startWeaknessDrill);
  }

  // ================= 6. FRQ =================
  function renderFrq() {
    const el = document.getElementById("view-frq");
    const frq = DATA.frqs[ui.frqIndex];
    const showRubric = !!ui.frqShowRubric[frq.id];

    let earned = 0;
    frq.parts.forEach((p, idx) => {
      if (state.frqChecked[`${frq.id}-${idx}`]) earned += p.points;
    });

    el.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:16px;">
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${DATA.frqs.map((f, i) => `
            <button class="btn-soft ${i === ui.frqIndex ? "active" : ""}" data-frq-i="${i}">${f.title.split("·")[0].trim()} · ${f.title.split("·")[1].trim()}</button>
          `).join("")}
        </div>
        <span class="badge ${earned >= frq.totalPoints - 1 ? "badge-green" : "badge-blue"}" style="font-size:13px;padding:5px 12px;">
          自评得分：${earned} / ${frq.totalPoints} 分
        </span>
      </div>

      <div class="card">
        <h2 style="font-size:19px;">${frq.title}</h2>
        <p style="font-size:13.5px;color:var(--ink-muted);margin:4px 0 14px;">${frq.subtitle}</p>
        <div class="def-en">${frq.promptEn}</div>
        <div class="def-cn cn-only">${frq.promptCn}</div>
        <div style="overflow-x:auto;">${frq.tableHtml}</div>

        ${frq.parts.map((p, idx) => {
          const key = `${frq.id}-${idx}`;
          const checked = !!state.frqChecked[key];
          const note = state.frqNotes[key] || "";
          return `
            <div class="frq-part">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <strong>${p.label} ${p.qEn}</strong>
                <span class="badge badge-purple">${p.points} pt${p.points > 1 ? "s" : ""}</span>
              </div>
              <div class="cn-only" style="font-size:13px;color:var(--ink-muted);margin-top:4px;">${p.qCn}</div>
              <textarea class="frq-textarea" data-frq-note="${key}" placeholder="在这里用英文（或中英结合）写下你的推导与结论，写完后点击底部按钮对照官方 Rubric 批改...">${note}</textarea>
              ${showRubric ? `
                <div class="rubric-box">
                  <strong>✅ AP Scoring Rubric（采分点）：</strong>
                  <div style="margin-top:4px;">${p.rubric}</div>
                  <label class="rubric-check">
                    <input type="checkbox" data-frq-chk="${key}" ${checked ? "checked" : ""} />
                    <span><strong>我答出了全部采分点（+${p.points} 分）</strong></span>
                  </label>
                </div>
              ` : ""}
            </div>
          `;
        }).join("")}

        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:18px;flex-wrap:wrap;gap:10px;">
          <button class="btn-primary" id="btn-toggle-rubric">
            ${showRubric ? "隐藏评分标准 Rubric" : "🔍 展开 AP Scoring Rubric 评分标准"}
          </button>
          <span style="font-size:13px;color:var(--ink-muted);">AP 5 分贴士：FRQ 一定要写单位（Shoes / Wheat / utils）并展示计算过程！</span>
        </div>
      </div>
    `;

    el.querySelectorAll("[data-frq-i]").forEach((btn) => {
      btn.addEventListener("click", () => { ui.frqIndex = Number(btn.dataset.frqI); renderFrq(); });
    });
    el.querySelectorAll("[data-frq-note]").forEach((ta) => {
      ta.addEventListener("input", (e) => { state.frqNotes[ta.dataset.frqNote] = e.target.value; saveState(); });
    });
    el.querySelectorAll("[data-frq-chk]").forEach((chk) => {
      chk.addEventListener("change", (e) => { state.frqChecked[chk.dataset.frqChk] = e.target.checked; saveState(); renderFrq(); });
    });
    document.getElementById("btn-toggle-rubric").addEventListener("click", () => { ui.frqShowRubric[frq.id] = !showRubric; renderFrq(); });
  }

  // ================= 7. CHEAT SHEET =================
  function renderCheatsheet() {
    const el = document.getElementById("view-cheatsheet");
    el.innerHTML = `
      <div class="card" style="margin-bottom:16px;">
        <div class="card-title">
          <span>⚡ Unit 1 考前 5 分钟核心公式墙</span>
          <button class="btn-secondary" onclick="window.print()">🖨️ 打印速记页</button>
        </div>
        <div class="formula-box">
          <span class="hl-formula">1. Opportunity Cost (Output 产量题/PPC截距 · OOO):</span>  OC of 1 X = Y 产量 ÷ X 产量<br>
          <span class="hl-formula">2. Opportunity Cost (Input  投入/工时题 · IOU):</span>     OC of 1 X = X 投入 ÷ Y 投入<br>
          <span class="hl-formula">3. Mutually Beneficial Terms of Trade:</span>              Low OC(X)  &lt;  Price of 1 X  &lt;  High OC(X)<br>
          <span class="hl-formula">4. Economic Cost &amp; Net Benefit:</span>                    Economic Cost = Explicit + Implicit；Net Benefit = TB − TC<br>
          <span class="hl-formula">5. Either-Or vs. Marginal Rule:</span>                     二选一看 TB − TC；做多少看 MB ≥ MC（沉没成本不影响！）<br>
          <span class="hl-formula">6. Marginal Utility:</span>                                MU = ΔTU / ΔQ；Free → MU = 0；Priced → MU = MC<br>
          <span class="hl-formula">7. Optimal Consumption Rule (2 Goods):</span>              MU(x) / P(x) = MU(y) / P(y)   &amp;   Px·Qx + Py·Qy = Income
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="card-title"><span>🚨 Unit 1 八大必避 5 分陷阱</span></div>
          <ol style="margin-left:18px;font-size:13.5px;display:flex;flex-direction:column;gap:8px;color:var(--ink-secondary);">
            <li><strong>机会成本 ≠ 所有放弃项之和</strong>：只算「次优」那一个；<strong>沉没成本</strong>（不可退门票/自助餐入场费）绝不影响最优边际数量。</li>
            <li><strong>Money 不是 Capital</strong>：Capital 仅指实物资本（机器厂房）与人力资本（教育技能）。</li>
            <li><strong>失业不移动 PPC</strong>：失业是点掉入曲线内部（从内部移回线上增产 OC=0）；需求/价格变化只是沿曲线移动。</li>
            <li><strong>三种 PPC 形状</strong>：外凸(凹向原点)=递增 OC，直线=恒定 OC，内凹(凸向原点)=递减 OC。</li>
            <li><strong>贸易不移动 PPC</strong>：专业化与贸易让国家在 PPC 上生产，但<strong>消费（Consume）</strong>在 PPC 之外。</li>
            <li><strong>Input 题绝对优势看小的</strong>：耗时越少越强；先看表头单位再用 OOO / IOU。</li>
            <li><strong>MU 递减 ≠ TU 下降</strong>：MU &gt; 0 时 TU 仍在上升；MU = 0 时 TU 最大；MU &lt; 0 时 TU 才降。</li>
            <li><strong>只给 TU 表先算 ΔTU</strong>：算出每行 MU 再除以价格得 MU/P，从高到低花完预算！</li>
          </ol>
        </div>

        <div class="card">
          <div class="card-title"><span>🎯 每天 15 分钟日常提分闭环（10 年级专属）</span></div>
          <div style="font-size:13.5px;color:var(--ink-secondary);display:flex;flex-direction:column;gap:10px;">
            <p><strong>第 1 步（5 分钟）· 清弱点：</strong>打开首页点「⚡ 今日弱点靶向特训」，把红灯小节和待康复错题刷一轮，做错顺手点一下「错因标签」。</p>
            <p><strong>第 2 步（5 分钟）· 滚英文术语：</strong>切到「AP 英文模式」，在闪卡里勾选「仅看未秒懂」过 10 张核心词。</p>
            <p><strong>第 3 步（5 分钟）· 爬坡闯关：</strong>按 <strong>Lv.1 基础过关 → Lv.2 AP 真题 → Lv.3 5 分压轴</strong> 逐级通关，最后把 3 道 FRQ 对着官方 Rubric 练到 ≥ 85%。</p>
            <p><strong>每周复盘：</strong>点首页「📋 复制诊断报告」发给家长或老师，针对性解决最后 1–2 个顽固卡点！</p>
          </div>
        </div>
      </div>
    `;
  }

  // ================= 模态框与全局事件 =================
  function openDateModal() {
    document.getElementById("input-finals-date").value = state.dates.finals;
    document.getElementById("input-ap-date").value = state.dates.ap;
    document.getElementById("date-modal").style.display = "flex";
  }

  function closeDateModal() {
    document.getElementById("date-modal").style.display = "none";
  }

  function closeMobileSidebar() {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("sidebar-backdrop").classList.remove("open");
  }

  function initEvents() {
    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    document.querySelectorAll(".unit-pill.locked").forEach((btn) => {
      btn.addEventListener("click", () => {
        toast(`Unit ${btn.dataset.unit} 将在完成 Unit 1 后为你解锁扩展！`);
      });
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.lang = btn.dataset.lang;
        saveState();
        updateGlobalChrome();
        toast(state.lang === "en" ? "已切换至 AP 英文沉浸模式" : "已切换至中英双语模式");
      });
    });

    document.getElementById("menu-toggle").addEventListener("click", () => {
      document.getElementById("sidebar").classList.toggle("open");
      document.getElementById("sidebar-backdrop").classList.toggle("open");
    });
    document.getElementById("sidebar-backdrop").addEventListener("click", closeMobileSidebar);

    document.getElementById("btn-edit-dates").addEventListener("click", openDateModal);
    document.getElementById("close-date-modal").addEventListener("click", closeDateModal);
    document.getElementById("cancel-date-modal").addEventListener("click", closeDateModal);
    document.getElementById("save-date-modal").addEventListener("click", () => {
      const f = document.getElementById("input-finals-date").value;
      const a = document.getElementById("input-ap-date").value;
      if (f) state.dates.finals = f;
      if (a) state.dates.ap = a;
      saveState();
      closeDateModal();
      updateGlobalChrome();
      if (state.tab === "dashboard") renderDashboard();
      toast("考试日期已更新！");
    });

    document.getElementById("btn-reset-progress").addEventListener("click", () => {
      if (confirm("确定要清空 Unit 1 的所有掌握记录、错题康复本和 FRQ 笔记吗？")) {
        state = structuredClone(DEFAULT_STATE);
        saveState();
        switchTab("dashboard");
        toast("学习记录已重置");
      }
    });

    document.addEventListener("keydown", (e) => {
      if (state.tab !== "flashcards") return;
      if (["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) return;
      if (e.code === "Space") {
        e.preventDefault();
        ui.fcFlipped = !ui.fcFlipped;
        renderFlashcards();
      } else if (e.key === "1") {
        rateCurrentFlashcard("hard");
      } else if (e.key === "2") {
        rateCurrentFlashcard("good");
      } else if (e.key === "3") {
        rateCurrentFlashcard("easy");
      } else if (e.key === "ArrowRight" && ui.fcDeck.length) {
        ui.fcIndex = (ui.fcIndex + 1) % ui.fcDeck.length;
        ui.fcFlipped = false;
        renderFlashcards();
      } else if (e.key === "ArrowLeft" && ui.fcDeck.length) {
        ui.fcIndex = (ui.fcIndex - 1 + ui.fcDeck.length) % ui.fcDeck.length;
        ui.fcFlipped = false;
        renderFlashcards();
      }
    });
  }

  recordStudyToday();
  initEvents();
  switchTab(state.tab || "dashboard");
})();
