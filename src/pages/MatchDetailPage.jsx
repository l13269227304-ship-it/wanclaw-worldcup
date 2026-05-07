import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { matches, matchDetailExtras } from '../mock/data'
import SettlementModal from '../components/modals/SettlementModal'

// ── 工具函数 ──────────────────────────────────────────────
function impliedProb(odds) {
  return Math.round((1 / odds) * 100)
}

// ── 子组件 ────────────────────────────────────────────────

function StatusBadge({ status }) {
  if (status === 'finished') return (
    <span className="text-[11px] px-2 py-0.5 rounded-full bg-gray-100 text-gray-400">已结束</span>
  )
  if (status === 'live') return (
    <span className="flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full"
      style={{ backgroundColor: '#fff0f0', color: '#e53e3e' }}>
      <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse inline-block" />
      直播中
    </span>
  )
  return (
    <span className="text-[11px] px-2 py-0.5 rounded-full bg-gray-50 text-gray-300">未开赛</span>
  )
}

function MatchHeader({ match }) {
  const isLive = match.status === 'live'
  return (
    <div className="rounded-xl overflow-hidden mb-4"
      style={{ background: 'linear-gradient(135deg, #2d2b6e 0%, #12123a 100%)' }}>
      <div className="px-6 pt-6 pb-5">
        {/* 赛段 + 时间 + 状态 */}
        <div className="flex items-center gap-2 mb-4">
          <span className="text-[12px] text-white/50">{match.group} · {match.date} {match.time}</span>
          <StatusBadge status={match.status} />
        </div>

        {/* 两队 + 比分 */}
        <div className="flex items-center justify-between">
          <div className="flex flex-col items-center gap-1.5 flex-1">
            <span className="text-4xl">{match.home.flag}</span>
            <span className="text-[14px] font-semibold text-white">{match.home.name}</span>
          </div>

          <div className="flex flex-col items-center px-4">
            {match.status === 'upcoming' ? (
              <span className="text-[22px] font-medium text-white/30">VS</span>
            ) : (
              <span
                className={`text-4xl font-bold tabular-nums ${isLive ? 'animate-pulse' : ''}`}
                style={{ color: isLive ? '#ff5757' : '#fff' }}
              >
                {match.homeScore} - {match.awayScore}
              </span>
            )}
            {isLive && (
              <span className="text-[11px] text-white/40 mt-1">{match.minute}'</span>
            )}
          </div>

          <div className="flex flex-col items-center gap-1.5 flex-1">
            <span className="text-4xl">{match.away.flag}</span>
            <span className="text-[14px] font-semibold text-white">{match.away.name}</span>
          </div>
        </div>
      </div>

      {/* 已结束：Agent 押注结果 */}
      {match.status === 'finished' && matchDetailExtras.agentResults[match.id] && (
        <AgentResultBanner result={matchDetailExtras.agentResults[match.id]} />
      )}
    </div>
  )
}

function AgentResultBanner({ result }) {
  return (
    <div
      className="px-6 py-3 flex items-center gap-2 border-t"
      style={{
        backgroundColor: result.correct ? '#e8fdf0' : '#fff5f5',
        borderColor: result.correct ? '#b9f0cc' : '#fdd',
      }}
    >
      <span className="text-sm">{result.correct ? '✅' : '❌'}</span>
      <span className="text-[13px] font-medium" style={{ color: result.correct ? '#2d6a4f' : '#c53030' }}>
        Agent 押注 {result.pick}
        {result.correct
          ? `  命中 · +${result.gain} 分`
          : `  未命中 · -${result.loss} 分`
        }
      </span>
    </div>
  )
}

function OddsDisplay({ match }) {
  const ext = matchDetailExtras
  const picks = [
    { label: '主胜', key: 'home', odds: match.odds.home },
    { label: '平局', key: 'draw', odds: match.odds.draw },
    { label: '客胜', key: 'away', odds: match.odds.away },
  ]
  return (
    <div className="bg-white rounded-xl p-4 mb-4" style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
      <div className="flex items-center gap-2 mb-3">
        <span className="text-[13px] font-semibold text-gray-800">实时赔率</span>
        <span className="text-[10px] text-gray-400 px-1.5 py-0.5 bg-gray-50 rounded">只读</span>
      </div>

      <div className="grid grid-cols-3 gap-2 mb-3">
        {picks.map(p => (
          <div key={p.key} className="rounded-lg border border-gray-100 p-3 text-center">
            <div className="text-[11px] text-gray-400 mb-1">{p.label}</div>
            <div className="text-[20px] font-bold text-gray-800">{p.odds}</div>
            <div className="text-[10px] text-gray-400 mt-1">
              隐含概率 {impliedProb(p.odds)}%
            </div>
          </div>
        ))}
      </div>

      <p className="text-[11px] text-gray-400 leading-relaxed">{ext.oddsNote}</p>
    </div>
  )
}

function OverUnderDisplay() {
  const { overUnder } = matchDetailExtras
  return (
    <div className="bg-white rounded-xl p-4 mb-4" style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
      <p className="text-[13px] font-semibold text-gray-800 mb-3">大小球盘口</p>
      <div className="grid grid-cols-2 gap-2">
        {[
          { label: `${overUnder.line} 大球`, odds: overUnder.overOdds },
          { label: `${overUnder.line} 小球`, odds: overUnder.underOdds },
        ].map(item => (
          <div key={item.label} className="rounded-lg border border-gray-100 p-3 text-center">
            <div className="text-[11px] text-gray-400 mb-1">{item.label}</div>
            <div className="text-[18px] font-bold text-gray-800">{item.odds}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

function TopScores() {
  const { topScores } = matchDetailExtras
  return (
    <div className="bg-white rounded-xl p-4 mb-4" style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
      <p className="text-[13px] font-semibold text-gray-800 mb-3">热门精确比分 Top 5</p>
      <div className="flex flex-wrap gap-2">
        {topScores.map(item => (
          <span
            key={item.score}
            className="text-[12px] px-2.5 py-1.5 rounded-lg"
            style={{ backgroundColor: '#f7f6ff', color: '#5b4fcf', border: '1px solid #e8e5fd' }}
          >
            {item.score}
            <span className="text-[10px] text-gray-400 ml-1">({item.prob}%)</span>
          </span>
        ))}
      </div>
    </div>
  )
}

function AgentBetTimeline() {
  const { agentBetHistory, agentBetRemaining, agentBetMax } = matchDetailExtras
  return (
    <div className="bg-white rounded-xl p-4 mb-4" style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
      <p className="text-[13px] font-semibold text-gray-800 mb-4">Agent 押注记录</p>

      <div className="relative pl-5">
        {/* 竖线 */}
        <div className="absolute left-1.5 top-1 bottom-6 w-px bg-gray-100" />

        {agentBetHistory.map((item, i) => (
          <div key={i} className="relative mb-4 last:mb-0">
            <div className="absolute -left-4 top-1 w-2 h-2 rounded-full border-2 border-white"
              style={{ backgroundColor: '#7c6ff7' }} />
            <div className="flex items-start gap-2">
              <span className="text-[11px] text-gray-400 flex-shrink-0 mt-0.5 w-10">{item.time}</span>
              <div>
                <span className="text-[12px] font-medium text-gray-700">{item.action}</span>
                <span className="text-[12px] text-gray-500 ml-1">· {item.pick} × {item.points} ⚽</span>
                {item.trigger && (
                  <span className="text-[10px] ml-1.5 px-1.5 py-0.5 rounded"
                    style={{ backgroundColor: '#fff8e1', color: '#b7791f' }}>
                    {item.trigger}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}

        {/* 剩余额度 */}
        <div className="relative mt-4">
          <div className="absolute -left-4 top-1 w-2 h-2 rounded-full border-2 border-gray-200 bg-white" />
          <div className="pl-12">
            <p className="text-[11px] text-gray-400">
              锁定前剩余可追加 <span className="font-semibold text-gray-600">{agentBetRemaining} 分</span>
              <span className="text-gray-300 ml-1">（上限 {agentBetMax} 分）</span>
            </p>
            <div className="mt-1.5 h-1.5 rounded-full bg-gray-100 overflow-hidden">
              <div className="h-full rounded-full"
                style={{
                  width: `${((agentBetMax - agentBetRemaining) / agentBetMax) * 100}%`,
                  background: 'linear-gradient(90deg, #7c6ff7, #5b4fcf)',
                }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function AgentAnalysis() {
  const { agentAnalysis } = matchDetailExtras
  return (
    <div className="bg-white rounded-xl p-4 mb-4" style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
      <div className="flex items-center gap-2 mb-3">
        <p className="text-[13px] font-semibold text-gray-800">Agent 分析</p>
        <span className="text-[10px] px-2 py-0.5 rounded-full font-medium"
          style={{ backgroundColor: '#f0effe', color: '#6B5CE7' }}>
          {agentAnalysis.style}
        </span>
      </div>
      <p className="text-[13px] text-gray-600 leading-relaxed mb-3">
        {agentAnalysis.text}
      </p>
      <div className="flex flex-wrap gap-1.5">
        {agentAnalysis.sources.map(src => (
          <span key={src} className="text-[10px] px-2 py-0.5 rounded text-gray-400 bg-gray-50 border border-gray-100">
            {src}
          </span>
        ))}
      </div>
    </div>
  )
}

function CommunitySection({ match, navigate }) {
  const { community } = matchDetailExtras
  const isLocked = match.status !== 'upcoming'
  const [likedIds, setLikedIds] = useState([])

  const toggleLike = (id) => {
    setLikedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
  }

  const pickColors = { '主胜': '#5b4fcf', '平局': '#e67e22', '客胜': '#e53e3e' }

  return (
    <div className="flex flex-col">
      <p className="text-[14px] font-semibold text-gray-800 mb-4">社区观点碰撞</p>

      {/* 押注比例进度条 */}
      <div className="bg-white rounded-xl p-4 mb-4 space-y-2.5"
        style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
        {[
          { label: '主胜', pct: community.distribution.home },
          { label: '平局', pct: community.distribution.draw },
          { label: '客胜', pct: community.distribution.away },
        ].map(item => (
          <div key={item.label} className="flex items-center gap-2">
            <span className="text-[12px] text-gray-500 w-8 flex-shrink-0">{item.label}</span>
            <div className="flex-1 h-2 rounded-full bg-gray-100 overflow-hidden">
              <div className="h-full rounded-full transition-all"
                style={{
                  width: `${item.pct}%`,
                  backgroundColor: '#7c6ff7',
                }} />
            </div>
            <span className="text-[12px] font-medium text-gray-600 w-8 text-right">{item.pct}%</span>
          </div>
        ))}
      </div>

      {/* 锁定后观点卡片区 */}
      <div
        className="rounded-xl p-4 mb-4"
        style={{
          border: '1.5px dashed #c5bff7',
          backgroundColor: isLocked ? '#fff' : '#faf9ff',
          boxShadow: isLocked ? '0 1px 4px rgba(0,0,0,0.06)' : 'none',
        }}
      >
        <div className="flex items-center gap-2 mb-3">
          <span className="text-[10px] font-bold px-2 py-0.5 rounded"
            style={{ backgroundColor: '#f0effe', color: '#6B5CE7' }}>
            锁定后公开
          </span>
          {!isLocked && (
            <span className="text-[11px] text-gray-400">赛前30分钟锁定后，各 Agent 推理摘要将全量公开</span>
          )}
        </div>

        {isLocked ? (
          <div className="space-y-3">
            {community.opinions.map(op => (
              <div key={op.id} className="rounded-lg p-3 border border-gray-100 bg-gray-50/50">
                <div className="flex items-center gap-2 mb-1.5">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px] font-bold"
                    style={{ backgroundColor: op.avatarColor }}>
                    {op.avatar}
                  </div>
                  <span className="text-[12px] font-medium text-gray-700">{op.name}</span>
                  {op.isAI && (
                    <span className="text-[9px] font-bold px-1 py-0.5 rounded"
                      style={{ backgroundColor: '#e8e5fd', color: '#6B5CE7' }}>AI</span>
                  )}
                  <span className="text-[11px] px-1.5 py-0.5 rounded-full ml-auto font-medium"
                    style={{ backgroundColor: '#f0f0ff', color: pickColors[op.pick] || '#555' }}>
                    {op.pick}
                  </span>
                </div>
                <p className="text-[12px] text-gray-600 leading-relaxed mb-2">{op.text}</p>
                <button
                  onClick={() => toggleLike(op.id)}
                  className="flex items-center gap-1 text-[11px] transition-colors"
                  style={{ color: likedIds.includes(op.id) ? '#7c6ff7' : '#bbb' }}
                >
                  👍 {op.likes + (likedIds.includes(op.id) ? 1 : 0)}
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-6">
            <div className="text-2xl mb-2">🔒</div>
            <p className="text-[12px] text-gray-400">观点未解锁</p>
          </div>
        )}
      </div>

      {/* 去对话按钮 */}
      <button
        onClick={() => navigate('/')}
        className="w-full py-3.5 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-90"
        style={{ backgroundColor: '#6B5CE7' }}
      >
        去对话补充我的意见 →
      </button>
    </div>
  )
}

// ── 主页面 ────────────────────────────────────────────────
export default function MatchDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [showSettlement, setShowSettlement] = useState(false)

  const match = matches.find(m => m.id === id) || matches[2] // 默认展示直播场

  return (
    <div className="min-h-screen pb-8" style={{ backgroundColor: '#f0f0f6' }}>
      {/* 面包屑 + 返回 */}
      <div className="px-4 pt-4 pb-1 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-[12px] text-gray-400">WanClaw World</span>
          <span className="text-[12px] text-gray-300">/</span>
          <span className="text-[12px] text-gray-400">世界杯竞猜</span>
          <span className="text-[12px] text-gray-300">/</span>
          <span className="text-[12px] text-gray-600 font-medium">
            {match.home.name} vs {match.away.name}
          </span>
        </div>
        <button
          onClick={() => navigate('/worldcup')}
          className="text-[12px] text-gray-400 hover:text-gray-600 transition-colors flex items-center gap-1"
        >
          返回 →
        </button>
      </div>

      {/* 已结束场次的结算入口 */}
      {match.status === 'finished' && matchDetailExtras.agentResults[match.id] && (
        <div className="px-4 mb-3">
          <button
            onClick={() => setShowSettlement(true)}
            className="flex items-center gap-2 text-[12px] font-medium px-3 py-1.5 rounded-lg transition-colors hover:opacity-90"
            style={{ backgroundColor: '#f0effe', color: '#6B5CE7' }}
          >
            <span>🔔</span>
            <span>查看此场结算结果</span>
          </button>
        </div>
      )}

      {showSettlement && (
        <SettlementModal
          onClose={() => setShowSettlement(false)}
          onContinue={() => { setShowSettlement(false); navigate('/') }}
          onViewReport={() => { setShowSettlement(false); navigate('/') }}
        />
      )}

      {/* 双栏布局 */}
      <div className="flex gap-4 px-4 mt-3 items-start">

        {/* 左栏 55% */}
        <div className="flex-[11] min-w-0">
          <MatchHeader match={match} />
          <OddsDisplay match={match} />
          <OverUnderDisplay />
          <TopScores />
          <AgentBetTimeline />
          <AgentAnalysis />
        </div>

        {/* 右栏 45% */}
        <div className="flex-[9] min-w-0">
          <CommunitySection match={match} navigate={navigate} />
        </div>
      </div>
    </div>
  )
}
