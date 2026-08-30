function StatCard({ label, value, helper }) {
  return (
    <article className="rounded-lg border border-[#dfe6df] bg-white p-5 shadow-sm">
      <p className="text-sm font-medium text-[#62716a]">{label}</p>
      <p className="mt-3 text-3xl font-semibold text-[#17211d]">{value}</p>
      <p className="mt-2 text-sm text-[#7d8a84]">{helper}</p>
    </article>
  )
}

export default StatCard
