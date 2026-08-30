import { NavLink, useNavigate } from 'react-router-dom'
import { appNavItems, routes } from '../../utils/routes.js'
import { useAuth } from '../../context/AuthContext.jsx'

function Sidebar() {
  const { logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate(routes.login, { replace: true })
  }

  return (
    <aside className="fixed inset-y-0 left-0 hidden w-[17rem] border-r border-[#dfe6df] bg-white px-5 py-6 lg:block">
      <div className="mb-8 h-12"></div>

      <nav className="space-y-1">
        {appNavItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              [
                'block rounded-md px-3 py-2.5 text-sm font-medium transition',
                isActive
                  ? 'bg-[#e3f4ec] text-[#1f5f50]'
                  : 'text-[#62716a] hover:bg-[#f1f5f2] hover:text-[#17211d]',
              ].join(' ')
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <button
        type="button"
        onClick={handleLogout}
        className="absolute bottom-6 left-5 right-5 rounded-md border border-[#e3c5be] bg-white px-3 py-2.5 text-sm font-semibold text-[#b43d25] transition hover:bg-[#fff1ed]"
      >
        Logout
      </button>
    </aside>
  )
}

export default Sidebar