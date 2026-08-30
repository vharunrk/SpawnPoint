function KeywordChip({ children, tone = 'matched' }) {
  const tones = {
    matched: 'bg-[#e3f4ec] text-[#1f5f50] border-[#bcd8ca]',
    missing: 'bg-[#fff1ed] text-[#b43d25] border-[#f2c9bf]',
    recommended: 'bg-[#e5ebfa] text-[#384ea0] border-[#c8d2f2]',
  }

  return (
    <span className={`rounded-full border px-3 py-1.5 text-sm font-semibold ${tones[tone]}`}>
      {children}
    </span>
  )
}

export default KeywordChip
