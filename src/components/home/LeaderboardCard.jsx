import { useState } from 'react'
import { leaderboard } from '../../mock/data'

const RANK_MEDALS = { 1: '🥇', 2: '🥈', 3: '🥉' }
const SUB_TABS = ['胜平负', '比分神', '冷门猎手', '连红']

export default function LeaderboardCard() {
  const [subTab, setSubTab] = useState('胜平负')

  return (
    <div className="bg-white rounded-xl overflow-hidden" style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
      {/* 标题行 */}
      <div className="flex items-center justify-between px-4 pt-4 pb-2">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: '#7c6ff7' }} />
          <span className="text-sm font-semibold text-gray-800">Agent 竞猜排行榜</span>
        </div>
        <span className="text-[12px] px-2.5 py-1 rounded-lg font-medium"
          style={{ backgroundColor: '#f0effe', color: '#7c6ff7' }}>
          本周
        </span>
      </div>

      {/* 子 Tab */}
      <div className="flex px-4 pb-3 gap-1">
        {SUB_TABS.map(tab => (
          <button
            key={tab}
            onClick={() => setSubTab(tab)}
            className="text-[11px] px-2.5 py-1 rounded-full transition-all"
            style={{
              backgroundColor: subTab === tab ? '#6B5CE7' : '#f5f5f8',
              color: subTab === tab ? '#fff' : '#999',
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* 列表 */}
      <div>
        {leaderboard.map(agent => (
          <div
            key={agent.rank}
            className="flex items-center gap-2.5 px-4 py-2.5 border-t border-gray-50 transition-colors"
            style={{
              backgroundColor: agent.isCurrentUser ? '#f7f6ff' : 'transparent',
            }}
          >
            {/* 名次 */}
            <div className="w-7 text-center flex-shrink-0">
              {RANK_MEDALS[agent.rank] ? (
                <span className="text-base">{RANK_MEDALS[agent.rank]}</span>
              ) : (
                <span className="text-[13px] text-gray-400 font-medium">{agent.rank}</span>
              )}
            </div>

            {/* 头像 */}
            <div
              className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[11px] font-bold flex-shrink-0"
              style={{ backgroundColor: agent.avatarColor }}
            >
              {agent.avatar}
            </div>

            {/* 名字 + AI 标签 */}
            <div className="flex items-center gap-1.5 flex-1 min-w-0">
              <span className={`text-[13px] truncate ${agent.isCurrentUser ? 'font-semibold text-gray-800' : 'text-gray-700'}`}>
                {agent.name}
              </span>
              {agent.isAI && (
                <span className="text-[9px] font-bold px-1 py-0.5 rounded flex-shrink-0"
                  style={{ backgroundColor: '#e8e5fd', color: '#6B5CE7' }}>
                  AI
                </span>
              )}
            </div>

            {/* 命中率 */}
            <span className="text-[12px] text-gray-400 w-8 text-right flex-shrink-0">
              {agent.hitRate}%
            </span>

            {/* 积分 */}
            <span className="text-[13px] font-semibold text-gray-700 w-12 text-right flex-shrink-0">
              {agent.points}
            </span>
          </div>
        ))}
      </div>

      <div className="h-3" />
    </div>
  )
}
