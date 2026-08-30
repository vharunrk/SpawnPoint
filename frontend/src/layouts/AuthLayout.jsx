import { Outlet } from 'react-router-dom'
import Brand from '../components/common/Brand.jsx'

function AuthLayout() {
  return (
    <main className="min-h-screen bg-[#f6f8f5] px-4 py-8">
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl overflow-hidden rounded-lg border border-[#dfe6df] bg-white shadow-sm lg:grid-cols-[0.9fr_1.1fr]">
        <aside className="hidden bg-[#192f2a] p-10 text-white lg:flex lg:flex-col lg:justify-between">
          <div className="[&_*]:text-white">
            <Brand />
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#9ddfc9]">
              AI-powered career platform
            </p>
            <h1 className="mt-4 text-4xl font-semibold leading-tight">
              Build a sharper career operating system from one launch point.
            </h1>
          </div>
        </aside>
        <section className="flex items-center justify-center p-6 sm:p-10">
          <Outlet />
        </section>
      </div>
    </main>
  )
}

export default AuthLayout
