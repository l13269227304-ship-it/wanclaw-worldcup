import { useNavigate } from 'react-router-dom'

const MODULES = [
  {
    id: 'worldcup',
    icon: '↗',
    iconBg: '#ffe4c7',
    iconColor: '#ff8c3a',
    name: '世界杯竞猜',
    desc: 'AI 与你同台竞猜，实时积分、排行榜',
    badge: 'HOT',
    badgeColor: '#ff6b35',
    path: '/worldcup',
  },
  {
    id: 'morning',
    icon: '↗',
    iconBg: '#e8e5fd',
    iconColor: '#7c6ff7',
    name: '盘前晨报',
    desc: '每日大宗商品行情自动汇总',
    path: null,
  },
  {
    id: 'kpi',
    icon: '⊞',
    iconBg: '#e8e5fd',
    iconColor: '#7c6ff7',
    name: 'KPI 看板',
    desc: '团队关键指标一屏总览',
    path: null,
  },
  {
    id: 'meeting',
    icon: '💬',
    iconBg: '#e8e5fd',
    iconColor: '#7c6ff7',
    name: '会议纪要',
    desc: '录音转写 · 摘要 · 待办抽取',
    path: null,
  },
  {
    id: 'doc',
    icon: '📄',
    iconBg: '#e8e5fd',
    iconColor: '#7c6ff7',
    name: '文档智搜',
    desc: '跨企业知识库统一搜索',
    path: null,
  },
  {
    id: 'plan',
    icon: '📌',
    iconBg: '#e8e5fd',
    iconColor: '#7c6ff7',
    name: '工作计划',
    desc: 'AI 辅助拆解周/月计划',
    path: null,
  },
]

export default function WorldPage({ onNavigateToWorldCup, onDemoFirstInquiry, onDemoDailyReport, onDemoStrategyTuning }) {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen pb-10" style={{ backgroundColor: '#f0f0f6' }}>
      {/* 顶部导航栏 */}
      <div className="flex items-center justify-between px-4 pt-4 pb-3">
        <span className="text-[14px] font-semibold text-gray-800">WanClaw World</span>
        <button
          onClick={() => navigate('/')}
          className="text-gray-400 hover:text-gray-600 transition-colors text-sm"
        >
          返回 →
        </button>
      </div>

      {/* Hero Banner */}
      <div className="mx-4 rounded-2xl overflow-hidden relative px-6 py-8"
        style={{ background: 'linear-gradient(135deg, #7c6ff7 0%, #a78bfa 100%)' }}>
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white text-2xl"
            style={{ backgroundColor: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(4px)' }}>
            ✦
          </div>
          <div>
            <span className="text-[11px] font-bold tracking-widest text-white/70 border border-white/25 px-2 py-0.5 rounded">
              WANCLAW · WORLD
            </span>
            <h1 className="text-[22px] font-bold text-white mt-2">WanClaw World</h1>
            <p className="text-[13px] text-white/75 mt-1 max-w-md leading-relaxed">
              把 AI 能力封装为可拖拽、可订阅的工作模块。从行情速览到团队竞猜，让 WanClaw 主动陪你完成日常工作。
            </p>
          </div>
        </div>
      </div>

      {/* 应用模块 */}
      <div className="px-4 mt-6">
        <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
          <span className="w-1 h-3 rounded-full" style={{ backgroundColor: '#7c6ff7' }} />
          应用模块
        </p>
        <div className="grid grid-cols-4 gap-3">
          {MODULES.map(m => (
            <button
              key={m.id}
              onClick={() => {
                if (m.id === 'worldcup') {
                  onNavigateToWorldCup()
                } else if (m.path) {
                  navigate(m.path)
                }
              }}
              disabled={m.id !== 'worldcup' && !m.path}
              className="bg-white rounded-xl p-4 text-left transition-all hover:shadow-md border border-gray-100"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
                  style={{ backgroundColor: m.iconBg, color: m.iconColor }}>
                  {m.icon}
                </div>
                {m.badge && (
                  <span className="text-[10px] px-1.5 py-0.5 rounded font-bold text-white"
                    style={{ backgroundColor: m.badgeColor }}>
                    {m.badge}
                  </span>
                )}
              </div>
              <p className="text-[14px] font-semibold text-gray-800 mb-1">{m.name}</p>
              <p className="text-[12px] text-gray-400 leading-relaxed">{m.desc}</p>
            </button>
          ))}
        </div>
      </div>

      {/* 演示控制台 */}
      <div className="px-4 mt-8 space-y-3">
        <p className="text-center text-[11px] text-gray-300 font-medium">演示控制台</p>

        {/* WanClaw 入口状态切换 */}
        <div className="bg-white rounded-xl px-4 py-3 border border-gray-100">
          <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider mb-2">WanClaw 入口状态</p>
          <div className="flex gap-2 flex-wrap">
            {[
              { label: '① 已购买', value: 'purchased', color: '#16a34a' },
              { label: '② 未订阅（触发购买流）', value: 'none', color: '#dc2626' },
              { label: '③ 免费体验中', value: 'trial', color: '#7c6ff7' },
            ].map(({ label, value, color }) => {
              const current = localStorage.getItem('wc_wanclaw_status') || 'none'
              const active = current === value
              return (
                <button
                  key={value}
                  onClick={() => {
                    if (value === 'none') localStorage.removeItem('wc_wanclaw_status')
                    else localStorage.setItem('wc_wanclaw_status', value)
                    location.reload()
                  }}
                  className="text-[11px] px-3 py-1.5 rounded-lg border transition-colors"
                  style={{
                    borderColor: active ? color : '#e5e7eb',
                    color: active ? color : '#9ca3af',
                    background: active ? `${color}10` : '#fff',
                    fontWeight: active ? 600 : 400,
                  }}
                >
                  {label}
                </button>
              )
            })}
          </div>
          <p className="text-[10px] text-gray-300 mt-2">切换后点击侧边栏「WanClaw」查看对应入口效果</p>
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              if (confirm('确定要重置演示数据吗？这将清除注册状态、主队选择和引导标记。')) {
                localStorage.removeItem('wc_agent_registered')
                localStorage.removeItem('wc_favorite_team')
                localStorage.removeItem('wc_guidance_pending')
                localStorage.removeItem('wc_wanclaw_status')
                location.reload()
              }
            }}
            className="text-[11px] text-gray-400 hover:text-gray-600 transition-colors px-3 py-1.5 rounded-lg border border-gray-100 hover:border-gray-200"
          >
            重置数据
          </button>
          <button
            onClick={onDemoFirstInquiry}
            className="text-[11px] text-gray-400 hover:text-purple-600 transition-colors px-3 py-1.5 rounded-lg border border-gray-100 hover:border-purple-200"
          >
            首次策略问询
          </button>
          <button
            onClick={onDemoDailyReport}
            className="text-[11px] text-gray-400 hover:text-purple-600 transition-colors px-3 py-1.5 rounded-lg border border-gray-100 hover:border-purple-200"
          >
            每日战报
          </button>
          <button
            onClick={onDemoStrategyTuning}
            className="text-[11px] text-gray-400 hover:text-purple-600 transition-colors px-3 py-1.5 rounded-lg border border-gray-100 hover:border-purple-200"
          >
            策略微调演示
          </button>
        </div>
      </div>
    </div>
  )
}
