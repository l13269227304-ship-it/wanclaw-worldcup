import { useNavigate } from 'react-router-dom'
import { currentUser, matches } from '../../mock/data'

export default function UserProfileSection({ favoriteTeam, onChangeTeam }) {
  const navigate = useNavigate()
  const team = favoriteTeam || currentUser.favoriteTeam

  // 从历史比赛中计算竞猜统计
  const finishedMatches = matches.filter(m => m.status === 'finished' && m.userPick)
  const totalBets = finishedMatches.length
  const correctBets = finishedMatches.filter(m => m.isCorrect).length
  const hitRate = totalBets > 0 ? Math.round((correctBets / totalBets) * 100) : 0
  const totalGained = finishedMatches.filter(m => m.isCorrect).reduce((sum, m) => sum + (m.homeScore + m.awayScore) * 10, 0)
  const totalLost = finishedMatches.filter(m => !m.isCorrect).reduce((sum, m) => sum + 30, 0)

  return (
    <div className="bg-white rounded-xl overflow-hidden h-full" style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
      {/* 标题行 */}
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: '#7c6ff7' }} />
          <span className="text-sm font-semibold text-gray-800">个人主页</span>
        </div>
      </div>

      <div className="px-5 py-4 space-y-4">
        {/* 主队信息 */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{team?.flag}</span>
            <div>
              <p className="text-[13px] font-medium text-gray-700">我的主队 · {team?.name}</p>
              <p className="text-[11px] text-gray-400">WanClaw Agent 已绑定</p>
            </div>
          </div>
          <button
            onClick={onChangeTeam}
            className="text-[11px] px-2.5 py-1 rounded-lg border transition-colors hover:bg-gray-50"
            style={{ borderColor: '#d0d0e0', color: '#555' }}
          >
            更改
          </button>
        </div>

        {/* 资产卡片：积分 + 足球币 */}
        <div className="rounded-xl px-4 py-3 space-y-2.5"
          style={{ backgroundColor: '#f7f6ff', border: '1px solid #e8e5fd' }}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-sm">⚽</span>
              <span className="text-[13px] font-semibold" style={{ color: '#5b4fcf' }}>
                {currentUser.footballCoins.toLocaleString()} 足球币
              </span>
            </div>
            <span className="text-[10px] text-gray-400">竞猜成功获得 · 可兑换礼品</span>
          </div>
          <div className="border-t border-dashed border-purple-100" />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-sm">🪙</span>
              <span className="text-[13px] text-gray-600">
                {currentUser.points.toLocaleString()} 积分
              </span>
            </div>
            <button
              onClick={() => navigate('/exchange')}
              className="text-[12px] px-3 py-1.5 rounded-lg font-medium text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: '#6B5CE7' }}
            >
              礼品兑换 →
            </button>
          </div>
        </div>

        {/* 历史竞猜统计 */}
        <div>
          <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">历史竞猜</p>
          <div className="flex items-center gap-4 mb-3">
            <div className="flex-1 text-center rounded-lg py-2" style={{ backgroundColor: '#f7f6ff' }}>
              <p className="text-[18px] font-bold" style={{ color: '#5b4fcf' }}>{hitRate}%</p>
              <p className="text-[11px] text-gray-400">总体命中率</p>
            </div>
            <div className="flex-1 text-center rounded-lg py-2" style={{ backgroundColor: '#e8fdf0' }}>
              <p className="text-[18px] font-bold text-green-600">{correctBets}</p>
              <p className="text-[11px] text-gray-400">命中场次</p>
            </div>
            <div className="flex-1 text-center rounded-lg py-2" style={{ backgroundColor: '#fff8f0' }}>
              <p className="text-[18px] font-bold text-amber-600">{totalBets - correctBets}</p>
              <p className="text-[11px] text-gray-400">未命中</p>
            </div>
          </div>

          {/* 每笔竞猜明细 */}
          {finishedMatches.length > 0 && (
            <div className="space-y-1.5">
              {finishedMatches.map(m => (
                <div key={m.id}
                  className="flex items-center gap-2 text-[12px] px-3 py-2 rounded-lg"
                  style={{ backgroundColor: m.isCorrect ? '#f7fdf9' : '#fdf7f7' }}
                >
                  <span className="text-base">{m.isCorrect ? '✅' : '❌'}</span>
                  <span className="text-gray-500 w-12">{m.date}</span>
                  <span className="flex-1 truncate text-gray-700">
                    {m.home.name} {m.homeScore}-{m.awayScore} {m.away.name}
                  </span>
                  <span className={`font-medium ${m.isCorrect ? 'text-green-600' : 'text-red-400'}`}>
                    {m.isCorrect ? '+30 ⚽' : '-30 ⚽'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
