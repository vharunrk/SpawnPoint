import { NavLink, useNavigate } from 'react-router-dom'
import Brand from '../common/Brand.jsx'
import { appNavItems, routes } from '../../utils/routes.js'
import { useAuth } from '../../context/AuthContext.jsx'

function Navbar() {
  const { logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate(routes.login, { replace: true })
  }

  return (
    <header className="sticky top-0 z-20 border-b border-[#dfe6df] bg-white/90 px-4 py-4 backdrop-blur lg:px-8">
      <div className="mx-auto flex max-w-7xl items-center gap-4">
        <Brand />

        <nav className="hidden items-center gap-1 xl:flex">
          {appNavItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                [
                  'rounded-md px-3 py-2 text-sm font-medium transition',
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
          className="ml-auto rounded-md border border-[#e3c5be] bg-white px-3 py-2 text-sm font-semibold text-[#b43d25] transition hover:bg-[#fff1ed]"
        >
          Logout
        </button>
      </div>
    </header>
  )
}

export default Navbar