(function () {
  "use strict";

  const u3Ui = {
    // Lab 1: 小厨房招工 (TP / MP / MC)
    workers: 3,

    // Lab 2: 短期成本曲线与移线检验
    fixedCost: 48, // 基准 48，范围 20..90
    varShift: 0,   // 基准 0，范围 -2..+6

    // Lab 3: 完全竞争老板决策台 (MR=MC & Shut-down)
    firmPrice: 15.5 // 4..20 (min AVC = 7.0, min ATC ≈ 12.56)
  };

  function fmt(n) {
    if (!Number.isFinite(n)) return "∞";
    if (Math.abs(n - Math.round(n)) < 0.01) return String(Math.round(n));
    return Number(n.toFixed(2)).toString();
  }

  // ================= Lab 1: 小厨房招工模拟器 (3.1) =================
  const PIZZA_TP = [0, 10, 25, 45, 60, 70, 75, 75, 70];
  const PIZZA_MP = [0, 10, 15, 20, 15, 10, 5, 0, -5];
  const WAGE = 60;

  function renderLabProd(container) {
    const L = u3Ui.workers;
    const tp = PIZZA_TP[L];
    const mp = PIZZA_MP[L];
    const ap = L > 0 ? tp / L : 0;
    const mc = L > 0 && mp > 0 ? WAGE / mp : Infinity;

    let stageBadge = "未开工";
    let stageCls = "info";
    let stageText = "点「+ 招 1 名员工」看看只有 1 台烤箱的小厨房会发生什么变化！";
    if (L >= 1 && L <= 3) {
      stageBadge = "Stage I · 分工爽期（边际报酬递增）";
      stageCls = "ok";
      stageText = `招第 ${L} 个人时，大家分工切菜、揉面、烤炉，效率越来越高（MP = ${mp} 正在上升），所以每多烤 1 个披萨分摊的工资成本（MC = $${fmt(mc)}）反而越来越便宜！`;
    } else if (L >= 4 && L <= 6) {
      stageBadge = "Stage II · 开始挤了（边际报酬递减！）";
      stageCls = "info";
      stageText = `烤箱只有 1 台换不了（固定要素），招到第 ${L} 个人时大家开始排队等烤箱！他只多贡献了 MP = ${mp} 个披萨（比上一个人少），虽然总产量 TP=${tp} 还在涨，但单杯新增成本 MC 已经飙升到 $${fmt(mc)}！`;
    } else if (L === 7) {
      stageBadge = "Stage II 尽头 · 零边际产量 (MP = 0)";
      stageCls = "info";
      stageText = `第 7 个人进来纯围观（MP = 0），总产量 TP 停在最高峰 75 个，老板白白多发一份 $60 工资！`;
    } else if (L === 8) {
      stageBadge = "Stage III · 挤爆帮倒忙（负报酬 MP < 0！）";
      stageCls = "bad";
      stageText = `第 8 个人把厨房挤爆、撞翻烤盘（MP = -5）！总产量 TP 从 75 跌回 70，老板绝不会招到这里！`;
    }

    container.innerHTML = `
      <div class="lab-layout">
        <div class="card">
          <div class="card-title">
            <span>🍕 1 台烤箱披萨店：招人越多越好吗？</span>
            <span class="badge ${stageCls === "ok" ? "badge-green" : stageCls === "bad" ? "badge-red" : "badge-amber"}">${stageBadge}</span>
          </div>

          <div class="grid-4" style="margin-bottom:12px;">
            <div class="stat-card" style="padding:10px 12px;"><div class="stat-label">员工数 L</div><div class="stat-value" style="font-size:19px;">${L} 人</div></div>
            <div class="stat-card" style="padding:10px 12px;"><div class="stat-label">总产量 TP</div><div class="stat-value" style="font-size:19px;color:var(--green);">${tp} 个</div></div>
            <div class="stat-card" style="padding:10px 12px;"><div class="stat-label">最后1人多干 MP</div><div class="stat-value" style="font-size:19px;color:${mp < 0 ? "var(--red)" : "var(--primary)"};">${L === 0 ? "-" : mp}</div></div>
            <div class="stat-card" style="padding:10px 12px;"><div class="stat-label">每份新增成本 MC</div><div class="stat-value" style="font-size:19px;color:var(--amber);">${L === 0 ? "-" : mp > 0 ? "$" + fmt(mc) : "∞"}</div></div>
          </div>

          <div class="svg-stage">
            <svg viewBox="0 0 480 265">
              <!-- 0 轴 -->
              <line x1="46" y1="205" x2="455" y2="205" stroke="#334155" stroke-width="1.8" />
              <line x1="46" y1="22" x2="46" y2="240" stroke="#334155" stroke-width="1.8" />
              <text x="40" y="209" font-size="10.5" fill="#64748b" text-anchor="end">0</text>
              <text x="40" y="120" font-size="10.5" fill="#64748b" text-anchor="end">40</text>
              <text x="40" y="42" font-size="10.5" fill="#64748b" text-anchor="end">80</text>

              <!-- MP 柱状图 (放大 2.5 倍更易观察) -->
              ${PIZZA_MP.slice(1).map((m, idx) => {
                const w = idx + 1;
                const cx = 46 + w * 48;
                const h = Math.abs(m) * 2.4;
                const y = m >= 0 ? 205 - h : 205;
                const isCur = w === L;
                const fill = m < 0 ? "#ef4444" : w <= 3 ? (isCur ? "#059669" : "#6ee7b7") : (isCur ? "#2563eb" : "#93c5fd");
                return `
                  <rect x="${cx - 14}" y="${y}" width="28" height="${Math.max(3, h)}" rx="4" fill="${fill}" opacity="${isCur ? 1 : 0.78}" />
                  <text x="${cx}" y="${m >= 0 ? y - 5 : y + h + 12}" font-size="10.5" font-weight="700" fill="${m < 0 ? "#dc2626" : "#1e3a8a"}" text-anchor="middle">${m}</text>
                  <text x="${cx}" y="255" font-size="11" font-weight="${isCur ? "800" : "500"}" fill="${isCur ? "#2563eb" : "#475569"}" text-anchor="middle">${w}人</text>
                `;
              }).join("")}

              <!-- TP 折线 -->
              <polyline
                fill="none"
                stroke="#059669"
                stroke-width="3"
                points="${PIZZA_TP.map((v, i) => `${46 + i * 48},${205 - v * 2.1}`).join(" ")}"
              />
              ${PIZZA_TP.map((v, i) => {
                const cx = 46 + i * 48, cy = 205 - v * 2.1, isCur = i === L;
                return i === 0 ? "" : `
                  <circle cx="${cx}" cy="${cy}" r="${isCur ? 6.5 : 4}" fill="${isCur ? "#059669" : "#fff"}" stroke="#059669" stroke-width="2.5" />
                  <text x="${cx}" y="${cy - 9}" font-size="10" font-weight="700" fill="#047857" text-anchor="middle">TP:${v}</text>
                `;
              }).join("")}
            </svg>
          </div>

          <div style="display:flex;align-items:center;gap:10px;margin-top:12px;flex-wrap:wrap;">
            <button class="btn-secondary" id="u3-w-dec" ${L <= 0 ? "disabled style='opacity:.45'" : ""}>− 减 1 人</button>
            <button class="btn-primary" id="u3-w-inc" ${L >= 8 ? "disabled style='opacity:.45'" : ""}>+ 招 1 名员工</button>
            <input type="range" class="slider-input" style="flex:1;min-width:140px;" id="u3-w-slider" min="0" max="8" value="${L}" />
          </div>

          <div class="verdict-box ${stageCls}">${stageText}</div>
        </div>

        <div class="card">
          <div class="card-title"><span>🪞 看懂 MP 和 MC 为什么像照镜子（日薪 $60/人）</span></div>
          <p style="font-size:13px;color:var(--ink-muted);margin-bottom:10px;">
            注意看表里的第 3 行：第 3 个人效率最高（<strong>MP 最高 = 20</strong>），此时每份披萨的新增人工成本（<strong>MC = $60 ÷ 20 = $3 最低！</strong>）。之后人越多越挤，MP 往下掉，MC 就反着往上飙！
          </p>
          <table class="mini-table">
            <thead><tr><th class="num">员工 L</th><th class="num">总产量 TP</th><th class="num">边际 MP</th><th class="num">人均 AP</th><th class="num">MC ($60÷MP)</th></tr></thead>
            <tbody>
              ${PIZZA_TP.slice(1).map((t, idx) => {
                const w = idx + 1, m = PIZZA_MP[w], a = t / w, c = m > 0 ? WAGE / m : Infinity;
                const isCur = w === L;
                return `
                  <tr style="${isCur ? "background:var(--primary-soft);font-weight:800;" : ""}">
                    <td class="num">${w}人</td>
                    <td class="num">${t}</td>
                    <td class="num" style="color:${m < 0 ? "var(--red)" : w === 3 ? "var(--green)" : "inherit"};">${m} ${w === 3 ? "↑顶" : ""}</td>
                    <td class="num">${fmt(a)}</td>
                    <td class="num" style="color:${w === 3 ? "var(--green)" : m <= 0 ? "var(--red)" : "inherit"};">${m > 0 ? "$" + fmt(c) : "∞ 亏"} ${w === 3 ? "↓底" : ""}</td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
          <div class="trap-box" style="margin-top:12px;">
            <strong>💡 一句话记住：</strong>因为「边际报酬递减（人挤厨房）」，所以短期里 MC 曲线先降后升、长成一个「耐克勾」！
          </div>
        </div>
      </div>
    `;

    document.getElementById("u3-w-dec").addEventListener("click", () => { if (u3Ui.workers > 0) { u3Ui.workers--; renderLabProd(container); } });
    document.getElementById("u3-w-inc").addEventListener("click", () => { if (u3Ui.workers < 8) { u3Ui.workers++; renderLabProd(container); } });
    document.getElementById("u3-w-slider").addEventListener("input", (e) => { u3Ui.workers = Number(e.target.value); renderLabProd(container); });
  }

  // ================= Lab 2: 短期成本曲线与移线检验台 (3.2) =================
  function costModel(q, F, dv) {
    const avc = (10 + dv) - 1.2 * q + 0.12 * q * q;
    const mc = (10 + dv) - 2.4 * q + 0.36 * q * q;
    const afc = F / q;
    const atc = avc + afc;
    return { avc, mc, afc, atc };
  }

  function curvePath(fn, qMin, qMax, maxP, mx, my) {
    const pts = [];
    const steps = 50;
    for (let i = 0; i <= steps; i++) {
      const q = qMin + ((qMax - qMin) * i) / steps;
      const p = fn(q);
      if (p >= 0 && p <= maxP) {
        pts.push(`${pts.length === 0 ? "M" : "L"} ${mx(q).toFixed(1)} ${my(p).toFixed(1)}`);
      }
    }
    return pts.join(" ");
  }

  function renderLabCosts(container) {
    const W = 500, H = 370;
    const padL = 52, padR = 24, padT = 22, padB = 46;
    const plotW = W - padL - padR, plotH = H - padT - padB;
    const maxQ = 12, maxP = 30;
    const mx = (q) => padL + (q / maxQ) * plotW;
    const my = (p) => padT + plotH - (p / maxP) * plotH;

    const F = u3Ui.fixedCost;
    const dv = u3Ui.varShift;
    const baseF = 48, baseDv = 0;
    const fixedChanged = F !== baseF;
    const varChanged = dv !== baseDv;

    const pBaseMC = curvePath((q) => costModel(q, baseF, baseDv).mc, 0.5, 11.5, maxP, mx, my);
    const pBaseATC = curvePath((q) => costModel(q, baseF, baseDv).atc, 1.5, 11.8, maxP, mx, my);
    const pBaseAVC = curvePath((q) => costModel(q, baseF, baseDv).avc, 0.8, 11.8, maxP, mx, my);

    const pMC = curvePath((q) => costModel(q, F, dv).mc, 0.5, 11.5, maxP, mx, my);
    const pATC = curvePath((q) => costModel(q, F, dv).atc, 1.4, 11.8, maxP, mx, my);
    const pAVC = curvePath((q) => costModel(q, F, dv).avc, 0.8, 11.8, maxP, mx, my);
    const pAFC = curvePath((q) => costModel(q, F, dv).afc, 1.4, 11.8, maxP, mx, my);

    // 精确求最低 AVC 点 (q=5) 和最低 ATC 点（遍历高精度找 min）
    const minAvcQ = 5, minAvcP = costModel(5, F, dv).avc;
    let minAtcQ = 5, minAtcP = 999;
    for (let q = 2; q <= 11.8; q += 0.05) {
      const a = costModel(q, F, dv).atc;
      if (a < minAtcP) { minAtcP = a; minAtcQ = q; }
    }

    let shiftHint = "拖动右侧两个滑块，亲眼验证 AP 考场最爱考的「房租涨价 vs 工资涨价」移线铁律！";
    if (fixedChanged && !varChanged) {
      shiftHint = `🏠 你调整了【房租/固定成本 TFC = $${F}】：快看图上！<strong>只有 ATC（深蓝）和 AFC（紫）移动了，红色 MC 和绿色 AVC 与原虚线完全重合、纹丝不动！</strong>`;
    } else if (!fixedChanged && varChanged) {
      shiftHint = `🥛 你调整了【原料/工资可变成本 ${dv > 0 ? "+$" + dv : "-$" + Math.abs(dv)}】：快看图上！<strong>MC、AVC、ATC 三条线全跟着平移，只有紫色的 AFC 纹丝不动！</strong>`;
    } else if (fixedChanged && varChanged) {
      shiftHint = `同时调整了固定成本和可变成本：4 条线全部移动！点「重置回基准」可单独对比两种成本的影响。`;
    }

    container.innerHTML = `
      <div class="lab-layout">
        <div class="card">
          <div class="card-title"><span>短期成本四线图（MC / ATC / AVC / AFC）</span></div>
          <div class="svg-stage">
            <svg viewBox="0 0 ${W} ${H}">
              ${[2, 4, 6, 8, 10, 12].map((q) => `<line x1="${mx(q)}" y1="${padT}" x2="${mx(q)}" y2="${padT + plotH}" stroke="#e2e8f0" stroke-dasharray="3 3" /><text x="${mx(q)}" y="${padT + plotH + 17}" font-size="10.5" fill="#64748b" text-anchor="middle">${q}</text>`).join("")}
              ${[5, 10, 15, 20, 25].map((p) => `<line x1="${padL}" y1="${my(p)}" x2="${padL + plotW}" y2="${my(p)}" stroke="#e2e8f0" stroke-dasharray="3 3" /><text x="${padL - 8}" y="${my(p) + 4}" font-size="10.5" fill="#64748b" text-anchor="end">$${p}</text>`).join("")}

              <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + plotH}" stroke="#334155" stroke-width="2" />
              <line x1="${padL}" y1="${padT + plotH}" x2="${padL + plotW}" y2="${padT + plotH}" stroke="#334155" stroke-width="2" />
              <text x="${padL + plotW / 2}" y="${H - 8}" font-size="12.5" font-weight="700" fill="#1e293b" text-anchor="middle">Quantity of Output (Q)</text>
              <text x="15" y="${padT + plotH / 2}" font-size="12.5" font-weight="700" fill="#1e293b" text-anchor="middle" transform="rotate(-90 15 ${padT + plotH / 2})">Cost ($ / unit)</text>

              <!-- 原始虚线参照 -->
              ${(fixedChanged || varChanged) ? `
                <path d="${pBaseMC}" fill="none" stroke="#fca5a5" stroke-width="2" stroke-dasharray="5 5" />
                <path d="${pBaseATC}" fill="none" stroke="#93c5fd" stroke-width="2" stroke-dasharray="5 5" />
                <path d="${pBaseAVC}" fill="none" stroke="#86efac" stroke-width="2" stroke-dasharray="5 5" />
              ` : ""}

              <!-- 当前四线 -->
              <path d="${pAFC}" fill="none" stroke="#8b5cf6" stroke-width="2.2" stroke-dasharray="4 3" />
              <path d="${pAVC}" fill="none" stroke="#059669" stroke-width="3" />
              <path d="${pATC}" fill="none" stroke="#2563eb" stroke-width="3" />
              <path d="${pMC}" fill="none" stroke="#dc2626" stroke-width="3.2" />

              <!-- 标记两个最低点交点 -->
              <circle cx="${mx(minAvcQ)}" cy="${my(minAvcP)}" r="5" fill="#059669" stroke="#fff" stroke-width="2" />
              <circle cx="${mx(minAtcQ)}" cy="${my(minAtcP)}" r="5" fill="#2563eb" stroke="#fff" stroke-width="2" />

              <!-- 曲线标签 -->
              <text x="${mx(10.8)}" y="${my(Math.min(28.5, costModel(10.8, F, dv).mc)) - 6}" font-size="12" font-weight="800" fill="#dc2626">MC</text>
              <text x="${mx(11.3)}" y="${my(Math.min(28.5, costModel(11.3, F, dv).atc)) - 6}" font-size="12" font-weight="800" fill="#2563eb">ATC</text>
              <text x="${mx(11.3)}" y="${my(Math.min(28.5, costModel(11.3, F, dv).avc)) + 14}" font-size="12" font-weight="800" fill="#059669">AVC</text>
              <text x="${mx(11.3)}" y="${my(costModel(11.3, F, dv).afc) - 6}" font-size="11" font-weight="700" fill="#7c3aed">AFC</text>
            </svg>
          </div>
          <div style="font-size:12.5px;color:var(--ink-muted);margin-top:8px;">
            🟢 绿点 = MC 穿过 AVC 最低点 ($${fmt(minAvcP)}) · 🔵 蓝点 = MC 穿过 ATC 最低点 ($${fmt(minAtcP)}) · 越往右 ATC 和 AVC 越靠近但永不相交！
          </div>
        </div>

        <div class="card">
          <div class="card-title"><span>🧪 移线实验：房租涨价 vs 原料/工资涨价</span></div>

          <div style="padding:14px;border-radius:12px;background:var(--primary-soft);border:1px solid var(--primary-border);margin-bottom:12px;">
            <div class="control-row" style="margin-top:0;">
              <span style="font-size:13.5px;font-weight:700;color:var(--primary-dark);">🏠 房租 / 固定成本 (TFC)：<strong>$${F}</strong></span>
              <span style="font-size:12px;color:var(--ink-muted);">基准 $48</span>
            </div>
            <input type="range" class="slider-input" id="u3-fc-slider" min="20" max="90" step="4" value="${F}" />
            <div style="font-size:12px;color:var(--ink-secondary);">试试把房租拉到 $88：观察红色 MC 和绿色 AVC 动不动！</div>
          </div>

          <div style="padding:14px;border-radius:12px;background:var(--amber-soft);border:1px solid var(--amber-border);margin-bottom:12px;">
            <div class="control-row" style="margin-top:0;">
              <span style="font-size:13.5px;font-weight:700;color:#92400e;">🥛 原料/工资变动 (Variable Cost)：<strong>${dv >= 0 ? "+$" + dv : "-$" + Math.abs(dv)}</strong>/件</span>
              <span style="font-size:12px;color:var(--ink-muted);">基准 $0</span>
            </div>
            <input type="range" class="slider-input" id="u3-vc-slider" min="-2" max="6" step="1" value="${dv}" />
            <div style="font-size:12px;color:#78350f;">试试把可变成本调到 +$4：观察哪 3 条线齐刷刷上移！</div>
          </div>

          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn-soft" id="u3-pre-rent">情景1：房租暴涨 (+$40)</button>
            <button class="btn-soft" id="u3-pre-wage">情景2：员工涨薪 (+$4/件)</button>
            <button class="btn-secondary" id="u3-cost-reset">重置回基准</button>
          </div>

          <div class="verdict-box info" style="margin-top:14px;">${shiftHint}</div>
        </div>
      </div>
    `;

    document.getElementById("u3-fc-slider").addEventListener("input", (e) => { u3Ui.fixedCost = Number(e.target.value); renderLabCosts(container); });
    document.getElementById("u3-vc-slider").addEventListener("input", (e) => { u3Ui.varShift = Number(e.target.value); renderLabCosts(container); });
    document.getElementById("u3-pre-rent").addEventListener("click", () => { u3Ui.fixedCost = 88; u3Ui.varShift = 0; renderLabCosts(container); });
    document.getElementById("u3-pre-wage").addEventListener("click", () => { u3Ui.fixedCost = 48; u3Ui.varShift = 4; renderLabCosts(container); });
    document.getElementById("u3-cost-reset").addEventListener("click", () => { u3Ui.fixedCost = 48; u3Ui.varShift = 0; renderLabCosts(container); });
  }

  // ================= Lab 3: 完全竞争老板决策台 (3.5 & 3.6 & 3.7) =================
  function renderLabFirm(container) {
    const W = 500, H = 370;
    const padL = 52, padR = 24, padT = 22, padB = 46;
    const plotW = W - padL - padR, plotH = H - padT - padB;
    const maxQ = 12, maxP = 24;
    const mx = (q) => padL + (q / maxQ) * plotW;
    const my = (p) => padT + plotH - (p / maxP) * plotH;

    const F = 36;
    const minAvc = 7.0;
    // 找 min ATC 精确值
    let minAtcQ = 7.36, minAtc = 999;
    for (let q = 4; q <= 10; q += 0.02) {
      const a = costModel(q, F, 0).atc;
      if (a < minAtc) { minAtc = a; minAtcQ = q; }
    }

    const P = u3Ui.firmPrice;
    const shutDown = P < minAvc;

    // 解 rising MC(Q) = P => 0.36 Q^2 - 2.4 Q + (10 - P) = 0
    // Q = (2.4 + sqrt(2.4^2 - 4*0.36*(10-P))) / 0.72
    let qStar = 0;
    if (!shutDown) {
      const disc = Math.max(0, 5.76 - 1.44 * (10 - P));
      qStar = (2.4 + Math.sqrt(disc)) / 0.72;
    }

    const atcAtQ = qStar > 0 ? costModel(qStar, F, 0).atc : 0;
    const avcAtQ = qStar > 0 ? costModel(qStar, F, 0).avc : 0;
    const tr = P * qStar;
    const tc = qStar > 0 ? atcAtQ * qStar : F;
    const profit = tr - tc;

    let statusBadge, statusCls, rectSvg = "", adviceHtml = "";
    if (shutDown) {
      statusBadge = "🚨 立刻关门停产 (Shut Down, Q = 0)";
      statusCls = "bad";
      adviceHtml = `<strong>P ($${fmt(P)}) &lt; 最低 AVC ($7.00)！</strong><br>卖 1 杯连材料人工费都赚不回来！硬开工只会亏得比房租 $36 还多 → <strong>立刻关门停产（Q = 0）</strong>，把亏损锁死在房租 TFC = -$36！`;
    } else if (P < minAtc - 0.18) {
      statusBadge = "🟠 亏钱但短期继续开 (Minimize Loss)";
      statusCls = "info";
      rectSvg = `<rect x="${padL}" y="${my(atcAtQ)}" width="${mx(qStar) - padL}" height="${my(P) - my(atcAtQ)}" fill="#f59e0b" opacity="0.34" stroke="#d97706" stroke-width="1.5" /><text x="${(padL + mx(qStar)) / 2}" y="${(my(atcAtQ) + my(P)) / 2 + 4}" font-size="11.5" font-weight="800" fill="#92400e" text-anchor="middle">亏损 $${fmt(-profit)}</text>`;
      adviceHtml = `<strong>AVC ($${fmt(avcAtQ)}) ≤ P ($${fmt(P)}) &lt; ATC ($${fmt(atcAtQ)})！</strong><br>虽然总账亏了 <strong>$${fmt(-profit)}</strong>，但比起关门干亏全部房租 <strong>$36</strong>，开门卖 ${fmt(qStar)} 件少亏了 <strong>$${fmt(36 + profit)}</strong>！所以短期咬牙继续开；熬到长期租约到期后厂商会陆续退出（Exit），把价格拉回 $${fmt(minAtc)}。`;
    } else if (Math.abs(P - minAtc) <= 0.18) {
      statusBadge = "🔵 盈亏平衡 (Break-even / Normal Profit)";
      statusCls = "ok";
      adviceHtml = `<strong>P = min ATC ($${fmt(minAtc)}) → 长期均衡完美点！</strong><br>此时经济利润 = $0（正常利润，老板已经赚回了机会成本，会计利润为正！），既不吸引新店进场，也没人倒闭退出，同时实现生产效率与配置效率！`;
    } else {
      statusBadge = "🟢 赚取正经济利润 (Economic Profit!)";
      statusCls = "ok";
      rectSvg = `<rect x="${padL}" y="${my(P)}" width="${mx(qStar) - padL}" height="${my(atcAtQ) - my(P)}" fill="#10b981" opacity="0.34" stroke="#059669" stroke-width="1.5" /><text x="${(padL + mx(qStar)) / 2}" y="${(my(P) + my(atcAtQ)) / 2 + 4}" font-size="11.5" font-weight="800" fill="#065f46" text-anchor="middle">盈利 +$${fmt(profit)}</text>`;
      adviceHtml = `<strong>P ($${fmt(P)}) &gt; ATC ($${fmt(atcAtQ)})！</strong><br>按 MR = MC 生产 ${fmt(qStar)} 件，净赚超额经济利润 <strong>+$${fmt(profit)}</strong>！但到了长期，这么赚钱会吸引大批新同行涌入（Enter）把市场价压回 $${fmt(minAtc)}。`;
    }

    const pMC = curvePath((q) => costModel(q, F, 0).mc, 0.5, 11.2, maxP, mx, my);
    const pATC = curvePath((q) => costModel(q, F, 0).atc, 1.5, 11.8, maxP, mx, my);
    const pAVC = curvePath((q) => costModel(q, F, 0).avc, 0.8, 11.8, maxP, mx, my);

    container.innerHTML = `
      <div class="lab-layout">
        <div class="card">
          <div class="card-title">
            <span>🏪 完全竞争小店决策台（Mr. DARP + MR = MC）</span>
          </div>
          <div class="svg-stage">
            <svg viewBox="0 0 ${W} ${H}">
              ${[2, 4, 6, 8, 10, 12].map((q) => `<line x1="${mx(q)}" y1="${padT}" x2="${mx(q)}" y2="${padT + plotH}" stroke="#e2e8f0" stroke-dasharray="3 3" /><text x="${mx(q)}" y="${padT + plotH + 17}" font-size="10.5" fill="#64748b" text-anchor="middle">${q}</text>`).join("")}
              ${[4, 8, 12, 16, 20].map((p) => `<line x1="${padL}" y1="${my(p)}" x2="${padL + plotW}" y2="${my(p)}" stroke="#e2e8f0" stroke-dasharray="3 3" /><text x="${padL - 8}" y="${my(p) + 4}" font-size="10.5" fill="#64748b" text-anchor="end">$${p}</text>`).join("")}

              ${rectSvg}

              <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + plotH}" stroke="#334155" stroke-width="2" />
              <line x1="${padL}" y1="${padT + plotH}" x2="${padL + plotW}" y2="${padT + plotH}" stroke="#334155" stroke-width="2" />
              <text x="${padL + plotW / 2}" y="${H - 8}" font-size="12.5" font-weight="700" fill="#1e293b" text-anchor="middle">Quantity (Q)</text>
              <text x="15" y="${padT + plotH / 2}" font-size="12.5" font-weight="700" fill="#1e293b" text-anchor="middle" transform="rotate(-90 15 ${padT + plotH / 2})">Price / Cost ($)</text>

              <path d="${pAVC}" fill="none" stroke="#059669" stroke-width="2.6" />
              <path d="${pATC}" fill="none" stroke="#2563eb" stroke-width="2.8" />
              <path d="${pMC}" fill="none" stroke="#dc2626" stroke-width="3" />

              <!-- 水平价格线 Mr. DARP -->
              <line x1="${padL}" y1="${my(P)}" x2="${padL + plotW}" y2="${my(P)}" stroke="#0f172a" stroke-width="2.4" stroke-dasharray="6 4" />
              <text x="${padL + plotW - 4}" y="${my(P) - 6}" font-size="11.5" font-weight="800" fill="#0f172a" text-anchor="end">MR = D = AR = P ($${fmt(P)})</text>

              ${!shutDown ? `
                <line x1="${mx(qStar)}" y1="${my(Math.max(P, atcAtQ))}" x2="${mx(qStar)}" y2="${padT + plotH}" stroke="#475569" stroke-width="1.4" stroke-dasharray="4 3" />
                <circle cx="${mx(qStar)}" cy="${my(P)}" r="6" fill="#0f172a" stroke="#fff" stroke-width="2" />
                <circle cx="${mx(qStar)}" cy="${my(atcAtQ)}" r="5" fill="#2563eb" stroke="#fff" stroke-width="2" />
              ` : ""}

              <text x="${mx(10.6)}" y="${my(22.5)}" font-size="11.5" font-weight="800" fill="#dc2626">MC</text>
              <text x="${mx(11.3)}" y="${my(costModel(11.3, F, 0).atc) - 6}" font-size="11.5" font-weight="800" fill="#2563eb">ATC</text>
              <text x="${mx(11.3)}" y="${my(costModel(11.3, F, 0).avc) + 14}" font-size="11.5" font-weight="800" fill="#059669">AVC</text>
            </svg>
          </div>
        </div>

        <div class="card">
          <div class="card-title">
            <span>调节市场售价，决定开店还是关门</span>
            <span class="badge ${statusCls === "ok" ? "badge-green" : statusCls === "bad" ? "badge-red" : "badge-amber"}">${statusBadge}</span>
          </div>

          <div class="control-row">
            <span style="font-size:13.5px;font-weight:700;">市场售价 Price：<strong>$${fmt(P)}</strong></span>
            <span style="font-size:12px;color:var(--ink-muted);">停产线 $7.00 · 盈亏平衡 $${fmt(minAtc)}</span>
          </div>
          <input type="range" class="slider-input" id="u3-p-slider" min="4" max="20" step="0.5" value="${P}" />

          <div style="display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 14px;">
            <button class="btn-soft" data-u3-p="16.5">🟢 盈利 ($16.5)</button>
            <button class="btn-soft" data-u3-p="10">🟠 亏本但继续开 ($10)</button>
            <button class="btn-soft" data-u3-p="5.5">🚨 立刻关门 ($5.5)</button>
            <button class="btn-primary" id="u3-go-lr" style="font-size:12.5px;padding:6px 12px;">⏭️ 推演长期均衡</button>
          </div>

          <div class="grid-3" style="margin-bottom:12px;">
            <div class="stat-card" style="padding:10px 12px;"><div class="stat-label">最优产量 Q*</div><div class="stat-value" style="font-size:18px;">${fmt(qStar)}</div></div>
            <div class="stat-card" style="padding:10px 12px;"><div class="stat-label">总收入 TR</div><div class="stat-value" style="font-size:18px;">$${fmt(tr)}</div></div>
            <div class="stat-card" style="padding:10px 12px;"><div class="stat-label">经济利润/亏损</div><div class="stat-value" style="font-size:18px;color:${profit > 0.5 ? "var(--green)" : profit < -0.5 ? "var(--red)" : "var(--primary)"};">${profit >= 0 ? "+$" + fmt(profit) : "-$" + fmt(-profit)}</div></div>
          </div>

          <div class="verdict-box ${statusCls}">${adviceHtml}</div>
        </div>
      </div>
    `;

    document.getElementById("u3-p-slider").addEventListener("input", (e) => { u3Ui.firmPrice = Number(e.target.value); renderLabFirm(container); });
    container.querySelectorAll("[data-u3-p]").forEach((btn) => {
      btn.addEventListener("click", () => { u3Ui.firmPrice = Number(btn.dataset.u3P); renderLabFirm(container); });
    });
    document.getElementById("u3-go-lr").addEventListener("click", () => {
      u3Ui.firmPrice = Number(minAtc.toFixed(2));
      renderLabFirm(container);
    });
  }

  window.AP_MICRO_U3_LABS = {
    tabs: [
      { id: "prod", title: "🍕 Lab 1 · 小厨房招工模拟器", desc: "Topic 3.1 · 亲眼看边际报酬递减与 MP/MC 照镜子" },
      { id: "costs", title: "📈 Lab 2 · 成本四线与移线台", desc: "Topic 3.2 · 房租涨价 vs 工资涨价，哪几条线动一目了然" },
      { id: "firm", title: "🏪 Lab 3 · 完全竞争老板决策台", desc: "Topic 3.5–3.7 · 盈利/亏本开店/停产线 + 长期结局" }
    ],
    render(tabId, container) {
      if (tabId === "costs") renderLabCosts(container);
      else if (tabId === "firm") renderLabFirm(container);
      else renderLabProd(container);
    }
  };
})();
