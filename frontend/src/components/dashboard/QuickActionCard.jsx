import { Link } from 'react-router-dom'

function QuickActionCard({ title, description, to, accent }) {
  return (
    <Link
      to={to}
      className="group rounded-lg border border-[#dfe6df] bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-[#bfcfc5] hover:shadow-md"
    >
      <div className={`h-2 w-14 rounded-full ${accent}`} />
      <h3 className="mt-5 text-base font-semibold text-[#17211d]">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-[#62716a]">{description}</p>
      <p className="mt-5 text-sm font-semibold text-[#2f7a66] transition group-hover:text-[#1f5f50]">
        Open workspace
      </p>
    </Link>
  )
}

export default QuickActionCard
