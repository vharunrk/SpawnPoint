import { Link } from 'react-router-dom'

function ButtonLink({ to, children, variant = 'primary' }) {
  const variantClass =
    variant === 'secondary'
      ? 'border border-[#d8e0da] bg-white text-[#24342f] hover:bg-[#f2f6f3]'
      : 'bg-[#192f2a] text-white hover:bg-[#0f201c]'

  return (
    <Link
      to={to}
      className={`inline-flex min-h-11 items-center justify-center rounded-md px-4 text-sm font-semibold transition ${variantClass}`}
    >
      {children}
    </Link>
  )
}

export default ButtonLink
