import ButtonLink from '../components/common/ButtonLink.jsx'
import { routes } from '../utils/routes.js'

function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-[#f6f8f5] px-4 text-center">
      <section>
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#2f7a66]">404</p>
        <h1 className="mt-3 text-4xl font-semibold text-[#17211d]">Page not found</h1>
        <p className="mt-4 max-w-md text-[#62716a]">
          The route you opened is not part of the SpawnPoint workspace yet.
        </p>
        <div className="mt-8">
          <ButtonLink to={routes.dashboard}>Go to dashboard</ButtonLink>
        </div>
      </section>
    </main>
  )
}

export default NotFound
