(function () {
  "use strict";

  const u2Ui = {
    // Lab 1: Supply & Demand + Double Shifts
    sdShiftD: 0, // -24 .. +24
    sdShiftS: 0, // -24 .. +24
    sdPreset: "base",
    sdTestP: 50,
    sdShowDiseq: false,

    // Lab 2: Elasticity & TR Test
    elPrice: 50,
    elCalcMode: "xed", // 'ped' | 'xed' | 'yed'
    elP1: 4,
    elP2: 6,
    elQ1: 60,
    elQ2: 40,
    elPctQ: -50,
    elPctX: 25,

    // Lab 3: Government Intervention & Trade
    govMode: "ceiling", // 'ceiling' | 'floor' | 'tax' | 'tariff'
    ceilP: 32,
    floorP: 68,
    taxAmt: 20,
    taxElasticity: "balanced", // 'balanced' | 'inelasticD' | 'elasticD'
    tariffAmt: 12
  };

  function fmt(n) {
    if (!Number.isFinite(n)) return "∞";
    if (Math.abs(n - Math.round(n)) < 0.01) return String(Math.round(n));
    return Number(n.toFixed(2)).toString();
  }

  // ================= Lab 1: 供需均衡与双曲线移动台 =================
  const SD_PRESETS = {
    base: { name: "① 初始均衡", d: 0, s: 0, desc: "基准供需均衡：Pe = $50，Qe = 50，总剩余 TS = CS ($1250) + PS ($1250) = $2500。" },
    dUp: { name: "② 需求增加 (D→)", d: 18, s: 0, desc: "如替代品涨价/商品爆火：Demand 右移（Supply 不动，仅沿 S 滑动）→ Pe 涨、Qe 增！" },
    sDown: { name: "③ 供给减少 (S←)", d: 0, s: -18, desc: "如原料涨价/加税：Supply 左移（Demand 不动，仅沿 D 滑动）→ Pe 涨、Qe 减！" },
    bothUp: { name: "④ 双增：D↑ 且 S↑", d: 18, s: 12, desc: "【双移动：同向看数量】夏天疯抢奶茶 + 新开 10 家店：Q 确定暴增，P 不确定（试着调大 S 或 D 滑块亲眼看 P 涨跌反转！）。" },
    bothDown: { name: "⑤ 双减：D↓ 且 S↓", d: -16, s: -12, desc: "【双移动：同向看数量】天冷不喝冰奶茶 + 亏钱关一半店：Q 确定暴跌，P 不确定（Indeterminate）！" },
    dUpSDown: { name: "⑥ 买爆缺货：D↑ S↓", d: 18, s: -14, desc: "【双移动：反向看价格】流感抢特效药 + 工人病倒停产：P 铁定暴涨，Q 不确定（Indeterminate）！" },
    dDownSUp: { name: "⑦ 滞销扩产：D↓ S↑", d: -16, s: 18, desc: "【双移动：反向看价格】泡面滞销 + 全自动工厂投产：P 铁定暴跌，Q 不确定（Indeterminate）！" }
  };

  function renderLabSD(container) {
    const W = 500, H = 370;
    const padL = 54, padR = 24, padT = 22, padB = 46;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const maxV = 120;
    const mx = (q) => padL + (q / maxV) * plotW;
    const my = (p) => padT + plotH - (p / maxV) * plotH;

    const dS = u2Ui.sdShiftD;
    const sS = u2Ui.sdShiftS;
    // D: P = (100 + dS) - Q ; S: P = Q - sS
    const dInt = 100 + dS;
    const newQ = Math.max(5, Math.min(115, 50 + (dS + sS) / 2));
    const newP = Math.max(5, Math.min(115, 50 + (dS - sS) / 2));
    const sY0 = Math.max(0, -sS);
    const sX0 = Math.max(0, sS);
    // CS = 0.5 * newQ * (dInt - newP)
    const cs = 0.5 * newQ * Math.max(0, dInt - newP);
    // PS: trapezoid if sS > 0 else triangle from sY0
    const ps = sS <= 0
      ? 0.5 * newQ * Math.max(0, newP - sY0)
      : 0.5 * (sX0 + newQ) * newP;

    // 判定双移动还是单移动结论
    let verdictBadge = "市场均衡 Equilibrium";
    let verdictText = SD_PRESETS[u2Ui.sdPreset]?.desc || "";
    if (dS !== 0 && sS !== 0) {
      if ((dS > 0 && sS > 0) || (dS < 0 && sS < 0)) {
        verdictBadge = "双移动：同向看数量 (P Indeterminate!)";
        verdictText = `Demand 与 Supply 同向${dS > 0 ? "增加" : "减少"} → <strong>数量 Q 必然${dS > 0 ? "增加" : "减少"}</strong>（50 → ${fmt(newQ)}）；但价格 P 取决于哪条线移得更多 → <strong>AP 考试必答 Price is Indeterminate</strong>（当前因 ${Math.abs(dS) > Math.abs(sS) ? "D 幅度更大" : Math.abs(sS) > Math.abs(dS) ? "S 幅度更大" : "两者幅度相等"}，图中 P=${fmt(newP)}）。`;
      } else {
        verdictBadge = "双移动：反向看价格 (Q Indeterminate!)";
        verdictText = `Demand ${dS > 0 ? "增加" : "减少"}、Supply ${sS > 0 ? "增加" : "减少"}（方向相反）→ <strong>价格 P 必然${dS > 0 ? "上涨" : "下跌"}</strong>（$50 → $${fmt(newP)}）；但数量 Q 取决于谁移得更多 → <strong>AP 考试必答 Quantity is Indeterminate</strong>！`;
      }
    } else if (dS !== 0) {
      verdictBadge = `单边移动：Demand ${dS > 0 ? "右移 (↑)" : "左移 (↓)"}`;
      verdictText = `仅 Demand 移动，Supply 保持不动（卖家沿 S 滑动）：Pe $50 → $${fmt(newP)}，Qe 50 → ${fmt(newQ)}。`;
    } else if (sS !== 0) {
      verdictBadge = `单边移动：Supply ${sS > 0 ? "右移 (↑)" : "左移 (↓)"}`;
      verdictText = `仅 Supply 移动，Demand 保持不动（买家沿 D 滑动）：Pe $50 → $${fmt(newP)}，Qe 50 → ${fmt(newQ)}。`;
    }

    // 失衡测试价线
    let diseqSvg = "";
    let diseqBox = "";
    if (u2Ui.sdShowDiseq) {
      const tp = u2Ui.sdTestP;
      const qdAtP = Math.max(0, Math.min(maxV, dInt - tp));
      const qsAtP = Math.max(0, Math.min(maxV, tp + sS));
      const diff = qdAtP - qsAtP;
      const isShort = diff > 1;
      const isSurp = diff < -1;
      const col = isShort ? "#dc2626" : isSurp ? "#d97706" : "#059669";
      diseqSvg = `
        <line x1="${padL}" y1="${my(tp)}" x2="${padL + plotW}" y2="${my(tp)}" stroke="${col}" stroke-width="2.2" stroke-dasharray="5 4" />
        <line x1="${mx(Math.min(qdAtP, qsAtP))}" y1="${my(tp)}" x2="${mx(Math.max(qdAtP, qsAtP))}" y2="${my(tp)}" stroke="${col}" stroke-width="5" />
        <circle cx="${mx(qdAtP)}" cy="${my(tp)}" r="5" fill="#2563eb" />
        <circle cx="${mx(qsAtP)}" cy="${my(tp)}" r="5" fill="#059669" />
        <text x="${padL + plotW - 4}" y="${my(tp) - 7}" font-size="11.5" font-weight="800" fill="${col}" text-anchor="end">
          测试价 $${tp}：${isShort ? `Shortage ${fmt(diff)}` : isSurp ? `Surplus ${fmt(-diff)}` : "刚好均衡！"}
        </text>
      `;
      diseqBox = `
        <div class="verdict-box ${isShort ? "bad" : isSurp ? "info" : "ok"}">
          <strong>${isShort ? `🔥 短缺 Shortage = ${fmt(diff)} 单位` : isSurp ? `📦 过剩 Surplus = ${fmt(-diff)} 单位` : "✅ 当前价格恰好等于均衡价！"}</strong>
          <div style="margin-top:4px;font-size:13px;">
            价格 $${tp} 时，Qd = ${fmt(qdAtP)}，Qs = ${fmt(qsAtP)}。${isShort ? "买家买不到货竞相出高价 → 自由市场自动把价格推回 $" + fmt(newP) + "！" : isSurp ? "卖家货堆成山被迫降价清仓 → 自由市场自动把价格压回 $" + fmt(newP) + "！" : "市场出清（Market clears），无短缺也无过剩。"}
          </div>
        </div>
      `;
    }

    // 线段端点裁剪到 [0, maxV]
    const dX1 = Math.max(0, dInt - maxV), dY1 = dInt - dX1;
    const dX2 = Math.min(maxV, dInt), dY2 = dInt - dX2;
    const sX1 = Math.max(0, sS), sY1 = sX1 - sS;
    const sX2 = Math.min(maxV, maxV + sS), sY2 = sX2 - sS;

    // CS & PS 多边形点
    const csPoly = `${mx(0)},${my(Math.min(maxV, dInt))} ${mx(newQ)},${my(newP)} ${mx(0)},${my(newP)}`;
    const psPoly = sS <= 0
      ? `${mx(0)},${my(sY0)} ${mx(newQ)},${my(newP)} ${mx(0)},${my(newP)}`
      : `${mx(0)},${my(0)} ${mx(sX0)},${my(0)} ${mx(newQ)},${my(newP)} ${mx(0)},${my(newP)}`;

    container.innerHTML = `
      <div class="lab-layout">
        <div class="card">
          <div class="card-title">
            <span>供需均衡与 CS / PS 面积动态图</span>
            <label style="font-size:12.5px;font-weight:600;display:flex;align-items:center;gap:6px;cursor:pointer;">
              <input type="checkbox" id="sd-diseq-chk" ${u2Ui.sdShowDiseq ? "checked" : ""} />
              显示失衡价测试线
            </label>
          </div>

          <div class="svg-stage">
            <svg viewBox="0 0 ${W} ${H}">
              ${[20, 40, 60, 80, 100].map((v) => `
                <line x1="${mx(v)}" y1="${padT}" x2="${mx(v)}" y2="${padT + plotH}" stroke="#e2e8f0" stroke-dasharray="3 3" />
                <line x1="${padL}" y1="${my(v)}" x2="${padL + plotW}" y2="${my(v)}" stroke="#e2e8f0" stroke-dasharray="3 3" />
                <text x="${mx(v)}" y="${padT + plotH + 17}" font-size="10.5" fill="#64748b" text-anchor="middle">${v}</text>
                <text x="${padL - 8}" y="${my(v) + 4}" font-size="10.5" fill="#64748b" text-anchor="end">$${v}</text>
              `).join("")}

              <!-- CS & PS 面积 -->
              <polygon points="${csPoly}" fill="#3b82f6" opacity="0.16" />
              <polygon points="${psPoly}" fill="#10b981" opacity="0.18" />
              <text x="${mx(newQ * 0.28)}" y="${my(newP + (Math.min(maxV, dInt) - newP) * 0.38)}" font-size="12" font-weight="800" fill="#1d4ed8">CS</text>
              <text x="${mx(newQ * 0.28)}" y="${my(sY0 + (newP - sY0) * 0.55)}" font-size="12" font-weight="800" fill="#047857">PS</text>

              <!-- 坐标轴 -->
              <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + plotH}" stroke="#334155" stroke-width="2" />
              <line x1="${padL}" y1="${padT + plotH}" x2="${padL + plotW}" y2="${padT + plotH}" stroke="#334155" stroke-width="2" />
              <text x="${padL + plotW / 2}" y="${H - 8}" font-size="12.5" font-weight="700" fill="#1e293b" text-anchor="middle">Quantity (Q)</text>
              <text x="15" y="${padT + plotH / 2}" font-size="12.5" font-weight="700" fill="#1e293b" text-anchor="middle" transform="rotate(-90 15 ${padT + plotH / 2})">Price ($)</text>

              <!-- 原始基准虚线 -->
              ${(dS !== 0) ? `<line x1="${mx(0)}" y1="${my(100)}" x2="${mx(100)}" y2="${my(0)}" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 5" />` : ""}
              ${(sS !== 0) ? `<line x1="${mx(0)}" y1="${my(0)}" x2="${mx(100)}" y2="${my(100)}" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 5" />` : ""}

              <!-- 当前 Demand & Supply -->
              <line x1="${mx(dX1)}" y1="${my(dY1)}" x2="${mx(dX2)}" y2="${my(dY2)}" stroke="#2563eb" stroke-width="3.2" />
              <text x="${mx(dX2) - 4}" y="${my(dY2) - 8}" font-size="13" font-weight="800" fill="#2563eb" text-anchor="end">${dS === 0 ? "D" : "D1"}</text>

              <line x1="${mx(sX1)}" y1="${my(sY1)}" x2="${mx(sX2)}" y2="${my(sY2)}" stroke="#059669" stroke-width="3.2" />
              <text x="${mx(sX2) - 4}" y="${my(sY2) + 16}" font-size="13" font-weight="800" fill="#059669" text-anchor="end">${sS === 0 ? "S" : "S1"}</text>

              <!-- 均衡点 -->
              <line x1="${mx(newQ)}" y1="${my(newP)}" x2="${mx(newQ)}" y2="${padT + plotH}" stroke="#475569" stroke-width="1.3" stroke-dasharray="4 3" />
              <line x1="${padL}" y1="${my(newP)}" x2="${mx(newQ)}" y2="${my(newP)}" stroke="#475569" stroke-width="1.3" stroke-dasharray="4 3" />
              <circle cx="${mx(newQ)}" cy="${my(newP)}" r="6.5" fill="#0f172a" stroke="#fff" stroke-width="2.5" />
              <text x="${mx(newQ) + 10}" y="${my(newP) - 8}" font-size="12" font-weight="800" fill="#0f172a">E ($${fmt(newP)}, ${fmt(newQ)})</text>

              ${diseqSvg}
            </svg>
          </div>

          <div class="grid-3" style="margin-top:12px;">
            <div style="padding:9px 11px;border-radius:10px;background:var(--surface-subtle);border:1px solid var(--border);">
              <div style="font-size:11px;color:var(--ink-muted);">均衡价格 Pe / 数量 Qe</div>
              <div style="font-size:17px;font-weight:800;">$${fmt(newP)} / ${fmt(newQ)}</div>
            </div>
            <div style="padding:9px 11px;border-radius:10px;background:var(--primary-soft);border:1px solid var(--primary-border);">
              <div style="font-size:11px;color:var(--primary-dark);">消费者剩余 CS</div>
              <div style="font-size:17px;font-weight:800;color:var(--primary);">$${fmt(cs)}</div>
            </div>
            <div style="padding:9px 11px;border-radius:10px;background:var(--green-soft);border:1px solid var(--green-border);">
              <div style="font-size:11px;color:var(--green);">生产者剩余 PS</div>
              <div style="font-size:17px;font-weight:800;color:var(--green);">$${fmt(ps)}</div>
            </div>
          </div>

          ${u2Ui.sdShowDiseq ? `
            <div style="margin-top:12px;">
              <div class="control-row">
                <span style="font-size:13px;font-weight:700;">拖动失衡测试价格：<strong>$${u2Ui.sdTestP}</strong></span>
                <span style="font-size:12px;color:var(--ink-muted);">高于 $${fmt(newP)} 过剩 · 低于 $${fmt(newP)} 短缺</span>
              </div>
              <input type="range" class="slider-input" id="sd-diseq-slider" min="15" max="85" value="${u2Ui.sdTestP}" />
            </div>
            ${diseqBox}
          ` : ""}
        </div>

        <div class="card">
          <div class="card-title">
            <span>自由拖动曲线 &amp; 双移动情景模拟</span>
            <span class="badge badge-purple">${verdictBadge}</span>
          </div>

          <div style="margin-bottom:12px;">
            <div class="control-row">
              <span style="font-size:13px;font-weight:700;color:var(--primary);">Demand 需求移动：${dS > 0 ? `+${dS} (右移)` : dS < 0 ? `${dS} (左移)` : "不动 (0)"}</span>
            </div>
            <input type="range" class="slider-input" id="sd-slider-d" min="-24" max="24" step="2" value="${dS}" />

            <div class="control-row">
              <span style="font-size:13px;font-weight:700;color:var(--green);">Supply 供给移动：${sS > 0 ? `+${sS} (右移)` : sS < 0 ? `${sS} (左移)` : "不动 (0)"}</span>
            </div>
            <input type="range" class="slider-input" id="sd-slider-s" min="-24" max="24" step="2" value="${sS}" />
          </div>

          <div class="scenario-grid">
            ${Object.entries(SD_PRESETS).map(([k, item]) => `
              <button class="scenario-btn ${u2Ui.sdPreset === k ? "active" : ""}" data-sd-pre="${k}">${item.name}</button>
            `).join("")}
          </div>

          <div class="verdict-box info" style="margin-top:14px;">
            <strong>🧠 AP 考试结论拆解：</strong>
            <div style="margin-top:4px;">${verdictText}</div>
          </div>
        </div>
      </div>
    `;

    document.getElementById("sd-slider-d").addEventListener("input", (e) => { u2Ui.sdShiftD = Number(e.target.value); u2Ui.sdPreset = "custom"; renderLabSD(container); });
    document.getElementById("sd-slider-s").addEventListener("input", (e) => { u2Ui.sdShiftS = Number(e.target.value); u2Ui.sdPreset = "custom"; renderLabSD(container); });
    document.getElementById("sd-diseq-chk").addEventListener("change", (e) => { u2Ui.sdShowDiseq = e.target.checked; renderLabSD(container); });
    const dqSlider = document.getElementById("sd-diseq-slider");
    if (dqSlider) dqSlider.addEventListener("input", (e) => { u2Ui.sdTestP = Number(e.target.value); renderLabSD(container); });

    container.querySelectorAll("[data-sd-pre]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = SD_PRESETS[btn.dataset.sdPre];
        u2Ui.sdPreset = btn.dataset.sdPre;
        u2Ui.sdShiftD = p.d;
        u2Ui.sdShiftS = p.s;
        renderLabSD(container);
      });
    });
  }

  // ================= Lab 2: 弹性与总收益检验台 =================
  function renderLabElasticity(container) {
    const W = 460, H = 330;
    const padL = 52, padR = 24, padT = 22, padB = 44;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const mx = (q) => padL + (q / 100) * plotW;
    const my = (p) => padT + plotH - (p / 100) * plotH;

    const p = u2Ui.elPrice;
    const q = 100 - p;
    const tr = p * q;
    const ped = p / q; // on P = 100 - Q, |dQ/dP| * (P/Q) = 1 * P/Q
    const zone = ped > 1.02 ? "Elastic (富有弹性 · 上半段)" : ped < 0.98 ? "Inelastic (缺乏弹性 · 下半段)" : "Unit Elastic (中点 · TR 最大！)";
    const zoneCol = ped > 1.02 ? "#2563eb" : ped < 0.98 ? "#d97706" : "#059669";

    const nextP = Math.min(95, p + 5);
    const nextTR = nextP * (100 - nextP);
    const raiseAdvice = ped > 1.02
      ? `此时位于 Elastic 区（PED=${fmt(ped)} > 1）：若再涨价到 $${nextP}，TR 会从 $${tr} 跌到 $${nextTR} → <strong>应该降价促销赚更多！</strong>`
      : ped < 0.98
      ? `此时位于 Inelastic 区（PED=${fmt(ped)} < 1）：若涨价到 $${nextP}，TR 会从 $${tr} 涨到 $${nextTR} → <strong>应该涨价赚更多！</strong>`
      : `此时正处中点 Unit Elastic（PED = 1）：总收益 TR = $${tr} 达到<strong>整条曲线最高峰</strong>！无论涨价还是降价 TR 都会下降。`;

    // 右侧计算器逻辑
    let calcResultHtml = "";
    if (u2Ui.elCalcMode === "ped") {
      const p1 = Math.max(0.1, Number(u2Ui.elP1) || 1);
      const p2 = Math.max(0.1, Number(u2Ui.elP2) || 1);
      const q1 = Math.max(0.1, Number(u2Ui.elQ1) || 1);
      const q2 = Math.max(0.1, Number(u2Ui.elQ2) || 1);
      const pctQ = ((q2 - q1) / ((q1 + q2) / 2)) * 100;
      const pctP = ((p2 - p1) / ((p1 + p2) / 2)) * 100;
      const val = pctP === 0 ? Infinity : Math.abs(pctQ / pctP);
      const tag = val > 1.01 ? "Elastic (富有弹性)" : val < 0.99 ? "Inelastic (缺乏弹性)" : "Unit Elastic (单位弹性)";
      calcResultHtml = `
        <div class="verdict-box info">
          <strong>中点公式计算结果：PED = ${fmt(val)} → ${tag}</strong>
          <div style="margin-top:4px;font-size:13px;">
            %ΔQ = ${fmt(pctQ)}% · %ΔP = ${fmt(pctP)}%<br>
            总收益对比：前 TR = $${fmt(p1 * q1)} → 后 TR = $${fmt(p2 * q2)}
          </div>
        </div>
      `;
    } else if (u2Ui.elCalcMode === "xed") {
      const val = u2Ui.elPctX === 0 ? 0 : u2Ui.elPctQ / u2Ui.elPctX;
      const cls = val > 0 ? "ok" : val < 0 ? "bad" : "info";
      const label = val > 0 ? "Substitutes（替代品 · 正号！）" : val < 0 ? "Complements（互补品 · 负号！）" : "Unrelated（无关商品）";
      calcResultHtml = `
        <div class="verdict-box ${cls}">
          <strong>XED = (${u2Ui.elPctQ}%) ÷ (${u2Ui.elPctX}%) = ${val > 0 ? "+" : ""}${fmt(val)} → ${label}</strong>
          <div style="margin-top:4px;font-size:13px;">牢记：XED 必须保留正负号！「正替负补」一秒出答案。</div>
        </div>
      `;
    } else {
      const val = u2Ui.elPctX === 0 ? 0 : u2Ui.elPctQ / u2Ui.elPctX;
      const cls = val > 0 ? "ok" : val < 0 ? "bad" : "info";
      const label = val > 1 ? "Normal Luxury Good（正常奢侈品 · YED > 1）" : val > 0 ? "Normal Necessity（正常必需品 · 0 < YED ≤ 1）" : val < 0 ? "Inferior Good（劣等品 · 负号！）" : "与收入无关";
      calcResultHtml = `
        <div class="verdict-box ${cls}">
          <strong>YED = (${u2Ui.elPctQ}%) ÷ (${u2Ui.elPctX}%) = ${val > 0 ? "+" : ""}${fmt(val)} → ${label}</strong>
          <div style="margin-top:4px;font-size:13px;">牢记：YED 必须保留正负号！「正正常，负劣等」。</div>
        </div>
      `;
    }

    container.innerHTML = `
      <div class="lab-layout">
        <div class="card">
          <div class="card-title">
            <span>① 直线需求曲线「弹性 ≠ 斜率」与 Total Revenue 矩形</span>
          </div>
          <div class="svg-stage">
            <svg viewBox="0 0 ${W} ${H}">
              ${[20, 40, 60, 80, 100].map((v) => `
                <line x1="${mx(v)}" y1="${padT}" x2="${mx(v)}" y2="${padT + plotH}" stroke="#e2e8f0" stroke-dasharray="3 3" />
                <line x1="${padL}" y1="${my(v)}" x2="${padL + plotW}" y2="${my(v)}" stroke="#e2e8f0" stroke-dasharray="3 3" />
                <text x="${mx(v)}" y="${padT + plotH + 17}" font-size="10.5" fill="#64748b" text-anchor="middle">${v}</text>
                <text x="${padL - 8}" y="${my(v) + 4}" font-size="10.5" fill="#64748b" text-anchor="end">$${v}</text>
              `).join("")}

              <!-- TR 矩形 -->
              <rect x="${padL}" y="${my(p)}" width="${mx(q) - padL}" height="${padT + plotH - my(p)}" fill="${zoneCol}" opacity="0.2" stroke="${zoneCol}" stroke-width="1.5" />
              <text x="${(padL + mx(q)) / 2}" y="${(my(p) + padT + plotH) / 2 + 4}" font-size="14" font-weight="800" fill="${zoneCol}" text-anchor="middle">TR = $${tr}</text>

              <!-- 坐标轴与需求线 -->
              <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + plotH}" stroke="#334155" stroke-width="2" />
              <line x1="${padL}" y1="${padT + plotH}" x2="${padL + plotW}" y2="${padT + plotH}" stroke="#334155" stroke-width="2" />
              <line x1="${mx(0)}" y1="${my(100)}" x2="${mx(100)}" y2="${my(0)}" stroke="#1e293b" stroke-width="3" />

              <!-- 中点标记 -->
              <circle cx="${mx(50)}" cy="${my(50)}" r="4.5" fill="#059669" />
              <text x="${mx(50) + 8}" y="${my(50) - 6}" font-size="11" font-weight="700" fill="#059669">中点 PED=1 (Max TR=$2500)</text>

              <!-- 当前拖动点 -->
              <circle cx="${mx(q)}" cy="${my(p)}" r="7" fill="${zoneCol}" stroke="#fff" stroke-width="2.5" />
              <text x="${mx(q) + 10}" y="${my(p) + 4}" font-size="12" font-weight="800" fill="${zoneCol}">($${p}, ${q})</text>
            </svg>
          </div>

          <div style="margin-top:12px;">
            <div class="control-row">
              <span style="font-size:13.5px;font-weight:700;">拖动售价 Price：<strong>$${p}</strong>（销量 Q = ${q}）</span>
              <span class="badge ${ped > 1.02 ? "badge-blue" : ped < 0.98 ? "badge-amber" : "badge-green"}">PED = ${fmt(ped)} · ${zone}</span>
            </div>
            <input type="range" class="slider-input" id="el-price-slider" min="10" max="90" step="5" value="${p}" />
          </div>

          <div class="verdict-box ${ped > 1.02 ? "info" : ped < 0.98 ? "ok" : "ok"}">${raiseAdvice}</div>
        </div>

        <div class="card">
          <div class="card-title"><span>② 弹性三合一速算器（PED / XED / YED）</span></div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px;">
            <button class="btn-soft ${u2Ui.elCalcMode === "xed" ? "active" : ""}" data-el-m="xed">XED 商品关系鉴定</button>
            <button class="btn-soft ${u2Ui.elCalcMode === "yed" ? "active" : ""}" data-el-m="yed">YED 正常/劣等鉴定</button>
            <button class="btn-soft ${u2Ui.elCalcMode === "ped" ? "active" : ""}" data-el-m="ped">PED 中点公式</button>
          </div>

          ${u2Ui.elCalcMode === "ped" ? `
            <table class="mini-table">
              <thead><tr><th>变量</th><th class="num">变化前 (1)</th><th class="num">变化后 (2)</th></tr></thead>
              <tbody>
                <tr><td><strong>Price ($)</strong></td><td class="num"><input type="number" class="num-input" id="el-p1" value="${u2Ui.elP1}" /></td><td class="num"><input type="number" class="num-input" id="el-p2" value="${u2Ui.elP2}" /></td></tr>
                <tr><td><strong>Quantity (Q)</strong></td><td class="num"><input type="number" class="num-input" id="el-q1" value="${u2Ui.elQ1}" /></td><td class="num"><input type="number" class="num-input" id="el-q2" value="${u2Ui.elQ2}" /></td></tr>
              </tbody>
            </table>
          ` : `
            <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;">
              ${u2Ui.elCalcMode === "xed" ? `
                <button class="scenario-btn" style="padding:6px 10px;font-size:12px;" id="el-pre-ink">课件：打印机涨25% 墨盒跌50%</button>
                <button class="scenario-btn" style="padding:6px 10px;font-size:12px;" id="el-pre-nf">课件：Netflix涨40% 蓝光涨10%</button>
              ` : `
                <button class="scenario-btn" style="padding:6px 10px;font-size:12px;" id="el-pre-ramen">衰退：收入跌10% 泡面涨15%</button>
                <button class="scenario-btn" style="padding:6px 10px;font-size:12px;" id="el-pre-lux">加薪：收入涨10% 旅游涨20%</button>
              `}
            </div>
            <div class="grid-2">
              <label class="form-field">
                <span>${u2Ui.elCalcMode === "xed" ? "商品 B 需求量变化 (%ΔQb)" : "商品需求量变化 (%ΔQ)"}</span>
                <input type="number" id="el-pctq" value="${u2Ui.elPctQ}" />
              </label>
              <label class="form-field">
                <span>${u2Ui.elCalcMode === "xed" ? "商品 A 价格变化 (%ΔPa)" : "消费者收入变化 (%ΔIncome)"}</span>
                <input type="number" id="el-pctx" value="${u2Ui.elPctX}" />
              </label>
            </div>
          `}

          ${calcResultHtml}

          <div style="margin-top:14px;padding:12px 14px;background:var(--surface-subtle);border-radius:10px;border:1px solid var(--border);font-size:13px;">
            <strong>📌 符号保命口诀：</strong>
            <ul style="margin-left:18px;margin-top:5px;color:var(--ink-secondary);line-height:1.7;">
              <li><strong>PED</strong>：扔掉负号看大小（&gt;1 Elastic，&lt;1 Inelastic）</li>
              <li><strong>XED</strong>：保留正负号（<strong>正=替代品</strong>，<strong>负=互补品</strong>）</li>
              <li><strong>YED</strong>：保留正负号（<strong>正=正常品</strong>，<strong>负=劣等品</strong>）</li>
            </ul>
          </div>
        </div>
      </div>
    `;

    document.getElementById("el-price-slider").addEventListener("input", (e) => { u2Ui.elPrice = Number(e.target.value); renderLabElasticity(container); });
    container.querySelectorAll("[data-el-m]").forEach((btn) => {
      btn.addEventListener("click", () => {
        u2Ui.elCalcMode = btn.dataset.elM;
        if (u2Ui.elCalcMode === "xed") { u2Ui.elPctQ = -50; u2Ui.elPctX = 25; }
        if (u2Ui.elCalcMode === "yed") { u2Ui.elPctQ = 15; u2Ui.elPctX = -10; }
        renderLabElasticity(container);
      });
    });

    if (u2Ui.elCalcMode === "ped") {
      ["p1", "p2", "q1", "q2"].forEach((k) => {
        document.getElementById(`el-${k}`).addEventListener("change", (e) => {
          u2Ui["el" + k.toUpperCase()] = Number(e.target.value);
          renderLabElasticity(container);
        });
      });
    } else {
      document.getElementById("el-pctq").addEventListener("change", (e) => { u2Ui.elPctQ = Number(e.target.value); renderLabElasticity(container); });
      document.getElementById("el-pctx").addEventListener("change", (e) => { u2Ui.elPctX = Number(e.target.value); renderLabElasticity(container); });
      const bInk = document.getElementById("el-pre-ink");
      if (bInk) bInk.addEventListener("click", () => { u2Ui.elPctQ = -50; u2Ui.elPctX = 25; renderLabElasticity(container); });
      const bNf = document.getElementById("el-pre-nf");
      if (bNf) bNf.addEventListener("click", () => { u2Ui.elPctQ = 10; u2Ui.elPctX = 40; renderLabElasticity(container); });
      const bRam = document.getElementById("el-pre-ramen");
      if (bRam) bRam.addEventListener("click", () => { u2Ui.elPctQ = 15; u2Ui.elPctX = -10; renderLabElasticity(container); });
      const bLux = document.getElementById("el-pre-lux");
      if (bLux) bLux.addEventListener("click", () => { u2Ui.elPctQ = 20; u2Ui.elPctX = 10; renderLabElasticity(container); });
    }
  }

  // ================= Lab 3: 政府干预与国际贸易福利实验室 (2.8 & 2.9) =================
  function renderLabGov(container) {
    const W = 500, H = 370;
    const padL = 54, padR = 24, padT = 22, padB = 46;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const mx = (q) => padL + (q / 100) * plotW;
    const my = (p) => padT + plotH - (p / 100) * plotH;

    let svgExtra = "";
    let controlsHtml = "";
    let statsHtml = "";
    let explainHtml = "";

    if (u2Ui.govMode === "ceiling") {
      const pc = u2Ui.ceilP;
      const binding = pc < 50;
      const qs = binding ? pc : 50;
      const qd = binding ? 100 - pc : 50;
      const pTopAtQs = 100 - qs;
      const cs = binding ? 0.5 * ((100 - pc) + (pTopAtQs - pc)) * qs : 1250;
      const ps = binding ? 0.5 * qs * pc : 1250;
      const dwl = binding ? 0.5 * (pTopAtQs - pc) * (50 - qs) : 0;

      svgExtra = binding ? `
        <polygon points="${mx(0)},${my(100)} ${mx(qs)},${my(pTopAtQs)} ${mx(qs)},${my(pc)} ${mx(0)},${my(pc)}" fill="#3b82f6" opacity="0.2" />
        <polygon points="${mx(0)},${my(0)} ${mx(qs)},${my(pc)} ${mx(0)},${my(pc)}" fill="#10b981" opacity="0.22" />
        <polygon points="${mx(qs)},${my(pTopAtQs)} ${mx(50)},${my(50)} ${mx(qs)},${my(pc)}" fill="#ef4444" opacity="0.45" />
        <line x1="${padL}" y1="${my(pc)}" x2="${padL + plotW}" y2="${my(pc)}" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="6 4" />
        <line x1="${mx(qs)}" y1="${my(pc)}" x2="${mx(qd)}" y2="${my(pc)}" stroke="#dc2626" stroke-width="5" />
        <text x="${mx((qs + qd) / 2)}" y="${my(pc) + 16}" font-size="11.5" font-weight="800" fill="#dc2626" text-anchor="middle">Shortage = ${fmt(qd - qs)}</text>
        <text x="${mx(qs + (50 - qs) * 0.38)}" y="${my(50) + 4}" font-size="11" font-weight="800" fill="#991b1b" text-anchor="middle">DWL</text>
      ` : `
        <polygon points="${mx(0)},${my(100)} ${mx(50)},${my(50)} ${mx(0)},${my(50)}" fill="#3b82f6" opacity="0.16" />
        <polygon points="${mx(0)},${my(0)} ${mx(50)},${my(50)} ${mx(0)},${my(50)}" fill="#10b981" opacity="0.18" />
        <line x1="${padL}" y1="${my(pc)}" x2="${padL + plotW}" y2="${my(pc)}" stroke="#94a3b8" stroke-width="2.2" stroke-dasharray="6 4" />
        <text x="${padL + plotW - 6}" y="${my(pc) - 6}" font-size="11.5" font-weight="800" fill="#64748b" text-anchor="end">Non-binding Ceiling ($${pc} ≥ $50 无效！)</text>
      `;
      controlsHtml = `
        <div class="control-row">
          <span style="font-size:13.5px;font-weight:700;">设定价格上限 Price Ceiling：<strong>$${pc}</strong>（均衡 Pe = $50）</span>
          <span class="badge ${binding ? "badge-red" : "badge-green"}">${binding ? "Binding 有效限价" : "Non-binding 无效"}</span>
        </div>
        <input type="range" class="slider-input" id="gov-ceil" min="16" max="74" step="2" value="${pc}" />
      `;
      statsHtml = `
        <div class="grid-4" style="margin-top:12px;">
          <div class="stat-card" style="padding:10px 12px;"><div class="stat-label">实际成交量</div><div class="stat-value" style="font-size:18px;">${fmt(qs)}</div></div>
          <div class="stat-card" style="padding:10px 12px;"><div class="stat-label">短缺 Shortage</div><div class="stat-value" style="font-size:18px;color:var(--red);">${binding ? fmt(qd - qs) : "0"}</div></div>
          <div class="stat-card" style="padding:10px 12px;"><div class="stat-label">CS / PS</div><div class="stat-value" style="font-size:15px;">$${fmt(cs)} / $${fmt(ps)}</div></div>
          <div class="stat-card" style="padding:10px 12px;"><div class="stat-label">无谓损失 DWL</div><div class="stat-value" style="font-size:18px;color:var(--red);">$${fmt(dwl)}</div></div>
        </div>
      `;
      explainHtml = binding
        ? `Ceiling ($${pc}) 低于均衡价 $50 → <strong>Binding（有效）</strong>！卖家只愿卖 ${qs} 件，买家想买 ${qd} 件 → 产生 ${qd - qs} 单位短缺与黑市，红色三角 DWL = ½ × ($${pTopAtQs} − $${pc}) × (50 − ${qs}) = <strong>$${fmt(dwl)}</strong>。`
        : `Ceiling ($${pc}) 高于或等于均衡价 $50 → <strong>Non-binding（完全无效！）</strong>市场照常在 ($50, 50) 交易，没有短缺，DWL = $0！`;

    } else if (u2Ui.govMode === "floor") {
      const pf = u2Ui.floorP;
      const binding = pf > 50;
      const qd = binding ? 100 - pf : 50;
      const qs = binding ? pf : 50;
      const pBotAtQd = qd;
      const cs = binding ? 0.5 * qd * (100 - pf) : 1250;
      const ps = binding ? 0.5 * (pf + (pf - pBotAtQd)) * qd : 1250;
      const dwl = binding ? 0.5 * (pf - pBotAtQd) * (50 - qd) : 0;

      svgExtra = binding ? `
        <polygon points="${mx(0)},${my(100)} ${mx(qd)},${my(pf)} ${mx(0)},${my(pf)}" fill="#3b82f6" opacity="0.2" />
        <polygon points="${mx(0)},${my(0)} ${mx(qd)},${my(pBotAtQd)} ${mx(qd)},${my(pf)} ${mx(0)},${my(pf)}" fill="#10b981" opacity="0.22" />
        <polygon points="${mx(qd)},${my(pf)} ${mx(50)},${my(50)} ${mx(qd)},${my(pBotAtQd)}" fill="#ef4444" opacity="0.45" />
        <line x1="${padL}" y1="${my(pf)}" x2="${padL + plotW}" y2="${my(pf)}" stroke="#d97706" stroke-width="2.5" stroke-dasharray="6 4" />
        <line x1="${mx(qd)}" y1="${my(pf)}" x2="${mx(qs)}" y2="${my(pf)}" stroke="#d97706" stroke-width="5" />
        <text x="${mx((qd + qs) / 2)}" y="${my(pf) - 8}" font-size="11.5" font-weight="800" fill="#b45309" text-anchor="middle">Surplus = ${fmt(qs - qd)}</text>
        <text x="${mx(qd + (50 - qd) * 0.38)}" y="${my(50) + 4}" font-size="11" font-weight="800" fill="#991b1b" text-anchor="middle">DWL</text>
      ` : `
        <polygon points="${mx(0)},${my(100)} ${mx(50)},${my(50)} ${mx(0)},${my(50)}" fill="#3b82f6" opacity="0.16" />
        <polygon points="${mx(0)},${my(0)} ${mx(50)},${my(50)} ${mx(0)},${my(50)}" fill="#10b981" opacity="0.18" />
        <line x1="${padL}" y1="${my(pf)}" x2="${padL + plotW}" y2="${my(pf)}" stroke="#94a3b8" stroke-width="2.2" stroke-dasharray="6 4" />
        <text x="${padL + plotW - 6}" y="${my(pf) + 15}" font-size="11.5" font-weight="800" fill="#64748b" text-anchor="end">Non-binding Floor ($${pf} ≤ $50 无效！)</text>
      `;
      controlsHtml = `
        <div class="control-row">
          <span style="font-size:13.5px;font-weight:700;">设定价格下限 Price Floor：<strong>$${pf}</strong>（均衡 Pe = $50）</span>
          <span class="badge ${binding ? "badge-amber" : "badge-green"}">${binding ? "Binding 有效下限" : "Non-binding 无效"}</span>
        </div>
        <input type="range" class="slider-input" id="gov-floor" min="26" max="84" step="2" value="${pf}" />
      `;
      statsHtml = `
        <div class="grid-4" style="margin-top:12px;">
          <div class="stat-card" style="padding:10px 12px;"><div class="stat-label">实际成交量</div><div class="stat-value" style="font-size:18px;">${fmt(qd)}</div></div>
          <div class="stat-card" style="padding:10px 12px;"><div class="stat-label">过剩 Surplus</div><div class="stat-value" style="font-size:18px;color:var(--amber);">${binding ? fmt(qs - qd) : "0"}</div></div>
          <div class="stat-card" style="padding:10px 12px;"><div class="stat-label">CS / PS</div><div class="stat-value" style="font-size:15px;">$${fmt(cs)} / $${fmt(ps)}</div></div>
          <div class="stat-card" style="padding:10px 12px;"><div class="stat-label">无谓损失 DWL</div><div class="stat-value" style="font-size:18px;color:var(--red);">$${fmt(dwl)}</div></div>
        </div>
      `;
      explainHtml = binding
        ? `Floor ($${pf}) 高于均衡价 $50 → <strong>Binding（有效）</strong>！买家只买 ${qd} 件，卖家造了 ${qs} 件 → 产生 ${qs - qd} 单位过剩（如最低工资导致失业），红色三角 DWL = <strong>$${fmt(dwl)}</strong>。`
        : `Floor ($${pf}) 低于或等于均衡价 $50 → <strong>Non-binding（无效）</strong>，市场照常在 ($50, 50) 成交！`;

    } else if (u2Ui.govMode === "tax") {
      // 支持调节需求斜率来演示 Tax Incidence！均过 (50, 50)
      // S: P = Q (slope 1)
      // D: balanced -> slope -1 (P = 100 - Q); inelasticD -> slope -3 (P = 200 - 3Q); elasticD -> slope -0.33 (P = 66.67 - Q/3)
      const slopeD = u2Ui.taxElasticity === "inelasticD" ? 3 : u2Ui.taxElasticity === "elasticD" ? 0.35 : 1;
      const tax = u2Ui.taxAmt;
      // 均衡条件：D(Qt) - S(Qt) = tax => (50 + slopeD*(50-Qt)) - Qt = tax => (slopeD + 1)*(50 - Qt) = tax
      const dQ = tax / (slopeD + 1);
      const qt = 50 - dQ;
      const pp = qt;
      const pc = pp + tax;
      const taxRev = tax * qt;
      const dwl = 0.5 * tax * dQ;
      const buyerShare = Math.round(((pc - 50) / tax) * 100);
      const sellerShare = 100 - buyerShare;

      // D 线两端点（截断在 [0, 100]）
      const dAt0 = 50 + slopeD * 50;
      const dX1 = dAt0 > 100 ? 50 - (50 / slopeD) : 0;
      const dY1 = dAt0 > 100 ? 100 : dAt0;
      const dAt100 = 50 - slopeD * 50;
      const dX2 = dAt100 < 0 ? 50 + (50 / slopeD) : 100;
      const dY2 = dAt100 < 0 ? 0 : dAt100;

      svgExtra = `
        <!-- 消费者与生产者税负矩形 -->
        <rect x="${padL}" y="${my(pc)}" width="${mx(qt) - padL}" height="${my(50) - my(pc)}" fill="#2563eb" opacity="0.28" />
        <rect x="${padL}" y="${my(50)}" width="${mx(qt) - padL}" height="${my(pp) - my(50)}" fill="#059669" opacity="0.28" />
        <polygon points="${mx(qt)},${my(pc)} ${mx(50)},${my(50)} ${mx(qt)},${my(pp)}" fill="#ef4444" opacity="0.5" />

        <!-- 需求曲线（随弹性改变斜率） -->
        <line x1="${mx(dX1)}" y1="${my(dY1)}" x2="${mx(dX2)}" y2="${my(dY2)}" stroke="#2563eb" stroke-width="3.2" />
        <text x="${mx(dX2) - 4}" y="${my(dY2) - 8}" font-size="12.5" font-weight="800" fill="#2563eb" text-anchor="end">D</text>

        <!-- S + Tax 曲线 -->
        <line x1="${mx(0)}" y1="${my(tax)}" x2="${mx(100 - tax)}" y2="${my(100)}" stroke="#f59e0b" stroke-width="2.6" stroke-dasharray="6 4" />
        <text x="${mx(100 - tax) - 4}" y="${my(100) + 14}" font-size="12" font-weight="800" fill="#d97706" text-anchor="end">S + Tax</text>

        <!-- 税楔线 -->
        <line x1="${mx(qt)}" y1="${my(pc)}" x2="${mx(qt)}" y2="${my(pp)}" stroke="#0f172a" stroke-width="3" />
        <circle cx="${mx(qt)}" cy="${my(pc)}" r="5.5" fill="#2563eb" />
        <circle cx="${mx(qt)}" cy="${my(pp)}" r="5.5" fill="#059669" />
        <text x="${padL + 6}" y="${(my(pc) + my(50)) / 2 + 4}" font-size="11" font-weight="800" fill="#1e3a8a">买家税负 ${buyerShare}%</text>
        <text x="${padL + 6}" y="${(my(50) + my(pp)) / 2 + 4}" font-size="11" font-weight="800" fill="#065f46">卖家税负 ${sellerShare}%</text>
      `;
      controlsHtml = `
        <div class="control-row">
          <span style="font-size:13.5px;font-weight:700;">每单位消费税 Tax：<strong>$${tax}</strong></span>
          <span class="badge badge-blue">Pc=$${fmt(pc)} · Pp=$${fmt(pp)} · Qt=${fmt(qt)}</span>
        </div>
        <input type="range" class="slider-input" id="gov-tax" min="8" max="36" step="2" value="${tax}" />
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;">
          <button class="btn-soft ${u2Ui.taxElasticity === "inelasticD" ? "active" : ""}" data-tax-el="inelasticD">需求缺乏弹性（如香烟 · 陡）</button>
          <button class="btn-soft ${u2Ui.taxElasticity === "balanced" ? "active" : ""}" data-tax-el="balanced">供需弹性相当（对半分）</button>
          <button class="btn-soft ${u2Ui.taxElasticity === "elasticD" ? "active" : ""}" data-tax-el="elasticD">需求富有弹性（如奶茶 · 平）</button>
        </div>
      `;
      statsHtml = `
        <div class="grid-4" style="margin-top:12px;">
          <div class="stat-card" style="padding:10px 12px;"><div class="stat-label">政府总税收</div><div class="stat-value" style="font-size:18px;color:var(--primary);">$${fmt(taxRev)}</div></div>
          <div class="stat-card" style="padding:10px 12px;"><div class="stat-label">买家承担</div><div class="stat-value" style="font-size:18px;">${buyerShare}%</div></div>
          <div class="stat-card" style="padding:10px 12px;"><div class="stat-label">卖家承担</div><div class="stat-value" style="font-size:18px;">${sellerShare}%</div></div>
          <div class="stat-card" style="padding:10px 12px;"><div class="stat-label">无谓损失 DWL</div><div class="stat-value" style="font-size:18px;color:var(--red);">$${fmt(dwl)}</div></div>
        </div>
      `;
      explainHtml = `<strong>Tax Incidence 铁律实战：</strong>切换到「需求缺乏弹性（香烟）」你会瞬间看到两件事：① <strong>买家承担高达 ${u2Ui.taxElasticity === "inelasticD" ? buyerShare : "75"}% 税负</strong>（谁更缺乏弹性谁扛更多税！）；② 成交量萎缩极小 → <strong>DWL 最小、政府税收最高</strong>！`;

    } else {
      // International Trade & Tariff (Pw = 20, Domestic Pe = 50)
      const pw = 20;
      const t = u2Ui.tariffAmt;
      const pt = pw + t;
      const qs0 = pw; // 20
      const qd0 = 100 - pw; // 80
      const qs1 = pt;
      const qd1 = 100 - pt;
      const imports = Math.max(0, qd1 - qs1);
      const rev = t * imports;
      const dwlL = 0.5 * t * (qs1 - qs0);
      const dwlR = 0.5 * t * (qd0 - qd1);
      const dwl = dwlL + dwlR;
      const cs = 0.5 * qd1 * (100 - pt);
      const ps = 0.5 * qs1 * pt;

      svgExtra = `
        <!-- CS, PS, 关税矩形, 左右双 DWL 三角 -->
        <polygon points="${mx(0)},${my(100)} ${mx(qd1)},${my(pt)} ${mx(0)},${my(pt)}" fill="#3b82f6" opacity="0.18" />
        <polygon points="${mx(0)},${my(0)} ${mx(qs1)},${my(pt)} ${mx(0)},${my(pt)}" fill="#10b981" opacity="0.22" />
        ${t > 0 ? `
          <rect x="${mx(qs1)}" y="${my(pt)}" width="${mx(qd1) - mx(qs1)}" height="${my(pw) - my(pt)}" fill="#f59e0b" opacity="0.45" />
          <polygon points="${mx(qs0)},${my(pw)} ${mx(qs1)},${my(pt)} ${mx(qs1)},${my(pw)}" fill="#ef4444" opacity="0.55" />
          <polygon points="${mx(qd1)},${my(pt)} ${mx(qd0)},${my(pw)} ${mx(qd1)},${my(pw)}" fill="#ef4444" opacity="0.55" />
          <line x1="${padL}" y1="${my(pt)}" x2="${padL + plotW}" y2="${my(pt)}" stroke="#d97706" stroke-width="2.4" />
          <text x="${mx((qs1 + qd1) / 2)}" y="${(my(pt) + my(pw)) / 2 + 4}" font-size="11" font-weight="800" fill="#78350f" text-anchor="middle">关税收入 $${fmt(rev)}</text>
        ` : ""}
        <line x1="${padL}" y1="${my(pw)}" x2="${padL + plotW}" y2="${my(pw)}" stroke="#0f172a" stroke-width="2" stroke-dasharray="5 4" />
        <text x="${padL + plotW - 4}" y="${my(pw) + 15}" font-size="11.5" font-weight="800" fill="#0f172a" text-anchor="end">世界价格 Pw = $20</text>
      `;
      controlsHtml = `
        <div class="control-row">
          <span style="font-size:13.5px;font-weight:700;">进口关税 Tariff：<strong>$${t}</strong>（国内售价 Pt = $${pt}）</span>
          <span class="badge badge-amber">国内产 ${qs1} · 消费 ${qd1} · 进口 ${imports}</span>
        </div>
        <input type="range" class="slider-input" id="gov-tariff" min="0" max="28" step="2" value="${t}" />
      `;
      statsHtml = `
        <div class="grid-4" style="margin-top:12px;">
          <div class="stat-card" style="padding:10px 12px;"><div class="stat-label">进口量 Imports</div><div class="stat-value" style="font-size:18px;">${imports}</div></div>
          <div class="stat-card" style="padding:10px 12px;"><div class="stat-label">政府关税收入</div><div class="stat-value" style="font-size:18px;color:var(--amber);">$${fmt(rev)}</div></div>
          <div class="stat-card" style="padding:10px 12px;"><div class="stat-label">CS / PS</div><div class="stat-value" style="font-size:14.5px;">$${fmt(cs)} / $${fmt(ps)}</div></div>
          <div class="stat-card" style="padding:10px 12px;"><div class="stat-label">双三角 DWL</div><div class="stat-value" style="font-size:18px;color:var(--red);">$${fmt(dwl)}</div></div>
        </div>
      `;
      explainHtml = t === 0
        ? `自由贸易（Tariff = $0）：国内价降到世界价 $20，本国生产 20、消费 80、进口 60，消费者剩余暴涨至 $3200，DWL = $0！向右拖动关税滑块看关税矩形与左右双 DWL 三角如何冒出来！`
        : `加征 $${t} 关税后：国内产量从 20 增至 ${qs1}（PS ↑），消费从 80 降至 ${qd1}（CS ↓），进口萎缩至 ${imports}；黄色中间矩形关税收入 = $${t} × ${imports} = <strong>$${fmt(rev)}</strong>；左 DWL 三角 ($${fmt(dwlL)}) + 右 DWL 三角 ($${fmt(dwlR)}) = <strong>$${fmt(dwl)}</strong>！`;
    }

    const drawDefaultD = u2Ui.govMode !== "tax";

    container.innerHTML = `
      <div class="card">
        <div class="card-title">
          <span>政府干预与国际贸易福利实验室（2.8 &amp; 2.9 面积计算神器）</span>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="btn-soft ${u2Ui.govMode === "ceiling" ? "active" : ""}" data-gm="ceiling">价格上限 Ceiling</button>
            <button class="btn-soft ${u2Ui.govMode === "floor" ? "active" : ""}" data-gm="floor">价格下限 Floor</button>
            <button class="btn-soft ${u2Ui.govMode === "tax" ? "active" : ""}" data-gm="tax">从量税 &amp; 税负归宿</button>
            <button class="btn-soft ${u2Ui.govMode === "tariff" ? "active" : ""}" data-gm="tariff">世界价格 &amp; 关税</button>
          </div>
        </div>

        <div class="lab-layout">
          <div class="svg-stage">
            <svg viewBox="0 0 ${W} ${H}">
              ${[20, 40, 60, 80, 100].map((v) => `
                <line x1="${mx(v)}" y1="${padT}" x2="${mx(v)}" y2="${padT + plotH}" stroke="#e2e8f0" stroke-dasharray="3 3" />
                <line x1="${padL}" y1="${my(v)}" x2="${padL + plotW}" y2="${my(v)}" stroke="#e2e8f0" stroke-dasharray="3 3" />
                <text x="${mx(v)}" y="${padT + plotH + 17}" font-size="10.5" fill="#64748b" text-anchor="middle">${v}</text>
                <text x="${padL - 8}" y="${my(v) + 4}" font-size="10.5" fill="#64748b" text-anchor="end">$${v}</text>
              `).join("")}

              ${svgExtra}

              <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + plotH}" stroke="#334155" stroke-width="2" />
              <line x1="${padL}" y1="${padT + plotH}" x2="${padL + plotW}" y2="${padT + plotH}" stroke="#334155" stroke-width="2" />
              <text x="${padL + plotW / 2}" y="${H - 8}" font-size="12.5" font-weight="700" fill="#1e293b" text-anchor="middle">Quantity (Q)</text>
              <text x="15" y="${padT + plotH / 2}" font-size="12.5" font-weight="700" fill="#1e293b" text-anchor="middle" transform="rotate(-90 15 ${padT + plotH / 2})">Price ($)</text>

              ${drawDefaultD ? `<line x1="${mx(0)}" y1="${my(100)}" x2="${mx(100)}" y2="${my(0)}" stroke="#2563eb" stroke-width="3" /><text x="${mx(96)}" y="${my(8)}" font-size="12.5" font-weight="800" fill="#2563eb">D</text>` : ""}
              <line x1="${mx(0)}" y1="${my(0)}" x2="${mx(100)}" y2="${my(100)}" stroke="#059669" stroke-width="3" />
              <text x="${mx(95)}" y="${my(94)}" font-size="12.5" font-weight="800" fill="#059669">S</text>
              <circle cx="${mx(50)}" cy="${my(50)}" r="5" fill="#0f172a" />
            </svg>
          </div>

          <div>
            ${controlsHtml}
            ${statsHtml}
            <div class="verdict-box info" style="margin-top:14px;">${explainHtml}</div>
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll("[data-gm]").forEach((btn) => {
      btn.addEventListener("click", () => { u2Ui.govMode = btn.dataset.gm; renderLabGov(container); });
    });
    const elCeil = document.getElementById("gov-ceil");
    if (elCeil) elCeil.addEventListener("input", (e) => { u2Ui.ceilP = Number(e.target.value); renderLabGov(container); });
    const elFloor = document.getElementById("gov-floor");
    if (elFloor) elFloor.addEventListener("input", (e) => { u2Ui.floorP = Number(e.target.value); renderLabGov(container); });
    const elTax = document.getElementById("gov-tax");
    if (elTax) elTax.addEventListener("input", (e) => { u2Ui.taxAmt = Number(e.target.value); renderLabGov(container); });
    container.querySelectorAll("[data-tax-el]").forEach((btn) => {
      btn.addEventListener("click", () => { u2Ui.taxElasticity = btn.dataset.taxEl; renderLabGov(container); });
    });
    const elTar = document.getElementById("gov-tariff");
    if (elTar) elTar.addEventListener("input", (e) => { u2Ui.tariffAmt = Number(e.target.value); renderLabGov(container); });
  }

  window.AP_MICRO_U2_LABS = {
    tabs: [
      { id: "sd", title: "⚖️ Lab 1 · 供需均衡与双移动台", desc: "Topic 2.1/2.2/2.6/2.7 · 单双移动、CS/PS 面积与失衡测试" },
      { id: "elasticity", title: "📐 Lab 2 · 弹性与总收益检验台", desc: "Topic 2.3/2.4/2.5 · 弹性≠斜率可视化 + XED/YED 速算器" },
      { id: "gov", title: "🏛️ Lab 3 · 政府干预与关税实验室", desc: "Topic 2.8/2.9 · 限价、从量税负归宿与双 DWL 三角" }
    ],
    render(tabId, container) {
      if (tabId === "elasticity") renderLabElasticity(container);
      else if (tabId === "gov") renderLabGov(container);
      else renderLabSD(container);
    }
  };
})();
