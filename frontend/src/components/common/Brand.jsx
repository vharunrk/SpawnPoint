import { Link } from 'react-router-dom'
import { routes } from '../../utils/routes.js'

function Brand() {
  return (
    <Link to={routes.landing} className="inline-flex items-center gap-3">
      <span className="text-2xl font-semibold text-[#17211d]">SpawnPoint</span>
    </Link>
  )
}

export default Brand
