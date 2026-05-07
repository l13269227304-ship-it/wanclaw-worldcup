import { championshipPredictions, agentChampionshipPick } from '../../mock/data'

const MAX_PROB = Math.max(...championshipPredictions.map(t => t.probability))

export default function ChampionshipSection() {
  return (
    <div className="bg-white rounded-xl overflow-hidden"
      style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>

      {/* 标题行 */}
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: '#7c6ff7' }} />
          <span className="text-sm font-semibold text-gray-800">夺冠预测 · AI 模型实时评估</span>
        </div>
        <button className="text-[12px]" style={{ color: '#7c6ff7' }}>
          查看完整模型 →
        </button>
      </div>

      {/* 概率列表 */}
      <div className="px-5 py-4 space-y-3">
        {championshipPredictions.map(team => (
          <div key={team.code} className="flex items-center gap-3">
            {/* 旗帜 + 队名 */}
            <div className="flex items-center gap-2 w-24 flex-shrink-0">
              <span className="text-base">{team.flag}</span>
              <span className="text-[13px] text-gray-700">{team.name}</span>
            </div>

            {/* 进度条 */}
            <div className="flex-1 h-2 rounded-full bg-gray-100 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{
                  width: `${(team.probability / MAX_PROB) * 100}%`,
                  background: 'linear-gradient(90deg, #7c6ff7, #5b4fcf)',
                }}
              />
            </div>

            {/* 概率数值 */}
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
    </div>
  )
}
