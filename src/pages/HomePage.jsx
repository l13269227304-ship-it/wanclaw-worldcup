import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import GuidanceBanner from '../components/home/GuidanceBanner'
import LeaderboardCard from '../components/home/LeaderboardCard'
import GroupAdvancementSection from '../components/home/GroupAdvancementSection'
import CombinedScheduleSection from '../components/home/CombinedScheduleSection'
import UserProfileSection from '../components/home/UserProfileSection'
import SettlementModal from '../components/modals/SettlementModal'

export default function HomePage({ favoriteTeam, onChangeTeam }) {
  const navigate = useNavigate()

  const [showGuidance, setShowGuidance] = useState(
    () => localStorage.getItem('wc_guidance_pending') === 'true'
  )
  const [showSettlement, setShowSettlement] = useState(false)

  const handleGoToChat = () => {
    localStorage.removeItem('wc_guidance_pending')
    setShowGuidance(false)
    navigate('/', { state: { firstVisit: true } })
  }

  const handleDismissGuidance = () => {
    localStorage.removeItem('wc_guidance_pending')
    setShowGuidance(false)
  }

  return (
    <div className="min-h-screen pb-8 relative" style={{ backgroundColor: '#f0f0f6' }}>

      {/* 面包屑 + 返回 */}
      <div className="px-4 pt-4 pb-1 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-[12px] text-gray-400">WanClaw World</span>
          <span className="text-[12px] text-gray-300 mx-1">/</span>
          <span className="text-[12px] text-gray-500 font-medium">世界杯竞猜</span>
        </div>
        <button
          onClick={() => navigate('/world')}
          className="text-[12px] text-gray-400 hover:text-gray-600 transition-colors flex items-center gap-1"
        >
          返回 →
        </button>
      </div>

      {/* 首次引导横幅 */}
      {showGuidance && (
        <GuidanceBanner
          onGoToChat={handleGoToChat}
          onDismiss={handleDismissGuidance}
        />
      )}

      {/* 主内容：4 模块 Grid */}
      <div className="grid grid-cols-[3fr_2fr] gap-4 px-4 mt-4">
        {/* 左上：赛程进度 */}
        <GroupAdvancementSection />
        {/* 右上：个人主页 */}
        <UserProfileSection favoriteTeam={favoriteTeam} onChangeTeam={onChangeTeam} />
        {/* 左下：夺冠预测 + 赛程 */}
        <CombinedScheduleSection />
        {/* 右下：竞猜排行榜 */}
        <LeaderboardCard />
      </div>

      {/* 结算弹窗 */}
      {showSettlement && (
        <SettlementModal
          onClose={() => setShowSettlement(false)}
          onContinue={() => setShowSettlement(false)}
          onViewReport={() => { setShowSettlement(false); navigate('/') }}
        />
      )}
    </div>
  )
}
