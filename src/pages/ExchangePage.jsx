import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { rewardItems, exchangePool, currentUser, footballCoinRate } from '../mock/data'

// ── 二次确认弹窗（奖品兑换） ────────────────────────────────
function ConfirmDialog({ item, coins, onConfirm, onCancel }) {
  const remaining = coins - item.required
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0" style={{ backgroundColor: 'rgba(10,10,30,0.5)', backdropFilter: 'blur(2px)' }}
        onClick={onCancel} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-[340px] overflow-hidden"
        style={{ boxShadow: '0 20px 50px rgba(0,0,0,0.3)' }}>
        {/* 头部 */}
        <div className="px-6 pt-6 pb-4 border-b border-gray-100">
          <div className="text-2xl mb-2">{item.icon}</div>
          <h3 className="text-[15px] font-semibold text-gray-800 mb-1">确认兑换</h3>
          <p className="text-[13px] text-gray-500 leading-relaxed">
            消耗 <span className="font-semibold text-gray-800">{item.required} 足球币</span> 兑换
            <span className="font-semibold text-gray-800">「{item.name}」</span>
          </p>
        </div>
        {/* 余额预览 */}
        <div className="px-6 py-4 space-y-2">
          <div className="flex justify-between text-[13px]">
            <span className="text-gray-500">当前足球币</span>
            <span className="font-semibold text-gray-800">{coins} ⚽</span>
          </div>
          <div className="flex justify-between text-[13px]">
            <span className="text-gray-500">兑换消耗</span>
            <span className="font-semibold text-red-500">-{item.required} ⚽</span>
          </div>
          <div className="border-t border-dashed border-gray-200 my-1" />
          <div className="flex justify-between text-[13px]">
            <span className="text-gray-500">兑换后余额</span>
            <span className="font-bold" style={{ color: '#5b4fcf' }}>{remaining} ⚽</span>
          </div>
        </div>
        {/* 按钮 */}
        <div className="px-6 pb-6 flex gap-3">
          <button onClick={onCancel}
            className="flex-1 py-2.5 rounded-xl border text-[13px] font-medium text-gray-600 hover:bg-gray-50 transition-colors"
            style={{ borderColor: '#e0e0e0' }}>
            取消
          </button>
          <button onClick={onConfirm}
            className="flex-1 py-2.5 rounded-xl text-[13px] font-semibold text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: '#6B5CE7' }}>
            确认兑换
          </button>
        </div>
      </div>
    </div>
  )
}

// ── 足球币转积分确认弹窗 ────────────────────────────────────
function ConvertDialog({ coins, onConfirm, onCancel }) {
  const [amount, setAmount] = useState('')
  const num = parseInt(amount, 10) || 0
  const valid = num > 0 && num <= coins
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0" style={{ backgroundColor: 'rgba(10,10,30,0.5)', backdropFilter: 'blur(2px)' }}
        onClick={onCancel} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-[340px] overflow-hidden"
        style={{ boxShadow: '0 20px 50px rgba(0,0,0,0.3)' }}>
        <div className="px-6 pt-6 pb-4 border-b border-gray-100">
          <h3 className="text-[15px] font-semibold text-gray-800 mb-1">足球币 → 积分</h3>
          <p className="text-[13px] text-gray-500">比例 1 : {footballCoinRate}，不可逆转</p>
        </div>
        <div className="px-6 py-4 space-y-3">
          <div className="flex justify-between text-[13px]">
            <span className="text-gray-500">当前足球币</span>
            <span className="font-semibold text-gray-800">{coins} ⚽</span>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="number"
              value={amount}
              onChange={e => setAmount(e.target.value)}
              placeholder="输入兑换数量"
              className="flex-1 text-[13px] px-3 py-2 rounded-lg border border-gray-200 outline-none focus:border-purple-300"
            />
            <button
              onClick={() => setAmount(String(coins))}
              className="text-[11px] px-2 py-1 rounded border border-gray-200 text-gray-500 hover:text-purple-600"
            >全部</button>
          </div>
          {valid && (
            <p className="text-[12px] text-gray-500">
              可兑换 <span className="font-bold" style={{ color: '#5b4fcf' }}>{num * footballCoinRate} 积分</span>
            </p>
          )}
          {num > coins && (
            <p className="text-[12px] text-red-400">数量超出持有余额</p>
          )}
        </div>
        <div className="px-6 pb-6 flex gap-3">
          <button onClick={onCancel}
            className="flex-1 py-2.5 rounded-xl border text-[13px] font-medium text-gray-600 hover:bg-gray-50 transition-colors"
            style={{ borderColor: '#e0e0e0' }}>
            取消
          </button>
          <button
            onClick={() => valid && onConfirm(num)}
            disabled={!valid}
            className="flex-1 py-2.5 rounded-xl text-[13px] font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-35"
            style={{ backgroundColor: '#6B5CE7' }}>
            确认兑换
          </button>
        </div>
      </div>
    </div>
  )
}

// ── 奖品卡片 ──────────────────────────────────────────────
function RewardCard({ item, userCoins, onRedeem, redeemed }) {
  const canAfford = userCoins >= item.required
  const outOfStock = item.stock === 0

  let btnStyle, btnLabel
  if (redeemed) {
    btnStyle = { backgroundColor: '#e8fdf0', color: '#2d6a4f', border: '1px solid #b9f0cc', cursor: 'default' }
    btnLabel = '兑换成功 ✓'
  } else if (outOfStock) {
    btnStyle = { backgroundColor: '#f5f5f5', color: '#bbb', cursor: 'default' }
    btnLabel = '已抢完'
  } else if (canAfford) {
    btnStyle = { backgroundColor: '#6B5CE7', color: '#fff', cursor: 'pointer' }
    btnLabel = '立即兑换'
  } else {
    btnStyle = { backgroundColor: '#f5f5f5', color: '#bbb', cursor: 'default' }
    btnLabel = '足球币不足'
  }

  const isClickable = canAfford && !outOfStock && !redeemed

  return (
    <div className="bg-white rounded-xl p-4 flex flex-col"
      style={{ boxShadow: '0 1px 6px rgba(0,0,0,0.07)', border: '1px solid #f0f0f8' }}>
      {/* 图标区 */}
      <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-3"
        style={{ backgroundColor: '#f7f6ff' }}>
        {item.icon}
      </div>

      {/* 名称 + 副标题 */}
      <p className="text-[14px] font-semibold text-gray-800 mb-0.5">{item.name}</p>
      <p className="text-[12px] text-gray-400 mb-3">{item.desc}</p>

      {/* 库存 */}
      {item.stock > 0 && item.stock <= 15 && (
        <p className="text-[11px] text-orange-500 mb-2">仅剩 {item.stock} 件</p>
      )}

      <div className="flex-1" />

      {/* 所需足球币 */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-1">
          <span className="text-sm">⚽</span>
          <span className="text-[15px] font-bold" style={{ color: canAfford ? '#5b4fcf' : '#bbb' }}>
            {item.required}
          </span>
          <span className="text-[12px] text-gray-400">足球币</span>
        </div>
        {!canAfford && !outOfStock && !redeemed && (
          <span className="text-[10px] text-red-400">
            差 {item.required - userCoins} ⚽
          </span>
        )}
      </div>

      {/* 按钮 */}
      <button
        onClick={isClickable ? onRedeem : undefined}
        className="w-full py-2 rounded-lg text-[13px] font-semibold transition-all"
        style={btnStyle}
      >
        {btnLabel}
      </button>
    </div>
  )
}

// ── 主页面 ────────────────────────────────────────────────
export default function ExchangePage() {
  const navigate = useNavigate()
  const [footballCoins, setFootballCoins] = useState(currentUser.footballCoins)
  const [points, setPoints] = useState(currentUser.points)
  const [confirmItem, setConfirmItem] = useState(null)
  const [showConvert, setShowConvert] = useState(false)
  const [redeemed, setRedeemed] = useState(new Set())

  const threshold = exchangePool.minThreshold
  const progressPct = Math.min((footballCoins / threshold) * 100, 100)
  const remaining = Math.max(threshold - footballCoins, 0)

  const handleConfirm = () => {
    setFootballCoins(c => c - confirmItem.required)
    setRedeemed(prev => new Set([...prev, confirmItem.id]))
    setConfirmItem(null)
  }

  const handleConvert = (amount) => {
    setFootballCoins(c => c - amount)
    setPoints(p => p + amount * footballCoinRate)
    setShowConvert(false)
  }

  return (
    <div className="min-h-screen pb-10" style={{ backgroundColor: '#f0f0f6' }}>

      {/* 面包屑 + 返回 */}
      <div className="px-4 pt-4 pb-1 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-[12px] text-gray-400">WanClaw World</span>
          <span className="text-[12px] text-gray-300 mx-1">/</span>
          <span className="text-[12px] text-gray-500 font-medium">积分兑换</span>
        </div>
        <button
          onClick={() => navigate('/worldcup')}
          className="text-[12px] text-gray-400 hover:text-gray-600 transition-colors flex items-center gap-1"
        >
          返回 →
        </button>
      </div>

      {/* 区域 1：足球币概览卡片 */}
      <div className="mx-4 mt-3 rounded-2xl overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #5b4fcf 0%, #2d2b8a 100%)' }}>
        <div className="relative px-6 pt-6 pb-5">
          <div className="absolute right-6 top-1/2 -translate-y-1/2 w-24 h-24 rounded-full opacity-10"
            style={{ background: 'radial-gradient(circle, #fff 0%, transparent 70%)' }} />

          <p className="text-[12px] text-white/60 mb-1">可用足球币</p>
          <div className="flex items-baseline gap-2 mb-4">
            <span className="text-[40px] font-bold text-white leading-none">{footballCoins.toLocaleString()}</span>
            <span className="text-[16px] text-white/70">⚽</span>
          </div>

          <div className="flex items-center gap-3 mb-4">
            <div className="flex-1">
              <div className="flex justify-between text-[11px] text-white/50 mb-1.5">
                <span>最低兑换门槛</span>
                <span>{Math.min(footballCoins, threshold)}/{threshold}</span>
              </div>
              <div className="h-2 rounded-full bg-white/20 overflow-hidden">
                <div className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${progressPct}%`, backgroundColor: '#a99df7' }} />
              </div>
            </div>
          </div>

          {remaining > 0 ? (
            <p className="text-[12px] text-white/55">
              距兑换还差 <span className="font-semibold text-white/80">{remaining} ⚽</span>，竞猜成功即可获得
            </p>
          ) : (
            <p className="text-[12px] text-white/80 font-medium">🎉 足球币已达兑换门槛，可以兑换礼品啦！</p>
          )}
        </div>
      </div>

      {/* 区域 2：足球币 → 积分 快速兑换 */}
      <div className="mx-4 mt-3 bg-white rounded-xl px-5 py-4"
        style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <span className="text-[13px] font-semibold text-gray-700">足球币折算</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded font-medium"
              style={{ backgroundColor: '#f0effe', color: '#6B5CE7' }}>1 : {footballCoinRate}</span>
          </div>
          <span className="text-[12px] text-gray-400">当前积分 {points.toLocaleString()} 🪙</span>
        </div>
        <p className="text-[11px] text-gray-400 leading-relaxed mb-3">
          足球币可通过竞猜成功获得，也可按 1:{footballCoinRate} 比例兑换为通用积分。积分不能直接兑换礼品。
        </p>
        <button
          onClick={() => setShowConvert(true)}
          className="text-[12px] px-4 py-2 rounded-lg font-medium text-white transition-opacity hover:opacity-90"
          style={{ backgroundColor: '#6B5CE7' }}
        >
          足球币 → 积分
        </button>
      </div>

      {/* 区域 3：奖品网格 */}
      <div className="px-4 mt-4">
        <p className="text-[13px] font-semibold text-gray-700 mb-3">兑换奖品（仅支持足球币）</p>
        <div className="grid grid-cols-2 gap-3">
          {rewardItems.map(item => (
            <RewardCard
              key={item.id}
              item={item}
              userCoins={footballCoins}
              redeemed={redeemed.has(item.id)}
              onRedeem={() => setConfirmItem(item)}
            />
          ))}
        </div>
      </div>

      {/* 区域 4：兑换池说明 */}
      <div className="mx-4 mt-4 bg-white rounded-xl px-5 py-4"
        style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
        <div className="flex items-center justify-between mb-2">
          <span className="text-[13px] font-semibold text-gray-700">兑换池使用情况</span>
          <span className="text-[12px] text-gray-400">截止 {exchangePool.deadline}</span>
        </div>
        <div className="flex items-center gap-3 mb-2">
          <div className="flex-1 h-2 rounded-full bg-gray-100 overflow-hidden">
            <div className="h-full rounded-full"
              style={{
                width: `${exchangePool.usedPercent}%`,
                background: 'linear-gradient(90deg, #7c6ff7, #5b4fcf)',
              }} />
          </div>
          <span className="text-[12px] font-semibold text-gray-600 w-8 text-right">
            {exchangePool.usedPercent}%
          </span>
        </div>
        <p className="text-[11px] text-gray-400 leading-relaxed">{exchangePool.note}</p>
      </div>

      {/* 奖品兑换确认弹窗 */}
      {confirmItem && (
        <ConfirmDialog
          item={confirmItem}
          coins={footballCoins}
          onConfirm={handleConfirm}
          onCancel={() => setConfirmItem(null)}
        />
      )}

      {/* 足球币 → 积分 兑换弹窗 */}
      {showConvert && (
        <ConvertDialog
          coins={footballCoins}
          onConfirm={handleConvert}
          onCancel={() => setShowConvert(false)}
        />
      )}
    </div>
  )
}
