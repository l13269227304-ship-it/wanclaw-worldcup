import { useNavigate } from 'react-router-dom'
import { currentUser } from '../../mock/data'

export default function PointsBar({ favoriteTeam, onChangeTeam }) {
  const navigate = useNavigate()
  const isLow = currentUser.points === 0
  const team = favoriteTeam || currentUser.favoriteTeam

  return (
    <div
      className="mx-4 mt-3 rounded-xl px-5 py-3 flex items-center justify-between border-b"
      style={{
        backgroundColor: isLow ? '#fff8f0' : '#ffffff',
        borderColor: isLow ? '#f59e0b' : '#f0f0f6',
        boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
      }}
    >
      {/* 左侧：积分信息 */}
      <div className="flex items-center gap-3">
        <span className="text-lg">🪙</span>
        <div className="flex items-baseline gap-1.5">
          {isLow ? (
            <span className="text-sm font-semibold text-amber-600">积分不足，Agent 已暂停押注</span>
          ) : (
            <>
              <span className="text-sm text-gray-500">当前积分</span>
              <span className="text-base font-bold" style={{ color: '#5b4fcf' }}>
                {currentUser.points.toLocaleString()} 分
              </span>
            </>
          )}
        </div>
        {currentUser.dailyCheckIn && !isLow && (
          <span className="text-xs text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
            今日已领 ✓
          </span>
        )}
      </div>

      {/* 右侧：主队 + 操作 */}
      <div className="flex items-center gap-3">
        <span className="text-sm text-gray-600">
          我的主队 · <span className="font-medium text-gray-800">{team?.name}</span>
        </span>
        <button
          onClick={onChangeTeam}
          className="text-xs transition-colors"
          style={{ color: '#7c6ff7' }}
        >
          更改
        </button>
        <button
          onClick={() => navigate('/exchange')}
          className="text-xs px-3 py-1.5 rounded-lg border font-medium transition-colors hover:bg-gray-50"
          style={{ borderColor: '#d0d0e0', color: '#555' }}
        >
          积分兑换
        </button>
      </div>
    </div>
  )
}
