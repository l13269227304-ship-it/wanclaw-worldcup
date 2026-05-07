import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { matches, agentBet } from '../../mock/data'

const FOCUS_STATUSES = ['live', 'upcoming']
const focusMatches = matches.filter(m => FOCUS_STATUSES.includes(m.status))

const PICKS = [
  { key: 'home', label: '主胜' },
  { key: 'draw', label: '平局' },
  { key: 'away', label: '客胜' },
]

export default function FocusMatchCard({ onGoToChat }) {
  const [idx, setIdx] = useState(0)
  const [userPick, setUserPick] = useState(null)
  const navigate = useNavigate()

  const match = focusMatches[idx]
  if (!match) return null

  const prev = () => setIdx(i => (i - 1 + focusMatches.length) % focusMatches.length)
  const next = () => setIdx(i => (i + 1) % focusMatches.length)

  const isCurrentAgentBet = agentBet.matchId === match.id

  return (
    <div className="rounded-xl overflow-hidden" style={{ backgroundColor: '#1A1A3E' }}>
      {/* 标题行 */}
      <div className="flex items-center justify-between px-4 pt-4 pb-2">
        <span className="text-[13px] font-semibold text-white/90">
          投注窗口 · 焦点战
        </span>
        <div className="flex items-center gap-2 text-white/35 text-[11px]">
          <button onClick={prev} className="hover:text-white/70 transition-colors">←</button>
          <span>滑动切换</span>
          <button onClick={next} className="hover:text-white/70 transition-colors">→</button>
        </div>
      </div>

      {/* 赛事信息 */}
      <div className="px-4 pb-3 flex items-center gap-2">
        <span className="text-[11px] text-white/45">{match.date} {match.time} · {match.group}</span>
        {match.status === 'live' && (
          <span className="flex items-center gap-1 text-[11px]" style={{ color: '#ff5757' }}>
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse inline-block" />
            直播中
          </span>
        )}
      </div>

      {/* 两队对阵 */}
      <div className="px-4 pb-4 flex items-center justify-between">
        <div className="flex flex-col items-center gap-1 flex-1">
          <span className="text-3xl">{match.home.flag}</span>
          <span className="text-[12px] text-white/70">{match.home.name}</span>
        </div>

        <div className="flex flex-col items-center flex-shrink-0 px-2">
          {match.status === 'upcoming' ? (
            <span className="text-[13px] font-medium text-white/30">VS</span>
          ) : (
            <span
              className={`text-2xl font-bold tabular-nums ${match.status === 'live' ? 'animate-pulse' : ''}`}
              style={{ color: match.status === 'live' ? '#ff5757' : '#fff' }}
            >
              {match.homeScore} - {match.awayScore}
            </span>
          )}
          {match.status === 'live' && (
            <span className="text-[10px] text-white/35 mt-0.5">{match.minute}'</span>
          )}
        </div>

        <div className="flex flex-col items-center gap-1 flex-1">
          <span className="text-3xl">{match.away.flag}</span>
          <span className="text-[12px] text-white/70">{match.away.name}</span>
        </div>
      </div>

      {/* 赔率按钮 */}
      <div className="px-4 pb-3 grid grid-cols-3 gap-2">
        {PICKS.map(pick => {
          const isAgentPick = isCurrentAgentBet && agentBet.pick === pick.key
          const isUserPick = userPick === pick.key
          return (
            <button
              key={pick.key}
              onClick={() => setUserPick(pick.key)}
              className="flex flex-col items-center py-2.5 rounded-lg transition-all"
              style={{
                backgroundColor: isUserPick
                  ? 'rgba(124,111,247,0.35)'
                  : isAgentPick
                  ? 'rgba(124,111,247,0.15)'
                  : 'rgba(255,255,255,0.07)',
                border: isUserPick
                  ? '1px solid rgba(124,111,247,0.8)'
                  : isAgentPick
                  ? '1px solid rgba(124,111,247,0.35)'
                  : '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <span className="text-[11px] text-white/60 mb-0.5">{pick.label}</span>
              <span className="text-[15px] font-bold text-white">
                {match.odds[pick.key]}
              </span>
            </button>
          )
        })}
      </div>

      {/* Agent 押注状态 */}
      {isCurrentAgentBet && (
        <div className="mx-4 mb-3 rounded-lg px-3 py-2.5"
          style={{ backgroundColor: 'rgba(124,111,247,0.12)', border: '1px solid rgba(124,111,247,0.2)' }}>
          <p className="text-[12px] text-white/75">
            Agent 今日押注：<span className="font-semibold text-white">{agentBet.pickLabel} × {agentBet.points} ⚽</span>
          </p>
          <p className="text-[11px] text-white/40 mt-0.5">
            赛前 30 分钟锁定，可去对话调整
          </p>
        </div>
      )}

      {/* 底部链接 */}
      <div className="px-4 pb-4">
        <button
          onClick={() => navigate('/')}
          className="w-full text-center text-[12px] py-2 rounded-lg transition-colors"
          style={{ color: '#a99df7', backgroundColor: 'rgba(124,111,247,0.08)' }}
        >
          查看 Agent 完整分析 → 去对话
        </button>
      </div>
    </div>
  )
}
