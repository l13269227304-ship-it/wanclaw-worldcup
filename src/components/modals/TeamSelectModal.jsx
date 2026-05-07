import { useState } from 'react'
import { availableTeams } from '../../mock/data'

export default function TeamSelectModal({ onConfirm, headerLabel = 'FIRST · VISIT', defaultTeam = null }) {
  const [selected, setSelected] = useState(defaultTeam)
  const [showError, setShowError] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSelect = (code) => {
    setSelected(code)
    setShowError(false)
  }

  const handleConfirm = async () => {
    if (!selected) {
      setShowError(true)
      return
    }
    setLoading(true)
    await new Promise(r => setTimeout(r, 600))
    const team = availableTeams.find(t => t.code === selected)
    onConfirm(team)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* 遮罩 */}
      <div
        className="absolute inset-0"
        style={{ backgroundColor: 'rgba(10, 10, 30, 0.65)', backdropFilter: 'blur(2px)' }}
      />

      {/* 弹窗卡片 */}
      <div className="relative w-[480px] rounded-2xl overflow-hidden shadow-2xl"
        style={{ boxShadow: '0 24px 60px rgba(0,0,0,0.4)' }}>

        {/* ── 顶部 Header ──────────────────────────── */}
        <div
          className="px-8 pt-8 pb-7"
          style={{ background: 'linear-gradient(135deg, #5b4fcf 0%, #2d2b8a 100%)' }}
        >
          <span className="inline-block text-xs font-semibold tracking-widest px-3 py-1 rounded-full border border-white/30 text-white/90 mb-4">
            {headerLabel}
          </span>
          <h2 className="text-[22px] font-bold text-white leading-snug mb-2">
            选择你的主队
          </h2>
          <p className="text-[13px] text-white/70 leading-relaxed">
            我们将根据你的主队推送赛程提醒、AI 战报与专属竞猜机会。
          </p>
        </div>

        {/* ── 白色内容区 ──────────────────────────── */}
        <div className="bg-white px-6 pt-6 pb-7">

          {/* 球队网格 */}
          <div className="grid grid-cols-3 gap-3 mb-4">
            {availableTeams.map(team => {
              const isSelected = selected === team.code
              return (
                <button
                  key={team.code}
                  onClick={() => handleSelect(team.code)}
                  className="flex flex-col items-center justify-center py-4 rounded-xl border-2 transition-all duration-150 select-none"
                  style={{
                    borderColor: isSelected ? '#6B5CE7' : '#e5e5e5',
                    backgroundColor: isSelected ? '#EEEDFE' : '#ffffff',
                  }}
                >
                  <span
                    className="text-[18px] font-bold mb-1 tracking-wider"
                    style={{ color: isSelected ? '#5b4fcf' : '#1a1a2e' }}
                  >
                    {team.code}
                  </span>
                  <span
                    className="text-[12px]"
                    style={{ color: isSelected ? '#7c6ff7' : '#888' }}
                  >
                    {team.name}
                  </span>
                </button>
              )
            })}
          </div>

          {/* 搜索其他球队 */}
          <div className="text-center mb-5">
            <button className="text-[13px] transition-colors"
              style={{ color: '#7c6ff7' }}>
              搜索其他球队 →
            </button>
          </div>

          {/* 未选择提示 */}
          {showError && (
            <p className="text-center text-xs text-red-500 mb-3 -mt-2">
              请先选择一支主队
            </p>
          )}

          {/* 确认按钮 */}
          <button
            onClick={handleConfirm}
            disabled={loading}
            className="w-full py-3.5 rounded-xl text-sm font-semibold text-white transition-all duration-150"
            style={{
              backgroundColor: selected ? '#6B5CE7' : '#c5c0f0',
              cursor: selected ? 'pointer' : 'default',
            }}
          >
            {loading ? '保存中...' : '确认主队'}
          </button>
        </div>
      </div>
    </div>
  )
}
