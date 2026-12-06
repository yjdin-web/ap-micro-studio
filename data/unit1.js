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
      summary: "从“一天只有 24 小时”的生活直觉出发，吃透稀缺、权衡、次优机会成本、沉没成本、四大生产要素与实证/规范。",
      quickCheck: {
        q: "小测：你花 $15 买了一张不能退的电影票，进场看了 10 分钟发现超级烂。为了“不浪费 $15”，坚持把烂片看完理性吗？",
        options: ["理性，毕竟花了 $15", "不理性，$15 已经是沉没成本，继续看只会再搭进 2 小时机会成本"],
        answer: 1,
        explain: "完全正确！已经花掉且退不回来的 $15 叫 Sunk Cost（沉没成本）。你真正该比较的是：接下来 2 小时看烂片的收益 vs 拿这 2 小时去干别的事的收益！"
      },
      concepts: [
        {
          id: "c1-1-1",
          titleEn: "Scarcity & The Study of Economics",
          titleCn: "稀缺性与经济学本质",
          intuition: "想象周五晚上你既想打 3 小时游戏、又想把 AP 作业写完、还想 10 点睡觉——但晚上总共只有 4 小时！欲望无限、时间/钱有限，逼着你必须做取舍，这就是经济学研究的全部起点。",
          defEn: "Scarcity exists because society has unlimited wants and needs, but limited (finite) resources to satisfy them. Economics is the study of how individuals and societies make choices under conditions of scarcity.",
          defCn: "人类欲望无限，但资源（时间、金钱、自然资源、劳动力）有限。因为稀缺（Scarcity），每个人和社会都必须做选择（Choices）。",
          trap: "2026 AP CED 两大细节：① Scarcity（永恒稀缺）≠ Shortage（价格偏低导致的短期短缺）；② 少数「非竞争性资源」（如已公开的数学定理/知识 established knowledge、阳光）可以同时给无数人用而不会变少，因此不属于稀缺资源。",
          example: "课堂同款：你的 1 小时可以打工赚 $20、学 AP 多拿 2 分、打游戏或睡觉。选了一个就必然错过其他。"
        },
        {
          id: "c1-1-2",
          titleEn: "Trade-offs, Opportunity Cost & Sunk Cost",
          titleCn: "权衡利弊、机会成本与沉没成本",
          intuition: "假设你晚饭最想吃汉堡（第 1 喜欢），其次想吃拉面（第 2 喜欢），最后才是沙拉（第 3 喜欢）。你买了汉堡，放弃了拉面和沙拉——「放弃的全部」叫权衡，但你真正心疼的只是排第 2 的拉面（因为就算不吃汉堡，你也不会去吃沙拉！），这就是机会成本。",
          defEn: "A trade-off includes ALL alternatives sacrificed. Opportunity cost is specifically the value of the NEXT BEST alternative forgone (financial or nonfinancial). Sunk costs are past unrecoverable costs that must be ignored.",
          defCn: "Trade-off = 放弃的所有选项；Opportunity Cost = 放弃选项中最香的那一个（次优选择）；Sunk Cost = 已经花出去且拿不回来的成本（如不可退的门票）。",
          formula: "Per-Unit Opportunity Cost of X = ΔY / ΔX  (放弃的 Y 数量 ÷ 获得的 X 数量，必须带单位！)",
          trap: "5 分避坑：① 绝不能把所有放弃选项加起来算机会成本！② 已付且不能退的钱（Sunk Cost）绝不计入当前决策的机会成本！③ 如果次优选项本身也要掏钱（如票价 $40 但你觉得值 $50 的音乐会），你放弃的净收益是 $50 − $40 = $10！",
          example: "已经买了不能退的足球票，同时有票价 $40、你估值 $50 的音乐会 → 足球票是沉没成本不算，放弃音乐会的净价值是 $10。"
        },
        {
          id: "c1-1-3",
          titleEn: "Factors of Production (Resources)",
          titleCn: "四大生产要素与对应回报",
          intuition: "开一家校园奶茶店需要四样东西：茶叶牛奶和水（自然资源 Land）、摇奶茶的店员（劳动 Labor）、封口机制冰机和店员手艺（实物+人力资本 Capital）、冒着亏钱风险把店开起来的老板（企业家才能 Entrepreneurship）。",
          defEn: "The four scarce resources used to produce goods and services: Land (natural resources), Labor (human effort), Capital (Physical tools/machinery & Human skills/education), and Entrepreneurship.",
          defCn: "AP 考试常考把具体物品归类到哪一种生产要素，以及对应的要素回报：",
          tableHtml: `
            <table class="mini-table">
              <thead><tr><th>Factor 要素</th><th>Meaning 含义</th><th>Reward 回报</th></tr></thead>
              <tbody>
                <tr><td><strong>Land</strong> 土地</td><td>一切自然资源（土地、石油、矿产、森林、水、鱼群）</td><td>Rent 地租</td></tr>
                <tr><td><strong>Labor</strong> 劳动</td><td>人的体力与脑力付出</td><td>Wage 工资</td></tr>
                <tr><td><strong>Capital</strong> 资本</td><td>Physical Capital（机器、厂房、电脑、工具）+ Human Capital（教育、技能）</td><td>Interest 利息</td></tr>
                <tr><td><strong>Entrepreneurship</strong> 企业家才能</td><td>整合资源、技术创新并承担经营风险的人</td><td>Profit 利润</td></tr>
              </tbody>
            </table>
          `,
          trap: "头号高频陷阱：现金、钞票、股票、债券（Money / Financial Capital）都不是经济学意义上的 Capital！它们只是交易媒介，不能直接造出商品。"
        },
        {
          id: "c1-1-4",
          titleEn: "Micro vs. Macro & Positive vs. Normative",
          titleCn: "微观 vs 宏观 · 实证 vs 规范",
          intuition: "微观像「显微镜」，盯住一家奶茶店、一个家庭或一台 iPhone 的价格；宏观像「航拍无人机」，俯瞰整个国家的 GDP、全国失业率和通货膨胀。实证像「记者报道事实」（能查数据验真假），规范像「评论员提建议」（带有‘应该/更好/不公平’的主观立场）。",
          defEn: "Microeconomics studies individual decision-makers (households, firms, specific markets). Macroeconomics studies economy-wide aggregates (GDP, inflation, unemployment). Positive statements describe 'what is' (testable facts); Normative statements express 'what ought to be' (value judgments).",
          defCn: "做题秒杀技巧：看到单个企业/单个商品/个人消费 → Micro；看到全国/GDP/整体通胀失业 → Macro。看到 should / ought to / fair / best / more harmful → Normative。",
          trap: "隐藏陷阱：一句「说错了的客观陈述」（例如“苹果涨价会让所有人买更多苹果”）依然属于 Positive Statement（实证陈述）！因为只要它能用数据检验真假，不管对错都是实证，不是规范。"
        }
      ]
    },
    {
      id: "1.2",
      titleEn: "Resource Allocation & Economic Systems",
      titleCn: "资源配置与经济体制",
      summary: "任何社会都要回答的三个问题（造什么、怎么造、给谁用），以及市场经济、计划经济、混合经济的底层差异。",
      quickCheck: {
        q: "小测：如果题干出现 'central planners set quotas and own factories'，它描述的是哪种经济体制？",
        options: ["Market Economy 市场经济", "Command Economy 计划经济", "Mixed Economy 混合经济"],
        answer: 1,
        explain: "秒杀成功！看到 central / planning / government control / quotas 就是 Command Economy（计划经济）。"
      },
      concepts: [
        {
          id: "c1-2-1",
          titleEn: "The Three Basic Economic Questions",
          titleCn: "三大基本经济问题",
          intuition: "假如全班去露营，预算只有 $500：买披萨还是烧烤（生产什么）？自己动手烤还是叫外卖（如何生产）？按 AA 制给付钱的人吃，还是班长统一每人分两块（为谁生产）？整个国家面临的正是同样的三问。",
          defEn: "Every society must answer three fundamental resource allocation questions: (1) What goods and services to produce? (2) How to produce them? (3) For whom to produce them (who consumes them)?",
          defCn: "① 生产什么（What）② 如何生产（How）③ 为谁生产（For whom / Who consumes）。不同经济体制的本质区别，就是「谁拥有资源、谁来回答这三个问题」。"
        },
        {
          id: "c1-2-2",
          titleEn: "Market, Command & Mixed Economies",
          titleCn: "三种经济体制对比",
          intuition: "市场经济靠「价格和利润」当自动红绿灯：大家爱喝椰云拿铁，卖得贵利润高，商家抢着做；计划经济靠「总指挥部发指令」：统一规定造多少、卖多少钱、分给谁；现实中美国、中国、欧洲都是两者结合的混合经济。",
          defEn: "Economic systems differ in institutional arrangements and coordinating mechanisms: Market (private property, prices & incentives), Command (central government ownership & planning), and Mixed Economies (market-led with government regulation and safety nets).",
          defCn: "抓题干关键词对比记忆：",
          tableHtml: `
            <table class="mini-table">
              <thead><tr><th>System 体制</th><th>Keywords 关键词</th><th>Coordinating Mechanism 核心机制</th><th>Pros &amp; Cons 优缺点</th></tr></thead>
              <tbody>
                <tr><td><strong>Market</strong><br>市场经济</td><td>free, private property, competition, price signals, innovation</td><td>消费者需求 + 价格信号 + 利润激励</td><td>✅ 高效、创新快、选择多<br>⚠️ 贫富分化、垄断/污染等市场失灵</td></tr>
                <tr><td><strong>Command</strong><br>计划经济</td><td>centralized, planning, government control, quotas</td><td>政府中央计划统一安排产出与分配</td><td>✅ 可集中资源办大事、兜底基本需求<br>⚠️ 缺信息、缺激励、短缺、创新慢</td></tr>
                <tr><td><strong>Mixed</strong><br>混合经济</td><td>most countries, market + government intervention</td><td>市场配置为主 + 政府法治、公共品与再分配</td><td>✅ 兼顾效率与公平<br>⚠️ 政府干预过度也可能低效</td></tr>
              </tbody>
            </table>
          `,
          example: "课件经典对比：朝鲜（计划，GDP ≈ $13B）vs 韩国（市场，GDP ≈ $1.6T），激励机制与私有产权极大影响资源配置效率。"
        }
      ]
    },
    {
      id: "1.3",
      titleEn: "Production Possibilities Curve (PPC)",
      titleCn: "生产可能性曲线",
      summary: "把一个国家的“最大产能边界”画成一张图：三类点、效率、三种曲线形状、移动因素，以及多造机器（资本品）如何带来未来腾飞。",
      quickCheck: {
        q: "小测：某国突发金融危机导致 15% 工人失业，这在 PPC 图上表现为？",
        options: ["整条 PPC 向左内移", "PPC 不动，生产点从曲线上掉进曲线内部"],
        answer: 1,
        explain: "太棒了！躲过了 AP 第一大坑！工人和工厂都还在，潜在产能没消失，只是没被充分利用 → 曲线不动，点掉入内部（Inefficient）。"
      },
      concepts: [
        {
          id: "c1-3-1",
          titleEn: "PPC Model: Boundary, Assumptions & Three Regions",
          titleCn: "PPC 产能边界、四大假设与三类点",
          intuition: "考前你只有 10 小时，要么复习数学、要么复习经济。你全力以赴不摸鱼时能考出的所有最高分组合连成一条边界线（PPC）：摸鱼玩手机会掉到「线里面」（浪费时间），想同时两科都学 10 小时在「线外面」（目前做不到，除非找到高效学霸笔记让效率翻倍！）。",
          defEn: "The PPC shows the maximum combinations of two goods an economy can produce given fixed resources, fixed technology, and full employment.",
          defCn: "4 个前提假设：① 只生产两种商品 ② 资源充分利用 ③ 资源固定 ④ 技术固定。",
          tableHtml: `
            <table class="mini-table">
              <thead><tr><th>Position 位置</th><th>Meaning 含义</th><th>Efficiency 效率</th></tr></thead>
              <tbody>
                <tr><td><strong>On the PPC</strong> 曲线上</td><td>资源 100% 充分利用，想多造 A 必须少造 B</td><td>Productively Efficient（生产有效率）</td></tr>
                <tr><td><strong>Inside the PPC</strong> 曲线内</td><td>存在闲置资源、失业（Unemployment）或浪费</td><td>Feasible but Inefficient（可行但低效）</td></tr>
                <tr><td><strong>Outside the PPC</strong> 曲线外</td><td>超出当前资源与技术极限</td><td>Unattainable（当前不可达；仅能靠经济增长外移，或靠贸易实现曲线外“消费”）</td></tr>
              </tbody>
            </table>
          `,
          trap: "5 分核心结论：从「曲线内部」移动到「曲线上」，可以同时增加两种商品产量，不需要牺牲另一种商品（此时增产的机会成本为 0）！"
        },
        {
          id: "c1-3-2",
          titleEn: "Productive vs. Allocative Efficiency",
          titleCn: "生产效率 vs. 配置效率",
          intuition: "假如一个国家把 100% 资源全用来造左脚鞋子、不造右脚鞋——它没浪费一点皮革（生产有效率，在曲线上），但老百姓根本穿不了（没有配置效率）！既不浪费资源、又恰好造出大家最想要的组合，才是配置有效率。",
          defEn: "Productive efficiency occurs at ANY point on the PPC (full employment, lowest cost). Allocative efficiency occurs at the ONE specific point on the PPC that maximizes society's satisfaction (where MB = MC).",
          defCn: "曲线上所有点都满足 Productive Efficiency；但只有最符合社会偏好的那个唯一点才满足 Allocative Efficiency。",
          trap: "考场提醒：如果题目只给一张普通 PPC 图、没提消费者偏好，你只能判断“曲线上的点都是 productively efficient”，绝对不能随便指一个点说它是 allocatively efficient！"
        },
        {
          id: "c1-3-3",
          titleEn: "Three PPC Shapes: Constant, Increasing & Decreasing OC",
          titleCn: "三种形状：直线、凹曲线与凸曲线（CED 必考）",
          intuition: "如果把烤披萨的厨师调去煮意面，手艺差不多，每多做 10 份意面永远只少烤 10 个披萨 → 直线（机会成本不变）。但如果把硅谷程序员拉去烤披萨，越往后拉来的顶尖工程师烤披萨越笨手笨脚、放弃的电脑却越来越多 → 向外鼓出的凹曲线（机会成本递增）！",
          defEn: "Straight-line PPC = Constant opportunity cost (resources are perfectly adaptable). Concave/Bowed-out PPC = Increasing opportunity cost (resources are specialized / imperfect substitutability). Convex/Bowed-in PPC = Decreasing opportunity cost (rare).",
          defCn: "记住三种图形与机会成本的一一对应：",
          tableHtml: `
            <table class="mini-table">
              <thead><tr><th>PPC Shape 形状</th><th>Opportunity Cost 机会成本</th><th>Reason 原因</th></tr></thead>
              <tbody>
                <tr><td><strong>Straight Line</strong> 直线</td><td>Constant 恒定不变</td><td>两种商品所需资源高度相似、可完美替代</td></tr>
                <tr><td><strong>Concave / Bowed-out</strong> 凹向原点（外凸）</td><td><strong>Increasing 递增（最常见！）</strong></td><td>资源具有专用性（Not equally adaptable）</td></tr>
                <tr><td><strong>Convex / Bowed-in</strong> 凸向原点（内凹）</td><td>Decreasing 递减（罕见）</td><td>规模专业化效应导致越造越省（CED 仅要求识图）</td></tr>
              </tbody>
            </table>
          `,
          example: "AP 2012 真题原考：Why is a PPC bowed out from the origin? → 选 Increasing opportunity cost！"
        },
        {
          id: "c1-3-4",
          titleEn: "PPC Shifts (Growth / Contraction) & Capital Goods",
          titleCn: "PPC 移动与「多造机器（资本品）→ 未来暴涨」",
          intuition: "如果把国家比作游戏玩家：把金币全花在买皮肤享受（Consumer Goods），今天很爽但以后升级慢；如果今天忍痛少买皮肤、多买采矿机和高级装备（Capital Goods），明年你的产能边界就会猛地向外扩张一大圈！",
          defEn: "Only changes in (1) resource quantity/quality or (2) technology shift the PPC. Outward shift = Economic Growth; Inward shift = Economic Contraction. Investing more in Capital Goods today generates faster outward shift in the future.",
          defCn: "移动规则：① 全行业资源/教育/技术提升 → 双边外移；② 单行业技术突破（如仅披萨烤箱升级）→ 单轴旋转外移；③ 战争/灾害毁掉工厂资源 → 内移（Economic Contraction）。",
          trap: "绝对不会移动 PPC 的三大干扰项：❌ 商品价格变化 ❌ 消费者需求/口味变化（只是沿曲线移动） ❌ 失业率变化（只是曲线内外点的移动）。"
        }
      ]
    },
    {
      id: "1.4",
      titleEn: "Comparative Advantage & Trade",
      titleCn: "比较优势与贸易",
      summary: "哪怕同桌样样都比你强，你们依然应该分工合作！用 OOO / IOU 口诀 10 秒拿下表格题、PPC 图形题与贸易条件区间。",
      quickCheck: {
        q: "小测：做比较优势题拿到表格后，动手算之前的第一步永远是什么？",
        options: ["直接拿第二列除以第一列", "先看清表头单位是 Output（产量）还是 Input（所需时间/工人数）"],
        answer: 1,
        explain: "100 分习惯！90% 丢分都是因为没看清 Input 还是 Output 就直接套公式，记住 Output 用 OOO，Input 用 IOU！"
      },
      concepts: [
        {
          id: "c1-4-1",
          titleEn: "Absolute vs. Comparative Advantage",
          titleCn: "绝对优势 vs. 比较优势",
          intuition: "假设学霸同桌做 PPT 只要 1 小时、写演讲稿只要 2 小时；你做 PPT 要 2 小时、写演讲稿要 8 小时。同桌两样都比你快（双绝对优势），但同桌写 1 份稿的时间能做 2 份 PPT，你做 1 份 PPT 只耽误 0.25 份稿——所以你专做 PPT、同桌专写稿，总耗时最少，双赢！",
          defEn: "Absolute advantage: producing MORE output with the same resources, OR using FEWER inputs per unit. Comparative advantage: producing at a LOWER opportunity cost than another producer.",
          defCn: "绝对优势比「绝对速度/产量」；比较优势比「机会成本谁更低」。哪怕一国占双绝对优势，也不可能在两种商品上同时占比较优势（只要两国机会成本不相等）。",
          trap: "核心定律：专业化与国际贸易的唯一基础是 Comparative Advantage（比较优势），不是 Absolute Advantage！"
        },
        {
          id: "c1-4-2",
          titleEn: "Output (OOO) vs. Input (IOU) & Reading PPC Graphs",
          titleCn: "产量题 vs 投入题秒算口诀 + PPC 读图法",
          intuition: "考场最怕公式搞反！记住 6 个字母保命口诀：Output（产量）→ Other Over（对方放分子）；Input（投入时间/人数）→ Input Over / Other Under（自己放分子）。如果题目给的是两条直线 PPC 图，两个坐标轴截距就是「最大产量」，直接当 Output 题算！",
          defEn: "Output tables (and PPC intercepts) give maximum quantity produced per time period: OC(X) = Y/X. Input tables give hours/workers/acres required per unit: OC(X) = X/Y.",
          defCn: "一步到位对照表：",
          formula: "① Output 题（给产量 / 给 PPC 截距）：\n   • 绝对优势：选数字【大】的\n   • 机会成本：OC of 1 X = Y ÷ X  [OOO: Other Goes Over]\n\n② Input 题（给小时 / 工人数 / 土地亩数）：\n   • 绝对优势：选数字【小】的（花越少时间越强！）\n   • 机会成本：OC of 1 X = X ÷ Y  [IOU: Other Goes Under]",
          trap: "Krugman 教材高频坑：看到 'In Italy, an automobile takes 8 workers and a ton of wine takes 2 workers' → 这是 Input 题！别直接用 2/8 当成汽车机会成本，应该是 8/2 = 4 吨酒！"
        },
        {
          id: "c1-4-3",
          titleEn: "Terms of Trade & Consumption Beyond the PPC",
          titleCn: "互利贸易条件与「突破 PPC 消费」",
          intuition: "你做 1 块布成本是 0.5 袋米，我做 1 块布成本是 1.5 袋米。只要你卖给我 1 块布收 1 袋米（严格卡在 0.5 和 1.5 之间）：你本来只值 0.5 袋米现在卖了 1 袋米（赚翻！），我本来自己做要花 1.5 袋米现在只要 1 袋米（省翻！）——双方都吃到了单干时吃不到的组合！",
          defEn: "Mutually beneficial Terms of Trade (TOT) for 1 unit of Good X must lie strictly BETWEEN the two producers' opportunity costs of X. Specialization and trade allow countries to CONSUME beyond their own PPCs (while production remains ON each PPC).",
          defCn: "公式速算：只要成交价严格落在两国机会成本之间，双方就都获益。",
          formula: "卖方(低成本国) OC(X)  <  Terms of Trade (1 X 换多少 Y)  <  买方(高成本国) OC(X)",
          trap: "精准措辞（FRQ 必考）：贸易让国家「消费（Consume）」在 PPC 之外，而不是「生产（Produce）」在 PPC 之外，也不会移动 PPC 本身！"
        }
      ]
    },
    {
      id: "1.5",
      titleEn: "Cost-Benefit Analysis",
      titleCn: "成本效益与边际分析",
      summary: "学会像经济学家一样算账：显性+隐性=经济成本；“做不做”看总净收益，“做多少”看边际 MB ≥ MC；沉没成本不影响最优数量。",
      quickCheck: {
        q: "小测：自助餐入场费从 $25 涨到 $35（交完钱进场后随便吃）。入场费涨价会改变你吃几盘菜的最优决定吗？",
        options: ["会，必须多吃两盘回本！", "不会，入场费是固定/沉没成本，不影响每一额外盘菜的 MB 和 MC"],
        answer: 1,
        explain: "纯正 AP 经济学思维！CED CBA-2.B.2 明确指出：固定成本/沉没成本不影响边际最优数量。理性人永远吃到下一盘的 MB = MC（免费续盘即 MU = 0）就停！"
      },
      concepts: [
        {
          id: "c1-5-1",
          titleEn: "Explicit Costs, Implicit Costs & Economic Cost",
          titleCn: "显性成本、隐性成本与经济成本",
          intuition: "你放弃年薪 $60,000 的工作自己开一家奶茶店，一年花了 $100,000 房租原料（真金白银掏出去 = 显性成本）。会计只记 $100,000，但经济学家会追问：“你不打工白白少赚的 $60,000 工资呢？（隐性成本）”——算上这笔隐性账，你的总经济成本其实是 $160,000！",
          defEn: "Explicit costs are direct out-of-pocket monetary payments. Implicit costs are the opportunity costs of using owned resources (forgone wages, forgone rent/interest). Total Economic Cost = Explicit + Implicit.",
          defCn: "只要进了微观经济学课堂，所有 Cost 默认指 Economic Cost（显性 + 隐性）！",
          formula: "Accounting Cost = Explicit Costs\nEconomic Cost   = Explicit Costs + Implicit Costs\nTotal Net Benefit = Total Benefits − Total Economic Costs",
          trap: "隐性成本别漏项：把自家房子拿来开店（放弃的租金）、动用自己存款进货（放弃的银行利息，注意是利息不是本金本身！）、自己辞职创业（放弃的年薪）都是隐性成本。"
        },
        {
          id: "c1-5-2",
          titleEn: "Either-Or Decisions vs. Marginal (" + "How Much" + ") Decisions",
          titleCn: "「做不做」看总净收益 vs「做多少」看边际（CED 重点）",
          intuition: "决定“要不要买这台游戏机”是二选一（Either-or），看总收益减总成本大不大于 0；但决定“今晚玩几小时游戏、喝几杯水、复习几小时”是“做多少（How much）”，必须一小时一小时问自己：再多做这 1 个单位，多赚的（MB）划不划算过代价（MC）？",
          defEn: "CED CBA-1.B.2 & CBA-2.B: Decisions that cannot be broken into increments (either-or) are evaluated by comparing Total Benefits vs. Total Costs (maximizing Total Net Benefit). Incremental ('how much') decisions use Marginal Analysis: continue while MB ≥ MC, stop before MB < MC.",
          defCn: "边际决策黄金准则：",
          formula: "• 二选一决策（Either-or）：选 Total Net Benefit (= TB − TC) 最大的方案\n• 数量决策（How much）：\n    MB > MC → 继续增加 (Net benefit 上升)\n    MB = MC → 最优数量 (Total Net Benefit 达到最大值！)\n    MB < MC → 过量了，立刻减少/停止",
          trap: "CED 高频考点（CBA-2.B.2）：固定成本（Fixed / Sunk Costs，如健身房年卡费、自助餐门票）不会改变每一单位的 MC，因此「绝不改变」最优边际消费数量！"
        }
      ]
    },
    {
      id: "1.6",
      titleEn: "Marginal Analysis & Consumer Choice",
      titleCn: "效用最大化与消费者选择",
      summary: "AP 官方点名的 Unit 1 失分重灾区！手把手掌握总效用 TU 转边际效用 MU、边际效用递减、$MU_x/P_x = MU_y/P_y$ 表格实战与价格变化调整。",
      quickCheck: {
        q: "小测：你吃第 1 个冰淇淋 MU=30，第 2 个 MU=20，第 3 个 MU=10。从第 1 个吃到第 3 个，你的「总效用 TU」是在上升还是下降？",
        options: ["下降，因为边际效用递减", "上升！（从 30 → 50 → 60，只要 MU > 0，TU 就还在增加）"],
        answer: 1,
        explain: "绝杀 AP 头号送命题！边际效用递减只是“涨得变慢了”，只要每一口还能带来正的满足感（MU > 0），总效用 TU 依然在不断变大！"
      },
      concepts: [
        {
          id: "c1-6-1",
          titleEn: "Total Utility (TU), Marginal Utility (MU) & Diminishing MU",
          titleCn: "总效用、边际效用与边际效用递减定律",
          intuition: "大热天跑完 800 米喝冰可乐：第 1 口爽到飞起（+40 分），第 2 口很爽（+25 分），第 3 口还行（+10 分），第 4 口已经饱了（0 分，总爽度见顶 75 分！），硬灌第 5 口想吐（-10 分，总爽度掉回 65 分）。每一口新增的爽度越来越少，就是边际效用递减！",
          defEn: "Total Utility (TU) is total satisfaction from consuming a given quantity. Marginal Utility (MU = ΔTU / ΔQ) is the extra satisfaction from one more unit. The Law of Diminishing Marginal Utility states that MU eventually decreases as more units are consumed.",
          defCn: "考场经常「只给 TU 表」，第一步必须先自己拿相邻两行相减算出 MU：",
          formula: "MU(n) = [TU(n) − TU(n−1)] ÷ ΔQ\n• 当 MU > 0 → TU 上升（减速上升）\n• 当 MU = 0 → TU 达到最大值（免费商品的停止点！）\n• 当 MU < 0 → TU 开始下降",
          trap: "注意表格步长 ΔQ！如果表格给的是 Q=2 时 TU=40，Q=6 时 TU=120（步长不是 1 而是 4），则平均边际效用 MU = (120 − 40) ÷ (6 − 2) = 20 utils（课件 1.6 Slide 19 原题！）"
        },
        {
          id: "c1-6-2",
          titleEn: "Utility Maximization Rule & Responding to Price Changes",
          titleCn: "双商品最优消费法则（含价格变动与数值表解法）",
          intuition: "你兜里有 $40，要买电影票（$10/张）和过山车（$5/次）。不能光看哪个好玩（MU），必须比「性价比」——每花 1 美元能换回多少快乐（MU ÷ Price）！每次掏钱都买性价比更高的那个，直到兜里钱花完、两样东西最后 1 美元带来的快乐相等！",
          defEn: "To maximize total utility subject to a budget constraint, allocate income so that the Marginal Utility per Dollar spent on the last unit of each good is equal, and all income is spent: MUx / Px = MUy / Py.",
          defCn: "AP 数值题「四步万能解法」（CED 官方重点要求掌握）：",
          formula: "Step 1：如果表给的是 TU，先相邻相减算出每一行的 MU。\nStep 2：把每一行 MU 除以各自价格，算出两列 MU / P（每美元边际效用）。\nStep 3：拿着预算从大到小贪心挑选 MU / P 最高的单位，直到预算刚好花完！\nStep 4：核对最终组合是否满足 MUx/Px = MUy/Py 且 Px·Qx + Py·Qy = Income。\n\n【若价格变化】：假如 X 涨价（Px ↑）→ MUx/Px 立刻变小 (< MUy/Py) → 少买 X、多买 Y！",
          example: "若当前薯片 MU/P = 12 < 洋葱酱 MU/P = 15 → 必须减少薯片（使薯片 MU 回升）、增加洋葱酱（使洋葱酱 MU 递减），直到两者 MU/P 重新相等！"
        },
        {
          id: "c1-6-3",
          titleEn: "Budget Line & Paradox of Value (Water vs. Diamonds)",
          titleCn: "预算线与价值悖论（水与钻石）",
          intuition: "水能救命却才卖 $1，钻石不能吃不能喝却卖 $5,000——因为市场价格看的是「你手里多拿最后那一单位有多稀罕（边际效用 MU）」，而不是「这东西总共有多重要（总效用 TU）」！水太常见了，多一杯的 MU 几乎是 0；钻石太罕见，多一颗的 MU 极高。",
          defEn: "A budget line shows all combinations of two goods affordable with a fixed income and prices (Px·Qx + Py·Qy = Income). The Paradox of Value is resolved because willingness to pay depends on MARGINAL utility, not total utility.",
          defCn: "预算线斜率 = −Px / Py；收入增加时预算线平行外移；单品降价时预算线绕另一轴向外旋转（买得起更多）。"
        }
      ]
    }
  ],

  flashcards: [
    { id: "fc-1", topic: "1.1", term: "Scarcity", cn: "稀缺性", defEn: "The basic economic problem that arises because people have unlimited wants but limited resources.", tip: "永恒存在 ≠ 短期短缺 (Shortage)；已有知识等非竞争品不稀缺" },
    { id: "fc-2", topic: "1.1", term: "Trade-off", cn: "权衡利弊", defEn: "ALL the alternatives that are sacrificed whenever a decision is made.", tip: "包含被放弃的「全部」选项" },
    { id: "fc-3", topic: "1.1", term: "Opportunity Cost", cn: "机会成本", defEn: "The value of the NEXT BEST alternative given up when making a choice (financial or nonfinancial).", tip: "只算「次优的那一个」，不算沉没成本！" },
    { id: "fc-4", topic: "1.1", term: "Sunk Cost", cn: "沉没成本", defEn: "A cost that has already been incurred and cannot be recovered; does NOT affect optimal marginal quantity.", tip: "例如不能退的球赛门票、自助餐入场费，决策时直接忽略" },
    { id: "fc-5", topic: "1.1", term: "Factors of Production", cn: "四大生产要素", defEn: "Land (rent), Labor (wages), Capital — physical & human (interest), and Entrepreneurship (profit).", tip: "Money/现金/股票都不是经济学里的 Capital！" },
    { id: "fc-6", topic: "1.1", term: "Physical vs. Human Capital", cn: "实物资本 vs 人力资本", defEn: "Physical capital = tools, machines, factories. Human capital = knowledge, education, and skills of workers.", tip: "两者提升都能使 PPC 向外移动（经济增长）" },
    { id: "fc-7", topic: "1.1", term: "Positive Statement", cn: "实证陈述", defEn: "Objective, fact-based statement about 'what is' that can be tested or verified with data.", tip: "哪怕事实本身说错了，只要能用数据验证真假就是 Positive" },
    { id: "fc-8", topic: "1.1", term: "Normative Statement", cn: "规范陈述", defEn: "Subjective opinion or value judgment about 'what ought to be' (cannot be proven true or false).", tip: "标志词：should, ought to, best, fair, more harmful" },
    { id: "fc-9", topic: "1.2", term: "Three Basic Economic Questions", cn: "三大基本经济问题", defEn: "What to produce? How to produce? For whom to produce (who consumes)?", tip: "所有经济体制本质上都是回答这三个问题的不同方案" },
    { id: "fc-10", topic: "1.2", term: "Market Economy", cn: "市场经济", defEn: "Resources are privately owned; prices, competition, and profit incentives guide allocation.", tip: "关键词：free, private property, competition, price signal" },
    { id: "fc-11", topic: "1.2", term: "Command Economy", cn: "计划经济", defEn: "A central government owns major resources and makes production and distribution decisions via planning.", tip: "关键词：centralized, planning, government control, quotas" },
    { id: "fc-12", topic: "1.3", term: "Production Possibilities Curve (PPC)", cn: "生产可能性曲线", defEn: "A graph showing the maximum combinations of two goods an economy can produce with fixed resources and technology.", tip: "线上=高效，线内=失业/低效，线外=不可达" },
    { id: "fc-13", topic: "1.3", term: "Productive Efficiency", cn: "生产效率", defEn: "Producing at any point ON the PPC; resources are fully employed with no waste.", tip: "PPC 曲线上所有点都满足生产效率" },
    { id: "fc-14", topic: "1.3", term: "Allocative Efficiency", cn: "配置效率", defEn: "Producing the ONE specific combination on the PPC that society desires most (MB = MC).", tip: "仅看普通 PPC 图无法看出哪点配置有效，需结合社会偏好" },
    { id: "fc-15", topic: "1.3", term: "Law of Increasing Opportunity Cost", cn: "机会成本递增定律", defEn: "As more of one good is produced, the opportunity cost of each additional unit rises because resources are not equally adaptable.", tip: "导致 PPC 呈凹向原点（Bowed-out / Concave）" },
    { id: "fc-16", topic: "1.3", term: "Constant vs. Decreasing OC Shapes", cn: "直线 vs 凸曲线形状", defEn: "Straight-line PPC = Constant OC (perfectly adaptable resources). Bowed-in (convex) PPC = Decreasing OC.", tip: "直线=恒定 OC，外凸=递增 OC，内凹=递减 OC" },
    { id: "fc-17", topic: "1.3", term: "Shifters of the PPC", cn: "PPC 移动因素", defEn: "1) Change in quantity or quality of resources; 2) Change in technology. Outward = growth; Inward = contraction.", tip: "价格、口味、失业都【不会】移动 PPC！多造资本品→未来外移更大" },
    { id: "fc-18", topic: "1.4", term: "Absolute Advantage", cn: "绝对优势", defEn: "Ability to produce more output with the same resources, OR produce the same output with fewer inputs.", tip: "Output 比大，Input 比小" },
    { id: "fc-19", topic: "1.4", term: "Comparative Advantage", cn: "比较优势", defEn: "Ability to produce a good at a LOWER opportunity cost than another producer.", tip: "贸易与专业化的唯一基础；一国不可能两种商品都有比较优势" },
    { id: "fc-20", topic: "1.4", term: "Output (OOO) vs. Input (IOU)", cn: "产量题 vs 投入题公式", defEn: "Output (or PPC intercepts): OC(X) = Other(Y) / Self(X). Input (hours/workers): OC(X) = Self(X) / Other(Y).", tip: "先看表头单位再动笔，永不搞反！" },
    { id: "fc-21", topic: "1.4", term: "Terms of Trade (TOT)", cn: "贸易条件", defEn: "The agreed-upon exchange rate between two goods; mutually beneficial ONLY when strictly between both nations' opportunity costs.", tip: "贸易让双方【消费】在 PPC 之外，【生产】仍在 PPC 上" },
    { id: "fc-22", topic: "1.5", term: "Explicit vs. Implicit Costs", cn: "显性成本 vs 隐性成本", defEn: "Explicit = direct cash outlay. Implicit = non-monetary opportunity cost of owned resources/time/forgone wages.", tip: "Economic Cost = Explicit + Implicit" },
    { id: "fc-23", topic: "1.5", term: "Either-Or vs. Marginal Decision", cn: "整体决策 vs 边际决策", defEn: "Either-or (all or nothing) compares Total Benefit vs Total Cost; 'How much' compares Marginal Benefit ≥ Marginal Cost.", tip: "CED CBA-1.B.2 专属考点；固定/沉没成本不影响边际数量" },
    { id: "fc-24", topic: "1.6", term: "Law of Diminishing Marginal Utility", cn: "边际效用递减定律", defEn: "Each additional unit of a good consumed eventually provides less additional satisfaction (MU) than the previous unit.", tip: "MU > 0 时 TU 仍在上升；MU = 0 时 TU 最大；MU < 0 时 TU 下降" },
    { id: "fc-25", topic: "1.6", term: "Optimal Consumption Rule", cn: "最优消费法则", defEn: "Maximize utility subject to a budget constraint when MUx / Px = MUy / Py and all income is spent.", tip: "只给 TU 表时，第一步先相邻相减求 MU，再算 MU/P！" },
    { id: "fc-26", topic: "1.6", term: "Budget Line", cn: "预算线", defEn: "All combinations of two goods that exhaust a consumer's income given product prices (Px·Qx + Py·Qy = Income).", tip: "单品涨价 → 该商品 MU/P 变小 → 减少购买该商品" },
    { id: "fc-27", topic: "1.6", term: "Paradox of Value", cn: "价值悖论（水与钻石）", defEn: "Water has huge total utility yet is cheap, while diamonds are expensive — because price reflects MARGINAL utility, not total utility.", tip: "价格看边际效用 MU，不看总效用 TU！" }
  ],

  questions: [
    // ===== Topic 1.1 (6题) =====
    {
      id: "q1",
      topic: "1.1",
      level: 1,
      difficulty: "Lv.1 基础过关",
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
      explain: "机会成本（Opportunity Cost）是放弃选项中「次优的那一个（next best alternative）」。你放弃了看电视和听音乐（这两者合称 Trade-off），但排第 2 的是看电视，所以选 B。书已经买了，书价是沉没成本（Sunk Cost），不算。"
    },
    {
      id: "q4",
      topic: "1.1",
      level: 1,
      difficulty: "Lv.1 基础过关",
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
      level: 1,
      difficulty: "Lv.1 基础过关",
      source: "Krugman Module 1 · AP 经典",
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
      explain: "经济学中的 Capital 指「用于生产其他商品的实物工具/机器/厂房（Physical Capital）」或「技能教育（Human Capital）」。A/B/E 都是金融资产或货币（Money），不是生产要素；D 属于 Land（自然资源）。选 C！"
    },
    {
      id: "q25",
      topic: "1.1",
      level: 2,
      difficulty: "Lv.2 AP 真题",
      source: "2026 AP CED MKT-1.A",
      stemEn: "Which of the following is generally NOT considered a scarce economic resource because it is non-rival in use (one person using it does not reduce the amount available for others)?",
      stemCn: "以下哪一项由于具有「非竞争性」（一个人用不会让别人少用），通常不被视为稀缺经济资源？",
      options: [
        "Skilled software engineers",
        "Freshwater reserves in an arid region",
        "Established mathematical knowledge such as the Pythagorean theorem",
        "Commercial farmland near a city",
        "Factory assembly robots"
      ],
      answer: 2,
      explain: "2026 AP CED 明确给出的例子！已确立的公开知识（established knowledge，如勾股定理）具有非竞争性，全球 80 亿人同时使用也不会变少，因此不属于稀缺资源。其余四项都是有限稀缺资源。选 C！"
    },
    {
      id: "q2",
      topic: "1.1",
      level: 2,
      difficulty: "Lv.2 AP 真题",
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
      level: 3,
      difficulty: "Lv.3 5分压轴",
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
      explain: "【5 分必懂深度解析】① 足球赛门票已买且不能退 → Sunk Cost（沉没成本），绝不算入！② 你的次优选择是「买票去听音乐会」：去音乐会获得 $50 价值但要付 $40，净收益 = $50 − $40 = $10。③ 选择看足球赛时，你省下了本来要花在音乐会上的 $40，实际放弃的净价值就是 $10（D）。"
    },

    // ===== Topic 1.2 (2题) =====
    {
      id: "q6",
      topic: "1.2",
      level: 1,
      difficulty: "Lv.1 基础过关",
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
      explain: "市场经济依靠价格信号（Price signals）、消费者主权（Consumer demand）以及追求利润最大化的企业竞争来配置资源。选 C。"
    },
    {
      id: "q7",
      topic: "1.2",
      level: 2,
      difficulty: "Lv.2 AP 真题",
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
      explain: "计划经济两大短板：① 信息难题（中央难以实时掌握海量消费者需求）；② 激励不足（缺少私有产权与利润回报）。选 B。"
    },

    // ===== Topic 1.3 (8题) =====
    {
      id: "q8",
      topic: "1.3",
      level: 1,
      difficulty: "Lv.1 基础过关",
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
      explain: "AP 必考真题！PPC 凹向原点（bowed out）的直接原因是机会成本递增定律（Increasing opportunity cost），背后原因是资源具有专用性、不能无损替代。选 E。"
    },
    {
      id: "q9",
      topic: "1.3",
      level: 1,
      difficulty: "Lv.1 基础过关",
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
      explain: "只有「资源数量/质量增加」或「技术进步」能让 PPC 外移。A 劳动力增加属于资源增加；B/C 是价格变化，D/E 是需求与口味变化，均不移 PPC。选 A。"
    },
    {
      id: "q10",
      topic: "1.3",
      level: 1,
      difficulty: "Lv.1 基础过关",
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
      level: 2,
      difficulty: "Lv.2 AP 真题",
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
      explain: "单项技术进步只提高披萨最大产量，如果把全部资源用来造电脑，最大产量不变！因此 PPC 在披萨轴上向外旋转，电脑轴截距不动。选 B。"
    },
    {
      id: "q13",
      topic: "1.3",
      level: 2,
      difficulty: "Lv.2 AP 真题",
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
      explain: "核心易错点！工人和工厂还在，只是暂时闲置，潜在最大产能没消失！所以 PPC 曲线本身不移动，而是运行点从曲线上掉进「曲线内部（inside the PPC）」。选 C。"
    },
    {
      id: "q26",
      topic: "1.3",
      level: 2,
      difficulty: "Lv.2 AP 真题",
      source: "AP CED MKT-1.C.1c 表格计算",
      stemEn: "PPC table: Point A = (0 Cars, 100 Bikes); Point B = (10 Cars, 80 Bikes); Point C = (20 Cars, 50 Bikes). What is the PER-UNIT opportunity cost of producing a Car when moving from Point B to Point C?",
      stemCn: "PPC 组合表：A(0 车, 100 自行车)、B(10 车, 80 自行车)、C(20 车, 50 自行车)。从 B 移动到 C 时，每多造「1 辆汽车」的单位机会成本是多少？",
      options: [
        "30 bikes",
        "3 bikes",
        "2 bikes",
        "1/3 of a bike",
        "50 bikes"
      ],
      answer: 1,
      explain: "审题抓关键词「PER-UNIT（每单位）」！从 B(10, 80) 到 C(20, 50)：汽车增加 ΔX = 10 辆，自行车减少 ΔY = 30 辆。总机会成本是 30 辆自行车，但每造 1 辆车的单位机会成本 = 30 ÷ 10 = 3 辆自行车！选 B（A 项是经典总成本干扰项）。"
    },
    {
      id: "q27",
      topic: "1.3",
      level: 2,
      difficulty: "Lv.2 AP 真题",
      source: "2026 AP CED MKT-1.C.3",
      stemEn: "If an economy's PPC is drawn as a straight line (linear) rather than bowed out, what must be true about its resources?",
      stemCn: "如果一个经济体的 PPC 被画成一条「直线」而不是外凸曲线，说明其资源一定具有什么特征？",
      options: [
        "Resources are unlimited and scarcity does not exist.",
        "Resources are equally adaptable (perfectly substitutable) in producing both goods, causing constant opportunity cost.",
        "The economy is suffering from high unemployment.",
        "Opportunity cost increases as more of either good is produced.",
        "Technology is improving every year."
      ],
      answer: 1,
      explain: "直线 PPC ↔ 斜率处处相同 ↔ 恒定机会成本（Constant opportunity cost）↔ 生产两种商品的资源完全可替代（equally adaptable）。顺便记住：凹向原点=递增 OC，凸向原点=递减 OC！选 B。"
    },
    {
      id: "q12",
      topic: "1.3",
      level: 3,
      difficulty: "Lv.3 5分压轴",
      source: "老师课件 1.3 Slide 18 · Krugman Module 3",
      stemEn: "Country A and Country B currently have identical PPCs for Capital Goods and Consumer Goods. Country A chooses to produce mostly Capital Goods, while Country B chooses to produce mostly Consumer Goods. Which statement is true about future economic growth?",
      stemCn: "A 国和 B 国目前拥有完全相同的 PPC（资本品与消费品）。A 国选择多造资本品，B 国选择多造消费品。关于未来经济增长，哪项正确？",
      options: [
        "Country B will experience greater future economic growth because its citizens are happier today.",
        "Country A will experience greater outward shift of its PPC in the future because it accumulates more productive capital.",
        "Both countries will experience identical future economic growth since they start on the same PPC.",
        "Country A is currently operating inefficiently inside its PPC.",
        "Country B's PPC will shift inward immediately."
      ],
      answer: 1,
      explain: "AP 5 分必考点！资本品（机器、厂房、设备）本身是未来的生产要素。今天牺牲部分消费品、多生产资本品的国家（A 国），未来资本存量更丰厚，PPC 外移幅度更大！选 B。"
    },

    // ===== Topic 1.4 (7题) =====
    {
      id: "q15",
      topic: "1.4",
      level: 1,
      difficulty: "Lv.1 基础过关",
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
      explain: "Output 题（OOO）：写 1 篇文章的 OC：Kim = 5/10 = 0.5 工作表；Leah = 9/3 = 3 工作表。0.5 < 3，所以 Kim 在文章上有比较优势（同时 Leah 在工作表上有比较优势）。选 C！"
    },
    {
      id: "q18",
      topic: "1.4",
      level: 1,
      difficulty: "Lv.1 基础过关",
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
      explain: "AP 超级高频区分词：专业化与贸易不移动 PPC 本身，各国「生产点」仍在 PPC 上，但「消费点（Consume）」能突破到自己 PPC 之外！选 C。"
    },
    {
      id: "q14",
      topic: "1.4",
      level: 2,
      difficulty: "Lv.2 AP 真题",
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
      explain: "Output 题：Ann 占双绝对优势（3>1 且 60>50）。算 OC（Other Over）：读 1 页论文的 OC：Ben = 50/1 = 50 字，Ann = 60/3 = 20 字 → Ann 读论文成本更低（比较优势在读论文），Ben 比较优势在打字！选 A。"
    },
    {
      id: "q16",
      topic: "1.4",
      level: 2,
      difficulty: "Lv.2 AP 真题",
      source: "老师课件 1.4 Slide 15 · Input 题",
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
      explain: "INPUT（所需小时）题用 IOU（Self Over Other）！中国 1 米 OC = 8 ÷ 16 = 0.5 布；美国 1 米 OC = 4 ÷ 6 = 0.67 布。因为 0.5 < 0.67，中国在米上有比较优势！选 A。"
    },
    {
      id: "q28",
      topic: "1.4",
      level: 2,
      difficulty: "Lv.2 AP 真题",
      source: "Krugman Module 4 原题 · Input 变式",
      stemEn: "INPUT problem (workers needed per unit): In Italy, 1 car requires 8 workers and 1 ton of wine requires 2 workers. In the U.S., 1 car requires 6 workers and 1 ton of wine requires 3 workers. Who has the comparative advantage in Wine?",
      stemCn: "【Krugman 教材 Input 变式】生产 1 单位所需工人数：意大利 1 辆车需 8 人、1 吨酒需 2 人；美国 1 辆车需 6 人、1 吨酒需 3 人。谁在「红酒」上有比较优势？",
      options: [
        "The U.S., because 3 > 2",
        "Italy, because Italy's OC of 1 wine is 1/4 car vs. the U.S.'s 1/2 car",
        "The U.S., because the U.S.'s OC of 1 wine is 2 cars vs. Italy's 4 cars",
        "Italy, because Italy has an absolute advantage in both goods",
        "Neither country can gain from trade"
      ],
      answer: 1,
      explain: "Input 题巩固！用 IOU（自己投入 ÷ 对方投入）：1 吨酒的 OC：意大利 = 2 ÷ 8 = 1/4 辆车；美国 = 3 ÷ 6 = 1/2 辆车。意大利牺牲的车更少（1/4 < 1/2），所以意大利在红酒上有比较优势！选 B。"
    },
    {
      id: "q17",
      topic: "1.4",
      level: 3,
      difficulty: "Lv.3 5分压轴",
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
      explain: "Output 题算 1 椰子的 OC：Robert = 8/4 = 2 片棕榈叶；Frank = 12/2 = 6 片棕榈叶。互利区间严格落在 2 < TOT < 6 之间，只有 C（1 椰子换 3 片棕榈叶）双赢！选 C。"
    },
    {
      id: "q29",
      topic: "1.4",
      level: 3,
      difficulty: "Lv.3 5分压轴",
      source: "Krugman Module 4 · PPC 截距读图题",
      stemEn: "Two linear PPCs: Country Alpha's intercepts are 30 Apples (vertical) and 15 Bananas (horizontal). Country Beta's intercepts are 20 Apples (vertical) and 20 Bananas (horizontal). If both specialize and trade at 1 Banana = 1.5 Apples, what happens?",
      stemCn: "两条直线 PPC 截距：Alpha 国纵轴 30 苹果、横轴 15 香蕉；Beta 国纵轴 20 苹果、横轴 20 香蕉。若按 1 香蕉 = 1.5 苹果交易，结果如何？",
      options: [
        "Alpha exports Bananas and both gain.",
        "Beta exports Bananas and both gain because 1.5 Apples lies between 1 and 2 Apples.",
        "Only Alpha gains because Beta's OC of a Banana is 2 Apples.",
        "Neither country gains because 1.5 is outside the mutually beneficial range.",
        "Alpha has comparative advantage in both goods."
      ],
      answer: 1,
      explain: "PPC 截距直接当 Output 题算！1 根香蕉的 OC：Alpha = 30/15 = 2 苹果；Beta = 20/20 = 1 苹果。Beta 成本更低 → Beta 专产并出口香蕉（卖价需 > 1 苹果），Alpha 进口香蕉（买价需 < 2 苹果）。1.5 严格在 1 和 2 之间 → Beta 出口香蕉，双方双赢！选 B。"
    },

    // ===== Topic 1.5 (4题) =====
    {
      id: "q20",
      topic: "1.5",
      level: 1,
      difficulty: "Lv.1 基础过关",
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
      explain: "逐杯比 MB 与 MC：第1杯 9>3（喝），第2杯 8>4（喝），第3杯 6>5（喝），第4杯 5<6（亏了不喝！）。因此喝 3 杯净收益最大。选 C。"
    },
    {
      id: "q19",
      topic: "1.5",
      level: 2,
      difficulty: "Lv.2 AP 真题",
      source: "老师课件 1.5 Slide 4–6",
      stemEn: "Alex quits a job paying $60,000/year to open a bakery. In year one, revenue is $150,000, explicit costs (rent, flour, staff) are $100,000, and Alex uses $20,000 of personal savings that previously earned 5% interest ($1,000/year). What is Alex's total ECONOMIC cost?",
      stemCn: "Alex 辞掉年薪 $60,000 的工作开面包店。第一年营收 $150,000，显性成本 $100,000，还动用了原本每年赚 $1,000 利息的个人存款。Alex 的总「经济成本」是多少？",
      options: [
        "$100,000",
        "$120,000",
        "$160,000",
        "$161,000",
        "$180,000"
      ],
      answer: 3,
      explain: "Economic Cost = Explicit ($100,000) + Implicit（放弃年薪 $60,000 + 放弃利息 $1,000）= $161,000！（$20,000 本金本身不算消耗掉的隐性成本，放弃的是它的 $1,000 利息）。选 D。"
    },
    {
      id: "q30",
      topic: "1.5",
      level: 2,
      difficulty: "Lv.2 AP 真题",
      source: "2026 AP CED CBA-2.B.2",
      stemEn: "Maya already paid a $25 non-refundable entry fee at an all-you-can-eat sushi buffet. Halfway through, she learns the restaurant just raised the entry fee to $35 for future customers. How should a rational consumer decide how many plates of sushi to eat?",
      stemCn: "Maya 已经交了 $25 不能退的自助寿司入场费。吃到一半得知餐厅把入场费涨到了 $35。理性消费者该如何决定吃几盘寿司？",
      options: [
        "Eat until the total value of sushi exceeds $35.",
        "Ignore the fixed entry fee (sunk cost) and eat until the marginal utility of the next plate equals zero.",
        "Eat as many plates as physically possible even if marginal utility becomes negative.",
        "Stop immediately because the entry fee increased.",
        "Eat until average utility per dollar equals $25."
      ],
      answer: 1,
      explain: "CED CBA-2.B.2 核心考点！入场费是已经花掉的固定/沉没成本（Sunk Cost），不影响多吃下一盘寿司的边际成本（MC = $0）。因此理性决策只看边际：吃到 MU = 0 时总效用最大！选 B。"
    },
    {
      id: "q31",
      topic: "1.5",
      level: 2,
      difficulty: "Lv.2 AP 真题",
      source: "2026 AP CED CBA-1.B.2",
      stemEn: "Which of the following is best described as an 'either-or' decision (evaluated via Total Benefit vs. Total Cost) rather than a 'how much' marginal decision?",
      stemCn: "以下哪项最适合作为「二选一整体决策（比较总收益与总成本）」而不是「边际增量决策（做多少）」？",
      options: [
        "Deciding how many hours to study for tomorrow's AP exam",
        "Deciding how many slices of pizza to buy at $3 per slice",
        "Deciding whether to attend college next fall or take a full-time job",
        "Deciding how many workers a bakery should hire this month",
        "Deciding how many cups of coffee to drink during finals week"
      ],
      answer: 2,
      explain: "CED CBA-1.B.2 明确区分：不能拆成“多做一点点”的整体互斥选项（如“上大学还是直接全职工作”）属于 either-or decision，需要对比 Total Benefits 与 Total Costs！其余四项都问 “how many”，属于边际分析。选 C。"
    },

    // ===== Topic 1.6 (7题) =====
    {
      id: "q21",
      topic: "1.6",
      level: 1,
      difficulty: "Lv.1 基础过关",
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
      explain: "边际效用递减指的是「每一额外单位的新增满足感（additional satisfaction）」最终会下降，选 B！只要 MU > 0，即使 MU 在下降，总效用 TU 仍在上升；TU 在 MU = 0 时最大。"
    },
    {
      id: "q22",
      topic: "1.6",
      level: 1,
      difficulty: "Lv.1 基础过关",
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
      explain: "免费意味着 MC = 0，消费到 MU = 0 时停止，此时总效用 TU 达到最高峰。选 A。"
    },
    {
      id: "q32",
      topic: "1.6",
      level: 1,
      difficulty: "Lv.1 基础过关",
      source: "课件 1.6 Slide 41 · 价值悖论",
      stemEn: "The 'Paradox of Value' asks why water (essential to life) is very cheap while diamonds (non-essential) are very expensive. Economists explain this because market price is determined by:",
      stemCn: "「价值悖论」问为什么救命的水很便宜，而非必需的钻石很贵。经济学家的解释是：市场价格取决于：",
      options: [
        "Total utility rather than marginal utility",
        "Marginal utility rather than total utility",
        "Average fixed cost rather than marginal cost",
        "Normative value judgments by the government",
        "Absolute advantage in mining"
      ],
      answer: 1,
      explain: "水虽然总效用（TU）极高，但因为随处可得，额外一杯水的边际效用（MU）极低，所以便宜；钻石稀缺、额外一颗的 MU 极高，所以昂贵！价格由边际效用决定，选 B。"
    },
    {
      id: "q23",
      topic: "1.6",
      level: 2,
      difficulty: "Lv.2 AP 真题",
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
      explain: "算每美元边际效用：薯片 MU/P = 12/$1 = 12；洋葱酱 MU/P = 30/$2 = 15。15 > 12 → 洋葱酱每美元更划算！预算已花完不能两者都买，所以减少薯片、增加洋葱酱直到 MU/P 相等。选 D。"
    },
    {
      id: "q33",
      topic: "1.6",
      level: 3,
      difficulty: "Lv.3 5分压轴",
      source: "2026 AP CED 点名难点 · TU 表转 MU/P",
      stemEn: "You have $10 to spend on Tacos ($2 each) and Drinks ($2 each). TOTAL UTILITY table — Tacos: 1st=20, 2nd=36, 3rd=46, 4th=52 | Drinks: 1st=18, 2nd=32, 3rd=40, 4th=44. What bundle maximizes your Total Utility?",
      stemCn: "【AP 高频失分题：给 TU 表求最优组合】预算 $10，Taco（$2）与饮料（$2）的「总效用 TU」如下：Taco 1个=20, 2个=36, 3个=46, 4个=52；饮料 1杯=18, 2杯=32, 3杯=40, 4杯=44。哪种组合总效用最大？",
      options: [
        "4 Tacos and 1 Drink",
        "3 Tacos and 2 Drinks",
        "2 Tacos and 3 Drinks",
        "1 Taco and 4 Drinks",
        "5 Tacos and 0 Drinks"
      ],
      answer: 1,
      explain: "【四步标准解法】① 先由 TU 相减算 MU：Taco 的 MU = [20, 16, 10, 6]；饮料的 MU = [18, 14, 8, 4]。② 两者单价都是 $2，算出 MU/P：Taco = [10, 8, 5, 3]；饮料 = [9, 7, 4, 2]。③ 预算 $10 可买 5 件，按 MU/P 从大到小选：Taco#1(10) → 饮料#1(9) → Taco#2(8) → 饮料#2(7) → Taco#3(5)！④ 最终组合 3 Tacos + 2 Drinks，总效用 = 46 + 32 = 78 utils（严格高于 2T+3D 的 76）。选 B！"
    },
    {
      id: "q34",
      topic: "1.6",
      level: 3,
      difficulty: "Lv.3 5分压轴",
      source: "Krugman Module 51 · 价格变化衔接 Unit 2",
      stemEn: "Sam is currently maximizing utility consuming Apples and Oranges, so MUa/Pa = MUo/Po. Suddenly, the price of Apples (Pa) RISES while income and Po stay constant. To restore utility maximization, Sam should:",
      stemCn: "Sam 原本在苹果和橙子上达到了效用最大化（MUa/Pa = MUo/Po）。突然苹果涨价（Pa 上升），收入和橙子价格不变。为了重新达到效用最大化，Sam 应该：",
      options: [
        "Buy more apples and fewer oranges, because apples now cost more.",
        "Buy fewer apples and more oranges, because MUa/Pa is now LESS than MUo/Po.",
        "Buy the exact same bundle since marginal utility did not change.",
        "Stop buying oranges completely.",
        "Buy more of both goods."
      ],
      answer: 1,
      explain: "超级漂亮的逻辑（直接连到 Unit 2 的需求定律）！Pa 上升 → 分母变大 → MUa/Pa 立刻变得小于 MUo/Po！也就是说苹果每美元变不划算了 → 理性消费者立刻「少买苹果、多买橙子」，随着少买苹果 MUa 回升，直到两者再次相等！选 B。"
    },
    {
      id: "q24",
      topic: "1.6",
      level: 3,
      difficulty: "Lv.3 5分压轴",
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
      explain: "【AP 5 分神题推理】① 免费时选三明治 → 说明三明治本身更香：MUs > MUh。② 付费时改选热狗 → 说明热狗性价比更高：MUh / Ph > MUs / Ps，移项得 Ps / Ph > MUs / MUh > 1 → 必然推出 Ps > Ph（三明治一定比热狗贵）！选 D！"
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
    },
    {
      id: "frq-3",
      title: "FRQ #3 · Marginal Utility & Consumer Choice (TU Table)",
      subtitle: "针对 CED 点名难点 1.6：从总效用表求 MU/P、找最优组合并应对涨价",
      totalPoints: 5,
      promptEn: "Leo has a daily budget of $12 to spend on Burgers ($4 each) and Fries ($2 each). His Total Utility (TU) from each good is shown below:",
      promptCn: "Leo 每天有 $12 预算买汉堡（$4/个）和薯条（$2/份），总效用 TU 表如下：",
      tableHtml: `
        <table class="mini-table">
          <thead><tr><th class="num">Quantity</th><th class="num">TU of Burgers ($4)</th><th class="num">TU of Fries ($2)</th></tr></thead>
          <tbody>
            <tr><td class="num">1</td><td class="num">32</td><td class="num">20</td></tr>
            <tr><td class="num">2</td><td class="num">56</td><td class="num">34</td></tr>
            <tr><td class="num">3</td><td class="num">72</td><td class="num">42</td></tr>
            <tr><td class="num">4</td><td class="num">80</td><td class="num">46</td></tr>
          </tbody>
        </table>
      `,
      parts: [
        {
          label: "(a)",
          points: 1,
          qEn: "Calculate the marginal utility (MU) of the 2nd Burger and the 2nd order of Fries.",
          qCn: "计算第 2 个汉堡和第 2 份薯条的边际效用（MU）。",
          rubric: "1 分：第 2 个汉堡 MU = 56 − 32 = 24 utils；第 2 份薯条 MU = 34 − 20 = 14 utils。"
        },
        {
          label: "(b)",
          points: 2,
          qEn: "Find Leo's utility-maximizing combination of Burgers and Fries with his $12 budget. Show your MU/P comparison.",
          qCn: "找出 $12 预算下使 Leo 总效用最大的汉堡与薯条组合，写出 MU/P 比较过程。",
          rubric: "1 分：答出 2 Burgers and 2 Fries（花费 2×$4 + 2×$2 = $12，总效用 56 + 34 = 90 utils）。1 分：过程——汉堡 MU/P 依次为 8, 6, 4, 2；薯条 MU/P 依次为 10, 7, 4, 2。按最大 MU/P 顺序买：薯条#1(10)→汉堡#1(8)→薯条#2(7)→汉堡#2(6)，刚好花完 $12（若选第 3 份薯条 MU/P=4，总效用不如买第 2 个汉堡的 6）。"
        },
        {
          label: "(c)",
          points: 2,
          qEn: "Now suppose the price of Fries rises to $4 while income stays $12. Explain how Leo's marginal utility per dollar changes and how he should adjust his consumption of Fries.",
          qCn: "现在假设薯条涨价到 $4，收入仍为 $12。解释薯条每美元边际效用如何变化，以及 Leo 应如何调整薯条消费量。",
          rubric: "1 分：薯条价格上涨导致 MU(Fries)/P(Fries) 下降（例如第 2 份薯条 MU/P 从 7 降到 3.5）。1 分：因此薯条每美元边际效用低于汉堡，Leo 应减少薯条的消费量（转向多买汉堡）。"
        }
      ]
    }
  ]
};
