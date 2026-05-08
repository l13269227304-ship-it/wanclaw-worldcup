import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  championshipPredictions,
  agentChampionshipPick,
  matches,
} from '../../mock/data'

const MAX_PROB = Math.max(...championshipPredictions.map(t => t.probability))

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

export default function CombinedScheduleSection() {
  const navigate = useNavigate()

  return (
    <div className="bg-white rounded-xl overflow-hidden flex flex-col"
      style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.06)', maxHeight: 'calc(100vh - 200px)' }}>

      {/* 标题 */}
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-gray-100 flex-shrink-0">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: '#7c6ff7' }} />
          <span className="text-sm font-semibold text-gray-800">夺冠预测 & 赛程</span>
        </div>
        <button className="text-[12px]" style={{ color: '#7c6ff7' }}>
          查看完整模型 →
        </button>
      </div>

      {/* 可滚动内容区 */}
      <div className="flex-1 overflow-y-auto min-h-0">
        {/* 夺冠预测概率 */}
        <div className="px-5 py-4 space-y-3">
          {championshipPredictions.map(team => (
            <div key={team.code} className="flex items-center gap-3">
              <div className="flex items-center gap-2 w-24 flex-shrink-0">
                <span className="text-base">{team.flag}</span>
                <span className="text-[13px] text-gray-700">{team.name}</span>
              </div>
              <div className="flex-1 h-2 rounded-full bg-gray-100 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${(team.probability / MAX_PROB) * 100}%`,
                    background: 'linear-gradient(90deg, #7c6ff7, #5b4fcf)',
                  }}
                />
              </div>
              <div className="flex items-center gap-1.5 w-14 justify-end flex-shrink-0">
                <span className="text-[13px] font-semibold text-gray-700 tabular-nums">
                  {team.probability}%
                </span>
                {team.trend === 'up' && <span className="text-[10px] text-green-500">↑</span>}
                {team.trend === 'down' && <span className="text-[10px] text-red-400">↓</span>}
              </div>
            </div>
          ))}
        </div>

        {/* Agent 夺冠押注 */}
        <div className="mx-5 mb-4 rounded-lg px-4 py-2.5 flex items-center gap-2"
          style={{ backgroundColor: '#f7f6ff', border: '1px solid #e8e5fd' }}>
          <span className="text-[13px]">🤖</span>
          <span className="text-[12px] text-gray-600">
            Agent 已提交冠军预测：
            <span className="font-semibold text-gray-800">
              {agentChampionshipPick.team} · 决赛对阵 {agentChampionshipPick.finalOpponent}
            </span>
          </span>
        </div>

        <div className="border-t border-gray-100" />

        {/* 赛程列表 */}
        <div>
          {matches.map(match => (
            <MatchRow
              key={match.id}
              match={match}
              onClick={() => navigate(`/match/${match.id}`)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
