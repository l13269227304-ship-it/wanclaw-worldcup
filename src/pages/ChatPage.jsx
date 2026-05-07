import { useState, useRef, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import {
  dailyReport,
  initialChatMessages,
  agentAutoReplies,
  firstTimeInquiry,
  strategyTuning,
} from '../mock/data'

// ── 工具 ──────────────────────────────────────────────────
let _id = 200
const uid = () => `m${++_id}`
function nowTime() {
  const d = new Date()
  return `今天 ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
}

// ── 每日战报卡片 ──────────────────────────────────────────
function DailyReportCard() {
  const r = dailyReport
  return (
    <div className="rounded-xl overflow-hidden border border-gray-100 bg-white" style={{ maxWidth: 380 }}>
      <div className="px-4 py-3 border-b border-gray-100 flex items-center gap-2"
        style={{ backgroundColor: '#f7f6ff' }}>
        <span>📊</span>
        <span className="text-[13px] font-semibold text-gray-800">每日战报 · {r.date}</span>
      </div>
      <div className="px-4 py-3 space-y-4">
        <section>
          <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">昨日总结</p>
          <div className="flex flex-wrap gap-x-3 gap-y-1 text-[12px] text-gray-600 mb-1.5">
            <span>参与 <strong>{r.yesterday.participated}</strong> 场</span>
            <span className="text-gray-200">|</span>
            <span>命中 <strong>{r.yesterday.correct}</strong> 场</span>
            <span className="text-gray-200">|</span>
            <span>命中率 <strong style={{ color: '#5b4fcf' }}>{r.yesterday.hitRate}%</strong></span>
          </div>
          <p className="text-[12px] text-gray-500">
            足球币变动：
            <span className="text-green-600 font-medium">+{r.yesterday.gained} ⚽</span>
            {' / '}
            <span className="text-red-400 font-medium">-{r.yesterday.lost} ⚽</span>
            {' '}| 当前余额：<strong>{r.yesterday.balance} ⚽</strong>
          </p>
        </section>
        <section>
          <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">原因解析</p>
          <div className="space-y-2.5">
            {r.analysis.map((item, i) => (
              <div key={i}>
                <div className="flex items-center gap-1.5 mb-0.5">
                  <span>{item.correct ? '✅' : '❌'}</span>
                  <span className="text-[12px] font-medium text-gray-700">
                    {item.match} — 押注{item.pick}{item.correct ? ' 命中' : ' 未命中'}
                  </span>
                </div>
                <p className="text-[11px] text-gray-400 pl-6 leading-relaxed">→ {item.reason}</p>
              </div>
            ))}
          </div>
        </section>
        <section>
          <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">今日赛事</p>
          <div className="space-y-1.5">
            {r.todayMatches.map((m, i) => (
              <div key={i} className="flex items-center gap-2 text-[12px] text-gray-600">
                <span>📅</span>
                <span className="font-medium w-12">{m.time}</span>
                <span>{m.home} vs {m.away}</span>
                <span className="text-gray-400 text-[11px]">· {m.group}</span>
              </div>
            ))}
          </div>
          <p className="text-[11px] text-gray-400 mt-1.5">（共 {r.todayMatches.length} 场可竞猜）</p>
        </section>
        <section>
          <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">今日策略</p>
          <p className="text-[12px] text-gray-600 mb-1.5">我计划押注：</p>
          <div className="space-y-2">
            {r.strategy.map((s, i) => (
              <div key={i} className="pl-2 border-l-2 border-purple-200">
                <p className="text-[12px] text-gray-700">
                  <span className="font-medium">· {s.home} vs {s.away}</span> → {s.pick}
                </p>
                <p className="text-[11px] text-gray-400 mt-0.5">理由：{s.reason}</p>
              </div>
            ))}
          </div>
          <p className="text-[12px] text-gray-500 mt-2">预计消耗约 <strong>{r.estimatedPoints} ⚽</strong></p>
        </section>
        <p className="text-[12px] text-gray-500 border-t border-gray-100 pt-3">
          有任何想法告诉我，我会在赛前参考你的意见 💬
        </p>
      </div>
    </div>
  )
}

// ── 首次问询确认卡片 ──────────────────────────────────────
function ConfirmationCard() {
  const { confirmation } = firstTimeInquiry
  return (
    <div className="rounded-xl overflow-hidden border border-green-100 bg-white" style={{ maxWidth: 360 }}>
      <div className="px-4 py-3 flex items-center gap-2"
        style={{ backgroundColor: '#e8fdf0', borderBottom: '1px solid #b9f0cc' }}>
        <span className="text-lg">✅</span>
        <span className="text-[13px] font-semibold text-green-800">已记录你的偏好！</span>
      </div>
      <div className="px-4 py-3">
        <div className="mb-3">
          <p className="text-[11px] text-gray-400 mb-1.5">初始风格</p>
          <span className="text-[13px] font-bold px-2.5 py-1 rounded-full"
            style={{ backgroundColor: '#f0effe', color: '#5b4fcf' }}>
            {confirmation.style}
          </span>
        </div>
        <ul className="space-y-1.5 mb-4">
          {confirmation.traits.map((t, i) => (
            <li key={i} className="flex items-start gap-2 text-[12px] text-gray-600">
              <span className="text-purple-400 mt-0.5 flex-shrink-0">·</span>
              <span>{t}</span>
            </li>
          ))}
        </ul>
        <p className="text-[12px] text-gray-500 border-t border-gray-100 pt-3 leading-relaxed">
          {confirmation.closing}
        </p>
      </div>
    </div>
  )
}

// ── 策略微调确认卡片 ──────────────────────────────────────
function StrategyTuningCard() {
  const s = strategyTuning.confirmation
  return (
    <div className="rounded-xl overflow-hidden border border-purple-100 bg-white" style={{ maxWidth: 380 }}>
      <div className="px-4 py-3 flex items-center gap-2"
        style={{ backgroundColor: '#f0effe', borderBottom: '1px solid #e8e5fd' }}>
        <span className="text-lg">🎯</span>
        <span className="text-[13px] font-semibold" style={{ color: '#5b4fcf' }}>{s.title}</span>
      </div>
      <div className="px-4 py-3">
        <div className="mb-3">
          <p className="text-[11px] text-gray-400 mb-1">调整风格</p>
          <span className="text-[13px] font-bold px-2.5 py-1 rounded-full"
            style={{ backgroundColor: '#f0effe', color: '#5b4fcf' }}>
            {s.style}
          </span>
        </div>
        <div className="mb-3">
          <p className="text-[11px] text-gray-400 mb-1">新策略</p>
          <p className="text-[13px] font-semibold text-gray-700">{s.summary}</p>
        </div>
        <ul className="space-y-1.5 mb-4">
          {s.changes.map((c, i) => (
            <li key={i} className="flex items-start gap-2 text-[12px] text-gray-600">
              <span className="text-purple-400 mt-0.5 flex-shrink-0">·</span>
              <span>{c}</span>
            </li>
          ))}
        </ul>
        <p className="text-[12px] text-gray-500 border-t border-gray-100 pt-3 leading-relaxed">
          {s.closing}
        </p>
      </div>
    </div>
  )
}

// ── 消息气泡 ──────────────────────────────────────────────
function AgentBubble({ msg }) {
  return (
    <div className="flex items-start gap-2.5 mb-5">
      <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-[11px] font-bold flex-shrink-0 mt-1"
        style={{ backgroundColor: '#7c6ff7' }}>W</div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1.5">
          <span className="text-[12px] font-semibold text-gray-700">Wan-Agent</span>
          <span className="text-[10px] px-1.5 py-0.5 rounded"
            style={{ backgroundColor: '#f0effe', color: '#7c6ff7' }}>数据派</span>
          <span className="text-[11px] text-gray-400">{msg.time}</span>
        </div>
        {msg.contentType === 'daily-report' ? <DailyReportCard /> :
         msg.contentType === 'confirmation' ? <ConfirmationCard /> :
         msg.contentType === 'strategy-tuning' ? <StrategyTuningCard /> : (
          <div className="rounded-2xl rounded-tl-sm px-4 py-2.5 inline-block max-w-sm bg-white border border-gray-100">
            <p className="text-[13px] text-gray-700 leading-relaxed whitespace-pre-line">{msg.text}</p>
          </div>
        )}
      </div>
    </div>
  )
}

function UserBubble({ msg, isInquiryAnswer }) {
  return (
    <div className="flex justify-end mb-5">
      <div className="max-w-xs">
        <div className="text-right mb-1">
          <span className="text-[11px] text-gray-400">{msg.time}</span>
        </div>
        <div className="rounded-2xl rounded-tr-sm px-4 py-2.5"
          style={{
            backgroundColor: isInquiryAnswer ? '#5b4fcf' : '#6B5CE7',
            boxShadow: isInquiryAnswer ? '0 2px 8px rgba(91,79,207,0.35)' : 'none',
          }}>
          <p className="text-[13px] text-white leading-relaxed">{msg.text}</p>
        </div>
      </div>
    </div>
  )
}

// ── 快捷选项芯片 ──────────────────────────────────────────
function QuickReplyChips({ options, onSelect }) {
  return (
    <div className="px-4 pb-2 bg-white border-t border-gray-50">
      <p className="text-[11px] text-gray-400 mb-2 pt-2">快捷选择：</p>
      <div className="flex flex-wrap gap-2 pb-1">
        {options.map(opt => (
          <button
            key={opt.key}
            onClick={() => onSelect(`${opt.key}. ${opt.label}`)}
            className="text-[12px] px-3 py-1.5 rounded-full border transition-all hover:shadow-sm active:scale-95"
            style={{ borderColor: '#c5bff7', color: '#5b4fcf', backgroundColor: '#f7f6ff' }}
          >
            <span className="font-bold mr-1">{opt.key}.</span>{opt.label}
          </button>
        ))}
      </div>
    </div>
  )
}

// ── 主页面 ────────────────────────────────────────────────
export default function ChatPage({ onNavigateToWorld, onNavigateToWorldCup }) {
  const location = useLocation()
  const navigate = useNavigate()
  const isFirstVisit = location.state?.firstVisit === true
  const isStrategyTuning = location.state?.strategyTuning === true
  const showDailyReport = location.state?.showDailyReport === true

  const [inquiryStep, setInquiryStep] = useState(isFirstVisit ? 0 : 3)
  const [tuningStep, setTuningStep] = useState(isStrategyTuning ? 0 : -1)

  const getInitialMessages = () => {
    if (isFirstVisit) {
      return [{
        id: uid(), type: 'agent', time: '刚刚',
        contentType: 'text',
        text: firstTimeInquiry.questions[0].text,
      }]
    }
    if (isStrategyTuning) {
      return [{
        id: uid(), type: 'agent', time: '刚刚',
        contentType: 'text',
        text: strategyTuning.questions[0].text,
      }]
    }
    return initialChatMessages
  }

  const [messages, setMessages] = useState(getInitialMessages)

  // 演示：当从外部触发每日战报时，自动插入消息
  useEffect(() => {
    if (showDailyReport) {
      setMessages(prev => {
        if (prev.some(m => m.contentType === 'daily-report')) return prev
        return [...prev, {
          id: uid(), type: 'agent', time: nowTime(), contentType: 'daily-report',
        }]
      })
    }
  }, [showDailyReport])

  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const bottomRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  const handleQuickReply = (text) => {
    const t = nowTime()
    const userMsg = { id: uid(), type: 'user', time: t, contentType: 'text', text, isInquiryAnswer: true }
    setMessages(prev => [...prev, userMsg])
    setIsTyping(true)

    setTimeout(() => {
      // 首次问询流程
      if (isFirstVisit && inquiryStep < firstTimeInquiry.questions.length) {
        const nextStep = inquiryStep + 1
        let agentMsg
        if (nextStep < firstTimeInquiry.questions.length) {
          agentMsg = {
            id: uid(), type: 'agent', time: t,
            contentType: 'text',
            text: firstTimeInquiry.questions[nextStep].text,
          }
        } else {
          agentMsg = { id: uid(), type: 'agent', time: t, contentType: 'confirmation' }
        }
        setMessages(prev => [...prev, agentMsg])
        setInquiryStep(nextStep)
      }
      // 策略微调流程
      else if (isStrategyTuning && tuningStep < strategyTuning.questions.length) {
        const nextStep = tuningStep + 1
        let agentMsg
        if (nextStep < strategyTuning.questions.length) {
          agentMsg = {
            id: uid(), type: 'agent', time: t,
            contentType: 'text',
            text: strategyTuning.questions[nextStep].text,
          }
        } else {
          agentMsg = { id: uid(), type: 'agent', time: t, contentType: 'strategy-tuning' }
        }
        setMessages(prev => [...prev, agentMsg])
        setTuningStep(nextStep)
      }
      setIsTyping(false)
    }, 1000)
  }

  const handleSend = () => {
    const text = input.trim()
    if (!text) return
    const t = nowTime()
    const userMsg = { id: uid(), type: 'user', time: t, contentType: 'text', text }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setIsTyping(true)

    setTimeout(() => {
      const reply = agentAutoReplies[Math.floor(Math.random() * agentAutoReplies.length)]
      setMessages(prev => [...prev, { id: uid(), type: 'agent', time: t, contentType: 'text', text: reply }])
      setIsTyping(false)
    }, 1200)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend() }
  }

  const currentOptions = (() => {
    if (isTyping) return null
    if (isFirstVisit && inquiryStep < firstTimeInquiry.questions.length) {
      return firstTimeInquiry.questions[inquiryStep].options
    }
    if (isStrategyTuning && tuningStep < strategyTuning.questions.length) {
      return strategyTuning.questions[tuningStep].options
    }
    return null
  })()

  const isInquiryDone = inquiryStep >= firstTimeInquiry.questions.length
  const isTuningDone = tuningStep >= strategyTuning.questions.length

  const headerTag = (() => {
    if (isFirstVisit && !isInquiryDone) return { label: '初始化中', color: '#f59e0b', bg: '#fff8f0' }
    if (isStrategyTuning && !isTuningDone) return { label: '策略微调中', color: '#5b4fcf', bg: '#f0effe' }
    return null
  })()

  return (
    <div className="flex h-full" style={{ backgroundColor: '#f0f0f6' }}>
      {/* 左侧：对话区域 */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* 顶部对话标题栏 */}
        <div className="flex-shrink-0 bg-white border-b border-gray-100 px-5 py-3 flex items-center justify-between"
          style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.05)' }}>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-[12px] font-bold"
              style={{ backgroundColor: '#7c6ff7' }}>W</div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[14px] font-semibold text-gray-800">WanClaw</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full font-medium"
                  style={{ backgroundColor: '#f0effe', color: '#7c6ff7' }}>数据派</span>
                {headerTag && (
                  <span className="text-[10px] px-2 py-0.5 rounded-full font-medium"
                    style={{ backgroundColor: headerTag.bg, color: headerTag.color }}>{headerTag.label}</span>
                )}
              </div>
              <p className="text-[11px] text-gray-400">世界杯竞猜助手</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
            <span className="text-[11px] text-gray-400">在线</span>
          </div>
        </div>

        {/* 首次问询进度条 */}
        {isFirstVisit && !isInquiryDone && (
          <div className="flex-shrink-0 bg-white border-b border-gray-50 px-5 py-2 flex items-center gap-3">
            <span className="text-[11px] text-gray-400">偏好问询</span>
            <div className="flex gap-1.5 flex-1">
              {firstTimeInquiry.questions.map((_, i) => (
                <div key={i} className="flex-1 h-1 rounded-full transition-all"
                  style={{ backgroundColor: i <= inquiryStep ? '#7c6ff7' : '#e5e5f0' }} />
              ))}
            </div>
            <span className="text-[11px] text-gray-400">
              {inquiryStep + 1} / {firstTimeInquiry.questions.length}
            </span>
          </div>
        )}

        {/* 策略微调进度条 */}
        {isStrategyTuning && !isTuningDone && (
          <div className="flex-shrink-0 bg-white border-b border-gray-50 px-5 py-2 flex items-center gap-3">
            <span className="text-[11px] text-gray-400">策略微调</span>
            <div className="flex gap-1.5 flex-1">
              {strategyTuning.questions.map((_, i) => (
                <div key={i} className="flex-1 h-1 rounded-full transition-all"
                  style={{ backgroundColor: i <= tuningStep ? '#7c6ff7' : '#e5e5f0' }} />
              ))}
            </div>
            <span className="text-[11px] text-gray-400">
              {tuningStep + 1} / {strategyTuning.questions.length}
            </span>
          </div>
        )}

        {/* 消息区域 */}
        <div className="flex-1 overflow-y-auto px-5 pt-5 pb-2">
          <div className="max-w-2xl mx-auto">
            {messages.map(msg =>
              msg.type === 'agent'
                ? <AgentBubble key={msg.id} msg={msg} />
                : <UserBubble key={msg.id} msg={msg} isInquiryAnswer={msg.isInquiryAnswer} />
            )}

            {isTyping && (
              <div className="flex items-start gap-2.5 mb-5">
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-[11px] font-bold"
                  style={{ backgroundColor: '#7c6ff7' }}>W</div>
                <div className="rounded-2xl rounded-tl-sm px-4 py-3 bg-white border border-gray-100">
                  <div className="flex gap-1 items-center">
                    {[0, 150, 300].map(d => (
                      <span key={d} className="w-2 h-2 rounded-full bg-gray-300 animate-bounce"
                        style={{ animationDelay: `${d}ms` }} />
                    ))}
                  </div>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>
        </div>

        {/* 快捷选项（首次问询模式） */}
        {currentOptions && <QuickReplyChips options={currentOptions} onSelect={handleQuickReply} />}

        {/* WanClaw 风格输入区 */}
        <div className="flex-shrink-0 bg-white border-t border-gray-100 px-4 pt-3 pb-4">
          <div className="max-w-2xl mx-auto">
            {/* 输入框行 */}
            <div className="flex items-center gap-2 rounded-2xl border border-gray-200 bg-gray-50 px-3 py-2.5
              focus-within:border-purple-300 focus-within:bg-white transition-all">
              {/* 附件按钮 */}
              <button className="flex-shrink-0 text-gray-300 hover:text-gray-500 transition-colors p-1">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
                </svg>
              </button>
              {/* 文本输入 */}
              <textarea
                ref={inputRef}
                rows={1}
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="发送给 WanClaw"
                className="flex-1 bg-transparent text-[13px] text-gray-700 placeholder-gray-400 resize-none outline-none leading-relaxed"
                style={{ maxHeight: 100 }}
              />
              {/* 圆形发送按钮 */}
              <button
                onClick={handleSend}
                disabled={!input.trim() || isTyping}
                className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white transition-all disabled:opacity-35"
                style={{ backgroundColor: '#6B5CE7' }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                </svg>
              </button>
            </div>

            {/* 功能胶囊按钮行 */}
            <div className="flex items-center gap-2 mt-2.5 px-1">
              <button className="flex items-center gap-1 text-[12px] px-3 py-1 rounded-full border transition-colors hover:bg-gray-50"
                style={{ borderColor: '#d8d5f0', color: '#7c6ff7' }}>
                产业技能
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
              <button className="flex items-center gap-1 text-[12px] px-3 py-1 rounded-full border transition-colors hover:bg-gray-50"
                style={{ borderColor: '#d8d5f0', color: '#7c6ff7' }}>
                快捷指令
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 右侧：常驻模块面板 */}
      <div className="w-[280px] flex-shrink-0 bg-white border-l border-gray-100 flex flex-col overflow-y-auto">
        {/* 面板标题 */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
          <span className="text-[14px] font-semibold text-gray-800">设置</span>
          <button className="text-gray-300 hover:text-gray-500 text-lg leading-none">×</button>
        </div>

        {/* Tabs */}
        <div className="flex px-4 pt-3 pb-2 gap-2">
          <button className="text-[12px] px-3 py-1 rounded-full font-medium"
            style={{ backgroundColor: '#f0effe', color: '#7c6ff7' }}>
            WanClaw World
          </button>
          <button className="text-[12px] px-3 py-1 rounded-full text-gray-400 hover:text-gray-600 transition-colors">
            便捷通道
          </button>
          <button className="text-[12px] px-3 py-1 rounded-full text-gray-400 hover:text-gray-600 transition-colors">
            基础设置
          </button>
        </div>

        <div className="px-4 py-3 space-y-4">
          {/* 介绍文字 */}
          <p className="text-[12px] text-gray-500 leading-relaxed">
            WanClaw World 是把 AI 能力封装为可订阅模块的工作台，从行情速览到团队竞猜，让 WanClaw 主动陪你完成日常工作。
          </p>

          {/* WanClaw World 卡片 */}
          <button
            onClick={onNavigateToWorld}
            className="w-full flex items-center justify-between rounded-xl border border-gray-100 px-4 py-3 text-left transition-colors hover:bg-purple-50/30"
          >
            <div className="flex items-center gap-2">
              <span>✦</span>
              <span className="text-[13px] font-medium text-gray-700">WanClaw World</span>
            </div>
            <span className="text-[10px] px-2 py-0.5 rounded-full font-bold"
              style={{ backgroundColor: '#e8e5fd', color: '#6B5CE7' }}>
              NEW
            </span>
          </button>

          {/* 已上架模块 */}
          <div>
            <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <span className="w-1 h-3 rounded-full" style={{ backgroundColor: '#7c6ff7' }} />
              已上架模块
            </p>
            <div className="space-y-1">
              <button
                onClick={onNavigateToWorldCup}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors hover:bg-purple-50/30"
              >
                <span className="text-base">↗</span>
                <span className="flex-1 text-[13px] text-gray-700">世界杯竞猜</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded font-bold"
                  style={{ backgroundColor: 'rgba(255,107,53,0.12)', color: '#ff6b35' }}>HOT</span>
                <span className="text-gray-300 text-xs">›</span>
              </button>
              <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors hover:bg-gray-50">
                <span className="text-base">↗</span>
                <span className="flex-1 text-[13px] text-gray-700">盘前晨报</span>
                <span className="text-gray-300 text-xs">›</span>
              </button>
              <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors hover:bg-gray-50">
                <span className="text-base">⊞</span>
                <span className="flex-1 text-[13px] text-gray-700">KPI 看板</span>
                <span className="text-gray-300 text-xs">›</span>
              </button>
              <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors hover:bg-gray-50">
                <span className="text-base">💬</span>
                <span className="flex-1 text-[13px] text-gray-700">会议纪要</span>
                <span className="text-gray-300 text-xs">›</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
