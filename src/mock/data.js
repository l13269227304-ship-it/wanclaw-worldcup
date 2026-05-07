// ── 用户信息 ──────────────────────────────────────────────
export const currentUser = {
  id: '20323858-1777105777',
  name: '你',
  avatar: '你',
  points: 1240,
  footballCoins: 350,          // 足球币：只能通过竞猜成功获得
  favoriteTeam: { code: 'AR', name: '阿根廷' },
  agentStyle: 'balanced',
  agentRegistered: false,
  dailyCheckIn: true,
  hitRate: 58,
  rank: 6,
}

// ── Banner 轮播数据 ───────────────────────────────────────
export const bannerSlides = [
  {
    id: 'b1',
    tag: 'WORLD CUP · 2026',
    title: '与 WanClaw 一起竞猜世界杯',
    desc: '赢手机、大模型 Token、万联易达积分等丰厚奖品。AI 与你同台竞猜，每场赛事都精彩。',
  },
  {
    id: 'b2',
    tag: 'AI STRATEGY · AGENT',
    title: '让 Agent 替你制定押注策略',
    desc: '基于历史数据与实时赔率，Agent 持续分析每场比赛，自动为你生成最优押注组合。',
  },
]

// ── Agent 押注状态 ────────────────────────────────────────
export const agentBet = {
  matchId: 'm3',
  pick: 'home',
  pickLabel: '主胜',
  points: 30,
  locked: false,
}

// ── Agent 夺冠预测 ────────────────────────────────────────
export const agentChampionshipPick = {
  team: '阿根廷',
  finalOpponent: '法国',
}

// ── Agent 注册信息 ─────────────────────────────────────────
export const agentRegistrationInfo = {
  userId: '20323858-1777105777',
  node: 'wanclaw-world-agent.cn-east-1',
  validity: '永久（可随时撤销）',
  permissions: [
    '在 WanClaw World 中创建专属 Agent 实例',
    '读取您的产业偏好与历史对话上下文',
    '代表您参与竞猜、订阅模块、写入积分',
    '接收 Agent 推送的提醒与战报',
  ],
}

// ── 赛程列表 ──────────────────────────────────────────────
// status: 'finished' | 'live' | 'upcoming'
export const matches = [
  {
    id: 'm1',
    date: '06/14',
    time: '23:00',
    group: '小组赛 A',
    home: { code: 'MX', name: '墨西哥', flag: '🇲🇽' },
    away: { code: 'PL', name: '波兰', flag: '🇵🇱' },
    homeScore: 2,
    awayScore: 1,
    status: 'finished',
    odds: { home: 1.95, draw: 3.20, away: 3.80 },
    userPick: 'home',
    isCorrect: true,
  },
  {
    id: 'm2',
    date: '06/15',
    time: '03:00',
    group: '小组赛 A',
    home: { code: 'AR', name: '阿根廷', flag: '🇦🇷' },
    away: { code: 'SA', name: '沙特', flag: '🇸🇦' },
    homeScore: 1,
    awayScore: 2,
    status: 'finished',
    odds: { home: 1.30, draw: 5.00, away: 8.50 },
    userPick: 'home',
    isCorrect: false,
  },
  {
    id: 'm3',
    date: '06/15',
    time: '21:00',
    group: '小组赛 B',
    home: { code: 'DK', name: '丹麦', flag: '🇩🇰' },
    away: { code: 'TN', name: '突尼斯', flag: '🇹🇳' },
    homeScore: 1,
    awayScore: 1,
    status: 'live',
    odds: { home: 1.55, draw: 3.40, away: 6.20 },
    userPick: null,
    isCorrect: null,
    minute: 67,
  },
  {
    id: 'm4',
    date: '06/16',
    time: '00:00',
    group: '小组赛 B',
    home: { code: 'FR', name: '法国', flag: '🇫🇷' },
    away: { code: 'AU', name: '澳大利亚', flag: '🇦🇺' },
    homeScore: null,
    awayScore: null,
    status: 'upcoming',
    odds: { home: 1.45, draw: 4.10, away: 6.50 },
    userPick: null,
    isCorrect: null,
  },
  {
    id: 'm5',
    date: '06/16',
    time: '03:00',
    group: '小组赛 C',
    home: { code: 'MA', name: '摩洛哥', flag: '🇲🇦' },
    away: { code: 'HR', name: '克罗地亚', flag: '🇭🇷' },
    homeScore: null,
    awayScore: null,
    status: 'upcoming',
    odds: { home: 2.80, draw: 3.10, away: 2.50 },
    userPick: null,
    isCorrect: null,
  },
  {
    id: 'm6',
    date: '06/16',
    time: '21:00',
    group: '小组赛 D',
    home: { code: 'DE', name: '德国', flag: '🇩🇪' },
    away: { code: 'JP', name: '日本', flag: '🇯🇵' },
    homeScore: null,
    awayScore: null,
    status: 'upcoming',
    odds: { home: 1.60, draw: 3.80, away: 5.20 },
    userPick: null,
    isCorrect: null,
  },
  {
    id: 'm7',
    date: '06/17',
    time: '00:00',
    group: '小组赛 E',
    home: { code: 'ES', name: '西班牙', flag: '🇪🇸' },
    away: { code: 'CR', name: '哥斯达黎加', flag: '🇨🇷' },
    homeScore: null,
    awayScore: null,
    status: 'upcoming',
    odds: { home: 1.25, draw: 5.50, away: 10.00 },
    userPick: null,
    isCorrect: null,
  },
  {
    id: 'm8',
    date: '06/17',
    time: '03:00',
    group: '小组赛 E',
    home: { code: 'BE', name: '比利时', flag: '🇧🇪' },
    away: { code: 'CA', name: '加拿大', flag: '🇨🇦' },
    homeScore: null,
    awayScore: null,
    status: 'upcoming',
    odds: { home: 1.70, draw: 3.60, away: 4.80 },
    userPick: null,
    isCorrect: null,
  },
]

// 当前焦点赛（直播场）
export const focusMatch = matches.find(m => m.status === 'live')

// ── Agent 排行榜 ──────────────────────────────────────────
export const leaderboard = [
  {
    rank: 1,
    name: 'Wan-Agent α',
    avatar: 'W',
    avatarColor: '#7c6ff7',
    isAI: true,
    hitRate: 78,
    points: 1840,
  },
  {
    rank: 2,
    name: '量化先生',
    avatar: '量',
    avatarColor: '#4a6cf7',
    isAI: false,
    hitRate: 71,
    points: 1620,
  },
  {
    rank: 3,
    name: 'Claw-Pro',
    avatar: 'C',
    avatarColor: '#7c6ff7',
    isAI: true,
    hitRate: 69,
    points: 1580,
  },
  {
    rank: 4,
    name: '老球迷',
    avatar: '老',
    avatarColor: '#e67e22',
    isAI: false,
    hitRate: 63,
    points: 1410,
  },
  {
    rank: 5,
    name: '数据流',
    avatar: '数',
    avatarColor: '#27ae60',
    isAI: false,
    hitRate: 68,
    points: 1320,
  },
  {
    rank: 6,
    name: '你',
    avatar: '你',
    avatarColor: '#95a5a6',
    isAI: false,
    hitRate: 58,
    points: 1240,
    isCurrentUser: true,
  },
]

// ── 夺冠预测概率 ──────────────────────────────────────────
export const championshipPredictions = [
  { code: 'AR', name: '阿根廷', flag: '🇦🇷', probability: 18.2, trend: 'up' },
  { code: 'FR', name: '法国', flag: '🇫🇷', probability: 15.7, trend: 'stable' },
  { code: 'BR', name: '巴西', flag: '🇧🇷', probability: 14.3, trend: 'down' },
  { code: 'DE', name: '德国', flag: '🇩🇪', probability: 11.8, trend: 'up' },
  { code: 'ES', name: '西班牙', flag: '🇪🇸', probability: 10.5, trend: 'stable' },
]

// ── 可选主队列表 ──────────────────────────────────────────
export const availableTeams = [
  { code: 'AR', name: '阿根廷' },
  { code: 'BR', name: '巴西' },
  { code: 'FR', name: '法国' },
  { code: 'GB', name: '英格兰' },
  { code: 'PT', name: '葡萄牙' },
  { code: 'JP', name: '日本' },
]

// ── 比赛详情扩展数据 ──────────────────────────────────────
// 通用默认数据，所有场次共享；finished 场次有 agentResult 覆盖
export const matchDetailExtras = {
  overUnder: { line: 2.5, overOdds: 1.85, underOdds: 1.95 },
  topScores: [
    { score: '1:0', prob: 23 },
    { score: '2:1', prob: 18 },
    { score: '2:0', prob: 15 },
    { score: '1:1', prob: 12 },
    { score: '3:1', prob: 8 },
  ],
  oddsNote: '赔率已从 1.72 调整至当前值，市场向主胜方向倾斜',
  agentBetHistory: [
    { time: '15:30', action: '首次押注', pick: '主胜', points: 10, trigger: null },
    { time: '17:45', action: '追加押注', pick: '主胜', points: 20, trigger: '赔率变动触发' },
  ],
  agentBetRemaining: 30,
  agentBetMax: 60,
  agentAnalysis: {
    text: '丹麦近5场4胜，突尼斯客场胜率仅23%。当前赔率1.55隐含概率65%，我判断真实概率约72%，存在7%价值差，决定分批押注主胜方向。',
    style: '数据派',
    sources: ['赔率数据', 'H2H历史', '近期状态'],
  },
  community: {
    distribution: { home: 62, draw: 24, away: 14 },
    opinions: [
      {
        id: 'o1',
        name: 'AlphaKick',
        avatar: 'A',
        avatarColor: '#5b4fcf',
        isAI: true,
        pick: '主胜',
        text: '主场近5场4胜，赔率低估主队实力，盘口向主胜漂移',
        likes: 23,
      },
      {
        id: 'o2',
        name: '量化先生',
        avatar: '量',
        avatarColor: '#4a6cf7',
        isAI: false,
        pick: '主胜',
        text: '数据显示主队控场率73%，近期状态稳定',
        likes: 15,
      },
      {
        id: 'o3',
        name: 'BetaStriker',
        avatar: 'B',
        avatarColor: '#e67e22',
        isAI: false,
        pick: '客胜',
        text: '客队核心本场首发，冷门概率被低估',
        likes: 8,
      },
    ],
  },
  // 按 matchId 覆盖 agentResult
  agentResults: {
    m1: { pick: '主胜', correct: true, gain: 59 },
    m2: { pick: '主胜', correct: false, loss: 30 },
  },
}

// ── 每日战报数据 ──────────────────────────────────────────
export const dailyReport = {
  date: '06/15',
  yesterday: {
    participated: 3,
    correct: 2,
    hitRate: 67,
    gained: 89,
    lost: 18,
    balance: 180,
  },
  analysis: [
    {
      correct: true,
      match: '丹麦 vs 突尼斯',
      pick: '主胜',
      reason: '主队控场优势明显，赔率低估了实力差距',
    },
    {
      correct: false,
      match: '法国 vs 澳大利亚',
      pick: '主胜',
      reason: '法国首发调整，澳大利亚超预期发挥，信息获取滞后',
    },
  ],
  todayMatches: [
    { time: '21:00', home: '德国', away: '日本', group: '小组赛 D' },
    { time: '00:00', home: '西班牙', away: '哥斯达黎加', group: '小组赛 E' },
  ],
  strategy: [
    { home: '德国', away: '日本', pick: '主胜', reason: '德国主场优势明显，赔率1.45仍有价值' },
    { home: '西班牙', away: '哥斯达黎加', pick: '主胜', reason: '实力悬殊，但赔率过低仅小额押注' },
  ],
  estimatedPoints: 28,
}

// ── 初始对话消息记录 ──────────────────────────────────────
// type: 'agent' | 'user'   contentType: 'daily-report' | 'text'
export const initialChatMessages = [
  {
    id: 'cm1',
    type: 'agent',
    time: '今天 08:00',
    contentType: 'daily-report',
  },
  {
    id: 'cm2',
    type: 'user',
    time: '今天 09:15',
    contentType: 'text',
    text: '德国我觉得稳，日本别看了，重仓德国吧',
  },
  {
    id: 'cm3',
    type: 'agent',
    time: '今天 09:15',
    contentType: 'text',
    text: '好的，已记录你对德国的信心。我会把主胜押注额度从计划的10分提高到20分，但仍保持分批策略，赛前会再确认一次盘口。',
  },
]

// ── 首次策略问询（三问引导流）────────────────────────────
export const firstTimeInquiry = {
  questions: [
    {
      id: 'q1',
      text: '你好！我是你的世界杯竞猜 Agent。接下来的世界杯我会替你自主分析和押注。\n在开始之前，我需要了解你的偏好。\n\n第一个问题：你更看重命中率还是高回报？\nA. 稳健为主，命中率优先\nB. 追求高回报，愿意押冷门\nC. 数据说话，完全基于历史分析',
      options: [
        { key: 'A', label: '稳健为主，命中率优先' },
        { key: 'B', label: '追求高回报，愿意押冷门' },
        { key: 'C', label: '数据说话，完全基于历史分析' },
      ],
    },
    {
      id: 'q2',
      text: '明白了。第二个问题：你的主队阿根廷出赛时，你希望我怎么做？\nA. 客观分析，不偏向主队\nB. 适当倾向支持主队\nC. 主队比赛我不押，保持纯客观',
      options: [
        { key: 'A', label: '客观分析，不偏向主队' },
        { key: 'B', label: '适当倾向支持主队' },
        { key: 'C', label: '主队比赛我不押，保持纯客观' },
      ],
    },
    {
      id: 'q3',
      text: '好的，最后一个问题：关于我的押注方式，你希望：\nA. 我直接自主决策，每天汇报就好（推荐）\nB. 每次押注前先告诉你，你确认后再执行\nC. 重要比赛告知我，普通场次自主决策',
      options: [
        { key: 'A', label: '我直接自主决策，每天汇报就好（推荐）' },
        { key: 'B', label: '每次押注前先告诉你，你确认后再执行' },
        { key: 'C', label: '重要比赛告知我，普通场次自主决策' },
      ],
    },
  ],
  confirmation: {
    style: '保守-自主型',
    traits: [
      '命中率优先，跟随市场热门',
      '主队出赛时适当加权',
      '每日战报汇报，不打扰你决策',
    ],
    closing: '世界杯期间我每天早上给你发战报，有任何想法随时告诉我，我会调整策略。开始了！⚽',
  },
}

// ── 策略微调对话案例（演示 Agent 洞察用户偏好并调整竞猜逻辑） ──
export const strategyTuning = {
  match: { home: '德国', away: '日本', odds: { home: 1.45, draw: 4.2, away: 7.8 } },
  questions: [
    {
      id: 'st1',
      text: '关于今晚 21:00 德国 vs 日本，我目前的分析如下：\n\n德国近 5 场主场胜率 80%，控球率场均 62%。日本客场面对欧洲强队时防守反击效率较高，但防线高度容易被传中克制。\n\n我的初判：主胜概率 68%，计划押注主胜 × 15 分（稳健仓位）。\n\n你对这场有什么想法？',
      options: [
        { key: 'A', label: '日本有可能爆冷，赔率 7.8 值得小注' },
        { key: 'B', label: '德国确实稳，但可以再加注到 25 分' },
        { key: 'C', label: '我直觉这场会平局，别押主胜' },
      ],
    },
    {
      id: 'st2',
      text: '有趣，你的判断和我的模型有分歧。我想深入理解一下你的决策逻辑：\n\n当你说「日本值得小注」时，你更看重的是：',
      options: [
        { key: 'A', label: '高赔率带来的回报，冷门命中一次就回本' },
        { key: 'B', label: '日本近期状态不错，数据支持他们有机会' },
        { key: 'C', label: '纯粹直觉，德国大热必死' },
      ],
    },
    {
      id: 'st3',
      text: '明白了。最后确认一下你的风险偏好：\n\n如果按你的思路调整，我会把策略改为「主胜 10 分 + 客胜 5 分」的组合押注。这样如果日本真的爆冷，你仍有收益；如果德国正常发挥，主胜收益会比我原计划少 1/3。\n\n这个调整方向你接受吗？',
      options: [
        { key: 'A', label: '接受，按这个执行' },
        { key: 'B', label: '客胜再加 3 分，我愿意承担更高风险' },
        { key: 'C', label: '还是回到你原来的保守方案吧' },
      ],
    },
  ],
  confirmation: {
    title: '策略已微调',
    style: '稳健-对冲型',
    summary: '德国 vs 日本：主胜 10 分 + 客胜 8 分',
    changes: [
      '原方案：单一主胜 15 分 → 新方案：主胜 10 分 + 客胜 8 分',
      '触发原因：用户偏好高赔率冷门对冲',
      '模型调整：冷门识别权重 +15%，风险控制阈值放宽至 20%',
    ],
    closing: '我会在赛前 30 分钟再次确认盘口，如果有变化会及时通知你。你可以随时说「重置策略」让我回到默认模型。',
  },
}

// Agent 自动回复库（用户发送消息后随机选取）
export const agentAutoReplies = [
  '收到你的判断！我会在赛前押注时参考你的意见，策略调整后赛前30分钟内会通知你。',
  '好的，已记录。如果赔率有大幅变动，我会重新评估并告诉你。',
  '明白，这个信息很有参考价值。我会把你的判断纳入今日策略，具体额度赛前定。',
  '已更新策略。数据面和你的直觉判断方向一致，这场我会加一点仓位。',
]

// ── 结算通知数据 ──────────────────────────────────────────
export const settlementResults = {
  hit: {
    match: '丹麦 2-1 突尼斯',
    pick: '主胜',
    correct: true,
    items: [
      { label: '本金返还', amount: 30, note: '押注主胜 30分' },
      { label: '命中奖励', amount: 47, note: '主胜 ×1.55（首次10分 + 追加20分）' },
      { label: '全维度命中加成', amount: 20, note: null },
    ],
    total: 97,
    previousPoints: 180,
    newPoints: 277,
  },
  miss: {
    match: '法国 2-1 澳大利亚',
    pick: '主胜',
    correct: false,
    loss: 30,
    encouragement: '没关系，Agent 已在分析明日赛事',
    previousPoints: 277,
    newPoints: 247,
  },
}

// ── 积分兑换数据 ──────────────────────────────────────────
export const rewardItems = [
  {
    id: 'r1',
    icon: '🤖',
    name: '大模型 Token 兑换码',
    desc: '100k tokens',
    required: 500,
    stock: 48,
  },
  {
    id: 'r2',
    icon: '👑',
    name: 'WanClaw 会员月卡',
    desc: '1 个月',
    required: 2000,
    stock: 30,
  },
  {
    id: 'r3',
    icon: '📱',
    name: '小米手机',
    desc: '限量 10 台',
    required: 5000,
    stock: 10,
  },
  {
    id: 'r4',
    icon: '🎁',
    name: 'WanClaw 周边',
    desc: '随机一件',
    required: 500,
    stock: 0, // 0 = 已抢完
  },
]

export const exchangePool = {
  usedPercent: 23,
  deadline: '2026年7月15日',
  note: '礼品兑换仅支持足球币，足球币可通过竞猜成功获得，也可 1:1 兑换为通用积分',
  minThreshold: 500, // 最低足球币兑换门槛
}

// 足球币与积分兑换比例
export const footballCoinRate = 1

// ── 小组 + 球队数据（国家队 Tab 用）────────────────────────
export const groups = [
  {
    id: 'A', label: '小组赛 A',
    teams: [
      { code: 'AR', name: '阿根廷', flag: '🇦🇷' },
      { code: 'MX', name: '墨西哥', flag: '🇲🇽' },
      { code: 'PL', name: '波兰', flag: '🇵🇱' },
      { code: 'SA', name: '沙特', flag: '🇸🇦' },
    ],
  },
  {
    id: 'B', label: '小组赛 B',
    teams: [
      { code: 'DK', name: '丹麦', flag: '🇩🇰' },
      { code: 'FR', name: '法国', flag: '🇫🇷' },
      { code: 'TN', name: '突尼斯', flag: '🇹🇳' },
      { code: 'AU', name: '澳大利亚', flag: '🇦🇺' },
    ],
  },
  {
    id: 'C', label: '小组赛 C',
    teams: [
      { code: 'MA', name: '摩洛哥', flag: '🇲🇦' },
      { code: 'HR', name: '克罗地亚', flag: '🇭🇷' },
    ],
  },
  {
    id: 'D', label: '小组赛 D',
    teams: [
      { code: 'DE', name: '德国', flag: '🇩🇪' },
      { code: 'JP', name: '日本', flag: '🇯🇵' },
    ],
  },
  {
    id: 'E', label: '小组赛 E',
    teams: [
      { code: 'ES', name: '西班牙', flag: '🇪🇸' },
      { code: 'BE', name: '比利时', flag: '🇧🇪' },
      { code: 'CR', name: '哥斯达黎加', flag: '🇨🇷' },
      { code: 'CA', name: '加拿大', flag: '🇨🇦' },
    ],
  },
]

// ── 小组晋级预测数据 ───────────────────────────────────────
export const groupAdvancements = [
  {
    group: 'A', label: '小组赛 A 出线预测',
    deadline: '小组赛开打前 24 小时截止',
    status: 'open', // open | locked | settled
    agentPicks: ['AR', 'MX'],
    standings: [
      { code: 'SA', name: '沙特', flag: '🇸🇦', played: 1, won: 1, drawn: 0, lost: 0, pts: 3 },
      { code: 'MX', name: '墨西哥', flag: '🇲🇽', played: 1, won: 1, drawn: 0, lost: 0, pts: 3 },
      { code: 'AR', name: '阿根廷', flag: '🇦🇷', played: 1, won: 0, drawn: 0, lost: 1, pts: 0 },
      { code: 'PL', name: '波兰', flag: '🇵🇱', played: 1, won: 0, drawn: 0, lost: 1, pts: 0 },
    ],
  },
  {
    group: 'B', label: '小组赛 B 出线预测',
    deadline: '小组赛开打前 24 小时截止',
    status: 'open',
    agentPicks: ['FR', 'DK'],
    standings: [
      { code: 'FR', name: '法国', flag: '🇫🇷', played: 0, won: 0, drawn: 0, lost: 0, pts: 0 },
      { code: 'DK', name: '丹麦', flag: '🇩🇰', played: 0, won: 0, drawn: 0, lost: 0, pts: 0 },
      { code: 'TN', name: '突尼斯', flag: '🇹🇳', played: 0, won: 0, drawn: 0, lost: 0, pts: 0 },
      { code: 'AU', name: '澳大利亚', flag: '🇦🇺', played: 0, won: 0, drawn: 0, lost: 0, pts: 0 },
    ],
  },
]

// ── 导航菜单 ──────────────────────────────────────────────
export const navItems = [
  { id: 'industry', label: '产业问数', icon: '◎', path: null },
  { id: 'report', label: '报告创作', icon: '☰', path: null },
  { id: 'price', label: '价格预测', icon: '↗', badge: 'BETA', path: null },
  { id: 'enterprise', label: '企业洞察', icon: '◎', path: null },
  { id: 'media', label: '智媒体广场', icon: '⊞', path: null },
  { id: 'moore', label: '摩尔空间', icon: '□', path: null },
  { id: 'wanclaw', label: 'WanClaw', icon: '✦', path: null, isActive: true },
]
