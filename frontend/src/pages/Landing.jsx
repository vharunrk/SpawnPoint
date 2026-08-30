import Brand from '../components/common/Brand.jsx'
import ButtonLink from '../components/common/ButtonLink.jsx'
import { routes } from '../utils/routes.js'

function Landing() {
  return (
    <div className="min-h-screen bg-[#f6f8f5] text-[#17211d]">
      <header className="border-b border-[#dfe6df] bg-white px-4 py-4 lg:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Brand />
          <nav className="flex items-center gap-3">
            <ButtonLink to={routes.login} variant="secondary">
              Login
            </ButtonLink>
            <ButtonLink to={routes.register}>Sign Up</ButtonLink>
          </nav>
        </div>
      </header>
      <main className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl items-center gap-10 px-4 py-14 md:grid-cols-[0.92fr_1.08fr] lg:px-8">
        <section>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#2f7a66]">
            AI-powered career platform
          </p>
          <h1 className="mt-5 text-5xl font-semibold leading-tight md:text-6xl">SpawnPoint</h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-[#62716a]">
            SPAWN your career with this production-style foundation for resumes, career planning, AI assistance, and job
            tracking in one focused workspace.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink to={routes.register}>Start building</ButtonLink>
            <ButtonLink to={routes.dashboard} variant="secondary">
              View Lobby
            </ButtonLink>
          </div>
        </section>
        <section className="rounded-lg border border-[#dfe6df] bg-white p-4 shadow-sm">
          <div className="grid gap-4 rounded-md bg-[#f1f5f2] p-4 md:grid-cols-[180px_1fr]">
            <div className="space-y-3">
              {['Resume', 'AI Review', 'Job Tracker', 'Settings'].map((item) => (
                <div
                  key={item}
                  className="rounded-md bg-white px-3 py-3 text-sm font-medium text-[#53615b]"
                >
                  {item}
                </div>
              ))}
            </div>
            <div className="min-h-[390px] rounded-md bg-white p-8 shadow-sm">
              <div className="h-7 w-2/3 rounded bg-[#192f2a]" />
              <div className="mt-4 h-3 w-1/2 rounded bg-[#a7b4ae]" />
              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                <div className="h-28 rounded-md bg-[#e3f4ec]" />
                <div className="h-28 rounded-md bg-[#fee3da]" />
                <div className="h-28 rounded-md bg-[#e5ebfa]" />
              </div>
              <div className="mt-8 space-y-3">
                <div className="h-3 rounded bg-[#d9e4de]" />
                <div className="h-3 rounded bg-[#d9e4de]" />
                <div className="h-3 w-4/5 rounded bg-[#d9e4de]" />
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default Landing
