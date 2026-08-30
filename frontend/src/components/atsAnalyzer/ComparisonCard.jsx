function ComparisonCard({ row }) {
  return (
    <article className="rounded-lg border border-[#dfe6df] bg-white p-5 shadow-sm">
      <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-[#2f7a66]">{row.label}</h3>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="rounded-md bg-[#fff1ed] p-4">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#b43d25]">
            Current Resume
          </p>
          <p className="mt-3 text-sm leading-6 text-[#53615b]">{row.current}</p>
        </div>
        <div className="rounded-md bg-[#e3f4ec] p-4">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1f5f50]">
            Optimized Resume
          </p>
          <p className="mt-3 text-sm leading-6 text-[#24342f]">{row.optimized}</p>
        </div>
      </div>
    </article>
  )
}

export default ComparisonCard
