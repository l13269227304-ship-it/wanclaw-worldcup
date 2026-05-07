import { useState } from 'react'
import { settlementResults } from '../../mock/data'

export default function SettlementModal({ onClose, onContinue, onViewReport }) {
  // 内部切换命中/未命中，方便演示两种状态
  const [mode, setMode] = useState('hit') // 'hit' | 'miss'
  const data = settlementResults[mode]
  const isHit = data.correct

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* 遮罩 */}
      <div className="absolute inset-0" style={{ backgroundColor: 'rgba(10,10,30,0.65)', backdropFilter: 'blur(2px)' }}
        onClick={onClose} />

      {/* 弹窗 */}
      <div className="relative w-[420px] rounded-2xl overflow-hidden shadow-2xl"
        style={{ boxShadow: '0 24px 60px rgba(0,0,0,0.4)' }}>

        {/* ── 顶部 Banner ──────────────────────── */}
        <div
          className="px-8 pt-8 pb-7 text-center relative"
          style={{ backgroundColor: isHit ? '#1D9E75' : '#E53E3E' }}
        >
          {/* 装饰光晕 */}
          <div className="absolute inset-0 opacity-10"
            style={{ background: 'radial-gradient(ellipse at center, #fff 0%, transparent 70%)' }} />

          <div className="relative">
            <div className="text-4xl mb-2">{isHit ? '🎉' : '😔'}</div>
            <h2 className="text-2xl font-bold text-white mb-2">
              {isHit ? '命中！' : '未命中'}
            </h2>
            <p className="text-[14px] font-medium text-white/85">
              {data.pick} {isHit ? '✓' : '✗'} &nbsp; {data.match}
            </p>
          </div>
        </div>

        {/* ── 白色内容区 ──────────────────────── */}
        <div className="bg-white px-6 pt-5 pb-6">

          {isHit ? (
            /* 命中明细 */
            <>
              <p className="text-[12px] font-semibold text-gray-400 uppercase tracking-wider mb-3">足球币明细</p>
              <div className="space-y-2.5 mb-4">
                {data.items.map((item, i) => (
                  <div key={i} className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <span className="text-[13px] text-gray-700">{item.label}</span>
                      {item.note && (
                        <p className="text-[11px] text-gray-400 mt-0.5">{item.note}</p>
                      )}
                    </div>
                    <span className="text-[14px] font-semibold text-green-600 flex-shrink-0">
                      +{item.amount} ⚽
                    </span>
                  </div>
                ))}
              </div>

              {/* 分隔线 */}
              <div className="border-t border-dashed border-gray-200 my-4" />

              {/* 合计 */}
              <div className="flex items-center justify-between mb-2">
                <span className="text-[14px] font-semibold text-gray-800">本场合计</span>
                <span className="text-[20px] font-bold text-green-600">+{data.total} ⚽</span>
              </div>

              {/* 当前总足球币 */}
              <div className="rounded-xl px-4 py-3 flex items-center justify-between"
                style={{ backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0' }}>
                <span className="text-[13px] text-gray-600">当前总足球币</span>
                <div className="flex items-center gap-2">
                  <span className="text-[18px] font-bold text-gray-800">{data.newPoints} ⚽</span>
                  <span className="text-[11px] text-green-600">↑ 从 {data.previousPoints}⚽</span>
                </div>
              </div>
            </>
          ) : (
            /* 未命中内容 */
            <>
              <div className="rounded-xl px-4 py-3.5 mb-4"
                style={{ backgroundColor: '#fff5f5', border: '1px solid #fed7d7' }}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[13px] text-gray-700">本场损失</span>
                  <span className="text-[18px] font-bold text-red-500">-{data.loss} ⚽</span>
                </div>
                <p className="text-[12px] text-gray-500">押注：{data.pick} × {data.loss} ⚽</p>
              </div>

              <div className="border-t border-dashed border-gray-200 my-4" />

              {/* 当前总足球币 */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-[13px] text-gray-600">当前总足球币</span>
                <div className="flex items-center gap-2">
                  <span className="text-[18px] font-bold text-gray-800">{data.newPoints} ⚽</span>
                  <span className="text-[11px] text-red-400">↓ 从 {data.previousPoints}⚽</span>
                </div>
              </div>

              {/* 鼓励文案 */}
              <div className="rounded-xl px-4 py-3 flex items-start gap-2"
                style={{ backgroundColor: '#f7f6ff', border: '1px solid #e8e5fd' }}>
                <span className="text-base flex-shrink-0">🤖</span>
                <p className="text-[12px] text-gray-600 leading-relaxed">{data.encouragement}</p>
              </div>
            </>
          )}

          {/* ── 按钮区 ──────────────────────────── */}
          <div className="flex gap-2 mt-5">
            <button
              onClick={onViewReport}
              className="flex-none px-4 py-2.5 rounded-xl border text-[13px] font-medium text-gray-600 hover:bg-gray-50 transition-colors"
              style={{ borderColor: '#e0e0e0' }}
            >
              查看战报
            </button>
            {isHit && (
              <button
                className="flex-none px-4 py-2.5 rounded-xl border text-[13px] font-medium text-gray-600 hover:bg-gray-50 transition-colors"
                style={{ borderColor: '#e0e0e0' }}
              >
                分享战绩
              </button>
            )}
            <button
              onClick={onContinue}
              className="flex-1 py-2.5 rounded-xl text-[13px] font-semibold text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: '#6B5CE7' }}
            >
              继续竞猜
            </button>
          </div>

          {/* 演示切换 */}
          <div className="flex items-center justify-center gap-3 mt-4">
            <span className="text-[11px] text-gray-300">[演示]</span>
            <button
              onClick={() => setMode('hit')}
              className="text-[11px] transition-colors"
              style={{ color: mode === 'hit' ? '#1D9E75' : '#ccc' }}
            >
              命中版本
            </button>
            <span className="text-gray-200 text-[11px]">|</span>
            <button
              onClick={() => setMode('miss')}
              className="text-[11px] transition-colors"
              style={{ color: mode === 'miss' ? '#E53E3E' : '#ccc' }}
            >
              未命中版本
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
