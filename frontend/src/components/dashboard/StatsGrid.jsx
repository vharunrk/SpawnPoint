function StatsGrid({ stats }) {
  return (
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <article
          key={stat.label}
          className="rounded-lg border border-[#dfe6df] bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md"
        >
          <div className="flex items-start justify-between gap-3">
            <p className="text-sm font-medium text-[#62716a]">{stat.label}</p>
            <span className="rounded-full bg-[#eef4f0] px-2.5 py-1 text-xs font-semibold text-[#2f7a66]">
              {stat.trend}
            </span>
          </div>
          <p className="mt-4 text-3xl font-semibold text-[#17211d]">{stat.value}</p>
          <p className="mt-2 text-sm text-[#7d8a84]">{stat.helper}</p>
        </article>
      ))}
    </section>
  )
}

export default StatsGrid
