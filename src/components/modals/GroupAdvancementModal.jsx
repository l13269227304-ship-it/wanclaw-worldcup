import { useState } from 'react'
import { groupAdvancements } from '../../mock/data'

export default function GroupAdvancementModal({ groupId, onClose }) {
  const data = groupAdvancements.find(g => g.group === groupId) || groupAdvancements[0]
  const [userPicks, setUserPicks] = useState([])
  const [submitted, setSubmitted] = useState(false)

  const togglePick = (code) => {
    if (submitted) return
    setUserPicks(prev =>
      prev.includes(code)
        ? prev.filter(c => c !== code)
        : prev.length < 2 ? [...prev, code] : prev
    )
  }

  const handleSubmit = () => {
    if (userPicks.length === 2) setSubmitted(true)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0" style={{ backgroundColor: 'rgba(10,10,30,0.6)', backdropFilter: 'blur(2px)' }}
        onClick={onClose} />

      <div className="relative w-[460px] rounded-2xl overflow-hidden shadow-2xl bg-white"
        style={{ boxShadow: '0 24px 60px rgba(0,0,0,0.4)' }}>

        {/* Header */}
        <div className="px-6 pt-6 pb-4"
          style={{ background: 'linear-gradient(135deg, #5b4fcf 0%, #2d2b8a 100%)' }}>
          <div className="flex items-center justify-between mb-1">
            <span className="text-[11px] font-semibold tracking-widest text-white/60 border border-white/25 px-2 py-0.5 rounded">
              GROUP PREDICTION
            </span>
            <button onClick={onClose} className="text-white/50 hover:text-white text-lg">×</button>
          </div>
          <h2 className="text-[18px] font-bold text-white">{data.label}</h2>
          <p className="text-[12px] text-white/60 mt-0.5">预测哪两支球队晋级淘汰赛</p>
          <div className="flex items-center gap-1.5 mt-2">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
            <span className="text-[11px] text-white/60">{data.deadline}</span>
          </div>
        </div>

        <div className="px-6 py-5">
          {/* 当前积分榜 */}
          <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-3">当前积分榜</p>
          <div className="rounded-xl overflow-hidden border border-gray-100 mb-5">
            {/* 表头 */}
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
          <div className="rounded-xl px-4 py-3 mb-5 flex items-start gap-2"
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
            </div>
          </div>

          {/* 用户押注 */}
          {!submitted ? (
            <>
              <p className="text-[13px] font-semibold text-gray-800 mb-1">
                你预测哪两支球队出线？
                <span className="text-[11px] text-gray-400 font-normal ml-2">
                  已选 {userPicks.length}/2
                </span>
              </p>
              <p className="text-[11px] text-gray-400 mb-3">点击选择两支球队，押注消耗 30 积分</p>
              <div className="grid grid-cols-2 gap-2 mb-4">
                {data.standings.map(t => {
                  const picked = userPicks.includes(t.code)
                  const disabled = !picked && userPicks.length >= 2
                  return (
                    <button key={t.code}
                      onClick={() => togglePick(t.code)}
                      disabled={disabled}
                      className="flex items-center gap-2 px-3 py-2.5 rounded-xl border-2 transition-all text-left"
                      style={{
                        borderColor: picked ? '#6B5CE7' : '#e5e5f0',
                        backgroundColor: picked ? '#EEEDFE' : disabled ? '#fafafa' : '#fff',
                        opacity: disabled ? 0.5 : 1,
                      }}>
                      <span className="text-lg">{t.flag}</span>
                      <span className="text-[13px] font-medium"
                        style={{ color: picked ? '#5b4fcf' : '#333' }}>
                        {t.name}
                      </span>
                      {picked && <span className="ml-auto text-[10px] font-bold" style={{ color: '#6B5CE7' }}>✓</span>}
                    </button>
                  )
                })}
              </div>
              <button
                onClick={handleSubmit}
                disabled={userPicks.length < 2}
                className="w-full py-3 rounded-xl text-[13px] font-semibold text-white transition-all disabled:opacity-40"
                style={{ backgroundColor: '#6B5CE7' }}>
                确认押注（-30 积分）
              </button>
            </>
          ) : (
            <div className="rounded-xl px-4 py-4 flex items-start gap-3"
              style={{ backgroundColor: '#e8fdf0', border: '1px solid #b9f0cc' }}>
              <span className="text-xl">✅</span>
              <div>
                <p className="text-[13px] font-semibold text-green-800 mb-1">押注成功！</p>
                <div className="flex gap-2">
                  {userPicks.map(code => {
                    const team = data.standings.find(t => t.code === code)
                    return team ? (
                      <span key={code} className="text-[12px] font-medium text-green-700">
                        {team.flag} {team.name}
                      </span>
                    ) : null
                  })}
                </div>
                <p className="text-[11px] text-green-600 mt-1">结果将在小组赛结束后公布</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
