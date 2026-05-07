import { useState } from 'react'
import { currentUser, agentRegistrationInfo } from '../../mock/data'

// status: 'idle' | 'loading' | 'success' | 'error'

export default function AgentRegisterModal({ onConfirm, onCancel }) {
  const [status, setStatus] = useState('idle')

  const handleConfirm = async () => {
    setStatus('loading')
    // 模拟网络请求 1.2s
    await new Promise(r => setTimeout(r, 1200))
    // 90% 成功，10% 失败，方便演示两种状态
    // 实际演示时固定为成功
    setStatus('success')
    setTimeout(() => onConfirm(), 1500)
  }

  const handleSimulateError = () => {
    setStatus('error')
    setTimeout(() => setStatus('idle'), 3000)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* 遮罩 */}
      <div
        className="absolute inset-0"
        style={{ backgroundColor: 'rgba(10, 10, 30, 0.65)', backdropFilter: 'blur(2px)' }}
        onClick={status === 'idle' ? onCancel : undefined}
      />

      {/* 弹窗卡片 */}
      <div className="relative w-[480px] rounded-2xl overflow-hidden shadow-2xl"
        style={{ boxShadow: '0 24px 60px rgba(0,0,0,0.4)' }}>

        {/* ── 顶部 Header ──────────────────────────── */}
        <div
          className="px-8 pt-8 pb-7"
          style={{ background: 'linear-gradient(135deg, #5b4fcf 0%, #2d2b8a 100%)' }}
        >
          {/* 小标签 */}
          <span className="inline-block text-xs font-semibold tracking-widest px-3 py-1 rounded-full border border-white/30 text-white/90 mb-4">
            AGENT REGISTRATION
          </span>

          {/* 大标题 */}
          <h2 className="text-2xl font-bold text-white leading-snug mb-2">
            请求注册 WanClaw World Agent
          </h2>

          {/* 副标题 */}
          <p className="text-sm text-white/70 leading-relaxed">
            首次进入需要为您绑定一个专属智能体身份，用于参与竞猜、订阅模块、记录积分。
          </p>
        </div>

        {/* ── 白色内容区 ──────────────────────────── */}
        <div className="bg-white">

          {/* 信息行 */}
          <div className="px-8 py-5 space-y-3 border-b border-gray-100">
            {[
              { label: '用户 ID', value: agentRegistrationInfo.userId },
              { label: '申请节点', value: agentRegistrationInfo.node },
              { label: '有效期', value: agentRegistrationInfo.validity },
            ].map(({ label, value }) => (
              <div key={label} className="flex items-center justify-between">
                <span className="text-sm text-gray-400">{label}</span>
                <span className="text-sm font-medium text-gray-800">{value}</span>
              </div>
            ))}
          </div>

          {/* 权限列表 */}
          <div className="mx-6 my-5 rounded-xl px-5 py-4" style={{ backgroundColor: '#f7f7fb' }}>
            <p className="text-sm font-semibold text-gray-800 mb-3">请求授权以下权限</p>
            <ul className="space-y-2.5">
              {agentRegistrationInfo.permissions.map((perm, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="text-green-500 font-bold text-base leading-none mt-0.5">✓</span>
                  <span className="text-sm text-gray-700">{perm}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* ── 底部按钮区 ──────────────────────────── */}
          <div className="px-8 pb-7">
            {status === 'success' ? (
              /* 成功状态 */
              <div className="flex items-center justify-center gap-3 py-3.5 rounded-xl"
                style={{ backgroundColor: '#e8fdf0' }}>
                <span className="text-2xl">✅</span>
                <span className="text-green-700 font-medium text-sm">注册成功，正在跳转...</span>
              </div>
            ) : (
              <div className="flex gap-3">
                {/* 暂不注册 */}
                <button
                  onClick={onCancel}
                  disabled={status === 'loading'}
                  className="flex-none px-6 py-3 rounded-xl border text-sm font-medium transition-colors disabled:opacity-40"
                  style={{ borderColor: '#e0e0e0', color: '#666' }}
                >
                  暂不注册
                </button>

                {/* 确认注册 */}
                <button
                  onClick={handleConfirm}
                  disabled={status === 'loading'}
                  className="flex-1 py-3 rounded-xl text-sm font-semibold text-white transition-all disabled:opacity-70"
                  style={{ backgroundColor: '#6B5CE7' }}
                >
                  {status === 'loading' ? (
                    <span className="flex items-center justify-center gap-2">
                      <LoadingSpinner />
                      注册中...
                    </span>
                  ) : '确认注册'}
                </button>
              </div>
            )}

            {/* 演示用：模拟失败按钮（小字、不显眼） */}
            {status === 'idle' && (
              <button
                onClick={handleSimulateError}
                className="w-full text-center text-xs text-gray-300 hover:text-gray-400 mt-3 transition-colors"
              >
                [演示] 模拟网络失败
              </button>
            )}
          </div>
        </div>

        {/* ── 错误 Toast ──────────────────────────── */}
        {status === 'error' && (
          <div
            className="absolute bottom-0 left-0 right-0 flex items-center gap-2 px-6 py-3 text-sm text-white font-medium"
            style={{ backgroundColor: '#e53e3e' }}
          >
            <span>⚠</span>
            <span>注册失败，请检查网络后重试</span>
          </div>
        )}
      </div>
    </div>
  )
}

function LoadingSpinner() {
  return (
    <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
    </svg>
  )
}
