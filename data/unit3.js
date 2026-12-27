window.AP_MICRO_DATA = window.AP_MICRO_DATA || {};

window.AP_MICRO_DATA.unit3 = {
  id: 3,
  code: "Unit 3",
  titleEn: "Production, Cost & Perfect Competition",
  titleCn: "生产、成本与完全竞争",
  weight: "22%–25% AP Exam Weight",
  topics: [
    {
      id: "3.1",
      titleEn: "The Production Function",
      titleCn: "生产函数与边际报酬递减",
      summary: "用“小厨房招人做披萨”秒懂短期 vs 长期、TP/MP/AP 三个缩写，以及为什么人招多了反而越干越慢。",
      quickCheck: {
        q: "小测：经济学里说的「短期（Short Run）」指的是多长时间？",
        options: ["少于 1 年的时间", "至少有一种生产资源是固定不变的时期（比如店面和烤箱暂时换不了）"],
        answer: 1,
        explain: "课件 3.1 Slide 9 原题秒杀！短期和长期跟“几个月、几年”无关：只要还有哪怕 1 样固定资源（房租租约、厂房大小换不了），就是短期；所有资源全都能改，才叫长期！"
      },
      concepts: [
        {
          id: "c3-1-1",
          titleEn: "Short Run vs. Long Run & Fixed vs. Variable Inputs",
          titleCn: "短期 vs 长期 · 固定要素 vs 可变要素",
          intuition: "假如你签了 1 年奶茶店租约、买了 1 台制冰机（固定资源 Fixed Input：今天生意再火，墙也拆不了、机子也还没到货）。但你可以随时多叫 2 个兼职同学来摇奶茶、多买几箱牛奶（可变资源 Variable Input）。只要店面/机器还固定着，就是短期；等租约到期你想换大店买十台机器，所有东西都能变了，才叫长期！",
          defEn: "Short Run: a time period in which AT LEAST ONE input (typically land/capital/plant size) is fixed. Long Run: a time period in which ALL inputs are variable (no fixed inputs; plant size can change).",
          defCn: "记住这两个简单区别，绝不会被时间词骗到：",
          tableHtml: `
            <table class="mini-table">
              <thead><tr><th>概念</th><th>大白话意思</th><th>常见例子</th></tr></thead>
              <tbody>
                <tr><td><strong>Fixed Input</strong> 固定投入</td><td>产量变多变少，它都不变</td><td>店面房租、烤箱、机器、土地</td></tr>
                <tr><td><strong>Variable Input</strong> 可变投入</td><td>想多产就多买，少产就少买</td><td>员工/小时工（Labor）、原料、水电</td></tr>
                <tr><td><strong>Short Run</strong> 短期</td><td>至少有 1 样固定投入换不了</td><td>不是“少于1年”！只看有没有固定投入</td></tr>
                <tr><td><strong>Long Run</strong> 长期</td><td>所有投入都能随便增减</td><td>可以扩建厂房、新开分店、彻底退租</td></tr>
              </tbody>
            </table>
          `,
          trap: "考试第一坑：选项写 'less than one year' 直接划掉！短期不是日历时间，而是「at least one input is fixed」。"
        },
        {
          id: "c3-1-2",
          titleEn: "TP, MP, AP & Law of Diminishing Marginal Returns",
          titleCn: "总产量、边际产量、平均产量与「人多挤爆厨房」定律",
          intuition: "别怕这 3 个字母，给它们起大白话外号：\n• TP（总产量）= 全店一共烤出几个披萨\n• MP（边际产量）= 新招的最后这 1 个人，让全店多烤出几个披萨\n• AP（平均产量）= 平均每人烤几个\n小厨房只有 1 个烤箱：第 1 个人手忙脚乱烤 10 个；招第 2 个帮切菜（分工爽期，MP 涨到 15）；招第 3 个效率最高（MP 涨到 20）；再招第 4、5、6 个，烤箱不够用大家排队等（MP 开始往下掉，这就是边际报酬递减！）；招到第 8 个，厨房挤爆撞翻披萨（MP 变负数，总产量反而少了）！",
          defEn: "TP = total output. MP = ΔTP / ΔLabor (the slope of the TP curve). AP = TP / Labor. Law of Diminishing Marginal Returns: as more variable inputs (workers) are added to a FIXED input in the short run, marginal product eventually falls.",
          defCn: "三阶段一目了然（对应老师课件 3.1 Slide 14–22）：",
          formula: "• MP = ΔTP ÷ ΔL  （TP 曲线的斜率就是 MP！）\n• AP = TP ÷ L    （人均产量）\n\n三个阶段：\n• Stage I  （MP 上升）→ 分工合作，TP 加速上涨\n• Stage II （MP 下降但 > 0）→ 固定设备开始不够用（边际报酬递减），但 TP 仍在上涨！\n• Stage III（MP < 0）→ 人挤人帮倒忙，TP 开始下降（老板绝不会招到这里！）",
          trap: "超级易错点：① 边际报酬递减（Stage II）开始时，TP 并没有下降！只要 MP > 0，总产量 TP 还在涨，只是涨得变慢了；② MP 曲线永远穿过 AP 曲线的最高点（新招的人比平均水平强，就把人均产量拉高；比平均弱，就把人均拉低）！",
          example: "熬夜复习也一样：大脑（固定资源）不变，第 1 小时多拿 20 分，第 2 小时多拿 10 分，第 4 小时困晕了把概念背串（MP 变负）！"
        }
      ]
    },
    {
      id: "3.2",
      titleEn: "Short-Run Production Costs",
      titleCn: "短期成本曲线与移线铁律",
      summary: "把 7 个成本缩写翻译成“死钱/活钱/单杯成本”，用“考分拉均分”看懂 MC 穿过 ATC/AVC 最低点，彻底搞懂房租涨 vs 工资涨移哪条线！",
      quickCheck: {
        q: "小测：如果房东突然把奶茶店的月租（Fixed Cost）涨了 $1,000，下面哪条曲线「完全不会动」？",
        options: ["ATC（平均总成本）和 AFC（平均固定成本）", "MC（边际成本）和 AVC（平均可变成本）"],
        answer: 1,
        explain: "Unit 3 超级高频考点！房租是不管做多少杯都固定的死钱，多做 1 杯奶茶额外花的牛奶和人工（MC、AVC）一分没涨 → 房租变了只移 TC、AFC、ATC，MC 和 AVC 纹丝不动！"
      },
      concepts: [
        {
          id: "c3-2-1",
          titleEn: "7 Cost Terms Made Simple (Dead Money vs. Live Money)",
          titleCn: "7 个成本缩写大白话对照表（死钱 vs 活钱）",
          intuition: "不要死背字母，想一家每天房租 $120、每杯耗材人工随产量变的奶茶店：\n• TFC（总固定成本）= 哪怕今天 1 杯不卖也得交的「死钱」（房租 $120）\n• TVC（总可变成本）= 做 1 杯才花 1 杯的「活钱」（茶叶、牛奶、小时工）\n• TC（总成本）= 死钱 + 活钱（TFC + TVC）\n把这三笔钱分别除以总杯数 Q，就得到「摊到每一杯上的钱」：AFC、AVC、ATC！最后一个 MC（边际成本）= 多做最后这 1 杯额外多花的钱！",
          defEn: "TC = TFC + TVC. Per-unit costs: AFC = TFC/Q, AVC = TVC/Q, ATC = TC/Q = AFC + AVC. Marginal Cost: MC = ΔTC / ΔQ = ΔTVC / ΔQ.",
          defCn: "一张表记牢全部 7 个公式：",
          tableHtml: `
            <table class="mini-table">
              <thead><tr><th>缩写</th><th>大白话外号</th><th>计算公式</th><th>图形长什么样</th></tr></thead>
              <tbody>
                <tr><td><strong>TFC</strong></td><td>死钱（房租）</td><td>Q = 0 时的 TC</td><td>水平直线（永远不变）</td></tr>
                <tr><td><strong>TVC</strong></td><td>活钱（原料人工）</td><td>TC − TFC</td><td>从原点 0 出发往上走</td></tr>
                <tr><td><strong>TC</strong></td><td>总花销</td><td>TFC + TVC</td><td>比 TVC 永远高出一段 TFC</td></tr>
                <tr><td><strong>AFC</strong></td><td>每杯摊到的房租</td><td>TFC ÷ Q</td><td>一直往下滑，越产越小，永不为 0</td></tr>
                <tr><td><strong>AVC</strong></td><td>每杯材料人工底线</td><td>TVC ÷ Q</td><td>U 形（用来判断要不要停产！）</td></tr>
                <tr><td><strong>ATC</strong></td><td>每杯全部成本</td><td>TC ÷ Q = AFC + AVC</td><td>U 形，在 AVC 上方，越来越靠近但永不相交</td></tr>
                <tr><td><strong>MC</strong></td><td>多做最后 1 杯的代价</td><td>ΔTC ÷ ΔQ</td><td>耐克勾形（先降后升）</td></tr>
              </tbody>
            </table>
          `,
          trap: "送分技巧：表格里只要看到 Q = 0 那一行的 TC（比如 Q=0, TC=$100），这个数就是整张表的 TFC（固定成本），因为 0 产量时 TVC 必为 0！"
        },
        {
          id: "c3-2-2",
          titleEn: "Why MC Is U-Shaped & Cuts ATC/AVC at Their Minimums",
          titleCn: "两个神奇规律：「MP/MC 倒影」与「考分拉均分」",
          intuition: "① 为什么 MC 像耐克勾（先降后升）？因为招前 2 个工人分工效率暴涨（MP 升），每杯摊下来越来越省钱（MC 降）；后面厨房挤了工人变慢（边际报酬递减 MP 降），多做 1 杯代价飙升（MC 升）→ MP 和 MC 就像照镜子反着走！\n② 为什么 MC 一定穿过 ATC 和 AVC 的最低点？想想你的期末均分（ATC）！如果你平时均分 80，新考一科（MC）考了 60，均分会被往下拉；新考一科考了 95，均分会被往上拉！所以只要 MC 在下面，ATC 就往下掉；MC 冲到上面，ATC 就往上翘——交点必然是最低谷！",
          defEn: "Diminishing marginal returns causes MC to eventually rise (U-shaped). Whenever MC < ATC, ATC falls; whenever MC > ATC, ATC rises. Therefore, MC ALWAYS intersects both AVC and ATC at their MINIMUM points.",
          defCn: "另外记住：ATC 与 AVC 之间的垂直距离就是 AFC（每杯房租）。产量越大，房租被越多人平摊，所以 ATC 和 AVC 会越靠越近，但永远不会相交（因为 AFC > 0）！"
        },
        {
          id: "c3-2-3",
          titleEn: "Shifting Cost Curves: Fixed Cost vs. Variable Cost",
          titleCn: "考场最爱考的移线对比：房租涨 vs 原料/工资涨",
          intuition: "考题经常问“政府收了一笔一次性执照费 / 房租涨了”或者“小时工涨薪 / 收每杯 $1 消费税”，到底哪几条线往上移？记住：房租是「死钱」，动不到活钱（AVC）和多做一杯的代价（MC）；工资/原料是「活钱」，除了房租（AFC）不动，其他全涨！",
          defEn: "A change in FIXED costs (rent, lump-sum tax) shifts ONLY TC, AFC, and ATC — MC and AVC DO NOT shift (and optimal output does not change). A change in VARIABLE costs (wages, raw materials, per-unit tax) shifts TC, TVC, MC, AVC, and ATC — only AFC stays unchanged.",
          defCn: "终极移线对照（对应老师课件 3.2 Slide 43–59）：",
          formula: "• 固定成本变了（房租↑、一次性定额税 Lump-sum Tax）：\n    → 移：TC↑、AFC↑、ATC↑\n    → 不移：MC 不动！AVC 不动！最优产量 Q* 也不变！\n\n• 可变成本变了（工资↑、原料↑、每单位消费税 Per-unit Tax）：\n    → 移：TC↑、TVC↑、MC↑、AVC↑、ATC↑（几乎全上移！）\n    → 不移：仅 AFC 不动！最优产量 Q* 会变少！"
        }
      ]
    },
    {
      id: "3.3",
      titleEn: "Long-Run Production Costs",
      titleCn: "长期成本、规模经济与最小有效规模",
      summary: "用“迷你店 → 标准店 → 旗舰店 → 超级巨无霸店”看懂 LRATC 曲线、规模经济/规模不经济，分清它和短期边际报酬递减的区别。",
      quickCheck: {
        q: "小测：一家公司把所有投入（工人、机器、厂房）全都翻倍（×2），结果产量变成了原来的 3 倍（×3）。这说明它处于？",
        options: ["Increasing Returns to Scale（规模报酬递增）& Economies of Scale（规模经济）", "Diseconomies of Scale（规模不经济）"],
        answer: 0,
        explain: "秒懂！投入只翻 2 倍、产出翻 3 倍 → 越做大越划算、单位成本越低 → Increasing Returns to Scale（看产量）/ Economies of Scale（看成本）！"
      },
      concepts: [
        {
          id: "c3-3-1",
          titleEn: "LRATC, Economies of Scale & Minimum Efficient Scale (MES)",
          titleCn: "长期平均成本曲线（LRATC）三段与 MES",
          intuition: "在长期，老板可以选店面大小（迷你店、标准店、旗舰店、超级店）。把每个产量下最省钱的那家店连成一条大 U 形锅底曲线，就是 LRATC：\n① 左边往下滑 = 规模经济（Economies of Scale）：越做越大，能搞流水线、批量低价进货，单件成本越来越低；\n② 中间平底 = 规模报酬不变（Constant Returns to Scale）；\n③ 右边往上翘 = 规模不经济（Diseconomies of Scale）：公司大到几十万人，开会扯皮、管理混乱，单件成本反而变贵！",
          defEn: "The LRATC curve is the envelope tangent to all short-run ATC curves. Falling LRATC = Economies of Scale; flat LRATC = Constant Returns to Scale; rising LRATC = Diseconomies of Scale. Minimum Efficient Scale (MES) is the lowest output where LRATC reaches its minimum.",
          defCn: "区分一组近义词（课件 3.3 Slide 16）：\n• **Economies / Diseconomies of Scale**：看的是【长期平均成本 LRATC】下降还是上升；\n• **Increasing / Constant / Decreasing Returns to Scale**：看的是所有投入同比例增加时【产量】涨得更快、一样快还是更慢！",
          trap: "5 分头号避坑（课件 3.3 Slide 28 原话！）：绝对不能用「边际报酬递减定律（Law of Diminishing Marginal Returns）」去解释长期 LRATC 往上翘！因为长期里【没有固定要素】，长期成本上升的原因是「管理协调困难（Diseconomies of Scale）」！"
        }
      ]
    },
    {
      id: "3.4",
      titleEn: "Types of Profit",
      titleCn: "会计利润、经济利润与正常利润",
      summary: "分清会计账本 vs 经济学账本，记住 AP 高频考点：经济利润 = 0（Normal Profit）时老板并没有亏钱！",
      quickCheck: {
        q: "小测：David 辞掉月薪 $8,000 的律师工作开冰淇淋店。每月卖货收入 $18,000，房租和材料人工花了 $10,000。他的经济利润是多少？他亏了吗？",
        options: ["经济利润 = $0（Normal Profit），没亏，刚好赚回了当律师的钱", "经济利润 = $8,000，暴赚！"],
        answer: 0,
        explain: "课件 3.4 Slide 6 原题！会计利润 = $18,000 − $10,000 = $8,000；再扣掉放弃当律师的隐性成本 $8,000 → 经济利润 = $0（Normal Profit）！这意味着开店和当律师赚得一样多，没有亏！"
      },
      concepts: [
        {
          id: "c3-4-1",
          titleEn: "Accounting Profit, Economic Profit & Normal Profit",
          titleCn: "三种利润一口气分清",
          intuition: "想象你辞掉年薪 $75,000 的工作开画廊：一年收门票卖画赚 $175,000，房租人工花 $125,000。会计拍手说：“恭喜赚了 $50,000（会计利润）！”但经济学家提醒你：“你原本上班能拿 $75,000 呢，开画廊反而比上班少拿了 $25,000（经济利润 = -$25,000 亏损）！”",
          defEn: "Accounting Profit = TR − Explicit Costs. Economic Profit = TR − Explicit Costs − Implicit Costs = Accounting Profit − Implicit Costs. Normal Profit occurs when Economic Profit = $0 (meaning Accounting Profit > $0, just covering implicit costs).",
          defCn: "必背公式与结论：",
          formula: "Accounting Profit（会计利润） = TR − 显性成本\nEconomic Profit  （经济利润） = TR − 显性成本 − 隐性成本\n\n• Economic Profit > 0 → 赚超额利润（比干别的更赚 → 长期吸引别人进场！）\n• Economic Profit = 0 → Normal Profit（正常利润：会计利润为正！刚好回本，不进不出）\n• Economic Profit < 0 → 经济亏损（不如去干别的 → 长期老板退出市场！）",
          trap: "AP 高频判断题：When Economic Profit is ZERO (Normal Profit), Accounting Profit MUST BE POSITIVE!（经济利润为 0 时，会计利润必然大于 0！）"
        }
      ]
    },
    {
      id: "3.5",
      titleEn: "Profit Maximization (MR = MC)",
      titleCn: "完全竞争与利润最大化铁律 MR = MC",
      summary: "逛义乌手机壳市场秒懂 Price Taker 与水平需求线 Mr. DARP，吃透整个微观经济学最值钱的公式 MR = MC！",
      quickCheck: {
        q: "小测：手机壳市场价固定为 $10（MR = $10）。做第 4 个壳的边际成本 MC = $9，做第 5 个的 MC = $12。老板应该做几个最赚钱？",
        options: ["做 4 个（第 4 个多赚 $10 只花 $9，赚了；第 5 个花 $12 只卖 $10，亏了不做了！）", "做 5 个，卖得越多越好"],
        answer: 0,
        explain: "完美掌握 MR = MC！只要 MR ≥ MC 就继续多造 1 个，一旦下一个单位 MR < MC 立刻停手！"
      },
      concepts: [
        {
          id: "c3-5-1",
          titleEn: "Perfect Competition & Mr. DARP (Price Taker)",
          titleCn: "完全竞争四大特征与「价格接受者」Mr. DARP",
          intuition: "想象义乌小商品市场里 500 家店卖一模一样的透明手机壳，大家都卖 $15。如果你把标价改成 $16，顾客转身去隔壁，你 1 个都卖不出去；如果你降价卖 $14，纯属白送钱（卖 $15 本来就能全卖完）。所以单个小店根本没权定价，只能乖乖接受市场价 $15（Price Taker）——你的需求曲线就是一条 $15 的水平线！",
          defEn: "Perfect Competition has: (1) many small firms, (2) identical (homogeneous) products, (3) free entry and exit (no barriers), and (4) firms are PRICE TAKERS facing a perfectly elastic (horizontal) demand curve where MR = D = AR = P.",
          defCn: "背住超好记的外号 **Mr. DARP**：在完全竞争里，每个单卖价不变，所以 `MR = D = AR = P` 四线合一成一条水平线！"
        },
        {
          id: "c3-5-2",
          titleEn: "The Golden Rule: MR = MC",
          titleCn: "AP 微观第一公式：MR = MC",
          intuition: "每多造 1 个商品，多赚回来的钱叫 MR（边际收益），多掏出去的钱叫 MC（边际成本）。\n• MR > MC：多造 1 个多赚一笔 → 继续加产！\n• MR < MC：多造 1 个反亏一笔 → 减产！\n• MR = MC：利润最大（或亏损最小）的完美产量 Q*！",
          defEn: "Every profit-maximizing firm (in ANY market structure!) produces at the quantity where MR = MC (or the last unit where MR ≥ MC on the rising portion of MC).",
          defCn: "算利润只需 2 步（不要把图形想复杂）：",
          formula: "Step 1：找产量 Q* → 找到 MR 线和 MC 线的交点（MR = MC）！\nStep 2：算利润   → 看 Q* 这一竖列上的 P 和 ATC 差多少：\n        Total Profit = (P − ATC) × Q*   =   TR − TC",
          trap: "画图必防坑（课件 3.6 Slide 22）：算总成本 TC 或利润矩形时，高度必须去读【Q* 垂直对上去的 ATC 线上的点】，千万别去读 ATC 的最低点！"
        }
      ]
    },
    {
      id: "3.6",
      titleEn: "Short-Run Shut-Down & Supply Curve",
      titleCn: "短期亏钱要不要关门？停产点与短期供给线",
      summary: "彻底弄懂“亏钱为什么还不立刻关门”，记住 4 档价格口诀，以及为什么 AVC 最低点以上的 MC 就是短期供给曲线！",
      quickCheck: {
        q: "小测：奶茶店签了半年房租（死钱 $3000 退不掉）。当前每杯卖 $5，每杯平均总成本 ATC = $7，每杯原料人工 AVC = $4。老板短期应该开门还是立刻关门？",
        options: ["立刻关门，因为 $5 < $7 在亏钱", "短期继续开门！卖 1 杯赚 $5 扣掉 $4 原料人工还剩 $1 补贴房租，比关门干亏 $3000 少亏！"],
        answer: 1,
        explain: "Unit 3 最值钱的一道直觉题！记住底线不是 ATC，而是 AVC：只要 P ≥ AVC，开门就能帮着分摊房租（少亏就是赚）；只有 P < AVC（连牛奶杯子钱都赚不回来），才立刻 Shut Down！"
      },
      concepts: [
        {
          id: "c3-6-1",
          titleEn: "The 4 Short-Run Outcomes & Shut-Down Rule (P < AVC)",
          titleCn: "短期 4 种状态一张表全看懂",
          intuition: "老板已经交了退不掉的房租（TFC）：如果关门（Q = 0），铁定干亏全部房租（Loss = TFC）。如果开门，只要卖价 P 能盖住每杯材料人工费（AVC），多出来的钱就能少亏一点房租！只有卖价连 AVC 都盖不住（P < AVC），卖一杯多亏一块，亏损比房租还大，这才必须立刻停产（Shut Down）！",
          defEn: "In the short run, after finding Q* where MR = MC, compare P to ATC and AVC. Shut Down Rule: produce Q = 0 immediately if P < AVC (or equivalently TR < TVC). Minimum AVC is the Shut-Down Point.",
          defCn: "短期决策 4 档速查（看水平线 P 落在哪一段）：",
          tableHtml: `
            <table class="mini-table">
              <thead><tr><th>价格位置</th><th>盈亏状态</th><th>短期决策</th><th>长期别人会怎样</th></tr></thead>
              <tbody>
                <tr><td><strong>P &gt; ATC</strong></td><td>赚经济利润 (Profit)</td><td>开心开门，按 MR=MC 生产</td><td>新店涌入 (Enter)</td></tr>
                <tr><td><strong>P = ATC</strong></td><td>正常利润 (Break-even)</td><td>正常开门</td><td>平衡，不进不出</td></tr>
                <tr><td><strong>AVC ≤ P &lt; ATC</strong></td><td>经济亏损 (Loss &lt; TFC)</td><td><strong>短期咬牙继续开！</strong>（减少亏损）</td><td>租约到期退出 (Exit)</td></tr>
                <tr><td><strong>P &lt; AVC</strong></td><td>巨亏 (Loss &gt; TFC)</td><td><strong>立刻关门停产 (Shut Down, Q=0)！</strong></td><td>退出市场 (Exit)</td></tr>
              </tbody>
            </table>
          `,
          trap: "超高频概念题：完全竞争厂商的「短期供给曲线（Short-Run Supply Curve）」= **AVC 最低点以上的那一段 MC 曲线**！（因为在 AVC 最低点以下老板直接停产 Q = 0 了！）"
        }
      ]
    },
    {
      id: "3.7",
      titleEn: "Long-Run Perfect Competition & Efficiency",
      titleCn: "长期自由进出、零经济利润与双重效率",
      summary: "看懂“市场图 + 单店图”左右联动：短期暴利如何把价格打回零经济利润，以及为什么完全竞争长期最完美（双重效率）！",
      quickCheck: {
        q: "小测：完全竞争市场里，现在每家奶茶店都在赚大钱（P > ATC）。到了长期（Long Run），市场价格和单店经济利润会怎么变？",
        options: ["新店疯狂涌入 → 市场供给 S 右移 → 价格下跌 → 单店最终回到零经济利润 (P = min ATC)", "大家一起永远赚大钱"],
        answer: 0,
        explain: "完全竞争长期大结局！因为没有准入门槛（no barriers to entry），赚钱就引来竞争者把价格打下来，亏钱就逼走倒闭者把价格抬上去，长期永远停在 P = min ATC（零经济利润）！"
      },
      concepts: [
        {
          id: "c3-7-1",
          titleEn: "Side-by-Side Graphs: Entry, Exit & Long-Run Equilibrium",
          titleCn: "左右联动图：长期进场退场如何把利润归零",
          intuition: "记住一条像水会自动流平一样的规律：\n• 短期大家赚暴利（P > ATC）→ 街上新开一堆同行（Firms ENTER）→ 市场总供给 S 右移 → 市场价 P 下跌 → 单店水平线 MR 跟着下移，直到刚好贴住 ATC 最低点（利润归 0，没人再新开店了）！\n• 短期大家亏本（P < ATC）→ 撑不住的店退租倒闭（Firms EXIT）→ 市场总供给 S 左移 → 市场价 P 回升 → 单店水平线 MR 上移，直到刚好贴住 ATC 最低点（不亏了，没人再倒闭了）！",
          defEn: "Because of free entry and exit, perfectly competitive firms earn ZERO economic profit (normal profit) in long-run equilibrium, where P = MR = MC = minimum ATC.",
          defCn: "完全竞争在长期均衡点同时拿下「双重效率」（AP 5 分必背！）：",
          formula: "长期均衡点：  P = MR = MC = min ATC   （零经济利润 = Normal Profit）\n\n① Productive Efficiency（生产效率）：P = min ATC  （用社会最低单位成本生产！）\n② Allocative Efficiency（配置效率）：P = MC       （消费者愿付价刚好等于边际成本！）",
          trap: "注意区分：短期（Short Run）完全竞争可以赚正利润也可以亏钱，但**长期（Long Run）经济利润必然为 0**！且记住：固定成本涨价在短期不改变产量 Q*，但在长期会抬高 ATC 导致亏钱、逼走部分厂商！"
        }
      ]
    }
  ],

  flashcards: [
    { id: "u3-fc-1", topic: "3.1", term: "Short Run vs. Long Run", cn: "短期 vs 长期", defEn: "Short Run: at least one input is fixed (not a calendar time). Long Run: ALL inputs are variable, no fixed costs.", tip: "绝不是“少于一年”！只看有没有固定要素" },
    { id: "u3-fc-2", topic: "3.1", term: "Marginal Product (MP)", cn: "边际产量", defEn: "Additional output from hiring one more unit of labor: MP = ΔTP / ΔL (the slope of the TP curve).", tip: "新招那 1 个人多干出来的活" },
    { id: "u3-fc-3", topic: "3.1", term: "Law of Diminishing Marginal Returns", cn: "边际报酬递减定律", defEn: "In the SHORT RUN, adding more variable inputs (workers) to a FIXED input eventually causes MP to decrease.", tip: "只在短期发生！MP 降但 >0 时，总产量 TP 仍在上升" },
    { id: "u3-fc-4", topic: "3.1", term: "MP and AP Relationship", cn: "边际产量与平均产量关系", defEn: "When MP > AP, AP rises; when MP < AP, AP falls. MP intersects AP at AP's maximum.", tip: "新招的人干得比人均多，就拉高人均产量" },
    { id: "u3-fc-5", topic: "3.2", term: "Fixed Cost (TFC) vs. Variable Cost (TVC)", cn: "固定成本（死钱）vs 可变成本（活钱）", defEn: "TFC does not change with output (rent, insurance; equals TC at Q=0). TVC changes with output (labor, materials). TC = TFC + TVC.", tip: "看到 Q=0 时的 TC，立刻知道 TFC 是多少！" },
    { id: "u3-fc-6", topic: "3.2", term: "Average Fixed Cost (AFC)", cn: "平均固定成本（每杯摊到的房租）", defEn: "AFC = TFC / Q = ATC − AVC. Continuously decreases as output increases, approaching zero but never reaching zero.", tip: "这就是 ATC 和 AVC 越靠越近却永不相交的原因" },
    { id: "u3-fc-7", topic: "3.2", term: "Average Variable Cost (AVC)", cn: "平均可变成本（材料人工底线）", defEn: "AVC = TVC / Q. U-shaped due to diminishing returns; its minimum is the Shut-Down Point.", tip: "短期要不要立刻关门，看 P 和 AVC 比！" },
    { id: "u3-fc-8", topic: "3.2", term: "Average Total Cost (ATC)", cn: "平均总成本（每件全部成本）", defEn: "ATC = TC / Q = AFC + AVC. U-shaped; compare P to ATC to see profit or loss.", tip: "赚钱还是亏钱，看 P 和 ATC 比！" },
    { id: "u3-fc-9", topic: "3.2", term: "Marginal Cost (MC)", cn: "边际成本（多做最后1件的代价）", defEn: "MC = ΔTC / ΔQ = ΔTVC / ΔQ. U-shaped (mirror image of MP) due to diminishing marginal returns.", tip: "MC 永远穿过 AVC 和 ATC 的最低点（考分拉均分！）" },
    { id: "u3-fc-10", topic: "3.2", term: "Fixed Cost Shift Rule", cn: "固定成本变动移线规律", defEn: "A change in fixed cost (rent, lump-sum tax) shifts ONLY TC, AFC, and ATC. MC and AVC DO NOT shift, and short-run Q* does not change.", tip: "房租涨价绝不移动 MC 和 AVC！" },
    { id: "u3-fc-11", topic: "3.2", term: "Variable Cost Shift Rule", cn: "可变成本变动移线规律", defEn: "A change in variable cost (wages, materials, per-unit tax) shifts TC, TVC, MC, AVC, and ATC. Only AFC stays unchanged.", tip: "工资/原料涨价会让 MC 上移，导致最优产量减少" },
    { id: "u3-fc-12", topic: "3.3", term: "LRATC Curve", cn: "长期平均总成本曲线", defEn: "Envelope curve tangent to all short-run ATC curves showing the lowest cost per unit when all inputs (plant size) can be adjusted.", tip: "用来做长期规划：挑最省钱的店面/厂房规模" },
    { id: "u3-fc-13", topic: "3.3", term: "Economies of Scale", cn: "规模经济", defEn: "LRATC falls as output increases (driven by mass production, specialization, bulk purchasing).", tip: "产量大 → 单件长期成本更低（LRATC 下滑段）" },
    { id: "u3-fc-14", topic: "3.3", term: "Diseconomies of Scale", cn: "规模不经济", defEn: "LRATC rises as output increases due to management bureaucracy and coordination problems in huge firms.", tip: "绝对不是由边际报酬递减引起的！长期没有固定要素" },
    { id: "u3-fc-15", topic: "3.3", term: "Returns to Scale (IRS / CRS / DRS)", cn: "规模报酬（看产量）", defEn: "When all inputs double: output more than doubles (IRS), doubles (CRS), or less than doubles (DRS).", tip: "Returns to scale 看产量，Economies of scale 看成本" },
    { id: "u3-fc-16", topic: "3.3", term: "Minimum Efficient Scale (MES)", cn: "最小有效规模", defEn: "The smallest output level at which a firm achieves the lowest possible long-run average total cost.", tip: "MES 很高的行业往往只容得下少数几家巨头" },
    { id: "u3-fc-17", topic: "3.4", term: "Accounting vs. Economic Profit", cn: "会计利润 vs 经济利润", defEn: "Accounting Profit = TR − Explicit Costs. Economic Profit = TR − Explicit − Implicit Costs.", tip: "企业做进出市场决策，永远看「经济利润」！" },
    { id: "u3-fc-18", topic: "3.4", term: "Normal Profit", cn: "正常利润（零经济利润）", defEn: "Economic Profit = $0 (Accounting Profit is POSITIVE, exactly covering implicit opportunity costs).", tip: "赚正常利润代表没亏，老板不会退出市场" },
    { id: "u3-fc-19", topic: "3.5", term: "Price Taker (Mr. DARP)", cn: "价格接受者", defEn: "A perfectly competitive firm must accept the market price, facing a horizontal (perfectly elastic) demand curve: MR = D = AR = P.", tip: "涨价 1 分就没人买，降价白送钱" },
    { id: "u3-fc-20", topic: "3.5", term: "Profit-Maximizing Rule (MR = MC)", cn: "利润最大化铁律", defEn: "Produce where Marginal Revenue equals Marginal Cost (or the last unit where MR ≥ MC) to maximize profit or minimize loss.", tip: "AP 微观第一核心公式！算利润 = (P − ATC) × Q*" },
    { id: "u3-fc-21", topic: "3.6", term: "Short-Run Operating at a Loss", cn: "短期亏本继续经营", defEn: "When AVC < P < ATC, stay open in the short run! Revenue covers all variable costs and helps pay part of fixed costs, losing less than TFC.", tip: "比关门干亏全部房租少亏钱！" },
    { id: "u3-fc-22", topic: "3.6", term: "Shut-Down Rule", cn: "短期停产线", defEn: "Shut down immediately (produce Q = 0) in the short run whenever P < AVC (equivalently TR < TVC). Minimum AVC is the Shut-Down Point.", tip: "连原料人工都赚不回来，卖一杯多亏一块，赶紧关门！" },
    { id: "u3-fc-23", topic: "3.6", term: "Short-Run Supply Curve", cn: "厂商短期供给曲线", defEn: "The portion of a perfectly competitive firm's Marginal Cost (MC) curve lying ABOVE minimum AVC.", tip: "低于最低 AVC 时产量直接掉成 0" },
    { id: "u3-fc-24", topic: "3.6", term: "Break-Even Point", cn: "盈亏平衡点", defEn: "Where P = minimum ATC (Economic Profit = $0, Normal Profit).", tip: "低于这点开始亏钱，但只要还高于最低 AVC 就先别关门" },
    { id: "u3-fc-25", topic: "3.7", term: "Long-Run Entry & Exit", cn: "长期自由进出机制", defEn: "Short-run Profit → firms ENTER → market S shifts right → P falls to min ATC. Short-run Loss → firms EXIT → market S shifts left → P rises to min ATC.", tip: "最终把所有单店都推回零经济利润" },
    { id: "u3-fc-26", topic: "3.7", term: "Long-Run Equilibrium (Perfect Competition)", cn: "完全竞争长期均衡", defEn: "P = MR = MC = minimum ATC (Zero economic profit / normal profit).", tip: "同时实现生产效率与配置效率！" },
    { id: "u3-fc-27", topic: "3.7", term: "Productive Efficiency (Firm)", cn: "厂商生产效率", defEn: "Producing at the lowest possible cost per unit: P = minimum ATC.", tip: "完全竞争长期刚好停在 ATC 最低谷" },
    { id: "u3-fc-28", topic: "3.7", term: "Allocative Efficiency (Firm)", cn: "厂商配置效率", defEn: "Producing the socially optimal quantity where Price equals Marginal Cost: P = MC.", tip: "买家愿付价（MB=P）恰好等于社会额外代价（MC）" }
  ],

  questions: [
    // ===== 3.1 Production Function (6题) =====
    {
      id: "u3-q1",
      topic: "3.1",
      level: 1,
      difficulty: "Lv.1 基础过关",
      source: "老师课件 3.1 Slide 9",
      stemEn: "In economics, which of the following correctly defines the 'short run'?",
      stemCn: "在经济学中，以下哪项准确定义了「短期（Short Run）」？",
      options: [
        "A time period of less than one year",
        "A time period when all inputs are fixed",
        "A time period when no inputs are variable",
        "A time period when only one input is variable",
        "A time period when at least one input is fixed"
      ],
      answer: 4,
      explain: "大白话记住：短期跟“一年、半年”完全没关系！只要还有至少 1 样固定资源（比如店面/机器换不了）就是短期（at least one input is fixed）。选 E！"
    },
    {
      id: "u3-q2",
      topic: "3.1",
      level: 1,
      difficulty: "Lv.1 基础过关",
      source: "老师课件 3.1 Slide 24",
      stemEn: "The slope of the Total Product (TP) curve at any given level of labor is equal to:",
      stemCn: "总产量（TP）曲线在任意员工数量处的斜率等于：",
      options: [
        "Marginal Product (MP)",
        "Marginal Utility (MU)",
        "Average Product (AP)",
        "Average Total Cost (ATC)",
        "Total Fixed Cost (TFC)"
      ],
      answer: 0,
      explain: "斜率 = 纵轴变化 ÷ 横轴变化 = ΔTP ÷ ΔLabor，这正好就是边际产量 Marginal Product（MP）的定义！选 A。"
    },
    {
      id: "u3-q3",
      topic: "3.1",
      level: 1,
      difficulty: "Lv.1 基础过关",
      source: "老师课件 3.1 Slide 19–20 · 披萨店算表",
      stemEn: "Pizza shop table: 3 workers make 45 pizzas total; 4 workers make 60 pizzas total; 5 workers make 70 pizzas total. What is the Marginal Product (MP) of the 4th worker, and with which worker do diminishing marginal returns begin (given 3rd worker's MP was 20)?",
      stemCn: "披萨店：3 人总共烤 45 个，4 人总共烤 60 个，5 人总共烤 70 个（已知第 3 人的 MP=20）。第 4 人的 MP 是多少？从第几个人开始出现边际报酬递减？",
      options: [
        "MP of 4th worker = 60; begins with 5th worker",
        "MP of 4th worker = 15; begins with 4th worker",
        "MP of 4th worker = 15; begins with 5th worker",
        "MP of 4th worker = 10; begins with 4th worker",
        "MP of 4th worker = 20; never diminishes"
      ],
      answer: 1,
      explain: "第 4 人多干出的活 MP = 60 − 45 = 15 个披萨。因为第 3 人 MP=20，第 4 人 MP 降到了 15（比前一个人低了），所以「边际报酬递减」正好从第 4 个工人开始！选 B。"
    },
    {
      id: "u3-q4",
      topic: "3.1",
      level: 2,
      difficulty: "Lv.2 AP 真题",
      source: "老师课件 3.1 Slide 15–16",
      stemEn: "When a firm is experiencing positive but DIMINISHING marginal returns (MP > 0 and MP is falling), what is happening to Total Product (TP)?",
      stemCn: "当一家工厂处于「正的但递减的边际报酬」（MP > 0 但 MP 正在下降）阶段时，总产量 TP 正在怎么变？",
      options: [
        "TP is decreasing.",
        "TP is constant.",
        "TP is increasing at an increasing rate.",
        "TP is increasing at a decreasing rate.",
        "TP is negative."
      ],
      answer: 3,
      explain: "最爱考的直觉题！只要新招的工人还能多做出哪怕 1 个披萨（MP > 0），总产量 TP 就还在「增加」；只是因为 MP 越来越小，TP 是「越涨越慢（increasing at a decreasing rate）」！选 D。"
    },
    {
      id: "u3-q5",
      topic: "3.1",
      level: 2,
      difficulty: "Lv.2 AP 真题",
      source: "AP 经典考点 · MP 与 AP 关系",
      stemEn: "Currently, 5 workers produce an Average Product (AP) of 14 pizzas per worker. If the firm hires a 6th worker whose Marginal Product (MP) is 5 pizzas, what happens to Average Product (AP)?",
      stemCn: "目前 5 名工人人均做 14 个披萨（AP=14）。如果招第 6 个人只能多做 5 个（MP=5），人均产量 AP 会怎么变？",
      options: [
        "AP increases.",
        "AP decreases (because MP < AP pulls the average down).",
        "AP remains unchanged at 14.",
        "Total Product decreases.",
        "AP becomes negative."
      ],
      answer: 1,
      explain: "想成考试平均分！前 5 科均分 14，第 6 科只考了 5（MP < AP），肯定把平均分往下拉（75 ÷ 6 = 12.5）！只要 MP < AP，AP 必下降。选 B。"
    },
    {
      id: "u3-q6",
      topic: "3.1",
      level: 2,
      difficulty: "Lv.2 AP 真题",
      source: "AP CED PRD-1.A.3",
      stemEn: "Why does the Law of Diminishing Marginal Returns occur in the short run?",
      stemCn: "为什么短期内必然会出现「边际报酬递减定律」？",
      options: [
        "Later workers hired are always lazier and less skilled.",
        "Variable inputs (like labor) are added to a FIXED amount of capital/land, causing crowding and less equipment per worker.",
        "The firm increases its factory size too quickly.",
        "Workers demand higher wages as more are hired.",
        "Consumers stop buying the product."
      ],
      answer: 1,
      explain: "不是因为后来的员工更懒！假设每个工人能力一样，只是因为短期里烤箱、机器、店面（Fixed input）是固定的，人越来越多导致人均分到的设备变少、互相挤占空间！选 B。"
    },

    // ===== 3.2 Short-Run Production Costs (8题) =====
    {
      id: "u3-q7",
      topic: "3.2",
      level: 1,
      difficulty: "Lv.1 基础过关",
      source: "老师课件 3.2 Slide 26 · 必考计算",
      stemEn: "A firm produces 100 units of output at a Total Cost (TC) of $400. The firm's Average Variable Cost (AVC) is $3 per unit. What is the firm's Total Fixed Cost (TFC)?",
      stemCn: "一家工厂生产 100 件产品，总成本 TC = $400，平均可变成本 AVC = $3/件。它的总固定成本 TFC 是多少？",
      options: [
        "$1",
        "$50",
        "$100",
        "$300",
        "$400"
      ],
      answer: 2,
      explain: "两步心算：① 总可变成本 TVC = AVC × Q = $3 × 100 = $300；② 总固定成本 TFC = TC − TVC = $400 − $300 = $100！选 C。"
    },
    {
      id: "u3-q8",
      topic: "3.2",
      level: 1,
      difficulty: "Lv.1 基础过关",
      source: "老师课件 3.2 Slide 5",
      stemEn: "If producing 2 additional units of output increases a firm's Total Cost from $100 to $120, what is the Marginal Cost (MC) per unit?",
      stemCn: "如果多生产 2 件产品让总成本从 $100 涨到 $120，每件的边际成本 MC 是多少？",
      options: [
        "$20",
        "$10",
        "$60",
        "$120",
        "$5"
      ],
      answer: 1,
      explain: "别忘了除以 ΔQ！MC = ΔTC ÷ ΔQ = ($120 − $100) ÷ 2 = $20 ÷ 2 = $10！选 B。"
    },
    {
      id: "u3-q9",
      topic: "3.2",
      level: 1,
      difficulty: "Lv.1 基础过关",
      source: "老师课件 3.2 Slide 19–20",
      stemEn: "As output increases in the short run, why do the ATC and AVC curves get closer and closer together, yet NEVER touch?",
      stemCn: "短期内随着产量增加，为什么 ATC 和 AVC 两条曲线越来越靠近，却永远不会相交？",
      options: [
        "Because Marginal Cost becomes zero at high output.",
        "Because the vertical distance between ATC and AVC equals AFC (TFC/Q), which shrinks toward zero as Q grows but is always positive.",
        "Because Total Fixed Cost decreases as output increases.",
        "Because Variable Costs eventually disappear.",
        "Because firms reach diseconomies of scale."
      ],
      answer: 1,
      explain: "因为 ATC − AVC = AFC = TFC ÷ Q。产量 Q 越大，房租死钱被摊得越薄（AFC 越来越小），所以两条线越靠越近；但只要房租 > 0，AFC 永远不会真变成 0，所以永不相交！选 B。"
    },
    {
      id: "u3-q10",
      topic: "3.2",
      level: 1,
      difficulty: "Lv.1 基础过关",
      source: "老师课件 3.2 Slide 24",
      stemEn: "When Marginal Cost (MC) is BELOW Average Total Cost (ATC), what must be true about ATC?",
      stemCn: "当边际成本 MC 位于平均总成本 ATC 的「下方」（MC < ATC）时，ATC 一定正在：",
      options: [
        "ATC is rising.",
        "ATC is falling (being pulled down by the lower MC).",
        "ATC is at its minimum point.",
        "ATC is constant.",
        "Total Cost is decreasing."
      ],
      answer: 1,
      explain: "记住“考分拉均分”！新考一科（MC）比当前平均分（ATC）低，一定会把平均分往下拉 → ATC 正在下降！选 B。"
    },
    {
      id: "u3-q11",
      topic: "3.2",
      level: 2,
      difficulty: "Lv.2 AP 真题",
      source: "老师课件 3.2 Slide 45–47 · 移线铁律",
      stemEn: "Suppose a bakery's monthly rent (a Fixed Cost) increases by $500. Which of the following cost curves will shift UPWARD?",
      stemCn: "假设一家面包店的月房租（固定成本）涨了 $500。以下哪些成本曲线会向上移动？",
      options: [
        "MC, AVC, and ATC",
        "Only AFC and ATC (MC and AVC do NOT shift!)",
        "Only MC and AVC",
        "All four curves: AFC, AVC, ATC, and MC",
        "None of the cost curves shift"
      ],
      answer: 1,
      explain: "移线头号考点！房租是固定死钱，不影响多烤一个面包要花的面粉和人工 → 只有 TC、AFC、ATC 上移，MC 和 AVC 纹丝不动！选 B。"
    },
    {
      id: "u3-q12",
      topic: "3.2",
      level: 2,
      difficulty: "Lv.2 AP 真题",
      source: "老师课件 3.2 Slide 58–59",
      stemEn: "An increase in which of the following will cause a firm's MARGINAL COST (MC) curve to shift upward?",
      stemCn: "以下哪一项增加会导致企业的「边际成本（MC）」曲线向上移动？",
      options: [
        "The hourly wage paid to workers (a variable input)",
        "The annual property tax on the factory building (a fixed cost)",
        "A one-time lump-sum business license fee",
        "Worker productivity (better training)",
        "The market demand for the firm's product"
      ],
      answer: 0,
      explain: "只有「可变成本（如小时工资、原料、从量税）」上涨，或者生产效率下降，才会让 MC 往上移！B/C 是固定成本不移 MC；D 效率提高会让 MC 下移。选 A。"
    },
    {
      id: "u3-q13",
      topic: "3.2",
      level: 2,
      difficulty: "Lv.2 AP 真题",
      source: "老师课件 3.2 Slide 8 & 25",
      stemEn: "If labor is the only variable input and the wage rate is fixed at $60 per worker, why does the Marginal Cost (MC) curve rise as output increases beyond a certain point?",
      stemCn: "假设人工是唯一可变投入且每人固定日薪 $60，为什么产量超过一定水平后边际成本 MC 会开始上升？",
      options: [
        "Because workers' wages increase.",
        "Because of the Law of Diminishing Marginal Returns (each extra worker adds fewer units of output, so MC = Wage / MP rises).",
        "Because fixed costs increase.",
        "Because Average Fixed Cost increases.",
        "Because of diseconomies of scale."
      ],
      answer: 1,
      explain: "大白话公式：MC = 工资 ÷ MP（比如每人 $60，第 3 人干 20 件每件 $3；第 6 人只干 5 件，每件暴涨到 $12！）。所以边际报酬递减导致 MP 下降 → MC 必然飙升！选 B。"
    },
    {
      id: "u3-q14",
      topic: "3.2",
      level: 3,
      difficulty: "Lv.3 5分压轴",
      source: "老师课件 3.2 Slide 20 #C · 经典难题",
      stemEn: "Between 24 and 28 cups of milk tea, a shop's AVC is RISING (from $8.3 to $8.6), yet its ATC is STILL FALLING (from $13.3 to $12.9). How is this mathematically possible?",
      stemCn: "【5 分理解题】在 24 杯到 28 杯之间，奶茶店的 AVC 已经在上升了（$8.3→$8.6），但 ATC 居然还在下降（$13.3→$12.9）！这怎么可能？",
      options: [
        "It is impossible; the data must have a math error.",
        "Because AFC (spreading fixed rent over more cups) is falling FASTER than AVC is rising!",
        "Because Total Fixed Cost is decreasing.",
        "Because Marginal Cost is negative.",
        "Because Marginal Cost is higher than ATC."
      ],
      answer: 1,
      explain: "记住 ATC = AVC + AFC！在这段区间里，每杯房租（AFC）往下掉的幅度，比每杯材料人工（AVC）往上翘的幅度更大，两相抵消后总均价 ATC 依然在下降（此时 MC 正夹在 AVC 和 ATC 中间：AVC < MC < ATC）！选 B。"
    },

    // ===== 3.3 Long-Run Production Costs (5题) =====
    {
      id: "u3-q15",
      topic: "3.3",
      level: 1,
      difficulty: "Lv.1 基础过关",
      source: "老师课件 3.3 Slide 9",
      stemEn: "When a firm expands its factory size and output in the LONG RUN, and its Long-Run Average Total Cost (LRATC) DECREASES, the firm is experiencing:",
      stemCn: "当企业在长期扩大厂房规模与产量，且长期平均总成本（LRATC）随之「下降」时，它正处于：",
      options: [
        "Diseconomies of scale",
        "Economies of scale",
        "Diminishing marginal returns",
        "Constant returns to scale",
        "Short-run shut down"
      ],
      answer: 1,
      explain: "长期越做越大、单件成本越来越便宜（LRATC 向下倾斜）= Economies of Scale（规模经济）！选 B。"
    },
    {
      id: "u3-q16",
      topic: "3.3",
      level: 1,
      difficulty: "Lv.1 基础过关",
      source: "老师课件 3.3 Slide 11–12",
      stemEn: "A computer factory DOUBLES all of its inputs (workers, machines, and factory space), and total output increases by 150% (more than doubles). This is an example of:",
      stemCn: "一家电脑厂把所有投入（工人、机器、厂房）全都增加 100%（翻倍），结果总产量暴涨了 150%（超过翻倍）。这属于：",
      options: [
        "Decreasing returns to scale",
        "Constant returns to scale",
        "Increasing returns to scale",
        "Diminishing marginal returns",
        "Diseconomies of scale"
      ],
      answer: 2,
      explain: "产出增长百分比（+150%）> 投入增长百分比（+100%）→ Increasing Returns to Scale（规模报酬递增）！选 C。"
    },
    {
      id: "u3-q17",
      topic: "3.3",
      level: 2,
      difficulty: "Lv.2 AP 真题",
      source: "老师课件 3.3 Slide 14 · 表格判断",
      stemEn: "Long-run Total Cost (LRTC) table: Q=10 → LRTC=$100; Q=20 → LRTC=$180; Q=30 → LRTC=$240. Over this range, the firm's cost function exhibits:",
      stemCn: "长期总成本表：产 10 件总花 $100；产 20 件总花 $180；产 30 件总花 $240。在此区间内企业呈现：",
      options: [
        "Diseconomies of scale",
        "Constant returns to scale",
        "Economies of scale (LRATC drops from $10 → $9 → $8)",
        "Increasing marginal cost",
        "Diminishing marginal returns"
      ],
      answer: 2,
      explain: "算单件长期均成本 LRATC = LRTC ÷ Q：Q=10 时 $10/件，Q=20 时 $9/件，Q=30 时 $8/件！越造越便宜 → Economies of Scale（规模经济）！选 C。"
    },
    {
      id: "u3-q18",
      topic: "3.3",
      level: 2,
      difficulty: "Lv.2 AP 真题",
      source: "老师课件 3.3 Slide 28 · 5分概念辨析",
      stemEn: "Why does the Law of Diminishing Marginal Returns NOT explain why the LRATC curve slopes upward at very high levels of output?",
      stemCn: "为什么「边际报酬递减定律」不能用来解释长期平均总成本（LRATC）在极高产量时向上倾斜？",
      options: [
        "Because diminishing returns only happens in agriculture.",
        "Because diminishing marginal returns requires at least one FIXED input (short run), whereas in the long run ALL inputs are variable; rising LRATC is caused by diseconomies of scale.",
        "Because LRATC never slopes upward.",
        "Because fixed costs are too high in the long run.",
        "Because workers become more productive in huge companies."
      ],
      answer: 1,
      explain: "超级清晰的概念边界：边际报酬递减 = 短期（有固定设备挤爆了）；长期所有投入都能变，LRATC 上翘是因为公司太大管理低效（Diseconomies of scale）！选 B。"
    },
    {
      id: "u3-q19",
      topic: "3.3",
      level: 2,
      difficulty: "Lv.2 AP 真题",
      source: "老师课件 3.3 Slide 26 & 29",
      stemEn: "A firm is currently operating on the downward-sloping (economies of scale) portion of its LRATC curve, to the LEFT of Minimum Efficient Scale (MES). To achieve MES, the firm must:",
      stemCn: "某企业目前运行在 LRATC 曲线的下滑段（规模经济区），位于最小有效规模（MES）的左侧。为了达到 MES，它必须：",
      options: [
        "Decrease its output and shrink plant size.",
        "Increase its output (expand scale) until LRATC reaches its minimum.",
        "Keep output constant and raise prices.",
        "Shut down immediately.",
        "Increase fixed costs without changing output."
      ],
      answer: 1,
      explain: "课件 3.3 Slide 29 真题！在 MES 左侧说明规模还不够大、还没享受到最低单件成本，因此必须扩大产量（increase output）向右走到 LRATC 谷底！选 B。"
    },

    // ===== 3.4 Types of Profit (3题) =====
    {
      id: "u3-q20",
      topic: "3.4",
      level: 1,
      difficulty: "Lv.1 基础过关",
      source: "老师课件 3.4 Slide 7 · AP 真题",
      stemEn: "Raheem earns $75,000/year as a financial analyst and quits to open an art gallery. Annual gallery revenue is $175,000, and annual explicit costs (labor, ads, inventory) are $125,000. What are Raheem's Accounting Profit and Economic Profit?",
      stemCn: "Raheem 辞掉年薪 $75,000 的工作开画廊。年营收 $175,000，显性成本（人工广告进货）$125,000。他的会计利润和经济利润分别是？",
      options: [
        "Accounting profit = -$25,000; Economic profit = $50,000",
        "Accounting profit = $100,000; Economic profit = $50,000",
        "Accounting profit = $50,000; Economic profit = -$25,000",
        "Accounting profit = $100,000; Economic profit = -$25,000",
        "Accounting profit = $50,000; Economic profit = $100,000"
      ],
      answer: 2,
      explain: "两步算账：① 会计利润 = $175,000 − $125,000 = $50,000；② 经济利润 = 会计利润 − 放弃的年薪($75,000) = -$25,000（经济亏损，不如继续上班！）。选 C。"
    },
    {
      id: "u3-q21",
      topic: "3.4",
      level: 1,
      difficulty: "Lv.1 基础过关",
      source: "老师课件 3.4 Slide 6",
      stemEn: "If a firm is earning 'Normal Profit' (zero economic profit), which of the following MUST be true (assuming positive implicit costs)?",
      stemCn: "如果一家企业正在赚取「正常利润（经济利润为 0）」，假设存在隐性成本，以下哪项必然成立？",
      options: [
        "Its accounting profit is zero.",
        "Its accounting profit is negative.",
        "Its accounting profit is positive (exactly equal to its implicit costs).",
        "Its total revenue is zero.",
        "The firm will definitely exit the industry in the long run."
      ],
      answer: 2,
      explain: "因为 Economic Profit = Accounting Profit − Implicit Costs = 0，所以 Accounting Profit = Implicit Costs > 0！赚正常利润代表已经赚回了机会成本，老板满意、不会退出。选 C。"
    },
    {
      id: "u3-q22",
      topic: "3.4",
      level: 2,
      difficulty: "Lv.2 AP 真题",
      source: "AP CED CBA-2.C.1",
      stemEn: "A restaurant has Accounting Profit of $40,000 this year, but the owner gave up a $60,000 salary and $10,000 in forgone rent on the building she owns. What will this owner most likely do in the long run?",
      stemCn: "某餐厅今年会计利润 $40,000，但老板放弃了 $60,000 年薪和自有店面 $10,000 租金。长期来看老板最可能怎么做？",
      options: [
        "Expand the restaurant because accounting profit is positive.",
        "Exit the restaurant industry because Economic Profit is -$30,000 (an economic loss).",
        "Stay forever because $40,000 is normal profit.",
        "Attract many new competitors into the neighborhood.",
        "Raise menu prices above all competitors."
      ],
      answer: 1,
      explain: "企业决策看的是【经济利润】不是会计利润！经济利润 = $40,000 − ($60,000 + $10,000) = -$30,000，相当于白白少赚三万块，长期必然退出转行！选 B。"
    },

    // ===== 3.5 Profit Maximization (5题) =====
    {
      id: "u3-q23",
      topic: "3.5",
      level: 1,
      difficulty: "Lv.1 基础过关",
      source: "老师课件 3.5 Slide 12–18",
      stemEn: "Why is the demand curve facing an INDIVIDUAL firm in a perfectly competitive market perfectly elastic (horizontal)?",
      stemCn: "为什么完全竞争市场中「单个小厂」面对的需求曲线是一条水平线（完全弹性）？",
      options: [
        "Because the entire market demand is horizontal.",
        "Because the firm sells an identical product among many competitors and is a 'price taker' — raising price even slightly causes sales to drop to zero.",
        "Because the government sets a legal price ceiling.",
        "Because the firm has high barriers to entry.",
        "Because marginal cost is constant."
      ],
      answer: 1,
      explain: "义乌手机壳市场逻辑：商品一模一样、同行成百上千，你敢比市场价贵 1 毛钱，顾客全去隔壁买（销量归 0）→ 只能当 Price Taker，面对水平需求线 MR = D = AR = P！选 B。"
    },
    {
      id: "u3-q24",
      topic: "3.5",
      level: 1,
      difficulty: "Lv.1 基础过关",
      source: "老师课件 3.5 Slide 21",
      stemEn: "At a firm's current output level, Marginal Revenue (MR) is $15 and Marginal Cost (MC) is $10. To maximize profit, the firm should:",
      stemCn: "在当前产量下，边际收益 MR = $15，边际成本 MC = $10。为了利润最大化，企业应该：",
      options: [
        "Decrease output because MC is too low.",
        "Increase output (producing more adds more to revenue than to cost) until MR = MC.",
        "Keep output unchanged.",
        "Shut down immediately.",
        "Raise its price above $15."
      ],
      answer: 1,
      explain: "多造 1 个能多卖 $15，只多花 $10，白捡 $5 利润！只要 MR > MC，就应该继续加产直到 MR = MC！选 B。"
    },
    {
      id: "u3-q25",
      topic: "3.5",
      level: 2,
      difficulty: "Lv.2 AP 真题",
      source: "老师课件 3.5 Slide 22 · 利润矩形计算",
      stemEn: "A perfectly competitive firm sells at market price P = $7 (MR = $7). At the profit-maximizing quantity where MR = MC, Q* = 9 units and ATC = $5. What are Total Revenue (TR), Total Cost (TC), and Economic Profit?",
      stemCn: "完全竞争企业市场售价 P=$7。在 MR=MC 处最优产量 Q*=9，此时 ATC=$5。求总收益 TR、总成本 TC 和经济利润：",
      options: [
        "TR = $63; TC = $45; Profit = $18",
        "TR = $45; TC = $63; Loss = -$18",
        "TR = $63; TC = $35; Profit = $28",
        "TR = $14; TC = $10; Profit = $4",
        "TR = $63; TC = $63; Profit = $0"
      ],
      answer: 0,
      explain: "课件 3.5 Slide 22 原题！TR = P × Q* = $7 × 9 = $63；TC = ATC × Q* = $5 × 9 = $45；Economic Profit = $63 − $45 = $18（或直接 ($7−$5) × 9 = $18）！选 A。"
    },
    {
      id: "u3-q26",
      topic: "3.5",
      level: 2,
      difficulty: "Lv.2 AP 真题",
      source: "AP 经典表格决策",
      stemEn: "Market price is $12 (MR = $12). Output Q & MC table: Q=1 (MC=$8), Q=2 (MC=$6), Q=3 (MC=$9), Q=4 (MC=$11), Q=5 (MC=$15). Assuming P > AVC, what is the profit-maximizing output?",
      stemCn: "市场价 P=$12（MR=$12）。各产量边际成本：Q=1(MC=$8)、Q=2($6)、Q=3($9)、Q=4($11)、Q=5($15)。假设 P > AVC，利润最大化产量是？",
      options: [
        "2 units (where MC is lowest)",
        "3 units",
        "4 units (last unit where MR ≥ MC)",
        "5 units",
        "0 units"
      ],
      answer: 2,
      explain: "离散表格找不到刚好等于 $12 的数时，选「最后一个满足 MR ≥ MC 的产量」！第 4 件 MR($12) > MC($11) 还能多赚 $1；第 5 件 MC($15) > MR($12) 亏 $3 不做 → 停在 Q=4！选 C。"
    },
    {
      id: "u3-q27",
      topic: "3.5",
      level: 2,
      difficulty: "Lv.2 AP 真题",
      source: "老师课件 3.5 Slide 14",
      stemEn: "Which of the following is NOT a characteristic of a perfectly competitive market?",
      stemCn: "以下哪一项「不是」完全竞争市场的特征？",
      options: [
        "Many small buyers and sellers",
        "Identical (standardized) products",
        "No barriers to entry or exit",
        "Heavy advertising to differentiate brand image",
        "Firms are price takers (MR = P)"
      ],
      answer: 3,
      explain: "产品一模一样且按市场价随便卖得掉，花钱打广告纯属增加成本、白给全行业做宣传，所以完全竞争厂商没有打广告的必要！选 D。"
    },

    // ===== 3.6 Short-Run Shut-Down & Supply (5题) =====
    {
      id: "u3-q28",
      topic: "3.6",
      level: 1,
      difficulty: "Lv.1 基础过关",
      source: "老师课件 3.6 Slide 14",
      stemEn: "A perfectly competitive firm finds that at Q* = 7 (where MR = MC), Market Price P = $5, ATC = $6, and AVC = $4. What should the firm do in the SHORT RUN?",
      stemCn: "某完全竞争小厂在 MR=MC（Q*=7）处发现：市场价 P=$5，ATC=$6，AVC=$4。它「短期」应该怎么办？",
      options: [
        "Shut down immediately because it is losing money.",
        "Continue producing 7 units at a $7 loss (because P > AVC covers all variable costs and pays part of fixed costs).",
        "Increase output to 10 units to make a profit.",
        "Raise its price to $6.",
        "Earn an economic profit of $7."
      ],
      answer: 1,
      explain: "课件 3.6 Slide 14 原题！因为 AVC($4) < P($5) < ATC($6)，开门总收入 $35、总成本 $42 亏 $7；但房租固定成本 TFC = ($6−$4)×7 = $14，如果关门要干亏 $14！开门少亏一半 → 短期咬牙继续开！选 B。"
    },
    {
      id: "u3-q29",
      topic: "3.6",
      level: 1,
      difficulty: "Lv.1 基础过关",
      source: "老师课件 3.6 Slide 17–18",
      stemEn: "A firm's market price drops to $3. At MR = MC, Q* = 5, ATC = $7, and AVC = $5 (so TFC = $10). What should the firm do in the SHORT RUN, and what is its minimum possible loss?",
      stemCn: "市场价跌到 $3。在 MR=MC（Q*=5）处，ATC=$7、AVC=$5（TFC=$10）。该企业短期应怎么做？最小亏损是多少？",
      options: [
        "Produce 5 units; loss = $20",
        "Shut down immediately (produce 0 units); loss = $10 (equals TFC)",
        "Produce 5 units; loss = $10",
        "Shut down immediately; loss = $0",
        "Raise price to $7; profit = $0"
      ],
      answer: 1,
      explain: "课件 3.6 Slide 17 原题！P($3) < AVC($5)，连每件材料人工都赚不回来！硬开着门要亏 ($7−$3)×5 = $20，立刻关门停产（Q=0）只亏房租 TFC = $10！选 B。"
    },
    {
      id: "u3-q30",
      topic: "3.6",
      level: 2,
      difficulty: "Lv.2 AP 真题",
      source: "老师课件 3.6 Slide 26",
      stemEn: "In the short run, a perfectly competitive firm's individual SUPPLY curve is identical to:",
      stemCn: "短期内，完全竞争单个企业的「供给曲线」等同于：",
      options: [
        "The entire ATC curve",
        "The portion of the MC curve above minimum ATC",
        "The portion of the MC curve above minimum AVC",
        "The horizontal MR curve",
        "The entire AVC curve"
      ],
      answer: 2,
      explain: "AP 必考定义！只要 P ≥ min AVC，企业就会沿着 MC 曲线（找 P=MC）决定产量；低于 min AVC 直接停产 Q=0 → 短期供给曲线 = 最低 AVC 以上的 MC 曲线！选 C。"
    },
    {
      id: "u3-q31",
      topic: "3.6",
      level: 3,
      difficulty: "Lv.3 5分压轴",
      source: "老师课件 3.6 Slide 29–30 · 5分高频坑",
      stemEn: "A perfectly competitive firm is currently earning an economic profit in the short run. If the government imposes a $500 LUMP-SUM TAX (a fixed cost regardless of output), what happens to the firm's SHORT-RUN profit-maximizing output Q* and its profit?",
      stemCn: "【5 分高频坑】某完全竞争企业短期正在盈利。若政府征收一笔 $500 一次性定额税（Lump-sum Tax，无论产多少都交 $500），短期内它的最优产量 Q* 和利润怎么变？",
      options: [
        "Output Q* decreases; Profit decreases.",
        "Output Q* stays the SAME (because MC does not shift); Profit decreases by $500.",
        "Output Q* increases to recover the tax; Profit stays the same.",
        "Both Q* and Profit stay the same.",
        "The firm raises its market price to pass the tax to buyers."
      ],
      answer: 1,
      explain: "绝杀 AP 高频压轴题！一次性定额税属于【固定成本】→ 只把 ATC 往上推，MC 曲线完全不动 → MR=MC 的交点产量 Q* 保持完全不变！但因为总成本多了 $500，利润直接减少 $500！选 B。"
    },
    {
      id: "u3-q32",
      topic: "3.6",
      level: 3,
      difficulty: "Lv.3 5分压轴",
      source: "老师课件 3.6 Slide 27 & 31",
      stemEn: "Contrast a LUMP-SUM TAX with a $2 PER-UNIT EXCISE TAX on a perfectly competitive firm. How does the $2 PER-UNIT tax affect the firm's MC curve and short-run profit-maximizing output Q*?",
      stemCn: "对比定额税，如果政府对企业征收「每件 $2 的从量税（Per-unit Tax）」，会如何影响它的 MC 曲线和短期最优产量 Q*？",
      options: [
        "MC does not shift; Q* stays unchanged.",
        "MC shifts UPWARD by $2 (a variable cost), causing Q* to DECREASE.",
        "MC shifts downward by $2, causing Q* to increase.",
        "Only AFC shifts upward.",
        "AVC stays unchanged."
      ],
      answer: 1,
      explain: "每造 1 件多交 $2，这是【可变成本】→ MC、AVC、ATC 全部上移 $2 → MC 线变高后与水平 MR 线交点向左移 → 最优产量 Q* 减少！选 B。"
    },

    // ===== 3.7 Long-Run Perfect Competition & Efficiency (4题) =====
    {
      id: "u3-q33",
      topic: "3.7",
      level: 1,
      difficulty: "Lv.1 基础过关",
      source: "老师课件 3.6 Slide 34 · 长期进场",
      stemEn: "Firms in a perfectly competitive industry are currently earning positive economic profits (P > ATC). As the industry moves to LONG-RUN equilibrium, what will happen?",
      stemCn: "完全竞争行业里的企业目前正在赚正经济利润（P > ATC）。在走向「长期均衡」的过程中，会发生什么？",
      options: [
        "Firms exit → market supply shifts left → price rises.",
        "New firms enter → market supply shifts right → market price falls until P = min ATC (zero economic profit).",
        "Market demand shifts left automatically.",
        "Existing firms continue earning positive economic profit forever.",
        "MC curves shift upward to eliminate profit."
      ],
      answer: 1,
      explain: "因为没有准入门槛，看到赚钱大家蜂拥开店（Enter）→ 市场总供给 S 右移 → 市场价格 P 被打下来，直到 P = min ATC（经济利润归 0）！选 B。"
    },
    {
      id: "u3-q34",
      topic: "3.7",
      level: 2,
      difficulty: "Lv.2 AP 真题",
      source: "AP CED PRD-3.A · 长期退场",
      stemEn: "A perfectly competitive apple industry starts in long-run equilibrium, and then consumer demand for apples DECREASES sharply. Compared to the initial equilibrium, what happens to the NUMBER OF FIRMS and each surviving firm's economic profit in the LONG RUN?",
      stemCn: "完全竞争苹果市场原本处于长期均衡，突然消费者需求大跌。到新的「长期均衡」时，市场里果园数量和幸存果园的经济利润会怎样？",
      options: [
        "Number of firms increases; profit is positive.",
        "Number of firms decreases (firms exit due to short-run losses); surviving firms return to ZERO economic profit.",
        "Number of firms stays the same; firms keep making losses forever.",
        "Number of firms decreases; surviving firms make permanent positive profit.",
        "Price permanently stays below minimum ATC."
      ],
      answer: 1,
      explain: "完整推演一遍：需求左移 → 短期价格下跌 → 大家亏钱（P < ATC）→ 熬到长期撑不住的果园退出（Exit，企业数减少）→ 市场供给 S 左移 → 价格回升到 min ATC → 活下来的果园重新回到零经济利润！选 B。"
    },
    {
      id: "u3-q35",
      topic: "3.7",
      level: 2,
      difficulty: "Lv.2 AP 真题",
      source: "AP CED PRD-3.A.2 · 双重效率",
      stemEn: "In LONG-RUN equilibrium, a perfectly competitive firm achieves BOTH productive efficiency and allocative efficiency because:",
      stemCn: "在长期均衡中，完全竞争企业同时实现了「生产效率」和「配置效率」，这是因为：",
      options: [
        "P > MC and P > minimum ATC",
        "P = minimum ATC (productive efficiency) AND P = MC (allocative efficiency)",
        "MR > MC and P = AFC",
        "Economic profit is maximized above zero",
        "The firm operates on the upward-sloping part of LRATC"
      ],
      answer: 1,
      explain: "背住这两个黄金等式：生产效率（成本最低）= `P = min ATC`；配置效率（社会最满意）= `P = MC`！完全竞争长期均衡点 `P = MR = MC = min ATC` 一次全拿满！选 B。"
    },
    {
      id: "u3-q36",
      topic: "3.7",
      level: 3,
      difficulty: "Lv.3 5分压轴",
      source: "AP 真题 · 短期盈利后长期联动",
      stemEn: "A constant-cost perfectly competitive industry is in long-run equilibrium at P = $10. Market demand suddenly INCREASES, raising short-run price to $14. What will be the new LONG-RUN market price and total industry quantity compared to the initial equilibrium?",
      stemCn: "【5 分压轴】一个成本不变的完全竞争行业原本在 P=$10 长期均衡。突然市场需求大增，短期价格涨到 $14。到新的「长期均衡」时，市场价格和行业总产量和最初相比如何？",
      options: [
        "Long-run price stays at $14; industry quantity is higher.",
        "Long-run price returns to $10 (original min ATC); total industry quantity is HIGHER (more firms in the market).",
        "Long-run price falls to $8; industry quantity is unchanged.",
        "Long-run price returns to $10; total industry quantity returns to the original amount.",
        "Long-run price rises above $14."
      ],
      answer: 1,
      explain: "超漂亮的全景推理！短期涨到 $14 赚暴利 → 大批新店涌入 → 市场供给 S 一直向右移，直到价格重新跌回原本的最低 ATC（$10，因为是成本不变行业），此时需求高了、供给也高了 → 价格回到 $10，但行业总产量比最初大得多！选 B。"
    }
  ],

  frqs: [
    {
      id: "u3-frq-1",
      title: "FRQ #1 · Short-Run Cost Table & Cost Curve Shifts",
      subtitle: "综合考查 Topic 3.2：成本表填空（TFC/TVC/MC/AVC/ATC）与固定/可变成本变动判断",
      totalPoints: 6,
      promptEn: "A small bakery's short-run Total Cost (TC) schedule for baking cakes is shown below:",
      promptCn: "一家小面包店烤蛋糕的短期总成本（TC）表如下：",
      tableHtml: `
        <table class="mini-table">
          <thead><tr><th class="num">Quantity (Q)</th><th class="num">0</th><th class="num">1</th><th class="num">2</th><th class="num">3</th><th class="num">4</th></tr></thead>
          <tbody>
            <tr><td><strong>Total Cost (TC)</strong></td><td class="num">$20</td><td class="num">$32</td><td class="num">$42</td><td class="num">$56</td><td class="num">$76</td></tr>
          </tbody>
        </table>
      `,
      parts: [
        {
          label: "(a)",
          points: 1,
          qEn: "What is the bakery's Total Fixed Cost (TFC)? Explain how you found it from the table.",
          qCn: "面包店的总固定成本 TFC 是多少？说明你是怎么从表里看出来的。",
          rubric: "1 分：TFC = $20。因为当产量 Q = 0 时，可变成本 TVC = $0，所以此时的总成本 TC ($20) 全部都是固定成本！"
        },
        {
          label: "(b)",
          points: 2,
          qEn: "Calculate the Marginal Cost (MC) of the 3rd cake, and the Average Variable Cost (AVC) when producing 4 cakes.",
          qCn: "计算第 3 个蛋糕的边际成本 MC，以及生产 4 个蛋糕时的平均可变成本 AVC。",
          rubric: "1 分：第 3 个蛋糕 MC = $56 − $42 = $14。1 分：Q=4 时 TVC = TC − TFC = $76 − $20 = $56，因此 AVC = $56 ÷ 4 = $14。"
        },
        {
          label: "(c)",
          points: 1,
          qEn: "At Q = 4, is ATC currently rising or falling? Explain by comparing MC and ATC at Q = 4.",
          qCn: "在 Q=4 处，ATC 正在上升还是下降？通过比较 Q=4 处的 MC 与 ATC 来解释。",
          rubric: "1 分：ATC 正在上升（Rising）。因为 Q=4 时 MC = $76 − $56 = $20，而 ATC = $76 ÷ 4 = $19。由于 MC ($20) > ATC ($19)，更高的边际成本正在把平均成本往上拉！"
        },
        {
          label: "(d)",
          points: 2,
          qEn: "Suppose the landlord raises monthly rent by $10. State what happens to (i) ATC and (ii) MC.",
          qCn: "假设房东把月租涨了 $10，分别说明 (i) ATC 和 (ii) MC 会如何变化。",
          rubric: "1 分：ATC 上移（Increase）。1 分：MC 完全不变（Unchanged），因为房租是固定成本，不影响多烤 1 个蛋糕的额外成本。"
        }
      ]
    },
    {
      id: "u3-frq-2",
      title: "FRQ #2 · Perfect Competition: Profit, Loss & Shut-Down",
      subtitle: "综合考查 Topic 3.5 & 3.6：按 MR=MC 找产量、算亏赚、判断短期关不关门与定额税影响",
      totalPoints: 6,
      promptEn: "Sunny Farm is a perfectly competitive strawberry grower (price taker). At the current market price of $8 per basket, Sunny Farm maximizes profit (or minimizes loss) at Q* = 50 baskets (where MR = MC). At Q* = 50, ATC = $10 and AVC = $7.",
      promptCn: "阳光农场是完全竞争草莓种植户。当前市场价 $8/篮，按 MR=MC 得出最优产量 Q*=50 篮，此时 ATC=$10、AVC=$7。",
      parts: [
        {
          label: "(a)",
          points: 2,
          qEn: "Calculate Sunny Farm's Total Revenue (TR), Total Cost (TC), and Economic Profit or Loss at Q* = 50.",
          qCn: "计算 Q*=50 时的总收益 TR、总成本 TC 以及经济盈利/亏损额。",
          rubric: "1 分：TR = $8 × 50 = $400，TC = $10 × 50 = $500。1 分：Economic Loss = $400 − $500 = -$100（亏损 $100）。"
        },
        {
          label: "(b)",
          points: 2,
          qEn: "Should Sunny Farm continue to produce 50 baskets or shut down in the SHORT RUN? Explain using numbers (compare the loss of operating vs. shutting down).",
          qCn: "阳光农场短期应该继续产 50 篮还是立刻关门停产？用数字对比解释。",
          rubric: "1 分：短期应继续生产（Continue to produce / Stay open），因为 P ($8) > AVC ($7)。1 分：用数字对比——TFC = (ATC − AVC) × 50 = ($10 − $7) × 50 = $150。如果关门停产会干亏 $150，继续开工只亏 $100（少亏 $50）！"
        },
        {
          label: "(c)",
          points: 2,
          qEn: "If market price drops further to $6 (and minimum AVC is $6.50), what is Sunny Farm's short-run profit-maximizing output, and what will happen to the number of strawberry farms in the LONG RUN?",
          qCn: "如果市场价进一步跌到 $6（低于最低 AVC $6.50），短期最优产量是多少？长期来看草莓农场数量会怎么变？",
          rubric: "1 分：短期最优产量 Q = 0（立刻 Shut Down，因为 P $6 < min AVC $6.50）。1 分：长期来看，由于行业亏损，农场会陆续退出市场（Firms EXIT），市场总供给左移、价格回升直到 P = min ATC。"
        }
      ]
    },
    {
      id: "u3-frq-3",
      title: "FRQ #3 · From Short-Run Profit to Long-Run Equilibrium",
      subtitle: "综合考查 Topic 3.7：市场与单个企业左右联动、长期进场过程与双重效率",
      totalPoints: 5,
      promptEn: "The perfectly competitive market for coffee beans is initially in LONG-RUN equilibrium at a market price of $12 per bag. Suddenly, a viral health study causes market demand for coffee beans to INCREASE sharply.",
      promptCn: "完全竞争咖啡豆市场最初在 $12/袋处处于长期均衡。突然一份爆火的健康报告导致咖啡豆市场需求大增。",
      parts: [
        {
          label: "(a)",
          points: 2,
          qEn: "In the SHORT RUN, what happens to (i) market equilibrium price, (ii) a typical firm's profit-maximizing output, and (iii) the firm's economic profit?",
          qCn: "短期内，(i) 市场均衡价、(ii) 单个农场的最优产量、(iii) 单个农场的经济利润分别怎么变？",
          rubric: "1 分：市场需求右移导致市场价格 P 上升（>$12）。1 分：单店水平线 MR 上移，沿 MC 曲线向右上方移动 → 单店产量增加，且 P > ATC 赚取正经济利润（Positive economic profit）。"
        },
        {
          label: "(b)",
          points: 2,
          qEn: "Explain step-by-step how the market adjusts from the short run to the new LONG-RUN equilibrium (assuming a constant-cost industry).",
          qCn: "一步步解释市场如何从短期自动调节到新的长期均衡（假设为成本不变行业）。",
          rubric: "1 分：短期正利润吸引新农场自由进入市场（Firms ENTER），导致市场总供给曲线向右移动（Supply shifts right）。1 分：供给右移把市场价格压回原来的 $12（min ATC），单店经济利润重新归零（Normal profit）。"
        },
        {
          label: "(c)",
          points: 1,
          qEn: "At the new long-run equilibrium, is the market allocatively efficient? Explain using P and MC.",
          qCn: "在新的长期均衡点，市场具备配置效率吗？用 P 和 MC 说明。",
          rubric: "1 分：具备配置效率（Yes, allocatively efficient），因为在长期均衡点 P = MC（消费者边际收益等于社会边际成本）。"
        }
      ]
    }
  ]
};
