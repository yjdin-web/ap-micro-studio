(function () {
  "use strict";

  const DATA = window.AP_MICRO_DATA.unit1;
  const STORAGE_KEY = "ap_micro_studio_u1_v1";

  const DEFAULT_STATE = {
    tab: "dashboard",
    lang: "bilingual",
    learnTopic: "1.1",
    labTab: "ppc",
    masteredConcepts: [],
    fcStatus: {},
    quizHistory: {},
    wrongIds: [],
    frqChecked: {},
    frqNotes: {},
    dates: {
      finals: "2027-01-08",
      ap: "2027-05-07"
    }
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(DEFAULT_STATE),
        ...parsed,
        dates: { ...DEFAULT_STATE.dates, ...(parsed.dates || {}) }
      };
    } catch {
      return structuredClone(DEFAULT_STATE);
    }
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }

  // 运行时 UI 状态（不需要持久化）
  const ui = {
    // Lab 1: PPC
    ppcShape: "concave", // 'concave' | 'linear'
    ppcX: 50,
    ppcScenario: "base",
    ppcClicked: null,

    // Lab 2: Comparative Advantage
    caMode: "output", // 'output' | 'input'
    caPreset: "cn-us-out",
    caAName: "China 中国",
    caBName: "U.S. 美国",
    caGoodX: "Cloth 布",
    caGoodY: "Rice 米",
    caAX: 16,
    caAY: 8,
    caBX: 4,
    caBY: 6,
    caTotPrice: 1.0, // 1 GoodX = ? GoodY

    // Lab 3: Utility Maximization
    utPreset: "movies",
    utBudget: 40,
    utPx: 10,
    utPy: 5,
    utQx: 0,
    utQy: 0,
    utHistory: [],
    utSingleQ: 3,

    // Flashcards
    fcFilter: "all",
    fcOnlyUnmastered: false,
    fcIndex: 0,
    fcFlipped: false,
    fcDeck: [],

    // Quiz
    quizMode: "practice", // 'practice' | 'mock' | 'wrong'
    quizTopic: "all",
    quizIndex: 0,
    quizQuestions: [],
    mockAnswers: {},
    mockSubmitted: false,
    mockSecondsLeft: 18 * 60,
    mockTimerId: null,

    // FRQ
    frqIndex: 0,
    frqShowRubric: {}
  };

  const TAB_META = {
    dashboard: { title: "学习总览 Dashboard", sub: "AP Microeconomics · Unit 1 Basic Economic Concepts" },
    learn: { title: "双语精讲 Learn (1.1–1.6)", sub: "紧扣老师课件与 AP CED 考纲 · 逐节吃透 5 分核心" },
    labs: { title: "经济学交互实验室 Labs", sub: "动手拖动图形与数据，直观理解 PPC、比较优势与效用最大化" },
    flashcards: { title: "AP 双语闪卡 Flashcards", sub: "27 个 Unit 1 必背术语 · 支持空格翻转与快捷自评" },
    quiz: { title: "AP 刷题与计时模考 Quiz", sub: "24 道课堂原题与 AP 真题 · 自动沉淀错题本" },
    frq: { title: "FRQ 简答特训", sub: "对照 College Board 官方 Scoring Rubric 练习拿满采分点" },
    cheatsheet: { title: "考前速记 Cheat Sheet", sub: "公式口诀、易错清单与期末考 Unit 1–3 冲刺节奏" }
  };

  // ================= 工具函数 =================
  function toast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove("show"), 2400);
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
      wrongCount: state.wrongIds.length
    };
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

  // ================= 1. DASHBOARD =================
  function renderDashboard() {
    const m = calcMastery();
    const finalsDays = daysUntil(state.dates.finals);
    const apDays = daysUntil(state.dates.ap);
    const acc = m.attemptedQ ? Math.round((m.rightQ / m.attemptedQ) * 100) : 0;

    const el = document.getElementById("view-dashboard");
    el.innerHTML = `
      <div class="hero-banner">
        <div>
          <div class="hero-kicker">AP Microeconomics · Unit 1 Mastery Hub</div>
          <h2>先拿下 Unit 1，稳冲期末高分与 AP 5 分</h2>
          <p class="cn-only">内容 100% 同步你的课堂 PPT（1.1–1.6）与 College Board 官方考纲。建议按「双语精讲 → 交互实验室动手理解 → 闪卡巩固英文术语 → 真题模考 + FRQ 自评」闭环推进。</p>
          <div class="hero-actions">
            <button class="hero-btn-white" data-go="learn">📚 从 1.1 开始精讲</button>
            <button class="hero-btn-glass" data-go="labs">🔬 进入 3 大交互实验室</button>
            <button class="hero-btn-glass" data-go="quiz">🎯 刷 AP 精选真题 (${DATA.questions.length}题)</button>
          </div>
        </div>
        <div class="hero-ring-box">
          <div class="hero-ring-pct">${m.pct}%</div>
          <div class="hero-ring-label">Unit 1 综合掌握度</div>
          <span class="badge ${m.pct >= 80 ? "badge-green" : "badge-amber"}" style="margin-top:8px;">
            ${m.pct >= 80 ? "5 分稳态" : m.pct >= 40 ? "进阶冲刺中" : "起步蓄力中"}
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
          <div class="stat-label">刷题正确率</div>
          <div class="stat-value">${m.attemptedQ ? acc + "%" : "未开始"}</div>
          <div class="stat-sub">已做 ${m.attemptedQ}/${m.totalQ} 题 · 错题 ${m.wrongCount} 道</div>
        </div>
        <div class="stat-card" style="cursor:pointer;" id="dash-date-card">
          <div class="stat-label">备考双倒计时（点击修改）</div>
          <div class="stat-value" style="color:var(--amber);">${finalsDays} 天</div>
          <div class="stat-sub">期末考 (${state.dates.finals}) · AP 大考约 ${apDays} 天</div>
        </div>
      </div>

      <div class="card" style="margin-bottom:20px;">
        <div class="card-title">
          <span>Unit 1 知识地图（点击任意小节直达精讲）</span>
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

      <div class="grid-2">
        <div class="card">
          <div class="card-title"><span>🔥 专为 Unit 1 打造的三大交互实验室</span></div>
          <div style="display:flex;flex-direction:column;gap:10px;">
            <button class="scenario-btn" data-go-lab="ppc">
              <strong>1. PPC 生产可能性曲线动态模拟器</strong><br>
              <span style="color:var(--ink-muted);font-weight:400;">点击画布测三类点 · 切换直线/凹曲线 · 7 大事件动画演示外移/旋转/失业</span>
            </button>
            <button class="scenario-btn" data-go-lab="ca">
              <strong>2. 比较优势与贸易谈判计算器（Output vs Input）</strong><br>
              <span style="color:var(--ink-muted);font-weight:400;">专治 OOO/IOU 公式搞反 · 拖动 Terms of Trade 滑块实时验证双赢区间</span>
            </button>
            <button class="scenario-btn" data-go-lab="utility">
              <strong>3. 效用最大化与预算分配台（MU/P = MU/P）</strong><br>
              <span style="color:var(--ink-muted);font-weight:400;">手把手花完 $40 预算选电影与过山车 · 同步联动 TU / MU 双曲线</span>
            </button>
          </div>
        </div>

        <div class="card">
          <div class="card-title"><span>📅 期末考（Unit 1–3）三阶段冲刺规划</span></div>
          <div style="font-size:13.5px;display:flex;flex-direction:column;gap:10px;">
            <div style="padding:10px 12px;border-radius:10px;background:var(--primary-soft);border:1px solid var(--primary-border);">
              <strong>第 1 周（现在）：吃透 Unit 1 基础概念</strong>
              <div style="color:var(--ink-secondary);margin-top:2px;">拿下 PPC、比较优势（Input/Output 不丢分）与 MU/P 计算，模考稳定 ≥ 85%。</div>
            </div>
            <div style="padding:10px 12px;border-radius:10px;background:var(--surface-subtle);border:1px solid var(--border);">
              <strong>第 2–3 周：攻克 Unit 2 供需、弹性与政府干预（20–25%）</strong>
              <div style="color:var(--ink-muted);margin-top:2px;">期末与 AP 权重最大单元！等 Unit 1 掌握后在此无缝扩展 Unit 2 模块。</div>
            </div>
            <div style="padding:10px 12px;border-radius:10px;background:var(--surface-subtle);border:1px solid var(--border);">
              <strong>第 4 周（考前）：冲刺 Unit 3 成本曲线与完全竞争（22–25%）</strong>
              <div style="color:var(--ink-muted);margin-top:2px;">MC/ATC/AVC 绘图 + 停产点 + Unit 1–3 混合套卷限时模考。</div>
            </div>
          </div>
        </div>
      </div>
    `;

    el.querySelectorAll("[data-go]").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.go));
    });
    el.querySelectorAll("[data-jump-topic]").forEach((card) => {
      card.addEventListener("click", () => {
        state.learnTopic = card.dataset.jumpTopic;
        switchTab("learn");
      });
    });
    el.querySelectorAll("[data-go-lab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.labTab = btn.dataset.goLab;
        switchTab("labs");
      });
    });
    document.getElementById("dash-date-card").addEventListener("click", openDateModal);
  }

  // ================= 2. LEARN =================
  function renderLearn() {
    const topic = DATA.topics.find((t) => t.id === state.learnTopic) || DATA.topics[0];
    const el = document.getElementById("view-learn");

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
          <span class="badge badge-blue">Topic ${topic.id}</span>
          <h2 style="font-size:21px;margin-top:6px;">${topic.titleEn} <span class="cn-inline" style="color:var(--primary);font-weight:600;font-size:16px;">· ${topic.titleCn}</span></h2>
          <p class="cn-only" style="font-size:13.5px;color:var(--ink-secondary);margin-top:4px;">${topic.summary}</p>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;flex-shrink:0;">
          ${labShortcut ? `<button class="btn-primary" id="btn-topic-lab">${labShortcut.text}</button>` : ""}
          <button class="btn-secondary" id="btn-topic-quiz">🎯 刷 ${topic.id} 真题</button>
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
            <div class="def-en">${c.defEn}</div>
            <div class="def-cn cn-only">${c.defCn}</div>
            ${c.tableHtml ? `<div style="overflow-x:auto;">${c.tableHtml}</div>` : ""}
            ${c.formula ? `<div class="formula-box">${c.formula.replace(/\n/g, "<br>")}</div>` : ""}
            ${c.trap ? `<div class="trap-box"><strong>⚠️ 5 分避坑：</strong>${c.trap}</div>` : ""}
            ${c.example ? `<div class="example-box"><strong>💡 实例：</strong>${c.example}</div>` : ""}
          </article>
        `;
      }).join("")}

      <div style="display:flex;justify-content:space-between;margin-top:20px;">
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

    if (labShortcut) {
      document.getElementById("btn-topic-lab").addEventListener("click", () => {
        state.labTab = labShortcut.lab;
        switchTab("labs");
      });
    }

    document.getElementById("btn-topic-quiz").addEventListener("click", () => {
      ui.quizMode = "practice";
      ui.quizTopic = topic.id;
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
      <div>${next ? `<button class="btn-primary" data-next-topic="${next.id}">下一节：${next.id} ${next.titleEn} →</button>` : `<button class="btn-primary" id="btn-finish-learn">完成全部精讲，去刷题 →</button>`}</div>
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
      msg: "【课件 1.3 Slide 21 #4】发电厂被毁导致严重缺电缺水，生产资源总量永久性萎缩，整条 PPC 向内移动（经济负增长）。"
    },
    unemp: {
      name: "⑥ 大批工人失业（衰退）",
      maxX: 100,
      maxY: 100,
      pointOverride: { x: 42, y: 40 },
      badge: "PPC 不移！点掉入内部",
      msg: "【超级高频陷阱！Slide 21 #6】工人还在、机器还在，只是暂时闲置！所以 PPC 曲线本身【不移动】，而是生产点掉进曲线内部（Feasible but Inefficient）。"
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
    if (shape === "linear") {
      return maxY * (1 - ratio);
    }
    // 标准凹向原点曲线：(x/maxX)^2 + (y/maxY)^2 = 1（在第一象限平滑外凸，保证机会成本严格递增）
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

    // 当前活动点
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

    // 计算再多生产 10 单位 Pizza 的机会成本
    const nextX = Math.min(sc.maxX, curX + 10);
    const dx = nextX - curX;
    const nextY = ppcYAt(nextX, sc.maxX, sc.maxY, ui.ppcShape);
    const dy = curY - nextY;
    const marginalOC = dx > 0.5 ? dy / dx : (ui.ppcShape === "linear" ? sc.maxY / sc.maxX : Infinity);

    // 点击点状态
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
        desc = `你点击了 (${fmtNum(cx)} Pizzas, ${fmtNum(cy)} Computers)，位于曲线内部：当前存在闲置资源或失业，本可以多造 ${fmtNum(curveY - cy)} 台电脑而不牺牲披萨！`;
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
              <!-- 网格线 -->
              ${[20, 40, 60, 80, 100, 120].map((v) => `
                <line x1="${mapX(v)}" y1="${padT}" x2="${mapX(v)}" y2="${padT + plotH}" stroke="#e2e8f0" stroke-dasharray="3 3" />
                <line x1="${padL}" y1="${mapY(v)}" x2="${padL + plotW}" y2="${mapY(v)}" stroke="#e2e8f0" stroke-dasharray="3 3" />
                <text x="${mapX(v)}" y="${padT + plotH + 18}" font-size="11" fill="#64748b" text-anchor="middle">${v}</text>
                <text x="${padL - 8}" y="${mapY(v) + 4}" font-size="11" fill="#64748b" text-anchor="end">${v}</text>
              `).join("")}

              <!-- 坐标轴 -->
              <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + plotH}" stroke="#334155" stroke-width="2" />
              <line x1="${padL}" y1="${padT + plotH}" x2="${padL + plotW}" y2="${padT + plotH}" stroke="#334155" stroke-width="2" />
              <text x="${padL + plotW / 2}" y="${H - 8}" font-size="13" font-weight="700" fill="#1e293b" text-anchor="middle">Pizzas 披萨 (Good X)</text>
              <text x="16" y="${padT + plotH / 2}" font-size="13" font-weight="700" fill="#1e293b" text-anchor="middle" transform="rotate(-90 16 ${padT + plotH / 2})">Computers 电脑 (Good Y)</text>

              <!-- 原始虚线基准（发生移动时展示对比） -->
              ${isShifted ? `<path d="${basePath}" fill="none" stroke="#94a3b8" stroke-width="2.5" stroke-dasharray="6 5" />` : ""}

              <!-- 当前 PPC 曲线 -->
              <path d="${activePath}" fill="none" stroke="#2563eb" stroke-width="3.5" stroke-linecap="round" />

              <!-- 辅助虚线到坐标轴 -->
              <line x1="${mapX(curX)}" y1="${mapY(curY)}" x2="${mapX(curX)}" y2="${padT + plotH}" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.65" />
              <line x1="${padL}" y1="${mapY(curY)}" x2="${mapX(curX)}" y2="${mapY(curY)}" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.65" />

              <!-- 当前生产点 -->
              <circle cx="${mapX(curX)}" cy="${mapY(curY)}" r="7.5" fill="${isInsidePoint ? "#d97706" : "#2563eb"}" stroke="#fff" stroke-width="2.5" />
              <text x="${mapX(curX) + 11}" y="${mapY(curY) - 8}" font-size="12.5" font-weight="800" fill="${isInsidePoint ? "#b45309" : "#1d4ed8"}">
                ${isInsidePoint ? "失业点" : "生产点"} (${fmtNum(curX)}, ${fmtNum(curY)})
              </text>

              <!-- 用户点击的测试点 -->
              ${clickSvg}
            </svg>
          </div>

          <!-- 滑块控制沿曲线移动 -->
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
              <li><strong>资源 / 技术全行业变好</strong> → 双边外移</li>
              <li><strong>仅某一种商品技术进步</strong> → 该轴单边旋转外移</li>
              <li><strong>失业 / 衰退</strong> → 曲线不动，点掉入内部</li>
              <li><strong>价格 / 需求 / 口味变化</strong> → 曲线不动，沿线移动</li>
            </ul>
          </div>
        </div>
      </div>
    `;

    document.getElementById("ppc-btn-concave").addEventListener("click", () => {
      ui.ppcShape = "concave";
      renderLabPPC();
    });
    document.getElementById("ppc-btn-linear").addEventListener("click", () => {
      ui.ppcShape = "linear";
      renderLabPPC();
    });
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
    "robert-frank": { label: "AP真题 Robert & Frank", mode: "output", a: "Robert", b: "Frank", gx: "Coconuts 椰子", gy: "Palm Leaves 棕榈叶", ax: 4, ay: 8, bx: 2, by: 12 },
    "ben-ann": { label: "AP真题 Ben & Ann", mode: "output", a: "Ben", b: "Ann", gx: "Pages 论文页", gy: "Words 打字数", ax: 1, ay: 50, bx: 3, by: 60 }
  };

  function renderLabCA() {
    const body = document.getElementById("lab-body");
    const isOut = ui.caMode === "output";
    const ax = Math.max(0.1, Number(ui.caAX) || 1);
    const ay = Math.max(0.1, Number(ui.caAY) || 1);
    const bx = Math.max(0.1, Number(ui.caBX) || 1);
    const by = Math.max(0.1, Number(ui.caBY) || 1);

    // 绝对优势（Output 比大，Input 比小）
    const aaX = isOut
      ? (ax > bx ? ui.caAName : ax < bx ? ui.caBName : "平局 Tie")
      : (ax < bx ? ui.caAName : ax > bx ? ui.caBName : "平局 Tie");
    const aaY = isOut
      ? (ay > by ? ui.caAName : ay < by ? ui.caBName : "平局 Tie")
      : (ay < by ? ui.caAName : ay > by ? ui.caBName : "平局 Tie");

    // 机会成本计算
    // Output: OC(X) = Y / X;  Input: OC(X) = X / Y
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
                : `OC of 1 ${ui.caGoodX} = (${ui.caGoodX} 所需时间) ÷ (${ui.caGoodY} 所需时间)`}
            </span>
          </div>

          <table class="mini-table">
            <thead>
              <tr>
                <th>${isOut ? "最大产量 (Output)" : "生产1单位所需时间 (Input)"}</th>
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

    document.getElementById("ca-mode-out").addEventListener("click", () => {
      ui.caMode = "output";
      ui.caPreset = "custom";
      renderLabCA();
    });
    document.getElementById("ca-mode-in").addEventListener("click", () => {
      ui.caMode = "input";
      ui.caPreset = "custom";
      renderLabCA();
    });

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
        ui.caTotPrice = -1; // reset midpoint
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
      label: "练习题：披萨 ($4) vs 汽水 ($2) · 预算 $18",
      nameX: "Pizza 披萨",
      nameY: "Soda 汽水",
      px: 4,
      py: 2,
      budget: 18,
      muX: [40, 32, 24, 16, 8],
      muY: [24, 16, 12, 8, 2]
    }
  };

  function getOptimalBundle(p, budget, px, py) {
    let qx = 0, qy = 0, rem = budget, steps = [];
    while (true) {
      const canX = qx < p.muX.length && rem >= px;
      const canY = qy < p.muY.length && rem >= py;
      if (!canX && !canY) break;
      const rx = canX ? p.muX[qx] / px : -Infinity;
      const ry = canY ? p.muY[qy] / py : -Infinity;
      if (rx >= ry) {
        qx++;
        rem -= px;
        steps.push("X");
      } else {
        qy++;
        rem -= py;
        steps.push("Y");
      }
    }
    const tu = p.muX.slice(0, qx).reduce((a, b) => a + b, 0) + p.muY.slice(0, qy).reduce((a, b) => a + b, 0);
    return { qx, qy, tu, rem, steps };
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
      if (isOptimalNow) {
        hintText = `🎉 完美！你找到了最优消费组合（${ui.utQx} ${p.nameX} + ${ui.utQy} ${p.nameY}），总效用达到最大值 ${opt.tu} utils！`;
      } else {
        hintText = `预算已用尽（当前总效用 ${totalU} utils），但最优解可达 ${opt.tu} utils（${opt.qx} ${p.nameX} + ${opt.qy} ${p.nameY}）。试着重置并每次选 MU/P 更高的那个！`;
      }
    } else if (nextRx !== null && (nextRy === null || nextRx > nextRy)) {
      hintText = `💡 边际建议：下 1 次 ${p.nameX} 的性价比 MU/P = ${fmtNum(nextRx)}，高于 ${p.nameY}（${nextRy !== null ? fmtNum(nextRy) : "预算不足"}）→ 推荐买 1 次 ${p.nameX}！`;
    } else if (nextRy !== null && (nextRx === null || nextRy > nextRx)) {
      hintText = `💡 边际建议：下 1 次 ${p.nameY} 的性价比 MU/P = ${fmtNum(nextRy)}，高于 ${p.nameX}（${nextRx !== null ? fmtNum(nextRx) : "预算不足"}）→ 推荐买 1 次 ${p.nameY}！`;
    } else {
      hintText = `💡 两者下一个单位的 MU/P 恰好相等（都是 ${fmtNum(nextRx)}），如果预算够，两个都值得买！`;
    }

    // 单商品 TU vs MU 联动数据（吃汉堡：MU = [40, 30, 20, 10, 0, -10]）
    const burgerMU = [40, 30, 20, 10, 0, -10];
    const burgerTU = [];
    let acc = 0;
    burgerMU.forEach((v) => { acc += v; burgerTU.push(acc); });

    const curBurgerQ = ui.utSingleQ;
    const curBurgerMU = curBurgerQ === 0 ? 0 : burgerMU[curBurgerQ - 1];
    const curBurgerTU = curBurgerQ === 0 ? 0 : burgerTU[curBurgerQ - 1];

    body.innerHTML = `
      <div class="lab-layout" style="margin-bottom:18px;">
        <div class="card">
          <div class="card-title">
            <span>① 双商品预算分配实战（Optimal Consumption Rule）</span>
          </div>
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
              <!-- 0 轴线 -->
              <line x1="44" y1="210" x2="395" y2="210" stroke="#334155" stroke-width="1.8" />
              <line x1="44" y1="24" x2="44" y2="245" stroke="#334155" stroke-width="1.8" />
              <text x="38" y="214" font-size="10.5" fill="#64748b" text-anchor="end">0</text>
              <text x="38" y="130" font-size="10.5" fill="#64748b" text-anchor="end">50</text>
              <text x="38" y="50" font-size="10.5" fill="#64748b" text-anchor="end">100</text>
              <text x="38" y="232" font-size="10.5" fill="#dc2626" text-anchor="end">-10</text>

              <!-- MU 柱状图 -->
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

              <!-- TU 折线 -->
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

    document.getElementById("ut-buy-x").addEventListener("click", () => {
      if (nextRx !== null) { ui.utQx++; renderLabUtility(); }
    });
    document.getElementById("ut-buy-y").addEventListener("click", () => {
      if (nextRy !== null) { ui.utQy++; renderLabUtility(); }
    });
    document.getElementById("ut-reset").addEventListener("click", () => {
      ui.utQx = 0; ui.utQy = 0; renderLabUtility();
    });
    document.getElementById("ut-auto").addEventListener("click", () => {
      ui.utQx = opt.qx; ui.utQy = opt.qy;
      toast(`已自动按最大 MU/P 原则分配完预算：${opt.qx}×X, ${opt.qy}×Y`);
      renderLabUtility();
    });
    document.getElementById("ut-single-slider").addEventListener("input", (e) => {
      ui.utSingleQ = Number(e.target.value);
      renderLabUtility();
    });
  }

  // ================= 4. FLASHCARDS =================
  function buildFcDeck() {
    let list = DATA.flashcards.slice();
    if (ui.fcFilter !== "all") {
      list = list.filter((c) => c.topic === ui.fcFilter);
    }
    if (ui.fcOnlyUnmastered) {
      list = list.filter((c) => state.fcStatus[c.id] !== "easy");
    }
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
                <div class="fc-hint">先在脑中用英文或中文复述它的定义与考法，再翻转核对</div>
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
      btn.addEventListener("click", () => {
        ui.fcFilter = btn.dataset.fcF;
        ui.fcIndex = 0;
        ui.fcFlipped = false;
        renderFlashcards();
      });
    });

    document.getElementById("fc-unmastered-chk").addEventListener("change", (e) => {
      ui.fcOnlyUnmastered = e.target.checked;
      ui.fcIndex = 0;
      ui.fcFlipped = false;
      renderFlashcards();
    });

    document.getElementById("fc-shuffle").addEventListener("click", () => {
      DATA.flashcards.sort(() => Math.random() - 0.5);
      ui.fcIndex = 0;
      ui.fcFlipped = false;
      toast("闪卡顺序已打乱！");
      renderFlashcards();
    });

    if (!card) {
      document.getElementById("fc-show-all").addEventListener("click", () => {
        ui.fcOnlyUnmastered = false;
        ui.fcFilter = "all";
        renderFlashcards();
      });
      return;
    }

    document.getElementById("fc-scene").addEventListener("click", () => {
      ui.fcFlipped = !ui.fcFlipped;
      renderFlashcards();
    });
    document.getElementById("fc-prev").addEventListener("click", () => {
      ui.fcIndex = (ui.fcIndex - 1 + total) % total;
      ui.fcFlipped = false;
      renderFlashcards();
    });
    document.getElementById("fc-next").addEventListener("click", () => {
      ui.fcIndex = (ui.fcIndex + 1) % total;
      ui.fcFlipped = false;
      renderFlashcards();
    });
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
    if (ui.fcDeck.length > 1) {
      ui.fcIndex = (ui.fcIndex + 1) % ui.fcDeck.length;
    }
    updateGlobalChrome();
    renderFlashcards();
  }

  // ================= 5. QUIZ & MOCK EXAM =================
  function prepareQuizQuestions() {
    if (ui.quizMode === "wrong") {
      ui.quizQuestions = DATA.questions.filter((q) => state.wrongIds.includes(q.id));
    } else if (ui.quizMode === "practice") {
      ui.quizQuestions = ui.quizTopic === "all"
        ? DATA.questions.slice()
        : DATA.questions.filter((q) => q.topic === ui.quizTopic);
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
        const ok = sel === q.answer;
        state.quizHistory[q.id] = { selected: sel, correct: ok };
        if (!ok && !state.wrongIds.includes(q.id)) state.wrongIds.push(q.id);
      }
    });
    saveState();
    updateGlobalChrome();
    renderQuiz();
  }

  function formatTime(sec) {
    const m = Math.floor(Math.max(0, sec) / 60);
    const s = Math.max(0, sec) % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function renderQuiz() {
    if (ui.quizMode !== "mock") {
      clearInterval(ui.mockTimerId);
      prepareQuizQuestions();
    }
    const el = document.getElementById("view-quiz");

    const modeTabs = `
      <div class="quiz-topbar">
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <button class="btn-soft ${ui.quizMode === "practice" ? "active" : ""}" id="qm-practice">📝 自由刷题 (${DATA.questions.length})</button>
          <button class="btn-soft ${ui.quizMode === "mock" ? "active" : ""}" id="qm-mock">⏱️ 18分钟限时模考 (15题)</button>
          <button class="btn-soft ${ui.quizMode === "wrong" ? "active" : ""}" id="qm-wrong">🔥 错题本 (${state.wrongIds.length})</button>
        </div>
        ${ui.quizMode === "practice" ? `
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="btn-soft ${ui.quizTopic === "all" ? "active" : ""}" data-qt="all">全单元</button>
            ${DATA.topics.map((t) => `<button class="btn-soft ${ui.quizTopic === t.id ? "active" : ""}" data-qt="${t.id}">${t.id}</button>`).join("")}
          </div>
        ` : ui.quizMode === "mock" ? `
          <div style="display:flex;align-items:center;gap:10px;">
            <span class="badge badge-amber" style="font-size:13.5px;padding:5px 12px;">⏱️ <span id="mock-timer-text">${formatTime(ui.mockSecondsLeft)}</span></span>
            ${!ui.mockSubmitted ? `<button class="btn-primary" id="btn-submit-mock">交卷评分</button>` : `<button class="btn-secondary" id="btn-restart-mock">再考一套</button>`}
          </div>
        ` : ""}
      </div>
    `;

    // 模考结果头部横幅
    let mockSummaryHtml = "";
    if (ui.quizMode === "mock" && ui.mockSubmitted) {
      const right = ui.quizQuestions.filter((q) => ui.mockAnswers[q.id] === q.answer).length;
      const pct = Math.round((right / ui.quizQuestions.length) * 100);
      const apScore = pct >= 80 ? "5 分水平 🎉" : pct >= 67 ? "4 分水平 💪" : pct >= 53 ? "3 分水平" : "需补强基础";
      mockSummaryHtml = `
        <div class="verdict-box ${pct >= 80 ? "ok" : "info"}" style="margin-bottom:16px;margin-top:0;">
          <strong>🏁 模考成绩：${right} / ${ui.quizQuestions.length}（正确率 ${pct}%）· 预估 AP 表现：${apScore}</strong>
          <div style="margin-top:4px;">所有错题已自动收入「错题本」，点击下方题号即可逐题查看详细解析！</div>
        </div>
      `;
    }

    if (ui.quizQuestions.length === 0) {
      el.innerHTML = modeTabs + `
        <div class="card" style="text-align:center;padding:48px 20px;">
          <div style="font-size:38px;margin-bottom:10px;">🌟</div>
          <h3>${ui.quizMode === "wrong" ? "太棒了！错题本目前空空如也！" : "该筛选下暂无题目"}</h3>
          <p style="color:var(--ink-muted);margin:8px 0 18px;">去自由刷题或开启一场 18 分钟计时模考检验实力吧。</p>
          <button class="btn-primary" id="btn-go-all-q">进入自由刷题</button>
        </div>
      `;
      bindQuizTopListeners();
      const goBtn = document.getElementById("btn-go-all-q");
      if (goBtn) goBtn.addEventListener("click", () => { ui.quizMode = "practice"; ui.quizTopic = "all"; renderQuiz(); });
      return;
    }

    const q = ui.quizQuestions[ui.quizIndex];
    const letters = ["A", "B", "C", "D", "E"];
    const practiceRec = state.quizHistory[q.id];
    const selected = ui.quizMode === "mock" ? ui.mockAnswers[q.id] : practiceRec?.selected;
    const revealed = ui.quizMode === "mock" ? ui.mockSubmitted : selected !== undefined;

    el.innerHTML = `
      ${modeTabs}
      ${mockSummaryHtml}
      <div class="quiz-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <div style="display:flex;gap:8px;align-items:center;">
            <span class="badge badge-blue">Q${ui.quizIndex + 1} / ${ui.quizQuestions.length}</span>
            <span class="badge badge-purple">Topic ${q.topic}</span>
            <span class="badge ${q.difficulty.includes("5分") || q.difficulty.includes("易错") ? "badge-amber" : "badge-green"}">${q.difficulty}</span>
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
              <button class="quiz-opt ${cls}" data-opt="${idx}" ${revealed && ui.quizMode === "mock" ? "disabled" : ""}>
                <span class="opt-letter">${letters[idx]}</span>
                <span>${opt}</span>
              </button>
            `;
          }).join("")}
        </div>

        ${revealed ? `
          <div class="quiz-explain">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <strong style="color:${selected === q.answer ? "var(--green)" : "var(--red)"};">
                ${selected === q.answer ? "✅ 回答正确！" : `❌ 正确答案是 ${letters[q.answer]}`}
              </strong>
              ${state.wrongIds.includes(q.id) ? `<button class="btn-soft" id="btn-remove-wrong" style="padding:4px 10px;font-size:12px;">移出错题本 ✓</button>` : ""}
            </div>
            <div>${q.explain}</div>
          </div>
        ` : ""}

        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:18px;flex-wrap:wrap;gap:10px;">
          <button class="btn-secondary" id="q-prev" ${ui.quizIndex === 0 ? "disabled style='opacity:.45'" : ""}>← 上一题</button>
          ${ui.quizMode === "practice" && revealed ? `<button class="btn-secondary" id="q-redo">重做本题</button>` : ""}
          <button class="btn-primary" id="q-next">
            ${ui.quizIndex < ui.quizQuestions.length - 1 ? "下一题 →" : (ui.quizMode === "mock" && !ui.mockSubmitted ? "去交卷评分" : "回到第 1 题")}
          </button>
        </div>

        <div class="quiz-nav-dots">
          ${ui.quizQuestions.map((item, i) => {
            let dCls = i === ui.quizIndex ? "current" : "";
            if (ui.quizMode === "mock") {
              if (ui.mockSubmitted) {
                dCls += ui.mockAnswers[item.id] === item.answer ? " right" : " wrong";
              } else if (ui.mockAnswers[item.id] !== undefined) {
                dCls += " answered";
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
          const ok = idx === q.answer;
          state.quizHistory[q.id] = { selected: idx, correct: ok };
          if (!ok && !state.wrongIds.includes(q.id)) {
            state.wrongIds.push(q.id);
            toast("已自动加入错题本");
          }
          saveState();
          updateGlobalChrome();
          renderQuiz();
        }
      });
    });

    const rmWrong = document.getElementById("btn-remove-wrong");
    if (rmWrong) {
      rmWrong.addEventListener("click", () => {
        state.wrongIds = state.wrongIds.filter((id) => id !== q.id);
        saveState();
        updateGlobalChrome();
        toast("已移出错题本！");
        renderQuiz();
      });
    }

    const redoBtn = document.getElementById("q-redo");
    if (redoBtn) {
      redoBtn.addEventListener("click", () => {
        delete state.quizHistory[q.id];
        saveState();
        updateGlobalChrome();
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
      dot.addEventListener("click", () => {
        ui.quizIndex = Number(dot.dataset.qidx);
        renderQuiz();
      });
    });
  }

  function bindQuizTopListeners() {
    document.getElementById("qm-practice").addEventListener("click", () => {
      ui.quizMode = "practice";
      ui.quizIndex = 0;
      renderQuiz();
    });
    document.getElementById("qm-mock").addEventListener("click", () => {
      startMockExam();
    });
    document.getElementById("qm-wrong").addEventListener("click", () => {
      ui.quizMode = "wrong";
      ui.quizIndex = 0;
      renderQuiz();
    });
    document.querySelectorAll("[data-qt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.quizTopic = btn.dataset.qt;
        ui.quizIndex = 0;
        renderQuiz();
      });
    });
    const subBtn = document.getElementById("btn-submit-mock");
    if (subBtn) subBtn.addEventListener("click", submitMockExam);
    const reBtn = document.getElementById("btn-restart-mock");
    if (reBtn) reBtn.addEventListener("click", startMockExam);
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
          <span style="font-size:13px;color:var(--ink-muted);">AP 5 分贴士：FRQ 一定要写单位（Shoes / Wheat）并写出数字计算过程！</span>
        </div>
      </div>
    `;

    el.querySelectorAll("[data-frq-i]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.frqIndex = Number(btn.dataset.frqI);
        renderFrq();
      });
    });

    el.querySelectorAll("[data-frq-note]").forEach((ta) => {
      ta.addEventListener("input", (e) => {
        state.frqNotes[ta.dataset.frqNote] = e.target.value;
        saveState();
      });
    });

    el.querySelectorAll("[data-frq-chk]").forEach((chk) => {
      chk.addEventListener("change", (e) => {
        state.frqChecked[chk.dataset.frqChk] = e.target.checked;
        saveState();
        renderFrq();
      });
    });

    document.getElementById("btn-toggle-rubric").addEventListener("click", () => {
      ui.frqShowRubric[frq.id] = !showRubric;
      renderFrq();
    });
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
          <span class="hl-formula">1. Opportunity Cost (Output 产量题 · OOO):</span>  OC of 1 X = Y 产量 ÷ X 产量<br>
          <span class="hl-formula">2. Opportunity Cost (Input  投入题 · IOU):</span>  OC of 1 X = X 投入 ÷ Y 投入<br>
          <span class="hl-formula">3. Mutually Beneficial Terms of Trade:</span>     Low OC(X)  &lt;  Price of 1 X  &lt;  High OC(X)<br>
          <span class="hl-formula">4. Economic Cost &amp; Net Benefit:</span>           Economic Cost = Explicit + Implicit；Net Benefit = TB − TC<br>
          <span class="hl-formula">5. Marginal Decision Rule:</span>                Keep doing while MB ≥ MC；Stop before MB &lt; MC<br>
          <span class="hl-formula">6. Marginal Utility:</span>                      MU = ΔTU / ΔQ；Free good → MU = 0；Priced → MU = MC<br>
          <span class="hl-formula">7. Optimal Consumption Rule (2 Goods):</span>    MU(x) / P(x) = MU(y) / P(y)   &amp;   Px·Qx + Py·Qy = Income
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="card-title"><span>🚨 Unit 1 六大必避 5 分陷阱</span></div>
          <ol style="margin-left:18px;font-size:13.5px;display:flex;flex-direction:column;gap:10px;color:var(--ink-secondary);">
            <li><strong>机会成本 ≠ 所有放弃项之和</strong>：只算「次优（next best）」那一个；且<strong>沉没成本（Sunk Cost）</strong>绝不算入。</li>
            <li><strong>Money 不是 Capital</strong>：生产要素里的 Capital 仅指实物资本（机器厂房）和人力资本（技能教育）。</li>
            <li><strong>失业不会移动 PPC</strong>：失业是点从曲线上掉进曲线内部；需求/价格变化只是沿曲线移动，都不移 PPC！</li>
            <li><strong>贸易不移动 PPC</strong>：专业化与贸易让国家在自己 PPC 上生产，但<strong>消费（Consume）</strong>在 PPC 之外。</li>
            <li><strong>Input 题绝对优势看小的</strong>：做一件事所需时间越短越强；比较优势永远看机会成本更低的。</li>
            <li><strong>MU 递减 ≠ TU 下降</strong>：只要 MU &gt; 0，总效用 TU 仍在上升；MU = 0 时 TU 最大；MU &lt; 0 时 TU 才降。</li>
          </ol>
        </div>

        <div class="card">
          <div class="card-title"><span>🎯 期末考 &amp; AP 5 分行动建议（10 年级专属）</span></div>
          <div style="font-size:13.5px;color:var(--ink-secondary);display:flex;flex-direction:column;gap:10px;">
            <p><strong>1. 善用右上角「AP 英文模式」：</strong>先用「中英双语」把概念和实验室玩透，考前一周切换到「AP 英文」重刷一遍闪卡和 15 题限时模考，练出英文秒读题干的速度。</p>
            <p><strong>2. 攻克 Unit 1 的过关标准：</strong><br>
              ✅ 闪卡 27 个术语全部「秒懂」<br>
              ✅ 18 分钟模考连续 2 次 ≥ 13/15（86%）<br>
              ✅ 两道 FRQ 不看 Rubric 都能拿到 ≥ 5/6 分</p>
            <p><strong>3. 接下来无缝扩展 Unit 2 &amp; Unit 3：</strong>等你把 Unit 1 刷满 85%+，随时告诉我，我们可以直接往这个应用里加入 Unit 2（供需平衡、弹性、税收与无谓损失交互图）和 Unit 3（短期成本 MC/ATC/AVC 绘图实验室）！</p>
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
      if (confirm("确定要清空 Unit 1 的所有掌握记录、错题本和 FRQ 笔记吗？")) {
        state = structuredClone(DEFAULT_STATE);
        saveState();
        switchTab("dashboard");
        toast("学习记录已重置");
      }
    });

    // 闪卡键盘快捷键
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

  // 启动应用
  initEvents();
  switchTab(state.tab || "dashboard");
})();
