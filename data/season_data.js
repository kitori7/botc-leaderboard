// 翻斗家血染钟楼 · 赛季全量数据源
// 每次新增对局只需往 games 数组末尾追加一条记录，网页会自动重算所有胜率、战力榜、个人履历与大盘指标。
window.BOTC_DATA = {
  meta: {
    title: "翻斗家血染钟楼 · 赛季排行榜",
    subtitle: "Blood on the Clocktower · 上帝视角全量战绩档案",
    period: "2026年12月1日 – 12月12日",
    updatedAt: "2026-12-13",
    storyteller: "小羽",
    storytellerNote: "10 局全勤带本（含加班带本、玉玺音效开场、手改帕克“恐怖图标”）。既造出「假舞蛇骗南老师变哈迪基亚三杀」「6111 变 5211 世纪大炸车」「失败的上帝放牧师验自己」等史诗整活，也亲眼圆梦「双头接海德拉」与「南老师当好人打逆转」名局，本群快乐最大源泉！（附：12/12 起小魔仙已开启实习说书人复盘训练）"
  },

  profiles: {
    "羊皮": {
      alias: "羊皮皮",
      title: "欺诈总教头 · 全勤双子星",
      comment: "全勤 10 局 70% 胜率＋邪恶 3/3 全胜！当狼有撸猫糊弄学、金水叛变、双头养猪流；当好人有教授盲奶与真心抓谎；唯一痛点是 12/12 卡顿未提 7 惨遭南老师演穿破防。"
    },
    "柯柯": {
      alias: "KK EVI",
      title: "双阵营全能王 · 全勤双子星",
      comment: "全勤 10 局数据与羊皮完全镜像（7/10 · 邪恶 3/3 · 2 MVP · 3 亮点）！速通筑梦＋独眼吸干仇恨＋海德拉官 MVP＋疯咬 9 号打掩护，偶发牧师验死人扣分。"
    },
    "PP": {
      alias: "PP",
      title: "全场逻辑天花板 · 无冕神算",
      comment: "10 局狂揽 7 次高光（2 MVP ＋ 5 亮点）！神之一盾、魔像看穿无神论、两度全桌唯一识破奇美拉/帕克叛变，12/12 精准盘出奇美拉全形态却在决赛 50/50 错投羊皮。"
    },
    "南老师": {
      alias: "wikin",
      title: "宗师级影帝 · 战术总导演",
      comment: "12/11 帕克秒杀牛仔＋拥立 4 号夺官 MVP；12/12 突遭拥立接奇美拉，竟放弃蜗牛速胜最后 3 秒压哨提 7「把自己当好人打」演穿全场再夺 MVP！唯独偶有铁头红温吃最拉。"
    },
    "拌饭": {
      alias: "真诚的野马",
      title: "最强进化 · 帕克代言人",
      comment: "后期进化恐怖且 0 次最拉！奇美拉切形态绝杀、12/11 G2 帕克精准策反金水羊皮逆转（官 MVP）、贵族一眼拆穿 PP 假筑梦，成长曲线全场第一。"
    },
    "摆摆": {
      alias: "柏柏sama",
      title: "低调隐身大魔王",
      comment: "9 局 0 次最拉、稳健收割！擅长水下潜伏接魔（红海德拉 / 大巫妖）冷静控场，唯独偶有忙工作或游歌首日“耍起”白送轮次。"
    },
    "小翅膀": {
      alias: "ʚ ɞ",
      title: "极致神经刀直觉战神",
      comment: "上限酒鬼记小本本 4 中 4 裸点四狼夺 MVP；下限被绝育母猫聊晕卖光双强神、猜拳连输两天＋打三角洲挂机派克，节目效果拉满。"
    },
    "米粉": {
      alias: "12/12 奇兵",
      title: "帕克绝命神手",
      comment: "12/12 首秀即立奇功！在邪恶绝境下果断放弃原案、精准把恶魔洗给最具公信力的 10 号南老师并次日秒拥立，一发神手逆天改命（100% 胜率）。"
    },
    "刀马": {
      alias: "3局样本",
      title: "稳健老实好人",
      comment: "出场 3 局全善零失误：落难少女假跳农夫并主动选死保队、祈愿拿掘墓精准验出邪恶帕克，基本功扎实，仅受限于出场次数偏少。"
    },
    "鹿": {
      alias: "路子 · 2局",
      title: "两极反转喜剧天才",
      comment: "仅打 2 局便包揽最拉（必胜局手机九键 158→156 恶魔自爆）与 MVP（教科书级无神论者洗白），戏剧张力拉满。"
    },
    "东哥": {
      alias: "阿东 · 1局",
      title: "首秀躺赢爪牙",
      comment: "12/12 拿代号 X 一眼识破牧师不能选自己拒穿衣服，旋即撞上贵族包首日出局，靠队友米粉＋南老师神级翻盘喜提 100% 胜率。"
    },
    "四字": {
      alias: "小魔仙 / 上官英威",
      title: "欢乐气氛组 · 实习说书人",
      comment: "含 1 次蓝旅行者替罪羊。女裁缝首夜验 58 进步明显，大巫妖被队友带飞躺赢；串麦疯砍羊皮、天堂观战狂笑，12/12 已开始练习赛后复盘。"
    },
    "羔子": {
      alias: "伦敦糕 · 4局",
      title: "心理战闪光工具人",
      comment: "调香师一香逼爆帕克高光十足；但灵言师假贵族曾坑惨队友，外加在车上不能开麦打字送报童，受限于条件胜率偏低。"
    },
    "西西": {
      alias: "曦曦来了",
      title: "灵光一闪潜力萌新",
      comment: "记笔记最认真的萌新！前期海德拉裸奔＋女裁缝忘验人略显生涩，但 12/12 拿贵族首日锁 3 号、决赛更一眼猜中「10 号南老师是大狼」（可惜被羊皮按死），肉眼可见在飞速进化！"
    },
    "冯欣欣": {
      alias: "新人 · 1局",
      title: "稳健贵族首秀",
      comment: "12/8 首秀拿贵族第一时间稳报真实「2、6、7」包（直接装进真恶魔羊皮），个人发挥零失误，期待更多场次。"
    },
    "小淼": {
      alias: "新人 · 1局",
      title: "合格外来首秀",
      comment: "12/8 拿堂吉诃德清晰报出 4 号、7 号非恶魔及独眼巨人线索，表现合格，因仅 1 局样本且告负暂列中后段。"
    },
    "四月": {
      alias: "四月是你...",
      title: "万年好人零胜非酋王",
      comment: "全房最悲情铁好人！4 战全善 0 胜：先首日扛推、再遇 6111 炸车、再被羊皮养猪蓝海德拉误杀贵族、12/12 又遭蜗牛污染报「0」惨被压哨票走，全村盼你拿首胜！"
    },
    "巴布利": {
      alias: "12/1 传奇样本",
      title: "100% 胜率最拉传说",
      comment: "唯一出场在全员善良的无神论局，把农夫越夜死越赚记反、首日直接自提自杀白送轮次，靠全员胜利刷出唯一 100% 胜率＋本局最拉！"
    }
  },

  duel: {
    liars: [
      {
        rank: "🥇",
        name: "羊皮",
        badge: "邪恶 3/3 全胜",
        desc: "欺诈总教头！12/8 狼聊「杀 7」被撞破秒切绝育母猫科普把 3 号聊晕；12/11 G2 顶着 58 金水叛变演穿全场；12/11 G3 深度「养猪」四月借蓝海德拉之手刀死真贵族！"
      },
      {
        rank: "🥈",
        name: "南老师",
        badge: "当好人打宗师",
        desc: "最新登顶影帝！12/11 明牌帕克憋笑自称“铁牛仔”；12/12 突接奇美拉竟「把自己完完全全当好人打」，放弃蜗牛速胜最后 3 秒压哨提 7 骗翻 PP 与羊皮，连羊皮都跪服！"
      },
      {
        rank: "🥉",
        name: "PP & 柯柯",
        badge: "圆谎鬼才 / 演技搭档",
        desc: "PP 假筑梦被贵族拆穿秒编「上局吃帕克亏必须复验」全身而退；柯柯邪恶 3/3 全胜，独眼摆烂吸仇恨、海德拉笑着互踩、假女裁缝面不改色疯咬 9 号完美掩护队友！"
      }
    ],
    victims: [
      {
        rank: "🥇",
        name: "四月",
        badge: "4 战全善 0 胜",
        desc: "头号被养猪专业户！12/11 G3 醉酒后被 7 号羊皮深度养猪洗脑，变蓝海德拉乖乖听坏人指挥「刀 2」砍死真贵族；12/10 G3 纠结票飞蓝海德拉；12/12 又被蜗牛污染报 0 出局！"
      },
      {
        rank: "🥈",
        name: "小翅膀",
        badge: "母猫催眠受害者",
        desc: "直觉战神但极易被私聊糊弄！12/8 亲耳听见狼人商量「杀 7」，竟被羊皮两句「母猫没有蛋蛋」聊晕，反手把自身猫猫＋PP 卖报童双强神全盘送给两狼！"
      },
      {
        rank: "🥉",
        name: "羊皮 & 南老师（当好人时）",
        badge: "越自信越易中计",
        desc: "两位当狼最会骗的大佬，当好人却最易反噬：南老师迷信规则与 58 共边两度中计；羊皮既有「我了解西西」熟人滤镜，12/12 又被南老师演到亲自按死西西的救命神提问！"
      }
    ]
  },

  funAwards: [
    { icon: "😈", title: "邪恶不败双子星", who: "羊皮 (3/3) & 柯柯 (3/3)", desc: "全勤 10 局中各项数据完全镜像，且双双保持邪恶 100% 胜率，拿红牌就自带赢面！" },
    { icon: "🔥", title: "帕克封神三连击", who: "南老师 · 拌饭 · 米粉", desc: "12/11 至 12/12 连续三局见证帕克变地狱弃子＋白天秒拥立完成绝地翻盘，版本真神！" },
    { icon: "🧠", title: "全桌最清醒大脑", who: "PP (7次高光)", desc: "神之一盾、看穿无神论、两度独自看破奇美拉与帕克叛变，12/12 也盘出全变身链！" },
    { icon: "😭", title: "万年好人零胜王", who: "四月 (0胜4负)", desc: "多局玩家唯一 0 胜，抗推、炸车、被养猪、中蜗牛全吃遍，全村都在等你的首胜！" },
    { icon: "💬", title: "封神前破防实录", who: "10号 南老师 (12/12)", desc: "收到小羽私聊「你变地狱弃子了」秒刷「好好好/操/我/真的服了」，随后演成全场 MVP！" },
    { icon: "😂", title: "100%胜率垫底传说", who: "巴布利 (1胜0负)", desc: "全员善良的无神论局拿农夫怕夜死直接首日自提自杀，喜提「本局最拉」与唯一 100% 胜率！" }
  ],

  games: [
    {
      id: "2026-12-01-G1",
      date: "2026-12-01",
      label: "12/01 第一局",
      title: "10人哈迪基亚局 · 酒鬼裸点四狼与九键自爆",
      script: "自定义哈迪基亚板（7021+圣洁之魂）",
      winner: "good",
      duration: "81分钟",
      mvp: ["小翅膀"],
      worst: ["鹿"],
      summary: "7号小翅膀拿零信息酒鬼靠记小本本 4 中 4 裸点全部四狼（1、3、6、10），8号羊皮盲奶 9 号造平安夜；终局邪恶 100% 必胜残局，6号鹿手机九键手滑把 158 按成 156 恶魔自爆，善良躺赢！",
      players: [
        { seat: 1, name: "摆摆", role: "舞蛇→邪恶精神病", align: "evil", tag: "转邪" },
        { seat: 2, name: "刀马", role: "落难少女", align: "good" },
        { seat: 3, name: "羔子", role: "灵言师", align: "evil", wnom: true },
        { seat: 4, name: "PP", role: "失忆者(共情)", align: "good" },
        { seat: 5, name: "柯柯", role: "气球驾驶员", align: "good" },
        { seat: 6, name: "鹿", role: "哈迪基亚", align: "evil", worst: true },
        { seat: 7, name: "小翅膀", role: "酒鬼(假食人族)", align: "good", mvp: true },
        { seat: 8, name: "羊皮", role: "罂粟→教授", align: "good", nom: true },
        { seat: 9, name: "四字", role: "巡山人", align: "good", wnom: true },
        { seat: 10, name: "南老师", role: "麻脸巫婆", align: "evil", nom: true }
      ]
    },
    {
      id: "2026-12-01-G2",
      date: "2026-12-01",
      label: "12/01 第二局",
      title: "11人「真·无神论者」整活局 · 处决说书人",
      script: "自定义无神论者局（全员善良）",
      winner: "good",
      duration: "58分钟",
      mvp: ["鹿"],
      worst: ["巴布利", "南老师"],
      summary: "全员善良无任何恶魔！6号鹿首日私聊 4号 PP 留锚点、4号 PP 魔像自证变蓝斧头一眼看穿真无神论；10号巴布利农夫记反技能首日自杀，9号南老师被小羽忽悠变假哈迪三杀队友两连红温，终局处决说书人获胜！",
      players: [
        { seat: 1, name: "摆摆", role: "失忆者(神谕)", align: "good" },
        { seat: 2, name: "刀马", role: "巡山人", align: "good" },
        { seat: 3, name: "羔子", role: "贵族", align: "good" },
        { seat: 4, name: "PP", role: "魔像→蓝精神病", align: "good", nom: true },
        { seat: 5, name: "柯柯", role: "好人", align: "good" },
        { seat: 6, name: "鹿", role: "无神论者", align: "good", mvp: true },
        { seat: 7, name: "小翅膀", role: "好人", align: "good" },
        { seat: 8, name: "羊皮", role: "工程师", align: "good" },
        { seat: 9, name: "南老师", role: "舞蛇人", align: "good", worst: true },
        { seat: 10, name: "巴布利", role: "农夫", align: "good", worst: true },
        { seat: 11, name: "西西", role: "气球驾驶员", align: "good" }
      ]
    },
    {
      id: "2026-12-08-G1",
      date: "2026-12-08",
      label: "12/08 第一局",
      title: "10人海德拉局 · 撸猫糊弄学与双强神一夜蒸发",
      script: "自定义海德拉板（6121）",
      winner: "evil",
      duration: "95分钟",
      mvp: ["羊皮"],
      worst: ["小翅膀"],
      summary: "2号羊皮狼聊「杀7」被 3号小翅膀撞破，靠绝育母猫科普丝滑脱身，反手套出猫猫＋卖报童双强神一夜双杀；5号柯柯假筑梦摆烂吸干大狼仇恨，决赛圈恶魔提爪牙轻松收割！",
      players: [
        { seat: 1, name: "刀马", role: "祈愿妖精", align: "good" },
        { seat: 2, name: "羊皮", role: "海德拉", align: "evil", mvp: true },
        { seat: 3, name: "小翅膀", role: "猫猫探险队", align: "good", worst: true },
        { seat: 4, name: "四月", role: "真心人", align: "good" },
        { seat: 5, name: "柯柯", role: "独眼巨人", align: "evil", nom: true },
        { seat: 6, name: "PP", role: "卖报童", align: "good", nom: true, wnom: true },
        { seat: 7, name: "羔子", role: "调香师", align: "good", nom: true },
        { seat: 8, name: "小淼", role: "堂吉诃德", align: "good" },
        { seat: 9, name: "拌饭", role: "帕克", align: "evil", wnom: true },
        { seat: 10, name: "冯欣欣", role: "贵族", align: "good" }
      ]
    },
    {
      id: "2026-12-10-G1",
      date: "2026-12-10",
      label: "12/10 第一局",
      title: "8人仲夏夜之梦 · 双信息天胡首日速通",
      script: "仲夏夜之梦（5111）",
      winner: "good",
      duration: "24分钟",
      mvp: ["柯柯"],
      worst: ["PP"],
      summary: "4号拌饭（女裁缝）首夜查 3、6 不共边，6号柯柯（筑梦师）首夜直验 3号 PP 给出「牧师/奇美拉」；PP 穿报童皮当场自爆，不到 15 分钟遭秒票，打三角洲的 5号小翅膀一刀未出直接陪葬！",
      players: [
        { seat: 1, name: "羊皮", role: "祈愿妖精", align: "good" },
        { seat: 2, name: "西西", role: "好人", align: "good" },
        { seat: 3, name: "PP", role: "奇美拉", align: "evil", worst: true },
        { seat: 4, name: "拌饭", role: "女裁缝", align: "good", nom: true },
        { seat: 5, name: "小翅膀", role: "帕克", align: "evil", wnom: true },
        { seat: 6, name: "柯柯", role: "筑梦师", align: "good", mvp: true },
        { seat: 7, name: "摆摆", role: "好人", align: "good" },
        { seat: 8, name: "南老师", role: "好人(五职整活)", align: "good" }
      ]
    },
    {
      id: "2026-12-10-G2",
      date: "2026-12-10",
      label: "12/10 第二局",
      title: "8人仲夏夜之梦 · 神之一盾破裸奔恶魔",
      script: "仲夏夜之梦（5111）",
      winner: "good",
      duration: "52分钟",
      mvp: ["PP"],
      worst: ["西西"],
      summary: "4号拌饭双头首夜拉黑 8号南老师，结果 8号首日即被 1号羊皮真心抓谎处决连坐拽死 4号；2号西西海德拉全程“裸奔”记仇刀 5号小翅膀，一头撞上 3号 PP 猜拳赢来的「神之一盾」造平安夜伏法！",
      players: [
        { seat: 1, name: "羊皮", role: "真心人", align: "good", nom: true },
        { seat: 2, name: "西西", role: "海德拉", align: "evil", worst: true },
        { seat: 3, name: "PP", role: "祈愿妖精(神盾)", align: "good", mvp: true },
        { seat: 4, name: "拌饭", role: "双头巨人", align: "evil", wnom: true },
        { seat: 5, name: "小翅膀", role: "心上人", align: "good" },
        { seat: 6, name: "柯柯", role: "猫猫探险队", align: "good", nom: true },
        { seat: 7, name: "摆摆", role: "筑梦师", align: "good" },
        { seat: 8, name: "南老师", role: "原牛仔→双头", align: "evil", tag: "转邪" }
      ]
    },
    {
      id: "2026-12-10-G3",
      date: "2026-12-10",
      label: "12/10 第三局",
      title: "9人+1旅行者 · 「6111 变 5211」世纪大炸车",
      script: "仲夏夜之梦（口头6111 实发5211）",
      winner: "evil",
      duration: "83分钟",
      mvp: ["PP"],
      worst: ["说书人小羽"],
      summary: "小羽嘴说 6111 实发 5211，导致双外来（1、9）按 6111 锁死“绝无奇美拉”；3号拌饭奇美拉先切蜗牛后切海德拉吃票分裂，决赛圈好人硬是票死唯一看穿真相的蓝海德拉 2号 PP，送 6号摆摆躺赢！",
      players: [
        { seat: 1, name: "西西", role: "地狱弃子", align: "good" },
        { seat: 2, name: "PP", role: "筑梦→善良海德拉", align: "good", mvp: true },
        { seat: 3, name: "拌饭", role: "奇美拉", align: "evil", nom: true },
        { seat: 4, name: "小翅膀", role: "女武神", align: "good" },
        { seat: 5, name: "柯柯", role: "祈愿妖精", align: "good" },
        { seat: 6, name: "摆摆", role: "独眼→邪恶海德拉", align: "evil", nom: true },
        { seat: 7, name: "南老师", role: "调香师", align: "good" },
        { seat: 8, name: "四月", role: "送报童", align: "good" },
        { seat: 9, name: "羊皮", role: "心上人", align: "good", wnom: true },
        { seat: "旅", name: "四字", role: "替罪羊(蓝旅行者)", align: "good", tag: "旅行者" }
      ]
    },
    {
      id: "2026-12-11-G1",
      date: "2026-12-11",
      label: "12/11 第一局",
      title: "10人仲夏夜 v1.1.1 · 恶魔丝滑接力，四坏虐杀",
      script: "仲夏夜之梦 v1.1.1（7021）",
      winner: "evil",
      duration: "53分钟",
      mvp: ["南老师"],
      worst: ["柯柯"],
      summary: "5号南老师（帕克）闪电手速秒杀真牛仔，次夜洗 4号摆摆（猫猫）变弃子并白天秒拥立接大巫妖，加上藏刀三天的 8号 PP（代号X）零交流神配合，4、5、6、8 四坏压制获胜；3号柯柯生死夜验死人遭痛批。",
      players: [
        { seat: 1, name: "小翅膀", role: "祈愿妖精(猜拳连输)", align: "good", wnom: true },
        { seat: 2, name: "拌饭", role: "牛仔", align: "good", wnom: true },
        { seat: 3, name: "柯柯", role: "牧师", align: "good", worst: true },
        { seat: 4, name: "摆摆", role: "猫猫→大巫妖", align: "evil", nom: true, tag: "转邪" },
        { seat: 5, name: "南老师", role: "帕克(官方MVP)", align: "evil", mvp: true },
        { seat: 6, name: "四字", role: "原大巫妖→弃子", align: "evil" },
        { seat: 7, name: "羔子", role: "送报童", align: "good" },
        { seat: 8, name: "PP", role: "代号X", align: "evil", nom: true },
        { seat: 9, name: "羊皮", role: "调香师", align: "good" },
        { seat: 10, name: "西西", role: "女裁缝", align: "good" }
      ]
    },
    {
      id: "2026-12-11-G2",
      date: "2026-12-11",
      label: "12/11 第二局",
      title: "9人仲夏夜 v1.1.1 · 帕克二度封神，金水羊皮叛变",
      script: "仲夏夜之梦 v1.1.1（5211）",
      winner: "evil",
      duration: "54分钟",
      mvp: ["拌饭"],
      worst: ["南老师"],
      summary: "好人开局锁出 5、6、8、9 超级铁好联盟，不料 2号拌饭（帕克）次夜精准把铁好金水 8号羊皮洗成弃子并秒拥立为新奇美拉！7号 PP 死后唯一看穿真相惜无提名权，5号南老师迷信 58 共边豪言背锅强推 2 号送走好局。",
      players: [
        { seat: 1, name: "小翅膀", role: "原奇美拉→弃子", align: "evil" },
        { seat: 2, name: "拌饭", role: "帕克(官方MVP)", align: "evil", mvp: true },
        { seat: 3, name: "柯柯", role: "调香师", align: "good", wnom: true },
        { seat: 4, name: "摆摆", role: "空中飞人", align: "good" },
        { seat: 5, name: "南老师", role: "大小姐", align: "good", worst: true },
        { seat: 6, name: "四字", role: "女裁缝", align: "good" },
        { seat: 7, name: "PP", role: "祈愿妖精", align: "good", nom: true },
        { seat: 8, name: "羊皮", role: "筑梦→新奇美拉", align: "evil", nom: true, tag: "转邪" },
        { seat: 9, name: "西西", role: "真心人", align: "good", wnom: true }
      ]
    },
    {
      id: "2026-12-11-G3",
      date: "2026-12-11",
      label: "12/11 第三局",
      title: "8人仲夏夜 v1.1.1 · 双头养猪＋海德拉接刀三连胜",
      script: "仲夏夜之梦 v1.1.1（5111）",
      winner: "evil",
      duration: "51分钟",
      mvp: ["羊皮", "柯柯"],
      worst: ["四月"],
      summary: "小羽圆梦名局！7号羊皮双头首夜拉黑 6号 PP 假发香互保，又把被心上人醉酒的 8号四月深度养猪洗脑；3号柯柯海德拉从容吃票分裂送 6号 PP 接邪恶海德拉解除共死，蓝海德拉四月听羊皮指挥误杀真贵族 2号拌饭！",
      players: [
        { seat: 1, name: "小翅膀", role: "心上人", align: "good" },
        { seat: 2, name: "拌饭", role: "贵族", align: "good", nom: true },
        { seat: 3, name: "柯柯", role: "海德拉(官方MVP)", align: "evil", mvp: true },
        { seat: 4, name: "摆摆", role: "游歌者", align: "good", wnom: true },
        { seat: 5, name: "南老师", role: "女武神", align: "good" },
        { seat: 6, name: "PP", role: "筑梦→双头→海德拉", align: "evil", nom: true, tag: "转邪" },
        { seat: 7, name: "羊皮", role: "双头巨人", align: "evil", mvp: true },
        { seat: 8, name: "四月", role: "女裁缝→善良海德拉", align: "good", worst: true }
      ]
    },
    {
      id: "2026-12-12-G1",
      date: "2026-12-12",
      label: "12/12 第一局",
      title: "10人仲夏夜 · 南老师「当好人打」封神逆转",
      script: "仲夏夜之梦（7021）",
      winner: "evil",
      duration: "94分钟",
      mvp: ["南老师"],
      worst: ["羊皮"],
      summary: "3号东哥首日暴毙、1号柯柯被锁死；8号米粉（帕克）绝境洗 10号南老师（调香师）并秒拥立！南老师从私聊破防「好好好/操/我/真的服了」秒切宗师演技，第 3 天放弃蜗牛速胜最后 3 秒压哨提 7 号彻底演翻 PP 与羊皮，大巫妖双刀清场达成邪恶 5 连胜！",
      players: [
        { seat: 1, name: "柯柯", role: "原奇美拉→弃子", align: "evil", nom: true },
        { seat: 2, name: "小翅膀", role: "猫猫探险队", align: "good" },
        { seat: 3, name: "东哥", role: "代号X", align: "evil", wnom: true },
        { seat: 4, name: "PP", role: "牧师", align: "good", wnom: true },
        { seat: 5, name: "摆摆", role: "女武神", align: "good" },
        { seat: 6, name: "西西", role: "贵族", align: "good", nom: true },
        { seat: 7, name: "四月", role: "游歌者", align: "good", wnom: true },
        { seat: 8, name: "米粉", role: "帕克", align: "evil", nom: true },
        { seat: 9, name: "羊皮", role: "真心人", align: "good", worst: true },
        { seat: 10, name: "南老师", role: "调香→新奇美拉", align: "evil", mvp: true, tag: "转邪" }
      ]
    }
  ]
};
