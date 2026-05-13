import { useState } from 'react'

const PLANS = [
  {
    id: 'monthly',
    name: '月度会员',
    price: '¥99',
    unit: '/月',
    rec: false,
    wanclaw: false,
    perks: [
      '开通会员后，1000积分立即到账，有效期30天',
      '每日登录可领取双倍积分',
      '头像旁边展示VIP专属尊贵标识',
      '使用高级功能时，积分消耗享受9折优惠',
    ],
  },
  {
    id: 'yearly',
    name: '年度会员',
    price: '¥1088',
    unit: '/年',
    rec: true,
    wanclaw: false,
    perks: [
      '开通会员后，12800积分立即到账，有效期1年',
      '每日登录可领取双倍积分',
      '头像旁边展示VIP专属尊贵标识',
      '使用高级功能时，积分消耗享受8折优惠',
    ],
  },
  {
    id: 'wanclaw',
    name: '月度会员',
    price: '¥199',
    unit: '/月',
    rec: false,
    wanclaw: true,
    perks: [
      '开通会员后，1000积分立即到账，有效期30天',
      '每日登录可领取双倍积分',
      '头像旁边展示VIP专属尊贵标识',
      '使用高级功能时，积分消耗享受9折优惠',
      '一键部署云端WanClaw，拥有24小时在线的专属助理',
    ],
  },
]

const FEATURES = [
  { icon: '🦞', title: '标准 Claw 底座', desc: '开放的底层架构，支持自定义模块扩展，适配多样化场景需求' },
  { icon: '❤️', title: '即开即用', desc: '无需复杂配置，一键激活服务降低技术门槛，高效助理任务处理' },
  { icon: '☁️', title: '云端部署', desc: '提供持续稳定的决策辅助与问题处理能力' },
  { icon: '📋', title: '产业 Skill 助力', desc: '万联摩尔-产业问答作为预置 skill，实现产业数据精准问询' },
]

// view: 'landing' | 'plans'
// dialog: null | 'buyConfirm' | 'trial'
export default function WanClawGatePage({ onPurchase, onTrial }) {
  const [view, setView] = useState('landing')
  const [dialog, setDialog] = useState(null)

  if (view === 'plans') {
    return (
      <div className="min-h-screen" style={{ backgroundColor: '#f5f4fa' }}>
        {/* Header */}
        <div className="flex items-center gap-3 px-6 py-4 bg-white border-b border-gray-100">
          <button
            onClick={() => setView('landing')}
            className="text-gray-500 hover:text-gray-800 text-xl font-light"
          >
            ‹
          </button>
          <span className="text-[16px] font-bold text-gray-900">开通会员</span>
        </div>

        {/* Tab */}
        <div className="flex gap-6 px-6 pt-5 pb-0 bg-white border-b border-gray-100">
          <button className="text-[14px] font-semibold pb-3 border-b-2"
            style={{ color: '#7c6ff7', borderColor: '#7c6ff7' }}>个人版</button>
          <button className="text-[14px] text-gray-400 font-medium pb-3 border-b-2 border-transparent">企业版</button>
        </div>

        {/* Plans */}
        <div className="flex gap-4 px-6 pt-6 pb-4 overflow-x-auto">
          {PLANS.map(p => (
            <div
              key={p.id}
              className="flex-shrink-0 rounded-2xl p-5 flex flex-col"
              style={{
                width: 220,
                border: p.rec ? '2px solid #7c6ff7' : '2px solid #e5e7eb',
                background: '#fff',
                position: 'relative',
              }}
            >
              {p.wanclaw && (
                <span className="absolute top-3 right-3 text-[10px] font-bold px-2 py-0.5 rounded-full"
                  style={{ background: '#ede9fc', color: '#6B5CE7' }}>WanClaw版</span>
              )}
              <div className="text-[16px] font-bold text-gray-900 mb-1">{p.name}</div>
              <div className="mb-4">
                <span className="text-[28px] font-bold" style={{ color: p.rec ? '#7c6ff7' : '#1f2937' }}>{p.price}</span>
                <span className="text-[12px] text-gray-400">{p.unit}</span>
              </div>
              <div className="border-t border-gray-100 pt-3 flex flex-col gap-2 flex-1 mb-4">
                {p.perks.map((pk, i) => (
                  <div key={i} className="flex gap-2 text-[12px] text-gray-500">
                    <span style={{ color: '#7c6ff7', flexShrink: 0 }}>✓</span>
                    {pk}
                  </div>
                ))}
              </div>
              <button
                onClick={() => onPurchase(p.id)}
                className="w-full py-2.5 rounded-xl text-[13px] font-semibold text-white"
                style={{ background: '#6B5CE7' }}
              >
                立即购买
              </button>
            </div>
          ))}
        </div>
        <p className="text-center text-[11px] text-gray-400 pb-6">
          注：一经成功购买并开通后即视为成功消费，不支持退款
        </p>
      </div>
    )
  }

  // Landing view
  return (
    <div className="min-h-screen bg-white relative">
      {/* Hero */}
      <div className="text-center px-8 pt-12 pb-8">
        <h1 className="text-[28px] font-bold mb-2" style={{ color: '#12123a' }}>WanClaw</h1>
        <p className="text-[15px] text-gray-600">7*24小时在线的专属智能助手</p>
      </div>

      {/* Buttons */}
      <div className="flex gap-4 justify-center px-10 mb-8">
        <button
          onClick={() => setDialog('trial')}
          className="px-8 py-2.5 rounded-lg text-[14px] font-semibold transition-colors"
          style={{ border: '1.5px solid #dc2626', color: '#dc2626', background: '#fff' }}
        >
          免费体验
        </button>
        <button
          onClick={() => setDialog('buyConfirm')}
          className="px-8 py-2.5 rounded-lg text-[14px] font-semibold transition-colors"
          style={{ border: '1.5px solid #dc2626', color: '#dc2626', background: '#fff' }}
        >
          立即创建
        </button>
      </div>

      {/* Illustration */}
      <div className="mx-8 mb-8 rounded-2xl overflow-hidden relative py-8"
        style={{ background: 'linear-gradient(135deg,#ede9fc,#f5f3ff)' }}>
        <div className="absolute top-3 right-4 text-[11px] font-bold px-3 py-1 rounded-full bg-white"
          style={{ color: '#7c6ff7' }}>WanClaw</div>
        <div className="text-center text-[72px]">🦞</div>
        <div className="text-center text-[12px] font-semibold mt-1" style={{ color: '#7c6ff7' }}>
          你的专属 AI 数字经纪人
        </div>
      </div>

      {/* Feature cards */}
      <div className="px-8 pb-10">
        <p className="text-[13px] text-gray-400 mb-4">为什么选择 WanClaw</p>
        <div className="grid grid-cols-4 gap-3">
          {FEATURES.map((f, i) => (
            <div key={i} className="bg-gray-50 rounded-xl p-4">
              <div className="text-[28px] mb-2">{f.icon}</div>
              <div className="text-[13px] font-bold text-gray-900 mb-1">{f.title}</div>
              <div className="text-[12px] text-gray-400 leading-relaxed">{f.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Buy confirm dialog */}
      {dialog === 'buyConfirm' && (
        <div className="fixed inset-0 flex items-center justify-center z-50"
          style={{ background: 'rgba(0,0,0,0.45)' }}
          onClick={e => { if (e.target === e.currentTarget) setDialog(null) }}>
          <div className="bg-white rounded-2xl p-6 mx-8 w-full max-w-sm">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[16px] font-bold text-gray-900">体验 WanClaw</span>
              <button onClick={() => setDialog(null)} className="text-gray-400 text-xl">×</button>
            </div>
            <p className="text-[13px] text-gray-600 leading-relaxed mb-5">
              此功能需要【月度会员（WanClaw版）】权益，开通或续费后即可使用，是否确定操作？
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setDialog(null)}
                className="flex-1 py-2.5 rounded-xl border border-gray-200 text-[13px] text-gray-600 font-medium"
              >取消</button>
              <button
                onClick={() => { setDialog(null); setView('plans') }}
                className="flex-1 py-2.5 rounded-xl text-[13px] font-semibold text-white"
                style={{ background: '#6B5CE7' }}
              >确定</button>
            </div>
          </div>
        </div>
      )}

      {/* Trial agreement dialog */}
      {dialog === 'trial' && (
        <div className="fixed inset-0 flex items-center justify-center z-50"
          style={{ background: 'rgba(0,0,0,0.45)' }}
          onClick={e => { if (e.target === e.currentTarget) setDialog(null) }}>
          <div className="bg-white rounded-2xl p-6 mx-8 w-full max-w-sm">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[16px] font-bold text-gray-900">免费体验协议</span>
              <button onClick={() => setDialog(null)} className="text-gray-400 text-xl">×</button>
            </div>
            <div className="rounded-xl p-4 mb-5 space-y-2" style={{ background: '#faf9ff' }}>
              {[
                '免费体验期限为 <b>30天</b>，自首次开通之日起计算',
                '体验期内可使用 WanClaw 全部基础功能',
                '体验期满后，对话记录及个性化配置将自动清除',
                '体验期内不可叠加购买，如需升级可随时开通正式版',
                '平台有权在不另行通知的情况下调整体验条款',
              ].map((t, i) => (
                <div key={i} className="flex gap-2 text-[12px] text-gray-500 leading-relaxed">
                  <span style={{ color: '#7c6ff7', flexShrink: 0 }}>·</span>
                  <span dangerouslySetInnerHTML={{ __html: t }} />
                </div>
              ))}
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setDialog(null)}
                className="flex-1 py-2.5 rounded-xl border border-gray-200 text-[13px] text-gray-600 font-medium"
              >拒绝</button>
              <button
                onClick={onTrial}
                className="flex-1 py-2.5 rounded-xl text-[13px] font-semibold text-white"
                style={{ background: '#6B5CE7' }}
              >接受并开始体验</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
