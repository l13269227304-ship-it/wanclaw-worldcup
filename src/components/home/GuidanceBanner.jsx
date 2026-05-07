// onGoToChat 由 HomePage 处理，携带 { state: { firstVisit: true } } 给 ChatPage
export default function GuidanceBanner({ onGoToChat, onDismiss }) {
  return (
    <div
      className="mx-4 mt-3 rounded-lg flex items-center gap-3 px-4 py-3"
      style={{
        backgroundColor: '#EEEDFE',
        borderLeft: '4px solid #6B5CE7',
      }}
    >
      {/* Agent 头像 */}
      <div
        className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
        style={{ backgroundColor: '#7c6ff7' }}
      >
        W
      </div>

      {/* 文字 */}
      <p className="text-[13px] text-gray-700 flex-1 leading-snug">
        <span className="mr-1">🎉</span>
        你的 Agent 已就绪！去和它聊聊竞猜偏好，它会根据你的想法制定押注策略。
      </p>

      {/* 去对话按钮 */}
      <button
        onClick={onGoToChat}
        className="flex-shrink-0 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-opacity hover:opacity-90"
        style={{ backgroundColor: '#6B5CE7' }}
      >
        去对话 →
      </button>

      {/* 关闭 */}
      <button
        onClick={onDismiss}
        className="flex-shrink-0 text-gray-400 hover:text-gray-600 transition-colors text-base leading-none px-1"
      >
        ×
      </button>
    </div>
  )
}
