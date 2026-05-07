import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { matches } from '../../mock/data'
import GroupAdvancementModal from '../modals/GroupAdvancementModal'

const TABS = ['赛程']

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
  return <span className="text-[11px] px-2 py-0.5 rounded-full bg-gray-50 text-gray-300">未开赛</span>
}

function MatchRow({ match, onClick }) {
  const isUpcoming = match.status === 'upcoming'
  const isLive = match.status === 'live'
  return (
    <button onClick={onClick}
      className="w-full flex items-center px-5 py-3 border-b border-gray-50 hover:bg-gray-50/70 transition-colors text-left">
      <div className="w-32 flex-shrink-0">
        <div className="text-[12px] font-medium text-gray-700">{match.date} {match.time}</div>
        <div className="text-[11px] text-gray-400">{match.group}</div>
      </div>
      <div className="flex items-center gap-1.5 flex-1 justify-end">
        <span className="text-base">{match.home.flag}</span>
        <span className="text-[13px] text-gray-700 font-medium">{match.home.name}</span>
      </div>
      <div className="mx-3 w-16 text-center">
        {isUpcoming
          ? <span className="text-sm font-medium text-gray-300">VS</span>
          : <span className={`text-sm font-bold tabular-nums ${isLive ? 'animate-pulse text-red-500' : 'text-gray-800'}`}>
              {match.homeScore} - {match.awayScore}
            </span>
        }
      </div>
      <div className="flex items-center gap-1.5 flex-1 justify-start">
        <span className="text-[13px] text-gray-700 font-medium">{match.away.name}</span>
        <span className="text-base">{match.away.flag}</span>
      </div>
      <div className="w-16 flex-shrink-0 flex justify-end">
        <StatusBadge status={match.status} />
      </div>
    </button>
  )
}

// ── 赛程视图 ─────────────────────────────────────────────
function ScheduleView({ navigate, onGroupPredictionClick }) {
  return (
    <div>
      {matches.map((match, idx) => (
        <div key={match.id}>
          <MatchRow match={match} onClick={() => navigate(`/match/${match.id}`)} />
          {idx === 1 && (
            <div className="mx-4 my-2 rounded-lg px-4 py-2.5 flex items-center justify-between"
              style={{ backgroundColor: '#fffbf5', border: '1px solid #fde8c8' }}>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                  style={{ backgroundColor: '#ff6b35', color: '#fff' }}>HOT</span>
                <span className="text-[12px] text-gray-600">A 组出线预测 · 小组赛开打前 24 小时截止</span>
              </div>
              <button onClick={() => onGroupPredictionClick('A')}
                className="text-[12px] font-medium flex items-center gap-1 hover:underline"
                style={{ color: '#7c6ff7' }}>
                Agent 已分析 →
              </button>
            </div>
          )}
          {idx === 3 && (
            <div className="mx-4 my-2 rounded-lg px-4 py-2.5 flex items-center justify-between"
              style={{ backgroundColor: '#fffbf5', border: '1px solid #fde8c8' }}>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                  style={{ backgroundColor: '#ff6b35', color: '#fff' }}>HOT</span>
                <span className="text-[12px] text-gray-600">B 组出线预测 · 小组赛开打前 24 小时截止</span>
              </div>
              <button onClick={() => onGroupPredictionClick('B')}
                className="text-[12px] font-medium flex items-center gap-1 hover:underline"
                style={{ color: '#7c6ff7' }}>
                Agent 已分析 →
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

// ── 主组件 ────────────────────────────────────────────────
export default function MatchList() {
  const [groupModalId, setGroupModalId] = useState(null)
  const navigate = useNavigate()

  return (
    <>
      <div className="bg-white rounded-xl overflow-hidden" style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
        {/* 标题行 */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: '#7c6ff7' }} />
            <span className="text-sm font-semibold text-gray-800">赛程与战况</span>
          </div>
        </div>

        <ScheduleView navigate={navigate} onGroupPredictionClick={setGroupModalId} />
      </div>

      {groupModalId && (
        <GroupAdvancementModal groupId={groupModalId} onClose={() => setGroupModalId(null)} />
      )}
    </>
  )
}
