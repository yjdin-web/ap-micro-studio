window.AP_MICRO_DATA = window.AP_MICRO_DATA || {};

window.AP_MICRO_DATA.unit1 = {
  id: 1,
  code: "Unit 1",
  titleEn: "Basic Economic Concepts",
  titleCn: "基础经济概念",
  weight: "12%–15% AP Exam Weight",
  topics: [
    {
      id: "1.1",
      titleEn: "Scarcity & Opportunity Cost",
      titleCn: "稀缺性与机会成本",
      summary: "无限欲望与有限资源的矛盾、权衡与次优机会成本、生产要素、微观 vs 宏观、实证 vs 规范。",
      concepts: [
        {
          id: "c1-1-1",
          titleEn: "Scarcity & The Study of Economics",
          titleCn: "稀缺性与经济学本质",
          defEn: "Scarcity exists because society has unlimited wants and needs, but limited (finite) resources to satisfy them. Economics is the study of how individuals and societies make choices under conditions of scarcity.",
          defCn: "人类的欲望是无限的，但时间、金钱、自然资源都是有限的。正是因为「稀缺（Scarcity）」，我们才被迫做出选择（Choices）——这就是整个微观经济学的起点。",
          trap: "AP 高频陷阱：Scarcity ≠ Shortage！Scarcity（稀缺）是永恒普遍存在的（连比尔盖茨一天也只有 24 小时）；Shortage（短缺）是短期价格过低导致需求大于供给的现象（Unit 2 会学）。",
          example: "课堂同款：你的 1 小时可以打工赚 $20、学 AP 多拿 2 分、打游戏或睡觉。一天只有 24 小时 → 必须选择。"
        },
        {
          id: "c1-1-2",
          titleEn: "Trade-offs vs. Opportunity Cost",
          titleCn: "权衡利弊 vs. 机会成本",
          defEn: "A trade-off includes ALL the alternatives sacrificed when making a decision. Opportunity cost is specifically the value of the NEXT BEST alternative forgone (financial or nonfinancial).",
          defCn: "Trade-off（权衡）= 放弃的「全部」其他选项；Opportunity Cost（机会成本）= 被放弃选项中「最香的那一个（次优选择）」。",
          formula: "Opportunity Cost of X = ΔY / ΔX  (放弃的 Y 数量 ÷ 获得的 X 数量，带单位！)",
          trap: "5 分避坑：1) 机会成本只算「次优那一个」，绝不能把所有放弃的选项相加！2) 已经付出去且无法退回的钱叫 Sunk Cost（沉没成本），绝不计入当前决策的机会成本！",
          example: "如果你偏好顺序是：看书 > 看电视 > 听音乐。选择看书的 Trade-off 是「看电视 + 听音乐」，但机会成本仅仅是「看电视」。"
        },
        {
          id: "c1-1-3",
          titleEn: "Factors of Production (Resources)",
          titleCn: "四大生产要素与对应回报",
          defEn: "The four scarce resources used to produce goods and services: Land, Labor, Capital (Physical & Human), and Entrepreneurship.",
          defCn: "所有经济产出都依赖四大生产要素，AP 考试常考要素分类及其对应收入回报：",
          tableHtml: `
            <table class="mini-table">
              <thead><tr><th>Factor 要素</th><th>Meaning 含义</th><th>Reward 回报</th></tr></thead>
              <tbody>
                <tr><td><strong>Land</strong> 土地</td><td>所有自然资源（耕地、石油、矿产、森林、水）</td><td>Rent 地租</td></tr>
                <tr><td><strong>Labor</strong> 劳动</td><td>人的体力与脑力投入</td><td>Wage 工资</td></tr>
                <tr><td><strong>Capital</strong> 资本</td><td>Physical Capital（机器、厂房、工具）+ Human Capital（教育、技能）</td><td>Interest 利息</td></tr>
                <tr><td><strong>Entrepreneurship</strong> 企业家才能</td><td>组织其他要素、创新并承担经营风险的能力</td><td>Profit 利润</td></tr>
              </tbody>
            </table>
          `,
          trap: "头号坑点：在经济学中，Capital（资本）指的是机器、工具、厂房等「实物资本」和技能「人力资本」，绝对不是现金或股票（Financial capital / Money is NOT a factor of production）！"
        },
        {
          id: "c1-1-4",
          titleEn: "Micro vs. Macro & Positive vs. Normative",
          titleCn: "微观 vs 宏观 · 实证 vs 规范",
          defEn: "Microeconomics studies individual units (households, firms, specific markets). Macroeconomics studies the economy as a whole (GDP, inflation, unemployment). Positive statements describe 'what is' (fact-based, testable); Normative statements express 'what ought to be' (value judgments).",
          defCn: "微观 = 放大镜（个人、家庭、单个企业、单个行业价格与产量）；宏观 = 望远镜（全国 GDP、通胀、失业率）。实证 = 客观事实（可以检验对错，即使说错了也是实证）；规范 = 主观价值判断（常见词：should, ought to, best, fair, more harmful）。",
          example: "实证：原油价格上涨会导致汽油价格上升（可检验）。规范：政府应该禁止在公共场所吸烟 / 失业比通胀更有害（主观判断）。"
        }
      ]
    },
    {
      id: "1.2",
      titleEn: "Resource Allocation & Economic Systems",
      titleCn: "资源配置与经济体制",
      summary: "三大基本经济问题（What / How / For whom）以及市场经济、计划经济、混合经济的对比。",
      concepts: [
        {
          id: "c1-2-1",
          titleEn: "The Three Basic Economic Questions",
          titleCn: "三大基本经济问题",
          defEn: "Every society must answer three fundamental questions because of scarcity: (1) What goods and services to produce? (2) How to produce them? (3) For whom to produce them (who gets them)?",
          defCn: "任何社会都绕不开三问：① 生产什么（造大炮还是造面包）？② 如何生产（用机器人还是用人工）？③ 为谁生产（按价高者得，还是按政府配额分配）？"
        },
        {
          id: "c1-2-2",
          titleEn: "Three Economic Systems",
          titleCn: "三种经济体制对比",
          defEn: "Economic systems differ based on who owns resources and how the three basic economic questions are answered: Market (Capitalist), Command (Centrally Planned), and Mixed Economies.",
          defCn: "抓题干关键词秒选经济体制：",
          tableHtml: `
            <table class="mini-table">
              <thead><tr><th>System 体制</th><th>Keywords 题干关键词</th><th>Who Decides? 谁决定</th><th>Pros &amp; Cons 优缺点</th></tr></thead>
              <tbody>
                <tr><td><strong>Market Economy</strong><br>市场经济</td><td>free, private property, competition, price signals, innovation, self-interest</td><td>消费者与企业通过价格信号与竞争自主决定</td><td>✅ 高效、创新强、灵活<br>⚠️ 贫富差距大、市场失灵（垄断/污染）</td></tr>
                <tr><td><strong>Command Economy</strong><br>计划经济</td><td>centralized, government control, central planning, quotas</td><td>政府中央计划统一决定生产与分配</td><td>✅ 可集中资源、保障基本供给<br>⚠️ 缺乏激励、低效、短缺、选择极少</td></tr>
                <tr><td><strong>Mixed Economy</strong><br>混合经济</td><td>most countries, market + government regulation</td><td>市场为主，政府负责法规、公共品与再分配</td><td>✅ 兼顾效率与公平（现实中绝大多数国家）<br>⚠️ 政府干预本身也可能失灵</td></tr>
              </tbody>
            </table>
          `,
          example: "课件经典案例：朝鲜（计划经济，GDP ≈ $13B）vs 韩国（市场经济，GDP ≈ $1.6T），卫星夜景对比极其鲜明，体现了激励机制与产权对资源配置效率的决定性作用。"
        }
      ]
    },
    {
      id: "1.3",
      titleEn: "Production Possibilities Curve (PPC)",
      titleCn: "生产可能性曲线",
      summary: "曲线上/内/外三类点、生产效率 vs 配置效率、直线 vs 凹曲线（机会成本递增）、PPC 移动与资本品增长。",
      concepts: [
        {
          id: "c1-3-1",
          titleEn: "PPC Definition, Assumptions & Three Regions",
          titleCn: "PPC 定义、四大假设与三类点",
          defEn: "The PPC (or PPF) illustrates the maximum combinations of two goods an economy can produce given fixed resources, fixed technology, and full employment.",
          defCn: "4 个前提假设：① 只生产两种商品 ② 资源充分利用（Full employment）③ 资源数量与质量固定 ④ 技术水平固定。",
          tableHtml: `
            <table class="mini-table">
              <thead><tr><th>Position 位置</th><th>Meaning 经济含义</th><th>Efficiency 效率状态</th></tr></thead>
              <tbody>
                <tr><td><strong>On the curve</strong> 曲线上</td><td>资源 100% 充分利用，想多造 A 必须少造 B</td><td>Productively Efficient（生产有效率）</td></tr>
                <tr><td><strong>Inside the curve</strong> 曲线内</td><td>存在闲置资源、失业（Unemployment）或浪费</td><td>Feasible but Inefficient（可行但低效）</td></tr>
                <tr><td><strong>Outside the curve</strong> 曲线外</td><td>超出当前资源与技术上限（除非通过贸易消费或经济增长）</td><td>Unattainable / Impossible（当前不可达）</td></tr>
              </tbody>
            </table>
          `,
          trap: "5 分辨析：如果经济发生衰退或大规模失业，PPC 曲线「不会向左移动」！而是生产点从曲线上移到「曲线内部（inside the curve）」。"
        },
        {
          id: "c1-3-2",
          titleEn: "Productive vs. Allocative Efficiency",
          titleCn: "生产效率 vs. 配置效率",
          defEn: "Productive efficiency occurs at ANY point on the PPC (producing at lowest possible cost with full employment). Allocative efficiency occurs at the ONE specific point on the PPC that society desires most (MB = MC).",
          defCn: "曲线上「每一个点」都具备生产效率（没浪费资源）；但只有「最符合社会消费者偏好」的那一个特定点才具备配置效率。两者同时满足 = 经济完全有效率。",
          trap: "注意：单看一张普通 PPC 图，你可以判断哪些点是 productively efficient（在线上），但无法仅凭 PPC 曲线判断哪个点是 allocatively efficient（除非题目明确给出社会偏好或 MB=MC 条件）。"
        },
        {
          id: "c1-3-3",
          titleEn: "Constant vs. Increasing Opportunity Cost",
          titleCn: "直线（恒定）vs 凹曲线（递增机会成本）",
          defEn: "A straight-line PPC indicates constant opportunity cost (resources are perfectly adaptable/substitutable between both goods). A bowed-out (concave to the origin) PPC indicates increasing opportunity cost because resources are specialized and not equally adaptable.",
          defCn: "直线 PPC = 机会成本不变（两种商品所需资源高度相似，如披萨和意面）。凹向原点（Bowed-out / Concave）PPC = 机会成本递增定律（Law of Increasing Opportunity Cost），因为资源各有专长（Resource Substitutability 不完全），越往极限生产，被迫转行的资源越不擅长，牺牲的另一商品就越多。",
          example: "造电脑的工程师去烤披萨效率极低，所以从全造电脑转向全造披萨时，每多烤一批披萨牺牲的电脑越来越多 → 曲线向外凸出。"
        },
        {
          id: "c1-3-4",
          titleEn: "Shifters of PPC & Capital Goods Growth",
          titleCn: "PPC 移动因素与长期经济增长",
          defEn: "Only two factors shift the PPC: (1) Changes in the quantity or quality of resources (Land, Labor, Capital, Human Capital), and (2) Changes in technology. Producing more Capital Goods today leads to greater outward PPC shift (economic growth) in the future.",
          defCn: "能移动 PPC 的只有两大类：① 生产要素的数量或质量变化（人口增加、教育提升、发现新油田、机器损毁）② 技术变化（科技进步）。如果技术只改善某一种商品（如披萨烤箱升级），PPC 仅在该商品轴上「单边旋转外移」！",
          trap: "三大经典干扰项（绝对不会移动 PPC！）：❌ 商品价格变化 ❌ 消费者口味/需求变化（只会导致沿曲线移动） ❌ 失业率变化（只是曲线内外点的移动）。"
        }
      ]
    },
    {
      id: "1.4",
      titleEn: "Comparative Advantage & Trade",
      titleCn: "比较优势与贸易",
      summary: "绝对优势 vs 比较优势、Output 题与 Input 题公式对比、专业化与互利贸易条件（Terms of Trade）。",
      concepts: [
        {
          id: "c1-4-1",
          titleEn: "Absolute vs. Comparative Advantage",
          titleCn: "绝对优势 vs. 比较优势",
          defEn: "Absolute advantage: producing more output with the same resources, OR using fewer inputs to produce the same output. Comparative advantage: producing a good at a LOWER opportunity cost than another producer.",
          defCn: "绝对优势比的是「谁造得更多 / 花的时间更少」；比较优势比的是「谁的机会成本更低」。即使一个国家在所有商品上都有绝对优势，它也不可能在两种商品上同时拥有比较优势（除非两国机会成本完全相同）。",
          trap: "黄金结论：贸易与专业化的基础是「比较优势（Comparative Advantage）」，不是绝对优势！"
        },
        {
          id: "c1-4-2",
          titleEn: "Output vs. Input Formula (AP Killer Trick!)",
          titleCn: "产量题（Output）vs 投入题（Input）秒算口诀",
          defEn: "Always identify whether the table gives OUTPUT (quantity produced per hour/day) or INPUT (hours/workers/acres needed per unit). Their opportunity cost formulas are exact reciprocals!",
          defCn: "做题第一步先看表头单位！记住经典 AP 口诀：Output → Other Over (OOO)；Input → Input Over (IOU)：",
          formula: "① Output 题（给产量）：  OC of X = (Y 的产量) ÷ (X 的产量)   [Other Goes Over]\n② Input  题（给时间/投入）：OC of X = (X 的投入) ÷ (Y 的投入)   [Input Goes Over / Other Goes Under]",
          trap: "绝对优势也要注意区分！Output 题选「数字大」的；Input 题（比如造一辆车需要几小时）选「数字小」的（花时间越少越厉害）！比较优势永远选「机会成本小」的。"
        },
        {
          id: "c1-4-3",
          titleEn: "Specialization, Terms of Trade & Consumption Beyond PPC",
          titleCn: "专业化、贸易条件与超越 PPC 消费",
          defEn: "Mutually beneficial Terms of Trade (TOT) for 1 unit of Good X must fall strictly BETWEEN the two countries' opportunity costs of producing X. Specialization and trade allow countries to CONSUME beyond their own PPC.",
          defCn: "只要成交价落在「两国各自生产 1 单位该商品的机会成本之间」，卖方赚得比自己做划算，买方买得比自己做便宜，双方双赢！",
          formula: "Low OC(X)  <  Terms of Trade (Price of 1 X in terms of Y)  <  High OC(X)",
          example: "中国 1 单位布 OC = 0.5 米，美国 1 单位布 OC = 1.5 米。只要 1 布换 0.5 ~ 1.5 米之间（如 1 布换 1 米），中美双方都能消费在各自 PPC 之外的点！"
        }
      ]
    },
    {
      id: "1.5",
      titleEn: "Cost-Benefit Analysis",
      titleCn: "成本效益与边际分析",
      summary: "显性成本 vs 隐性成本、经济成本 vs 会计成本、沉没成本、净收益与边际决策法则 MB ≥ MC。",
      concepts: [
        {
          id: "c1-5-1",
          titleEn: "Explicit Costs, Implicit Costs & Economic Cost",
          titleCn: "显性成本、隐性成本与经济成本",
          defEn: "Explicit costs require direct out-of-pocket monetary payments. Implicit costs are the non-monetary opportunity costs of using owned resources (such as forgone wages or forgone interest). Economic Cost = Explicit + Implicit.",
          defCn: "显性成本 = 掏腰包花出去的真金白银（学费、房租、电影票）；隐性成本 = 没掏钱但放弃的机会收益（读大学放弃打工的年薪、用自有店铺放弃的租金）。",
          formula: "Accounting Cost = Explicit Costs\nEconomic Cost   = Explicit Costs + Implicit Costs\nNet Benefit     = Total Benefit - Total Economic Cost",
          trap: "课件铁律：From now on, all costs in Economics are automatically Economic Costs! 只要算经济利润或净收益，绝不能漏掉隐性成本。"
        },
        {
          id: "c1-5-2",
          titleEn: "Marginal Analysis (Thinking at the Margin)",
          titleCn: "边际分析与最优决策法则",
          defEn: "Marginal means 'additional' (one more unit). Rational decision-makers compare Marginal Benefit (MB) and Marginal Cost (MC). Continue doing an activity as long as MB ≥ MC; stop before MB < MC.",
          defCn: "「边际（Marginal）」就是「多做一次/多买一个」带来的额外变化。只要多做一次的额外收益 ≥ 额外成本就继续做；一旦 MB < MC 立刻停手！",
          formula: "MB > MC → 继续做 (Do more)\nMB = MC → 净收益最大化最优点 (Optimal quantity)\nMB < MC → 过量了，停止/减少 (Stop / Do less)",
          example: "口渴喝水：第 3 杯 MB=6 > MC=5（喝！），第 4 杯 MB=5 < MC=6（不喝！）。离散表格找不到恰好相等时，选「最后一个满足 MB ≥ MC 的数量」。"
        }
      ]
    },
    {
      id: "1.6",
      titleEn: "Marginal Analysis & Consumer Choice",
      titleCn: "效用最大化与消费者选择",
      summary: "总效用 TU 与边际效用 MU、边际效用递减定律、单商品与双商品最优消费法则、预算线与价值悖论。",
      concepts: [
        {
          id: "c1-6-1",
          titleEn: "Total Utility, Marginal Utility & Diminishing Marginal Utility",
          titleCn: "总效用、边际效用与边际效用递减定律",
          defEn: "Utility measures satisfaction (in utils). Marginal Utility (MU) is the additional satisfaction from consuming one more unit: MU = ΔTU / ΔQ. The Law of Diminishing Marginal Utility states that as consumption increases, the additional utility from each extra unit eventually decreases.",
          defCn: "总效用（TU）= 所有单位边际效用之和；边际效用（MU）= 多吃一口新增的满足感。第一口汉堡最香，越吃越腻 → 边际效用递减。",
          formula: "MU = ΔTU / ΔQ = TU(n) - TU(n-1)\n• 当 MU > 0 → TU 上升（即使 MU 在变小，TU 仍在上升！）\n• 当 MU = 0 → TU 达到最大值\n• 当 MU < 0 → TU 开始下降",
          trap: "头号易错题：当边际效用递减（但仍为正数）时，总效用是在「减速上升」，不是下降！只有当 MU 变成负数时，TU 才下降。"
        },
        {
          id: "c1-6-2",
          titleEn: "Utility Maximization Rules (1 Good vs. 2 Goods)",
          titleCn: "效用最大化三大场景（核心计算！）",
          defEn: "1) Free single good: consume until MU = 0. 2) Priced single good: consume until MU = P (or MB = MC). 3) Two goods with a budget constraint: allocate income so Marginal Utility per Dollar is equal across goods and the budget is exhausted.",
          defCn: "双商品有预算约束时，买每一样东西都要算「性价比（每花 $1 换来的效用）」= MU / P，优先买 MU/P 更高的那个，直到预算花完且两者相等：",
          formula: "Optimal Consumption Rule（最优消费法则）:\n  MU(x) / P(x)  =  MU(y) / P(y)   且   P(x)·Qx + P(y)·Qy = Income\n\n如果 MU(x)/P(x) > MU(y)/P(y)：说明 X 每美元更划算 → 多买 X，少买 Y！\n（随着多买 X，MUx 递减；少买 Y，MUy 递增，直到两者比值相等）",
          example: "Mrs. Johnson 薯片($1, MU=12 → MU/P=12) vs 洋葱酱($2, MU=30 → MU/P=15)。洋葱酱性价比更高 → 减少薯片、增加洋葱酱！"
        },
        {
          id: "c1-6-3",
          titleEn: "Budget Line & Paradox of Value",
          titleCn: "预算线与价值悖论",
          defEn: "A budget line shows all combinations of two goods a consumer can afford with a given income and prices. The Paradox of Value (Diamond-Water Paradox) explains why water is cheap despite high total utility: price reflects MARGINAL utility, not total utility.",
          defCn: "预算线（Total Expenditure ≤ Income）内的点买得起，线外的点买不起。价值悖论：水对生命至关重要（总效用极大），但因为太充裕，最后一口水的边际效用接近 0，所以价格便宜；钻石极稀缺，边际效用极高，所以昂贵。"
        }
      ]
    }
  ],

  flashcards: [
    { id: "fc-1", topic: "1.1", term: "Scarcity", cn: "稀缺性", defEn: "The basic economic problem that arises because people have unlimited wants but limited resources.", tip: "永恒存在 ≠ 短期短缺 (Shortage)" },
    { id: "fc-2", topic: "1.1", term: "Trade-off", cn: "权衡利弊", defEn: "ALL the alternatives that are sacrificed whenever a decision is made.", tip: "包含被放弃的「全部」选项" },
    { id: "fc-3", topic: "1.1", term: "Opportunity Cost", cn: "机会成本", defEn: "The value of the NEXT BEST alternative given up when making a choice (financial or nonfinancial).", tip: "只算「次优的那一个」，不算沉没成本！" },
    { id: "fc-4", topic: "1.1", term: "Sunk Cost", cn: "沉没成本", defEn: "A cost that has already been incurred and cannot be recovered; should be ignored in marginal decisions.", tip: "例如不能退的球赛门票，做选择时直接忽略" },
    { id: "fc-5", topic: "1.1", term: "Factors of Production", cn: "四大生产要素", defEn: "Land (rent), Labor (wages), Capital — physical & human (interest), and Entrepreneurship (profit).", tip: "Money/现金不是经济学意义上的 Capital！" },
    { id: "fc-6", topic: "1.1", term: "Physical vs. Human Capital", cn: "实物资本 vs 人力资本", defEn: "Physical capital = tools, machines, factories. Human capital = knowledge, education, and skills of workers.", tip: "两者提升都能使 PPC 向外移动" },
    { id: "fc-7", topic: "1.1", term: "Positive Statement", cn: "实证陈述", defEn: "Objective, fact-based statement about 'what is' that can be tested or verified with data.", tip: "哪怕事实本身说错了，只要可验证就是 Positive" },
    { id: "fc-8", topic: "1.1", term: "Normative Statement", cn: "规范陈述", defEn: "Subjective opinion or value judgment about 'what ought to be' (cannot be proven true or false).", tip: "标志词：should, ought to, best, fair, more harmful" },
    { id: "fc-9", topic: "1.2", term: "Three Basic Economic Questions", cn: "三大基本经济问题", defEn: "What to produce? How to produce? For whom to produce?", tip: "所有经济体制本质上都是回答这三个问题的不同方案" },
    { id: "fc-10", topic: "1.2", term: "Market Economy", cn: "市场经济", defEn: "Resources are privately owned; prices, competition, and self-interest guide allocation.", tip: "关键词：free, competition, price signal, innovation" },
    { id: "fc-11", topic: "1.2", term: "Command Economy", cn: "计划经济", defEn: "A central government owns major resources and makes production and distribution decisions via planning.", tip: "关键词：centralized, planning, government control" },
    { id: "fc-12", topic: "1.3", term: "Production Possibilities Curve (PPC)", cn: "生产可能性曲线", defEn: "A graph showing the maximum combinations of two goods an economy can produce with fixed resources and technology.", tip: "线上=高效，线内=失业/低效，线外=不可达" },
    { id: "fc-13", topic: "1.3", term: "Productive Efficiency", cn: "生产效率", defEn: "Producing at any point ON the PPC; resources are fully employed with no waste.", tip: "PPC 曲线上所有点都满足生产效率" },
    { id: "fc-14", topic: "1.3", term: "Allocative Efficiency", cn: "配置效率", defEn: "Producing the specific combination of goods on the PPC that society desires most (MB = MC).", tip: "最符合消费者偏好的那一个特定点" },
    { id: "fc-15", topic: "1.3", term: "Law of Increasing Opportunity Cost", cn: "机会成本递增定律", defEn: "As more of one good is produced, the opportunity cost of producing each additional unit rises because resources are not equally adaptable.", tip: "导致 PPC 呈凹向原点（Bowed-out / Concave）" },
    { id: "fc-16", topic: "1.3", term: "Constant Opportunity Cost", cn: "恒定机会成本", defEn: "When resources are perfectly substitutable between two goods, yielding a straight-line PPC.", tip: "直线 PPC = 斜率不变 = 机会成本恒定" },
    { id: "fc-17", topic: "1.3", term: "Shifters of the PPC", cn: "PPC 移动因素", defEn: "1) Change in quantity or quality of resources; 2) Change in technology. (NOT price, demand, or unemployment!)", tip: "投资更多 Capital Goods → 未来 PPC 外移更大" },
    { id: "fc-18", topic: "1.4", term: "Absolute Advantage", cn: "绝对优势", defEn: "Ability to produce more output with the same resources, OR produce the same output with fewer inputs.", tip: "Output 比大，Input 比小" },
    { id: "fc-19", topic: "1.4", term: "Comparative Advantage", cn: "比较优势", defEn: "Ability to produce a good at a LOWER opportunity cost than another producer.", tip: "贸易与专业化的唯一基础；一国不可能两种商品都有比较优势" },
    { id: "fc-20", topic: "1.4", term: "Output vs. Input OC Formula", cn: "产量题 vs 投入题公式", defEn: "Output: OC(X) = Other(Y) / Self(X). Input: OC(X) = Self(X) / Other(Y).", tip: "口诀：OOO (Output Other Over) / IOU (Input Other Under)" },
    { id: "fc-21", topic: "1.4", term: "Terms of Trade (TOT)", cn: "贸易条件", defEn: "The agreed-upon exchange rate between two goods; mutually beneficial ONLY when it lies strictly between both nations' opportunity costs.", tip: "通过专业化与贸易，两国可以消费在各自 PPC 之外！" },
    { id: "fc-22", topic: "1.5", term: "Explicit vs. Implicit Costs", cn: "显性成本 vs 隐性成本", defEn: "Explicit = direct cash outlay. Implicit = non-monetary opportunity cost of owned resources/time.", tip: "Economic Cost = Explicit + Implicit" },
    { id: "fc-23", topic: "1.5", term: "Marginal Analysis Rule", cn: "边际分析法则", defEn: "Continue any activity while Marginal Benefit ≥ Marginal Cost (MB ≥ MC); stop before MB < MC.", tip: "Marginal = Additional（多做 1 单位的变化）" },
    { id: "fc-24", topic: "1.6", term: "Law of Diminishing Marginal Utility", cn: "边际效用递减定律", defEn: "Each additional unit of a good consumed eventually provides less additional satisfaction (MU) than the previous unit.", tip: "MU > 0 时 TU 仍在上升；MU = 0 时 TU 最大" },
    { id: "fc-25", topic: "1.6", term: "Optimal Consumption Rule", cn: "最优消费法则", defEn: "Maximize utility subject to a budget constraint when MUx / Px = MUy / Py and all income is spent.", tip: "哪边 MU/P 大就多买哪边，直到两边相等" },
    { id: "fc-26", topic: "1.6", term: "Budget Line", cn: "预算线", defEn: "All combinations of two goods that exhaust a consumer's income given product prices.", tip: "公式：Px·Qx + Py·Qy = Income" },
    { id: "fc-27", topic: "1.6", term: "Paradox of Value", cn: "价值悖论（水与钻石）", defEn: "Water has huge total utility yet is cheap, while diamonds are expensive — because market price depends on MARGINAL utility, not total utility.", tip: "价格看边际效用 MU，不看总效用 TU！" }
  ],

  questions: [
    {
      id: "q1",
      topic: "1.1",
      difficulty: "基础",
      source: "老师课件 1.1 Slide 15",
      stemEn: "Suppose that you prefer reading a book you already own to watching TV, and that you prefer watching TV to listening to music. If these are your only three choices, what is the opportunity cost of reading?",
      stemCn: "假设你的偏好顺序为：看一本自己已有的书 > 看电视 > 听音乐。如果只有这三个选项，看书的机会成本是什么？",
      options: [
        "Watching TV and listening to music",
        "Watching TV",
        "Listening to music",
        "Sleeping",
        "The price of the book"
      ],
      answer: 1,
      explain: "机会成本（Opportunity Cost）是放弃选项中「次优的那一个（next best alternative）」。你放弃了看电视和听音乐（这两者合称 Trade-off），但其中更好的是看电视，所以答案是 B。书已经买了，书价是沉没成本（Sunk Cost），不计入机会成本。"
    },
    {
      id: "q2",
      topic: "1.1",
      difficulty: "易错",
      source: "老师课件 1.1 Slide 19",
      stemEn: "A student has nothing to do on a Friday evening. She withdraws $5 from the $100 she has in a savings account and buys a present to take to a party, to which admission is free. What does this involve?",
      stemCn: "一名学生周五晚上无事可做，从 $100 存款中取出 $5 买了一份礼物去参加免费入场的派对。这涉及怎样的机会成本？",
      options: [
        "An opportunity cost equal to $95",
        "An opportunity cost equal to the next best good she could have bought for $5 (plus forgone interest)",
        "No opportunity cost, as entrance to the party is free",
        "No opportunity cost, as she had no better way of using her time",
        "An opportunity cost equal to $105"
      ],
      answer: 1,
      explain: "即使入场免费、时间闲置，她仍然花掉了 $5 现金！这 $5 本来可以买其他次优商品或继续留在账户赚取利息，因此存在机会成本，选 B。"
    },
    {
      id: "q3",
      topic: "1.1",
      difficulty: "5分难题",
      source: "老师课件 1.1 Slide 20 · 经典易错",
      stemEn: "You have already bought a non-refundable ticket for a football match this Saturday evening. You then learn there is a rock concert at the same time. The concert ticket costs $40, and you value attending the concert at $50. What is the opportunity cost of going to the football match?",
      stemCn: "你已经买了周六晚上的足球赛门票（不可退票）。随后得知同时间有一场摇滚音乐会，票价 $40，但你对音乐会的主观估值高达 $50。去看足球赛的机会成本是多少？",
      options: [
        "The price of the football match ticket",
        "$40",
        "$50",
        "$10",
        "$90"
      ],
      answer: 3,
      explain: "【5 分必懂深度解析】① 足球赛门票已买且不能退 → Sunk Cost（沉没成本），绝不算入！② 你的次优选择是「买票去听音乐会」：如果去音乐会，你获得 $50 满足感，但必须掏 $40 买票，所以音乐会带给你的净价值（Net Benefit）= $50 − $40 = $10。③ 选择去看足球赛，你保留了本来要花的 $40，实际放弃的净收益正是 $10（D）。（提示：如果题目问「已经免费拿到音乐会票」时才是 $50，只要音乐会还得花 $40 买票，净放弃价值就是 $10！）"
    },
    {
      id: "q4",
      topic: "1.1",
      difficulty: "基础",
      source: "老师课件 1.1 Slide 34",
      stemEn: "Which of the following is a NORMATIVE economic statement?",
      stemCn: "以下哪一项属于「规范经济学（Normative）」陈述？",
      options: [
        "A rising price of crude oil on world markets will lead to an increase in gasoline prices.",
        "A rise in average temperatures will likely increase the demand for sunscreen.",
        "The unemployment rate in the country increased from 4% to 6% last year.",
        "The government should ban smoking in all public places to improve welfare.",
        "Higher minimum wages may cause some firms to hire fewer low-skilled workers."
      ],
      answer: 3,
      explain: "Normative statement 包含主观价值判断（should / ought to / fair / best），无法用客观数据证明对错。D 项含有 'should'，属于规范陈述；其余四项都是可验证的因果或事实陈述（Positive）。"
    },
    {
      id: "q5",
      topic: "1.1",
      difficulty: "基础",
      source: "AP 经典考点",
      stemEn: "In economics, which of the following is considered a 'Capital' resource (factor of production)?",
      stemCn: "在经济学中，以下哪一项属于生产要素中的「资本（Capital）」？",
      options: [
        "A $10,000 corporate bond purchased by an investor",
        "Cash held in a business's checking account",
        "A robotic assembly arm used in an automobile factory",
        "Crude oil reserves beneath the ocean floor",
        "Shares of Apple stock traded on the NASDAQ"
      ],
      answer: 2,
      explain: "经济学中的 Capital 指「用于生产其他商品的实物工具/机器/厂房（Physical Capital）」或「技能教育（Human Capital）」。A/B/E 都是金融资产或货币（Financial Capital / Money），不是生产要素；D 属于 Land（自然资源）。选 C！"
    },
    {
      id: "q6",
      topic: "1.2",
      difficulty: "基础",
      source: "老师课件 1.2 补充讲义",
      stemEn: "In a pure market (capitalist) economy, the three basic economic questions (what, how, and for whom to produce) are primarily answered by:",
      stemCn: "在纯粹的市场经济中，三个基本经济问题主要由什么来决定？",
      options: [
        "Central government planners setting production quotas",
        "Historical customs and family traditions",
        "Price signals, consumer demand, and profit-seeking firms in competitive markets",
        "Equal distribution mandated by labor unions",
        "International trade organizations"
      ],
      answer: 2,
      explain: "市场经济依靠价格信号（Price signals）、消费者主权（Consumer demand）以及追求利润最大化的企业竞争来配置资源，无需中央计划干预。选 C。"
    },
    {
      id: "q7",
      topic: "1.2",
      difficulty: "中等",
      source: "AP CED 1.2",
      stemEn: "Why do command economies frequently experience chronic shortages of consumer goods and slower innovation compared to market economies?",
      stemCn: "相比市场经济，计划经济为何常出现消费品长期短缺且创新较慢？",
      options: [
        "Command economies lack natural resources and labor.",
        "Central planners lack complete information about consumer preferences and there are weak profit incentives.",
        "Consumers in command economies have unlimited incomes.",
        "Command economies always operate outside their PPC.",
        "Command economies have too much private competition."
      ],
      answer: 1,
      explain: "计划经济两大核心短板：① 信息难题（中央难以精准掌握千家万户的实时需求）；② 激励不足（缺少私有产权与利润回报，缺乏创新与降本增效动力）。选 B。"
    },
    {
      id: "q8",
      topic: "1.3",
      difficulty: "基础",
      source: "AP 2012 真题 · 课件 1.3 Slide 33",
      stemEn: "Which of the following explains why a production possibilities curve is often represented as concave (bowed out) from the origin?",
      stemCn: "以下哪项解释了为什么生产可能性曲线（PPC）通常画成凹向原点（外凸）的形状？",
      options: [
        "The law of demand",
        "The law of supply",
        "Constant returns to scale",
        "Decreasing opportunity cost",
        "Increasing opportunity cost"
      ],
      answer: 4,
      explain: "AP 必考真题！PPC 凹向原点（bowed out）的直接原因是机会成本递增定律（Law of Increasing Opportunity Cost），背后的深层原因是资源具有专用性、不能完全无损替代（imperfect resource substitutability）。选 E。"
    },
    {
      id: "q9",
      topic: "1.3",
      difficulty: "基础",
      source: "老师课件 1.3 Slide 22",
      stemEn: "Assume that an economy produces televisions and shoes. Which of the following would cause the production possibilities curve for this economy to shift outward?",
      stemCn: "假设一个经济体生产电视和鞋子。以下哪项会导致该经济体的 PPC 向外移动？",
      options: [
        "An increase in the labor force",
        "An increase in the prices of both goods",
        "An increase in the prices of resources used to produce both goods",
        "A decrease in the demand for shoes",
        "A change in consumers' tastes in favor of televisions"
      ],
      answer: 0,
      explain: "只有「资源数量/质量增加」或「技术进步」才能让 PPC 外移。A 劳动力增加属于资源增加；B/C 是价格变化，D/E 是需求与口味变化，均不能扩大生产能力。选 A。"
    },
    {
      id: "q10",
      topic: "1.3",
      difficulty: "基础",
      source: "AP 2014 真题 · 课件 1.3 Slide 23",
      stemEn: "Improvements in technology for producing ALL goods must result in:",
      stemCn: "生产「所有商品」的技术都取得进步，必然导致：",
      options: [
        "An inward shift in the production possibilities curve",
        "An outward shift in the production possibilities curve",
        "A movement from a point inside the PPC to a point on the PPC",
        "A steeper production possibilities curve",
        "Greater unemployment of labor"
      ],
      answer: 1,
      explain: "全行业技术进步提升了最大生产能力，导致整条 PPC 向右外移（Outward shift），代表经济增长。选 B。"
    },
    {
      id: "q11",
      topic: "1.3",
      difficulty: "中等",
      source: "老师课件 1.3 Slide 16 & 21",
      stemEn: "An economy produces pizzas and computers. If there is a technological breakthrough ONLY in pizza ovens, how will the PPC change?",
      stemCn: "某经济体生产披萨和电脑。如果「仅在披萨烤箱」上发生技术突破，PPC 会如何变化？",
      options: [
        "The entire PPC shifts parallel outward along both axes.",
        "The PPC rotates outward along the pizza axis, while the maximum computer intercept remains unchanged.",
        "The PPC shifts inward along the computer axis.",
        "The economy moves from inside the PPC to a point on the PPC.",
        "There is no change to the PPC."
      ],
      answer: 1,
      explain: "单项技术进步只提高披萨的最大产量，如果把所有资源用来造电脑，最大产量不变！因此 PPC 在披萨轴上向外旋转（pivots/rotates outward），电脑轴截距不动。选 B。"
    },
    {
      id: "q12",
      topic: "1.3",
      difficulty: "5分必考",
      source: "老师课件 1.3 Slide 18 · AP 高频",
      stemEn: "Country A and Country B currently have identical PPCs for Capital Goods and Consumer Goods. Country A chooses to produce mostly Capital Goods, while Country B chooses to produce mostly Consumer Goods. Which statement is true about future economic growth?",
      stemCn: "A 国和 B 国目前拥有完全相同的 PPC（横纵轴为资本品与消费品）。A 国选择多造资本品，B 国选择多造消费品。关于未来经济增长，哪项正确？",
      options: [
        "Country B will experience greater future economic growth because its citizens are happier today.",
        "Country A will experience greater outward shift of its PPC in the future because it accumulates more productive capital.",
        "Both countries will experience identical future economic growth since they start on the same PPC.",
        "Country A is currently operating inefficiently inside its PPC.",
        "Country B's PPC will shift inward immediately."
      ],
      answer: 1,
      explain: "AP 5 分必考点！资本品（Capital Goods，如机器、厂房、基础设施）本身就是未来的生产要素。今天牺牲部分消费品、多生产资本品的国家（A 国），未来拥有的资本存量更多，因此 PPC 向外移动的幅度更大！选 B。"
    },
    {
      id: "q13",
      topic: "1.3",
      difficulty: "易错",
      source: "老师课件 1.3 Slide 21 #6",
      stemEn: "During a severe recession, many workers become unemployed and factories sit idle. How is this best represented on a Production Possibilities Curve?",
      stemCn: "在严重经济衰退期间，大批工人失业、工厂闲置。这在 PPC 图上最准确地表示为：",
      options: [
        "An inward shift of the entire PPC",
        "An outward shift of the entire PPC",
        "A movement from a point ON the PPC to a point INSIDE the PPC",
        "A movement along the PPC from one efficient point to another",
        "A point OUTSIDE the PPC"
      ],
      answer: 2,
      explain: "核心易错点！工人还在国内、工厂还在，只是「暂时没被充分利用」，国家的潜在最大产能并没有消失！所以 PPC 曲线本身不移动，而是经济运行点从曲线上掉进了「曲线内部（inside the PPC）」。选 C。"
    },
    {
      id: "q14",
      topic: "1.4",
      difficulty: "中等",
      source: "AP 真题 · 课件 1.4 Slide 11",
      stemEn: "A professor hires two aides to read student papers and type lecture notes. Ben can read 1 page/min OR type 50 words/min. Ann can read 3 pages/min OR type 60 words/min. Which of the following is true?",
      stemCn: "教授雇了两名助教：Ben 每分钟读 1 页论文或打 50 个字；Ann 每分钟读 3 页论文或打 60 个字。以下哪项正确？",
      options: [
        "Ann has a comparative advantage in reading papers, and Ben has a comparative advantage in typing notes.",
        "Ann has an absolute advantage in reading papers, and Ben has an absolute advantage in typing notes.",
        "Ben has a comparative advantage in reading papers, and Ann has a comparative advantage in typing notes.",
        "Ann has a comparative advantage in both reading papers and typing notes.",
        "Ben has an absolute advantage in both tasks."
      ],
      answer: 0,
      explain: "这是典型的 Output（每分钟产量）题！① 绝对优势：Ann 在两项都比 Ben 高（3>1 且 60>50），Ann 占双绝对优势。② 算机会成本（Other Over）：读 1 页论文的 OC：Ben = 50/1 = 50 字，Ann = 60/3 = 20 字 → Ann 读论文成本更低（比较优势在读论文）！打 1 个字的 OC：Ben = 1/50 = 0.02 页，Ann = 3/60 = 0.05 页 → Ben 打字成本更低（比较优势在打字）！选 A。"
    },
    {
      id: "q15",
      topic: "1.4",
      difficulty: "中等",
      source: "老师课件 1.4 Slide 17",
      stemEn: "With the same time and resources, Kim can write 10 articles OR complete 5 worksheets. Leah can write 3 articles OR complete 9 worksheets. Which statement is TRUE?",
      stemCn: "同等时间与资源下，Kim 能写 10 篇文章或做 5 份工作表；Leah 能写 3 篇文章或做 9 份工作表。以下哪项正确？",
      options: [
        "Leah has an absolute advantage in both goods.",
        "Kim has an absolute advantage in worksheets; Leah has an absolute advantage in articles.",
        "Kim has a comparative advantage in articles.",
        "Leah has a comparative advantage in articles.",
        "Kim has a comparative advantage in worksheets."
      ],
      answer: 2,
      explain: "Output 题：绝对优势方面，Kim 文章更强（10>3），Leah 工作表更强（9>5）。算机会成本：写 1 篇文章的 OC：Kim = 5/10 = 0.5 工作表；Leah = 9/3 = 3 工作表。0.5 < 3，所以 Kim 在文章上有比较优势（同时 Leah 在工作表上有比较优势）。选 C！"
    },
    {
      id: "q16",
      topic: "1.4",
      difficulty: "易错必考",
      source: "老师课件 1.4 Slide 15 · Input 题专练",
      stemEn: "INPUT table (labor hours required to produce 1 unit): China needs 8 hours for 1 Rice or 16 hours for 1 Cloth. The U.S. needs 4 hours for 1 Rice or 6 hours for 1 Cloth. Who has the comparative advantage in Rice, and what is China's OC of 1 Rice?",
      stemCn: "【投入题 Input】生产 1 单位所需工时：中国造 1 米需 8h、1 布需 16h；美国造 1 米需 4h、1 布需 6h。谁在「米」上有比较优势？中国 1 米的机会成本是多少？",
      options: [
        "China has CA in Rice; China's OC of 1 Rice = 0.5 Cloth",
        "U.S. has CA in Rice; China's OC of 1 Rice = 2 Cloth",
        "China has CA in Rice; China's OC of 1 Rice = 2 Cloth",
        "U.S. has CA in Rice; China's OC of 1 Rice = 0.5 Cloth",
        "Neither country has a comparative advantage."
      ],
      answer: 0,
      explain: "警惕！这是 INPUT（所需小时）题，公式是 OC(X) = X投入 ÷ Y投入（Self Over Other）！中国 1 米 OC = 8 ÷ 16 = 0.5 布；美国 1 米 OC = 4 ÷ 6 = 0.67 布。因为 0.5 < 0.67，尽管美国绝对时间更短（4h < 8h），但中国在「米」上机会成本更低 → 中国在米上有比较优势！选 A。"
    },
    {
      id: "q17",
      topic: "1.4",
      difficulty: "5分核心",
      source: "AP 真题 · 课件 1.4 Slide 24",
      stemEn: "In a single day, Robert can pick either 8 palm leaves OR 4 coconuts. Frank can pick either 12 palm leaves OR 2 coconuts. Which Terms of Trade would benefit BOTH Robert and Frank?",
      stemCn: "一天内，Robert 可摘 8 片棕榈叶或 4 个椰子；Frank 可摘 12 片棕榈叶或 2 个椰子。以下哪个贸易条件能让双方都获益？",
      options: [
        "1 coconut for 1 palm leaf",
        "1 coconut for 2 palm leaves",
        "1 coconut for 3 palm leaves",
        "1 coconut for 7 palm leaves",
        "Trade cannot benefit both because neither has a comparative advantage."
      ],
      answer: 2,
      explain: "Output 题算 1 椰子的机会成本：① Robert：OC(1 coconut) = 8/4 = 2 palm leaves（更低 → Robert 专攻椰子，卖价必须 > 2 片叶）。② Frank：OC(1 coconut) = 12/2 = 6 palm leaves（买椰子价格必须 < 6 片叶）。③ 互利区间：2 < TOT < 6 palm leaves per coconut。只有 C（1 椰子换 3 片棕榈叶）严格落在此区间！选 C。"
    },
    {
      id: "q18",
      topic: "1.4",
      difficulty: "中等",
      source: "老师课件 1.4 Slide 26",
      stemEn: "When two countries specialize according to comparative advantage and engage in mutually beneficial trade, each country can:",
      stemCn: "当两国按比较优势专业化并进行互利贸易时，每个国家都能：",
      options: [
        "Shift its own PPC outward immediately without new resources",
        "Produce at a point outside its own PPC",
        "Consume at a point outside (beyond) its own PPC",
        "Eliminate scarcity completely",
        "Gain absolute advantage in all goods"
      ],
      answer: 2,
      explain: "AP 超级高频区分词：专业化与贸易「不会移动 PPC 本身」，各国「生产点（Production）」依然在自己的 PPC 上（甚至端点），但「消费点（Consumption）」可以突破到自己 PPC 之外！选 C。"
    },
    {
      id: "q19",
      topic: "1.5",
      difficulty: "中等",
      source: "老师课件 1.5 Slide 4–6",
      stemEn: "Alex quits a job paying $60,000/year to open a bakery. In year one, revenue is $150,000, explicit costs (rent, flour, staff) are $100,000, and Alex also uses $20,000 of personal savings that previously earned 5% interest ($1,000/year). What is Alex's total ECONOMIC cost?",
      stemCn: "Alex 辞掉年薪 $60,000 的工作开面包店。第一年营收 $150,000，显性成本（房租原料人工）$100,000，还动用了原本每年赚 $1,000 利息的个人存款。Alex 的总「经济成本」是多少？",
      options: [
        "$100,000",
        "$120,000",
        "$160,000",
        "$161,000",
        "$180,000"
      ],
      answer: 3,
      explain: "Economic Cost = Explicit Costs ($100,000) + Implicit Costs（放弃的年薪 $60,000 + 放弃的利息 $1,000）= $161,000！（注意：$20,000 本金本身还在店里/转化为资产，真正放弃的隐性机会成本是它的利息 $1,000，而不是 $20,000 全部）。选 D。"
    },
    {
      id: "q20",
      topic: "1.5",
      difficulty: "基础",
      source: "老师课件 1.5 Slide 11",
      stemEn: "Thirsty drinker table — Drink 1: MB=9, MC=3 | Drink 2: MB=8, MC=4 | Drink 3: MB=6, MC=5 | Drink 4: MB=5, MC=6 | Drink 5: MB=2, MC=8. To maximize total net benefit, how many drinks should you consume?",
      stemCn: "口渴喝水边际表：第1杯 MB=9/MC=3；第2杯 8/4；第3杯 6/5；第4杯 5/6；第5杯 2/8。为了使总净收益最大化，你应该喝几杯？",
      options: [
        "1 drink",
        "2 drinks",
        "3 drinks",
        "4 drinks",
        "5 drinks"
      ],
      answer: 2,
      explain: "逐杯用边际法则判断：第1杯 9>3（净+6，喝）；第2杯 8>4（净+4，喝）；第3杯 6>5（净+1，喝）；第4杯 5<6（净-1，亏了不喝！）。因此在第 3 杯停手，总净收益达到最大 11。选 C。"
    },
    {
      id: "q21",
      topic: "1.6",
      difficulty: "易错",
      source: "老师课件 1.6 Slide 16",
      stemEn: "According to the Law of Diminishing Marginal Utility, which of the following is TRUE?",
      stemCn: "根据边际效用递减定律，以下哪项是正确的？",
      options: [
        "Total satisfaction always decreases as more units of a good are consumed.",
        "The additional satisfaction received from consuming extra units of a good eventually decreases as consumption increases.",
        "When marginal utility is decreasing, total utility must also be decreasing.",
        "Marginal utility is always negative after the first unit.",
        "Total utility is maximized when marginal utility is at its maximum."
      ],
      answer: 1,
      explain: "边际效用递减指的是「每一额外单位带来的新增满足感（additional satisfaction）」最终会下降，选 B！注意 A 和 C 都是经典干扰项：只要 MU > 0，即使 MU 在下降，总效用 TU 依然在上升；TU 在 MU = 0 时达到最大。"
    },
    {
      id: "q22",
      topic: "1.6",
      difficulty: "基础",
      source: "老师课件 1.6 Slide 23",
      stemEn: "If a good is available completely free of charge (price = $0), a rational utility-maximizing consumer will consume it until:",
      stemCn: "如果一种商品完全免费，理性消费者会一直消费到什么时候停止？",
      options: [
        "Marginal utility is zero (MU = 0)",
        "Average utility is zero",
        "Total utility is zero",
        "Marginal utility equals total utility",
        "Marginal utility is at its maximum"
      ],
      answer: 0,
      explain: "免费意味着 MC = 0，消费到 MB = MC 即 MU = 0 时停止，此时总效用 TU 达到最高点；再多吃一口 MU 变负反而拉低总效用。选 A。"
    },
    {
      id: "q23",
      topic: "1.6",
      difficulty: "5分必考",
      source: "AP 真题 · 课件 1.6 Slide 42",
      stemEn: "Mrs. Johnson spends her entire daily budget on potato chips ($1 each) and onion dip ($2 each). At her current bundle, MU of chips = 12 and MU of dip = 30. To maximize utility, Mrs. Johnson should:",
      stemCn: "Mrs. Johnson 把全部预算花在薯片（$1/包）和洋葱酱（$2/份）上。当前薯片 MU=12，洋葱酱 MU=30。她应该如何调整？",
      options: [
        "Do nothing; she is already at her utility-maximizing bundle.",
        "Increase chips until MU of chips equals 30.",
        "Decrease chips until MU of chips equals 30.",
        "Decrease chips and increase dip until MU per dollar is equal for both goods.",
        "Increase both chips and dip until MU per dollar is equal."
      ],
      answer: 3,
      explain: "算每美元边际效用：薯片 MU/P = 12 / $1 = 12 utils/$；洋葱酱 MU/P = 30 / $2 = 15 utils/$。因为 15 > 12，洋葱酱每花一美元更划算，且预算已花完（不能同时增加两者，排除 E），所以必须「减少薯片、增加洋葱酱」，直到 MUc/Pc = MUd/Pd！选 D。"
    },
    {
      id: "q24",
      topic: "1.6",
      difficulty: "5分压轴",
      source: "AP 真题 · 课件 1.6 Slide 43",
      stemEn: "Let MUs be the marginal utility of a sandwich, MUh of a hot dog, Ps the price of a sandwich, and Ph the price of a hot dog. When the price of both goods is $0, Pat chooses a sandwich. When Pat has to pay, she chooses a hot dog. When Pat has to pay, which MUST be true?",
      stemCn: "设三明治与热狗的边际效用为 MUs、MUh，价格为 Ps、Ph。免费时 Pat 选三明治；付费时 Pat 选热狗。付费时以下哪项「必然成立」？",
      options: [
        "MUs = MUh = Ps = Ph",
        "(MUs / Ps) > (MUh / Ph)",
        "Ps < Ph",
        "Ps > Ph",
        "MUs = 0"
      ],
      answer: 3,
      explain: "【AP 5 分神题推理】① 免费时选三明治 → 说明三明治本身更香：MUs > MUh。② 付费时改选热狗 → 说明热狗性价比更高：MUh / Ph > MUs / Ps，移项得 Ps / Ph > MUs / MUh。③ 因为 MUs / MUh > 1，所以必然推出 Ps / Ph > 1，即 Ps > Ph（三明治一定比热狗贵）！选 D！"
    }
  ],

  frqs: [
    {
      id: "frq-1",
      title: "FRQ #1 · PPC, Opportunity Cost & Long-Run Growth",
      subtitle: "综合考查 Topic 1.3：PPC 绘图、机会成本计算、效率辨析与资本品增长",
      totalPoints: 6,
      promptEn: "Econland produces two goods: Robots (Capital Good) and Shoes (Consumer Good). The table below shows maximum production combinations on Econland's PPC:",
      promptCn: "Econland 生产机器人（资本品）和鞋子（消费品），下表为 PPC 上的最大产出组合：",
      tableHtml: `
        <table class="mini-table">
          <thead><tr><th>Combination</th><th class="num">A</th><th class="num">B</th><th class="num">C</th><th class="num">D</th><th class="num">E</th></tr></thead>
          <tbody>
            <tr><td><strong>Robots (Capital Good)</strong></td><td class="num">0</td><td class="num">10</td><td class="num">20</td><td class="num">30</td><td class="num">40</td></tr>
            <tr><td><strong>Shoes (Consumer Good)</strong></td><td class="num">100</td><td class="num">90</td><td class="num">70</td><td class="num">40</td><td class="num">0</td></tr>
          </tbody>
        </table>
      `,
      parts: [
        {
          label: "(a)",
          points: 1,
          qEn: "Calculate the opportunity cost of increasing production of Robots from 10 to 20 units.",
          qCn: "计算将机器人产量从 10 台增加到 20 台的机会成本。",
          rubric: "1 分：回答 20 pairs of shoes（或 20 shoes）。从 B(10, 90) 到 C(20, 70)，鞋子减少了 90 − 70 = 20 双。注意必须写出单位 Shoes！"
        },
        {
          label: "(b)",
          points: 2,
          qEn: "Does Econland's PPC exhibit constant, increasing, or decreasing opportunity cost? Explain using numbers from the table.",
          qCn: "Econland 的 PPC 呈现恒定、递增还是递减机会成本？用表中数字说明。",
          rubric: "1 分：答出 Increasing opportunity cost（递增机会成本）。1 分：用数据证明——每多造 10 台机器人，放弃的鞋子依次为 10 双（A→B）、20 双（B→C）、30 双（C→D）、40 双（D→E），代价越来越高。"
        },
        {
          label: "(c)",
          points: 1,
          qEn: "Suppose Econland currently produces 20 Robots and 50 Shoes. Describe this point relative to the PPC and what it implies about resources.",
          qCn: "假设当前生产 20 台机器人和 50 双鞋。描述该点在 PPC 上的位置及其资源含义。",
          rubric: "1 分：该点位于 PPC 内部（Inside the PPC），因为 20 台机器人最多可配 70 双鞋而非 50 双。说明存在资源闲置/失业（inefficient / unemployment of resources）。"
        },
        {
          label: "(d)",
          points: 2,
          qEn: "Compare choosing point B vs. point D today. Which choice leads to a larger outward shift of Econland's PPC in the future? Explain.",
          qCn: "比较今天选择 B 点与 D 点。哪个选择会使未来 PPC 外移幅度更大？请解释。",
          rubric: "1 分：选择 D 点（30 Robots, 40 Shoes）。1 分：解释逻辑——D 点生产了更多资本品（Robots / Capital Goods），资本品会扩充未来的生产资源与产能，从而带来更大的长期经济增长（PPC 外移）。"
        }
      ]
    },
    {
      id: "frq-2",
      title: "FRQ #2 · Comparative Advantage & Terms of Trade",
      subtitle: "综合考查 Topic 1.4：Output 表格计算、比较优势证明、贸易条件与 PPC 外消费",
      totalPoints: 6,
      promptEn: "Using equal amounts of labor and resources in one day, Country X and Country Y can produce the following maximum quantities (OUTPUT) of Wheat and Cars:",
      promptCn: "使用相同劳动与资源，X 国和 Y 国一天内最多可生产的小麦与汽车产量（Output）如下：",
      tableHtml: `
        <table class="mini-table">
          <thead><tr><th>Country</th><th class="num">Wheat (tons)</th><th class="num">Cars (units)</th></tr></thead>
          <tbody>
            <tr><td><strong>Country X</strong></td><td class="num">60</td><td class="num">20</td></tr>
            <tr><td><strong>Country Y</strong></td><td class="num">40</td><td class="num">40</td></tr>
          </tbody>
        </table>
      `,
      parts: [
        {
          label: "(a)",
          points: 1,
          qEn: "Which country has the absolute advantage in producing Wheat? Which has the absolute advantage in Cars?",
          qCn: "哪个国家在小麦上有绝对优势？哪个在汽车上有绝对优势？",
          rubric: "1 分：Country X 在 Wheat 上有绝对优势（60 > 40）；Country Y 在 Cars 上有绝对优势（40 > 20）。"
        },
        {
          label: "(b)",
          points: 2,
          qEn: "Which country has the comparative advantage in producing Cars? Show your opportunity cost calculations for both countries.",
          qCn: "哪个国家在汽车上有比较优势？写出两国的机会成本计算过程。",
          rubric: "1 分：答出 Country Y 在 Cars 上有比较优势。1 分：正确计算——Country X: OC of 1 Car = 60/20 = 3 Wheat；Country Y: OC of 1 Car = 40/40 = 1 Wheat。因为 1 Wheat < 3 Wheat，Y 国成本更低。"
        },
        {
          label: "(c)",
          points: 2,
          qEn: "Propose one mutually beneficial terms of trade for 1 Car in terms of Wheat, and explain why BOTH countries gain at that rate.",
          qCn: "给出一个双方互利的「1 辆汽车换多少吨小麦」贸易条件，并解释为何双方都获益。",
          rubric: "1 分：给出严格介于 1 和 3 之间的任意数字（例如 1 Car = 2 tons of Wheat）。1 分：解释——Y 国卖 1 辆车换回 2 吨小麦，高于其自己造车放弃的 1 吨小麦；X 国只花 2 吨小麦就买到 1 辆车，低于其自己造车要放弃的 3 吨小麦。"
        },
        {
          label: "(d)",
          points: 1,
          qEn: "If both countries specialize completely and trade 15 Cars at 1 Car = 2 Wheat, explain why Country X's consumption bundle is now unattainable without trade.",
          qCn: "如果两国完全专业化并以 1 车 = 2 小麦交易 15 辆车，说明为何 X 国交易后的消费组合在无贸易时无法达到。",
          rubric: "1 分：X 国专产 60 吨小麦，用 30 吨小麦换回 15 辆车，最终消费 (30 Wheat, 15 Cars)。而在无贸易时，X 国自己造 15 辆车要花 45 吨小麦，最多只剩 15 吨小麦，(30, 15) 位于 X 国 PPC 之外！"
        }
      ]
    }
  ]
};
