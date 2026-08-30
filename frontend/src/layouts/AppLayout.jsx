import { Outlet } from 'react-router-dom'
import Navbar from '../components/layout/Navbar.jsx'
import Sidebar from '../components/layout/Sidebar.jsx'

function AppLayout() {
  return (
    <div className="min-h-screen bg-[#f6f8f5]">
      <Navbar />
      <Sidebar />
      <main className="mx-auto max-w-7xl px-4 py-8 lg:ml-[17rem] lg:px-8">
        <Outlet />
      </main>
    </div>
  )
}

export default AppLayout
