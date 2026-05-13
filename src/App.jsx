import { useState } from 'react'
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom'
import AppLayout from './components/layout/AppLayout'
import AgentRegisterModal from './components/modals/AgentRegisterModal'
import TeamSelectModal from './components/modals/TeamSelectModal'
import HomePage from './pages/HomePage'
import MatchDetailPage from './pages/MatchDetailPage'
import ChatPage from './pages/ChatPage'
import ExchangePage from './pages/ExchangePage'
import WorldPage from './pages/WorldPage'
import WanClawGatePage from './pages/WanClawGatePage'

// wanclawStatus: 'none' | 'trial' | 'purchased'
// modal: null | 'register' | 'team' | 'changeTeam'

function AppInner() {
  const navigate = useNavigate()

  const [wanclawStatus, setWanclawStatus] = useState(
    () => localStorage.getItem('wc_wanclaw_status') || 'none'
  )
  const [registered, setRegistered] = useState(
    () => localStorage.getItem('wc_agent_registered') === 'true'
  )
  const [favoriteTeam, setFavoriteTeam] = useState(
    () => {
      const saved = localStorage.getItem('wc_favorite_team')
      return saved ? JSON.parse(saved) : null
    }
  )
  const [modal, setModal] = useState(null)
  const [pendingNav, setPendingNav] = useState(null)

  // ── 侧边栏点击 WanClaw ──
  const handleWanClawClick = () => {
    if (wanclawStatus === 'purchased' || wanclawStatus === 'trial') {
      navigate('/')
    } else {
      navigate('/wanclaw')
    }
  }

  const handlePurchase = (planId) => {
    localStorage.setItem('wc_wanclaw_status', 'purchased')
    setWanclawStatus('purchased')
    navigate('/')
  }

  const handleTrial = () => {
    localStorage.setItem('wc_wanclaw_status', 'trial')
    setWanclawStatus('trial')
    navigate('/')
  }

  // ── 点击 WanClaw World（注册检查） ──
  const handleNavigateToWorld = () => {
    if (!registered) {
      setPendingNav('/world')
      setModal('register')
    } else {
      navigate('/world')
    }
  }

  // ── 点击世界杯竞猜（选队检查） ──
  const handleNavigateToWorldCup = () => {
    if (!favoriteTeam) {
      setPendingNav('/worldcup')
      setModal('team')
    } else {
      navigate('/worldcup')
    }
  }

  // ── 注册确认 ──
  const handleRegisterConfirm = () => {
    localStorage.setItem('wc_agent_registered', 'true')
    setRegistered(true)
    setModal(null)
    if (pendingNav) {
      navigate(pendingNav)
      setPendingNav(null)
    }
  }

  // ── 选队确认 ──
  const handleTeamConfirm = (team) => {
    localStorage.setItem('wc_favorite_team', JSON.stringify(team))
    if (modal === 'team') {
      localStorage.setItem('wc_guidance_pending', 'true')
    }
    setFavoriteTeam(team)
    setModal(null)
    if (pendingNav) {
      navigate(pendingNav)
      setPendingNav(null)
    }
  }

  // ── 主页「更改主队」触发 ──
  const handleChangeTeam = () => {
    setModal('changeTeam')
  }

  const closeModal = () => {
    setModal(null)
    setPendingNav(null)
  }

  // ── 演示：触发首次策略问询 ──
  const handleDemoFirstInquiry = () => {
    navigate('/', { state: { firstVisit: true } })
  }

  // ── 演示：触发每日战报 ──
  const handleDemoDailyReport = () => {
    navigate('/', { state: { showDailyReport: true } })
  }

  // ── 演示：触发策略微调对话 ──
  const handleDemoStrategyTuning = () => {
    navigate('/', { state: { strategyTuning: true } })
  }

  return (
    <>
      <AppLayout onWanClawClick={handleWanClawClick}>
        <Routes>
          {/* WanClaw 订阅入口 */}
          <Route path="/wanclaw" element={
            <WanClawGatePage onPurchase={handlePurchase} onTrial={handleTrial} />
          } />
          {/* 默认首页 = WanClaw 对话界面（已订阅/体验） */}
          <Route path="/" element={
            <ChatPage
              onNavigateToWorld={handleNavigateToWorld}
              onNavigateToWorldCup={handleNavigateToWorldCup}
            />
          } />
          {/* WanClaw World 模块广场 */}
          <Route path="/world" element={
            <WorldPage
              onNavigateToWorldCup={handleNavigateToWorldCup}
              onDemoFirstInquiry={handleDemoFirstInquiry}
              onDemoDailyReport={handleDemoDailyReport}
              onDemoStrategyTuning={handleDemoStrategyTuning}
            />
          } />
          {/* 世界杯竞猜工作台（WanClaw 内部模块） */}
          <Route path="/worldcup" element={
            <HomePage
              favoriteTeam={favoriteTeam}
              onChangeTeam={handleChangeTeam}
            />
          } />
          <Route path="/match/:id" element={<MatchDetailPage />} />
          <Route path="/exchange" element={<ExchangePage />} />
        </Routes>
      </AppLayout>

      {/* 注册弹窗 */}
      {modal === 'register' && (
        <AgentRegisterModal
          onConfirm={handleRegisterConfirm}
          onCancel={closeModal}
        />
      )}

      {/* 首次选队弹窗 */}
      {modal === 'team' && (
        <TeamSelectModal
          headerLabel="FIRST · VISIT"
          onConfirm={handleTeamConfirm}
          onCancel={closeModal}
        />
      )}

      {/* 更改主队弹窗（主页触发） */}
      {modal === 'changeTeam' && (
        <TeamSelectModal
          headerLabel="CHANGE TEAM"
          defaultTeam={favoriteTeam?.code ?? null}
          onConfirm={handleTeamConfirm}
          onCancel={closeModal}
        />
      )}
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppInner />
    </BrowserRouter>
  )
}
