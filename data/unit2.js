window.AP_MICRO_DATA = window.AP_MICRO_DATA || {};

window.AP_MICRO_DATA.unit2 = {
  id: 2,
  code: "Unit 2",
  titleEn: "Supply and Demand",
  titleCn: "供给、需求与市场干预",
  weight: "20%–25% AP Exam Weight",
  topics: [
    {
      id: "2.1",
      titleEn: "Demand",
      titleCn: "需求与需求曲线移动",
      summary: "需求定律三大原因、Slide（沿线移动）vs Shift（整线移动）、5 大需求移动因素、正常品 vs 劣等品、市场需求水平加总。",
      quickCheck: {
        q: "小测：麦当劳突然把巨无霸从 $6 降价到 $3（其他条件不变），这会导致巨无霸的 Demand 曲线向右移动吗？",
        options: ["会，买的人变多所以 Demand 曲线右移", "不会！自身价格变化只引起 Quantity Demanded 增加（沿原曲线向右下滑动 Slide）"],
        answer: 1,
        explain: "绝杀 Unit 2 第一大坑！自身价格变化永远【不移动】曲线，只改变 Quantity Demanded（沿线移动 Slide）。只有 5 大非价格因素才移动 Demand 曲线！"
      },
      concepts: [
        {
          id: "c2-1-1",
          titleEn: "Law of Demand & Three Reasons Why It Slopes Down",
          titleCn: "需求定律与需求曲线向右下方倾斜的 3 大原因",
          intuition: "同一杯奶茶卖 $8 你一周只买 1 杯，卖 $3 你能买 5 杯！为什么越便宜买越多？① 替代效应：奶茶变便宜，你就不买咖啡改买奶茶了；② 收入效应：奶茶降价后你兜里同样 $20 购买力变强了，买得起更多；③ 边际效用递减：第 2、3 杯不如第 1 杯香，只有降价你才愿意多买！",
          defEn: "Demand is the quantities consumers are willing and able to buy at various prices (ceteris paribus). The Law of Demand states an inverse relationship between price and quantity demanded, explained by: (1) Substitution Effect, (2) Income Effect, and (3) Law of Diminishing Marginal Utility.",
          defCn: "记住：Demand 必须同时满足「愿意买（willing）+ 买得起（able）」。市场需求曲线（Market Demand）由所有个人需求曲线在每个价格下的数量「水平相加（horizontal summation）」得到。",
          trap: "5 分辨析（课件 2.1 Slide 10 原题！）：Income Effect（收入效应）不是“你涨工资了”，而是「商品降价让你现有收入的购买力（purchasing power）变强，从而买更多」——它解释的是沿需求曲线移动，不是移动曲线！"
        },
        {
          id: "c2-1-2",
          titleEn: "Change in Qd (Slide) vs. Change in Demand (Shift)",
          titleCn: "需求量变化（Slide）vs. 需求变化（Shift）",
          intuition: "「Slide = 坐滑梯」：只有商品【自身价格】变了，点沿着原来的滑梯上下滑；「Shift = 搬家」：价格没变，但因为口味、收入、人数等外部原因，整条需求曲线向左（减少）或向右（增加）搬家！",
          defEn: "A change in own-price causes a movement ALONG the demand curve (Change in Quantity Demanded). A change in any non-price determinant shifts the ENTIRE demand curve (Increase = Shift Right; Decrease = Shift Left).",
          defCn: "5 大需求移动因素（5 Shifters / Determinants of Demand）：",
          tableHtml: `
            <table class="mini-table">
              <thead><tr><th>Shifter 移动因素</th><th>Right Shift 需求增加 (→)</th><th>Left Shift 需求减少 (←)</th></tr></thead>
              <tbody>
                <tr><td><strong>1. Tastes &amp; Preferences</strong> 口味偏好</td><td>爆火/健康潮流推崇该商品</td><td>负面新闻（如食品安全丑闻）</td></tr>
                <tr><td><strong>2. Number of Consumers</strong> 买家数量</td><td>人口增长 / 新市场开放</td><td>人口外流 / 适龄人口萎缩</td></tr>
                <tr><td><strong>3. Price of Related Goods</strong> 相关品价格</td><td>替代品涨价 / 互补品降价</td><td>替代品降价 / 互补品涨价</td></tr>
                <tr><td><strong>4. Income</strong> 消费者收入</td><td>Normal Good：收入↑<br>Inferior Good：收入↓</td><td>Normal Good：收入↓<br>Inferior Good：收入↑</td></tr>
                <tr><td><strong>5. Future Expectations</strong> 未来预期</td><td>预期下个月涨价 → 现在抢购</td><td>预期下周打折 → 现在观望</td></tr>
              </tbody>
            </table>
          `,
          trap: "画图铁律：Increase 永远是向【右】移（Rightward），Decrease 永远是向【左】移（Leftward），千万别说“上移/下移”，否则到了供给曲线极易搞混！",
          example: "泡面、二手衣属于 Inferior Good（劣等品）：经济衰退大家收入下降时，泡面需求反而向右增加！"
        }
      ]
    },
    {
      id: "2.2",
      titleEn: "Supply",
      titleCn: "供给与供给曲线移动",
      summary: "供给定律与利润动机、Qs（沿线移动）vs Supply（整线移动）、6 大供给移动因素（含生产替代品与未来价格预期）。",
      quickCheck: {
        q: "小测：一家农场既能种玉米也能种小麦。如果玉米市场价暴涨，小麦的「供给曲线」会怎么移动？",
        options: ["小麦供给向右增加", "小麦供给向左减少（农民把地改种更赚钱的玉米了！）"],
        answer: 1,
        explain: "精准拿下 2.2 高频题！玉米和小麦是「生产替代品（substitutes in production）」，玉米更赚钱 → 农民把资源转去种玉米 → 小麦供给向左减少！"
      },
      concepts: [
        {
          id: "c2-2-1",
          titleEn: "Law of Supply & Profit Incentive",
          titleCn: "供给定律与利润驱动",
          intuition: "如果你开了一家柠檬水摊，每杯成本永远只要 $1：卖 $2 时你懒得加班，卖 $10 一杯时你恨不得通宵多榨 500 杯！价格越高，利润越大，商家愿意且能够生产的量就越多 → 供给曲线向右上方倾斜。",
          defEn: "Supply shows quantities sellers are willing and able to produce at various prices. The Law of Supply states a direct (positive) relationship between own-price and quantity supplied, causing movement ALONG an upward-sloping supply curve.",
          defCn: "和需求完全对称：只有商品【自身价格】变化才引起 Quantity Supplied（Qs）沿供给曲线滑动；任何成本、技术、政策等非价格因素变化都会导致整条 Supply 曲线左右移动。"
        },
        {
          id: "c2-2-2",
          titleEn: "The 6 Shifters (Determinants) of Supply",
          titleCn: "6 大供给移动因素（务必分清左右！）",
          intuition: "记住一句万能心法：凡是让老板「做起来更便宜、更容易、更划算」的事 → 供给向【右】增；凡是让老板「成本变贵、变麻烦、或干别的更赚」的事 → 供给向【左】减！",
          defEn: "Changes in input prices, number of sellers, technology, government taxes/subsidies, profitability of related goods in production, and producer expectations shift the entire supply curve.",
          defCn: "6 大 Shifters 完整对照：",
          tableHtml: `
            <table class="mini-table">
              <thead><tr><th>Shifter 因素</th><th>Right Shift 供给增加 (→)</th><th>Left Shift 供给减少 (←)</th></tr></thead>
              <tbody>
                <tr><td><strong>1. Input Prices / Availability</strong> 原料成本</td><td>原料/工资下降</td><td>原料涨价 / 最低工资上升 / 灾害毁原料</td></tr>
                <tr><td><strong>2. Number of Sellers</strong> 卖家数量</td><td>新厂商涌入行业</td><td>大量厂商倒闭退出</td></tr>
                <tr><td><strong>3. Technology</strong> 生产技术</td><td>新技术降本增效</td><td>设备老化/技术受限</td></tr>
                <tr><td><strong>4. Taxes &amp; Subsidies</strong> 政府税收与补贴</td><td>政府发补贴 (Subsidy ↑) 或减税</td><td>政府征消费税 (Excise Tax ↑) 或取消补贴</td></tr>
                <tr><td><strong>5. Profitability of Related Goods</strong> 生产替代品</td><td>另一种能切换生产的商品降价</td><td>另一种能切换生产的商品涨价（转产！）</td></tr>
                <tr><td><strong>6. Future Price Expectations</strong> 未来预期</td><td>预期未来跌价 → 赶紧现在多卖</td><td>预期未来涨价 → <strong>现在囤货减少供给！</strong></td></tr>
              </tbody>
            </table>
          `,
          trap: "最易搞反的第 6 条：预期下个月涨价 → 消费者现在抢购（Demand 右移），但生产者选择囤货等下个月卖高价（Current Supply 左移）！千万别把买家和卖家方向混了！"
        }
      ]
    },
    {
      id: "2.3",
      titleEn: "Price Elasticity of Demand (PED)",
      titleCn: "需求价格弹性与总收益检验",
      summary: "PED 百分比公式与绝对值、4 大决定因素、5 种弹性图形、Total Revenue Test（涨价还是降价更赚钱？）以及「弹性 ≠ 斜率」！",
      quickCheck: {
        q: "小测：救命药（如胰岛素）的需求高度缺乏弹性（Inelastic，PED < 1）。如果药企把价格提高 20%，总收益（Total Revenue）会？",
        options: ["大幅增加（涨价幅度远大于销量跌幅）", "大幅减少（病人都不买了）"],
        answer: 0,
        explain: "Total Revenue Test 秒杀！Inelastic 时 P 和 TR 同向变动：涨价 20%，销量可能只微跌 2%，所以总收益 TR = P × Q 反而大涨！"
      },
      concepts: [
        {
          id: "c2-3-1",
          titleEn: "PED Formula, Categories & 4 Determinants",
          titleCn: "需求价格弹性公式、分类与 4 大决定因素",
          intuition: "PED 衡量的就是「买家对涨价有多敏感」：如果奶茶涨 1 块钱你就立刻换去喝隔壁店（替代品超多），说明你很敏感（Elastic > 1）；如果救命药涨一倍你也咬牙必须买（没替代品、刚需），说明你极度不敏感（Inelastic < 1）。",
          defEn: "Price Elasticity of Demand measures the responsiveness of quantity demanded to a change in own-price. Always drop the negative sign (take absolute value) for PED.",
          defCn: "AP 考纲提醒：永远是「数量变化百分比」除以「价格变化百分比」（千万别算成 ΔQ / ΔP！）：",
          formula: "PED = | %ΔQd / %ΔP |    （带绝对值，永远写正数！）\n• Midpoint Formula（中点公式）：[(Q2−Q1) / ((Q1+Q2)/2)] ÷ [(P2−P1) / ((P1+P2)/2)]\n\n5 档分类：\n• PED = 0  → Perfectly Inelastic（完全无弹性，竖直线，像字母 I！）\n• PED < 1  → Relatively Inelastic（缺乏弹性：救命药、汽油、盐、短期）\n• PED = 1  → Unit Elastic（单位弹性：%ΔQ = %ΔP）\n• PED > 1  → Relatively Elastic（富有弹性：奶茶、奢侈品、替代品多、长期）\n• PED = ∞  → Perfectly Elastic（完全弹性，水平线）",
          trap: "4 大决定因素记法（S-N-P-T）：Substitutes（替代品越多越 Elastic）、Necessity vs Luxury（必需品 Inelastic，奢侈品 Elastic）、Proportion of Income（占收入比重越大越 Elastic，如买车 vs 买盐）、Time（时间越长越容易找替代品 → 越 Elastic）。"
        },
        {
          id: "c2-3-2",
          titleEn: "Total Revenue Test & 'Elasticity is NOT Slope!'",
          titleCn: "总收益检验（TR Test）与「弹性 ≠ 斜率」",
          intuition: "老板想多赚钱（TR = P × Q），该涨价还是打折？看买家敏感度：买家很敏感（Elastic）→ 降价薄利多销赚更多；买家不敏感（Inelastic）→ 涨价稳赚更多！而在一条直线需求曲线上，高价区（上半段）永远 Elastic，低价区（下半段）永远 Inelastic，正中间恰好 Unit Elastic 且总收益达到最高峰！",
          defEn: "Total Revenue (TR = P × Q) moves in the SAME direction as price when demand is inelastic, OPPOSITE direction when elastic, and stays unchanged (maximized) when unit elastic. Along any straight-line downward-sloping demand curve, slope is constant while PED falls from ∞ to 0.",
          defCn: "考场秒杀 Total Revenue Test 表格：",
          tableHtml: `
            <table class="mini-table">
              <thead><tr><th>Demand Elasticity</th><th>若 Price ↑</th><th>若 Price ↓</th><th>记忆口诀</th></tr></thead>
              <tbody>
                <tr><td><strong>Elastic (PED &gt; 1)</strong></td><td>TR ↓</td><td><strong>TR ↑</strong></td><td>反向（打折赚更多）</td></tr>
                <tr><td><strong>Inelastic (PED &lt; 1)</strong></td><td><strong>TR ↑</strong></td><td>TR ↓</td><td>同向（涨价赚更多）</td></tr>
                <tr><td><strong>Unit Elastic (PED = 1)</strong></td><td>TR 不变 (Max)</td><td>TR 不变 (Max)</td><td>中点位置 TR 最大！</td></tr>
              </tbody>
            </table>
          `,
          trap: "AP 必考陷阱（课件 2.3 Slide 29 真题！）：直线需求曲线斜率处处相等，但弹性处处不同！上半段永远 Elastic (>1)，中点 Unit Elastic (=1)，下半段永远 Inelastic (<1)！"
        }
      ]
    },
    {
      id: "2.4",
      titleEn: "Price Elasticity of Supply (PES)",
      titleCn: "供给价格弹性",
      summary: "一句话看懂 PES（卖家扩产反应有多快）、5 种图形与实例、时间与投入品可得性如何决定 PES。",
      quickCheck: {
        q: "小测：米开朗基罗的真迹雕塑（Original Michelangelo sculptures），无论拍卖价格涨到多高，全世界也就那么几件。它的供给弹性属于？",
        options: ["Perfectly Elastic (PES = ∞)", "Perfectly Inelastic (PES = 0，竖直供给线)"],
        answer: 1,
        explain: "课件 2.4 Slide 23 原题秒杀！古董真迹、固定演唱会座位、土地总量无法扩产 → %ΔQs = 0 → Perfectly Inelastic Supply（竖直线，PES = 0）！"
      },
      concepts: [
        {
          id: "c2-4-1",
          titleEn: "PES Formula, Determinants & Real-World Examples",
          titleCn: "供给价格弹性公式、决定因素与典型案例",
          intuition: "一句话看懂 PES：涨价了，老板「能不能立刻把产量拉满」？外卖骑手和小商品工厂说加人就加人（Elastic > 1）；种苹果树要等 5 年、盖大楼要等 3 年（短期 Inelastic < 1）；米开朗基罗原作和体育馆固定座位数根本变不出第 2 个（Perfectly Inelastic = 0）。",
          defEn: "Price Elasticity of Supply measures producers' responsiveness in quantity supplied to a price change: PES = %ΔQs / %ΔP (always positive). Key determinants are input availability/flexibility and TIME horizon.",
          defCn: "核心结论：几乎所有商品在「短期（Short-run）」供给都偏 Inelastic（机器厂房来不及扩建），在「长期（Long-run）」供给更 Elastic（可以建新厂、招新人、换设备）。",
          formula: "PES = %ΔQs / %ΔP  （永远为非负数）\n• PES = 0  → Perfectly Inelastic（竖直线：古董、演唱会座位、土地）\n• PES < 1  → Relatively Inelastic（农产品、石油、房地产、短期产能）\n• PES = 1  → Unit Elastic（过原点的直线供给曲线！）\n• PES > 1  → Relatively Elastic（小商品、网约车、有闲置产能的制造业、长期）\n• PES = ∞  → Perfectly Elastic（水平线：价格稍低就不卖，给定价下要多少有多少）",
          trap: "高阶图形常识：判断直线供给曲线弹性看截距——穿过原点的直线 PES 恒等于 1；与纵轴（P 轴）相交的直线 PES > 1；与横轴（Q 轴）相交的直线 PES < 1。"
        }
      ]
    },
    {
      id: "2.5",
      titleEn: "Other Elasticities (XED & YED)",
      titleCn: "交叉价格弹性与收入弹性",
      summary: "《商品关系鉴定所》：务必保留正负号！用 XED 正负号秒判替代品/互补品，用 YED 正负号秒判正常品/劣等品。",
      quickCheck: {
        q: "小测：打印机涨价 25%，导致墨盒销量暴跌 50%。计算 XED 并判断两者关系：",
        options: ["XED = +2，替代品 (Substitutes)", "XED = -2，互补品 (Complements)"],
        answer: 1,
        explain: "课件 2.5 Slide 5 原题！XED = (-50%) / (+25%) = -2。负号表示一个涨价另一个少买 → 配套使用的互补品（Complements）！"
      },
      concepts: [
        {
          id: "c2-5-1",
          titleEn: "Cross-Price Elasticity (XED) & Income Elasticity (YED)",
          titleCn: "XED 与 YED：正负号决定商品身份！",
          intuition: "做 PED 时要扔掉负号，但做 XED 和 YED 时【正负号就是答案本身】！可口可乐涨价→百事可乐销量涨（同向 + → 替代品）；打印机涨价→墨盒销量跌（反向 - → 互补品）。你发奖金变富了→多买牛排（+ → 正常品）、少吃泡面（- → 劣等品）！",
          defEn: "Cross-Price Elasticity (XED = %ΔQb / %ΔPa) identifies substitutes (>0), complements (<0), or unrelated goods (=0). Income Elasticity (YED = %ΔQ / %ΔIncome) identifies normal goods (>0) and inferior goods (<0).",
          defCn: "一张表彻底锁死 Unit 2 四大弹性符号规则：",
          tableHtml: `
            <table class="mini-table">
              <thead><tr><th>Elasticity</th><th>Formula 公式</th><th>Sign 正负号处理</th><th>Result Meaning 判定结论</th></tr></thead>
              <tbody>
                <tr><td><strong>PED</strong></td><td>|%ΔQd / %ΔP|</td><td><strong>取绝对值</strong></td><td>&gt;1 Elastic · =1 Unit · &lt;1 Inelastic</td></tr>
                <tr><td><strong>PES</strong></td><td>%ΔQs / %ΔP</td><td>天然 ≥ 0</td><td>&gt;1 Elastic · =1 Unit · &lt;1 Inelastic</td></tr>
                <tr><td><strong>XED</strong></td><td>%ΔQ(B) / %ΔP(A)</td><td><strong>保留正负号！</strong></td><td><strong>+ Substitutes 替代品</strong> · <strong>− Complements 互补品</strong> · 0 无关</td></tr>
                <tr><td><strong>YED</strong></td><td>%ΔQ / %ΔIncome</td><td><strong>保留正负号！</strong></td><td><strong>+ Normal 正常品</strong> (&gt;1 奢侈品) · <strong>− Inferior 劣等品</strong></td></tr>
              </tbody>
            </table>
          `,
          trap: "易错提醒：分子永远是「数量变化百分比 %ΔQ」，分母永远是「价格或收入变化百分比 %ΔP / %ΔI」——别把分子分母写反！"
        }
      ]
    },
    {
      id: "2.6",
      titleEn: "Market Equilibrium & CS / PS",
      titleCn: "市场均衡、消费者剩余与生产者剩余",
      summary: "市场出清价（Market-clearing price）、Surplus 与 Shortage 自动修复机制，以及用三角形面积精准计算 CS、PS 与 Total Surplus。",
      quickCheck: {
        q: "小测：你最多愿意花 $500 买一台 PS5，卖家底价 $400，最终你们 $450 成交。你的 Consumer Surplus 和卖家的 Producer Surplus 分别是？",
        options: ["CS = $50，PS = $50，Total Surplus = $100", "CS = $450，PS = $400"],
        answer: 0,
        explain: "课件 2.6 Slide 8 同款！CS = 愿付最高价 − 实付价 = $500 − $450 = $50；PS = 实售价 − 愿卖底价 = $450 − $400 = $50。自由自愿交易让双方都赚到了！"
      },
      concepts: [
        {
          id: "c2-6-1",
          titleEn: "Market Equilibrium, Surplus & Shortage",
          titleCn: "市场均衡与自由市场自动纠偏机制",
          intuition: "均衡价就是「刚好卖完不剩也不缺」的魔法价（Qd = Qs）。如果定太高（P > Pe）货堆成山（Surplus），老板被迫降价清仓，价格自动跌回 Pe；如果定太低（P < Pe）排队抢断货（Shortage），大家竞价抢购、老板趁机涨价，价格自动涨回 Pe！",
          defEn: "Equilibrium occurs where Qd = Qs (market-clearing price). At P > Pe, Qs > Qd creates a SURPLUS pushing price down. At P < Pe, Qd > Qs creates a SHORTAGE pushing price up.",
          defCn: "计算短缺或过剩量：直接用该价格下的水平距离 |Qd − Qs|！"
        },
        {
          id: "c2-6-2",
          titleEn: "Consumer Surplus (CS), Producer Surplus (PS) & Efficiency",
          titleCn: "消费者剩余、生产者剩余与三角形面积公式",
          intuition: "CS 就是买家「捡到便宜的爽感」（心理最高价 − 实际掏的钱）；PS 就是卖家「赚到超额利润的爽感」（实际卖的钱 − 心理底价）。在自由竞争市场均衡点，CS 蓝三角 + PS 绿三角拼成的总面积（Total Surplus）达到最大，社会效率最高、没有一点浪费（DWL = 0）！",
          defEn: "CS = area below the Demand curve and above market price. PS = area above the Supply curve and below market price. Total Economic Surplus = CS + PS, which is maximized at competitive market equilibrium.",
          defCn: "AP 必考面积计算公式（CED 点名高频失分点：别找错三角形底和高！）：",
          formula: "CS = ½ × Base (Qe) × Height (Demand 纵轴截距 − Pe)\nPS = ½ × Base (Qe) × Height (Pe − Supply 纵轴截距)\nTotal Surplus = CS + PS",
          trap: "极端弹性压轴坑（课件 2.7 Slide 55–56 真题！）：\n• 如果需求是水平线（Perfectly Elastic）→ 买家心理价等于市场价 → CS 永远 = 0！\n• 如果供给是水平线（Perfectly Elastic）→ 卖家底价等于市场价 → PS 永远 = 0！"
        }
      ]
    },
    {
      id: "2.7",
      titleEn: "Changes in Equilibrium & Double Shifts",
      titleCn: "均衡变动与双曲线同时移动",
      summary: "3 步画图分析法、单边移动不连锁原则、以及「薛定谔的价格与数量」——双移动（Double Shifts）必杀口诀！",
      quickCheck: {
        q: "小测：大夏天大家疯狂想喝冰奶茶（Demand 右移），同时街上新开了 10 家奶茶店（Supply 右移）。最终奶茶的均衡价格 P 和数量 Q 会怎样？",
        options: ["P 上涨，Q 增加", "Q 确定增加，P 不确定（Indeterminate / Ambiguous）"],
        answer: 1,
        explain: "记住老师金句口诀「同向看数量，反向看价格」！D 和 S 同时右移（同向）→ 数量 Q 铁定大增，但 D 右移拉高 P、S 右移压低 P，谁幅度大不知道 → P Indeterminate！"
      },
      concepts: [
        {
          id: "c2-7-1",
          titleEn: "Single Shifts & The 'No Chain Reaction' Rule",
          titleCn: "单边移动 3 步法与「绝不连锁移另一条线」铁律",
          intuition: "苹果突然爆火（Demand 右移），均衡价从 $5 涨到 $8，果农确实多卖了苹果——但这是果农沿着【原来的供给曲线】往上滑（Qs 增加），供给曲线本身根本没搬家！记住：一条线移动，永远只导致另一条线「沿线滑动」，绝不会自动引起另一条线移动！",
          defEn: "A shift in Demand NEVER shifts Supply (it only changes Qs along Supply), and a shift in Supply NEVER shifts Demand (it only changes Qd along Demand).",
          defCn: "4 种单边移动结果速查：D↑ → P↑ Q↑；D↓ → P↓ Q↓；S↑ → P↓ Q↑；S↓ → P↑ Q↓。"
        },
        {
          id: "c2-7-2",
          titleEn: "Double Shifts Rule (Simultaneous Shifts)",
          titleCn: "双曲线同时移动：同向看数量，反向看价格！",
          intuition: "两件事同时发生时，把它们拆成两步分别写下 P 和 Q 的箭头：两个箭头指向同一边 → 确定！两个箭头打架（一上一下）→ 不确定（Indeterminate / Ambiguous）！",
          defEn: "Whenever BOTH supply and demand shift simultaneously, EITHER equilibrium price OR equilibrium quantity will be indeterminate (ambiguous), depending on the relative magnitudes of the two shifts.",
          defCn: "4 种双移动全表（考前 5 秒必背）：",
          tableHtml: `
            <table class="mini-table">
              <thead><tr><th>Double Shift 组合</th><th>Equilibrium Price (P)</th><th>Equilibrium Quantity (Q)</th><th>记忆口诀</th></tr></thead>
              <tbody>
                <tr><td><strong>D ↑ 且 S ↑</strong>（同向增）</td><td><strong>Indeterminate 不确定</strong></td><td><strong>↑ 确定增加</strong></td><td>同向看数量</td></tr>
                <tr><td><strong>D ↓ 且 S ↓</strong>（同向减）</td><td><strong>Indeterminate 不确定</strong></td><td><strong>↓ 确定减少</strong></td><td>同向看数量</td></tr>
                <tr><td><strong>D ↑ 且 S ↓</strong>（买爆缺货）</td><td><strong>↑ 确定上涨</strong></td><td><strong>Indeterminate 不确定</strong></td><td>反向看价格</td></tr>
                <tr><td><strong>D ↓ 且 S ↑</strong>（滞销扩产）</td><td><strong>↓ 确定下跌</strong></td><td><strong>Indeterminate 不确定</strong></td><td>反向看价格</td></tr>
              </tbody>
            </table>
          `,
          trap: "只有题目额外告诉你「Demand shift is larger than Supply shift」时，原本不确定的变量才能按幅度大的那条线决定方向！"
        }
      ]
    },
    {
      id: "2.8",
      titleEn: "Government Intervention (Controls, Taxes & Subsidies)",
      titleCn: "政府干预：限价、消费税、税负归宿与补贴",
      summary: "Binding Price Ceiling/Floor 方向铁律、Deadweight Loss 计算、从量税（Excise Tax）图解，以及「谁更缺乏弹性谁交更多税」的 Tax Incidence 铁律！",
      quickCheck: {
        q: "小测：汽油均衡价是 $4，政府立法规定的「最低限价（Price Floor）」是 $3。这会产生过剩（Surplus）吗？",
        options: ["会产生大量过剩", "不会！低于均衡的 Price Floor 是无效的（Non-binding），市场照常在 $4 均衡"],
        answer: 1,
        explain: "抓住了 AP 最爱考的反直觉文字坑！Floor（地板）要挡住价格掉下来，必须设在均衡【上方】才有效；Ceiling（天花板）要压住价格涨上去，必须设在均衡【下方】才有效！"
      },
      concepts: [
        {
          id: "c2-8-1",
          titleEn: "Price Ceilings, Price Floors & Deadweight Loss (DWL)",
          titleCn: "价格上限、价格下限与无谓损失（DWL）",
          intuition: "把均衡点想象成一个站在房间中间的人：想压低身高，天花板（Ceiling）必须压在头顶【下面】才管用（结果大家抢破头 → Shortage 短缺 + 黑市）；想托高身高，地板（Floor）必须垫在脚底【上面】才管用（结果东西卖不出去 → Surplus 过剩）。只要强行偏离自由均衡，就会有一批原本双方都愿做的交易做不成了，这块白白蒸发的社会福利就是 Deadweight Loss（无谓损失）！",
          defEn: "A binding Price Ceiling is set BELOW equilibrium (causes a shortage and black markets). A binding Price Floor is set ABOVE equilibrium (causes a surplus). Both reduce quantity traded below Qe, creating Deadweight Loss (lost CS and PS = allocative inefficiency).",
          defCn: "反直觉位置速记：有效 Ceiling 在下面（Below Pe → Shortage）；有效 Floor 在上面（Above Pe → Surplus）；放反了就是 Non-binding（对市场零影响）！",
          trap: "注意：有了 Binding Price Ceiling 时，虽然成交价变低了，但成交量萎缩到 Qs（短边决定成交量！），市场出现 DWL = ½ × (P_demand − P_ceiling) × (Qe − Qs)。"
        },
        {
          id: "c2-8-2",
          titleEn: "Excise Taxes, Tax Revenue & Tax Incidence",
          titleCn: "从量消费税、政府税收与「谁真正买单」铁律",
          intuition: "政府对每包香烟收 $2 消费税，名义上是向烟厂收的，但烟厂不会自己扛下全部 $2——它会把一部分涨价转嫁给烟民！到底谁扛得更多？答案就一句话：「谁更离不开这东西（More Inelastic），谁就被宰得越狠、扛越多税！」烟民上瘾离不开香烟（需求高度缺乏弹性），所以绝大部分税其实都转嫁给了烟民！",
          defEn: "A per-unit excise tax shifts Supply vertically upward by the tax amount (creating a tax wedge). Regardless of who legally writes the check, buyers pay higher Pc, sellers receive lower Pp (Pc − Pp = Tax), quantity falls to Qt, Tax Revenue = Tax × Qt, and DWL = ½ × Tax × (Qe − Qt).",
          defCn: "AP 5 分必背从量税公式与税负归宿铁律：",
          formula: "• 每单位税额 Tax = Pc − Pp（税后买家付价 − 卖家实收价）\n• 政府总税收 Tax Revenue = Tax × Qt（中间矩形面积）\n• 消费者承担税负 = (Pc − Pe) × Qt；生产者承担税负 = (Pe − Pp) × Qt\n• 无谓损失 DWL = ½ × Tax × (Qe − Qt)（右侧三角形面积）\n\n【Tax Incidence 税负归宿铁律】：\n  More Inelastic = Pays MORE Tax!（谁更缺乏弹性，谁扛更多税！）\n  • 需求完全无弹性 (PED=0) → 100% 消费者承担，且 DWL = 0！\n  • 需求完全弹性 (PED=∞)   → 100% 生产者承担！",
          trap: "2026 CED 补充（POL-1.A.4）：不仅税收和限价会产生 DWL，对本来已经有效率的完全竞争市场发【补贴（Subsidy）】导致产量超过 Qe（过度生产，MC > MB）同样会产生 DWL！"
        }
      ]
    },
    {
      id: "2.9",
      titleEn: "International Trade, Tariffs & Quotas",
      titleCn: "国际贸易、世界价格、关税与进口配额",
      summary: "开放进口如何做大社会总蛋糕（Total Surplus 增加）、关税（Tariff）如何产生关税矩形与左右两个 DWL 小三角、关税 vs 配额的核心区别。",
      quickCheck: {
        q: "小测：某国开放进口后，国内价格降到了更低的世界价格 Pw。随后政府加征关税（Tariff），国内的「生产者剩余 PS」和「消费者剩余 CS」分别怎么变？",
        options: ["PS 增加，CS 减少（且产生两个 DWL 三角）", "PS 减少，CS 增加"],
        answer: 0,
        explain: "完全掌握！关税把国内价格从 Pw 抬高到 Pw + Tariff → 本国厂家能卖更高价、产量增加（PS ↑），本国消费者买贵了、买少了（CS ↓），政府拿到关税矩形，同时出现左右两个 DWL 损失三角！"
      },
      concepts: [
        {
          id: "c2-9-1",
          titleEn: "Opening to Trade at World Price (Pw)",
          titleCn: "世界价格 Pw 与开放进口的福利变化",
          intuition: "假如国内自己种咖啡豆均衡价要 $10，但国际市场只要 $4（Pw < P_domestic）。一旦开放自由贸易，大家全按 $4 买咖啡！本国咖啡农确实亏了（PS 变小），但全体消费者捡了天大便宜（CS 暴增的面积远大于 PS 减少的面积），整个国家的总福利（Total Surplus）净增加一大块三角！",
          defEn: "When World Price (Pw) is BELOW domestic equilibrium price, the country IMPORTS (Imports = Qd − Qs at Pw). Consumer Surplus increases, Producer Surplus decreases, and Total Economic Surplus INCREASES.",
          defCn: "反过来，若 Pw > 国内均衡价，本国成为出口国（Exports = Qs − Qd），PS 大增、CS 减少，Total Surplus 依然净增加！"
        },
        {
          id: "c2-9-2",
          titleEn: "Tariffs vs. Import Quotas (Area Calculations!)",
          titleCn: "关税与进口配额（AP 面积计算压轴必考）",
          intuition: "政府为了保护本国厂家，对每件进口货加收 $2 关税（Tariff），结果进口价从 Pw 抬高到 Pw + $2：本国厂商开心扩产（Qs 变大），消费者吃亏少买（Qd 变小），进口量大幅缩水；政府赚走中间那块长方形关税钱，而左右两侧各掉出一块「无谓损失小三角」——左边是因为让低效率本国厂商多造货浪费了成本，右边是因为高价吓跑了本来愿意买的消费者！",
          defEn: "A tariff raises the domestic price from Pw to Pt (= Pw + Tariff): domestic Qs rises, domestic Qd falls, imports shrink, PS rises, CS falls, Government gains Tariff Revenue = Tariff × New Imports, and society suffers TWO Deadweight Loss triangles.",
          defCn: "关税 vs 配额核心面积公式：",
          formula: "• 开放无税进口量 = Qd(Pw) − Qs(Pw)\n• 加关税后新进口量 = Qd(Pt) − Qs(Pt)\n• 政府关税收入 = Tariff × 新进口量  （中间矩形！）\n• 总无谓损失 DWL = 左三角 [½ × Tariff × ΔQs] + 右三角 [½ × Tariff × ΔQd]",
          trap: "Tariff vs. Import Quota 核心区别：两者都能抬高国内价格、增加国内产量和 PS、减少 CS 和进口量、制造 DWL；最大区别是 **Tariff 为本国政府带来关税收入**，而普通 **Import Quota（进口配额）不产生政府税收**（这块矩形利润通常被拿到配额许可证的进口商赚走了）！"
        }
      ]
    }
  ],

  flashcards: [
    { id: "u2-fc-1", topic: "2.1", term: "Law of Demand", cn: "需求定律", defEn: "Inverse relationship between own-price and quantity demanded, ceteris paribus (explained by substitution effect, income effect, and diminishing MU).", tip: "自身价格变化只引起沿线滑动（Slide），不移动需求曲线！" },
    { id: "u2-fc-2", topic: "2.1", term: "Substitution Effect", cn: "替代效应", defEn: "When a good's price rises, consumers switch away from it toward relatively cheaper substitute goods.", tip: "解释需求曲线向下倾斜的第一大原因" },
    { id: "u2-fc-3", topic: "2.1", term: "Income Effect", cn: "收入效应", defEn: "When a good's price falls, the purchasing power of consumers' existing income increases, allowing them to buy more.", tip: "注意：不是名义工资上涨，而是降价带来的购买力上升！" },
    { id: "u2-fc-4", topic: "2.1", term: "5 Shifters of Demand", cn: "五大需求移动因素", defEn: "Tastes/Preferences, Number of Buyers, Prices of Related Goods, Income, and Future Expectations.", tip: "增加永远向右移（Right），减少永远向左移（Left）" },
    { id: "u2-fc-5", topic: "2.1", term: "Normal vs. Inferior Good", cn: "正常品 vs 劣等品", defEn: "Normal good: income ↑ → demand ↑ (YED > 0). Inferior good: income ↑ → demand ↓ (YED < 0).", tip: "劣等品举例：泡面、二手车、廉价公交" },
    { id: "u2-fc-6", topic: "2.1", term: "Substitutes vs. Complements", cn: "替代品 vs 互补品", defEn: "Substitutes: P(A) ↑ → D(B) ↑ (XED > 0). Complements: P(A) ↑ → D(B) ↓ (XED < 0).", tip: "可乐和百事是替代品；打印机和墨盒是互补品" },
    { id: "u2-fc-7", topic: "2.1", term: "Market Demand Curve", cn: "市场需求曲线", defEn: "Derived by horizontally summing the quantities demanded by all individual consumers at each price.", tip: "水平相加数量 Q，价格 P 保持不变！" },
    { id: "u2-fc-8", topic: "2.2", term: "Law of Supply", cn: "供给定律", defEn: "Direct (positive) relationship between own-price and quantity supplied because higher prices create greater profit incentives.", tip: "自身价格变化只改变 Qs（沿线滑动），不移 Supply 曲线" },
    { id: "u2-fc-9", topic: "2.2", term: "6 Shifters of Supply", cn: "六大供给移动因素", defEn: "Input prices/availability, Number of sellers, Technology, Taxes/Subsidies, Profitability of related goods, and Future price expectations.", tip: "预期未来涨价 → 厂商现在囤货 → 当前供给向左减少！" },
    { id: "u2-fc-10", topic: "2.2", term: "Subsidy", cn: "政府补贴", defEn: "A government payment to producers/consumers that lowers production costs and shifts Supply to the RIGHT.", tip: "补贴虽增加产量，但在原本有效率的市场里过度生产也会造成 DWL" },
    { id: "u2-fc-11", topic: "2.3", term: "Price Elasticity of Demand (PED)", cn: "需求价格弹性", defEn: "PED = |%ΔQd / %ΔP|. Measures buyers' responsiveness to own-price changes (always drop the negative sign).", tip: "切忌算成 ΔQ / ΔP！一定要用百分比变化！" },
    { id: "u2-fc-12", topic: "2.3", term: "Elastic vs. Inelastic Demand", cn: "富有弹性 vs 缺乏弹性", defEn: "Elastic: PED > 1 (sensitive, many substitutes, luxury, long-run). Inelastic: PED < 1 (insensitive, few substitutes, necessity, short-run).", tip: "Perfectly Inelastic (0) 是竖直线（像 I）；Perfectly Elastic (∞) 是水平线" },
    { id: "u2-fc-13", topic: "2.3", term: "Total Revenue Test", cn: "总收益检验法", defEn: "Inelastic: P and TR move SAME direction. Elastic: P and TR move OPPOSITE direction. Unit Elastic: TR unchanged & maximized.", tip: "记：缺乏弹性涨价赚更多，富有弹性降价赚更多！" },
    { id: "u2-fc-14", topic: "2.3", term: "Elasticity Along a Linear Demand Curve", cn: "直线需求曲线上的弹性变化", defEn: "Elasticity is NOT slope! On a linear demand curve: upper half is Elastic (>1), midpoint is Unit Elastic (=1, max TR), lower half is Inelastic (<1).", tip: "AP 高频必考！别把恒定斜率误当成恒定弹性" },
    { id: "u2-fc-15", topic: "2.4", term: "Price Elasticity of Supply (PES)", cn: "供给价格弹性", defEn: "PES = %ΔQs / %ΔP. Measures how quickly producers can adjust output when price changes.", tip: "短期偏 Inelastic，长期更 Elastic；古董真迹/固定座位 = 0（竖直线）" },
    { id: "u2-fc-16", topic: "2.5", term: "Cross-Price Elasticity (XED)", cn: "交叉价格弹性", defEn: "XED = %ΔQ(Good B) / %ΔP(Good A). KEEP THE SIGN! Positive = Substitutes; Negative = Complements; Zero = Unrelated.", tip: "记住保留正负号，正替负补！" },
    { id: "u2-fc-17", topic: "2.5", term: "Income Elasticity (YED)", cn: "收入弹性", defEn: "YED = %ΔQ / %ΔIncome. KEEP THE SIGN! Positive = Normal good (>1 luxury); Negative = Inferior good.", tip: "正正常，负劣等！" },
    { id: "u2-fc-18", topic: "2.6", term: "Market Equilibrium", cn: "市场均衡", defEn: "The market-clearing price where Qd = Qs, with no shortage or surplus, maximizing Total Economic Surplus.", tip: "自由市场下，过剩逼价跌，短缺推价涨，自动回到均衡" },
    { id: "u2-fc-19", topic: "2.6", term: "Consumer Surplus (CS)", cn: "消费者剩余", defEn: "Willingness to pay minus actual price paid; area below Demand curve and above market price.", tip: "三角形面积 = ½ × Q × (D截距 − P)" },
    { id: "u2-fc-20", topic: "2.6", term: "Producer Surplus (PS)", cn: "生产者剩余", defEn: "Actual price received minus minimum willingness to sell; area above Supply curve and below market price.", tip: "三角形面积 = ½ × Q × (P − S截距)" },
    { id: "u2-fc-21", topic: "2.7", term: "Surplus vs. Shortage", cn: "过剩 vs 短缺", defEn: "Surplus (P > Pe): Qs > Qd. Shortage (P < Pe): Qd > Qs. Size equals horizontal gap |Qd − Qs|.", tip: "Shortage 是价格偏低造成的短期现象，不等同于永恒的 Scarcity！" },
    { id: "u2-fc-22", topic: "2.7", term: "Double Shifts Rule", cn: "双曲线同时移动法则", defEn: "When both Demand and Supply shift simultaneously, either equilibrium P or Q is indeterminate (ambiguous).", tip: "口诀：同向看数量（P不确定），反向看价格（Q不确定）！" },
    { id: "u2-fc-23", topic: "2.8", term: "Binding Price Ceiling", cn: "有效价格上限", defEn: "Maximum legal price set BELOW equilibrium; prevents price from rising to Pe, causing a persistent SHORTAGE and black markets.", tip: "高于均衡的 Price Ceiling 是无效的（Non-binding）！" },
    { id: "u2-fc-24", topic: "2.8", term: "Binding Price Floor", cn: "有效价格下限", defEn: "Minimum legal price set ABOVE equilibrium (e.g., minimum wage); causes a persistent SURPLUS.", tip: "低于均衡的 Price Floor 是无效的（Non-binding）！" },
    { id: "u2-fc-25", topic: "2.8", term: "Deadweight Loss (DWL)", cn: "无谓损失", defEn: "The lost consumer and producer surplus resulting from underproduction or overproduction away from efficient Qe.", tip: "公式：½ × 价差(或税额) × (Qe − 实际成交量)" },
    { id: "u2-fc-26", topic: "2.8", term: "Per-Unit Excise Tax", cn: "从量消费税", defEn: "A fixed dollar tax per unit sold; shifts Supply vertically up by the tax, raising Pc, lowering Pp, shrinking Qt, and creating DWL.", tip: "税收收入 = Tax × Qt（矩形）；无论向谁征，买卖双方共同分担" },
    { id: "u2-fc-27", topic: "2.8", term: "Tax Incidence", cn: "税负归宿", defEn: "Distribution of tax burden between buyers and sellers, determined by relative elasticities — NOT by who writes the check.", tip: "铁律：谁更缺乏弹性（More Inelastic），谁承担更多税负！" },
    { id: "u2-fc-28", topic: "2.9", term: "World Price (Pw) & Imports", cn: "世界价格与进口", defEn: "If Pw < domestic Pe, the country imports (Qd − Qs); CS rises, PS falls, and Total Surplus increases.", tip: "开放自由贸易总是让国家总福利（Total Surplus）变大！" },
    { id: "u2-fc-29", topic: "2.9", term: "Tariff", cn: "进口关税", defEn: "A tax on imported goods that raises domestic price to Pw + Tariff, increases domestic Qs & PS, lowers Qd & CS, raises government revenue, and creates two DWL triangles.", tip: "关税收入 = Tariff × (新Qd − 新Qs)，中间那块矩形！" },
    { id: "u2-fc-30", topic: "2.9", term: "Import Quota", cn: "进口配额", defEn: "A legal limit on the quantity of a good that can be imported; raises domestic price and creates DWL like a tariff, but typically generates NO government tax revenue.", tip: "CED 说明不要求画配额图，但必考配额对价格、产量与政府收入的影响！" }
  ],

  questions: [
    // ===== 2.1 Demand (5题) =====
    {
      id: "u2-q1",
      topic: "2.1",
      level: 1,
      difficulty: "Lv.1 基础过关",
      source: "老师课件 2.1 Slide 9",
      stemEn: "Which of the following best describes the Law of Demand?",
      stemCn: "以下哪项最准确地描述了需求定律（Law of Demand）？",
      options: [
        "The price of a good increases when the demand for the good increases.",
        "The price of a good decreases when the supply of the good decreases.",
        "When the price of a good increases, its demand decreases.",
        "When the price of a good decreases, its quantity demanded increases (ceteris paribus).",
        "When consumer income increases, quantity demanded decreases."
      ],
      answer: 3,
      explain: "千万抓精准用词！自身价格下降导致的是「Quantity Demanded（需求量）」增加，而不是整条「Demand（需求）」变动（C 错在把 Qd 写成了 demand）。选 D！"
    },
    {
      id: "u2-q2",
      topic: "2.1",
      level: 1,
      difficulty: "Lv.1 基础过关",
      source: "老师课件 2.1 Slide 31",
      stemEn: "Which of the following will cause the DEMAND curve for milk (a normal good) to shift to the LEFT (decrease)?",
      stemCn: "以下哪项会导致牛奶（正常品）的「需求曲线」向左移动（需求减少）？",
      options: [
        "An increase in the price of a substitute (e.g., oat milk)",
        "A decrease in consumer income",
        "A decrease in the price of milk",
        "An increase in the price of milk",
        "A decrease in the price of cereal (a complementary good)"
      ],
      answer: 1,
      explain: "牛奶是正常品（Normal Good），消费者收入下降会导致需求曲线向左减少（B）。注意 C/D 是牛奶自身价格变化，只引起沿线滑动（Qd 变化），不移需求曲线；A 和 E 都会让牛奶需求向右增加！"
    },
    {
      id: "u2-q3",
      topic: "2.1",
      level: 1,
      difficulty: "Lv.1 基础过关",
      source: "老师课件 2.1 Slide 32",
      stemEn: "Which of the following will cause the QUANTITY DEMANDED of milk to decrease (a movement UP and LEFT along the demand curve)?",
      stemCn: "以下哪项会导致牛奶的「需求量（Quantity Demanded）」减少（沿原曲线向左上滑动）？",
      options: [
        "An increase in the price of a substitute",
        "A decrease in consumer income",
        "A decrease in the price of milk",
        "An increase in the price of milk",
        "A decrease in the price of a complementary good"
      ],
      answer: 3,
      explain: "只有「商品自身价格」上涨才会引起 Quantity Demanded 沿原需求曲线向左上减少！选 D。"
    },
    {
      id: "u2-q4",
      topic: "2.1",
      level: 2,
      difficulty: "Lv.2 AP 真题",
      source: "老师课件 2.1 Slide 10 · AP 真题",
      stemEn: "Which of the following correctly describes the INCOME EFFECT associated with the law of demand?",
      stemCn: "以下哪项正确描述了与需求定律相关的「收入效应（Income Effect）」？",
      options: [
        "If consumer income increases, there will be an upward movement along the demand curve for a normal good.",
        "If consumer income increases, the demand curve will shift right for an inferior good.",
        "If the price of a good increases, consumers switch to cheaper substitutes.",
        "If the price of a good decreases, demand increases for its complement.",
        "If the price of a normal good decreases, the purchasing power of a consumer's income increases, so consumers are willing and able to buy more."
      ],
      answer: 4,
      explain: "超级经典辨析！Income Effect 指的是「价格下降 → 同样的钱购买力（purchasing power）变大 → 买得起更多」，解释为什么需求曲线向右下方倾斜！C 是替代效应，选 E。"
    },
    {
      id: "u2-q5",
      topic: "2.1",
      level: 2,
      difficulty: "Lv.2 AP 真题",
      source: "老师课件 2.1 Slide 33 · 市场需求加总",
      stemEn: "Suppose a market has only two consumers: Mary demands 4 burgers at $6, and Mark demands 2 burgers at $6. Which point MUST lie on the Market Demand curve?",
      stemCn: "假设市场只有两位消费者：价格 $6 时 Mary 买 4 个汉堡，Mark 买 2 个汉堡。以下哪个点一定在「市场需求曲线」上？",
      options: [
        "Price = $12, Quantity = 6",
        "Price = $6, Quantity = 6",
        "Price = $6, Quantity = 3",
        "Price = $12, Quantity = 3",
        "Price = $3, Quantity = 6"
      ],
      answer: 1,
      explain: "市场需求曲线是「水平相加（horizontal summation）」：价格保持 $6 不变，把所有消费者的数量相加（4 + 2 = 6）！千万别把价格也加起来变成 $12。选 B！"
    },

    // ===== 2.2 Supply (4题) =====
    {
      id: "u2-q6",
      topic: "2.2",
      level: 1,
      difficulty: "Lv.1 基础过关",
      source: "老师课件 2.2 Slide 24",
      stemEn: "Which of the following will cause the QUANTITY SUPPLIED of milk to decrease?",
      stemCn: "以下哪项会导致牛奶的「供给量（Quantity Supplied）」减少？",
      options: [
        "A decrease in the price of a key input (cow feed)",
        "A decrease in the number of dairy farmers",
        "A decrease in the price of milk",
        "An increase in the price of milk",
        "A government subsidy for milk producers"
      ],
      answer: 2,
      explain: "审题抓关键词「Quantity Supplied」！只有牛奶自身价格下降（C）才会引起 Qs 沿供给曲线左下减少；A/B/E 移动的是整条供给曲线（Supply）。选 C。"
    },
    {
      id: "u2-q7",
      topic: "2.2",
      level: 2,
      difficulty: "Lv.2 AP 真题",
      source: "老师课件 2.2 Slide 12 & 13",
      stemEn: "Farmers can use the same farmland to grow either corn or wheat. If the market price of corn rises sharply (making corn much more profitable), what happens to the SUPPLY of wheat?",
      stemCn: "农民可以用同一片地种玉米或小麦。如果玉米市场价大涨（种玉米暴利），「小麦的供给」会如何变化？",
      options: [
        "The supply of wheat increases (shifts right).",
        "The supply of wheat decreases (shifts left).",
        "The quantity supplied of wheat increases along the curve.",
        "The demand for wheat shifts right immediately.",
        "The supply of wheat remains unchanged."
      ],
      answer: 1,
      explain: "玉米和小麦是「生产替代品（substitutes in production）」。玉米更赚钱 → 农民把耕地从小麦转去种玉米 → 小麦供给向左减少！选 B。"
    },
    {
      id: "u2-q8",
      topic: "2.2",
      level: 2,
      difficulty: "Lv.2 AP 真题",
      source: "老师课件 2.2 Slide 20",
      stemEn: "If oil producers strongly expect the price of crude oil to DOUBLE next month, how will this expectation affect the CURRENT supply of crude oil today?",
      stemCn: "如果石油生产商强烈预期下个月油价会翻倍，这会如何影响「今天（当前）」的石油供给？",
      options: [
        "Current supply increases (shifts right) today.",
        "Current supply decreases (shifts left) today as producers hold back inventory to sell at higher prices later.",
        "Current supply does not change; only quantity supplied increases.",
        "Current demand decreases immediately.",
        "Both current supply and current demand shift left."
      ],
      answer: 1,
      explain: "高频反直觉考点！厂商预期下个月卖得更贵 → 今天故意少卖、囤货留到下个月赚大钱 → 当前供给曲线向左减少！选 B。"
    },
    {
      id: "u2-q9",
      topic: "2.2",
      level: 1,
      difficulty: "Lv.1 基础过关",
      source: "老师课件 2.2 Slide 10 & 21",
      stemEn: "A new bun-baking technology cuts hamburger production time in half, AND the government grants a per-unit subsidy to burger producers. Both changes will:",
      stemCn: "新型烤面包技术把汉堡制作时间减半，同时政府给汉堡商家发放单位补贴。这两项变化都会使汉堡的：",
      options: [
        "Supply curve shift to the left",
        "Supply curve shift to the right",
        "Demand curve shift to the right",
        "Quantity supplied decrease along the curve",
        "Equilibrium price rise"
      ],
      answer: 1,
      explain: "技术进步与政府补贴都降低了企业单位生产成本 → 供给增加，整条 Supply 曲线向右移动！选 B。"
    },

    // ===== 2.3 PED (5题) =====
    {
      id: "u2-q10",
      topic: "2.3",
      level: 1,
      difficulty: "Lv.1 基础过关",
      source: "老师课件 2.3 Slide 7 & 19",
      stemEn: "When the price of hats increases by 10%, the quantity demanded of hats decreases by 50%. What is the price elasticity of demand (PED), and is demand elastic or inelastic?",
      stemCn: "当帽子价格上涨 10% 时，帽子需求量下降 50%。PED 是多少？属于哪种弹性？",
      options: [
        "PED = 0.2; Inelastic",
        "PED = 5; Elastic",
        "PED = 0.5; Inelastic",
        "PED = 40; Elastic",
        "PED = 1; Unit Elastic"
      ],
      answer: 1,
      explain: "PED = |%ΔQd / %ΔP| = |-50% / +10%| = 5。因为 5 > 1，需求富有弹性（Elastic）！选 B。"
    },
    {
      id: "u2-q11",
      topic: "2.3",
      level: 2,
      difficulty: "Lv.2 AP 真题",
      source: "老师课件 2.3 Slide 21 & 23 · Total Revenue Test",
      stemEn: "A concert venue lowers ticket prices from $10 to $5, and ticket sales rise from 100 to 225 tickets. Using the Total Revenue Test, demand in this price range is:",
      stemCn: "演唱会门票从 $10 降价到 $5，销量从 100 张涨到 225 张。用总收益检验法判断此区间的需求弹性：",
      options: [
        "Elastic, because total revenue increased from $1,000 to $1,125 when price fell",
        "Inelastic, because total revenue fell when price fell",
        "Unit elastic, because total revenue stayed constant",
        "Perfectly inelastic",
        "Indeterminate without knowing supply"
      ],
      answer: 0,
      explain: "降价前 TR = $10 × 100 = $1,000；降价后 TR = $5 × 225 = $1,125。价格下降而总收益上升（P 与 TR 反向变动）→ 需求富有弹性（Elastic）！选 A。"
    },
    {
      id: "u2-q12",
      topic: "2.3",
      level: 2,
      difficulty: "Lv.2 AP 真题",
      source: "老师课件 2.3 Slide 29 · AP 真题",
      stemEn: "Three points (1, 2, 3 from top-left to bottom-right) lie along a downward-sloping LINEAR demand curve. If the price elasticity of demand at Point 2 equals 1 (unit elastic), what MUST be true about Point 1 and Point 3?",
      stemCn: "一条向右下方倾斜的「直线」需求曲线上从左上到右下依次有 1、2、3 三个点。若中点 2 处的 PED = 1，关于点 1 和点 3 必然正确的是？",
      options: [
        "Point 1 is inelastic (<1) and Point 3 is elastic (>1).",
        "All three points have PED = 1 because the slope is constant.",
        "Point 1 is elastic (>1) and Point 3 is inelastic (<1).",
        "Point 3 is perfectly elastic (∞).",
        "Total revenue is maximized at Point 3."
      ],
      answer: 2,
      explain: "AP 必考铁律「Elasticity is NOT slope」！直线需求曲线中点（Point 2）PED = 1 且 TR 最大；上半段（Point 1，高价低量）永远 Elastic (>1)；下半段（Point 3，低价高量）永远 Inelastic (<1)！选 C。"
    },
    {
      id: "u2-q13",
      topic: "2.3",
      level: 2,
      difficulty: "Lv.2 AP 真题",
      source: "AP CED MKT-3.E.4",
      stemEn: "Which of the following goods is MOST likely to have the MOST INELASTIC price elasticity of demand (smallest PED)?",
      stemCn: "以下哪种商品的需求价格弹性最可能「最缺乏弹性（PED 最小）」？",
      options: [
        "A specific brand of luxury sports car",
        "Life-saving insulin for diabetic patients with no close substitutes",
        "Vanilla ice cream at a shopping mall with 10 dessert shops",
        "European vacation packages booked 1 year in advance",
        "Restaurant dinners on weekends"
      ],
      answer: 1,
      explain: "缺乏弹性（Inelastic）四大特征：刚需必需品 + 几乎没有替代品 + 急需不能等。救命胰岛素完全符合！选 B。"
    },
    {
      id: "u2-q14",
      topic: "2.3",
      level: 3,
      difficulty: "Lv.3 5分压轴",
      source: "AP CED 中点公式计算",
      stemEn: "Using the MIDPOINT formula, if the price of coffee rises from $4 to $6 and quantity demanded falls from 60 to 40 cups, what is the price elasticity of demand?",
      stemCn: "【中点公式计算】若咖啡价格从 $4 涨到 $6，需求量从 60 杯降到 40 杯，用中点公式算出的 PED 是多少？",
      options: [
        "0.5",
        "0.67",
        "1.0 (Unit Elastic)",
        "1.5",
        "2.0"
      ],
      answer: 2,
      explain: "套中点公式：%ΔQ = |40−60| / [(60+40)/2] = 20 / 50 = 40%；%ΔP = |6−4| / [(4+6)/2] = 2 / 5 = 40%。PED = 40% / 40% = 1.0（单位弹性）！（顺便用 TR 检验验证：$4×60=$240，$6×40=$240，总收益不变也证实了 PED = 1！）选 C。"
    },

    // ===== 2.4 PES (2题) =====
    {
      id: "u2-q15",
      topic: "2.4",
      level: 1,
      difficulty: "Lv.1 基础过关",
      source: "老师课件 2.4 Slide 23 · AP 真题",
      stemEn: "Which of the following must be true for original Michelangelo sculptures?",
      stemCn: "关于米开朗基罗的真迹雕塑，以下哪项必然成立？",
      options: [
        "The demand is relatively elastic.",
        "The supply is perfectly elastic.",
        "The demand is perfectly inelastic.",
        "The supply is perfectly inelastic.",
        "The demand is perfectly elastic."
      ],
      answer: 3,
      explain: "米开朗基罗已去世，原作数量绝对固定无法增产 → 无论价格多高 %ΔQs = 0 → Supply is perfectly inelastic（PES = 0，竖直线）！选 D。"
    },
    {
      id: "u2-q16",
      topic: "2.4",
      level: 2,
      difficulty: "Lv.2 AP 真题",
      source: "老师课件 2.4 Slide 8–9 & 21",
      stemEn: "When the price of wheat rises by 20%, farmers can only increase quantity supplied by 5% this season. What is the PES, and how will PES change in the LONG RUN?",
      stemCn: "小麦涨价 20%，农民本季只能增产 5%。当前的 PES 是多少？长期来看 PES 会如何变化？",
      options: [
        "PES = 4 (elastic); becomes less elastic in the long run",
        "PES = 0.25 (inelastic); becomes MORE elastic in the long run as farmers have time to plant more acres",
        "PES = 0.25 (inelastic); becomes perfectly inelastic in the long run",
        "PES = 4 (elastic); stays unchanged forever",
        "PES = 1 (unit elastic); falls to 0 in the long run"
      ],
      answer: 1,
      explain: "PES = %ΔQs / %ΔP = 5% / 20% = 0.25 (< 1，短期缺乏弹性)。长期内农民有时间开垦新地、买新农机、调整种植结构，供给会变得更有弹性（more elastic）！选 B。"
    },

    // ===== 2.5 Other Elasticities (3题) =====
    {
      id: "u2-q17",
      topic: "2.5",
      level: 1,
      difficulty: "Lv.1 基础过关",
      source: "老师课件 2.5 Slide 5",
      stemEn: "When the price of Netflix subscriptions increases by 40%, the quantity demanded of Blu-ray discs increases by 10%. What is the Cross-Price Elasticity (XED) and what kind of goods are they?",
      stemCn: "Netflix 订阅费涨价 40%，蓝光光盘需求量上升 10%。计算交叉价格弹性 XED 并判断商品关系：",
      options: [
        "XED = +0.25; Substitutes",
        "XED = +4.0; Substitutes",
        "XED = -0.25; Complements",
        "XED = -4.0; Complements",
        "XED = +0.25; Inferior Goods"
      ],
      answer: 0,
      explain: "XED = %ΔQ(Blu-ray) / %ΔP(Netflix) = (+10%) / (+40%) = +0.25。正数表示替代品（Substitutes），且别把分子分母写反（不是 40/10）！选 A。"
    },
    {
      id: "u2-q18",
      topic: "2.5",
      level: 2,
      difficulty: "Lv.2 AP 真题",
      source: "老师课件 2.5 Slide 10 · AP 真题",
      stemEn: "If the cross-price elasticity coefficient of goods A and B is -5 and the income elasticity of good A is +2, which of the following MUST be true?",
      stemCn: "若商品 A 和 B 的交叉价格弹性为 -5，且商品 A 的收入弹性为 +2，以下哪项必然正确？",
      options: [
        "A decrease in the price of good A will decrease the demand for good B.",
        "An increase in income will decrease the demand for good A.",
        "Goods A and B are substitutes.",
        "Good B is an inferior good.",
        "An increase in the price of good A will decrease the demand for good B."
      ],
      answer: 4,
      explain: "两步秒杀：① XED = -5 < 0 → A 和 B 是互补品（Complements），所以 A 涨价会导致 B 的需求减少（E 正确！）；② YED(A) = +2 > 0 → A 是正常品（且为奢侈品，排除 B），题干没给 B 的 YED（排除 D）。选 E！"
    },
    {
      id: "u2-q19",
      topic: "2.5",
      level: 2,
      difficulty: "Lv.2 AP 真题",
      source: "AP CED MKT-3.E.10",
      stemEn: "During a recession, average household income falls by 10%, and the quantity demanded of instant noodles rises by 15%. What is the Income Elasticity (YED) of instant noodles?",
      stemCn: "经济衰退期间，家庭平均收入下降 10%，方便面需求量反而上升 15%。方便面的收入弹性 YED 是多少？",
      options: [
        "+1.5 (Normal luxury good)",
        "-1.5 (Inferior good)",
        "-0.67 (Inferior good)",
        "+0.67 (Normal necessity)",
        "0 (Unrelated good)"
      ],
      answer: 1,
      explain: "YED = %ΔQ / %ΔIncome = (+15%) / (-10%) = -1.5！负号说明方便面是劣等品（Inferior Good）。选 B。"
    },

    // ===== 2.6 & 2.7 Equilibrium & Double Shifts (7题) =====
    {
      id: "u2-q20",
      topic: "2.6",
      level: 1,
      difficulty: "Lv.1 基础过关",
      source: "老师课件 2.6 Slide 11–12",
      stemEn: "In the cola market, equilibrium price is $3 (Qd=30, Qs=30). At a price of $2, Qd=50 and Qs=20. At $2, the market experiences a:",
      stemCn: "可乐市场均衡价为 $3（Qd=Qs=30）。当价格为 $2 时，Qd=50、Qs=20。此时市场处于：",
      options: [
        "Surplus of 30 units, putting downward pressure on price",
        "Shortage of 30 units, putting upward pressure on price",
        "Shortage of 20 units, putting downward pressure on price",
        "Surplus of 50 units, putting upward pressure on price",
        "Equilibrium with zero deadweight loss"
      ],
      answer: 1,
      explain: "价格 $2 低于均衡价 $3 → Qd(50) > Qs(20)，产生 50 − 20 = 30 单位的短缺（Shortage），买家抢购会推动价格向上回升至 $3！选 B。"
    },
    {
      id: "u2-q21",
      topic: "2.6",
      level: 2,
      difficulty: "Lv.2 AP 真题",
      source: "老师课件 2.6 Slide 18 · CS/PS 面积计算",
      stemEn: "A competitive market is in equilibrium at P = $20 and Q = 30. The Demand curve intersects the vertical price axis at $35, and the Supply curve intersects the vertical price axis at $10. What are Consumer Surplus (CS) and Producer Surplus (PS)?",
      stemCn: "完全竞争市场均衡于 P=$20、Q=30。需求曲线纵轴截距为 $35，供给曲线纵轴截距为 $10。求消费者剩余 CS 和生产者剩余 PS：",
      options: [
        "CS = $450; PS = $300",
        "CS = $225; PS = $150",
        "CS = $150; PS = $225",
        "CS = $300; PS = $150",
        "CS = $600; PS = $300"
      ],
      answer: 1,
      explain: "标准三角形面积公式！CS = ½ × 30 × ($35 − $20) = ½ × 30 × 15 = $225；PS = ½ × 30 × ($20 − $10) = ½ × 30 × 10 = $150；Total Surplus = $375！选 B（千万别忘了乘 ½！）。"
    },
    {
      id: "u2-q22",
      topic: "2.7",
      level: 1,
      difficulty: "Lv.1 基础过关",
      source: "老师课件 2.7 Slide 27–30",
      stemEn: "In the hamburger market, the price of ground beef (a key input) triples. What happens to the equilibrium price and equilibrium quantity of hamburgers?",
      stemCn: "汉堡市场中，牛肉馅（关键原料）价格暴涨三倍。汉堡的均衡价格 P 和均衡数量 Q 会如何变化？",
      options: [
        "Price increases and Quantity increases",
        "Price decreases and Quantity increases",
        "Price increases and Quantity decreases",
        "Price decreases and Quantity decreases",
        "Price increases and Quantity is indeterminate"
      ],
      answer: 2,
      explain: "原料涨价 → 汉堡 Supply 曲线向左减少（Demand 不动）→ 新交点均衡价 P 上涨、均衡量 Q 减少！选 C。"
    },
    {
      id: "u2-q23",
      topic: "2.7",
      level: 2,
      difficulty: "Lv.2 AP 真题",
      source: "老师课件 2.7 Slide 36–40 · Double Shifts",
      stemEn: "Flu breaks out, causing a surge in demand for flu medicine. At the exact same time, factory workers fall sick, causing the supply of flu medicine to decrease. What happens to equilibrium P and Q?",
      stemCn: "【双移动经典题】流感爆发导致特效药需求暴增（D 右移），同时工厂工人病倒导致供给大跌（S 左移）。均衡价格 P 和数量 Q 会怎样？",
      options: [
        "Price increases; Quantity increases",
        "Price increases; Quantity is indeterminate",
        "Price is indeterminate; Quantity increases",
        "Price is indeterminate; Quantity decreases",
        "Price decreases; Quantity is indeterminate"
      ],
      answer: 1,
      explain: "口诀「反向看价格」！D↑（P↑ Q↑）与 S↓（P↑ Q↓）同时发生：价格都指向上（P 确定上涨），数量一上一下打架（Q 不确定 Indeterminate）！选 B。"
    },
    {
      id: "u2-q24",
      topic: "2.7",
      level: 2,
      difficulty: "Lv.2 AP 真题",
      source: "老师课件 2.7 Slide 39 & 48",
      stemEn: "Suppose BOTH the demand for bubble tea AND the supply of bubble tea INCREASE simultaneously (more fans AND 10 new shops open). Which outcome is guaranteed?",
      stemCn: "假设奶茶的需求和供给「同时增加」（粉丝大增 + 新开 10 家店）。以下哪个结果必然发生？",
      options: [
        "Equilibrium price will definitely increase.",
        "Equilibrium price will definitely decrease.",
        "Equilibrium quantity will definitely increase, while price is indeterminate.",
        "Equilibrium quantity will definitely decrease, while price is indeterminate.",
        "Both price and quantity are indeterminate."
      ],
      answer: 2,
      explain: "口诀「同向看数量」！D↑（P↑ Q↑）且 S↑（P↓ Q↑）→ 数量 Q 确定增加，价格 P 一涨一跌取决于哪条线移得更多 → Price is indeterminate！选 C。"
    },
    {
      id: "u2-q25",
      topic: "2.7",
      level: 3,
      difficulty: "Lv.3 5分压轴",
      source: "AP 真题 · 课件 2.7 Slide 55",
      stemEn: "If market demand is PERFECTLY ELASTIC (horizontal) and supply is upward-sloping, what happens to Consumer Surplus (CS) and Producer Surplus (PS) when Supply INCREASES (shifts right)?",
      stemCn: "【5 分画图压轴】若需求完全弹性（水平 D 线）、供给向右上方倾斜。当供给向右增加时，CS 和 PS 如何变化？",
      options: [
        "CS decreases and PS decreases",
        "CS remains unchanged (at zero) and PS increases",
        "CS increases and PS increases",
        "CS remains unchanged and PS decreases",
        "CS decreases and PS remains unchanged"
      ],
      answer: 1,
      explain: "脑中画图秒杀！需求是水平线 → 价格永远固定在水平线上 → 需求曲线下方与价格线上方夹出的面积 CS 永远是 0（不变！）。供给右移后，同样价格下成交量 Q 变大 → 供给线上方三角 PS 面积变大！选 B！"
    },
    {
      id: "u2-q26",
      topic: "2.7",
      level: 3,
      difficulty: "Lv.3 5分压轴",
      source: "AP 真题 · 课件 2.7 Slide 56",
      stemEn: "Assume market demand is PERFECTLY INELASTIC (vertical) and market supply is PERFECTLY ELASTIC (horizontal). If the price of a key input decreases (shifting supply downward), which MUST occur?",
      stemCn: "【5 分画图压轴】假设需求完全无弹性（竖直 D 线）、供给完全弹性（水平 S 线）。若关键原料降价（水平供给线下移），以下哪项必然发生？",
      options: [
        "Equilibrium quantity decreases.",
        "There is no change in producer surplus (stays at zero).",
        "Consumer surplus decreases.",
        "Equilibrium price increases.",
        "Producer surplus increases."
      ],
      answer: 1,
      explain: "画图绝杀！水平供给线意味着价格等于边际成本，PS 永远是 0！原料降价使水平供给线下移后，均衡价下降（CS 暴增）、均衡量 Q 不变（竖直 D 线锁定了 Q），而 PS 从 0 依然保持 0（没有变化）！选 B。"
    },

    // ===== 2.8 Government Intervention (7题) =====
    {
      id: "u2-q27",
      topic: "2.8",
      level: 1,
      difficulty: "Lv.1 基础过关",
      source: "老师课件 2.8 Slide 12",
      stemEn: "Which of the following will occur if the government imposes a legal PRICE FLOOR on a good BELOW its free-market equilibrium price?",
      stemCn: "如果政府对某商品设定了一个「低于」自由市场均衡价格的法定价格下限（Price Floor），会发生什么？",
      options: [
        "A persistent surplus will develop.",
        "A persistent shortage will develop.",
        "Underground black markets will develop.",
        "The equilibrium price and quantity will remain unchanged (non-binding).",
        "Deadweight loss will increase sharply."
      ],
      answer: 3,
      explain: "反直觉大坑！Price Floor（最低限价）必须设在均衡价格【上方】才有效（Binding）。设在均衡下方就像规定“奶茶最低卖 1 毛钱”，但市场本来就卖 $5，完全合法无影响（Non-binding）！选 D。"
    },
    {
      id: "u2-q28",
      topic: "2.8",
      level: 1,
      difficulty: "Lv.1 基础过关",
      source: "老师课件 2.8 Slide 9 & 18",
      stemEn: "When a city imposes a BINDING rent control (a price ceiling set below the equilibrium rent), which of the following is the predictable result?",
      stemCn: "当城市实施「有效（Binding）」房租上限（低于均衡租金的 Price Ceiling）时，可预见的结果是：",
      options: [
        "A surplus of apartments and higher total economic surplus",
        "A shortage of apartments, lower quantity supplied, black markets, and deadweight loss",
        "An outward shift of the supply curve of apartments",
        "Higher producer surplus for landlords",
        "Elimination of scarcity in the housing market"
      ],
      answer: 1,
      explain: "有效价格上限压低租金 → 房东不愿出租（Qs 减少）、想租的人爆多（Qd 增加）→ 持续短缺（Shortage）、排队/黑市/房屋质量下降以及无谓损失（DWL）！选 B。"
    },
    {
      id: "u2-q29",
      topic: "2.8",
      level: 2,
      difficulty: "Lv.2 AP 真题",
      source: "老师课件 2.8 Slide 36 · 消费税计算",
      stemEn: "Before a tax, cigarettes sell at Pe = $3 with Qe = 100 packs. The government imposes a $2 per-unit excise tax on producers. After the tax, consumers pay Pc = $4, producers receive Pp = $2, and quantity falls to Qt = 80 packs. What are Government Tax Revenue and Deadweight Loss (DWL)?",
      stemCn: "【从量税标准计算】征税前香烟 Pe=$3、Qe=100。政府征收 $2/包消费税后，买家付 Pc=$4、卖家实收 Pp=$2、销量降至 Qt=80。求政府税收收入与无谓损失 DWL：",
      options: [
        "Tax Revenue = $200; DWL = $40",
        "Tax Revenue = $160; DWL = $20",
        "Tax Revenue = $160; DWL = $40",
        "Tax Revenue = $320; DWL = $20",
        "Tax Revenue = $80; DWL = $10"
      ],
      answer: 1,
      explain: "套用两公式：① Tax Revenue = Tax × Qt = $2 × 80 = $160（矩形）；② DWL = ½ × Tax × (Qe − Qt) = ½ × $2 × (100 − 80) = $20（三角形）！选 B。"
    },
    {
      id: "u2-q30",
      topic: "2.8",
      level: 2,
      difficulty: "Lv.2 AP 真题",
      source: "老师课件 2.8 Slide 50 & 55 · Tax Incidence",
      stemEn: "The government places a $3 per-unit excise tax on sellers of Good X. If the demand for Good X is relatively INELASTIC and the supply is relatively ELASTIC, who bears the LARGER share of the tax burden?",
      stemCn: "政府向商品 X 的卖家征收 $3 从量税。如果 X 的需求相对缺乏弹性（Inelastic），供给相对富有弹性（Elastic），谁承担了更大比例的税负？",
      options: [
        "Producers bear 100% because the tax is legally placed on sellers.",
        "Consumers bear the larger share of the tax burden.",
        "Producers bear the larger share of the tax burden.",
        "Consumers and producers share the burden exactly 50/50.",
        "Neither bears the burden; the government pays it."
      ],
      answer: 1,
      explain: "Tax Incidence 铁律：与法律规定向谁收无关，永远是「谁更缺乏弹性（More Inelastic），谁承担更多税负」！这里需求更缺乏弹性 → 消费者扛大头！选 B。"
    },
    {
      id: "u2-q31",
      topic: "2.8",
      level: 2,
      difficulty: "Lv.2 AP 真题",
      source: "老师课件 2.8 Slide 53",
      stemEn: "If the demand for a life-saving drug is PERFECTLY INELASTIC (vertical demand curve) and supply is upward-sloping, what happens when the government imposes a $5 per-unit excise tax on producers?",
      stemCn: "若救命药需求完全无弹性（竖直 D 线）、供给向上倾斜。政府对药企征收 $5/单位消费税后，结果是：",
      options: [
        "Producers pay the entire $5 tax and consumer price stays unchanged.",
        "Consumers pay the entire $5 tax (price rises by $5), quantity does not change, and DWL = $0.",
        "Quantity drops sharply and DWL is very large.",
        "Tax burden is split $2.50 each.",
        "Government collects $0 in tax revenue."
      ],
      answer: 1,
      explain: "竖直需求线锁定了销量 Q 不变！供给线上移 $5 后，新交点价格直接涨满 $5（消费者 100% 买单），因为成交量没有减少（ΔQ = 0），所以 DWL = ½ × $5 × 0 = $0！选 B。"
    },
    {
      id: "u2-q32",
      topic: "2.8",
      level: 3,
      difficulty: "Lv.3 5分压轴",
      source: "老师课件 2.8 Slide 51–52 · 税收与 DWL 弹性对比",
      stemEn: "A government wants to raise maximum tax revenue while creating the SMALLEST possible Deadweight Loss (DWL). On which type of product should it impose an excise tax?",
      stemCn: "政府希望征税筹集最多财政收入，同时把无谓损失（DWL）降到最小。应该对哪类商品征从量税？",
      options: [
        "Goods with highly elastic demand and highly elastic supply",
        "Goods with highly inelastic demand and highly inelastic supply",
        "Goods with perfectly elastic demand",
        "Luxury goods with many close substitutes",
        "Elasticity has no effect on DWL."
      ],
      answer: 1,
      explain: "5 分深度理解！DWL = ½ × Tax × ΔQ。需求和供给越缺乏弹性（Inelastic），征税后大家依然离不开，销量萎缩 ΔQ 就越小 → 一方面 DWL 极小，另一方面税基 Qt 保持很大 → 政府税收最高！（这就是为什么各国都爱对烟、酒、汽油征重税！）选 B。"
    },
    {
      id: "u2-q33",
      topic: "2.8",
      level: 3,
      difficulty: "Lv.3 5分压轴",
      source: "2026 AP CED POL-1.A.4 · 补贴与 DWL",
      stemEn: "In a perfectly competitive market with NO market failures (already producing at efficient Qe), the government introduces a per-unit SUBSIDY to producers. What happens to output and allocative efficiency?",
      stemCn: "在一个原本没有市场失灵、已经处于有效均衡 Qe 的完全竞争市场中，政府给厂商发从量补贴（Subsidy）。产量和配置效率会如何变化？",
      options: [
        "Output rises above Qe and total economic surplus increases.",
        "Output rises above Qe, causing overproduction (MC > MB) and creating Deadweight Loss.",
        "Output falls below Qe, creating a shortage.",
        "There is no DWL because subsidies help both buyers and sellers.",
        "Supply shifts to the left."
      ],
      answer: 1,
      explain: "2026 CED 必考核心原则！在原本有效率的完全竞争市场里，任何政府扭曲（限价、征税、补贴）都会破坏效率。补贴让供给右移、产量超过 Qe，多造出来的那部分商品边际成本 MC > 边际收益 MB，政府花出去的补贴款大于新增的 CS+PS，差额就是过度生产的 DWL！选 B。"
    },

    // ===== 2.9 International Trade (5题) =====
    {
      id: "u2-q34",
      topic: "2.9",
      level: 1,
      difficulty: "Lv.1 基础过关",
      source: "老师课件 2.9 Slide 5–6",
      stemEn: "Suppose the domestic equilibrium price of coffee is $8, while the World Price (Pw) is $4. If the country opens to free international trade, what happens?",
      stemCn: "假设国内咖啡均衡价为 $8，世界价格 Pw 为 $4。如果该国开放自由贸易，会发生什么？",
      options: [
        "The country exports coffee; PS increases and CS decreases.",
        "The country imports coffee; CS increases, PS decreases, and Total Surplus increases.",
        "The country imports coffee; both CS and PS increase.",
        "The country imports coffee, but Total Surplus decreases.",
        "Domestic price stays at $8."
      ],
      answer: 1,
      explain: "Pw ($4) < 国内价 ($8) → 进口！国内价格降到 $4，消费者大大受益（CS ↑），国内咖啡农受损（PS ↓），但 CS 的增量严格大于 PS 的减量 → Total Surplus 净增加！选 B。"
    },
    {
      id: "u2-q35",
      topic: "2.9",
      level: 1,
      difficulty: "Lv.1 基础过关",
      source: "AP 真题 · 课件 2.9 Slide 13",
      stemEn: "Country Z is both a producer and an importer of green tea. If Country Z imposes a TARIFF on imports of green tea, which of the following will occur in Country Z's domestic market?",
      stemCn: "Z 国既生产又进口绿茶。如果 Z 国对进口绿茶加征关税（Tariff），Z 国国内绿茶市场必然发生：",
      options: [
        "Consumer surplus will increase.",
        "Domestic production (Qs) will increase.",
        "Total domestic consumption (Qd) will increase.",
        "Producer surplus will decrease.",
        "The price paid by domestic consumers will decrease."
      ],
      answer: 1,
      explain: "课件 2.9 Slide 13 原题！关税把国内价格抬高到 Pw + Tariff → 国内厂商更赚钱，国内产量 Qs 增加、PS 增加（选 B！）；消费者买贵了，Qd 和 CS 都下降。"
    },
    {
      id: "u2-q36",
      topic: "2.9",
      level: 2,
      difficulty: "Lv.2 AP 真题",
      source: "老师课件 2.9 Slide 16 & 20 · Tariff vs Quota",
      stemEn: "How does an IMPORT QUOTA differ most significantly from an equivalent TARIFF that restricts imports to the same quantity?",
      stemCn: "将进口量限制在相同水平的「进口配额（Import Quota）」与「关税（Tariff）」相比，最核心的区别是：",
      options: [
        "A quota lowers the domestic price, whereas a tariff raises it.",
        "A quota does not create deadweight loss, whereas a tariff does.",
        "A tariff generates revenue for the domestic government, whereas a standard import quota does not.",
        "A quota decreases domestic producer surplus, whereas a tariff increases it.",
        "A tariff increases imports, whereas a quota decreases imports."
      ],
      answer: 2,
      explain: "两者都会抬高国内价格、增加国内产量与 PS、减少 CS 并制造相同的 DWL；最大差异在于 Tariff 为政府带来关税财政收入，而普通 Quota 把这块差价利润留给了持有配额许可证的进口商！选 C。"
    },
    {
      id: "u2-q37",
      topic: "2.9",
      level: 3,
      difficulty: "Lv.3 5分压轴",
      source: "老师课件 2.9 Slide 11 · 关税面积全算",
      stemEn: "At World Price Pw = $2, domestic Qs = 4 and Qd = 12 (imports = 8). The government imposes a $2 per-unit TARIFF (raising domestic price to $4), causing domestic Qs to rise to 6 and Qd to fall to 10. What are Tariff Revenue and Total Deadweight Loss (DWL)?",
      stemCn: "【关税面积必考】世界价 Pw=$2 时，国内 Qs=4、Qd=12（进口 8）。政府加征 $2 关税（国内价升至 $4），国内 Qs 升至 6、Qd 降至 10。求政府关税收入和总无谓损失 DWL：",
      options: [
        "Tariff Revenue = $16; DWL = $8",
        "Tariff Revenue = $8; DWL = $4",
        "Tariff Revenue = $8; DWL = $8",
        "Tariff Revenue = $12; DWL = $4",
        "Tariff Revenue = $4; DWL = $2"
      ],
      answer: 1,
      explain: "三步精准算面积：① 新进口量 = 新 Qd(10) − 新 Qs(6) = 4 单位。② 关税收入矩形 = Tariff($2) × 新进口量(4) = $8。③ 左右两个 DWL 小三角：左三角 = ½ × $2 × (6−4) = $2；右三角 = ½ × $2 × (12−10) = $2 → 总 DWL = $2 + $2 = $4！选 B！"
    },
    {
      id: "u2-q38",
      topic: "2.9",
      level: 2,
      difficulty: "Lv.2 AP 真题",
      source: "AP CED POL-1.B.1",
      stemEn: "If the World Price of soybeans is HIGHER than a country's autarky (no-trade) domestic equilibrium price, opening to free international trade will cause this country to:",
      stemCn: "如果国际大豆世界价格「高于」某国封闭（无贸易）时的国内均衡价，开放自由贸易后该国会：",
      options: [
        "Import soybeans; CS rises and PS falls",
        "Export soybeans; PS rises, CS falls, and Total Surplus rises",
        "Export soybeans; CS rises, PS falls, and Total Surplus falls",
        "Neither import nor export",
        "Suffer deadweight loss"
      ],
      answer: 1,
      explain: "Pw > 国内价 → 国际卖得更贵 → 本国成为「出口国（Exporter）」！国内价格涨到 Pw，本国豆农大赚（PS ↑），国内消费者买贵了（CS ↓），但 PS 增量大于 CS 减量 → Total Surplus 净增加！选 B。"
    }
  ],

  frqs: [
    {
      id: "u2-frq-1",
      title: "FRQ #1 · Market Equilibrium, CS/PS & Double Shifts",
      subtitle: "综合考查 Topic 2.6 & 2.7：均衡求解、CS/PS 三角面积、双曲线移动与价格上限",
      totalPoints: 6,
      promptEn: "In the competitive market for electric scooters, the equilibrium price is $200 and the equilibrium quantity is 500 scooters. The Demand curve intersects the vertical price axis at $400, and the Supply curve intersects the vertical price axis at $50.",
      promptCn: "在完全竞争电动滑板车市场中，均衡价 Pe=$200、均衡量 Qe=500。需求曲线纵轴截距为 $400，供给曲线纵轴截距为 $50。",
      parts: [
        {
          label: "(a)",
          points: 2,
          qEn: "Calculate Consumer Surplus (CS) and Producer Surplus (PS) at equilibrium. Show your work.",
          qCn: "计算均衡时的消费者剩余 CS 和生产者剩余 PS（写出计算过程）。",
          rubric: "1 分：CS = ½ × 500 × ($400 − $200) = $50,000。1 分：PS = ½ × 500 × ($200 − $50) = $37,500。（注意必须展示公式与单位 $！）"
        },
        {
          label: "(b)",
          points: 2,
          qEn: "Suppose lithium battery costs (a key input) fall sharply, AND simultaneously city residents prefer scooters much more due to high gas prices. State what happens to equilibrium Price and Quantity, and explain why.",
          qCn: "假设锂电池（关键原料）成本大跌，同时因油价高涨市民对滑板车偏好大增。说明均衡价格与数量如何变化并解释。",
          rubric: "1 分：答出 Equilibrium Quantity INCREASES，Equilibrium Price is INDETERMINATE (ambiguous)。1 分：解释——电池降价使 Supply 右移（P↓ Q↑），偏好增加使 Demand 右移（P↑ Q↑）；两者都推高 Q，但对 P 作用相反，不知相对幅度故 P 不确定。"
        },
        {
          label: "(c)",
          points: 2,
          qEn: "Return to the original equilibrium ($200, 500). If the city imposes a binding price ceiling of $150, will a shortage or surplus result? Explain what happens to Total Economic Surplus.",
          qCn: "回到初始均衡（$200, 500）。若市政府设立 $150 有效价格上限，会出现短缺还是过剩？总经济剩余如何变化？",
          rubric: "1 分：出现 Shortage（短缺），因为 $150 < $200 导致 Qd > Qs。1 分：Total Economic Surplus DECREASES，因为实际成交量降至 Qs < 500，产生 Deadweight Loss（无谓损失）。"
        }
      ]
    },
    {
      id: "u2-frq-2",
      title: "FRQ #2 · Excise Tax, Tax Incidence & Deadweight Loss",
      subtitle: "综合考查 Topic 2.8 & 2.3：从量税计算、税收矩形、DWL 面积与弹性税负归宿",
      totalPoints: 6,
      promptEn: "In the market for sugary sodas, initial equilibrium is Pe = $6 and Qe = 100 bottles. The government imposes a $2 per-unit excise tax on producers. After the tax, equilibrium quantity falls to Qt = 80 bottles, consumers pay Pc = $7.50, and producers receive Pp = $5.50.",
      promptCn: "含糖汽水市场初始均衡 Pe=$6、Qe=100 瓶。政府对厂商征收 $2/瓶从量消费税后，成交量降至 Qt=80 瓶，买家实付 Pc=$7.50，卖家实收 Pp=$5.50。",
      parts: [
        {
          label: "(a)",
          points: 2,
          qEn: "Calculate (i) Total Government Tax Revenue, and (ii) the Deadweight Loss (DWL) caused by the tax.",
          qCn: "计算：(i) 政府总税收收入；(ii) 税收造成的无谓损失 DWL。",
          rubric: "1 分：Tax Revenue = $2 × 80 = $160。1 分：DWL = ½ × $2 × (100 − 80) = $20。"
        },
        {
          label: "(b)",
          points: 2,
          qEn: "Calculate the total tax burden paid by consumers and the total tax burden paid by producers.",
          qCn: "分别计算消费者承担的总税负和生产者承担的总税负。",
          rubric: "1 分：Consumer tax burden = ($7.50 − $6.00) × 80 = $1.50 × 80 = $120。1 分：Producer tax burden = ($6.00 − $5.50) × 80 = $0.50 × 80 = $40。（验算：$120 + $40 = $160！）"
        },
        {
          label: "(c)",
          points: 2,
          qEn: "Based on your answer in (b), is Demand relatively more elastic or more inelastic than Supply in this price range? Explain, and calculate the Price Elasticity of Demand (using standard % change from initial equilibrium).",
          qCn: "根据 (b) 的结果，判断此区间内「需求」比「供给」更有弹性还是更缺乏弹性？请解释，并用初始值法计算 PED。",
          rubric: "1 分：Demand is MORE INELASTIC than Supply，因为消费者承担了更大份额的税负（每瓶扛 $1.50 vs 生产者仅扛 $0.50，谁更缺乏弹性谁扛更多税）。1 分：PED = |%ΔQ / %ΔP| = |(80−100)/100| ÷ |(7.50−6)/6| = 20% / 25% = 0.8（< 1，再次印证 Inelastic！）。"
        }
      ]
    },
    {
      id: "u2-frq-3",
      title: "FRQ #3 · International Trade, World Price & Tariffs",
      subtitle: "综合考查 Topic 2.9：开放进口量、加征关税后的国内产量/进口量/关税收入与双 DWL 三角",
      totalPoints: 6,
      promptEn: "Country M is a small open economy in the grain market. With no trade (autarky), domestic equilibrium is Pe = $10, Qe = 60 tons (Demand vertical intercept = $22, Supply vertical intercept = $2). The World Price of grain is Pw = $4, where domestic Qs = 20 tons and domestic Qd = 100 tons.",
      promptCn: "M 国是粮食小国：封闭均衡 Pe=$10、Qe=60 吨（D 截距 $22、S 截距 $2）。世界价 Pw=$4 时，国内 Qs=20 吨、Qd=100 吨。",
      parts: [
        {
          label: "(a)",
          points: 1,
          qEn: "With free trade at Pw = $4, how many tons of grain does Country M import?",
          qCn: "在世界价 Pw=$4 自由贸易下，M 国进口多少吨粮食？",
          rubric: "1 分：Imports = Qd − Qs = 100 − 20 = 80 tons。"
        },
        {
          label: "(b)",
          points: 2,
          qEn: "Now Country M imposes a $2 per-ton tariff, raising domestic price to Pt = $6. At $6, domestic Qs = 30 tons and domestic Qd = 85 tons. Calculate (i) the new quantity imported, and (ii) Government Tariff Revenue.",
          qCn: "M 国加征 $2/吨关税使国内价升至 $6（此时国内 Qs=30 吨、Qd=85 吨）。求 (i) 新进口量；(ii) 政府关税收入。",
          rubric: "1 分：New Imports = 85 − 30 = 55 tons。1 分：Tariff Revenue = $2 × 55 = $110。"
        },
        {
          label: "(c)",
          points: 2,
          qEn: "Calculate the total Deadweight Loss (DWL) created by the $2 tariff, showing BOTH triangles.",
          qCn: "计算 $2 关税造成的总无谓损失 DWL（写出左右两个三角形的计算过程）。",
          rubric: "1 分：左三角（国内低效增产损失）= ½ × $2 × (30 − 20) = $10；右三角（国内消费萎缩损失）= ½ × $2 × (100 − 85) = $15。1 分：Total DWL = $10 + $15 = $25。"
        },
        {
          label: "(d)",
          points: 1,
          qEn: "If Country M replaced this tariff with an import quota limiting imports to 55 tons, how would government revenue change?",
          qCn: "如果 M 国把这项关税换成限制进口 55 吨的进口配额，政府财政收入会怎么变？",
          rubric: "1 分：Government revenue would fall to $0（除非政府拍卖配额许可证），原来 $110 的租金会转移给获得进口配额的进口商。"
        }
      ]
    }
  ]
};
