import { useLocation, useNavigate } from 'react-router-dom'

const mainNavItems = [
  { id: 'industry', label: '产业问数', icon: '◎' },
  { id: 'report', label: '报告创作', icon: '☰' },
  { id: 'price', label: '价格预测', icon: '↗', badge: 'BETA' },
  { id: 'enterprise', label: '企业洞察', icon: '◎' },
  { id: 'media', label: '智媒体广场', icon: '⊞' },
  { id: 'moore', label: '摩尔空间', icon: '□' },
]

const recentChats = [
  { id: 'c1', label: '铁矿石价格预测？' },
  { id: 'c2', label: '啊啊啊啊啊…' },
  { id: 'c3', label: '我要一个三年经验的前…' },
  { id: 'c4', label: '创建/生成JD' },
]

export default function Sidebar({ onWanClawClick }) {
  const location = useLocation()
  const navigate = useNavigate()

  const isWanClawActive = location.pathname === '/' || location.pathname === '/worldcup' ||
    location.pathname.startsWith('/match/') || location.pathname === '/exchange'

  return (
    <aside className="w-[200px] h-full flex-shrink-0 flex flex-col"
      style={{ backgroundColor: '#12123a' }}>

      {/* Logo */}
      <div className="px-4 py-4 border-b border-white/10">
        <div className="flex flex-col">
          <span className="text-white font-bold text-sm tracking-wider">万联摩尔</span>
          <span className="text-white/40 text-xs">WANMOL.COM</span>
        </div>
      </div>

      {/* 新对话 */}
      <div className="px-3 py-3">
        <button
          onClick={() => navigate('/')}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-white/70 hover:bg-white/10 transition-colors text-sm"
        >
          <span className="text-lg leading-none">+</span>
          <span>新对话</span>
        </button>
      </div>

      {/* 主导航 */}
      <nav className="flex-1 px-2 overflow-y-auto scrollbar-hide">
        {mainNavItems.map(item => (
          <button
            key={item.id}
            className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-white/50 hover:bg-white/10 hover:text-white/80 transition-colors text-sm mb-0.5 text-left"
          >
            <span className="text-base w-5 text-center leading-none">{item.icon}</span>
            <span className="flex-1">{item.label}</span>
            {item.badge && (
              <span className="text-[10px] px-1.5 py-0.5 rounded font-medium"
                style={{ backgroundColor: 'rgba(124,111,247,0.25)', color: '#7c6ff7' }}>
                {item.badge}
              </span>
            )}
          </button>
        ))}

        {/* WanClaw 主入口 */}
        <button
          onClick={onWanClawClick}
          className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm mt-1 transition-colors text-left"
          style={{
            color: isWanClawActive ? '#7c6ff7' : 'rgba(255,255,255,0.55)',
            backgroundColor: isWanClawActive ? 'rgba(124,111,247,0.12)' : 'transparent',
          }}
        >
          <span className="text-base w-5 text-center leading-none">✦</span>
          <span className={isWanClawActive ? 'font-semibold' : ''}>WanClaw</span>
        </button>

        {/* 最近对话 */}
        <div className="mt-4 mb-4">
          <p className="text-white/25 text-xs px-3 mb-1 uppercase tracking-wider">最近对话</p>
          {recentChats.map(chat => (
            <button
              key={chat.id}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-white/35 hover:bg-white/10 hover:text-white/60 transition-colors text-sm text-left"
            >
              <span className="text-white/25 text-xs">#</span>
              <span className="truncate">{chat.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </aside>
  )
}
