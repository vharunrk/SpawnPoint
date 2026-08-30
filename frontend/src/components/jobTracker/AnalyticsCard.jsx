function AnalyticsCard({ label, value, helper, tone = 'green' }) {
  const tones = {
    green: 'bg-[#e3f4ec] text-[#1f5f50]',
    coral: 'bg-[#fee3da] text-[#a2432d]',
    blue: 'bg-[#e5ebfa] text-[#384ea0]',
    amber: 'bg-[#fff2d5] text-[#8a5a0a]',
  }

  return (
    <article className="rounded-lg border border-[#dfe6df] bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-[#62716a]">{label}</p>
        <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${tones[tone]}`}>
          Live
        </span>
      </div>
      <p className="mt-4 text-3xl font-semibold text-[#17211d]">{value}</p>
      <p className="mt-2 text-sm text-[#7d8a84]">{helper}</p>
      <div className="mt-5 flex h-10 items-end gap-1.5">
        {[38, 62, 48, 76, 54, 88, 70].map((height, index) => (
          <span
            key={`${label}-${height}-${index}`}
            className="flex-1 rounded-t bg-[#d9e4de]"
            style={{ height: `${height}%` }}
          />
        ))}
      </div>
    </article>
  )
}

export default AnalyticsCard
