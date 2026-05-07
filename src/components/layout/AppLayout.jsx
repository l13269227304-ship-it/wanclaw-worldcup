import Sidebar from './Sidebar'

export default function AppLayout({ children, onWanClawClick }) {
  return (
    <div className="flex h-screen overflow-hidden" style={{ backgroundColor: '#f0f0f6' }}>
      <Sidebar onWanClawClick={onWanClawClick} />
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  )
}
