import { useState } from 'react'
import { groupAdvancements } from '../../mock/data'

export default function GroupAdvancementSection() {
  const [activeGroup, setActiveGroup] = useState('A')
  const data = groupAdvancements.find(g => g.group === activeGroup)

  return (
    <div className="bg-white rounded-xl overflow-hidden" style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
      {/* 标题行 */}
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: '#7c6ff7' }} />
          <span className="text-sm font-semibold text-gray-800">小组赛晋级竞猜</span>
        </div>
        <div className="flex gap-1">
          {groupAdvancements.map(g => (
            <button
              key={g.group}
              onClick={() => setActiveGroup(g.group)}
              className="text-[11px] px-2.5 py-1 rounded-full transition-all"
              style={{
                backgroundColor: activeGroup === g.group ? '#6B5CE7' : '#f5f5f8',
                color: activeGroup === g.group ? '#fff' : '#999',
              }}
            >
              {g.group} 组
            </button>
          ))}
        </div>
      </div>

      {data && (
        <div className="px-5 py-4">
          {/* 积分榜 */}
          <div className="rounded-xl overflow-hidden border border-gray-100 mb-4">
            <div className="grid grid-cols-[24px_1fr_36px_36px_36px_36px_40px] gap-x-1 px-3 py-2 text-[10px] text-gray-400 font-medium bg-gray-50">
              <span>#</span><span>球队</span>
              <span className="text-center">赛</span>
              <span className="text-center">胜</span>
              <span className="text-center">平</span>
              <span className="text-center">负</span>
              <span className="text-center font-bold">积分</span>
            </div>
            {data.standings.map((t, i) => (
              <div key={t.code}
                className="grid grid-cols-[24px_1fr_36px_36px_36px_36px_40px] gap-x-1 px-3 py-2.5 border-t border-gray-50 text-[12px] items-center">
                <span className="text-gray-400">{i + 1}</span>
                <div className="flex items-center gap-1.5">
                  <span>{t.flag}</span>
                  <span className="text-gray-700 font-medium">{t.name}</span>
                </div>
                <span className="text-center text-gray-500">{t.played}</span>
                <span className="text-center text-gray-500">{t.won}</span>
                <span className="text-center text-gray-500">{t.drawn}</span>
                <span className="text-center text-gray-500">{t.lost}</span>
                <span className="text-center font-bold text-gray-800">{t.pts}</span>
              </div>
            ))}
          </div>

          {/* Agent 预测 */}
          <div className="rounded-xl px-4 py-3 flex items-start gap-2"
            style={{ backgroundColor: '#f7f6ff', border: '1px solid #e8e5fd' }}>
            <span className="text-sm">🤖</span>
            <div>
              <p className="text-[12px] font-semibold text-gray-700 mb-1">Agent 预测出线</p>
              <div className="flex gap-2">
                {data.agentPicks.map(code => {
                  const team = data.standings.find(t => t.code === code)
                  return team ? (
                    <span key={code} className="flex items-center gap-1 text-[12px] px-2 py-0.5 rounded-full"
                      style={{ backgroundColor: '#e8e5fd', color: '#5b4fcf' }}>
                      {team.flag} {team.name}
                    </span>
                  ) : null
                })}
              </div>
              <p className="text-[11px] text-gray-400 mt-1.5">{data.deadline}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
